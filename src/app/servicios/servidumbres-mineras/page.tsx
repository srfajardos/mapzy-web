import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  FileCheck2,
  MapPinned,
  Scale,
  Compass,
  FileText,
  CheckCircle2,
  ChevronRight,
  ArrowLeft,
  MessageCircle,
  ShieldCheck,
  AlertTriangle,
  type LucideIcon,
} from 'lucide-react';
import BackgroundVideo from '@/components/BackgroundVideo';
import { ENLACES_SERVICIOS_NAV } from '@/data/servicios';

const SITE_URL = 'https://www.mapzy.com.co';
const PAGE_URL = `${SITE_URL}/servicios/servidumbres-mineras`;
const WHATSAPP_URL =
  'https://wa.me/573202599940?text=' +
  encodeURIComponent(
    'Hola Mapzy, necesito asesoría para estructurar una Servidumbre Minera / Gestión Predial SIG (planos CTM12, ITJ o expediente Ley 1274).'
  );

export const metadata: Metadata = {
  title: 'Servidumbres Mineras y Gestión Predial SIG en Colombia (Ley 1274) | Mapzy',
  description:
    'Servicio llave en mano de gestión predial y expediente técnico-jurídico para servidumbres mineras, solares y de infraestructura en Colombia: dron CTM12, ficha predial, planos de linderos especiales, ITJ, insumos avalúo RAA y dossier Ley 1274 de 2009.',
  keywords: [
    'servidumbres mineras Colombia',
    'gestión predial minera SIG',
    'expediente servidumbre Ley 1274 de 2009',
    'planos de linderos especiales CTM12',
    'informe técnico jurídico predial ITJ',
    'avalúo servidumbre minera RAA',
    'servidumbres energía solar infraestructura Colombia',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Servidumbres Mineras y Gestión Predial SIG (Llave en Mano) | Mapzy',
    description:
      'Cartografía con dron en CTM12, ficha predial, planos de linderos para escritura pública, ITJ y dossier completo para negociación directa o avalúo judicial bajo Ley 685 y Ley 1274.',
    url: PAGE_URL,
    siteName: 'Mapzy Colombia',
    locale: 'es_CO',
    type: 'website',
  },
};

interface EtapaServicio {
  numero: string;
  titulo: string;
  resumen: string;
  entregables: string[];
  icon: LucideIcon;
}

