'use client';

import React, { useMemo, useState } from 'react';
import { ExternalLink, Globe2, MapPin, Newspaper } from 'lucide-react';
import type { AlcanceNoticia, CategoriaNoticia, NoticiaSector } from '@/lib/noticias/feeds';

interface NoticiasExplorerProps {
  noticias: NoticiaSector[];
}

const CATEGORIAS: ('Todas' | CategoriaNoticia)[] = [
  'Todas',
  'Minería',
  'Ambiental',
  'Energía',
  'Mundial',
];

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
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return 'Reciente';
  }
}

export default function NoticiasExplorer({ noticias }: NoticiasExplorerProps) {
  const [categoriaActiva, setCategoriaActiva] = useState<'Todas' | CategoriaNoticia>('Todas');
  const [alcanceActivo, setAlcanceActivo] = useState<'Todo' | AlcanceNoticia>('Todo');

  const filtradas = useMemo(() => {
    return noticias.filter((n) => {
      const okCat = categoriaActiva === 'Todas' || n.categoria === categoriaActiva;
      const okScope = alcanceActivo === 'Todo' || n.alcance === alcanceActivo;
      return okCat && okScope;
    });
  }, [noticias, categoriaActiva, alcanceActivo]);

  return (
    <div className="space-y-8">
      {/* Filtros */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-[#f8fafc] border border-slate-200">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
          {CATEGORIAS.map((cat) => {
            const active = categoriaActiva === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoriaActiva(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  active
                    ? 'bg-[#1a2a44] text-yellow-400 shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-[#1a2a44]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2" role="group" aria-label="Filtrar por alcance">
          {(['Todo', 'Colombia', 'Mundial'] as const).map((scope) => {
            const active = alcanceActivo === scope;
            return (
              <button
                key={scope}
                type="button"
                onClick={() => setAlcanceActivo(scope)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  active
                    ? 'bg-yellow-400 text-[#1a2a44]'
                    : 'bg-white text-slate-500 border border-slate-200 hover:text-[#1a2a44]'
                }`}
              >
                {scope}
              </button>
            );
          })}
        </div>
      </div>

      {/* Resultados */}
      {filtradas.length === 0 ? (
        <div className="text-center py-16 px-6 rounded-3xl bg-[#f8fafc] border border-slate-200">
          <Newspaper size={32} className="mx-auto text-slate-400 mb-3" />
          <p className="text-base font-bold text-[#1a2a44]">
            No hay noticias con ese filtro en este momento.
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Prueba seleccionando &ldquo;Todas&rdquo; o vuelve pronto tras la próxima actualización diaria.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtradas.map((item) => (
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

                <h2 className="text-lg font-bold text-[#1a2a44] group-hover:text-yellow-700 transition-colors leading-snug mb-3">
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.titulo}
                  </a>
                </h2>

                <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-3">
                  {item.resumen}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-slate-500 truncate">
                  {item.fuente} · {formatFecha(item.fecha_publicacion)}
                </span>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#1a2a44] group-hover:text-yellow-700 shrink-0"
                >
                  Abrir <ExternalLink size={13} />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
