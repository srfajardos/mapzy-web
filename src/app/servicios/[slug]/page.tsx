import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  CheckCircle2,
  ChevronRight,
  ArrowLeft,
  MessageCircle,
  AlertTriangle,
  Database,
  Leaf,
  Zap,
  Globe,
  Compass,
  MapPinned,
  Layers,
  ShieldCheck,
  FileCheck2,
  type LucideIcon,
} from 'lucide-react';
import BackgroundVideo from '@/components/BackgroundVideo';
import ComparativoOrthoDem from '@/components/ComparativoOrthoDem';
import {
  SERVICIOS_LANDING,
  ENLACES_SERVICIOS_NAV,
  getServicioBySlug,
} from '@/data/servicios';

const SITE_URL = 'https://www.mapzy.com.co';
const WHATSAPP_NUMBER = '573202599940';

export const dynamicParams = false;

export function generateStaticParams(): Array<{ slug: string }> {
  // 'servidumbres-mineras' tiene su propia ruta estática dedicada.
  return SERVICIOS_LANDING.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const servicio = getServicioBySlug(params.slug);
  if (!servicio) {
    return { title: 'Servicio no encontrado | Mapzy' };
  }
  const pageUrl = `${SITE_URL}/servicios/${servicio.slug}`;
  return {
    title: servicio.metaTitle,
    description: servicio.metaDescription,
    keywords: servicio.keywords,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: servicio.metaTitle,
      description: servicio.metaDescription,
      url: pageUrl,
      siteName: 'Mapzy Colombia',
      locale: 'es_CO',
      type: 'website',
    },
  };
}

const ICONOS_SERVICIO: Record<string, LucideIcon> = {
  'geologia-mineria': Database,
  'gestion-ambiental': Leaf,
  'tecnologia-sig-fotogrametria': Zap,
  'ordenamiento-territorial': Globe,
};

const ICONOS_ETAPA: LucideIcon[] = [
  Compass,
  MapPinned,
  Layers,
  ShieldCheck,
  FileCheck2,
];