const ETAPAS: EtapaServicio[] = [
  {
    numero: '01',
    titulo: 'Superposición Catastral y SIG (Título Minero / PTO vs. IGAC)',
    resumen:
      'Cruzamos los polígonos operativos de tu Título Minero o PTO (frentes de explotación, patios de acopio, botaderos y vías de acceso) con el catastro oficial IGAC y los Certificados de Tradición y Libertad (FMI), justificando únicamente el área estrictamente necesaria (Art. 166 Ley 685 de 2001).',
    entregables: [
      'Matriz maestra predial con código SIG único por predio y titularidad.',
      'Delimitación de áreas de ocupación temporal y franjas de acceso.',
      'Identificación temprana de traslapes, posesiones y determinantes ambientales.',
    ],
    icon: Compass,
  },
  {
    numero: '02',
    titulo: 'Levantamiento con Dron en CTM12, Ficha Predial e Inventario Forestal',
    resumen:
      'Capturamos ortomosaico y modelo digital de terreno en MAGNA-SIRGAS Origen Nacional (CTM12) y levantamos en campo las coberturas, cultivos, cercas, mejoras e inventario forestal al 100 %, articulando la gestión predial directamente con tu PMA o Licencia Ambiental.',
    entregables: [
      'Ortomosaico y base topográfica en MAGNA-SIRGAS Origen Nacional (CTM12).',
      'Ficha predial estandarizada de daños, mejoras y registro fotográfico georreferenciado.',
      'Inventario forestal al 100 % con variables dasométricas listo para trámite ante CAR/ANLA.',
    ],
    icon: MapPinned,
  },
  {
    numero: '03',
    titulo: 'Planos Formales y Redacción Jurídica de Linderos Especiales',
    resumen:
      'Generamos los planos oficiales requeridos por notaría, ORIP o despacho judicial, acompañados de la descripción jurídica de linderos en texto corrido (vértices, rumbos, distancias, colindantes con FMI y área en letras y números).',
    entregables: [
      'Plano de Localización General (ubicación veredal y vías de acceso).',
      'Plano de Linderos Especiales con cuadro de coordenadas CTM12 y áreas parciales/totales.',
      'Redacción técnica-jurídica de linderos lista para incorporar en Escritura Pública.',
    ],
    icon: FileText,
  },
  {
    numero: '04',
    titulo: 'Informe Técnico-Jurídico (ITJ) e Insumos para Avalúo RAA',
    resumen:
      'Clasificamos cada predio según su condición jurídica real (propietario saneado, copropiedad/sucesión, poseedor o baldío) y entregamos al avaluador inscrito en el RAA una carpeta autocontenida para blindar técnicamente la indemnización.',
    entregables: [
      'ITJ por predio definiendo qué instrumento contractual corresponde firmar sin riesgo de nulidad.',
      'Paquete para perito RAA: KML, plano de linderos, pendientes, coberturas y fotos de acceso/franja.',
      'Base técnica objetiva conforme al Art. 184 de la Ley 685 (uso del suelo, mejoras y perjuicios).',
    ],
    icon: ShieldCheck,
  },
  {
    numero: '05',
    titulo: 'Dossier de Negociación Directa Formal o Avalúo Judicial (Ley 1274)',
    resumen:
      'Estructuramos el expediente completo para surtir la etapa obligatoria de negociación directa (20 días calendario) con minutas diferenciadas por tipo de tenencia o, si no hay acuerdo, pasar sin reprocesos al trámite de avalúo judicial ante el Juez Civil Municipal.',
    entregables: [
      'Paquete de Aviso Formal de Iniciación de Negociación Directa y soporte de actas.',
      'Estructura documental modular: Promesa de Servidumbre, Acuerdo Saneable y Transacción de Daños.',
      'Expediente técnico-cartográfico listo para demanda de Avalúo Judicial (Ley 1274 de 2009).',
    ],
    icon: Scale,
  },
];

const PREGUNTAS_FRECUENTES = [
  {
    pregunta: '¿Por qué no basta con negociar de palabra con el dueño del predio?',
    respuesta:
      'Los acuerdos verbales o sin plano en CTM12 ni estudio de títulos (ITJ) suelen derivar en pagos a personas sin legitimación, disputas por linderos, reclamaciones repetidas por daños en cultivos y parálisis operativa. Un expediente formal protege tanto al titular minero como al propietario.',
  },
  {
    pregunta: '¿Qué pasa si el predio está en sucesión, posesión o no tiene escritura saneada?',
    respuesta:
      'Es uno de los escenarios más comunes en zonas rurales de Colombia. Mediante el ITJ y la separación modular de instrumentos (Acuerdo de Utilización de Franja/Saneable + Contrato de Transacción de Daños y Mejoras) se documenta la tenencia material real y se previenen pagos indebidos o bloqueos.',
  },
  {
    pregunta: '¿Cuál es el plazo de la etapa de negociación directa en servidumbres mineras?',
    respuesta:
      'Por remisión del artículo 27 de la Ley 1955 de 2019 a la Ley 1274 de 2009, la etapa obligatoria de negociación directa tiene un término de hasta veinte (20) días calendario desde el aviso formal. Si no se logra acuerdo, el expediente técnico-jurídico habilita el trámite ágil de avalúo judicial ante el Juez Civil Municipal.',
  },
  {
    pregunta: '¿Esta misma metodología aplica para proyectos solares o líneas eléctricas?',
    respuesta:
      'Sí. De hecho, nuestra metodología proviene de la ejecución real en corredores rurales de distribución eléctrica (34.5 kV y 13.8 kV) con más de 230 planos de linderos e ITJ, adaptada al marco minero (Ley 685 + Ley 1274) y a parques solares / líneas de conexión (Ley 56 de 1981 y Ley 1715).',
  },
];

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Servidumbres Mineras y Gestión Predial SIG en Colombia',
  serviceType: 'Consultoría de Gestión Predial, Cartografía CTM12 y Servidumbres Mineras',
  provider: {
    '@type': 'ProfessionalService',
    name: 'Mapzy S.A.S.',
    url: SITE_URL,
    telephone: '+57 320 259 9940',
  },
  areaServed: {
    '@type': 'Country',
    name: 'Colombia',
  },
  url: PAGE_URL,
  description:
    'Servicio llave en mano de gestión predial y expediente técnico-jurídico para servidumbres mineras y de infraestructura en Colombia: dron CTM12, ficha predial, planos de linderos especiales, ITJ e insumos para avalúo RAA bajo Ley 685 de 2001 y Ley 1274 de 2009.',
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: PREGUNTAS_FRECUENTES.map((faq) => ({
    '@type': 'Question',
    name: faq.pregunta,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.respuesta,
    },
  })),
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Servicios', item: `${SITE_URL}/servicios` },
    { '@type': 'ListItem', position: 3, name: 'Servidumbres Mineras y Gestión Predial SIG', item: PAGE_URL },
  ],
};

