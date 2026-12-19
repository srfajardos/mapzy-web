import {
  FRAME_STYLES,
  OPENFREEMAP_STYLE_URL,
  PAPER_SIZES,
  formatCoordinates,
  type CenterMarkerStyle,
  type FrameColorId,
  type MapPalette,
  type PaperSizeId,
  type PosterFont,
  type TextOverlayStyle,
} from '@/data/mapThemes';
import { applyPosterTheme } from '@/lib/editor/applyPosterTheme';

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

export async function exportPoster(options: ExportPosterOptions): Promise<void> {
  const { Map: MapLibreMap } = await import('maplibre-gl');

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

  // Ajuste logarítmico de zoom para que el encuadre sea 1:1 respecto al preview
  const adjustedZoom =
    options.zoom + Math.log2(mapRect.w / Math.max(options.previewMapWidth, 200));

  const tempContainer = document.createElement('div');
  tempContainer.style.position = 'fixed';
  tempContainer.style.left = '-100000px';
  tempContainer.style.top = '0px';
  tempContainer.style.width = `${mapRect.w}px`;
  tempContainer.style.height = `${mapRect.h}px`;
  tempContainer.style.pointerEvents = 'none';
  tempContainer.style.opacity = '0';
  document.body.appendChild(tempContainer);

  const offscreenMap = new MapLibreMap({
    container: tempContainer,
    style: OPENFREEMAP_STYLE_URL,
    center: [options.lng, options.lat],
    zoom: adjustedZoom,
    bearing: options.bearing,
    interactive: false,
    canvasContextAttributes: { preserveDrawingBuffer: true, antialias: true },
    fadeDuration: 0,
    attributionControl: false,
    pixelRatio: 1,
  });

  try {
    await document.fonts.ready;

    await new Promise<void>((resolve, reject) => {
      let settled = false;
      const timer = window.setTimeout(() => {
        if (!settled) {
          settled = true;
          resolve();
        }
      }, 12_000);

      const finish = () => {
        if (!settled) {
          settled = true;
          window.clearTimeout(timer);
          resolve();
        }
      };

      offscreenMap.on('style.load', () => {
        applyPosterTheme(offscreenMap, options.palette, options.showLabels);
      });

      offscreenMap.on('styledata', () => {
        applyPosterTheme(offscreenMap, options.palette, options.showLabels);
      });

      offscreenMap.once('idle', () => {
        applyPosterTheme(offscreenMap, options.palette, options.showLabels);
        offscreenMap.once('render', () => {
          window.setTimeout(finish, 120);
        });
        offscreenMap.triggerRepaint();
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

    // 2. Render del mapa WebGL en su rectángulo exacto
    const mapCanvas = offscreenMap.getCanvas();
    ctx.drawImage(mapCanvas, mapRect.x, mapRect.y, mapRect.w, mapRect.h);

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
