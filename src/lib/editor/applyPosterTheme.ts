import type {
  ExpressionSpecification,
  Map as MapLibreMap,
  StyleSpecification,
} from 'maplibre-gl';
import { OPENFREEMAP_STYLE_URL, type MapPalette } from '@/data/mapThemes';

const NATURE_IDS = new Set([
  'park',
  'landcover_wood',
  'landcover_ice_shelf',
  'landcover_glacier',
]);

const ROAD_MAIN_IDS = new Set([
  'highway_motorway_inner',
  'highway_motorway_subtle',
  'highway_motorway_casing',
  'tunnel_motorway_inner',
  'tunnel_motorway_casing',
  'highway_motorway_bridge_inner',
  'highway_motorway_bridge_casing',
]);

const ROAD_MAJOR_IDS = new Set([
  'highway_major_inner',
  'highway_major_subtle',
  'highway_major_casing',
]);

const ROAD_MINOR_PREFIXES = [
  'highway_minor',
  'highway_path',
  'road_pier',
  'railway',
  'aeroway-runway',
  'aeroway-taxiway',
];

const BOUNDARY_IDS = new Set(['boundary_2', 'boundary_3', 'boundary_disputed']);

type PaintKey =
  | 'background-color'
  | 'fill-color'
  | 'fill-opacity'
  | 'fill-outline-color'
  | 'line-color'
  | 'line-opacity'
  | 'text-color'
  | 'text-halo-color';

type PaintValue = string | number | ExpressionSpecification;

let cachedBaseStyle: StyleSpecification | null = null;

function buildMajorRoadExpression(palette: MapPalette): ExpressionSpecification {
  return [
    'match',
    ['get', 'class'],
    ['motorway', 'trunk', 'primary'],
    palette.roadMain,
    palette.roadStreet,
  ];
}

function safePaint(
  map: MapLibreMap,
  layerId: string,
  property: PaintKey,
  value: PaintValue
): void {
  try {
    map.setPaintProperty(layerId, property, value);
  } catch {
    // Algunas capas vectoriales no soportan todas las propiedades de pintura.
  }
}

function safeLayout(
  map: MapLibreMap,
  layerId: string,
  property: 'visibility',
  value: 'visible' | 'none'
): void {
  try {
    map.setLayoutProperty(layerId, property, value);
  } catch {
    // Ignorar silenciosamente si la capa no admite el atributo.
  }
}

/**
 * Descarga una sola vez el estilo base de OpenFreeMap (positron), lo clona y
 * hornea directamente los colores del póster y la visibilidad de etiquetas
 * antes de pasarlo a MapLibre (evita carreras de eventos `styledata` al exportar).
 */
export async function getThemedStyle(
  palette: MapPalette,
  showLabels: boolean
): Promise<StyleSpecification> {
  if (!cachedBaseStyle) {
    const res = await fetch(OPENFREEMAP_STYLE_URL, { cache: 'force-cache' });
    if (!res.ok) {
      throw new Error('No se pudo descargar el estilo cartográfico base.');
    }
    cachedBaseStyle = (await res.json()) as StyleSpecification;
  }

  const cloned = structuredClone(cachedBaseStyle);
  const majorExpr = buildMajorRoadExpression(palette);

  for (const rawLayer of cloned.layers) {
    const layer = rawLayer as {
      id: string;
      type: string;
      paint?: Record<string, unknown>;
      layout?: Record<string, unknown>;
    };
    const id = layer.id;
    const paint = (layer.paint ??= {});
    const layout = (layer.layout ??= {});

    if (layer.type === 'background') {
      paint['background-color'] = palette.land;
      continue;
    }

    if (id === 'landuse_residential' && layer.type === 'fill') {
      paint['fill-color'] = palette.land;
      paint['fill-opacity'] = 0.4;
      continue;
    }

    if (NATURE_IDS.has(id) && layer.type === 'fill') {
      paint['fill-color'] = palette.nature;
      continue;
    }

    if (id === 'water' && layer.type === 'fill') {
      paint['fill-color'] = palette.water;
      paint['fill-opacity'] = 1;
      continue;
    }

    if (id === 'waterway' && layer.type === 'line') {
      paint['line-color'] = palette.water;
      continue;
    }

    if (id === 'building' && layer.type === 'fill') {
      paint['fill-color'] = palette.building;
      paint['fill-outline-color'] = palette.building;
      continue;
    }

    if ((id === 'road_area_pier' || id === 'aeroway-area') && layer.type === 'fill') {
      paint['fill-color'] = palette.building;
      continue;
    }

    if (ROAD_MAIN_IDS.has(id) && layer.type === 'line') {
      paint['line-color'] = palette.roadMain;
      if (id.endsWith('_casing')) {
        paint['line-opacity'] = 0.25;
      }
      continue;
    }

    if (ROAD_MAJOR_IDS.has(id) && layer.type === 'line') {
      paint['line-color'] = majorExpr;
      if (id.endsWith('_casing')) {
        paint['line-opacity'] = 0.2;
      }
      continue;
    }

    if (layer.type === 'line' && ROAD_MINOR_PREFIXES.some((p) => id.startsWith(p))) {
      paint['line-color'] = palette.roadMinor;
      continue;
    }

    if (BOUNDARY_IDS.has(id) && layer.type === 'line') {
      paint['line-color'] = palette.border;
      continue;
    }

    if (layer.type === 'symbol') {
      layout.visibility = showLabels ? 'visible' : 'none';
      if (showLabels) {
        if ('text-color' in paint) {
          paint['text-color'] = palette.text;
        }
        if ('text-halo-color' in paint) {
          paint['text-halo-color'] = palette.land;
        }
      }
    }
  }

  return cloned;
}

