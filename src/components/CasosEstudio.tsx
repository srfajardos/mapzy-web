import React from 'react';
import Link from 'next/link';
import {
  FileCheck2,
  MapPinned,
  Layers3,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react';
import ComparativoOrthoDem from '@/components/ComparativoOrthoDem';

interface CasoTecnico {
  id: string;
  codigo: string;
  sector: string;
  titulo: string;
  desafio: string;
  metodologia: string;
  metricas: string[];
  entregables: string[];
  ctaHref: string;
  ctaLabel: string;
  icon: LucideIcon;
}

const CASOS_TECNICOS: CasoTecnico[] = [
  {
    id: 'caso-servidumbres',
    codigo: 'CASO 01 · PREDIAL & LEGAL',
    sector: 'Infraestructura Eléctrica (34.5 kV / 13.8 kV) · Metodología aplicada a Minería',
    titulo: 'Gestión Predial Integral y Expedientes de Servidumbre en Corredores Rurales',
    desafio:
      'Viabilizar acceso predial en corredores rurales con alta fragmentación, mezcla de propietarios saneados, sucesiones y posesiones sin paralizar obra ni asumir contingencias jurídicas.',
    metodologia:
      'Integración de matriz catastral SIG (IGAC + FMI), levantamiento de campo con ficha predial de daños e inventario forestal al 100 %, planos formales de linderos especiales, Informe Técnico-Jurídico (ITJ) por predio y estrategia contractual modular.',
    metricas: ['+230 planos de linderos', 'Inventario forestal 100 %', '3 minutas modulares'],
    entregables: [
      'Planos de Localización General y Linderos Especiales listos para Escritura Pública / ORIP.',
      'ITJ por predio clasificando propietarios, saneables/sucesiones y poseedores/baldíos.',
      'Paquete autocontenido (KML, pendientes, coberturas y fotos) para avalúo RAA y negociación formal.',
    ],
    ctaHref: '/servicios/servidumbres-mineras',
    ctaLabel: 'Ver servicio de Servidumbres Mineras',
    icon: FileCheck2,
  },
  {
    id: 'caso-fotogrametria',
    codigo: 'CASO 02 · FOTOGRAMETRÍA & 3D',
    sector: 'Minería / Canteras · Agisoft Metashape',
    titulo: 'Gemelo Digital Fotogramétrico, Nube Densa y DEM de Alta Resolución',
    desafio:
      'Sustituir levantamientos topográficos lentos y parciales por una base geométrica continua y auditable para cálculo volumétrico, seguimiento de frentes y soporte técnico ante la ANM.',
    metodologia:
      'Captura aérea sistemática con dron a baja altura (46.1 m), calibración fotogramétrica con control de reproyección subpíxel, generación de nube densa de alta densidad, malla 3D texturizada, ortomosaico RGB y DEM.',
    metricas: ['1.54 cm/px GSD', '59.1M pts (240 pts/m²)', '0.64 px reproyección'],
    entregables: [
      'Ortomosaico de alta resolución (18.212 × 13.405 px) y DEM a 6.46 cm/px.',
      'Malla tridimensional de 10.0 millones de caras para control de taludes y volúmenes.',
      'Reporte formal de procesamiento y control de calidad fotogramétrica.',
    ],
    ctaHref: '/servicios#tecnologia-sig',
    ctaLabel: 'Explorar Fotogrametría y SIG',
    icon: MapPinned,
  },
  {
    id: 'caso-modelamiento-geologico',
    codigo: 'CASO 03 · GEOLOGÍA 3D & CTM12',
    sector: 'Geología & Planificación Minera · LeapFrog + SIG',
    titulo: 'Modelamiento Geológico 3D y Cartografía Oficial CTM12 para Soporte de PTO',
    desafio:
      'Articular la superficie topográfica real con las unidades geológicas y criterios geotécnicos para sustentar reservas, diseño de bancos y secuencia de explotación ante la autoridad minera.',
    metodologia:
      'Construcción de Modelo Digital de Terreno (DTM) en MAGNA-SIRGAS Origen Nacional (CTM12), integración de información litológica y estructural en entorno 3D (LeapFrog) y empaquetado SIG coherente con los requerimientos de PTO y PMA.',
    metricas: ['MAGNA-SIRGAS CTM12', 'Modelo geológico 3D', 'Alineado a PTO / ANM'],
    entregables: [
      'Superficies DTM y curvas de nivel en sistema oficial Origen Nacional CTM12.',
      'Modelo geológico tridimensional y secciones estructurales para diseño minero y geotecnia.',
      'Base cartográfica unificada reutilizable para trámites PTO, EIA y PMA.',
    ],
    ctaHref: '/contacto',
    ctaLabel: 'Cotizar levantamiento o PTO',
    icon: Layers3,
  },
];

interface CasosEstudioProps {
  compact?: boolean;
}

export default function CasosEstudio({ compact = false }: CasosEstudioProps) {
  return (
    <section
      id="casos-de-estudio"
      className={`scroll-mt-24 ${
        compact ? 'py-20 bg-[#f8fafc]' : 'py-20 bg-[#f8fafc] border-t border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1a2a44] bg-yellow-400/25 border border-yellow-400/60 px-3.5 py-1.5 rounded-full mb-4">
            <ShieldCheck size={14} className="text-[#1a2a44]" />
            Evidencia Operativa · Casos Anonimizados
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-[#1a2a44] tracking-tight mb-4">
            Casos de Estudio Técnicos y Evidencia Real en Territorio
          </h2>
          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            Metodologías ejecutadas en proyectos reales de infraestructura, minería y geomática en
            Colombia. Por acuerdos de confidencialidad omitimos nombres de clientes, folios de
            matrícula y coordenadas sensibles, preservando intacto el rigor técnico y las métricas.
          </p>
        </div>

        {/* Comparativo interactivo Ortomosaico vs. DEM */}
        {!compact && (
          <div className="mb-14">
            <ComparativoOrthoDem />
          </div>
        )}

        {/* Tarjetas de los 3 casos */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {CASOS_TECNICOS.map((caso) => {
            const Icon = caso.icon;
            return (
              <article
                key={caso.id}
                className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-[#1a2a44]/30 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div className="p-7">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1a2a44] bg-yellow-400/20 px-2.5 py-1 rounded-md">
                      {caso.codigo}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#1a2a44] text-yellow-400 flex items-center justify-center shrink-0">
                      <Icon size={20} />
                    </div>
                  </div>

                  <p className="text-xs font-semibold text-slate-500 mb-2">{caso.sector}</p>
                  <h3 className="text-xl font-extrabold text-[#1a2a44] leading-snug mb-4">
                    {caso.titulo}
                  </h3>

                  {/* Chips de métricas reales */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {caso.metricas.map((metrica) => (
                      <span
                        key={metrica}
                        className="text-xs font-bold bg-[#1a2a44] text-yellow-400 px-2.5 py-1 rounded-lg"
                      >
                        {metrica}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-3 text-sm text-slate-600 leading-relaxed mb-5">
                    <p>
                      <strong className="text-[#1a2a44]">Desafío:</strong> {caso.desafio}
                    </p>
                    <p>
                      <strong className="text-[#1a2a44]">Metodología:</strong> {caso.metodologia}
                    </p>
                  </div>

                  <div className="border-t border-slate-100 pt-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                      Entregables clave
                    </p>
                    <ul className="space-y-2">
                      {caso.entregables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                        >
                          <CheckCircle2 size={14} className="text-yellow-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-7 py-4 bg-slate-50 border-t border-slate-100">
                  <Link
                    href={caso.ctaHref}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1a2a44] hover:text-yellow-600 transition-colors"
                  >
                    {caso.ctaLabel}
                    <ChevronRight size={16} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {compact && (
          <div className="mt-10 text-center">
            <Link
              href="/servicios#casos-de-estudio"
              className="inline-flex items-center gap-2 bg-[#1a2a44] text-yellow-400 px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#0f172a] transition-colors shadow-md"
            >
              Ver comparativo interactivo Ortomosaico vs. DEM
              <ChevronRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
