'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { MoveHorizontal, Layers, Mountain, Camera } from 'lucide-react';

interface MetricaAgisoft {
  etiqueta: string;
  valor: string;
  detalle: string;
}

const METRICAS_VERIFICADAS: MetricaAgisoft[] = [
  { etiqueta: 'Resolución Ortomosaico', valor: '1.54 cm/px', detalle: 'GSD en terreno' },
  { etiqueta: 'Nube Densa de Puntos', valor: '59.1 M', detalle: '240 puntos / m²' },
  { etiqueta: 'Malla 3D Reconstruida', valor: '10.0 M', detalle: 'caras texturizadas' },
  { etiqueta: 'Resolución DEM', valor: '6.46 cm/px', detalle: 'modelo de elevación' },
  { etiqueta: 'Error de Reproyección', valor: '0.64 px', detalle: 'precisión subpíxel' },
  { etiqueta: 'Alineación Fotográfica', valor: '100 %', detalle: '189 / 189 cámaras' },
];

export default function ComparativoOrthoDem() {
  const [posicion, setPosicion] = useState<number>(50);

  return (
    <div className="bg-[#020617] rounded-3xl border border-white/15 overflow-hidden shadow-2xl">
      {/* Cabecera técnica */}
      <div className="px-6 py-5 border-b border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-yellow-400 mb-1">
            <Layers size={14} />
            Evidencia Fotogramétrica Real · Agisoft Metashape
          </span>
          <h3 className="text-lg md:text-xl font-extrabold text-white">
            Comparativo Interactivo: Ortomosaico Dron vs. Modelo Digital de Elevación (DEM)
          </h3>
        </div>

        {/* Botones rápidos de vista */}
        <div className="inline-flex items-center rounded-xl bg-white/5 border border-white/10 p-1 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setPosicion(100)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              posicion >= 90
                ? 'bg-yellow-400 text-[#1a2a44]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Ortomosaico
          </button>
          <button
            type="button"
            onClick={() => setPosicion(50)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              posicion > 10 && posicion < 90
                ? 'bg-yellow-400 text-[#1a2a44]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            50 / 50
          </button>
          <button
            type="button"
            onClick={() => setPosicion(0)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              posicion <= 10
                ? 'bg-yellow-400 text-[#1a2a44]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            DEM
          </button>
        </div>
      </div>

      {/* Visor interactivo 16:9 */}
      <div className="relative w-full aspect-video select-none bg-[#0f172a] overflow-hidden">
        {/* Capa base: DEM */}
        <Image
          src="/images/portafolio/dem-elevacion.webp"
          alt="Modelo Digital de Elevación (DEM) generado con dron a 6.46 cm/px por Mapzy"
          fill
          sizes="(max-width: 1024px) 100vw, 1100px"
          className="object-cover pointer-events-none"
        />

        {/* Capa superior recortada: Ortomosaico RGB */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - posicion}% 0 0)` }}
        >
          <Image
            src="/images/portafolio/ortomosaico-dron.webp"
            alt="Ortomosaico RGB de alta resolución capturado con dron a 1.54 cm/px por Mapzy"
            fill
            sizes="(max-width: 1024px) 100vw, 1100px"
            className="object-cover"
          />
        </div>

        {/* Etiquetas flotantes */}
        <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 bg-[#020617]/80 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full border border-white/20 pointer-events-none">
          <Camera size={13} className="text-yellow-400" />
          Ortomosaico RGB · 1.54 cm/px
        </div>
        <div className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 bg-[#020617]/80 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full border border-white/20 pointer-events-none">
          <Mountain size={13} className="text-yellow-400" />
          DEM Elevación · 6.46 cm/px
        </div>

        {/* Línea divisoria + manija */}
        <div
          className="absolute top-0 bottom-0 z-10 w-0.5 bg-yellow-400 shadow-[0_0_12px_rgba(250,204,21,0.9)] pointer-events-none"
          style={{ left: `${posicion}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-yellow-400 text-[#1a2a44] flex items-center justify-center shadow-xl border-2 border-[#020617]">
            <MoveHorizontal size={20} />
          </div>
        </div>

        {/* Control accesible sobre toda el área */}
        <input
          type="range"
          min={0}
          max={100}
          value={posicion}
          onChange={(e) => setPosicion(Number(e.target.value))}
          aria-label="Desliza para comparar el Ortomosaico RGB con el Modelo Digital de Elevación"
          className="absolute inset-0 z-20 w-full h-full opacity-0 cursor-ew-resize"
        />

        {/* Leyenda inferior */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 bg-[#020617]/75 backdrop-blur-md text-slate-200 text-[11px] font-medium px-3.5 py-1 rounded-full border border-white/15 pointer-events-none whitespace-nowrap">
          Arrastra de izquierda a derecha para inspeccionar el relieve · Captura anonimizada
        </div>
      </div>

      {/* Cinta de métricas verificadas (Trust Engineering) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-white/10 bg-[#0f172a]/90 border-t border-white/10">
        {METRICAS_VERIFICADAS.map((item) => (
          <div key={item.etiqueta} className="p-4 text-center">
            <p className="text-lg md:text-xl font-black text-yellow-400 leading-tight">
              {item.valor}
            </p>
            <p className="text-[11px] font-bold text-white mt-1 leading-tight">{item.etiqueta}</p>
            <p className="text-[10px] text-slate-400 mt-0.5">{item.detalle}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