/**
 * Aplica la paleta editorial de póster sobre las capas vectoriales activas
 * de OpenFreeMap (positron) en tiempo real sin recargar tiles.
 */
export function applyPosterTheme(
  map: MapLibreMap,
  palette: MapPalette,
  showLabels: boolean
): void {
  const style = map.getStyle();
  const layers = style?.layers;
  if (!layers) return;

  const majorExpr = buildMajorRoadExpression(palette);

  for (const layer of layers) {
    const id = layer.id;

    if (layer.type === 'background') {
      safePaint(map, id, 'background-color', palette.land);
      continue;
    }

    if (id === 'landuse_residential' && layer.type === 'fill') {
      safePaint(map, id, 'fill-color', palette.land);
      safePaint(map, id, 'fill-opacity', 0.4);
      continue;
    }

    if (NATURE_IDS.has(id) && layer.type === 'fill') {
      safePaint(map, id, 'fill-color', palette.nature);
      continue;
    }

    if (id === 'water' && layer.type === 'fill') {
      safePaint(map, id, 'fill-color', palette.water);
      safePaint(map, id, 'fill-opacity', 1);
      continue;
    }

    if (id === 'waterway' && layer.type === 'line') {
      safePaint(map, id, 'line-color', palette.water);
      continue;
    }

    if (id === 'building' && layer.type === 'fill') {
      safePaint(map, id, 'fill-color', palette.building);
      safePaint(map, id, 'fill-outline-color', palette.building);
      continue;
    }

    if ((id === 'road_area_pier' || id === 'aeroway-area') && layer.type === 'fill') {
      safePaint(map, id, 'fill-color', palette.building);
      continue;
    }

    if (ROAD_MAIN_IDS.has(id) && layer.type === 'line') {
      safePaint(map, id, 'line-color', palette.roadMain);
      if (id.endsWith('_casing')) {
        safePaint(map, id, 'line-opacity', 0.25);
      }
      continue;
    }

    if (ROAD_MAJOR_IDS.has(id) && layer.type === 'line') {
      safePaint(map, id, 'line-color', majorExpr);
      if (id.endsWith('_casing')) {
        safePaint(map, id, 'line-opacity', 0.2);
      }
      continue;
    }

    if (layer.type === 'line' && ROAD_MINOR_PREFIXES.some((p) => id.startsWith(p))) {
      safePaint(map, id, 'line-color', palette.roadMinor);
      continue;
    }

    if (BOUNDARY_IDS.has(id) && layer.type === 'line') {
      safePaint(map, id, 'line-color', palette.border);
      continue;
    }

    if (layer.type === 'symbol') {
      safeLayout(map, id, 'visibility', showLabels ? 'visible' : 'none');
      if (showLabels) {
        safePaint(map, id, 'text-color', palette.text);
        safePaint(map, id, 'text-halo-color', palette.land);
      }
    }
  }
}
