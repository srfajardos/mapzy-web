import {
  FRAME_STYLES,
  PAPER_SIZES,
  formatCoordinates,
  type CenterMarkerStyle,
  type FrameColorId,
  type MapPalette,
  type PaperSizeId,
  type PosterFont,
  type TextOverlayStyle,
} from '@/data/mapThemes';
import { getThemedStyle } from '@/lib/editor/applyPosterTheme';
import { configureMapLibreWorker } from '@/lib/editor/configureMapLibre';
import { getLiveMap } from '@/lib/editor/liveMapBridge';

export interface ExportPosterOptions {
  format: 'png' | 'pdf';
  quality: 'hd' | 'print';
  lat: number;
  lng: number;
  zoom: number;
  bearing: number;
  palette: MapPalette;
  title: string;
  subtitle: string;
  showCoords: boolean;
  customCoordsText: string;
  orientation: 'portrait' | 'landscape';
  paperSize: PaperSizeId;
  textStyle: TextOverlayStyle;
  font: PosterFont;
  showLabels: boolean;
  showFrame: boolean;
  frameColor: FrameColorId;
  labelScale: number;
  centerMarker: CenterMarkerStyle;
  previewMapWidth: number;
  isDarkTheme: boolean;
}

function sanitizeFilePart(text: string): string {
  return (
    text
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .toLowerCase() || 'mapa'
  );
}

function resolveFontFamily(font: PosterFont): string {
  if (font === 'mono') {
    return 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
  }
  const sample = document.querySelector('[data-poster-title="true"]') as HTMLElement | null;
  if (sample) {
    const computed = getComputedStyle(sample).fontFamily;
    if (computed) return computed;
  }
  if (font === 'serif') {
    return '"Playfair Display", Georgia, "Times New Roman", serif';
  }
  return 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
}

function drawTrackedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  y: number,
  letterSpacing: number
): void {
  const chars = Array.from(text);
  if (chars.length === 0) return;

  let totalWidth = 0;
  const widths = chars.map((ch) => {
    const w = ctx.measureText(ch).width;
    totalWidth += w;
    return w;
  });
  totalWidth += letterSpacing * (chars.length - 1);

  ctx.textAlign = 'left';
  let cursorX = centerX - totalWidth / 2;
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], cursorX, y);
    cursorX += widths[i] + letterSpacing;
  }
}

