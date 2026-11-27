'use client';

import React from 'react';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';
import BackgroundVideo from '@/components/BackgroundVideo';

interface HeroProps {
  videoUrl?: string;
  videoUrls?: string[];
  fallbackImageUrl?: string;
}

export default function Hero({
  videoUrl,
  videoUrls,
  fallbackImageUrl = '/videos/hero-territorio-poster.jpg',
}: HeroProps) {
  const hasVideo = Boolean((videoUrls && videoUrls.length > 0) || videoUrl);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 },
    },
  };

  return (
    <header id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden bg-[#1a2a44]">
      {/* Background Media */}
      {hasVideo ? (
        <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
          <BackgroundVideo
            src={videoUrl}
            sources={videoUrls}
            poster={fallbackImageUrl}
            priority
            className="absolute inset-0 w-full h-full object-cover scale-[1.02]"
          />
          {/* Filtro tenue (30%-40%) para lucir el paisaje aéreo con buena legibilidad */}
          <div className="absolute inset-0 z-[2] bg-gradient-to-b from-[#1a2a44]/40 via-[#1a2a44]/30 to-[#1a2a44]/45" />
          <div className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,rgba(15,23,42,0.30)_0%,transparent_72%)]" />
        </div>
      ) : (
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url('${fallbackImageUrl}')` }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a2a44]/40 via-[#1a2a44]/30 to-[#1a2a44]/45" />
        </div>
      )}

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-4 max-w-4xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.span
          className="text-yellow-300 font-bold uppercase tracking-widest text-xs mb-4 inline-block bg-[#1a2a44]/55 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-yellow-400/35 shadow-sm"
          variants={itemVariants}
        >
          Geociencias · Topografía · Medio Ambiente
        </motion.span>

        <motion.h1
          className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight select-none [text-shadow:0_2px_18px_rgba(2,6,23,0.78)]"
          variants={itemVariants}
        >
          Mapeando Futuros{' '}
          <span className="text-yellow-400 [text-shadow:0_2px_18px_rgba(2,6,23,0.85)]">
            Sostenibles
          </span>
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-white mb-10 font-light italic max-w-2xl mx-auto [text-shadow:0_2px_14px_rgba(2,6,23,0.82)]"
          variants={itemVariants}
        >
          &ldquo;Líderes en soluciones geoespaciales y desarrollo territorial de alta precisión en Colombia.&rdquo;
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          variants={itemVariants}
        >
          <Link
            href="/servicios"
            className="bg-yellow-400 text-[#1a2a44] px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-black/25 hover:shadow-[0_0_30px_rgba(253,224,71,0.4)] text-center"
          >
            Ver Servicios
          </Link>
          <Link
            href="/#proyectos"
            className="bg-[#1a2a44]/45 backdrop-blur-md text-white border border-white/35 px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#1a2a44]/65 transition-all duration-300 transform hover:scale-105 text-center shadow-lg shadow-black/20"
          >
            Nuestros Proyectos
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2">
        <span className="text-white/90 text-xs uppercase tracking-widest [text-shadow:0_1px_8px_rgba(2,6,23,0.85)]">
          Desliza para explorar
        </span>
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center p-1.5 bg-[#1a2a44]/25 backdrop-blur-sm">
          <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-bounce" />
        </div>
      </div>
    </header>
  );
}
