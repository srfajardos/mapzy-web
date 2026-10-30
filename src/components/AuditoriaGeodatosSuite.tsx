'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';
import { Terminal, Navigation, Copy, Check } from 'lucide-react';
// framer-motion unused

interface RegistroAuditoria {
  id_registro: string;
  nombre_punto: string;
  direccion_cruda: string;
  direccion_normalizada: string;
  municipio_declarado: string;
  municipio_oficial?: string;
  lat_corregida: number;
  lon_corregida: number;
  lat_original: number;
  lon_original: number;
  estado_calidad_final: string;
  es_duplicado_espacial_25m: boolean;
  distancia_vecino_mas_cercano_m: number | null;
  // Campos MVP 2
  formatted_address?: string;
  location_type?: string;
  desviacion_cliente_vs_api_m?: number;
  diagnostico_geocoding?: string;
  // Campos MVP 3
  pois_radio_1000m?: number;
  flujo_peatonal_500m?: number;
  canibalizacion_red_1km_pct?: number;
  location_score?: number;
  clasificacion_estrategica?: string;
}

const REGISTROS_BASE: RegistroAuditoria[] = [
  {
    id_registro: "LOC-1001",
    nombre_punto: "Centro Logístico Chicó Norte",
    direccion_cruda: "Calle 93 # 15 - 40",
    direccion_normalizada: "CL 93 15 40",
    municipio_declarado: "BOGOTA D.C.",
    municipio_oficial: "BOGOTA D.C.",
    lat_corregida: 4.6782,
    lon_corregida: -74.0521,
    lat_original: 4.6782,
    lon_original: -74.0521,
    estado_calidad_final: "APROBADO_CALIDAD_OK",
    es_duplicado_espacial_25m: false,
    distancia_vecino_mas_cercano_m: 7.63,
    formatted_address: "Cl. 93 #15-40, Chapinero, Bogotá, D.C.",
    location_type: "ROOFTOP",
    desviacion_cliente_vs_api_m: 2.3,
    diagnostico_geocoding: "EXACTO_CONFIRMADO (ROOFTOP)",
    pois_radio_1000m: 18,
    flujo_peatonal_500m: 14200,
    canibalizacion_red_1km_pct: 12.4,
    location_score: 91.5,
    clasificacion_estrategica: "TIER A - ALTA PRIORIDAD / EXPANSION"
  },
  {
    id_registro: "LOC-1002",
    nombre_punto: "C. Logístico Chico Nte (Duplicado)",
    direccion_cruda: "Cll 93 No. 15-40",
    direccion_normalizada: "CL 93 15 40",
    municipio_declarado: "BOGOTA D.C.",
    municipio_oficial: "BOGOTA D.C.",
    lat_corregida: 4.67825,
    lon_corregida: -74.05215,
    lat_original: 4.67825,
    lon_original: -74.05215,
    estado_calidad_final: "ALERTA_DUPLICADO_ESPACIAL",
    es_duplicado_espacial_25m: true,
    distancia_vecino_mas_cercano_m: 7.63,
    formatted_address: "Cl. 93 #15-40, Chapinero, Bogotá, D.C.",
    location_type: "ROOFTOP",
    desviacion_cliente_vs_api_m: 4.1,
    diagnostico_geocoding: "EXACTO_CONFIRMADO (ROOFTOP)",
    pois_radio_1000m: 18,
    flujo_peatonal_500m: 14200,
    canibalizacion_red_1km_pct: 12.4,
    location_score: 91.5,
    clasificacion_estrategica: "TIER A - ALTA PRIORIDAD / EXPANSION"
  },
  {
    id_registro: "LOC-1005",
    nombre_punto: "Agencia Teusaquillo (Ejes Invertidos)",
    direccion_cruda: "Avenida Calle 34 # 19-45",
    direccion_normalizada: "AV CL 34 19 45",
    municipio_declarado: "BOGOTA D.C.",
    municipio_oficial: "BOGOTA D.C.",
    lat_corregida: 4.6238,
    lon_corregida: -74.0715,
    lat_original: -74.0715,
    lon_original: 4.6238,
    estado_calidad_final: "CORREGIDO_EJES_INVERTIDOS",
    es_duplicado_espacial_25m: false,
    distancia_vecino_mas_cercano_m: 1240.5,
    formatted_address: "Av. Cl. 34 #19-45, Teusaquillo, Bogotá, D.C.",
    location_type: "ROOFTOP",
    desviacion_cliente_vs_api_m: 11200000.0,
    diagnostico_geocoding: "REPARADO_POR_GEOCODING (Ejes Invertidos)",
    pois_radio_1000m: 13,
    flujo_peatonal_500m: 9800,
    canibalizacion_red_1km_pct: 0.0,
    location_score: 84.2,
    clasificacion_estrategica: "TIER A - ALTA PRIORIDAD / EXPANSION"
  },
  {
    id_registro: "LOC-1006",
    nombre_punto: "Bodega Industrial San Mateo",
    direccion_cruda: "Autopista Sur # 30-15",
    direccion_normalizada: "AUTOPISTA SUR 30 15",
    municipio_declarado: "BOGOTA D.C.",
    municipio_oficial: "SOACHA",
    lat_corregida: 4.5794,
    lon_corregida: -74.2145,
    lat_original: 4.5794,
    lon_original: -74.2145,
    estado_calidad_final: "ALERTA_INCONSISTENCIA_MUNICIPIO",
    es_duplicado_espacial_25m: false,
    distancia_vecino_mas_cercano_m: 8520.0,
    formatted_address: "Autopista Sur #30-15, Soacha, Cundinamarca",
    location_type: "RANGE_INTERPOLATED",
    desviacion_cliente_vs_api_m: 8.5,
    diagnostico_geocoding: "DESVIACION_BAJA (Soacha)",
    pois_radio_1000m: 9,
    flujo_peatonal_500m: 5400,
    canibalizacion_red_1km_pct: 0.0,
    location_score: 68.7,
    clasificacion_estrategica: "TIER B - CONSOLIDACION OPERATIVA"
  },
  {
    id_registro: "LOC-2001",
    nombre_punto: "Hub Logístico El Poblado",
    direccion_cruda: "Carrera 43A # 14-50",
    direccion_normalizada: "KR 43A 14 50",
    municipio_declarado: "MEDELLIN",
    municipio_oficial: "MEDELLIN",
    lat_corregida: 6.2175,
    lon_corregida: -75.5672,
    lat_original: 6.2175,
    lon_original: -75.5672,
    estado_calidad_final: "APROBADO_CALIDAD_OK",
    es_duplicado_espacial_25m: false,
    distancia_vecino_mas_cercano_m: 5.2,
    formatted_address: "Cra. 43A #14-50, El Poblado, Medellín",
    location_type: "ROOFTOP",
    desviacion_cliente_vs_api_m: 1.8,
    diagnostico_geocoding: "EXACTO_CONFIRMADO (ROOFTOP)",
    pois_radio_1000m: 19,
    flujo_peatonal_500m: 18400,
    canibalizacion_red_1km_pct: 18.2,
    location_score: 94.8,
    clasificacion_estrategica: "TIER A - ALTA PRIORIDAD / EXPANSION"
  },
  {
    id_registro: "LOC-2003",
    nombre_punto: "Agencia Viva Sur (Inconsistencia Mpio)",
    direccion_cruda: "Cra 48 # 32B Sur-139",
    direccion_normalizada: "KR 48 32B SUR 139",
    municipio_declarado: "MEDELLIN",
    municipio_oficial: "ENVIGADO",
    lat_corregida: 6.1662,
    lon_corregida: -75.5885,
    lat_original: 6.1662,
    lon_original: -75.5885,
    estado_calidad_final: "ALERTA_INCONSISTENCIA_MUNICIPIO",
    es_duplicado_espacial_25m: false,
    distancia_vecino_mas_cercano_m: 6200.0,
    formatted_address: "Cra. 48 #32B Sur-139, Envigado, Antioquia",
    location_type: "ROOFTOP",
    desviacion_cliente_vs_api_m: 2.1,
    diagnostico_geocoding: "EXACTO_CONFIRMADO (Envigado)",
    pois_radio_1000m: 14,
    flujo_peatonal_500m: 11200,
    canibalizacion_red_1km_pct: 0.0,
    location_score: 86.4,
    clasificacion_estrategica: "TIER A - ALTA PRIORIDAD / EXPANSION"
  },
  {
    id_registro: "LOC-3001",
    nombre_punto: "Regional Cali Norte Chipichape",
    direccion_cruda: "Calle 38 Norte # 6N-35",
    direccion_normalizada: "CL 38 NORTE 6N 35",
    municipio_declarado: "CALI",
    municipio_oficial: "CALI",
    lat_corregida: 3.4752,
    lon_corregida: -76.5284,
    lat_original: 3.4752,
    lon_original: -76.5284,
    estado_calidad_final: "APROBADO_CALIDAD_OK",
    es_duplicado_espacial_25m: false,
    distancia_vecino_mas_cercano_m: 11400.0,
    formatted_address: "Cl. 38 Nte. #6N-35, Cali, Valle del Cauca",
    location_type: "ROOFTOP",
    desviacion_cliente_vs_api_m: 1.5,
    diagnostico_geocoding: "EXACTO_CONFIRMADO (ROOFTOP)",
    pois_radio_1000m: 15,
    flujo_peatonal_500m: 13100,
    canibalizacion_red_1km_pct: 0.0,
    location_score: 89.1,
    clasificacion_estrategica: "TIER A - ALTA PRIORIDAD / EXPANSION"
  },
  {
    id_registro: "LOC-6001",
    nombre_punto: "Centro Geoespacial Tunja Norte",
    direccion_cruda: "Avenida Universitaria # 45-10",
    direccion_normalizada: "AV UNIVERSITARIA 45 10",
    municipio_declarado: "TUNJA",
    municipio_oficial: "TUNJA",
    lat_corregida: 5.5542,
    lon_corregida: -73.3518,
    lat_original: 5.5542,
    lon_original: -73.3518,
    estado_calidad_final: "APROBADO_CALIDAD_OK",
    es_duplicado_espacial_25m: false,
    distancia_vecino_mas_cercano_m: 2800.0,
    formatted_address: "Av. Universitaria #45-10, Tunja, Boyacá",
    location_type: "ROOFTOP",
    desviacion_cliente_vs_api_m: 1.9,
    diagnostico_geocoding: "EXACTO_CONFIRMADO (ROOFTOP)",
    pois_radio_1000m: 13,
    flujo_peatonal_500m: 8600,
    canibalizacion_red_1km_pct: 0.0,
    location_score: 83.5,
    clasificacion_estrategica: "TIER A - ALTA PRIORIDAD / EXPANSION"
  }
];

