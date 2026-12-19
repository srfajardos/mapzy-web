import { create } from 'zustand';
import {
  MAP_THEMES_BY_ID,
  type CenterMarkerStyle,
  type FrameColorId,
  type MapPalette,
  type PaperSizeId,
  type PosterFont,
  type TextOverlayStyle,
  type ThemeId,
} from '@/data/mapThemes';

interface MapState {
  lat: number;
  lng: number;
  zoom: number;
  bearing: number;
  viewportSignal: number;
  theme: ThemeId;
  isCustomMode: boolean;
  mapColors: MapPalette;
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
  previewMapHeight: number;
  setViewport: (lat: number, lng: number, zoom: number, bearing?: number) => void;
  flyToLocation: (
    lat: number,
    lng: number,
    zoom: number,
    title?: string,
    subtitle?: string
  ) => void;
  requestViewportChange: (updates: { zoom?: number; bearing?: number }) => void;
  setTheme: (themeId: ThemeId) => void;
  setIsCustomMode: (isCustom: boolean) => void;
  setMapColor: (key: keyof MapPalette, color: string) => void;
  applyPalette: (palette: MapPalette) => void;
  setText: (title: string, subtitle: string) => void;
  setShowCoords: (show: boolean) => void;
  setCustomCoordsText: (text: string) => void;
  setOrientation: (orientation: 'portrait' | 'landscape') => void;
  setPaperSize: (size: PaperSizeId) => void;
  setTextStyle: (style: TextOverlayStyle) => void;
  setFont: (font: PosterFont) => void;
  setShowLabels: (show: boolean) => void;
  setShowFrame: (show: boolean) => void;
  setFrameColor: (color: FrameColorId) => void;
  setLabelScale: (scale: number) => void;
  setCenterMarker: (marker: CenterMarkerStyle) => void;
  setPreviewDimensions: (width: number, height: number) => void;
}

const DEFAULT_THEME = MAP_THEMES_BY_ID.mapzy;

export const useMapStore = create<MapState>((set) => ({
  lat: 6.2442,
  lng: -75.5812,
  zoom: 12.2,
  bearing: 0,
  viewportSignal: 0,
  theme: 'mapzy',
  isCustomMode: false,
  mapColors: { ...DEFAULT_THEME.colors },
  title: 'MEDELLÍN',
  subtitle: 'ANTIOQUIA · COLOMBIA',
  showCoords: true,
  customCoordsText: '',
  orientation: 'portrait',
  paperSize: '50x70cm',
  textStyle: 'museum',
  font: 'serif',
  showLabels: false,
  showFrame: true,
  frameColor: 'white',
  labelScale: 1,
  centerMarker: 'none',
  previewMapWidth: 460,
  previewMapHeight: 540,

  setViewport: (lat, lng, zoom, bearing) =>
    set((state) => ({
      lat,
      lng,
      zoom,
      bearing: bearing !== undefined ? bearing : state.bearing,
    })),

  flyToLocation: (lat, lng, zoom, title, subtitle) =>
    set((state) => ({
      lat,
      lng,
      zoom,
      bearing: 0,
      title: title !== undefined ? title : state.title,
      subtitle: subtitle !== undefined ? subtitle : state.subtitle,
      viewportSignal: state.viewportSignal + 1,
    })),

  requestViewportChange: (updates) =>
    set((state) => ({
      zoom: updates.zoom !== undefined ? updates.zoom : state.zoom,
      bearing: updates.bearing !== undefined ? updates.bearing : state.bearing,
      viewportSignal: state.viewportSignal + 1,
    })),

  setTheme: (themeId) =>
    set({
      theme: themeId,
      isCustomMode: false,
      mapColors: { ...MAP_THEMES_BY_ID[themeId].colors },
    }),

  setIsCustomMode: (isCustomMode) => set({ isCustomMode }),

  setMapColor: (key, color) =>
    set((state) => ({
      isCustomMode: true,
      mapColors: { ...state.mapColors, [key]: color },
    })),

  applyPalette: (palette) =>
    set({
      isCustomMode: true,
      mapColors: { ...palette },
    }),

  setText: (title, subtitle) => set({ title, subtitle }),
  setShowCoords: (showCoords) => set({ showCoords }),
  setCustomCoordsText: (customCoordsText) => set({ customCoordsText }),
  setOrientation: (orientation) => set({ orientation }),
  setPaperSize: (paperSize) => set({ paperSize }),
  setTextStyle: (textStyle) => set({ textStyle }),
  setFont: (font) => set({ font }),
  setShowLabels: (showLabels) => set({ showLabels }),
  setShowFrame: (showFrame) => set({ showFrame }),
  setFrameColor: (frameColor) => set({ frameColor }),
  setLabelScale: (labelScale) => set({ labelScale }),
  setCenterMarker: (centerMarker) => set({ centerMarker }),
  setPreviewDimensions: (previewMapWidth, previewMapHeight) =>
    set({ previewMapWidth, previewMapHeight }),
}));
