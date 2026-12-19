import React from 'react';
import Link from 'next/link';
import { Compass, Mail, Phone, MapPin, Linkedin, ChevronRight } from 'lucide-react';
import { ENLACES_SERVICIOS_NAV } from '@/data/servicios';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/Mapzy.co+Cartograf%C3%ADa+y+Sostenibilidad./@4.7020286,-74.0596519,17z/data=!3m1!4b1!4m6!3m5!1s0x8e3f9b254f38db89:0x6816713c2ff48148!8m2!3d4.7020286!4d-74.0596519!16s%2Fg%2F11wg93kcr2';

const LINKEDIN_URL = 'https://www.linkedin.com/in/srfajardos';

const RECURSOS_LINKS = [
  { href: '/herramientas', label: 'Suite Geoespacial' },
  { href: '/articulos', label: 'Guías Técnicas y Normativas' },
  { href: '/noticias', label: 'Radar Minero y Ambiental' },
  { href: '/servicios#casos-de-estudio', label: 'Casos de Estudio Anonimizados' },
];

export default function Footer() {
  return (
    <footer className="no-print bg-[#1a2a44] text-white py-14 px-4 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          {/* Columna 1: Marca */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3 mb-4 group">
              <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                <Compass className="text-[#1a2a44]" size={24} />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xl font-black text-yellow-400">Mapzy</span>
                <span className="text-[9px] uppercase font-bold tracking-wider text-slate-300 mt-1">
                  Mapas, Zonificación y Yacimientos
                </span>
              </div>
            </Link>
            <p className="text-slate-300 text-sm leading-relaxed font-light mb-5">
              Consultoría colombiana en geociencias, fotogrametría con dron en CTM12, licenciamiento ambiental, minería sostenible y gestión predial.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn de Sergio Fajardo — Mapzy"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-slate-200 hover:bg-yellow-400 hover:text-[#1a2a44] hover:border-yellow-400 transition-colors"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ubicación de Mapzy en Google Maps"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-slate-200 hover:bg-yellow-400 hover:text-[#1a2a44] hover:border-yellow-400 transition-colors"
              >
                <MapPin size={16} />
              </a>
            </div>
          </div>

          {/* Columna 2: Servicios */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-yellow-400 mb-4">
              Servicios
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {ENLACES_SERVICIOS_NAV.map((servicio) => (
                <li key={servicio.slug}>
                  <Link
                    href={servicio.href}
                    className="hover:text-yellow-400 transition-colors inline-flex items-center gap-1"
                  >
                    {servicio.tituloCorto}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3: Recursos y Herramientas */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-yellow-400 mb-4">
              Recursos y Herramientas
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {RECURSOS_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-yellow-400 transition-colors inline-flex items-center gap-1"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 4: Contacto Directo */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-yellow-400 mb-4">
              Contacto Directo
            </h3>
            <div className="space-y-3 text-sm text-slate-300">
              <a
                href="mailto:contacto@mapzy.com.co"
                className="flex items-center gap-2 text-yellow-400 hover:text-yellow-300 font-bold transition-colors"
              >
                <Mail size={15} className="shrink-0" /> contacto@mapzy.com.co
              </a>
              <a
                href="https://wa.me/573202599940"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-200 hover:text-yellow-400 font-semibold transition-colors"
              >
                <Phone size={15} className="shrink-0" /> +57 320 259 9940
              </a>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-xs text-slate-300 hover:text-yellow-400 transition-colors leading-relaxed"
              >
                <MapPin size={14} className="shrink-0 mt-0.5" />
                <span>Cl. 119 #50-50, Bogotá D.C. · Cobertura en toda Colombia</span>
              </a>
              <div className="pt-2">
                <Link
                  href="/contacto"
                  className="inline-flex items-center gap-1.5 bg-yellow-400 text-[#1a2a44] px-4 py-2 rounded-lg font-extrabold text-xs hover:bg-yellow-300 transition-colors"
                >
                  Iniciar Consulta SIG <ChevronRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} Mapzy S.A.S. Todos los derechos reservados.</p>
          <p>MAGNA-SIRGAS Origen Nacional (CTM12 · EPSG:9377) · Colombia</p>
        </div>
      </div>
    </footer>
  );
}
