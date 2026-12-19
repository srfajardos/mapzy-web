import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { ARTICULOS_EDITORIALES } from '@/data/articulos';
import { client } from '@/sanity/lib/client';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Artículos Técnicos y Guías Normativas',
  description:
    'Guías técnicas y normativas sobre EIA, PMA, servidumbres, estándar ECRR, proyectos solares LASolar, PTO con dron, cartografía CTM12 y gestión del riesgo en Colombia.',
  alternates: {
    canonical: 'https://www.mapzy.com.co/articulos',
  },
};

interface HubArticuloItem {
  slug: string;
  titulo: string;
  subtitulo: string;
  descripcion: string;
  categoria: string;
  fecha: string;
  readTime: string;
}

interface SanityPostResumen {
  _id: string;
  title?: string;
  slug?: string;
  summary?: string;
  publishedAt?: string;
}

export default async function ArticulosHubPage() {
  const articulosEstaticos: HubArticuloItem[] = [
    {
      slug: 'lineamientos-estudios-ambientales-2026',
      titulo: 'Nuevos Lineamientos para Estudios Ambientales y Términos de Referencia 2026',
      subtitulo: 'Resolución 0940 de 2026 (MGEPEA) · Ministerio de Ambiente',
      descripcion:
        'Análisis técnico de la nueva Metodología General para Estudios Ambientales en Colombia: cambio climático e inventario GEI, debida diligencia en derechos humanos, unidades de análisis SIG, TdR sectoriales y régimen de transición.',
      categoria: 'Normatividad Ambiental',
      fecha: 'Noviembre 2026',
      readTime: '7 min',
    },
    ...ARTICULOS_EDITORIALES.map((a) => ({
      slug: a.slug,
      titulo: a.titulo,
      subtitulo: a.subtitulo,
      descripcion: a.metaDescription,
      categoria: a.categoria,
      fecha: a.fechaLegible,
      readTime: a.readTime,
    })),
    {
      slug: 'sgr-andino',
      titulo: 'Sistema de Gestión del Riesgo para la Región Andina Colombiana',
      subtitulo: 'Marco Integral Ley 1523 de 2012',
      descripcion:
        'Caracterización de vulnerabilidades, soluciones basadas en la naturaleza y planificación prospectiva en entornos intramontanos.',
      categoria: 'Gestión del Riesgo',
      fecha: '2026',
      readTime: '8 min',
    },
  ];

  let postsStudio: SanityPostResumen[] = [];
  try {
    const query = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc) [0...6] { _id, title, "slug": slug.current, summary, publishedAt }`;
    const resultado = await client.fetch<SanityPostResumen[]>(query);
    if (Array.isArray(resultado)) {
      postsStudio = resultado.filter((p) => Boolean(p.slug));
    }
  } catch {
    postsStudio = [];
  }

  return (
    <div className="bg-white pb-20">
      <div className="bg-[#1a2a44] text-white py-20 px-4 mb-16 relative overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <span className="text-yellow-400 font-bold uppercase tracking-widest text-xs mb-3 inline-block bg-yellow-400/10 px-3.5 py-1 rounded-full border border-yellow-400/25">
            Conocimiento Territorial · Colombia
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-6">Artículos &amp; Guías Técnicas</h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto font-light">
            Manuales prácticos sobre licenciamiento ambiental (EIA, PMA, LASolar), minería (PTO, ECRR, servidumbres), cartografía oficial CTM12 y ordenamiento territorial en Colombia.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articulosEstaticos.map((art) => (
            <article
              key={art.slug}
              className="p-8 rounded-3xl bg-[#f8fafc] border border-slate-200 hover:border-yellow-400 hover:bg-yellow-50/40 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="text-xs font-bold uppercase tracking-widest bg-[#1a2a44] text-yellow-400 px-3 py-1 rounded-full">
                    {art.categoria}
                  </span>
                  <span className="text-xs text-slate-500">
                    • {art.fecha} • {art.readTime}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-[#1a2a44] group-hover:text-yellow-700 transition-colors mb-2 leading-snug">
                  {art.titulo}
                </h2>
                <p className="text-xs font-semibold text-slate-500 mb-3">{art.subtitulo}</p>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">{art.descripcion}</p>
              </div>
              <Link
                href={`/articulos/${art.slug}`}
                className="inline-flex items-center gap-2 font-bold text-[#1a2a44] group-hover:text-yellow-700 transition-colors text-sm"
              >
                Leer guía completa{' '}
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </article>
          ))}
        </div>

        {/* Sección dinámica automática para publicaciones creadas en /studio */}
        {postsStudio.length > 0 && (
          <section className="border-t border-slate-200 pt-14">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-yellow-600">
                  Bitácora Editorial
                </span>
                <h2 className="text-2xl md:text-3xl font-black text-[#1a2a44] mt-1">
                  Bitácora y Publicaciones desde Studio
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1a2a44] hover:text-yellow-700 transition-colors"
              >
                Ver archivo completo <ChevronRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {postsStudio.map((post) => {
                const fechaTexto = post.publishedAt
                  ? new Date(post.publishedAt).toLocaleDateString('es-CO', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })
                  : 'Publicación reciente';
                return (
                  <article
                    key={post._id}
                    className="p-6 rounded-3xl bg-[#f8fafc] border border-slate-200 hover:border-yellow-400 transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        {fechaTexto}
                      </span>
                      <h3 className="text-lg font-bold text-[#1a2a44] group-hover:text-yellow-700 transition-colors mt-1.5 mb-2 leading-snug">
                        {post.title || 'Publicación Mapzy'}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-5 line-clamp-3">
                        {post.summary || 'Análisis y novedades territoriales publicadas por el equipo de Mapzy.'}
                      </p>
                    </div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1a2a44] hover:text-yellow-700"
                    >
                      Leer publicación <ChevronRight size={14} />
                    </Link>
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
