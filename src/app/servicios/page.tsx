import React from 'react';
import { Database, Leaf, Zap, Globe, Scale, ChevronRight, Radio, Box, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import BackgroundVideo from '@/components/BackgroundVideo';
import CasosEstudio from '@/components/CasosEstudio';

export const metadata = {
  title: 'Servicios | Mapzy - Geología, Servidumbres Mineras, Dron y Consultoría Ambiental',
  description:
    'Explora nuestros servicios técnicos en geología, servidumbres mineras y gestión predial SIG (Ley 1274), cartografía CTM12, fotogrametría con dron, modelado 3D, EIA/PMA y ordenamiento territorial en Colombia.',
};

interface ServicioDetallado {
  id: string;
  titulo: string;
  icon: LucideIcon;
  subtitulo: string;
  descripcion: string;
  caracteristicas: string[];
  videoSources: string[];
  posterSrc: string;
  badgeLabel: string;
  capturaLabel: string;
  isModel3D?: boolean;
  detalleHref?: string;
  detalleLabel?: string;
}

export default function ServiciosPage() {
  const serviciosDetallados: ServicioDetallado[] = [
    {
      id: 'geologia-mineria',
      titulo: 'Geología & Minería',
      icon: Database,
      subtitulo: 'Soluciones y exploración para el desarrollo responsable de recursos.',
      descripcion:
        'Nuestras capacidades en geología cubren desde la cartografía geológica de superficie y captura fotogramétrica con dron hasta el modelado tridimensional avanzado de depósitos minerales. Diseñamos planes de minería óptimos que garantizan eficiencia operativa y estricto cumplimiento ante la ANM.',
      caracteristicas: [
        'Cartografía y mapeo geológico de campo con apoyo de drones.',
        'Modelado tridimensional de yacimientos, frentes de explotación y cálculo de volúmenes.',
        'Estudios geotécnicos y estabilidad de taludes para obras civiles y mineras.',
        'Diseño y actualización de Planes de Trabajos y Obras (PTO).',
      ],
      videoSources: ['/videos/servicio-geologia.mp4'],
      posterSrc: '/videos/servicio-geologia-poster.jpg',
      badgeLabel: 'Modelo 3D · Agisoft Metashape',
      capturaLabel: 'Modelo tridimensional de cantera y frentes de explotación',
      isModel3D: true,
      detalleHref: '/servicios/geologia-mineria',
      detalleLabel: 'Ver alcance y entregables completos',
    },
    {
      id: 'gestion-ambiental',
      titulo: 'Gestión Ambiental',
      icon: Leaf,
      subtitulo: 'Sostenibilidad y cumplimiento normativo integral (MGEPEA 2026).',
      descripcion:
        'Ayudamos a nuestros clientes a navegar los marcos regulatorios ambientales de Colombia ante la ANLA y las CAR. Formulamos Estudios de Impacto Ambiental (EIA) alineados con la Resolución 0940 de 2026, gestionamos concesiones hídricas y diseñamos Planes de Manejo Ambiental (PMA) verificables.',
      caracteristicas: [
        'Estudios de Impacto Ambiental (EIA) y Diagnósticos Ambientales de Alternativas (DAA).',
        'Planes de Manejo Ambiental (PMA) con gestión climática e inventario GEI.',
        'Trámites de concesiones de aguas, ocupación de cauces y vertimientos.',
        'Auditorías ambientales, compensaciones y planes de cierre.',
      ],
      videoSources: [
        '/videos/servicio-ambiental.mp4',
        '/videos/drone-valle-aluvial.mp4',
        '/videos/hero-territorio.mp4',
      ],
      posterSrc: '/videos/servicio-ambiental-poster.jpg',
      badgeLabel: 'Operación Dron Mapzy',
      capturaLabel: 'Sobrevuelos de cuencas hídricas, valles aluviales y cobertura vegetal',
      detalleHref: '/servicios/gestion-ambiental',
      detalleLabel: 'Ver alcance y entregables completos',
    },
    {
      id: 'tecnologia-sig',
      titulo: 'Tecnología SIG',
      icon: Zap,
      subtitulo: 'Inteligencia espacial y fotogrametría para la toma de decisiones.',
      descripcion:
        'Transformamos capturas aéreas y datos de campo en valor geográfico bajo estándar CTM12 e IGAC. Desarrollamos Sistemas de Información Geográfica (SIG), modelos digitales de elevación (DEM), ortomosaicos de alta precisión y gemelos digitales que permiten monitorear activos y modelar escenarios territoriales.',
      caracteristicas: [
        'Levantamientos fotogramétricos con dron, ortofotos y modelos digitales de elevación (DEM).',
        'Desarrollo e integración de bases de datos espaciales (GDB ANLA / IGAC).',
        'Procesamiento de imágenes satelitales multiespectrales y nubes de puntos.',
        'Creación de visores web geográficos y gemelos digitales.',
      ],
      videoSources: ['/videos/servicio-sig.mp4'],
      posterSrc: '/videos/servicio-sig-poster.jpg',
      badgeLabel: 'Modelo 3D · Agisoft Metashape',
      capturaLabel: 'Reconstrucción fotogramétrica 3D, posiciones de vuelo y DEM',
      isModel3D: true,
      detalleHref: '/servicios/tecnologia-sig-fotogrametria',
      detalleLabel: 'Ver alcance y comparativo Ortomosaico vs. DEM',
    },
    {
      id: 'ordenamiento-territorial',
      titulo: 'Ordenamiento Territorial',
      icon: Globe,
      subtitulo: 'Planificación de espacios sostenibles, resilientes y conformes a norma.',
      descripcion:
        'Acompañamos a entes públicos y privados en la formulación y revisión de Planes de Ordenamiento Territorial (POT, PBOT y EOT). Aportamos análisis técnicos de gestión del riesgo (Ley 1523 de 2012), zonificación ecológica y capacidad de soporte del suelo.',
      caracteristicas: [
        'Estudios básicos y detallados de amenazas, vulnerabilidad y riesgo.',
        'Zonificación ecológica, ambiental y determinantes POMCA.',
        'Estudios de clasificación, expansión y capacidad de soporte del suelo.',
        'Consultoría técnica para formulación y revisión de POT, PBOT y EOT.',
      ],
      videoSources: [
        '/videos/servicio-ordenamiento.mp4',
        '/videos/servicios-bg.mp4',
        '/videos/drone-cenital-rio.mp4',
      ],
      posterSrc: '/videos/servicio-ordenamiento-poster.jpg',
      badgeLabel: 'Operación Dron Mapzy',
      capturaLabel: 'Sobrevuelos de trama urbana, corredores viales y mapeo territorial',
      detalleHref: '/servicios/ordenamiento-territorial',
      detalleLabel: 'Ver alcance y entregables completos',
    },
    {
      id: 'servidumbres-gestion-predial',
      titulo: 'Servidumbres Mineras y Gestión Predial SIG',
      icon: Scale,
      subtitulo: 'Expediente técnico-jurídico llave en mano (Ley 685 de 2001 y Ley 1274 de 2009).',
      descripcion:
        'Convertimos el cuello de botella predial en un dossier blindado para titulares mineros, proyectos solares e infraestructura en Colombia. Integramos cruce catastral IGAC/FMI, dron en CTM12, ficha predial e inventario forestal al 100 %, planos de linderos especiales, ITJ y soporte para negociación directa o avalúo judicial.',
      caracteristicas: [
        'Superposición Título Minero / PTO vs. Catastro IGAC y Certificados de Tradición (FMI).',
        'Dron en MAGNA-SIRGAS Origen Nacional (CTM12), ficha predial de daños e inventario forestal 100 %.',
        'Planos de Localización General, Linderos Especiales y texto jurídico listo para Escritura Pública / ORIP.',
        'Informe Técnico-Jurídico (ITJ), insumos para avalúo RAA y dossier de Negociación Directa o Ley 1274.',
      ],
      videoSources: ['/videos/hero-territorio.mp4', '/videos/drone-valle-aluvial.mp4'],
      posterSrc: '/videos/hero-territorio-poster.jpg',
      badgeLabel: 'Servicio Estratégico · CTM12',
      capturaLabel: 'Levantamiento de corredores rurales, áreas operativas y linderos prediales',
      detalleHref: '/servicios/servidumbres-mineras',
      detalleLabel: 'Ver expediente completo de Servidumbres Mineras',
    },
  ];

  return (
    <div className="bg-white pb-16">
      {/* Header Section with Drone Video Reel & Soft Translucent Overlay */}
      <div className="bg-[#1a2a44] text-white py-24 md:py-28 px-4 mb-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <BackgroundVideo
            sources={[
              '/videos/servicios-bg.mp4',
              '/videos/drone-valle-aluvial.mp4',
              '/videos/drone-cenital-rio.mp4',
            ]}
            poster="/videos/servicios-bg-poster.jpg"
            priority
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 z-[2] bg-gradient-to-b from-[#1a2a44]/40 via-[#1a2a44]/32 to-[#1a2a44]/48" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <span className="text-yellow-300 font-bold uppercase tracking-widest text-xs mb-4 inline-block bg-[#1a2a44]/55 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-yellow-400/35 shadow-sm">
            Portafolio Técnico · Captura Aérea y Modelado 3D
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-6 [text-shadow:0_2px_18px_rgba(2,6,23,0.8)]">
            Nuestros Servicios
          </h1>
          <p className="text-lg md:text-xl text-white max-w-2xl mx-auto font-light [text-shadow:0_2px_14px_rgba(2,6,23,0.82)]">
            Ofrecemos soluciones geoespaciales integrales basadas en rigor científico, fotogrametría con dron y experiencia operativa en el territorio colombiano.
          </p>
        </div>
      </div>

      {/* Services List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {serviciosDetallados.map((servicio, idx) => {
          const Icon = servicio.icon;
          const isModel = Boolean(servicio.isModel3D);
          return (
            <section
              id={servicio.id}
              key={servicio.id}
              className={`scroll-mt-28 flex flex-col lg:flex-row gap-12 items-center ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Content Panel */}
              <div className="flex-1">
                <div className="text-yellow-500 mb-6 bg-yellow-400/10 w-16 h-16 rounded-2xl flex items-center justify-center">
                  <Icon size={32} />
                </div>
                <h2 className="text-3xl font-extrabold text-[#1a2a44] mb-3">{servicio.titulo}</h2>
                <h3 className="text-lg font-semibold text-yellow-600 mb-4">{servicio.subtitulo}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{servicio.descripcion}</p>

                <ul className="space-y-3">
                  {servicio.caracteristicas.map((caract, cIdx) => (
                    <li key={cIdx} className="flex items-start gap-3">
                      <span className="text-yellow-500 mt-1 shrink-0">✔</span>
                      <span className="text-gray-700 text-sm font-medium">{caract}</span>
                    </li>
                  ))}
                </ul>

                {servicio.detalleHref && (
                  <div className="mt-7">
                    <Link
                      href={servicio.detalleHref}
                      className="inline-flex items-center gap-2 bg-[#1a2a44] text-yellow-400 px-5 py-3 rounded-xl font-bold text-sm hover:bg-[#0f172a] transition-colors shadow-md"
                    >
                      {servicio.detalleLabel ?? 'Ver detalle técnico'}
                      <ChevronRight size={16} />
                    </Link>
                  </div>
                )}
              </div>

              {/* Visual Video Showcase Panel */}
              <div
                className={`flex-1 w-full aspect-[16/10] rounded-3xl relative overflow-hidden group shadow-xl border ${
                  isModel ? 'bg-white border-slate-200' : 'bg-[#020617] border-slate-800'
                }`}
              >
                <BackgroundVideo
                  sources={servicio.videoSources}
                  poster={servicio.posterSrc}
                  className={`absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105 ${
                    isModel ? 'object-contain pb-16 pt-2 bg-white' : 'object-cover'
                  }`}
                />

                {/* Overlay contrast */}
                {!isModel && (
                  <div className="absolute inset-0 z-[2] bg-gradient-to-t from-[#020617]/75 via-[#1a2a44]/10 to-transparent" />
                )}

                {/* Top badge */}
                <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 bg-[#1a2a44]/90 backdrop-blur-md text-yellow-400 text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border border-yellow-400/30 shadow-sm">
                  {isModel ? <Box size={12} /> : <Radio size={12} className="animate-pulse" />}
                  {servicio.badgeLabel}
                </div>

                {/* Bottom info overlay */}
                <div
                  className={`absolute bottom-0 inset-x-0 px-6 py-4 z-10 flex items-end justify-between gap-4 ${
                    isModel
                      ? 'bg-[#1a2a44]/95 backdrop-blur-md border-t border-white/10'
                      : 'pb-6'
                  }`}
                >
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-yellow-400 font-bold block mb-0.5 [text-shadow:0_1px_6px_rgba(2,6,23,0.8)]">
                      Área Operativa
                    </span>
                    <p className="text-lg md:text-xl font-extrabold text-white leading-tight [text-shadow:0_2px_10px_rgba(2,6,23,0.8)]">
                      {servicio.titulo}
                    </p>
                    <p className="text-xs text-slate-100 mt-0.5 [text-shadow:0_1px_6px_rgba(2,6,23,0.8)]">
                      {servicio.capturaLabel}
                    </p>
                  </div>
                  <div className="w-11 h-11 bg-[#020617]/70 border border-yellow-400/40 text-yellow-400 rounded-2xl flex items-center justify-center shrink-0 shadow-lg">
                    <Icon size={22} />
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Casos de Estudio Técnicos Anonimizados + Comparativo Ortomosaico vs. DEM */}
      <div className="mt-24">
        <CasosEstudio />
      </div>

      {/* Call To Action */}
      <div className="max-w-5xl mx-auto px-4 mt-16">
        <div className="bg-[#f8fafc] border border-gray-100 rounded-[3rem] p-12 lg:p-16 text-center shadow-lg">
          <h2 className="text-3xl font-extrabold text-[#1a2a44] mb-4">
            ¿Tienes un proyecto en mente?
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto mb-8">
            Hablemos sobre cómo nuestras herramientas geoespaciales, vuelos de dron, modelado 3D y consultoría ambiental pueden impulsar tu proyecto asegurando el cumplimiento normativo.
          </p>
          <Link
            href="/#contacto"
            className="inline-flex items-center justify-center gap-2 bg-[#1a2a44] text-white px-8 py-4 rounded-xl font-bold hover:bg-yellow-400 hover:text-[#1a2a44] transition-all duration-300 transform hover:scale-105"
          >
            Iniciar Consulta SIG <ChevronRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
