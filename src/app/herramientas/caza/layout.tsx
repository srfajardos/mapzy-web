import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Consola de Caza (Uso Interno) | Mapzy',
  robots: {
    index: false,
    follow: false,
  },
};

export default function CazaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
