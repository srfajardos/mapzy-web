'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';
import EditorControls from '@/components/editor/EditorControls';

const MapEditor = dynamic(() => import('@/components/editor/MapEditor'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[520px] flex flex-col items-center justify-center bg-slate-200/80 text-[#1a2a44] gap-3">
      <Loader2 size={28} className="animate-spin text-yellow-600" />
      <p className="text-xs font-bold uppercase tracking-wider">
        Inicializando estudio cartográfico…
      </p>
    </div>
  ),
});

export default function StudioWorkspace() {
  return (
    <section
      aria-label="Estudio interactivo de diseño de pósters cartográficos"
      className="w-full flex flex-col lg:flex-row lg:h-[calc(100vh-5rem)] min-h-[680px] bg-slate-200 border-b border-slate-300"
    >
      {/* Lienzo principal */}
      <div className="flex-1 min-h-[520px] lg:min-h-0">
        <MapEditor />
      </div>

      {/* Panel lateral de controles */}
      <aside className="w-full lg:w-[400px] xl:w-[420px] bg-white border-t lg:border-t-0 lg:border-l border-slate-200 shadow-xl lg:h-full overflow-hidden">
        <EditorControls />
      </aside>
    </section>
  );
}
