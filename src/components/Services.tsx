'use client';

import React from 'react';
import Link from 'next/link';
import { Database, Leaf, Zap, Globe, ChevronRight, type LucideIcon } from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import BackgroundVideo from '@/components/BackgroundVideo';

interface ServiceItem {
  id: string;
  titulo: string;
  descripcion: string;
  icon: LucideIcon;
}

export default function Services() {
  const servicios: ServiceItem[] = [
    {
      id: 'geologia-mineria',
      titulo: 'Geología & Minería',
      descripcion:
        'Diseño de planes de minería y exploración geológica avanzada. Cartografía geológica, fotogrametría con dron y caracterización geotécnica de yacimientos.',
      icon: Database,
    },
    {
      id: 'gestion-ambiental',
      titulo: 'Gestión Ambiental',
      descripcion:
        'Evaluaciones de impacto ambiental (EIA) bajo MGEPEA 2026, trámites de licenciamiento, planes de manejo ambiental y remediación de ecosistemas.',
      icon: Leaf,
    },
    {
      id: 'tecnologia-sig',
      titulo: 'Tecnología SIG',
      descripcion:
        'Implementación de sistemas de información geográfica completos, procesamiento fotogramétrico, análisis espacial avanzado y gemelos digitales.',
      icon: Zap,
    },
    {
      id: 'ordenamiento-territorial',
      titulo: 'Ordenamiento',
      descripcion:
        'Zonificación territorial de precisión, análisis de uso del suelo y consultoría para planes de ordenamiento territorial (POT, PBOT y EOT).',
      icon: Globe,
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
      {/* Fondo de vuelo de dron en loop */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <BackgroundVideo
          src="/videos/servicios-bg.mp4"
          poster="/videos/servicios-bg-poster.jpg"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a2a44]/90 via-[#1a2a44]/80 to-[#020617]/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={headerVariants}
        >
          <span className="text-yellow-400 font-bold uppercase tracking-widest text-xs mb-3 inline-block bg-yellow-400/10 px-3.5 py-1 rounded-full border border-yellow-400/25">
            Qué Hacemos · Operaciones en Territorio
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-white">
            Servicios <span className="text-yellow-400">Especializados</span>
          </h2>
          <p className="text-slate-200 max-w-2xl mx-auto mb-6 text-sm md:text-base font-light">
            Combinamos vuelos fotogramétricos con dron, ingeniería geoespacial y cumplimiento ambiental de última generación en Colombia.
          </p>
          <div className="w-20 h-1.5 bg-yellow-400 mx-auto mb-14 rounded-full" />
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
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
                className="p-8 border border-white/15 rounded-3xl hover:border-yellow-400 transition-all duration-300 hover:shadow-2xl hover:shadow-black/30 group text-left flex flex-col justify-between bg-[#020617]/70 backdrop-blur-md"
                variants={cardVariants}
                whileHover={{ y: -8 }}
              >
                <div>
                  <div className="text-yellow-400 mb-6 bg-yellow-400/15 border border-yellow-400/25 w-14 h-14 rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-yellow-400 transition-colors">
                    {service.titulo}
                  </h3>
                  <p className="text-slate-300 leading-relaxed text-sm mb-6">
                    {service.descripcion}
                  </p>
                </div>

                <Link
                  href={`/servicios#${service.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-yellow-400 hover:text-yellow-300 transition-colors"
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
            className="inline-flex items-center gap-2 bg-yellow-400 text-[#1a2a44] px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-yellow-300 transition-all duration-300 shadow-lg hover:shadow-yellow-400/20"
          >
            Explorar Portafolio Completo <ChevronRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
