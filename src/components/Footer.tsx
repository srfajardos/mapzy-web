import React from 'react';
import { Compass, Mail, Phone, MapPin } from 'lucide-react';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/Mapzy.co+Cartograf%C3%ADa+y+Sostenibilidad./@4.7020286,-74.0596519,17z/data=!3m1!4b1!4m6!3m5!1s0x8e3f9b254f38db89:0x6816713c2ff48148!8m2!3d4.7020286!4d-74.0596519!16s%2Fg%2F11wg93kcr2';

export default function Footer() {
  return (
    <footer className="no-print bg-[#1a2a44] text-white py-12 px-4 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
        <div>
          <div className="flex items-center gap-3 justify-center md:justify-start mb-4">
            <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center shrink-0 shadow-md">
              <Compass className="text-[#1a2a44]" size={24} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-black text-yellow-400">Mapzy</span>
              <span className="text-[9px] uppercase font-bold tracking-wider text-slate-300 mt-1">
                Mapas, Zonificación y Yacimientos
              </span>
            </div>
          </div>
          <p className="text-slate-300 max-w-xs text-sm mx-auto md:mx-0 font-light">
            Mapeando futuros sostenibles para Colombia y el mundo. Soluciones geoespaciales integrales, fotogrametría con dron y consultoría ambiental experta.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-2 text-sm text-slate-300">
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-4">
            <a
              href="mailto:contacto@mapzy.com.co"
              className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300 font-bold transition-colors text-sm"
            >
              <Mail size={15} /> contacto@mapzy.com.co
            </a>
            <a
              href="https://wa.me/573202599940"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-slate-200 hover:text-yellow-400 font-semibold transition-colors text-sm"
            >
              <Phone size={15} /> +57 320 259 9940
            </a>
          </div>
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-yellow-400 transition-colors"
          >
            <MapPin size={14} /> Cl. 119 #50-50, Bogotá D.C. • Cobertura en toda Colombia
          </a>
          <p className="text-xs text-slate-400 mt-1">
            &copy; {new Date().getFullYear()} Mapzy S.A.S. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
