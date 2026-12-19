export const OPENFREEMAP_STYLE_URL = 'https://tiles.openfreemap.org/styles/positron';

export interface MapPalette {
  land: string;
  water: string;
  nature: string;
  roadMain: string;
  roadStreet: string;
  roadMinor: string;
  building: string;
  border: string;
  text: string;
}

export type ThemeId =
  | 'light'
  | 'dark'
  | 'mapzy'
  | 'blueprint'
  | 'terracota'
  | 'hackerman';

export interface PosterTheme {
  id: ThemeId;
  name: string;
  description: string;
  isDark: boolean;
  colors: MapPalette;
}

export type PaperSizeId = 'A4' | 'A3' | 'A2' | '50x70cm' | '70x100cm' | '50x50cm';

export interface PaperSizeOption {
  id: PaperSizeId;
  name: string;
  label: string;
  widthMm: number;
  heightMm: number;
  isSquare?: boolean;
  hdLong: number;
  printLong: number;
}

export type TextOverlayStyle = 'museum' | 'classic' | 'minimal' | 'gradient';
export type PosterFont = 'serif' | 'sans' | 'mono';
export type CenterMarkerStyle = 'none' | 'pin' | 'heart' | 'compass';
export type FrameColorId = 'white' | 'cream' | 'obsidian';

export const FRAME_STYLES: Record<
  FrameColorId,
  { name: string; bg: string; text: string; subtext: string; border: string; line: string }
> = {
  white: {
    name: 'Blanco Galería',
    bg: '#ffffff',
    text: '#0f172a',
    subtext: '#475569',
    border: '#e2e8f0',
    line: '#cbd5e1',
  },
  cream: {
    name: 'Papel Algodón',
    bg: '#f7f3eb',
    text: '#1f1a14',
    subtext: '#6b5e4c',
    border: '#dfd5c3',
    line: '#cbbda5',
  },
  obsidian: {
    name: 'Negro Museo',
    bg: '#09090b',
    text: '#f8fafc',
    subtext: '#94a3b8',
    border: '#27272a',
    line: '#3f3f46',
  },
};

export const POSTER_THEMES: PosterTheme[] = [
  {
    id: 'light',
    name: 'Blanco Galería',
    description: 'Minimalismo nórdico de alto contraste',
    isDark: false,
    colors: {
      land: '#ffffff',
      water: '#d4dce6',
      nature: '#f1f5f0',
      roadMain: '#111827',
      roadStreet: '#4b5563',
      roadMinor: '#b8c0cc',
      building: '#e5e7eb',
      border: '#9ca3af',
      text: '#111827',
    },
  },
  {
    id: 'dark',
    name: 'Noir Obsidiana',
    description: 'Elegancia nocturna en negro y plata',
    isDark: true,
    colors: {
      land: '#09090b',
      water: '#18181b',
      nature: '#111315',
      roadMain: '#fafafa',
      roadStreet: '#a1a1aa',
      roadMinor: '#3f3f46',
      building: '#18181b',
      border: '#52525b',
      text: '#f4f4f5',
    },
  },
  {
    id: 'mapzy',
    name: 'Mapzy Dorado',
    description: 'Azul institucional y vías en oro',
    isDark: true,
    colors: {
      land: '#1a2a44',
      water: '#0f1b2e',
      nature: '#1e3252',
      roadMain: '#facc15',
      roadStreet: '#e2e8f0',
      roadMinor: '#475569',
      building: '#233657',
      border: '#facc15',
      text: '#f8fafc',
    },
  },
  {
    id: 'blueprint',
    name: 'Blueprint Técnico',
    description: 'Estética de plano arquitectónico',
    isDark: true,
    colors: {
      land: '#172e6e',
      water: '#0f1f4d',
      nature: '#1c3780',
      roadMain: '#ffffff',
      roadStreet: '#93c5fd',
      roadMinor: '#3b67b5',
      building: '#1d3c8c',
      border: '#60a5fa',
      text: '#ffffff',
    },
  },
  {
    id: 'terracota',
    name: 'Terracota Andina',
    description: 'Tonos cálidos de tierra y arcilla',
    isDark: false,
    colors: {
      land: '#f6efe6',
      water: '#b8d0d6',
      nature: '#dce3d5',
      roadMain: '#7c2d12',
      roadStreet: '#b45309',
      roadMinor: '#d6c7b4',
      building: '#eadfce',
      border: '#9a3412',
      text: '#431407',
    },
  },
  {
    id: 'hackerman',
    name: 'Terminal Verde',
    description: 'Estética digital en verde fósforo',
    isDark: true,
    colors: {
      land: '#030705',
      water: '#07140d',
      nature: '#051a0f',
      roadMain: '#22c55e',
      roadStreet: '#16a34a',
      roadMinor: '#14532d',
      building: '#062815',
      border: '#4ade80',
      text: '#4ade80',
    },
  },
];