function drawCenterMarker(
  ctx: CanvasRenderingContext2D,
  style: CenterMarkerStyle,
  cx: number,
  cy: number,
  size: number,
  accentColor: string,
  innerColor: string
): void {
  if (style === 'none') return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
  ctx.shadowBlur = size * 0.28;
  ctx.shadowOffsetY = size * 0.08;

  if (style === 'pin') {
    ctx.fillStyle = accentColor;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-size * 0.55, -size * 0.45, -size * 0.6, -size * 1.15, 0, -size * 1.15);
    ctx.bezierCurveTo(size * 0.6, -size * 1.15, size * 0.55, -size * 0.45, 0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = innerColor;
    ctx.beginPath();
    ctx.arc(0, -size * 0.72, size * 0.22, 0, Math.PI * 2);
    ctx.fill();
  } else if (style === 'heart') {
    ctx.fillStyle = accentColor;
    ctx.beginPath();
    ctx.moveTo(0, size * 0.38);
    ctx.bezierCurveTo(-size * 0.8, -size * 0.1, -size * 0.78, -size * 0.82, 0, -size * 0.32);
    ctx.bezierCurveTo(size * 0.78, -size * 0.82, size * 0.8, -size * 0.1, 0, size * 0.38);
    ctx.closePath();
    ctx.fill();
  } else if (style === 'compass') {
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = Math.max(2, size * 0.08);
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.65, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = accentColor;
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.58);
    ctx.lineTo(size * 0.18, 0);
    ctx.lineTo(0, -size * 0.08);
    ctx.lineTo(-size * 0.18, 0);
    ctx.closePath();
    ctx.fill();

    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.moveTo(0, size * 0.58);
    ctx.lineTo(size * 0.18, 0);
    ctx.lineTo(0, size * 0.08);
    ctx.lineTo(-size * 0.18, 0);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

function getSafeMaxTextureSize(): number {
  try {
    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
    if (!gl) return 2048;
    const maxSize = gl.getParameter(gl.MAX_RENDERBUFFER_SIZE) as number;
    return Math.min(Math.max(1600, maxSize || 2048), 4096);
  } catch {
    return 2048;
  }
}

function hasMapDetail(sourceCanvas: HTMLCanvasElement): boolean {
  try {
    if (sourceCanvas.width === 0 || sourceCanvas.height === 0) return false;
    const probe = document.createElement('canvas');
    probe.width = 64;
    probe.height = 64;
    const pctx = probe.getContext('2d');
    if (!pctx) return false;
    pctx.drawImage(sourceCanvas, 0, 0, 64, 64);
    const data = pctx.getImageData(0, 0, 64, 64).data;

    let minR = 255;
    let maxR = 0;
    let minG = 255;
    let maxG = 0;
    let minB = 255;
    let maxB = 0;

    // Muestreo en grilla 5x5 + puntos intermedios
    for (let gy = 0; gy < 8; gy++) {
      for (let gx = 0; gx < 8; gx++) {
        const px = Math.min(63, Math.round((gx + 0.5) * (64 / 8)));
        const py = Math.min(63, Math.round((gy + 0.5) * (64 / 8)));
        const idx = (py * 64 + px) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        if (r < minR) minR = r;
        if (r > maxR) maxR = r;
        if (g < minG) minG = g;
        if (g > maxG) maxG = g;
        if (b < minB) minB = b;
        if (b > maxB) maxB = b;
      }
    }

    return Math.max(maxR - minR, maxG - minG, maxB - minB) > 6;
  } catch {
    return false;
  }
}

function drawCanvasCover(
  ctx: CanvasRenderingContext2D,
  source: HTMLCanvasElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number
): void {
  const sw = source.width;
  const sh = source.height;
  if (sw === 0 || sh === 0) return;

  const srcAspect = sw / sh;
  const dstAspect = dw / dh;

  let sx = 0;
  let sy = 0;
  let cropW = sw;
  let cropH = sh;

  if (srcAspect > dstAspect) {
    cropW = sh * dstAspect;
    sx = (sw - cropW) / 2;
  } else if (srcAspect < dstAspect) {
    cropH = sw / dstAspect;
    sy = (sh - cropH) / 2;
  }

  ctx.drawImage(source, sx, sy, cropW, cropH, dx, dy, dw, dh);
}

function waitFrames(count: number): Promise<void> {
  return new Promise((resolve) => {
    let remaining = count;
    const tick = () => {
      remaining -= 1;
      if (remaining <= 0) {
        resolve();
      } else {
        window.requestAnimationFrame(tick);
      }
    };
    window.requestAnimationFrame(tick);
  });
}

export async function exportPoster(options: ExportPosterOptions): Promise<void> {
  const { Map: MapLibreMap, setWorkerUrl } = await import('maplibre-gl');
  configureMapLibreWorker(setWorkerUrl);

  const sizeDef =
    PAPER_SIZES.find((p) => p.id === options.paperSize) ?? PAPER_SIZES[3];

  const isPortrait = options.orientation === 'portrait' || Boolean(sizeDef.isSquare);
  const mmW = isPortrait ? sizeDef.widthMm : sizeDef.heightMm;
  const mmH = isPortrait ? sizeDef.heightMm : sizeDef.widthMm;

  const rawLong = options.quality === 'print' ? sizeDef.printLong : sizeDef.hdLong;
  const maxSafe = getSafeMaxTextureSize();
  const longSide = Math.min(rawLong, maxSafe);
  const aspect = mmW / mmH;

  const exportW = aspect >= 1 ? longSide : Math.round(longSide * aspect);
  const exportH = aspect >= 1 ? Math.round(longSide / aspect) : longSide;

  const frameStyle = FRAME_STYLES[options.frameColor];
  const pad = options.showFrame ? Math.round(Math.min(exportW, exportH) * 0.045) : 0;
  const museumBand =
    options.textStyle === 'museum' ? Math.round((exportH - pad * 2) * 0.18) : 0;

  const mapRect = {
    x: pad,
    y: pad,
    w: Math.max(300, exportW - pad * 2),
    h: Math.max(300, exportH - pad * 2 - museumBand),
  };

  // Leer el viewport exacto del mapa en vivo (incluso si el usuario aún no soltó un moveend)
  const liveMap = getLiveMap();
  const liveCenter = liveMap ? liveMap.getCenter() : null;
  const targetLng = liveCenter ? liveCenter.lng : options.lng;
  const targetLat = liveCenter ? liveCenter.lat : options.lat;
  const targetZoom = liveMap ? liveMap.getZoom() : options.zoom;
  const targetBearing = liveMap ? liveMap.getBearing() : options.bearing;

  // Renderizamos en tamaño CSS del preview usando pixelRatio alto (sin alterar zoom ni grosor vial)
  const cssW = Math.max(360, Math.min(640, Math.round(options.previewMapWidth || 460)));
  const cssH = Math.max(240, Math.round(cssW * (mapRect.h / mapRect.w)));
  const maxRatioW = maxSafe / cssW;
  const maxRatioH = maxSafe / cssH;
  const desiredRatio = mapRect.w / cssW;
  const pixelRatio = Math.min(4, maxRatioW, maxRatioH, Math.max(2, desiredRatio));

  // Pre-horneamos la paleta en el JSON de estilo antes de instanciar el mapa
  const themedStyle = await getThemedStyle(options.palette, options.showLabels);

  const tempContainer = document.createElement('div');
  tempContainer.style.position = 'fixed';
  tempContainer.style.left = '0px';
  tempContainer.style.top = '0px';
  tempContainer.style.width = `${cssW}px`;
  tempContainer.style.height = `${cssH}px`;
  tempContainer.style.zIndex = '-9999';
  tempContainer.style.opacity = '0.01';
  tempContainer.style.pointerEvents = 'none';
  document.body.appendChild(tempContainer);

  const offscreenMap = new MapLibreMap({
    container: tempContainer,
    style: themedStyle,
    center: [targetLng, targetLat],
    zoom: targetZoom,
    bearing: targetBearing,
    interactive: false,
    canvasContextAttributes: { preserveDrawingBuffer: true, antialias: true },
    fadeDuration: 0,
    attributionControl: false,
    pixelRatio,
  });

  try {
    await document.fonts.ready;

    await new Promise<void>((resolve, reject) => {
      let settled = false;
      let loadFired = false;

      const finish = () => {
        if (!settled) {
          settled = true;
          window.clearTimeout(timer);
          resolve();
        }
      };

      const timer = window.setTimeout(finish, 20_000);

      const checkReady = () => {
        if (!loadFired || settled) return;
        if (offscreenMap.loaded() && offscreenMap.areTilesLoaded()) {
          offscreenMap.triggerRepaint();
          void waitFrames(2).then(finish);
        }
      };

      offscreenMap.once('load', () => {
        loadFired = true;
        checkReady();
        if (!settled) {
          offscreenMap.once('idle', () => {
            offscreenMap.triggerRepaint();
            void waitFrames(2).then(finish);
          });
        }
      });

      offscreenMap.on('error', (err) => {
        if (!settled && !offscreenMap.isStyleLoaded()) {
          settled = true;
          window.clearTimeout(timer);
          reject(new Error(err.error?.message || 'No se pudo cargar el estilo cartográfico.'));
        }
      });
    });

    const outCanvas = document.createElement('canvas');
    outCanvas.width = exportW;
    outCanvas.height = exportH;
    const ctx = outCanvas.getContext('2d');
    if (!ctx) throw new Error('No se pudo inicializar el lienzo de exportación.');

    // 1. Fondo del marco o del mapa
    ctx.fillStyle =
      options.showFrame || options.textStyle === 'museum'
        ? frameStyle.bg
        : options.palette.land;
    ctx.fillRect(0, 0, exportW, exportH);

    // 2. Render del mapa WebGL verificando que realmente tenga detalle (con respaldo del mapa vivo)
    const offscreenCanvas = offscreenMap.getCanvas();
    if (hasMapDetail(offscreenCanvas)) {
      drawCanvasCover(ctx, offscreenCanvas, mapRect.x, mapRect.y, mapRect.w, mapRect.h);
    } else if (liveMap && hasMapDetail(liveMap.getCanvas())) {
      drawCanvasCover(ctx, liveMap.getCanvas(), mapRect.x, mapRect.y, mapRect.w, mapRect.h);
    } else {
      throw new Error(
        'No se pudieron renderizar los datos vectoriales del mapa. Verifica tu conexión e intenta de nuevo.'
      );
    }

    // Línea perimetral fina si hay marco
    if (options.showFrame) {
      ctx.strokeStyle = frameStyle.border;
      ctx.lineWidth = Math.max(1, Math.round(exportW * 0.0012));
      ctx.strokeRect(mapRect.x, mapRect.y, mapRect.w, mapRect.h);
    }

    // 3. Marcador central opcional
    const markerAccent =
      options.palette.roadMain.toLowerCase() === options.palette.land.toLowerCase()
        ? '#facc15'
        : options.palette.roadMain;
    drawCenterMarker(
      ctx,
      options.centerMarker,
      mapRect.x + mapRect.w / 2,
      mapRect.y + mapRect.h / 2,
      Math.round(Math.min(mapRect.w, mapRect.h) * 0.06),
      markerAccent,
      options.palette.land
    );

    // 4. Tipografía y composición editorial
    const titleUpper = (options.title || 'MAPA').trim().toUpperCase();
    const subtitleUpper = options.subtitle.trim().toUpperCase();
    const coordsLabel = options.showCoords
      ? (options.customCoordsText.trim() || formatCoordinates(options.lat, options.lng)).toUpperCase()
      : '';

    const fontFamily = resolveFontFamily(options.font);
    const scaleUnit = Math.min(exportW, exportH) / 1000;
    const titleSize = Math.round((options.font === 'serif' ? 68 : 64) * scaleUnit * options.labelScale);
    const subtitleSize = Math.round(21 * scaleUnit * options.labelScale);
    const coordsSize = Math.round(16 * scaleUnit * options.labelScale);
    const titleTracking = Math.round(titleSize * (options.font === 'serif' ? 0.22 : 0.14));
    const subTracking = Math.round(subtitleSize * 0.28);
    const coordTracking = Math.round(coordsSize * 0.22);
    const centerX = exportW / 2;

    ctx.textBaseline = 'middle';

    if (options.textStyle === 'museum') {
      const bandTop = mapRect.y + mapRect.h;
      const bandCenterY = bandTop + (exportH - pad - bandTop) / 2;
      const textColor = frameStyle.text;
      const subColor = frameStyle.subtext;

      ctx.font = `${options.font === 'serif' ? 600 : 800} ${titleSize}px ${fontFamily}`;
      ctx.fillStyle = textColor;
      drawTrackedText(ctx, titleUpper, centerX, bandCenterY - titleSize * 0.42, titleTracking);

      const lineY = bandCenterY + titleSize * 0.18;
      ctx.fillStyle = frameStyle.line;
      ctx.fillRect(centerX - Math.round(70 * scaleUnit), lineY, Math.round(140 * scaleUnit), Math.max(1.5, 2 * scaleUnit));

      if (subtitleUpper) {
        ctx.font = `600 ${subtitleSize}px ${fontFamily}`;
        ctx.fillStyle = subColor;
        drawTrackedText(ctx, subtitleUpper, centerX, lineY + subtitleSize * 1.45, subTracking);
      }
      if (coordsLabel) {
        ctx.font = `500 ${coordsSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.fillStyle = subColor;
        ctx.globalAlpha = 0.8;
        drawTrackedText(
          ctx,
          coordsLabel,
          centerX,
          lineY + (subtitleUpper ? subtitleSize * 2.85 : subtitleSize * 1.6),
          coordTracking
        );
        ctx.globalAlpha = 1;
      }
    } else if (options.textStyle === 'gradient') {
      const gradHeight = Math.round(mapRect.h * 0.36);
      const grad = ctx.createLinearGradient(0, mapRect.y + mapRect.h - gradHeight, 0, mapRect.y + mapRect.h);
      const baseRgb = options.isDarkTheme ? '2, 6, 23' : '15, 23, 42';
      grad.addColorStop(0, `rgba(${baseRgb}, 0)`);
      grad.addColorStop(1, `rgba(${baseRgb}, 0.78)`);
      ctx.fillStyle = grad;
      ctx.fillRect(mapRect.x, mapRect.y + mapRect.h - gradHeight, mapRect.w, gradHeight);

      const baseY = mapRect.y + mapRect.h - Math.round(95 * scaleUnit * options.labelScale);
      ctx.fillStyle = '#ffffff';
      ctx.font = `${options.font === 'serif' ? 600 : 800} ${titleSize}px ${fontFamily}`;
      drawTrackedText(ctx, titleUpper, centerX, baseY - subtitleSize * 1.6, titleTracking);

      if (subtitleUpper) {
        ctx.font = `600 ${subtitleSize}px ${fontFamily}`;
        ctx.globalAlpha = 0.9;
        drawTrackedText(ctx, subtitleUpper, centerX, baseY + subtitleSize * 0.45, subTracking);
        ctx.globalAlpha = 1;
      }
      if (coordsLabel) {
        ctx.font = `500 ${coordsSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.globalAlpha = 0.8;
        drawTrackedText(ctx, coordsLabel, centerX, baseY + subtitleSize * 1.85, coordTracking);
        ctx.globalAlpha = 1;
      }
    } else {
      // 'classic' o 'minimal'
      const boxPadX = Math.round(70 * scaleUnit * options.labelScale);
      const boxPadY = Math.round((options.textStyle === 'minimal' ? 36 : 44) * scaleUnit * options.labelScale);

      ctx.font = `${options.font === 'serif' ? 600 : 800} ${titleSize}px ${fontFamily}`;
      const estTitleW = ctx.measureText(titleUpper).width + titleTracking * Math.max(0, titleUpper.length - 1);
      const boxW = Math.min(
        mapRect.w - Math.round(70 * scaleUnit),
        Math.max(Math.round(420 * scaleUnit * options.labelScale), estTitleW + boxPadX * 2)
      );
      const hasSub = Boolean(subtitleUpper);
      const hasCoords = Boolean(coordsLabel);
      const boxH =
        boxPadY * 2 +
        titleSize +
        (hasSub ? subtitleSize * 1.7 : 0) +
        (hasCoords ? coordsSize * 1.9 : 0) +
        Math.round(18 * scaleUnit);

      const boxX = centerX - boxW / 2;
      const boxY = mapRect.y + mapRect.h - boxH - Math.round(58 * scaleUnit);

      ctx.save();
      if (options.textStyle === 'minimal') {
        ctx.fillStyle = frameStyle.bg;
        ctx.globalAlpha = 0.86;
        const r = Math.min(boxH / 2, Math.round(999 * scaleUnit));
        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxW, boxH, r);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = frameStyle.border;
        ctx.lineWidth = Math.max(1.5, 2 * scaleUnit);
        ctx.stroke();
      } else {
        ctx.shadowColor = 'rgba(0,0,0,0.18)';
        ctx.shadowBlur = 24 * scaleUnit;
        ctx.shadowOffsetY = 8 * scaleUnit;
        ctx.fillStyle = frameStyle.bg;
        ctx.fillRect(boxX, boxY, boxW, boxH);
        ctx.shadowColor = 'transparent';
        ctx.strokeStyle = frameStyle.border;
        ctx.lineWidth = Math.max(1.5, 2 * scaleUnit);
        ctx.strokeRect(boxX, boxY, boxW, boxH);
      }
      ctx.restore();

      let curY = boxY + boxPadY + titleSize * 0.45;
      ctx.fillStyle = frameStyle.text;
      ctx.font = `${options.font === 'serif' ? 600 : 800} ${titleSize}px ${fontFamily}`;
      drawTrackedText(ctx, titleUpper, centerX, curY, titleTracking);

      curY += titleSize * 0.58;
      ctx.fillStyle = frameStyle.line;
      ctx.fillRect(centerX - Math.round(45 * scaleUnit), curY, Math.round(90 * scaleUnit), Math.max(1.5, 2 * scaleUnit));
      curY += Math.round(22 * scaleUnit);

      if (hasSub) {
        ctx.fillStyle = frameStyle.subtext;
        ctx.font = `600 ${subtitleSize}px ${fontFamily}`;
        drawTrackedText(ctx, subtitleUpper, centerX, curY, subTracking);
        curY += subtitleSize * 1.5;
      }
      if (hasCoords) {
        ctx.fillStyle = frameStyle.subtext;
        ctx.globalAlpha = 0.8;
        ctx.font = `500 ${coordsSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        drawTrackedText(ctx, coordsLabel, centerX, curY, coordTracking);
        ctx.globalAlpha = 1;
      }
    }

    // 5. Crédito discreto
    const creditSize = Math.max(10, Math.round(12 * scaleUnit));
    ctx.font = `500 ${creditSize}px sans-serif`;
    ctx.fillStyle =
      options.showFrame || options.textStyle === 'museum'
        ? frameStyle.subtext
        : options.isDarkTheme
          ? '#cbd5e1'
          : '#475569';
    ctx.globalAlpha = 0.55;
    ctx.textAlign = 'right';
    ctx.fillText(
      '© OpenStreetMap · Mapzy Genesis Studio',
      exportW - Math.max(16, Math.round(pad * 0.8)),
      exportH - Math.max(12, Math.round(pad * 0.42))
    );
    ctx.globalAlpha = 1;

    const slug = sanitizeFilePart(options.title);
    const baseFilename = `Mapzy_Poster_${slug}_${options.paperSize}`;

    if (options.format === 'png') {
      const blob = await new Promise<Blob | null>((resolve) =>
        outCanvas.toBlob(resolve, 'image/png', 1)
      );
      if (!blob) throw new Error('No se pudo generar la imagen PNG.');
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${baseFilename}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } else {
      const { jsPDF } = await import('jspdf');
      const imgData = outCanvas.toDataURL('image/png', 1.0);
      const doc = new jsPDF({
        orientation: mmW > mmH ? 'landscape' : 'portrait',
        unit: 'mm',
        format: [mmW, mmH],
      });
      doc.addImage(imgData, 'PNG', 0, 0, mmW, mmH, undefined, 'FAST');
      doc.save(`${baseFilename}.pdf`);
    }
  } finally {
    offscreenMap.remove();
    tempContainer.remove();
  }
}
