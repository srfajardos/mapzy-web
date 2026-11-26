'use client';

import React, { useEffect, useRef, useState } from 'react';

interface BackgroundVideoProps {
  src: string;
  poster?: string;
  className?: string;
  priority?: boolean;
}

export default function BackgroundVideo({
  src,
  poster,
  className = 'absolute inset-0 w-full h-full object-cover',
  priority = false,
}: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setReduceMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion) return;

    if (priority) {
      video.play().catch(() => {
        // Autoplay puede ser bloqueado por políticas de ahorro de energía del navegador
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {
              // Ignorar si el navegador restringe autoplay en segundo plano
            });
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [priority, reduceMotion]);

  if (reduceMotion && poster) {
    return (
      <div
        aria-hidden="true"
        className={`${className} bg-cover bg-center`}
        style={{ backgroundImage: `url('${poster}')` }}
      />
    );
  }

  return (
    <video
      ref={videoRef}
      autoPlay={priority}
      loop
      muted
      playsInline
      preload={priority ? 'auto' : 'metadata'}
      poster={poster}
      aria-hidden="true"
      className={className}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
