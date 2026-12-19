import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Map,
  Network,
  FileSpreadsheet,
  Activity,
  ChevronRight,
  type LucideIcon,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Suite Geoespacial y Herramientas Interactivas | Mapzy',
  description:
    'Suite interactiva de evaluación de viabilidad territorial, monitoreo de riesgo sísmico y vial, visualización institucional y estudio cartográfico para Colombia.',
  alternates: {
    canonical: 'https://www.mapzy.com.co/herramientas',
  },
};

interface HerramientaPublica {
  slug: string;
  titulo: string;
  descripcion: string;
  icono: LucideIcon;
  tag: string;
}

interface BloqueHerramientas {
  id: string;
  etiqueta: string;
  titulo: string;
  descripcion: string;
  items: HerramientaPublica[];
}

const BLOQUES: BloqueHerramientas[] = [
  {
    id: 'evaluacion-riesgo',
    etiqueta: 'Bloque 01 · Territorio y Riesgo',
    titulo: 'Evaluación Territorial y Riesgo',
    descripcion:
      'Instrumentos interactivos para tamizar restricciones ambientales, determinantes de ordenamiento y amenazas sismológicas o viales antes de invertir en campo.',
    items: [
      {
        slug: 'matriz-exclusion',
        titulo: 'Matriz de Exclusión Geoespacial',
        descripcion:
          'Evaluador de viabilidad territorial con filtros de veto absoluto (Páramos, RUNAP, Ley 2ª, POMCA), fricción normativa y atractores financieros con guardado local.',
        icono: FileSpreadsheet,
        tag: 'Evaluación Territorial',
      },
      {
        slug: 'geo-risk',
        titulo: 'GeoRisk Colombia',
        descripcion:
          'Monitor de inteligencia geográfica para la visualización de eventos sismológicos recientes y corredores viales prioritarios en el territorio colombiano.',
        icono: Activity,
        tag: 'Monitor de Riesgos',
      },
    ],
  },
  {
    id: 'visualizacion-cartografica',
    etiqueta: 'Bloque 02 · Cartografía e Institucionalidad',
    titulo: 'Visualización Cartográfica e Institucional',
    descripcion:
      'Recursos interactivos para comprender el marco institucional colombiano y diseñar representaciones cartográficas de municipios del país.',
    items: [
      {
        slug: 'estado-colombiano',
        titulo: 'Estructura Atómica del Estado Colombiano',
        descripcion:
          'Mapa conceptual e interactivo desarrollado en D3.js para explorar ramas del poder público, ministerios, cortes, órganos de control y entes autónomos.',
        icono: Network,
        tag: 'Visor Interactivo D3',
      },
      {
        slug: 'editor-mapas',
        titulo: 'Mapzy Genesis Studio (Editor de Pósters)',
        descripcion:
          'Diseña pósters cartográficos de cualquier ciudad o municipio de Colombia y el mundo con paletas personalizadas, tipografía editorial y descarga directa en PNG/PDF listo para imprenta.',
        icono: Map,
        tag: 'Estudio Cartográfico',
      },
    ],
  },
];

export default function HerramientasHubPage() {
  return (
    <div className="bg-white pb-20">
      <div className="bg-[#1a2a44] text-white py-20 px-4 mb-16 relative overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <span className="text-yellow-400 font-bold uppercase tracking-widest text-xs mb-3 inline-block bg-yellow-400/10 px-3.5 py-1 rounded-full border border-yellow-400/25">
            Recursos Abiertos · Colombia
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-6">
            Suite Geoespacial y Herramientas Interactivas
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto font-light">
            Herramientas abiertas de análisis territorial, monitoreo de riesgos, institucionalidad pública y diseño cartográfico para proyectos en Colombia.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {BLOQUES.map((bloque) => (
          <section key={bloque.id} id={bloque.id} className="scroll-mt-24">
            <div className="max-w-3xl mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-yellow-600">
                {bloque.etiqueta}
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-[#1a2a44] mt-1 mb-2">
                {bloque.titulo}
              </h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                {bloque.descripcion}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {bloque.items.map((h) => {
                const Icon = h.icono;
                return (
                  <article
                    key={h.slug}
                    className="p-8 rounded-3xl bg-[#f8fafc] border border-slate-200 hover:border-yellow-400 hover:bg-yellow-50/30 transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-[#1a2a44] text-yellow-400 flex items-center justify-center mb-5 shadow-md">
                        <Icon size={24} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full inline-block mb-3">
                        {h.tag}
                      </span>
                      <h3 className="text-2xl font-bold text-[#1a2a44] group-hover:text-yellow-700 transition-colors mb-2 leading-snug">
                        {h.titulo}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed mb-6">
                        {h.descripcion}
                      </p>
                    </div>
                    <Link
                      href={`/herramientas/${h.slug}`}
                      className="inline-flex items-center gap-2 font-bold text-[#1a2a44] group-hover:text-yellow-700 transition-colors text-sm"
                    >
                      Abrir herramienta{' '}
                      <ChevronRight
                        size={16}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </Link>
                  </article>
                );
              })}
            </div>
          </section>
        ))}

        {/* Puente hacia servicios especializados */}
        <section className="bg-[#1a2a44] text-white rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-yellow-400/20">
          <div className="max-w-2xl">
            <h2 className="text-xl md:text-2xl font-black mb-2">
              ¿Necesitas llevar estos análisis a un expediente oficial ante ANLA, ANM o CAR?
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Complementamos estas herramientas abiertas con vuelos fotogramétricos con dron en CTM12, EIA, PMA, PTO, ECRR y gestión predial para servidumbres.
            </p>
          </div>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 bg-yellow-400 text-[#1a2a44] px-6 py-3.5 rounded-xl font-extrabold text-sm hover:bg-yellow-300 transition-colors shrink-0"
          >
            Solicitar Consulta SIG <ChevronRight size={16} />
          </Link>
        </section>
      </div>
    </div>
  );
}
