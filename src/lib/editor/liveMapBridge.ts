import type { Map as MapLibreMap } from 'maplibre-gl';

let liveMapInstance: MapLibreMap | null = null;

export function registerLiveMap(map: MapLibreMap | null): void {
  liveMapInstance = map;
}

export function getLiveMap(): MapLibreMap | null {
  return liveMapInstance;
}
