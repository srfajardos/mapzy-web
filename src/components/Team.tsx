import React from 'react';
import { Linkedin } from 'lucide-react';

interface MiembroEquipo {
  iniciales: string;
  nombre: string;
  cargo: string;
  especialidad: string;
  linkedinUrl?: string;
}

const EQUIPO: MiembroEquipo[] = [
  {
    iniciales: 'SF',
    nombre: 'Sergio R. Fajardo',
    cargo: 'Director General y Coord. Geología',
    especialidad: 'PTO · ECRR · Dron 3D · Gestión Ambiental',
    linkedinUrl: 'https://www.linkedin.com/in/srfajardos',
  },
  {
    iniciales: 'JS',
    nombre: 'Juan S. Samboní',
    cargo: 'Gestión de Riesgo y Ordenamiento',
    especialidad: 'POT / PBOT / EOT · Ley 1523 · POMCA',
  },
  {
    iniciales: 'AB',
    nombre: 'Andrés F. Bermúdez',
    cargo: 'SIG y Geofísica',
    especialidad: 'CTM12 · GDB ANLA · Sensores Remotos',
  },
  {
    iniciales: 'JF',
    nombre: 'Javier S. Fajardo',
    cargo: 'Biología y Gestión Ambiental',
    especialidad: 'EIA · PMA · Inventarios Forestales',
  },
];

export default function Team() {
  return (
    <section id="equipo" className="py-24 px-4 bg-[#1a2a44] text-white">
      <div className="max-w-7xl mx-auto text-center">
        <span className="text-yellow-400 font-bold uppercase tracking-widest text-xs mb-2 inline-block">
          Talento Científico y Técnico
        </span>
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Nuestro <span className="text-yellow-400">Equipo</span>
        </h2>
        <div className="w-20 h-1.5 bg-yellow-400 mx-auto mb-16 rounded-full" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {EQUIPO.map((m) => (
            <div
              key={m.nombre}
              className="group bg-white/5 border border-white/10 hover:border-yellow-400/50 rounded-3xl p-7 transition-all duration-300"
            >
              <div className="w-28 h-28 mx-auto mb-6 rounded-full border-4 border-yellow-400 p-1 bg-[#0f172a] transition-transform duration-300 group-hover:scale-105 shadow-lg">
                <div className="w-full h-full rounded-full flex items-center justify-center bg-[#020617] text-yellow-400 font-black text-3xl tracking-tight">
                  {m.iniciales}
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{m.nombre}</h3>
              <p className="text-yellow-400 text-xs font-bold uppercase tracking-wider mb-2">
                {m.cargo}
              </p>
              <p className="text-slate-300 text-xs leading-relaxed">{m.especialidad}</p>
              {m.linkedinUrl && (
                <div className="mt-4">
                  <a
                    href={m.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Perfil de LinkedIn de ${m.nombre}`}
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-200 hover:text-yellow-400 border border-white/15 hover:border-yellow-400/60 px-3 py-1.5 rounded-full transition-colors"
                  >
                    <Linkedin size={13} />
                    LinkedIn
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
