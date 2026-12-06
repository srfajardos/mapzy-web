import type { Metadata } from 'next';
import Script from 'next/script';
import localFont from 'next/font/local';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
});
const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
});

const SITE_URL = 'https://www.mapzy.com.co';
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-6CL0HNBH8K';
const GSC_VERIFICATION =
  process.env.NEXT_PUBLIC_GSC_VERIFICATION || '21_QkcifJVoAz_5cYBb_UTN6ZMYzmz807W6cCuV5f4Q';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/Mapzy.co+Cartograf%C3%ADa+y+Sostenibilidad./@4.7020286,-74.0596519,17z/data=!3m1!4b1!4m6!3m5!1s0x8e3f9b254f38db89:0x6816713c2ff48148!8m2!3d4.7020286!4d-74.0596519!16s%2Fg%2F11wg93kcr2';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  verification: {
    google: GSC_VERIFICATION,
  },
  title: {
    default: 'Mapzy | Soluciones Geoespaciales, Minería y Gestión Ambiental en Colombia',
    template: '%s | Mapzy',
  },
  description:
    'Consultoría en geociencias, fotogrametría con dron, modelado 3D, sistemas de información geográfica (SIG), EIA, PMA, LASolar, PTO, ECRR, servidumbres y ordenamiento territorial en Bogotá y toda Colombia.',
  keywords: [
    'Mapzy',
    'Consultoría Ambiental Bogotá',
    'Estudio de Impacto Ambiental EIA Colombia',
    'Plan de Manejo Ambiental PMA',
    'Licencia Ambiental Solar LASolar',
    'Plan de Trabajos y Obras PTO',
    'Estándar ECRR ANM',
    'Servidumbres Mineras Colombia',
    'Fotogrametría con Dron Colombia',
    'Cartografía CTM12 GDB ANLA',
    'SIG Colombia',
    'Ordenamiento Territorial POT',
  ],
  authors: [{ name: 'Mapzy S.A.S.', url: SITE_URL }],
  creator: 'Mapzy S.A.S.',
  publisher: 'Mapzy Geoespacial',
  openGraph: {
    title: 'Mapzy | Soluciones Geoespaciales, Minería y Gestión Ambiental en Colombia',
    description:
      'Consultoría geoespacial, fotogrametría con dron, modelado 3D, EIA, PMA, PTO y proyectos solares en Bogotá y toda Colombia.',
    url: SITE_URL,
    siteName: 'Mapzy Colombia',
    locale: 'es_CO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mapzy | Soluciones Geoespaciales y Gestión Ambiental en Colombia',
    description:
      'Consultoría geoespacial, fotogrametría con dron, modelado 3D, EIA, PMA, PTO y proyectos solares en Colombia.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['ProfessionalService', 'LocalBusiness'],
  '@id': `${SITE_URL}/#organization`,
  name: 'Mapzy S.A.S.',
  alternateName: 'Mapzy — Cartografía, Minería y Consultoría Ambiental',
  description:
    'Firma colombiana especializada en geociencias, fotogrametría con dron, modelado 3D, Sistemas de Información Geográfica (SIG), Estudios de Impacto Ambiental (EIA), Planes de Manejo Ambiental (PMA), Licencia Ambiental Solar (LASolar), Planes de Trabajos y Obras (PTO), Estándar ECRR y gestión de servidumbres.',
  url: SITE_URL,
  telephone: '+57 320 259 9940',
  email: 'contacto@mapzy.com.co',
  hasMap: GOOGLE_MAPS_URL,
  sameAs: ['https://www.linkedin.com/in/srfajardos', GOOGLE_MAPS_URL],
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Cl. 119 #50-50',
    addressLocality: 'Bogotá D.C.',
    addressRegion: 'Bogotá D.C.',
    addressCountry: 'CO',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 4.7020286,
    longitude: -74.0596519,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '07:00',
      closes: '20:00',
    },
  ],
  areaServed: [
    { '@type': 'City', name: 'Bogotá D.C.' },
    { '@type': 'AdministrativeArea', name: 'Cundinamarca' },
    { '@type': 'AdministrativeArea', name: 'Tolima' },
    { '@type': 'AdministrativeArea', name: 'Boyacá' },
    { '@type': 'Country', name: 'Colombia' },
  ],
  knowsAbout: [
    'Estudio de Impacto Ambiental (EIA)',
    'Plan de Manejo Ambiental (PMA)',
    'Licencia Ambiental Solar (LASolar)',
    'Plan de Trabajos y Obras (PTO)',
    'Estándar Colombiano de Recursos y Reservas (ECRR)',
    'Servidumbres Mineras y Energéticas',
    'Fotogrametría con Dron y Modelado 3D',
    'Cartografía Oficial CTM12 y GDB ANLA',
    'Ordenamiento Territorial (POT, PBOT, EOT, POMCA)',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-[#f8fafc] text-[#1a2a44] selection:bg-yellow-200`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />

        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}

        <Navbar />
        <main className="min-h-screen pt-20">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
