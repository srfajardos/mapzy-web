import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Calendar,
  Clock,
  ChevronRight,
  ShieldAlert,
  HelpCircle,
  CheckCircle2,
  Compass,
} from 'lucide-react';
import { ARTICULOS_EDITORIALES, getArticuloBySlug } from '@/data/articulos';
import PrintArticleButton from '@/components/PrintArticleButton';

const SITE_URL = 'https://www.mapzy.com.co';

interface PageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return ARTICULOS_EDITORIALES.map((articulo) => ({
    slug: articulo.slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const articulo = getArticuloBySlug(params.slug);

  if (!articulo) {
    return {
      title: 'Artículo no encontrado',
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = `${SITE_URL}/articulos/${articulo.slug}`;

  return {
    title: articulo.titulo,
    description: articulo.metaDescription,
    keywords: articulo.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${articulo.titulo} | Mapzy`,
      description: articulo.metaDescription,
      url: canonicalUrl,
      siteName: 'Mapzy Colombia',
      locale: 'es_CO',
      type: 'article',
      publishedTime: articulo.fechaPublicacion,
      authors: ['Sergio Ricardo Fajardo - Mapzy'],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${articulo.titulo} | Mapzy`,
      description: articulo.metaDescription,
    },
  };
}

export default function ArticuloDinamicoPage({ params }: PageProps) {
  const articulo = getArticuloBySlug(params.slug);

  if (!articulo) {
    notFound();
  }

  const canonicalUrl = `${SITE_URL}/articulos/${articulo.slug}`;
  const relacionados = ARTICULOS_EDITORIALES.filter((a) => a.slug !== articulo.slug).slice(0, 3);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: articulo.titulo,
    description: articulo.metaDescription,
    datePublished: articulo.fechaPublicacion,
    dateModified: articulo.fechaPublicacion,
    inLanguage: 'es-CO',
    mainEntityOfPage: canonicalUrl,
    author: {
      '@type': 'Organization',
      name: 'Mapzy S.A.S.',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Mapzy S.A.S.',
      url: SITE_URL,
    },
    keywords: articulo.keywords.join(', '),
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: articulo.faqs.map((faq) => ({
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
      { '@type': 'ListItem', position: 2, name: 'Artículos', item: `${SITE_URL}/articulos` },
      { '@type': 'ListItem', position: 3, name: articulo.titulo, item: canonicalUrl },
    ],
  };

  return (
    <div className="bg-white text-[#1e293b] min-h-screen py-10 selection:bg-yellow-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="max-w-4xl mx-auto px-6 mb-6">
        <Link
          href="/articulos"
          className="no-print inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-[#1a2a44] transition-colors"
        >
          <ArrowLeft size={16} /> Volver a Artículos
        </Link>
      </div>

      <main className="max-w-4xl mx-auto px-6 py-4">
        <article className="max-w-3xl mx-auto">
          {/* Header */}
          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-xs font-bold uppercase tracking-widest bg-[#1a2a44] text-yellow-400 px-3 py-1 rounded-full">
                {articulo.categoria}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                <Calendar size={14} /> {articulo.fechaLegible}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                <Clock size={14} /> {articulo.readTime} de lectura
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight text-[#1a2a44]">
              {articulo.titulo}
            </h1>

            {/* Copete con borde lateral amarillo distintivo de Mapzy */}
            <p className="text-lg md:text-xl text-slate-700 italic leading-relaxed pl-5 border-l-4 border-yellow-400 py-2 mb-8 bg-slate-50/80 pr-4 rounded-r-xl">
              {articulo.copete}
            </p>

            <div className="flex items-center gap-4 py-4 border-y border-slate-200">
              <div className="w-10 h-10 rounded-full bg-[#1a2a44] text-yellow-400 flex items-center justify-center font-black text-xs shrink-0">
                MZ
              </div>
              <div>
                <div className="text-sm font-bold text-[#1a2a44]">
                  Dirección Técnica de Geociencias y Territorio — Mapzy
                </div>
                <div className="text-xs text-slate-500">{articulo.subtitulo}</div>
              </div>
            </div>
          </header>

          {/* Índice rápido */}
          <nav
            aria-label="Contenido del artículo"
            className="no-print mb-10 p-5 rounded-2xl bg-[#f8fafc] border border-slate-200"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-[#1a2a44] mb-3">
              En esta guía técnica
            </p>
            <ul className="space-y-1.5 text-sm">
              {articulo.secciones.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="text-slate-600 hover:text-[#1a2a44] hover:underline inline-flex items-center gap-1.5"
                  >
                    <ChevronRight size={14} className="text-yellow-500 shrink-0" />
                    {sec.titulo}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#preguntas-frecuentes"
                  className="text-slate-600 hover:text-[#1a2a44] hover:underline inline-flex items-center gap-1.5"
                >
                  <ChevronRight size={14} className="text-yellow-500 shrink-0" />
                  Preguntas frecuentes
                </a>
              </li>
            </ul>
          </nav>

          {/* Body */}
          <div className="space-y-6 text-[17px] leading-relaxed text-[#1e293b]">
            {articulo.secciones.map((sec, idx) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-28 space-y-5 pt-2">
                <h2 className="text-2xl md:text-3xl font-extrabold text-[#1a2a44] pt-4">
                  {sec.titulo}
                </h2>

                {sec.parrafos.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}

                {sec.puntosClave && sec.puntosClave.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                    {sec.puntosClave.map((punto) => (
                      <div
                        key={punto.titulo}
                        className="p-5 rounded-2xl border border-slate-200 bg-[#f8fafc]"
                      >
                        <div className="flex items-start gap-2.5 mb-2">
                          <CheckCircle2 size={18} className="text-yellow-600 shrink-0 mt-0.5" />
                          <h3 className="text-base font-bold text-[#1a2a44] leading-snug">
                            {punto.titulo}
                          </h3>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">{punto.detalle}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Cita destacada tras la primera sección */}
                {idx === 0 && (
                  <blockquote className="my-8 p-6 bg-[#1a2a44] text-white rounded-2xl border-l-4 border-yellow-400 shadow-lg">
                    <p className="text-base md:text-lg font-medium leading-relaxed text-slate-100">
                      &ldquo;{articulo.citaDestacada.texto}&rdquo;
                    </p>
                    <footer className="mt-3 text-xs uppercase tracking-widest text-yellow-400 font-bold">
                      {articulo.citaDestacada.fuente}
                    </footer>
                  </blockquote>
                )}
              </section>
            ))}

            {/* Tabla comparativa */}
            {articulo.tablaComparativa && (
              <section className="pt-6 space-y-4">
                <h2 className="text-2xl md:text-3xl font-extrabold text-[#1a2a44]">
                  {articulo.tablaComparativa.titulo}
                </h2>
                <p>{articulo.tablaComparativa.introduccion}</p>
                <div className="overflow-x-auto my-4 rounded-2xl border border-slate-200 shadow-sm">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#1a2a44] text-white">
                        <th className="p-4 font-bold">{articulo.tablaComparativa.encabezados[0]}</th>
                        <th className="p-4 font-bold">{articulo.tablaComparativa.encabezados[1]}</th>
                        <th className="p-4 font-bold text-yellow-400">
                          {articulo.tablaComparativa.encabezados[2]}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {articulo.tablaComparativa.filas.map((row) => (
                        <tr key={row.criterio} className="even:bg-slate-50/70">
                          <td className="p-4 font-bold text-[#1a2a44] align-top">{row.criterio}</td>
                          <td className="p-4 text-slate-600 align-top">{row.columnaA}</td>
                          <td className="p-4 text-slate-800 font-medium align-top">
                            {row.columnaB}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Recomendaciones de campo */}
            <section className="pt-6 space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#1a2a44]">
                Recomendaciones prácticas antes de iniciar trámite
              </h2>
              <div className="p-6 rounded-2xl bg-[#f8fafc] border border-slate-200 space-y-4 text-sm text-slate-700">
                {articulo.recomendacionesCampo.map((rec) => (
                  <div key={rec.titulo} className="flex items-start gap-3">
                    <ShieldAlert size={18} className="text-yellow-600 shrink-0 mt-0.5" />
                    <p>
                      <strong className="text-[#1a2a44]">{rec.titulo}:</strong> {rec.detalle}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Preguntas Frecuentes (FAQ optimizadas para buscadores e IA) */}
            <section id="preguntas-frecuentes" className="scroll-mt-28 pt-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <HelpCircle size={24} className="text-yellow-500 shrink-0" />
                <h2 className="text-2xl md:text-3xl font-extrabold text-[#1a2a44]">
                  Preguntas frecuentes
                </h2>
              </div>
              <div className="space-y-3">
                {articulo.faqs.map((faq) => (
                  <div
                    key={faq.pregunta}
                    className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm"
                  >
                    <h3 className="text-base font-bold text-[#1a2a44] mb-2">{faq.pregunta}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{faq.respuesta}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Cierre metodológico obligatorio Mapzy */}
            <div className="my-10 p-6 md:p-8 rounded-3xl bg-[#1a2a44] text-white border border-slate-800 shadow-lg">
              <p className="text-sm md:text-base leading-relaxed text-slate-100">
                <strong className="text-yellow-400">
                  Metodología e Inteligencia Territorial Mapzy:
                </strong>{' '}
                En Mapzy combinamos análisis de sensores remotos, cartografía geoespacial y
                normatividad técnica ambiental para garantizar viabilidad y continuidad en cada
                proyecto territorial en Colombia.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 no-print">
                <Link
                  href="/#contacto"
                  className="inline-flex items-center gap-2 bg-yellow-400 text-[#1a2a44] px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-yellow-300 transition-all"
                >
                  Solicitar asesoría técnica <ChevronRight size={15} />
                </Link>
                {articulo.herramientaRelacionada ? (
                  <Link
                    href={articulo.herramientaRelacionada.href}
                    className="inline-flex items-center gap-2 bg-white/10 text-white border border-white/20 px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-white/20 transition-all"
                  >
                    <Compass size={14} /> {articulo.herramientaRelacionada.label}
                  </Link>
                ) : (
                  <Link
                    href="/servicios"
                    className="inline-flex items-center gap-2 bg-white/10 text-white border border-white/20 px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-white/20 transition-all"
                  >
                    Explorar servicios Mapzy
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Lecturas relacionadas */}
          <section className="no-print mt-12 pt-8 border-t border-slate-200">
            <h2 className="text-lg font-extrabold text-[#1a2a44] mb-4">
              Otras guías técnicas de Mapzy
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relacionados.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/articulos/${rel.slug}`}
                  className="p-4 rounded-2xl border border-slate-200 bg-[#f8fafc] hover:border-yellow-400 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-yellow-700">
                      {rel.categoria}
                    </span>
                    <h3 className="text-sm font-bold text-[#1a2a44] group-hover:text-yellow-700 mt-1 leading-snug">
                      {rel.titulo}
                    </h3>
                  </div>
                  <span className="mt-3 text-xs font-bold text-[#1a2a44] inline-flex items-center gap-1">
                    Leer guía <ChevronRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <hr className="my-10 border-slate-200" />

          {/* Footer & Print Button */}
          <footer className="text-center space-y-4">
            <p className="text-slate-500 text-xs leading-relaxed">
              Referencias normativas: {articulo.referenciasNormativas}
            </p>
            <PrintArticleButton />
          </footer>
        </article>
      </main>
    </div>
  );
}
