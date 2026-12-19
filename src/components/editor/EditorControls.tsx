'use client';

import React, { useState } from 'react';
import {
  Layout,
  Map as MapIcon,
  Type,
  Smartphone,
  Monitor,
  Palette,
  Shuffle,
  LocateFixed,
  Square,
  ToggleRight,
  ToggleLeft,
  Download,
  FileDown,
  Loader2,
  MessageCircle,
  MapPin,
  Heart,
  Compass,
  Ban,
} from 'lucide-react';
import CitySelector from './CitySelector';
import { useMapStore } from '@/store/useMapStore';
import { COLOMBIA_CITIES } from '@/data/colombia-cities';
import {
  FRAME_STYLES,
  HARMONIC_PALETTES,
  MAP_THEMES_BY_ID,
  PAPER_SIZES,
  POSTER_THEMES,
  formatCoordinates,
  type CenterMarkerStyle,
  type FrameColorId,
  type MapPalette,
  type PosterFont,
  type TextOverlayStyle,
} from '@/data/mapThemes';
import { exportPoster } from '@/lib/editor/exportPoster';

const TEXT_STYLES: Array<{ id: TextOverlayStyle; name: string }> = [
  { id: 'museum', name: 'Museo' },
  { id: 'classic', name: 'Clásico' },
  { id: 'minimal', name: 'Minimal' },
  { id: 'gradient', name: 'Degradado' },
];

const FONT_OPTIONS: Array<{ id: PosterFont; name: string; sampleClass: string }> = [
  { id: 'serif', name: 'Serif Editorial', sampleClass: 'font-serif' },
  { id: 'sans', name: 'Sans Moderno', sampleClass: 'font-sans font-black' },
  { id: 'mono', name: 'Mono Técnico', sampleClass: 'font-mono font-bold' },
];

const MARKER_OPTIONS: Array<{ id: CenterMarkerStyle; name: string; icon: React.ReactNode }> = [
  { id: 'none', name: 'Ninguno', icon: <Ban size={14} /> },
  { id: 'pin', name: 'Pin', icon: <MapPin size={14} /> },
  { id: 'heart', name: 'Corazón', icon: <Heart size={14} /> },
  { id: 'compass', name: 'Brújula', icon: <Compass size={14} /> },
];

const COLOR_FIELDS: Array<{ key: keyof MapPalette; label: string }> = [
  { key: 'land', label: 'Terreno / Fondo' },
  { key: 'water', label: 'Cuerpos de agua' },
  { key: 'nature', label: 'Parques y verde' },
  { key: 'roadMain', label: 'Vías principales' },
  { key: 'roadStreet', label: 'Vías secundarias' },
  { key: 'roadMinor', label: 'Calles locales' },
  { key: 'building', label: 'Edificaciones' },
  { key: 'border', label: 'Límites / Fronteras' },
];

const FRAME_COLORS: FrameColorId[] = ['white', 'cream', 'obsidian'];

