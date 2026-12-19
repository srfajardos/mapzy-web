import React from 'react';
import type { Metadata } from 'next';
import ContactoForm from '@/components/ContactoForm';

export const metadata: Metadata = {
  title: 'Contacto y Consulta SIG | Mapzy Colombia',
  description:
    'Solicita una consulta técnica o cotización de geociencias, fotogrametría con dron, modelado 3D, EIA/PMA, LASolar, PTO, ECRR o servidumbres mineras en Colombia. Carga segura de polígonos KML/KMZ/SHP.',
  alternates: {
    canonical: 'https://www.mapzy.com.co/contacto',
  },
  openGraph: {
    title: 'Contacto y Consulta SIG | Mapzy Colombia',
    description:
      'Envía tu ubicación o polígono KML/KMZ/SHP y recibe una propuesta técnica de Mapzy S.A.S. en Bogotá y toda Colombia.',
    url: 'https://www.mapzy.com.co/contacto',
    siteName: 'Mapzy Colombia',
    locale: 'es_CO',
    type: 'website',
  },
};

export default function ContactoPage() {
  return (
    <div className="pt-8">
      <ContactoForm />
    </div>
  );
}
