import React from 'react';
import Link from 'next/link';
import { ExternalLink, ChevronRight, Globe2, MapPin, Newspaper } from 'lucide-react';
import type { CategoriaNoticia, NoticiaSector } from '@/lib/noticias/feeds';
import SuscripcionRadar from '@/components/SuscripcionRadar';

interface RadarNoticiasProps {
  noticias: NoticiaSector[];
}

const CATEGORIA_STYLES: Record<CategoriaNoticia, string> = {
  Minería: 'bg-amber-400/15 text-amber-800 border-amber-400/40',
  Ambiental: 'bg-emerald-500/15 text-emerald-800 border-emerald-500/35',
  Energía: 'bg-sky-500/15 text-sky-800 border-sky-500/35',
  Mundial: 'bg-slate-200 text-slate-700 border-slate-300',
};

function formatFecha(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('es-CO', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return 'Reciente';
  }
}

export default function RadarNoticias({ noticias }: RadarNoticiasProps) {
  if (!noticias || noticias.length === 0) {
    return null;
  }

  return (
    <section id="radar-noticias" className="py-24 px-4 bg-[#f8fafc] border-t border-slate-200">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-yellow-700 bg-yellow-400/20 border border-yellow-400/40 px-3 py-1 rounded-full mb-3">
              <Newspaper size={14} /> Radar Sectorial Diario
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#1a2a44]">
              Pulso Minero, <span className="text-yellow-500">Ambiental y Energético</span>
            </h2>
            <p className="text-slate-600 mt-3 max-w-2xl text-sm md:text-base">
              Seguimiento automatizado de decisiones de la ANM, ANLA, MinAmbiente, UPME y tendencias globales de minerales críticos.
            </p>
          </div>

          <Link
            href="/noticias"
            className="inline-flex items-center gap-2 bg-[#1a2a44] text-white px-6 py-3.5 rounded-xl font-bold text-sm hover:bg-yellow-400 hover:text-[#1a2a44] transition-all shrink-0 self-start md:self-auto shadow-md"
          >
            Ver Radar Completo <ChevronRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {noticias.slice(0, 6).map((item) => (
            <article
              key={item.url}
              className="bg-white border border-slate-200 rounded-3xl p-6 hover:border-yellow-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                      CATEGORIA_STYLES[item.categoria]
                    }`}
                  >
                    {item.categoria}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                    {item.alcance === 'Mundial' ? <Globe2 size={12} /> : <MapPin size={12} />}
                    {item.alcance}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#1a2a44] group-hover:text-yellow-700 transition-colors leading-snug mb-3 line-clamp-3">
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.titulo}
                  </a>
                </h3>

                <p className="text-xs text-slate-500 font-medium mb-4">
                  {item.fuente} • {formatFecha(item.fecha_publicacion)}
                </p>
              </div>

              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1a2a44] group-hover:text-yellow-700 transition-colors pt-3 border-t border-slate-100"
              >
                Leer noticia original <ExternalLink size={14} />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <SuscripcionRadar compact />
        </div>
      </div>
    </section>
  );
}
