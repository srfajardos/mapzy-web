const MAPLIBRE_WORKER_URL = '/vendor/maplibre-gl-worker.js';

let configured = false;

/**
 * Configura la URL estática del Web Worker de MapLibre GL v6 (evita que
 * Next.js 14 / Webpack 5 devuelva text/html para maplibre-gl-worker.mjs).
 */
export function configureMapLibreWorker(setWorkerUrlFn: (url: string) => void): void {
  if (configured) return;
  setWorkerUrlFn(MAPLIBRE_WORKER_URL);
  configured = true;
}
