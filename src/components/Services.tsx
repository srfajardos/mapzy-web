'use client';

import React from 'react';
import Link from 'next/link';
import { Database, Leaf, Zap, Globe, Scale, ChevronRight, type LucideIcon } from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import BackgroundVideo from '@/components/BackgroundVideo';

interface ServiceItem {
  id: string;
  titulo: string;
  descripcion: string;
  icon: LucideIcon;
  href?: string;
}

export default function Services() {
  const servicios: ServiceItem[] = [
    {
      id: 'geologia-mineria',
      titulo: 'Geología & Minería',
      descripcion:
        'Diseño de planes de minería y exploración geológica avanzada. Cartografía geológica, fotogrametría con dron y caracterización geotécnica de yacimientos.',
      icon: Database,
      href: '/servicios/geologia-mineria',
    },
    {
      id: 'gestion-ambiental',
      titulo: 'Gestión Ambiental',
      descripcion:
        'Evaluaciones de impacto ambiental (EIA) bajo MGEPEA 2026, trámites de licenciamiento, planes de manejo ambiental y remediación de ecosistemas.',
      icon: Leaf,
      href: '/servicios/gestion-ambiental',
    },
    {
      id: 'tecnologia-sig',
      titulo: 'Tecnología SIG',
      descripcion:
        'Implementación de sistemas de información geográfica completos, procesamiento fotogramétrico, análisis espacial avanzado y gemelos digitales.',
      icon: Zap,
      href: '/servicios/tecnologia-sig-fotogrametria',
    },
    {
      id: 'ordenamiento-territorial',
      titulo: 'Ordenamiento',
      descripcion:
        'Zonificación territorial de precisión, análisis de uso del suelo y consultoría para planes de ordenamiento territorial (POT, PBOT y EOT).',
      icon: Globe,
      href: '/servicios/ordenamiento-territorial',
    },
    {
      id: 'servidumbres-gestion-predial',
      titulo: 'Servidumbres & Predial',
      descripcion:
        'Expediente llave en mano para servidumbres mineras y energéticas (Ley 1274): dron CTM12, planos de linderos especiales, ITJ e insumos de avalúo RAA.',
      icon: Scale,
      href: '/servicios/servidumbres-mineras',
    },
  ];

  const headerVariants: Variants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  return (
    <section id="servicios" className="relative py-28 px-4 bg-[#1a2a44] overflow-hidden">
      {/* Carrusel de vuelos de dron en el fondo */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <BackgroundVideo
          sources={[
            '/videos/servicios-bg.mp4',
            '/videos/drone-cenital-rio.mp4',
            '/videos/drone-valle-aluvial.mp4',
          ]}
          poster="/videos/servicios-bg-poster.jpg"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Filtro tenue (30%-40%) para dejar ver los vuelos de dron */}
        <div className="absolute inset-0 z-[2] bg-gradient-to-b from-[#1a2a44]/40 via-[#1a2a44]/30 to-[#020617]/45" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={headerVariants}
        >
          <span className="text-yellow-300 font-bold uppercase tracking-widest text-xs mb-3 inline-block bg-[#1a2a44]/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-yellow-400/35 shadow-sm">
            Qué Hacemos · Operaciones en Territorio
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-white [text-shadow:0_2px_16px_rgba(2,6,23,0.8)]">
            Servicios{' '}
            <span className="text-yellow-400 [text-shadow:0_2px_16px_rgba(2,6,23,0.85)]">
              Especializados
            </span>
          </h2>
          <p className="text-white max-w-2xl mx-auto mb-6 text-sm md:text-base font-normal [text-shadow:0_2px_12px_rgba(2,6,23,0.85)]">
            Combinamos vuelos fotogramétricos con dron, ingeniería geoespacial y cumplimiento ambiental de última generación en Colombia.
          </p>
          <div className="w-20 h-1.5 bg-yellow-400 mx-auto mb-14 rounded-full shadow-md" />
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {servicios.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                className="p-6 xl:p-7 border border-white/25 rounded-3xl hover:border-yellow-400 transition-all duration-300 hover:shadow-2xl hover:shadow-black/35 group text-left flex flex-col justify-between bg-[#0f172a]/58 hover:bg-[#0f172a]/72 backdrop-blur-md"
                variants={cardVariants}
                whileHover={{ y: -8 }}
              >
                <div>
                  <div className="text-yellow-400 mb-5 bg-[#1a2a44]/75 border border-yellow-400/35 w-14 h-14 rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-sm">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-lg xl:text-xl font-bold mb-3 text-white group-hover:text-yellow-400 transition-colors [text-shadow:0_1px_8px_rgba(2,6,23,0.7)]">
                    {service.titulo}
                  </h3>
                  <p className="text-slate-100 leading-relaxed text-sm mb-6 [text-shadow:0_1px_6px_rgba(2,6,23,0.6)]">
                    {service.descripcion}
                  </p>
                </div>

                <Link
                  href={service.href ?? `/servicios#${service.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-yellow-400 hover:text-yellow-300 transition-colors [text-shadow:0_1px_6px_rgba(2,6,23,0.75)]"
                >
                  Ver alcance técnico
                  <ChevronRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="mt-14">
          <Link
            href="/servicios"
            className="inline-flex items-center gap-2 bg-yellow-400 text-[#1a2a44] px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-yellow-300 transition-all duration-300 shadow-lg shadow-black/25 hover:shadow-yellow-400/30"
          >
            Explorar Portafolio Completo <ChevronRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
