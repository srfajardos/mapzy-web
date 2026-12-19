import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/studio',
          '/articulos/dilema-vocacional',
          '/herramientas/caza',
          '/herramientas/cotizador',
          '/api/',
        ],
      },
    ],
    sitemap: 'https://www.mapzy.com.co/sitemap.xml',
    host: 'https://www.mapzy.com.co',
  };
}