export default function ServicioLandingPage({ params }: { params: { slug: string } }) {
  const servicio = getServicioBySlug(params.slug);
  if (!servicio) {
    notFound();
  }

  const pageUrl = `${SITE_URL}/servicios/${servicio.slug}`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    servicio.whatsappMensaje
  )}`;
  const HeroIcon = ICONOS_SERVICIO[servicio.slug] ?? Layers;
  const otrosServicios = ENLACES_SERVICIOS_NAV.filter((s) => s.slug !== servicio.slug);

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: servicio.titulo,
    serviceType: servicio.tituloCorto,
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
    url: pageUrl,
    description: servicio.metaDescription,
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: servicio.faqs.map((faq) => ({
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
      { '@type': 'ListItem', position: 3, name: servicio.tituloCorto, item: pageUrl },
    ],
  };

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

      {/* Hero con video real de dron / modelo 3D */}
      <section className="relative bg-[#1a2a44] text-white py-24 md:py-28 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <BackgroundVideo
            sources={servicio.videoSources}
            poster={servicio.posterSrc}
            priority
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 z-[2] bg-gradient-to-b from-[#1a2a44]/65 via-[#1a2a44]/58 to-[#020617]/82" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <Link
            href="/servicios"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-yellow-300 hover:text-yellow-200 mb-6"
          >
            <ArrowLeft size={14} /> Volver a todos los servicios
          </Link>

          <div className="mb-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-yellow-300 bg-[#1a2a44]/75 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-yellow-400/40">
              <HeroIcon size={14} />
              {servicio.badge}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-6 [text-shadow:0_2px_18px_rgba(2,6,23,0.85)]">
            {servicio.titulo}
          </h1>

          <p className="text-base sm:text-xl text-slate-100 max-w-3xl leading-relaxed mb-8 [text-shadow:0_2px_14px_rgba(2,6,23,0.85)]">
            {servicio.heroSubtitulo}
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href={whatsappUrl}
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

      {/* Banda de respaldo técnico */}
      <section className="bg-[#020617] text-white border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {servicio.metricasBanda.map((m) => (
            <div key={m.etiqueta}>
              <p className="text-2xl md:text-3xl font-black text-yellow-400">{m.valor}</p>
              <p className="text-xs font-semibold text-slate-300 mt-1">{m.etiqueta}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Metodología en 5 etapas */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-yellow-600">
            Metodología Comprobada en Campo
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-[#1a2a44] mt-2 mb-4">
            {servicio.etapasTitulo}
          </h2>
          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            {servicio.etapasSubtitulo}
          </p>
        </div>

        <div className="space-y-6">
          {servicio.etapas.map((etapa, idx) => {
            const StepIcon = ICONOS_ETAPA[idx] ?? Layers;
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
                      <StepIcon size={20} />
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

      {/* Slider comparativo interactivo Ortomosaico vs. DEM (exclusivo en SIG / Fotogrametría) */}
      {servicio.incluirComparativoOrthoDem && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <ComparativoOrthoDem />
        </section>
      )}

      {/* Bloque diferenciador + tabla comparativa */}
      <section className="bg-[#1a2a44] text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-yellow-400">
                {servicio.diferenciadorEtiqueta}
              </span>
              <h2 className="text-3xl font-black mt-2 mb-4">
                {servicio.diferenciadorTitulo}
              </h2>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
                {servicio.diferenciadorDescripcion}
              </p>

              <div className="space-y-4">
                {servicio.diferenciadorTarjetas.map((tarjeta) => (
                  <div
                    key={tarjeta.titulo}
                    className="bg-white/5 border border-white/15 rounded-2xl p-5"
                  >
                    <h3 className="font-bold text-yellow-400 text-base mb-1">
                      {tarjeta.titulo}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-200 leading-relaxed">
                      {tarjeta.descripcion}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tabla comparativa */}
            <div className="bg-[#020617] border border-white/15 rounded-3xl p-6 md:p-8">
              <div className="flex items-center gap-2 text-yellow-400 text-xs font-bold uppercase tracking-wider mb-3">
                <AlertTriangle size={15} />
                {servicio.comparativa.etiqueta}
              </div>
              <h3 className="text-xl font-extrabold mb-6">{servicio.comparativa.titulo}</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="border-b border-white/15 text-slate-400">
                      <th className="py-3 pr-3 font-bold">Factor</th>
                      <th className="py-3 px-3 font-bold">
                        {servicio.comparativa.columnaAntes}
                      </th>
                      <th className="py-3 pl-3 font-bold text-yellow-400">
                        {servicio.comparativa.columnaMapzy}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {servicio.comparativa.filas.map((fila) => (
                      <tr key={fila.factor}>
                        <td className="py-3.5 pr-3 font-semibold text-white">{fila.factor}</td>
                        <td className="py-3.5 px-3 text-slate-400">{fila.antes}</td>
                        <td className="py-3.5 pl-3 text-slate-100">{fila.mapzy}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <span className="text-xs text-slate-300">
                    {servicio.articuloRelacionado.texto}
                  </span>
                  <Link
                    href={servicio.articuloRelacionado.href}
                    className="inline-flex items-center gap-1 text-xs font-bold text-yellow-400 hover:text-yellow-300"
                  >
                    {servicio.articuloRelacionado.label} <ChevronRight size={14} />
                  </Link>
                </div>

                {servicio.herramientasRelacionadas &&
                  servicio.herramientasRelacionadas.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {servicio.herramientasRelacionadas.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="inline-flex items-center gap-1 text-[11px] font-bold bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-full border border-white/15 transition-colors"
                        >
                          {item.label} <ChevronRight size={12} />
                        </Link>
                      ))}
                    </div>
                  )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Preguntas Frecuentes */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-2xl md:text-3xl font-black text-[#1a2a44] mb-8 text-center">
          Preguntas Frecuentes sobre {servicio.tituloCorto}
        </h2>
        <div className="space-y-4">
          {servicio.faqs.map((faq) => (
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
            {otrosServicios.map((otro) => (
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
          <h2 className="text-2xl md:text-3xl font-black mb-3">{servicio.ctaTitulo}</h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-sm md:text-base mb-8">
            {servicio.ctaDescripcion}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={whatsappUrl}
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
