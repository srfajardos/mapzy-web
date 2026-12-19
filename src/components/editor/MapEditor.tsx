'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Map as MapLibreMap, type MapLibreEvent } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {
  Plus,
  Minus,
  Compass,
  Loader2,
  Settings2,
  Check,
  X,
} from 'lucide-react';
import { useMapStore } from '@/store/useMapStore';
import {
  FRAME_STYLES,
  MAP_THEMES_BY_ID,
  OPENFREEMAP_STYLE_URL,
  PAPER_SIZES,
  formatCoordinates,
} from '@/data/mapThemes';
import { applyPosterTheme } from '@/lib/editor/applyPosterTheme';

export default function MapEditor() {
  const {
    lat,
    lng,
    zoom,
    bearing,
    viewportSignal,
    theme,
    isCustomMode,
    mapColors,
    showLabels,
    title,
    subtitle,
    showCoords,
    customCoordsText,
    orientation,
    paperSize,
    textStyle,
    font,
    showFrame,
    frameColor,
    labelScale,
    centerMarker,
    setPaperSize,
    requestViewportChange,
    setPreviewDimensions,
  } = useMapStore();

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<MapLibreMap | null>(null);
  const lastSignalRef = useRef<number>(viewportSignal);
  const [mapReady, setMapReady] = useState(false);
  const [isSizeMenuOpen, setIsSizeMenuOpen] = useState(false);

  const activeTheme = MAP_THEMES_BY_ID[theme] ?? MAP_THEMES_BY_ID.mapzy;
  const activePalette = useMemo(
    () => (isCustomMode ? mapColors : activeTheme.colors),
    [isCustomMode, mapColors, activeTheme]
  );
  const frameStyle = FRAME_STYLES[frameColor];
  const sizeDef = PAPER_SIZES.find((p) => p.id === paperSize) ?? PAPER_SIZES[3];
  const isPortrait = orientation === 'portrait' || Boolean(sizeDef.isSquare);
  const aspectRatio = isPortrait
    ? `${sizeDef.widthMm} / ${sizeDef.heightMm}`
    : `${sizeDef.heightMm} / ${sizeDef.widthMm}`;

  // Inicialización de MapLibre GL con OpenFreeMap (sin API key)
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const initial = useMapStore.getState();
    const initialPalette = initial.isCustomMode
      ? initial.mapColors
      : (MAP_THEMES_BY_ID[initial.theme] ?? MAP_THEMES_BY_ID.mapzy).colors;

    const map = new MapLibreMap({
      container,
      style: OPENFREEMAP_STYLE_URL,
      center: [initial.lng, initial.lat],
      zoom: initial.zoom,
      bearing: initial.bearing,
      attributionControl: false,
      canvasContextAttributes: { preserveDrawingBuffer: true, antialias: true },
      dragRotate: true,
      pitchWithRotate: false,
      maxPitch: 0,
    });

    mapInstanceRef.current = map;

    const syncTheme = () => {
      const state = useMapStore.getState();
      const palette = state.isCustomMode
        ? state.mapColors
        : (MAP_THEMES_BY_ID[state.theme] ?? MAP_THEMES_BY_ID.mapzy).colors;
      applyPosterTheme(map, palette, state.showLabels);
    };

    map.on('style.load', () => {
      applyPosterTheme(map, initialPalette, initial.showLabels);
      setMapReady(true);
    });

    map.on('styledata', syncTheme);

    map.on('moveend', (evt: MapLibreEvent) => {
      // Solo actualizamos el store tras movimientos del usuario o animaciones terminadas.
      if (!evt.originalEvent && lastSignalRef.current !== useMapStore.getState().viewportSignal) {
        return;
      }
      const center = map.getCenter();
      useMapStore.getState().setViewport(center.lat, center.lng, map.getZoom(), map.getBearing());
    });

    const resizeObserver = new ResizeObserver((entries) => {
      map.resize();
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 0 && rect.height > 0) {
        useMapStore.getState().setPreviewDimensions(rect.width, rect.height);
      }
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapInstanceRef.current = null;
      setMapReady(false);
    };
  }, []);

  // Aplicar tema/paleta/etiquetas cuando cambian sin recargar el mapa
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !map.isStyleLoaded()) return;
    applyPosterTheme(map, activePalette, showLabels);
  }, [activePalette, showLabels, mapReady]);

  // Ejecutar flyTo solo ante cambios programáticos (búsqueda, teletransporte, botones zoom/norte)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || viewportSignal === lastSignalRef.current) return;
    lastSignalRef.current = viewportSignal;
    map.stop();
    map.flyTo({
      center: [lng, lat],
      zoom,
      bearing,
      duration: 900,
      essential: true,
    });
  }, [viewportSignal, lat, lng, zoom, bearing]);

  // Ajustar tamaño del canvas al cambiar formato/marco/orientación
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    const timer = window.setTimeout(() => {
      map.resize();
      if (mapContainerRef.current) {
        const rect = mapContainerRef.current.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setPreviewDimensions(rect.width, rect.height);
        }
      }
    }, 320);
    return () => window.clearTimeout(timer);
  }, [paperSize, orientation, showFrame, textStyle, setPreviewDimensions]);

  const titleFontClass =
    font === 'serif'
      ? '[font-family:var(--font-editorial-serif),Georgia,serif] tracking-[0.22em] font-semibold'
      : font === 'mono'
        ? 'font-mono tracking-[0.18em] font-bold'
        : 'font-sans tracking-[0.12em] font-black';

  const coordsText = showCoords
    ? (customCoordsText.trim() || formatCoordinates(lat, lng)).toUpperCase()
    : '';

  const markerAccent =
    activePalette.roadMain.toLowerCase() === activePalette.land.toLowerCase()
      ? '#facc15'
      : activePalette.roadMain;

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-slate-200/80 p-4 sm:p-8 overflow-hidden select-none">
      {/* Barra superior flotante fuera del póster */}
      <div className="w-full max-w-[760px] flex items-center justify-between gap-3 mb-4 z-20">
        <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-md border border-slate-200 px-3 py-1.5 rounded-full text-[11px] font-bold text-[#1a2a44] shadow-sm">
          <span>{sizeDef.label}</span>
          <span className="text-slate-300">•</span>
          <span>{isPortrait ? 'Vertical' : 'Horizontal'}</span>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Controles de zoom y norte */}
          <div className="inline-flex items-center bg-white/90 backdrop-blur-md border border-slate-200 rounded-full p-0.5 shadow-sm">
            <button
              type="button"
              onClick={() => requestViewportChange({ zoom: Math.min(18, zoom + 0.6) })}
              title="Acercar"
              aria-label="Acercar mapa"
              className="p-1.5 rounded-full text-[#1a2a44] hover:bg-slate-100 transition-colors"
            >
              <Plus size={14} />
            </button>
            <button
              type="button"
              onClick={() => requestViewportChange({ zoom: Math.max(2, zoom - 0.6) })}
              title="Alejar"
              aria-label="Alejar mapa"
              className="p-1.5 rounded-full text-[#1a2a44] hover:bg-slate-100 transition-colors"
            >
              <Minus size={14} />
            </button>
            <button
              type="button"
              onClick={() => requestViewportChange({ bearing: 0 })}
              title="Restablecer norte"
              aria-label="Restablecer norte"
              className="p-1.5 rounded-full text-[#1a2a44] hover:bg-slate-100 transition-colors"
            >
              <Compass
                size={14}
                style={{ transform: `rotate(${-bearing}deg)` }}
                className="transition-transform"
              />
            </button>
          </div>

          {/* Selector rápido de papel */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsSizeMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 bg-white/95 hover:bg-white border border-slate-200 px-3 py-1.5 rounded-full text-xs font-bold text-[#1a2a44] shadow-sm transition-colors"
            >
              <Settings2 size={14} />
              <span>{sizeDef.name}</span>
            </button>

            {isSizeMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-20"
                  onClick={() => setIsSizeMenuOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl border border-slate-200 shadow-2xl p-2 z-30">
                  <div className="flex items-center justify-between px-2 py-1 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Formato del Póster
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsSizeMenuOpen(false)}
                      aria-label="Cerrar menú de tamaños"
                    >
                      <X size={13} className="text-slate-400 hover:text-slate-700" />
                    </button>
                  </div>
                  {PAPER_SIZES.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setPaperSize(p.id);
                        setIsSizeMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs transition-colors ${
                        paperSize === p.id
                          ? 'bg-[#1a2a44] text-yellow-400 font-bold'
                          : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div>
                        <div>{p.name}</div>
                        <div className="text-[10px] opacity-75">{p.label}</div>
                      </div>
                      {paperSize === p.id && <Check size={14} />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Marco físico del póster con proporción exacta */}
      <div
        className="relative shadow-[0_24px_60px_rgba(15,23,42,0.28)] transition-all duration-300 flex flex-col overflow-hidden"
        style={{
          aspectRatio,
          height: isPortrait ? 'min(68vh, 660px)' : 'auto',
          width: isPortrait ? 'auto' : 'min(100%, 720px)',
          maxWidth: '100%',
          maxHeight: 'min(70vh, 680px)',
          padding: showFrame ? '18px' : '0px',
          backgroundColor:
            showFrame || textStyle === 'museum' ? frameStyle.bg : activePalette.land,
        }}
      >
        {/* Área de mapa WebGL */}
        <div
          className="relative w-full overflow-hidden flex-1"
          style={{
            border: showFrame ? `1px solid ${frameStyle.border}` : 'none',
            backgroundColor: activePalette.land,
          }}
        >
          <div ref={mapContainerRef} className="w-full h-full" />

          {!mapReady && (
            <div className="absolute inset-0 bg-[#1a2a44]/85 text-white flex flex-col items-center justify-center gap-2 z-20">
              <Loader2 size={24} className="animate-spin text-yellow-400" />
              <span className="text-xs font-semibold tracking-wider uppercase">
                Cargando cartografía vectorial…
              </span>
            </div>
          )}

          {/* Marcador central */}
          {centerMarker !== 'none' && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
              {centerMarker === 'pin' && (
                <svg
                  width="30"
                  height="38"
                  viewBox="0 0 30 38"
                  className="-translate-y-1/2 drop-shadow-md"
                  aria-hidden="true"
                >
                  <path
                    d="M15 37C15 37 2 22.5 2 13.5C2 6.6 7.8 1 15 1C22.2 1 28 6.6 28 13.5C28 22.5 15 37 15 37Z"
                    fill={markerAccent}
                  />
                  <circle cx="15" cy="13.5" r="5" fill={activePalette.land} />
                </svg>
              )}
              {centerMarker === 'heart' && (
                <svg
                  width="28"
                  height="26"
                  viewBox="0 0 28 26"
                  className="drop-shadow-md"
                  aria-hidden="true"
                >
                  <path
                    d="M14 24.2C14 24.2 1.5 15.8 1.5 8.1C1.5 4.1 4.7 1 8.4 1C10.9 1 12.9 2.4 14 4.3C15.1 2.4 17.1 1 19.6 1C23.3 1 26.5 4.1 26.5 8.1C26.5 15.8 14 24.2 14 24.2Z"
                    fill={markerAccent}
                  />
                </svg>
              )}
              {centerMarker === 'compass' && (
                <svg
                  width="38"
                  height="38"
                  viewBox="0 0 38 38"
                  className="drop-shadow-md"
                  aria-hidden="true"
                >
                  <circle cx="19" cy="19" r="16" stroke={markerAccent} strokeWidth="2" fill="none" />
                  <polygon points="19,5 23,19 19,17 15,19" fill={markerAccent} />
                  <polygon points="19,33 23,19 19,21 15,19" fill={markerAccent} opacity="0.55" />
                </svg>
              )}
            </div>
          )}

          {/* Overlay Gradient */}
          {textStyle === 'gradient' && (
            <>
              <div
                className="absolute inset-x-0 bottom-0 h-[38%] pointer-events-none z-10"
                style={{
                  background: activeTheme.isDark || isCustomMode
                    ? 'linear-gradient(to top, rgba(2,6,23,0.82), rgba(2,6,23,0))'
                    : 'linear-gradient(to top, rgba(15,23,42,0.75), rgba(15,23,42,0))',
                }}
              />
              <div
                className="absolute inset-x-0 bottom-0 pb-6 px-4 text-center pointer-events-none z-20 origin-bottom"
                style={{ transform: `scale(${labelScale})` }}
              >
                <p
                  data-poster-title="true"
                  className={`uppercase text-white text-xl sm:text-2xl leading-tight drop-shadow-md ${titleFontClass}`}
                >
                  {title || 'MAPA'}
                </p>
                {subtitle && (
                  <p className="uppercase text-white/90 text-[10px] tracking-[0.25em] font-semibold mt-1 drop-shadow">
                    {subtitle}
                  </p>
                )}
                {coordsText && (
                  <p className="font-mono text-[9px] text-white/80 tracking-[0.2em] mt-1">
                    {coordsText}
                  </p>
                )}
              </div>
            </>
          )}

          {/* Overlay Classic / Minimal */}
          {(textStyle === 'classic' || textStyle === 'minimal') && (
            <div
              className="absolute bottom-6 left-1/2 pointer-events-none z-20 origin-bottom transition-all duration-300"
              style={{
                transform: `translateX(-50%) scale(${labelScale})`,
                backgroundColor:
                  textStyle === 'minimal' ? `${frameStyle.bg}dc` : frameStyle.bg,
                border: `1px solid ${frameStyle.border}`,
                borderRadius: textStyle === 'minimal' ? '999px' : '2px',
                color: frameStyle.text,
                boxShadow: '0 12px 30px rgba(0,0,0,0.18)',
                padding: textStyle === 'minimal' ? '12px 26px' : '16px 28px',
                minWidth: '58%',
                maxWidth: '88%',
                backdropFilter: textStyle === 'minimal' ? 'blur(8px)' : undefined,
              }}
            >
              <div className="text-center">
                <p
                  data-poster-title="true"
                  className={`uppercase text-lg sm:text-2xl leading-none ${titleFontClass}`}
                >
                  {title || 'MAPA'}
                </p>
                <div
                  className="h-px w-10 mx-auto my-2"
                  style={{ backgroundColor: frameStyle.line }}
                />
                {subtitle && (
                  <p
                    className="uppercase text-[9px] tracking-[0.26em] font-semibold"
                    style={{ color: frameStyle.subtext }}
                  >
                    {subtitle}
                  </p>
                )}
                {coordsText && (
                  <p
                    className="font-mono text-[8px] tracking-[0.2em] mt-1 opacity-80"
                    style={{ color: frameStyle.subtext }}
                  >
                    {coordsText}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Banda inferior estilo Museo */}
        {textStyle === 'museum' && (
          <div
            className="w-full shrink-0 flex flex-col items-center justify-center text-center px-4 overflow-hidden"
            style={{
              height: '18%',
              minHeight: '72px',
              backgroundColor: frameStyle.bg,
              color: frameStyle.text,
            }}
          >
            <div
              className="transition-transform origin-center"
              style={{ transform: `scale(${labelScale})` }}
            >
              <p
                data-poster-title="true"
                className={`uppercase text-lg sm:text-2xl leading-none ${titleFontClass}`}
              >
                {title || 'MAPA'}
              </p>
              <div
                className="h-px w-12 mx-auto my-2"
                style={{ backgroundColor: frameStyle.line }}
              />
              {subtitle && (
                <p
                  className="uppercase text-[9px] tracking-[0.28em] font-semibold"
                  style={{ color: frameStyle.subtext }}
                >
                  {subtitle}
                </p>
              )}
              {coordsText && (
                <p
                  className="font-mono text-[8px] tracking-[0.22em] mt-1 opacity-80"
                  style={{ color: frameStyle.subtext }}
                >
                  {coordsText}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      <p className="mt-3 text-[11px] text-slate-500 text-center">
        Arrastra para encuadrar · Rueda para zoom · Clic derecho + arrastrar para rotar ·{' '}
        <span className="font-semibold text-slate-600">© OpenStreetMap · OpenFreeMap</span>
      </p>
    </div>
  );
}