export const MAP_THEMES_BY_ID: Record<ThemeId, PosterTheme> = POSTER_THEMES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<ThemeId, PosterTheme>
);

export const PAPER_SIZES: PaperSizeOption[] = [
  { id: 'A4', name: 'A4', label: '21 × 29.7 cm', widthMm: 210, heightMm: 297, hdLong: 1800, printLong: 3200 },
  { id: 'A3', name: 'A3', label: '29.7 × 42 cm', widthMm: 297, heightMm: 420, hdLong: 1800, printLong: 3200 },
  { id: 'A2', name: 'A2', label: '42 × 59.4 cm', widthMm: 420, heightMm: 594, hdLong: 1800, printLong: 3200 },
  { id: '50x70cm', name: '50×70', label: '50 × 70 cm', widthMm: 500, heightMm: 700, hdLong: 1800, printLong: 3200 },
  { id: '70x100cm', name: '70×100', label: '70 × 100 cm', widthMm: 700, heightMm: 1000, hdLong: 1800, printLong: 3200 },
  { id: '50x50cm', name: 'Cuadrado', label: '50 × 50 cm', widthMm: 500, heightMm: 500, isSquare: true, hdLong: 1600, printLong: 2600 },
];

export const HARMONIC_PALETTES: Array<{ name: string; colors: MapPalette }> = [
  {
    name: 'Café de Altura',
    colors: {
      land: '#f5efe6',
      water: '#c9d6df',
      nature: '#d8e2dc',
      roadMain: '#3e2723',
      roadStreet: '#6d4c41',
      roadMinor: '#d7ccc8',
      building: '#e8ded1',
      border: '#5d4037',
      text: '#2c1810',
    },
  },
  {
    name: 'Salvia Botánica',
    colors: {
      land: '#f1f5ef',
      water: '#bfd4d8',
      nature: '#cfe0cb',
      roadMain: '#1f3a2e',
      roadStreet: '#4a6b5b',
      roadMinor: '#c1d0c7',
      building: '#e1e8df',
      border: '#2f5241',
      text: '#162920',
    },
  },
  {
    name: 'Crepúsculo Pacífico',
    colors: {
      land: '#1e1b2e',
      water: '#12101f',
      nature: '#28233d',
      roadMain: '#f59e0b',
      roadStreet: '#f472b6',
      roadMinor: '#4c436b',
      building: '#2c2742',
      border: '#c084fc',
      text: '#fef3c7',
    },
  },
  {
    name: 'Carbón y Cobre',
    colors: {
      land: '#18181b',
      water: '#0c0c0e',
      nature: '#202220',
      roadMain: '#e07a5f',
      roadStreet: '#f2cc8f',
      roadMinor: '#3f3f46',
      building: '#27272a',
      border: '#e07a5f',
      text: '#fafaf9',
    },
  },
  {
    name: 'Mar Caribe',
    colors: {
      land: '#fdfaf3',
      water: '#155e75',
      nature: '#d9ead3',
      roadMain: '#0f172a',
      roadStreet: '#0e7490',
      roadMinor: '#cbd5e1',
      building: '#eee7d7',
      border: '#0891b2',
      text: '#0f172a',
    },
  },
  {
    name: 'Vino y Marfil',
    colors: {
      land: '#faf3e8',
      water: '#d6ccc2',
      nature: '#e5ddd3',
      roadMain: '#581c2e',
      roadStreet: '#9f4a5c',
      roadMinor: '#dfd2c3',
      building: '#efe5d6',
      border: '#72243b',
      text: '#3c101d',
    },
  },
  {
    name: 'Ártico Nocturno',
    colors: {
      land: '#0b192c',
      water: '#060f1c',
      nature: '#112640',
      roadMain: '#38bdf8',
      roadStreet: '#cbd5e1',
      roadMinor: '#284569',
      building: '#132a46',
      border: '#7dd3fc',
      text: '#e0f2fe',
    },
  },
];

export function formatCoordinates(lat: number, lng: number): string {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}° ${latDir} · ${Math.abs(lng).toFixed(4)}° ${lngDir}`;
}
