import type { Map as MapLibreMap } from 'maplibre-gl';
import type { MapPalette } from '@/data/mapThemes';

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

const ROAD_STREET_IDS = new Set([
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

function safePaint(
  map: MapLibreMap,
  layerId: string,
  property: PaintKey,
  value: string | number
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
 * Aplica la paleta editorial de póster sobre las 55 capas vectoriales
 * de OpenFreeMap (positron) sin requerir API key ni recargar tiles.
 */
export function applyPosterTheme(
  map: MapLibreMap,
  palette: MapPalette,
  showLabels: boolean
): void {
  const style = map.getStyle();
  const layers = style?.layers;
  if (!layers) return;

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

    if (ROAD_STREET_IDS.has(id) && layer.type === 'line') {
      safePaint(map, id, 'line-color', palette.roadStreet);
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