export default function EditorControls() {
  const {
    lat,
    lng,
    zoom,
    bearing,
    theme,
    setTheme,
    isCustomMode,
    setIsCustomMode,
    mapColors,
    setMapColor,
    applyPalette,
    title,
    subtitle,
    setText,
    showCoords,
    setShowCoords,
    customCoordsText,
    setCustomCoordsText,
    orientation,
    setOrientation,
    paperSize,
    setPaperSize,
    showLabels,
    setShowLabels,
    textStyle,
    setTextStyle,
    font,
    setFont,
    showFrame,
    setShowFrame,
    frameColor,
    setFrameColor,
    labelScale,
    setLabelScale,
    centerMarker,
    setCenterMarker,
    previewMapWidth,
    flyToLocation,
  } = useMapStore();

  const [quality, setQuality] = useState<'hd' | 'print'>('print');
  const [exportingFormat, setExportingFormat] = useState<'png' | 'pdf' | null>(null);
  const [exportStatus, setExportStatus] = useState<{ tipo: 'ok' | 'error'; texto: string } | null>(null);
  const [paletteIndex, setPaletteIndex] = useState(0);

  const activeTheme = MAP_THEMES_BY_ID[theme] ?? MAP_THEMES_BY_ID.mapzy;
  const activePalette = isCustomMode ? mapColors : activeTheme.colors;
  const sizeDef = PAPER_SIZES.find((p) => p.id === paperSize) ?? PAPER_SIZES[3];

  const handleTeleport = () => {
    const city = COLOMBIA_CITIES[Math.floor(Math.random() * COLOMBIA_CITIES.length)];
    const sub =
      city.department === 'Distrito Capital'
        ? 'DISTRITO CAPITAL · COLOMBIA'
        : `${city.department.toUpperCase()} · COLOMBIA`;
    flyToLocation(city.lat, city.lng, city.zoom ?? 12.8, city.name, sub);
  };

  const handleInspirePalette = () => {
    const nextIdx = (paletteIndex + 1) % HARMONIC_PALETTES.length;
    setPaletteIndex(nextIdx);
    applyPalette(HARMONIC_PALETTES[nextIdx].colors);
  };

  const handleExport = async (format: 'png' | 'pdf') => {
    if (exportingFormat) return;
    setExportingFormat(format);
    setExportStatus(null);
    try {
      await exportPoster({
        format,
        quality,
        lat,
        lng,
        zoom,
        bearing,
        palette: activePalette,
        title,
        subtitle,
        showCoords,
        customCoordsText,
        orientation,
        paperSize,
        textStyle,
        font,
        showLabels,
        showFrame,
        frameColor,
        labelScale,
        centerMarker,
        previewMapWidth,
        isDarkTheme: activeTheme.isDark,
      });
      setExportStatus({
        tipo: 'ok',
        texto:
          format === 'png'
            ? `Póster PNG (${quality === 'print' ? 'Alta Impresión' : 'HD'}) descargado con éxito.`
            : `Póster PDF (${sizeDef.label}) listo para imprenta descargado con éxito.`,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'No se pudo exportar el póster.';
      setExportStatus({ tipo: 'error', texto: msg });
    } finally {
      setExportingFormat(null);
    }
  };

  const whatsappText = encodeURIComponent(
    `Hola Mapzy, diseñé un póster en Mapzy Genesis Studio y quiero cotizar impresión/enmarcado:\n` +
      `• Lugar: ${title || 'Mapa'}\n` +
      `• Formato: ${sizeDef.name} (${sizeDef.label}) · ${orientation === 'portrait' ? 'Vertical' : 'Horizontal'}\n` +
      `• Estilo: ${isCustomMode ? 'Paleta personalizada' : activeTheme.name} · ${textStyle}\n` +
      `• Coordenadas: ${formatCoordinates(lat, lng)}`
  );

  return (
    <div className="flex flex-col h-full">
      {/* Cabecera */}
      <div className="px-5 pt-5 pb-4 border-b border-slate-100 shrink-0">
        <h2 className="text-xl font-black text-[#1a2a44] tracking-tight leading-none">
          MAPZY <span className="text-yellow-600 font-semibold">GENESIS STUDIO</span>
        </h2>
        <p className="text-[11px] uppercase tracking-widest text-slate-400 font-bold mt-1">
          Diseñador de Pósters Cartográficos
        </p>
      </div>

      {/* Área scrollable de controles */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-7">
        {/* Acción rápida: Teletransporte */}
        <button
          type="button"
          onClick={handleTeleport}
          className="w-full flex items-center justify-center gap-3 p-3.5 bg-[#1a2a44] hover:bg-[#0f172a] text-white rounded-2xl shadow-md transition-all active:scale-[0.99] border border-yellow-400/25"
        >
          <div className="w-8 h-8 rounded-full bg-yellow-400 text-[#1a2a44] flex items-center justify-center shrink-0">
            <LocateFixed size={16} />
          </div>
          <div className="text-left">
            <span className="block text-sm font-extrabold leading-tight">Teletranspórtame</span>
            <span className="text-[10px] text-yellow-300 uppercase tracking-wider font-semibold">
              Explorar destino aleatorio de Colombia
            </span>
          </div>
        </button>

        {/* Sección 1: Ubicación y Texto */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-[#1a2a44] font-extrabold text-xs uppercase tracking-wider">
            <Type size={15} className="text-yellow-600" />
            <h3>Ubicación y Tipografía</h3>
          </div>

          <div className="space-y-3.5 bg-slate-50/70 p-4 rounded-2xl border border-slate-200/80">
            <CitySelector />

            <div>
              <label
                htmlFor="poster-title"
                className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1 block"
              >
                Título principal
              </label>
              <input
                id="poster-title"
                type="text"
                value={title}
                onChange={(e) => setText(e.target.value, subtitle)}
                className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-sm text-[#1a2a44] focus:outline-none focus:ring-2 focus:ring-yellow-400/40"
                placeholder="Ej. MEDELLÍN"
              />
            </div>

            <div>
              <label
                htmlFor="poster-subtitle"
                className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1 block"
              >
                Subtítulo / Región
              </label>
              <input
                id="poster-subtitle"
                type="text"
                value={subtitle}
                onChange={(e) => setText(title, e.target.value)}
                className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-sm text-[#1a2a44] focus:outline-none focus:ring-2 focus:ring-yellow-400/40"
                placeholder="Ej. ANTIOQUIA · COLOMBIA"
              />
            </div>

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => setShowCoords(!showCoords)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border text-xs font-bold transition-colors ${
                  showCoords
                    ? 'bg-yellow-50 border-yellow-300 text-[#1a2a44]'
                    : 'bg-white border-slate-200 text-slate-500'
                }`}
              >
                <span>Mostrar coordenadas / dedicatoria</span>
                {showCoords ? <ToggleRight size={18} className="text-yellow-600" /> : <ToggleLeft size={18} />}
              </button>
              {showCoords && (
                <input
                  type="text"
                  value={customCoordsText}
                  onChange={(e) => setCustomCoordsText(e.target.value)}
                  className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs font-mono text-slate-700 focus:outline-none focus:ring-2 focus:ring-yellow-400/40"
                  placeholder={`Auto: ${formatCoordinates(lat, lng)}`}
                />
              )}
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1.5 block">
                Composición editorial
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {TEXT_STYLES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTextStyle(t.id)}
                    className={`py-2 px-1 rounded-lg border text-[10px] font-bold transition-all ${
                      textStyle === t.id
                        ? 'bg-[#1a2a44] border-[#1a2a44] text-yellow-400'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1.5 block">
                Tipografía
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {FONT_OPTIONS.map((fOpt) => (
                  <button
                    key={fOpt.id}
                    type="button"
                    onClick={() => setFont(fOpt.id)}
                    className={`py-2 px-1.5 rounded-lg border text-[11px] transition-all ${fOpt.sampleClass} ${
                      font === fOpt.id
                        ? 'bg-[#1a2a44] border-[#1a2a44] text-yellow-400'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {fOpt.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label
                  htmlFor="label-scale-range"
                  className="text-[10px] uppercase tracking-widest text-slate-500 font-bold"
                >
                  Tamaño de texto
                </label>
                <span className="text-[10px] font-mono font-bold text-[#1a2a44] bg-yellow-400/30 px-2 py-0.5 rounded-full">
                  {labelScale.toFixed(1)}×
                </span>
              </div>
              <input
                id="label-scale-range"
                type="range"
                min="0.6"
                max="1.5"
                step="0.05"
                value={labelScale}
                onChange={(e) => setLabelScale(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#1a2a44]"
              />
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1.5 block">
                Marcador central
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {MARKER_OPTIONS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setCenterMarker(m.id)}
                    className={`py-2 px-1 rounded-lg border text-[10px] font-bold flex flex-col items-center gap-1 transition-all ${
                      centerMarker === m.id
                        ? 'bg-[#1a2a44] border-[#1a2a44] text-yellow-400'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {m.icon}
                    <span>{m.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Sección 2: Estética del Mapa */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-[#1a2a44] font-extrabold text-xs uppercase tracking-wider">
            <MapIcon size={15} className="text-yellow-600" />
            <h3>Estilo Cartográfico</h3>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {POSTER_THEMES.map((t) => {
              const selected = !isCustomMode && theme === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTheme(t.id)}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    selected
                      ? 'ring-2 ring-yellow-400 bg-[#1a2a44] text-white border-[#1a2a44]'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-1 mb-1.5">
                    <span
                      className="w-4 h-4 rounded-full border border-black/15"
                      style={{ backgroundColor: t.colors.land }}
                    />
                    <span
                      className="w-4 h-4 rounded-full border border-black/15"
                      style={{ backgroundColor: t.colors.roadMain }}
                    />
                    <span
                      className="w-4 h-4 rounded-full border border-black/15"
                      style={{ backgroundColor: t.colors.water }}
                    />
                  </div>
                  <div className="text-xs font-bold leading-tight">{t.name}</div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsCustomMode(!isCustomMode)}
            className={`w-full py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-colors ${
              isCustomMode
                ? 'bg-[#1a2a44] text-yellow-400 border-[#1a2a44]'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400'
            }`}
          >
            <Palette size={14} />
            {isCustomMode ? 'Editando paleta personalizada' : 'Personalizar colores por capa'}
          </button>

          {isCustomMode && (
            <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Colores por capa
                </span>
                <button
                  type="button"
                  onClick={handleInspirePalette}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white hover:bg-yellow-50 border border-slate-200 rounded-lg text-[10px] font-extrabold uppercase tracking-wider text-[#1a2a44]"
                >
                  <Shuffle size={12} /> Inspírame
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {COLOR_FIELDS.map((field) => (
                  <label key={field.key} className="flex items-center gap-2 cursor-pointer">
                    <div className="relative w-7 h-7 rounded-full border border-slate-300 overflow-hidden shrink-0 shadow-sm">
                      <input
                        type="color"
                        value={mapColors[field.key]}
                        onChange={(e) => setMapColor(field.key, e.target.value)}
                        className="absolute inset-[-8px] w-[200%] h-[200%] cursor-pointer"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold text-slate-700 leading-tight truncate">
                        {field.label}
                      </div>
                      <div className="text-[9px] font-mono text-slate-400 uppercase">
                        {mapColors[field.key]}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Toggles de etiquetas y marco */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => setShowLabels(!showLabels)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                showLabels
                  ? 'bg-yellow-50 border-yellow-300 text-[#1a2a44]'
                  : 'bg-white border-slate-200 text-slate-600'
              }`}
            >
              <span>Mostrar nombres de calles y sitios</span>
              {showLabels ? <ToggleRight size={18} className="text-yellow-600" /> : <ToggleLeft size={18} />}
            </button>

            <button
              type="button"
              onClick={() => setShowFrame(!showFrame)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                showFrame
                  ? 'bg-[#1a2a44] text-white border-[#1a2a44]'
                  : 'bg-white border-slate-200 text-slate-600'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Square size={13} /> Marco de galería
              </span>
              {showFrame ? <ToggleRight size={18} className="text-yellow-400" /> : <ToggleLeft size={18} />}
            </button>

            {(showFrame || textStyle === 'museum' || textStyle === 'classic' || textStyle === 'minimal') && (
              <div className="grid grid-cols-3 gap-1.5 pt-1">
                {FRAME_COLORS.map((cid) => (
                  <button
                    key={cid}
                    type="button"
                    onClick={() => setFrameColor(cid)}
                    className={`py-1.5 px-2 rounded-lg border text-[10px] font-bold flex items-center justify-center gap-1.5 ${
                      frameColor === cid
                        ? 'ring-2 ring-yellow-400 border-[#1a2a44] text-[#1a2a44] bg-white'
                        : 'border-slate-200 text-slate-500 bg-slate-50'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-slate-300"
                      style={{ backgroundColor: FRAME_STYLES[cid].bg }}
                    />
                    <span>{cid === 'white' ? 'Blanco' : cid === 'cream' ? 'Crema' : 'Negro'}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Sección 3: Formato y Orientación */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-[#1a2a44] font-extrabold text-xs uppercase tracking-wider">
            <Layout size={15} className="text-yellow-600" />
            <h3>Formato y Orientación</h3>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setOrientation('portrait')}
              disabled={Boolean(sizeDef.isSquare)}
              className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition-all disabled:opacity-40 ${
                orientation === 'portrait' && !sizeDef.isSquare
                  ? 'bg-[#1a2a44] text-yellow-400 border-[#1a2a44]'
                  : 'bg-white border-slate-200 text-slate-600'
              }`}
            >
              <Smartphone size={15} /> Vertical
            </button>
            <button
              type="button"
              onClick={() => setOrientation('landscape')}
              disabled={Boolean(sizeDef.isSquare)}
              className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition-all disabled:opacity-40 ${
                orientation === 'landscape' && !sizeDef.isSquare
                  ? 'bg-[#1a2a44] text-yellow-400 border-[#1a2a44]'
                  : 'bg-white border-slate-200 text-slate-600'
              }`}
            >
              <Monitor size={15} /> Horizontal
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {PAPER_SIZES.map((size) => (
              <button
                key={size.id}
                type="button"
                onClick={() => setPaperSize(size.id)}
                className={`p-2 rounded-xl border text-center transition-all ${
                  paperSize === size.id
                    ? 'bg-[#1a2a44] text-yellow-400 border-[#1a2a44]'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                }`}
              >
                <div className="text-xs font-bold">{size.name}</div>
                <div className="text-[9px] opacity-75">{size.label}</div>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Barra fija inferior: Exportar y Pedir */}
      <div className="px-5 py-4 border-t border-slate-200 bg-white space-y-2.5 shrink-0 shadow-[0_-6px_20px_rgba(15,23,42,0.06)]">
        <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setQuality('hd')}
            className={`py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-wider transition-colors ${
              quality === 'hd' ? 'bg-white text-[#1a2a44] shadow-sm' : 'text-slate-500'
            }`}
          >
            HD Rápido
          </button>
          <button
            type="button"
            onClick={() => setQuality('print')}
            className={`py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-wider transition-colors ${
              quality === 'print' ? 'bg-white text-[#1a2a44] shadow-sm' : 'text-slate-500'
            }`}
          >
            Imprenta (Alta Res.)
          </button>
        </div>

        <button
          type="button"
          onClick={() => handleExport('png')}
          disabled={exportingFormat !== null}
          className="w-full py-3 px-4 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-[#1a2a44] font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-md disabled:opacity-60"
        >
          {exportingFormat === 'png' ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Renderizando PNG…
            </>
          ) : (
            <>
              <Download size={16} /> Descargar PNG Alta Resolución
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => handleExport('pdf')}
          disabled={exportingFormat !== null}
          className="w-full py-2.5 px-4 rounded-xl bg-[#1a2a44] hover:bg-[#0f172a] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
        >
          {exportingFormat === 'pdf' ? (
            <>
              <Loader2 size={15} className="animate-spin" /> Generando PDF…
            </>
          ) : (
            <>
              <FileDown size={15} /> Descargar PDF para Imprenta ({sizeDef.name})
            </>
          )}
        </button>

        <a
          href={`https://wa.me/573202599940?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2 px-3 rounded-xl border border-slate-200 hover:border-[#25D366] hover:bg-emerald-50 text-[#1a2a44] font-bold text-[11px] flex items-center justify-center gap-1.5 transition-colors"
        >
          <MessageCircle size={14} className="text-[#25D366]" />
          Pedir póster impreso y enmarcado (WhatsApp)
        </a>

        {exportStatus && (
          <p
            className={`text-[11px] font-semibold text-center rounded-lg py-1.5 px-2.5 ${
              exportStatus.tipo === 'ok'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}
          >
            {exportStatus.texto}
          </p>
        )}
      </div>
    </div>
  );
}
