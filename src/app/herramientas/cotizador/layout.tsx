import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Cotizador Interno | Mapzy',
  robots: {
    index: false,
    follow: false,
  },
};

export default function CotizadorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
