import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Printer, Layers, Download, MessageCircle, ChevronRight } from 'lucide-react';
import StudioWorkspace from '@/components/editor/StudioWorkspace';

export const metadata: Metadata = {
  title: 'Mapzy Genesis Studio | Creador de Pósters de Mapas de Colombia',
  description:
    'Diseña y descarga pósters cartográficos minimalistas de cualquier ciudad, municipio o lugar de Colombia y el mundo en PNG de alta resolución y PDF listo para imprenta. Sin registro ni marcas de agua.',
  keywords: [
    'crear póster mapa Colombia',
    'generador mapas minimalistas PDF',
    'cuadros mapas ciudades Colombia',
    'Mapzy Genesis Studio',
    'diseñar mapa para imprimir A3 A2 50x70',
  ],
  alternates: {
    canonical: 'https://www.mapzy.com.co/herramientas/editor-mapas',
  },
  openGraph: {
    title: 'Mapzy Genesis Studio | Creador de Pósters de Mapas',
    description:
      'Personaliza colores, tipografía editorial, formato y marco de galería de cualquier municipio de Colombia y descarga en PNG o PDF listo para imprimir.',
    url: 'https://www.mapzy.com.co/herramientas/editor-mapas',
    siteName: 'Mapzy Colombia',
    locale: 'es_CO',
    type: 'website',
  },
};

export default function MapzyGenesisPage() {
  return (
    <div className="bg-white">
      {/* Estudio interactivo completo directamente en Mapzy */}
      <StudioWorkspace />

      {/* Información editorial y guía de impresión debajo del estudio */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-yellow-600">
            Mapzy Genesis Studio · 100 % Gratis
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-[#1a2a44] mt-2 mb-3">
            Creador de Pósters Cartográficos de Colombia y el Mundo
          </h1>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Elige cualquier ciudad o pueblo patrimonial de Colombia (o busca cualquier lugar del
            planeta), personaliza la paleta de color por capas, selecciona el formato físico exacto
            y descarga tu archivo en PNG de alta resolución o PDF listo para litografía.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 rounded-3xl bg-[#f8fafc] border border-slate-200">
            <div className="w-11 h-11 rounded-2xl bg-[#1a2a44] text-yellow-400 flex items-center justify-center mb-4">
              <Layers size={20} />
            </div>
            <h2 className="text-lg font-extrabold text-[#1a2a44] mb-2">
              Cartografía Vectorial Editable
            </h2>
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
              6 estilos de galería listos (Blanco Galería, Noir Obsidiana, Mapzy Dorado, Blueprint,
              Terracota Andina y Terminal) o paleta personalizada independiente para agua, parques,
              vías principales, secundarias y edificaciones.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-[#f8fafc] border border-slate-200">
            <div className="w-11 h-11 rounded-2xl bg-[#1a2a44] text-yellow-400 flex items-center justify-center mb-4">
              <Download size={20} />
            </div>
            <h2 className="text-lg font-extrabold text-[#1a2a44] mb-2">
              Exportación Real PNG y PDF
            </h2>
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
              Renderizado en alta resolución respetando exactamente el encuadre, la orientación y
              las dimensiones en milímetros para formatos A4, A3, A2, 50×70 cm, 70×100 cm y
              Cuadrado 50×50 cm.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-[#f8fafc] border border-slate-200">
            <div className="w-11 h-11 rounded-2xl bg-[#1a2a44] text-yellow-400 flex items-center justify-center mb-4">
              <Printer size={20} />
            </div>
            <h2 className="text-lg font-extrabold text-[#1a2a44] mb-2">
              Recomendación de Impresión
            </h2>
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
              Para resultados de galería recomendamos papel mate fotográfico o papel algodón de
              200–250 g/m² sin escalado (&ldquo;Tamaño real 100 %&rdquo;) y marcos en madera
              natural, blanco o negro museo.
            </p>
          </div>
        </div>

        {/* CTA Corporativo */}
        <div className="bg-[#1a2a44] text-white rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-yellow-400/20">
          <div className="max-w-2xl">
            <h2 className="text-xl md:text-2xl font-black mb-2">
              ¿Quieres un mapa impreso de tu finca, proyecto solar o título minero con dron?
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              En Mapzy también producimos cuadros y planos editoriales de gran formato usando
              ortomosaicos reales de dron, curvas de nivel y relieves 3D en CTM12.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="https://wa.me/573202599940?text=Hola%20Mapzy%2C%20quiero%20cotizar%20un%20mapa%20editorial%20impreso%20o%20personalizado%20con%20dron."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-yellow-400 text-[#1a2a44] px-5 py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider hover:bg-yellow-300 transition-colors"
            >
              <MessageCircle size={16} /> Cotizar por WhatsApp
            </a>
            <Link
              href="/servicios/tecnologia-sig-fotogrametria"
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors"
            >
              Ver SIG &amp; Dron <ChevronRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