export default function ServidumbresMinerasPage() {
  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero con video real de dron */}
      <section className="relative bg-[#1a2a44] text-white py-24 md:py-28 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <BackgroundVideo
            sources={['/videos/servicio-ordenamiento.mp4', '/videos/hero-territorio.mp4']}
            poster="/videos/servicio-ordenamiento-poster.jpg"
            priority
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 z-[2] bg-gradient-to-b from-[#1a2a44]/60 via-[#1a2a44]/55 to-[#020617]/80" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <Link
            href="/servicios"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-yellow-300 hover:text-yellow-200 mb-6"
          >
            <ArrowLeft size={14} /> Volver a todos los servicios
          </Link>

          <div className="mb-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-yellow-300 bg-[#1a2a44]/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-yellow-400/40">
              <FileCheck2 size={14} />
              Servicio Llave en Mano · Ley 685 de 2001 + Ley 1274 de 2009
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-6 [text-shadow:0_2px_18px_rgba(2,6,23,0.85)]">
            Servidumbres Mineras y Gestión Predial SIG en Colombia
          </h1>

          <p className="text-base sm:text-xl text-slate-100 max-w-3xl leading-relaxed mb-8 [text-shadow:0_2px_14px_rgba(2,6,23,0.85)]">
            Tener título minero o PTO aprobado no garantiza acceso inmediato al terreno. Convertimos
            el cuello de botella predial en un expediente técnico-jurídico blindado: desde el vuelo
            con dron en <strong>CTM12</strong> hasta el <strong>Plano de Linderos Especiales</strong>{' '}
            para escritura pública o el dossier de <strong>Avalúo Judicial</strong>.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-yellow-400 text-[#1a2a44] px-6 py-3.5 rounded-xl font-extrabold text-sm hover:bg-yellow-300 transition-colors shadow-lg"
            >
              <MessageCircle size={18} />
              Evaluar mi proyecto por WhatsApp
            </a>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/25 px-6 py-3.5 rounded-xl font-bold text-sm transition-colors"
            >
              Subir polígono KML / SHP para cotizar
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Banda de respaldo real */}
      <section className="bg-[#020617] text-white border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-2xl md:text-3xl font-black text-yellow-400">+230</p>
            <p className="text-xs font-semibold text-slate-300 mt-1">
              Planos formales de localización y linderos estructurados
            </p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-black text-yellow-400">CTM12</p>
            <p className="text-xs font-semibold text-slate-300 mt-1">
              Cartografía oficial MAGNA-SIRGAS Origen Nacional
            </p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-black text-yellow-400">5 Etapas</p>
            <p className="text-xs font-semibold text-slate-300 mt-1">
              Desde cruce IGAC/FMI hasta dossier Ley 1274
            </p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-black text-yellow-400">3 Minutas</p>
            <p className="text-xs font-semibold text-slate-300 mt-1">
              Estrategia modular para propietarios, saneables y daños
            </p>
          </div>
        </div>
      </section>

      {/* Metodología en 5 etapas */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-yellow-600">
            Metodología Comprobada en Campo
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-[#1a2a44] mt-2 mb-4">
            Qué incluye nuestro expediente llave en mano
          </h2>
          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            Transferimos el rigor documental de corredores de infraestructura eléctrica (34.5 kV y
            13.8 kV) a la realidad operativa de títulos mineros, proyectos solares y vías de acceso
            en Colombia.
          </p>
        </div>

        <div className="space-y-6">
          {ETAPAS.map((etapa) => {
            const Icon = etapa.icon;
            return (
              <div
                key={etapa.numero}
                className="bg-[#f8fafc] border border-slate-200 rounded-3xl p-7 md:p-8 flex flex-col lg:flex-row gap-6 lg:gap-10"
              >
                <div className="lg:w-72 shrink-0">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-11 h-11 rounded-2xl bg-[#1a2a44] text-yellow-400 font-black text-sm flex items-center justify-center">
                      {etapa.numero}
                    </span>
                    <div className="w-11 h-11 rounded-2xl bg-yellow-400/20 text-[#1a2a44] flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                  </div>
                  <h3 className="text-xl font-extrabold text-[#1a2a44] leading-snug">
                    {etapa.titulo}
                  </h3>
                </div>

                <div className="flex-1">
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-5">
                    {etapa.resumen}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {etapa.entregables.map((entregable) => (
                      <div
                        key={entregable}
                        className="bg-white border border-slate-200 rounded-2xl p-3.5 flex items-start gap-2.5"
                      >
                        <CheckCircle2 size={16} className="text-yellow-500 shrink-0 mt-0.5" />
                        <span className="text-xs font-medium text-slate-700 leading-relaxed">
                          {entregable}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Estrategia contractual modular + comparativa */}
      <section className="bg-[#1a2a44] text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-yellow-400">
                Clave Jurídico-Operativa
              </span>
              <h2 className="text-3xl font-black mt-2 mb-4">
                Estrategia Modular según la Realidad de Cada Predio
              </h2>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
                En el campo colombiano rara vez todos los predios tienen escritura al día. Usar un
                único formato rígido frena la operación o genera nulidades. Estructuramos los
                insumos técnicos para tres instrumentos independientes:
              </p>

              <div className="space-y-4">
                <div className="bg-white/5 border border-white/15 rounded-2xl p-5">
                  <h3 className="font-bold text-yellow-400 text-base mb-1">
                    1. Promesa y Escritura de Servidumbre (Título Saneado)
                  </h3>
                  <p className="text-xs md:text-sm text-slate-200 leading-relaxed">
                    Para propietarios inscritos en ORIP: polígono en CTM12, linderos redactados en
                    texto jurídico y duración articulada a la vigencia del título minero (Art. 168
                    Ley 685).
                  </p>
                </div>
                <div className="bg-white/5 border border-white/15 rounded-2xl p-5">
                  <h3 className="font-bold text-yellow-400 text-base mb-1">
                    2. Acuerdo de Utilización de Franja / Saneable (Sucesiones o Posesiones)
                  </h3>
                  <p className="text-xs md:text-sm text-slate-200 leading-relaxed">
                    Documenta el uso temporal y la delimitación exacta de la posesión en GDB cuando
                    la tradición está pendiente de saneamiento, sin paralizar el cronograma.
                  </p>
                </div>
                <div className="bg-white/5 border border-white/15 rounded-2xl p-5">
                  <h3 className="font-bold text-yellow-400 text-base mb-1">
                    3. Transacción Independiente de Daños y Mejoras
                  </h3>
                  <p className="text-xs md:text-sm text-slate-200 leading-relaxed">
                    Soporta con ficha predial, inventario forestal y fotos georreferenciadas la
                    indemnización de cultivos, cercas y mejoras, cerrando reclamaciones futuras.
                  </p>
                </div>
              </div>
            </div>

            {/* Tabla comparativa de riesgo */}
            <div className="bg-[#020617] border border-white/15 rounded-3xl p-6 md:p-8">
              <div className="flex items-center gap-2 text-yellow-400 text-xs font-bold uppercase tracking-wider mb-3">
                <AlertTriangle size={15} />
                Reducción de Riesgo Operativo
              </div>
              <h3 className="text-xl font-extrabold mb-6">
                Negociación Informal vs. Expediente Mapzy
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="border-b border-white/15 text-slate-400">
                      <th className="py-3 pr-3 font-bold">Factor</th>
                      <th className="py-3 px-3 font-bold">Acuerdo informal</th>
                      <th className="py-3 pl-3 font-bold text-yellow-400">Expediente Mapzy</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    <tr>
                      <td className="py-3.5 pr-3 font-semibold text-white">Linderos</td>
                      <td className="py-3.5 px-3 text-slate-400">Croquis aproximados sin CTM12</td>
                      <td className="py-3.5 pl-3 text-slate-100">Dron CTM12 + Plano de Linderos Especiales</td>
                    </tr>
                    <tr>
                      <td className="py-3.5 pr-3 font-semibold text-white">Titularidad</td>
                      <td className="py-3.5 px-3 text-slate-400">Riesgo de pagar a quien no es dueño</td>
                      <td className="py-3.5 pl-3 text-slate-100">ITJ por predio (FMI, sucesiones y posesiones)</td>
                    </tr>
                    <tr>
                      <td className="py-3.5 pr-3 font-semibold text-white">Avalúo</td>
                      <td className="py-3.5 px-3 text-slate-400">Montos subjetivos sin soporte</td>
                      <td className="py-3.5 pl-3 text-slate-100">Paquete KML + daños + fotos listo para RAA</td>
                    </tr>
                    <tr>
                      <td className="py-3.5 pr-3 font-semibold text-white">Sin acuerdo (20 d)</td>
                      <td className="py-3.5 px-3 text-slate-400">Se empieza desde cero y se frena obra</td>
                      <td className="py-3.5 pl-3 text-slate-100">Dossier listo para Avalúo Judicial Ley 1274</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-4 flex-wrap">
                <span className="text-xs text-slate-300">
                  ¿Quieres leer el marco legal detallado?
                </span>
                <Link
                  href="/articulos/servidumbres-mineras-energeticas-colombia"
                  className="inline-flex items-center gap-1 text-xs font-bold text-yellow-400 hover:text-yellow-300"
                >
                  Leer guía legal completa <ChevronRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Preguntas Frecuentes */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-2xl md:text-3xl font-black text-[#1a2a44] mb-8 text-center">
          Preguntas Frecuentes sobre Servidumbres Mineras
        </h2>
        <div className="space-y-4">
          {PREGUNTAS_FRECUENTES.map((faq) => (
            <div
              key={faq.pregunta}
              className="bg-[#f8fafc] border border-slate-200 rounded-2xl p-6"
            >
              <h3 className="text-base font-extrabold text-[#1a2a44] mb-2">{faq.pregunta}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{faq.respuesta}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Navegación cruzada a los otros 4 servicios */}
      <section className="max-w-5xl mx-auto px-4 pb-12">
        <div className="border-t border-slate-200 pt-10">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500 text-center mb-5">
            Explora nuestras otras líneas de servicio
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {ENLACES_SERVICIOS_NAV.filter((s) => s.slug !== 'servidumbres-mineras').map((otro) => (
              <Link
                key={otro.slug}
                href={otro.href}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1a2a44] bg-[#f8fafc] hover:bg-yellow-400/20 border border-slate-200 hover:border-yellow-400 px-4 py-2.5 rounded-full transition-colors"
              >
                {otro.tituloCorto}
                <ChevronRight size={14} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="max-w-5xl mx-auto px-4 pb-20">
        <div className="bg-[#1a2a44] rounded-3xl p-8 md:p-12 text-center text-white border border-yellow-400/25 shadow-2xl">
          <h2 className="text-2xl md:text-3xl font-black mb-3">
            ¿Necesitas destrabar la gestión predial de tu proyecto?
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-sm md:text-base mb-8">
            Envíanos el polígono (KML/KMZ/SHP) o la ubicación del municipio y te entregamos un
            alcance técnico y cronograma para levantar el expediente completo.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-yellow-400 text-[#1a2a44] px-7 py-3.5 rounded-xl font-extrabold text-sm hover:bg-yellow-300 transition-colors"
            >
              <MessageCircle size={18} />
              Hablar por WhatsApp (+57 320 259 9940)
            </a>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 bg-white text-[#1a2a44] px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-slate-100 transition-colors"
            >
              Ir al Formulario GIS
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
