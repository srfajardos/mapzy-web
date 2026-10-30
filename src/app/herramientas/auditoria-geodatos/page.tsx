import React from 'react';
import AuditoriaGeodatosSuite from '@/components/AuditoriaGeodatosSuite';

export const metadata = {
  title: 'Auditoría Geoespacial & Location Intelligence | Mapzy Tools',
  description: 'Motor de validación de geodatos (SQL + GeoPandas EPSG:9377), deduplicación espacial, geocodificación y análisis de Location Intelligence.',
};

export default function AuditoriaGeodatosPage() {
  return (
    <div className="bg-white min-h-screen pb-16">
      {/* Hero Header */}
      <div className="bg-[#1a2a44] text-white py-16 px-4 mb-12 relative overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <span className="text-yellow-400 font-bold uppercase tracking-widest text-xs mb-3 inline-block bg-yellow-400/10 px-3 py-1 rounded-full border border-yellow-400/20">
            GIS Data Analytics · Herramienta Interactiva
          </span>
          <h1 className="text-3xl sm:text-5xl font-black mb-4 tracking-tight">
            Auditoría de Geodatos &amp; Location Intelligence
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-light">
            Estandarización de direcciones bajo norma DANE, detección de duplicados espaciales en CTM12 (EPSG:9377), geocodificación de alta precisión y scoring territorial con datos abiertos.
          </p>
        </div>
      </div>

      {/* Componente Interactivo */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AuditoriaGeodatosSuite />
      </div>
    </div>
  );
}