export default function AuditoriaGeodatosSuite() {
  const [mvpActivo, setMvpActivo] = useState<1 | 2 | 3>(1);
  const [filtroCiudad, setFiltroCiudad] = useState<string>('TODOS');
  const [registroSeleccionado, setRegistroSeleccionado] = useState<RegistroAuditoria>(REGISTROS_BASE[0]);
  const [direccionSim, setDireccionSim] = useState<string>('Cra. 15 # 85 - 10 Bogota');
  const [municipioSim, setMunicipioSim] = useState<string>('BOGOTA D.C.');
  const [resultadoSim, setResultadoSim] = useState<string | null>(null);
  const [copiado, setCopiado] = useState<boolean>(false);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapInstanceRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const markersLayerRef = useRef<any>(null);

  // Filtrado de registros
  const registrosVisibles = useMemo(() => {
    if (filtroCiudad === 'TODOS') return REGISTROS_BASE;
    return REGISTROS_BASE.filter(r => r.municipio_declarado === filtroCiudad);
  }, [filtroCiudad]);

  // KPIs dinámicos
  const kpis = useMemo(() => {
    const total = registrosVisibles.length;
    const ok = registrosVisibles.filter(r => r.estado_calidad_final === 'APROBADO_CALIDAD_OK').length;
    const dup = registrosVisibles.filter(r => r.es_duplicado_espacial_25m).length;
    const inc = registrosVisibles.filter(r => r.estado_calidad_final.includes('INCONSISTENCIA') || r.estado_calidad_final.includes('INVERTIDOS')).length;
    return { total, ok, dup, inc };
  }, [registrosVisibles]);

  // Carga e inicialización de Leaflet
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let isMounted = true;

    const initMap = async () => {
      const L = (await import('leaflet')).default;
      if (!document.getElementById('leaflet-css')) {
        const link = document.createElement('link');
        link.id = 'leaflet-css';
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(link);
      }

      if (!mapContainerRef.current || !isMounted) return;

      if (!mapInstanceRef.current) {
        const m = L.map(mapContainerRef.current, {
          center: [4.7, -74.1],
          zoom: 11,
          zoomControl: true
        });

        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
          attribution: '&copy; OpenStreetMap & CartoDB | Mapzy Spatial UI Pro',
          maxZoom: 19
        }).addTo(m);

        markersLayerRef.current = L.layerGroup().addTo(m);
        mapInstanceRef.current = m;
      }

      // Dibujar marcadores según vista activa
      if (markersLayerRef.current) {
        markersLayerRef.current.clearLayers();

        registrosVisibles.forEach(r => {
          let color = '#10b981';
          if (mvpActivo === 1) {
            if (r.estado_calidad_final === 'ALERTA_DUPLICADO_ESPACIAL') color = '#f59e0b';
            else if (r.estado_calidad_final === 'ALERTA_INCONSISTENCIA_MUNICIPIO') color = '#a855f7';
            else if (r.estado_calidad_final === 'CORREGIDO_EJES_INVERTIDOS') color = '#38bdf8';
          } else if (mvpActivo === 2) {
            color = r.location_type === 'ROOFTOP' ? '#10b981' : '#38bdf8';
            if (r.desviacion_cliente_vs_api_m && r.desviacion_cliente_vs_api_m > 50 && r.desviacion_cliente_vs_api_m < 50000) {
              L.polyline([[r.lat_original, r.lon_original], [r.lat_corregida, r.lon_corregida]], {
                color: '#f59e0b', weight: 2, dashArray: '4, 6'
              }).addTo(markersLayerRef.current);
            }
          } else if (mvpActivo === 3) {
            color = (r.location_score || 0) >= 80 ? '#10b981' : '#facc15';
            L.circle([r.lat_corregida, r.lon_corregida], {
              radius: 1000, color: '#38bdf8', weight: 1, fillOpacity: 0.05
            }).addTo(markersLayerRef.current);
            L.circle([r.lat_corregida, r.lon_corregida], {
              radius: 500, color: '#10b981', weight: 1, dashArray: '4, 4', fillOpacity: 0.1
            }).addTo(markersLayerRef.current);
          }

          const marker = L.circleMarker([r.lat_corregida, r.lon_corregida], {
            radius: 8,
            fillColor: color,
            color: '#ffffff',
            weight: 1.5,
            fillOpacity: 0.95
          }).addTo(markersLayerRef.current);

          marker.on('click', () => {
            setRegistroSeleccionado(r);
          });
        });
      }
    };

    initMap();

    return () => {
      isMounted = false;
    };
  }, [registrosVisibles, mvpActivo]);

  const centrarPuntoEnMapa = (r: RegistroAuditoria) => {
    setRegistroSeleccionado(r);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([r.lat_corregida, r.lon_corregida], 15, { duration: 0.8 });
    }
  };

  const ejecutarNormalizadorRegex = () => {
    const norm = direccionSim.toUpperCase().trim()
      .replace(/(\bNO\.?\b|\bNRO\.?\b|\bNUM\.?\b|#)/g, ' ')
      .replace(/\b(CALLE|CLL|CL\.?)\b/g, 'CL')
      .replace(/\b(CARRERA|CRA|KRA|KR\.?|CR\.?)\b/g, 'KR')
      .replace(/\b(DIAGONAL|DIAG|DG\.?)\b/g, 'DG')
      .replace(/\b(TRANSVERSAL|TRANSV|TRV|TV\.?)\b/g, 'TV')
      .replace(/\b(AVENIDA|AVDA|AV\.?)\b/g, 'AV')
      .replace(/\s*-\s*/g, ' ')
      .replace(/\s+/g, ' ').trim();

    setResultadoSim(norm);
  };

  const copiarSnippet = (codigo: string) => {
    navigator.clipboard.writeText(codigo);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  const snippetSQL = `-- AUDITORÍA SQL: Deduplicación por Ventana y Validación de Límites Nacionales
WITH ConteoDirecciones AS (
    SELECT 
        id_registro, nombre_punto, direccion_normalizada, municipio_declarado,
        COUNT(*) OVER (PARTITION BY municipio_declarado, direccion_normalizada) AS repeticiones,
        ROW_NUMBER() OVER (PARTITION BY municipio_declarado, direccion_normalizada ORDER BY id_registro) AS ranking
    FROM ubicaciones_prevalidadas
)
SELECT * FROM ConteoDirecciones WHERE repeticiones > 1;`;

  return (
    <div className="w-full bg-[#020617] text-slate-100 font-sans p-4 sm:p-6 lg:p-8 rounded-3xl border border-slate-800 shadow-2xl space-y-6">
      
      {/* Selector de Pestañas MVP */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <span className="text-[11px] font-mono text-yellow-400 font-bold uppercase tracking-widest">
            Suite Geoespacial Mapzy
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            Auditoría de Geodatos &amp; Location Intelligence
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setMvpActivo(1)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
              mvpActivo === 1
                ? 'bg-yellow-400 text-[#1a2a44] shadow-[0_0_15px_rgba(250,204,21,0.3)]'
                : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
            }`}
          >
            1. Validación SQL + GeoPandas
          </button>
          <button
            onClick={() => setMvpActivo(2)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
              mvpActivo === 2
                ? 'bg-yellow-400 text-[#1a2a44] shadow-[0_0_15px_rgba(250,204,21,0.3)]'
                : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
            }`}
          >
            2. Google Maps API Schema
          </button>
          <button
            onClick={() => setMvpActivo(3)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
              mvpActivo === 3
                ? 'bg-yellow-400 text-[#1a2a44] shadow-[0_0_15px_rgba(250,204,21,0.3)]'
                : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
            }`}
          >
            3. Location Intelligence OSM
          </button>
        </div>
      </div>

      {/* Fila Bento: KPIs de Telemetría */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 font-mono">
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-3xl">
          <span className="text-[11px] text-slate-400 uppercase tracking-wider">Total Analizados</span>
          <div className="text-2xl font-black text-white mt-1">{kpis.total}</div>
          <span className="text-[10px] text-slate-500">EPSG:4326 &amp; EPSG:9377</span>
        </div>
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-3xl">
          <span className="text-[11px] text-emerald-400 uppercase tracking-wider">Calidad Aprobada</span>
          <div className="text-2xl font-black text-emerald-400 mt-1">{kpis.ok}</div>
          <span className="text-[10px] text-slate-500">Geometría y municipio OK</span>
        </div>
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-3xl">
          <span className="text-[11px] text-amber-400 uppercase tracking-wider">Duplicados (&lt;25m)</span>
          <div className="text-2xl font-black text-amber-400 mt-1">{kpis.dup}</div>
          <span className="text-[10px] text-slate-500">Matriz CTM12 en metros</span>
        </div>
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-3xl">
          <span className="text-[11px] text-purple-400 uppercase tracking-wider">Inconsistencias</span>
          <div className="text-2xl font-black text-purple-400 mt-1">{kpis.inc}</div>
          <span className="text-[10px] text-slate-500">DANE Point-in-Polygon</span>
        </div>
      </div>

      {/* Consola de Normalización en Vivo */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 sm:p-5">
        <div className="flex items-center gap-2 mb-3">
          <Navigation className="text-yellow-400" size={16} />
          <h3 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider">
            Probador de Nomenclatura Vial DANE / IGAC (Regex Engine)
          </h3>
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={direccionSim}
            onChange={(e) => setDireccionSim(e.target.value)}
            placeholder="Escribe una dirección: ej. Cll 93 # 15-40"
            className="flex-1 bg-[#020617] border border-slate-800 focus:border-yellow-400 text-white rounded-2xl px-4 py-2 text-xs font-mono outline-none"
          />
          <select
            value={municipioSim}
            onChange={(e) => setMunicipioSim(e.target.value)}
            className="bg-[#020617] border border-slate-800 text-white rounded-2xl px-3 py-2 text-xs font-mono outline-none"
          >
            <option value="BOGOTA D.C.">BOGOTÁ D.C.</option>
            <option value="MEDELLIN">MEDELLÍN</option>
            <option value="CALI">CALI</option>
            <option value="TUNJA">TUNJA</option>
          </select>
          <button
            onClick={ejecutarNormalizadorRegex}
            className="bg-yellow-400 hover:bg-yellow-300 text-[#1a2a44] font-bold text-xs px-5 py-2 rounded-2xl transition-all"
          >
            Normalizar
          </button>
        </div>
        {resultadoSim && (
          <div className="mt-3 p-3 bg-[#020617] border border-slate-800 rounded-2xl font-mono text-xs text-slate-300 flex items-center justify-between">
            <div>
              <span className="text-slate-500">Resultado Estandarizado:</span>{' '}
              <strong className="text-yellow-400">{resultadoSim}</strong>{' '}
              <span className="text-slate-500">| Municipio:</span> <strong className="text-sky-300">{municipioSim}</strong>
            </div>
            <span className="text-emerald-400 text-[11px] font-bold">✓ Regex OK</span>
          </div>
        )}
      </div>

      {/* Grid Cartográfico & Inspector Lateral */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Mapa Cartográfico */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Visor Cartográfico Interactivo
              </span>
              <select
                value={filtroCiudad}
                onChange={(e) => setFiltroCiudad(e.target.value)}
                className="bg-[#020617] border border-slate-800 text-slate-300 text-xs font-mono rounded-xl px-2.5 py-1 outline-none"
              >
                <option value="TODOS">Todas las Ciudades</option>
                <option value="BOGOTA D.C.">Bogotá D.C.</option>
                <option value="MEDELLIN">Medellín</option>
                <option value="CALI">Cali</option>
                <option value="TUNJA">Tunja</option>
              </select>
            </div>
            <div className="w-full h-[460px] rounded-2xl overflow-hidden border border-slate-800">
              <div ref={mapContainerRef} className="w-full h-full" />
            </div>
          </div>
          <p className="text-[11px] font-mono text-slate-500 mt-2">
            * Haz clic en cualquier marcador del mapa para cargar su telemetría en el inspector.
          </p>
        </div>

        {/* Inspector y Tabla */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          
          {/* Tarjeta Inspector */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 mb-3">
              <span className="text-xs font-mono text-slate-400 uppercase font-bold">Inspector Telemetría</span>
              <span className="px-2.5 py-0.5 rounded-lg bg-yellow-400/10 text-yellow-400 font-mono text-xs font-bold border border-yellow-400/30">
                {registroSeleccionado.id_registro}
              </span>
            </div>
            <div className="space-y-2 font-mono text-xs">
              <div><span className="text-slate-500">Punto:</span> <strong className="text-white">{registroSeleccionado.nombre_punto}</strong></div>
              <div><span className="text-slate-500">Dir. Normalizada:</span> <code className="text-yellow-400">{registroSeleccionado.direccion_normalizada}</code></div>
              <div><span className="text-slate-500">Municipio:</span> <span className="text-slate-200">{registroSeleccionado.municipio_declarado}</span> (DANE: <span className="text-sky-300">{registroSeleccionado.municipio_oficial}</span>)</div>
              <div><span className="text-slate-500">Coordenadas:</span> <code className="text-slate-300">{registroSeleccionado.lat_corregida.toFixed(4)}, {registroSeleccionado.lon_corregida.toFixed(4)}</code></div>
              <div><span className="text-slate-500">Distancia Vecino CTM12:</span> <strong className="text-emerald-400">{registroSeleccionado.distancia_vecino_mas_cercano_m} m</strong></div>
              {registroSeleccionado.location_score && (
                <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-slate-500">Location Score:</span>
                  <span className="text-sm font-bold text-yellow-400">{registroSeleccionado.location_score} / 100</span>
                </div>
              )}
            </div>
          </div>

          {/* Tabla de Registros */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 flex-1">
            <div className="text-xs font-mono text-slate-400 uppercase font-bold mb-2">Registros de Prueba</div>
            <div className="overflow-y-auto max-h-[240px] border border-slate-800 rounded-xl">
              <table className="w-full text-left font-mono text-xs">
                <thead className="bg-[#020617] text-slate-400 sticky top-0">
                  <tr>
                    <th className="p-2">ID</th>
                    <th className="p-2">Punto</th>
                    <th className="p-2 text-right">Acción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {registrosVisibles.map(r => (
                    <tr
                      key={r.id_registro}
                      onClick={() => centrarPuntoEnMapa(r)}
                      className={`hover:bg-slate-800/60 cursor-pointer transition-colors ${
                        registroSeleccionado.id_registro === r.id_registro ? 'bg-slate-800/40 text-yellow-400' : 'text-slate-300'
                      }`}
                    >
                      <td className="p-2 font-bold">{r.id_registro}</td>
                      <td className="p-2 truncate max-w-[140px]">{r.nombre_punto}</td>
                      <td className="p-2 text-right text-sky-400 text-[11px]">Centrar</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>

      {/* Terminal de Código SQL */}
      <div className="bg-[#020617] border border-slate-800 rounded-2xl overflow-hidden font-mono text-xs">
        <div className="bg-slate-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400">
            <Terminal size={14} className="text-yellow-400" />
            <span>auditoria_duplicados_sql.sql</span>
          </div>
          <button
            onClick={() => copiarSnippet(snippetSQL)}
            className="text-slate-400 hover:text-white flex items-center gap-1 text-[11px]"
          >
            {copiado ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
            {copiado ? 'Copiado' : 'Copiar'}
          </button>
        </div>
        <pre className="p-4 text-slate-300 overflow-x-auto leading-relaxed">{snippetSQL}</pre>
      </div>

    </div>
  );
}
