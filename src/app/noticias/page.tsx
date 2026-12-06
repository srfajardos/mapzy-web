import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Radio } from 'lucide-react';
import { getNoticiasPublicas } from '@/lib/noticias/repository';
import NoticiasExplorer from '@/components/NoticiasExplorer';
import SuscripcionRadar from '@/components/SuscripcionRadar';

export const revalidate = 1800; // Revalidar cada 30 minutos

export const metadata: Metadata = {
  title: 'Radar de Noticias: Minería, Medio Ambiente y Energía',
  description:
    'Seguimiento diario automatizado de noticias del sector minero (ANM), licenciamiento ambiental (ANLA y MinAmbiente), energía solar (UPME) en Colombia y panorama mundial de minerales críticos.',
  alternates: {
    canonical: 'https://www.mapzy.com.co/noticias',
  },
};

export default async function NoticiasPage() {
  const { noticias } = await getNoticiasPublicas({ limit: 36 });

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Radar de Noticias Mineras, Ambientales y Energéticas — Mapzy',
    description:
      'Monitoreo sectorial diario de minería, licenciamiento ambiental, transición energética en Colombia y mercado global de minerales.',
    url: 'https://www.mapzy.com.co/noticias',
    inLanguage: 'es-CO',
  };

  return (
    <div className="bg-white pb-20 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      {/* Header */}
      <div className="bg-[#1a2a44] text-white py-20 px-4 mb-14 relative overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 text-yellow-400 font-bold uppercase tracking-widest text-xs mb-4 bg-yellow-400/10 px-3.5 py-1.5 rounded-full border border-yellow-400/25">
            <Radio size={13} className="animate-pulse" /> Monitoreo Sectorial Automatizado
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-5">
            Radar Minero, <span className="text-yellow-400">Ambiental &amp; Energía</span>
          </h1>
          <p className="text-base md:text-xl text-slate-300 max-w-3xl mx-auto font-light">
            Actualidad curada diariamente sobre la ANM, ANLA, MinAmbiente, UPME y el panorama mundial de minerales críticos para la toma de decisiones territoriales.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SuscripcionRadar />

        <NoticiasExplorer noticias={noticias} />

        {/* CTA */}
        <div className="mt-16 p-8 md:p-12 rounded-3xl bg-[#1a2a44] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h2 className="text-2xl font-extrabold mb-2">
              ¿Algún cambio normativo impacta tu proyecto?
            </h2>
            <p className="text-slate-300 text-sm max-w-xl">
              Evaluamos en días el impacto técnico y cartográfico de nuevas resoluciones de MinAmbiente, ANLA o ANM sobre tu título minero, predio o parque solar.
            </p>
          </div>
          <Link
            href="/#contacto"
            className="inline-flex items-center gap-2 bg-yellow-400 text-[#1a2a44] px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-yellow-300 transition-all shrink-0"
          >
            Solicitar concepto técnico <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
