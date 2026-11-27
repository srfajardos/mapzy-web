'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

interface BackgroundVideoProps {
  src?: string;
  sources?: string[];
  poster?: string;
  className?: string;
  priority?: boolean;
}

export default function BackgroundVideo({
  src,
  sources,
  poster,
  className = 'absolute inset-0 w-full h-full object-cover',
  priority = false,
}: BackgroundVideoProps) {
  const playlist = useMemo(() => {
    if (sources && sources.length > 0) return sources;
    return src ? [src] : [];
  }, [sources, src]);

  const isMulti = playlist.length > 1;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const singleVideoRef = useRef<HTMLVideoElement | null>(null);
  const slotRefs = useRef<[HTMLVideoElement | null, HTMLVideoElement | null]>([null, null]);

  const [reduceMotion, setReduceMotion] = useState(false);
  const [inView, setInView] = useState(priority);
  const [activeSlot, setActiveSlot] = useState<0 | 1>(0);
  const [slotPlaylistIndex, setSlotPlaylistIndex] = useState<[number, number]>([
    0,
    playlist.length > 1 ? 1 : 0,
  ]);

  const transitioningRef = useRef(false);
  const swapTimerRef = useRef<number | null>(null);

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

  // Track viewport visibility to pause offscreen videos
  useEffect(() => {
    if (priority) {
      setInView(true);
      return;
    }

    const target = isMulti ? containerRef.current : singleVideoRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setInView(entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [priority, isMulti]);

  // Single-video playback control
  useEffect(() => {
    if (isMulti || reduceMotion) return;
    const video = singleVideoRef.current;
    if (!video) return;

    if (inView) {
      video.play().catch(() => {
        // Autoplay restringido por navegador
      });
    } else {
      video.pause();
    }
  }, [isMulti, inView, reduceMotion]);

  // Multi-video active slot playback control
  useEffect(() => {
    if (!isMulti || reduceMotion) return;
    const activeVideo = slotRefs.current[activeSlot];
    const inactiveVideo = slotRefs.current[activeSlot === 0 ? 1 : 0];

    if (inView) {
      activeVideo?.play().catch(() => {
        // Autoplay restringido por navegador
      });
    } else {
      activeVideo?.pause();
      inactiveVideo?.pause();
    }
  }, [isMulti, activeSlot, inView, reduceMotion]);

  useEffect(() => {
    return () => {
      if (swapTimerRef.current !== null) {
        window.clearTimeout(swapTimerRef.current);
      }
    };
  }, []);

  const triggerNextClip = useCallback(() => {
    if (!isMulti || transitioningRef.current || !inView) return;
    transitioningRef.current = true;

    const nextSlot: 0 | 1 = activeSlot === 0 ? 1 : 0;
    const nextVideo = slotRefs.current[nextSlot];
    const prevSlot = activeSlot;

    if (nextVideo) {
      nextVideo.currentTime = 0;
      nextVideo.play().catch(() => {
        // Ignorar error de autoplay
      });
    }

    setActiveSlot(nextSlot);

    if (swapTimerRef.current !== null) {
      window.clearTimeout(swapTimerRef.current);
    }

    swapTimerRef.current = window.setTimeout(() => {
      const prevVideo = slotRefs.current[prevSlot];
      prevVideo?.pause();

      setSlotPlaylistIndex((prev) => {
        const currentPlayingIdx = prev[nextSlot];
        const upcomingIdx = (currentPlayingIdx + 1) % playlist.length;
        const updated: [number, number] = [...prev] as [number, number];
        updated[prevSlot] = upcomingIdx;
        return updated;
      });

      transitioningRef.current = false;
    }, 850);
  }, [isMulti, inView, activeSlot, playlist.length]);

  const handleTimeUpdate = useCallback(
    (slot: 0 | 1, event: React.SyntheticEvent<HTMLVideoElement>) => {
      if (slot !== activeSlot || transitioningRef.current) return;
      const vid = event.currentTarget;
      if (vid.duration && vid.duration - vid.currentTime <= 0.75) {
        triggerNextClip();
      }
    },
    [activeSlot, triggerNextClip]
  );

  if (playlist.length === 0) return null;

  if (reduceMotion && poster) {
    return (
      <div
        aria-hidden="true"
        className={`${className} bg-cover bg-center`}
        style={{ backgroundImage: `url('${poster}')` }}
      />
    );
  }

  if (!isMulti) {
    return (
      <video
        ref={singleVideoRef}
        autoPlay={priority}
        loop
        muted
        playsInline
        preload={priority ? 'auto' : 'metadata'}
        poster={poster}
        aria-hidden="true"
        className={className}
      >
        <source src={playlist[0]} type="video/mp4" />
      </video>
    );
  }

  return (
    <div ref={containerRef} aria-hidden="true" className="absolute inset-0 w-full h-full">
      {([0, 1] as const).map((slot) => {
        const videoSrc = playlist[slotPlaylistIndex[slot]];
        const isActive = activeSlot === slot;
        return (
          <video
            key={slot}
            ref={(el) => {
              slotRefs.current[slot] = el;
            }}
            src={videoSrc}
            autoPlay={priority && slot === 0}
            muted
            playsInline
            preload={priority || slot === 0 ? 'auto' : 'metadata'}
            poster={slot === 0 ? poster : undefined}
            onTimeUpdate={(e) => handleTimeUpdate(slot, e)}
            onEnded={() => {
              if (slot === activeSlot) triggerNextClip();
            }}
            className={`${className} transition-opacity duration-700 ease-in-out ${
              isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0'
            }`}
          />
        );
      })}
    </div>
  );
}
