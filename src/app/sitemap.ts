import { MetadataRoute } from 'next';
import { ARTICULOS_EDITORIALES } from '@/data/articulos';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.mapzy.com.co';
  const now = new Date();

  const dynamicArticles: MetadataRoute.Sitemap = ARTICULOS_EDITORIALES.map((art) => ({
    url: `${baseUrl}/articulos/${art.slug}`,
    lastModified: new Date(art.fechaPublicacion),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/servicios`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/servicios/geologia-mineria`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.92,
    },
    {
      url: `${baseUrl}/servicios/gestion-ambiental`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.92,
    },
    {
      url: `${baseUrl}/servicios/tecnologia-sig-fotogrametria`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.92,
    },
    {
      url: `${baseUrl}/servicios/ordenamiento-territorial`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.92,
    },
    {
      url: `${baseUrl}/servicios/servidumbres-mineras`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.92,
    },
    {
      url: `${baseUrl}/contacto`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/articulos`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/noticias`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/articulos/lineamientos-estudios-ambientales-2026`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    ...dynamicArticles,
    {
      url: `${baseUrl}/articulos/sgr-andino`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/herramientas`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/herramientas/editor-mapas`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/herramientas/estado-colombiano`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/herramientas/matriz-exclusion`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/herramientas/geo-risk`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ];
}
