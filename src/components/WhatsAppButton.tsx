'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '573202599940';

function getContextualMessage(pathname: string): string {
  if (pathname.includes('paneles-solares')) {
    return 'Hola Mapzy, leí su guía sobre proyectos de paneles solares (LASolar) y quiero asesoría para un proyecto.';
  }
  if (pathname.includes('estudio-impacto-ambiental') || pathname.includes('lineamientos-estudios-ambientales')) {
    return 'Hola Mapzy, leí su guía sobre EIA y la Resolución 0940 de 2026 y necesito asesoría ambiental.';
  }
  if (pathname.includes('/servicios/servidumbres-mineras')) {
    return 'Hola Mapzy, quiero cotizar el servicio llave en mano de Servidumbres Mineras y Gestión Predial SIG (planos CTM12, ITJ o expediente Ley 1274).';
  }
  if (pathname.includes('/servicios/geologia-mineria')) {
    return 'Hola Mapzy, necesito asesoría en Geología & Minería (PTO, soporte ECRR, modelado 3D o cálculo volumétrico con dron).';
  }
  if (pathname.includes('/servicios/gestion-ambiental')) {
    return 'Hola Mapzy, necesito asesoría en Gestión Ambiental (EIA Res. 0940/2026, PMA, ICA o Licencia Ambiental Solar LASolar).';
  }
  if (pathname.includes('/servicios/tecnologia-sig-fotogrametria')) {
    return 'Hola Mapzy, quiero cotizar un levantamiento de Fotogrametría con Dron, cartografía CTM12 o estructuración de GDB ANLA/ANM.';
  }
  if (pathname.includes('/servicios/ordenamiento-territorial')) {
    return 'Hola Mapzy, necesito asesoría en Ordenamiento Territorial (POT/PBOT/EOT), estudios de riesgo (Ley 1523) o viabilidad territorial.';
  }
  if (pathname.includes('servidumbres')) {
    return 'Hola Mapzy, leí su guía sobre servidumbres en Colombia y quisiera consultar un caso.';
  }
  if (pathname.includes('recursos-reservas') || pathname.includes('pto-minero')) {
    return 'Hola Mapzy, quiero asesoría para un PTO, fotogrametría con dron, modelo 3D o reporte ECRR ante la ANM.';
  }
  if (pathname.includes('plan-manejo-ambiental')) {
    return 'Hola Mapzy, quiero cotizar la estructuración o actualización de un Plan de Manejo Ambiental (PMA).';
  }
  if (pathname.includes('cartografia-ctm12')) {
    return 'Hola Mapzy, necesito soporte técnico en cartografía CTM12 o GDB ante ANLA/ANM.';
  }
  if (pathname.includes('viabilidad-territorial') || pathname.includes('matriz-exclusion')) {
    return 'Hola Mapzy, quiero evaluar la viabilidad territorial y posibles vetos ambientales de un predio o título.';
  }
  if (pathname.includes('/herramientas/editor-mapas')) {
    return 'Hola Mapzy, estoy diseñando un póster en Mapzy Genesis Studio y quiero cotizar impresión o enmarcado.';
  }
  if (pathname.startsWith('/noticias')) {
    return 'Hola Mapzy, vi su Radar Minero y Ambiental y quiero hacer una consulta técnica.';
  }
  if (pathname.startsWith('/servicios')) {
    return 'Hola Mapzy, revisé su portafolio de servicios y quiero cotizar un proyecto.';
  }
  return 'Hola Mapzy, visité www.mapzy.com.co y quiero hacer una consulta sobre un proyecto.';
}

export default function WhatsAppButton() {
  const pathname = usePathname() || '/';

  if (pathname.startsWith('/studio')) {
    return null;
  }

  const message = getContextualMessage(pathname);
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir a Mapzy por WhatsApp Business"
      className="no-print fixed bottom-5 right-5 z-[90] group flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold px-4 py-3.5 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.35)] hover:shadow-[0_12px_36px_rgba(37,211,102,0.5)] transition-all duration-300 hover:scale-105"
    >
      <MessageCircle size={22} className="shrink-0" />
      <span className="hidden sm:inline text-xs uppercase tracking-wider pr-1">
        WhatsApp
      </span>
    </a>
  );
}
