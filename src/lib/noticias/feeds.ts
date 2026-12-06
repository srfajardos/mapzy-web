export type CategoriaNoticia = 'Minería' | 'Ambiental' | 'Energía' | 'Mundial';
export type AlcanceNoticia = 'Colombia' | 'Mundial';

export interface NoticiaSector {
  id?: string;
  titulo: string;
  resumen: string;
  url: string;
  fuente: string;
  categoria: CategoriaNoticia;
  alcance: AlcanceNoticia;
  fecha_publicacion: string;
  notificada_email?: boolean;
}

interface FeedConfig {
  categoria: CategoriaNoticia;
  alcance: AlcanceNoticia;
  query: string;
  maxItems: number;
}

const FEEDS_CONFIG: FeedConfig[] = [
  {
    categoria: 'Minería',
    alcance: 'Colombia',
    query:
      '("Agencia Nacional de Minería" OR "minería Colombia" OR "sector minero Colombia" OR "título minero" OR "formalización minera Colombia") when:7d',
    maxItems: 6,
  },
  {
    categoria: 'Ambiental',
    alcance: 'Colombia',
    query:
      '("ANLA" OR "MinAmbiente" OR "licencia ambiental Colombia" OR "Estudio de Impacto Ambiental" OR "CAR Cundinamarca") when:7d',
    maxItems: 6,
  },
  {
    categoria: 'Energía',
    alcance: 'Colombia',
    query:
      '("UPME" OR "energía solar Colombia" OR "parque solar Colombia" OR "LASolar" OR "transición energética Colombia") when:7d',
    maxItems: 5,
  },
  {
    categoria: 'Mundial',
    alcance: 'Mundial',
    query:
      '("minería mundial" OR "minerales críticos" OR "mercado del cobre" OR "transición energética global" OR "minería de litio") -gramo -"precio del oro en Colombia" when:7d',
    maxItems: 4,
  },
];

const BLOCKED_TITLE_PATTERNS = [
  /precio del oro.*hoy/i,
  /gramo de oro/i,
  /compra y venta por gramo/i,
  /precio del d[oó]lar/i,
];

function decodeXmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(Number(code)));
}

function stripHtml(input: string): string {
  return decodeXmlEntities(input)
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block: string, tag: string): string {
  const regex = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const match = block.match(regex);
  return match ? match[1].trim() : '';
}

function cleanHeadline(rawTitle: string, source: string): string {
  let title = stripHtml(rawTitle);
  if (source) {
    const suffix = ` - ${source}`;
    if (title.endsWith(suffix)) {
      title = title.slice(0, -suffix.length).trim();
    }
  }
  title = title.replace(/\s+-\s*$/, '').trim();
  return title;
}

function normalizeTitleKey(title: string): string {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .slice(0, 75);
}

function parseRssItems(xml: string, config: FeedConfig): NoticiaSector[] {
  const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/gi) || [];
  const results: NoticiaSector[] = [];

  for (const itemXml of itemMatches) {
    if (results.length >= config.maxItems) break;

    const rawTitle = extractTag(itemXml, 'title');
    const rawLink = extractTag(itemXml, 'link');
    const rawPubDate = extractTag(itemXml, 'pubDate');
    const rawSource = extractTag(itemXml, 'source');
    const rawDesc = extractTag(itemXml, 'description');

    const fuente = stripHtml(rawSource) || 'Prensa Sectorial';
    const titulo = cleanHeadline(rawTitle, fuente);
    const url = decodeXmlEntities(rawLink).trim();

    if (!titulo || !url || titulo.length < 15) continue;
    if (BLOCKED_TITLE_PATTERNS.some((pattern) => pattern.test(titulo))) continue;

    const cleanDesc = stripHtml(rawDesc);
    // Google News descriptions often just repeat the title + source; keep concise summary only if informative
    const resumen =
      cleanDesc && cleanDesc.length > titulo.length + 25
        ? cleanDesc.slice(0, 220).trim() + (cleanDesc.length > 220 ? '…' : '')
        : `Actualidad de ${config.categoria.toLowerCase()} (${config.alcance}) reportada por ${fuente}.`;

    const parsedDate = rawPubDate ? new Date(rawPubDate) : new Date();
    const fechaIso = Number.isNaN(parsedDate.getTime())
      ? new Date().toISOString()
      : parsedDate.toISOString();

    results.push({
      titulo,
      resumen,
      url,
      fuente,
      categoria: config.categoria,
      alcance: config.alcance,
      fecha_publicacion: fechaIso,
    });
  }

  return results;
}

export async function fetchNoticiasFromRss(): Promise<NoticiaSector[]> {
  const fetches = FEEDS_CONFIG.map(async (config) => {
    const rssUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(
      config.query
    )}&hl=es-419&gl=CO&ceid=CO:es-419`;

    try {
      const response = await fetch(rssUrl, {
        headers: {
          'User-Agent': 'MapzyRadarBot/1.0 (+https://www.mapzy.com.co)',
        },
        next: { revalidate: 1800 },
      });

      if (!response.ok) {
        console.warn(`RSS feed ${config.categoria} devolvió HTTP ${response.status}`);
        return [];
      }

      const xml = await response.text();
      return parseRssItems(xml, config);
    } catch (error) {
      console.warn(`Error consultando RSS ${config.categoria}:`, error);
      return [];
    }
  });

  const batches = await Promise.all(fetches);
  const allItems = batches.flat();

  // Deduplicate by URL and normalized headline
  const seenUrls = new Set<string>();
  const seenTitles = new Set<string>();
  const unique: NoticiaSector[] = [];

  for (const item of allItems) {
    const titleKey = normalizeTitleKey(item.titulo);
    if (seenUrls.has(item.url) || seenTitles.has(titleKey)) continue;
    seenUrls.add(item.url);
    seenTitles.add(titleKey);
    unique.push(item);
  }

  unique.sort(
    (a, b) => new Date(b.fecha_publicacion).getTime() - new Date(a.fecha_publicacion).getTime()
  );

  return unique;
}
