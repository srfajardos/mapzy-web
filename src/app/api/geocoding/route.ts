import { NextResponse, type NextRequest } from 'next/server';

export const dynamic = 'force-dynamic';

interface NominatimAddress {
  city?: string;
  town?: string;
  village?: string;
  municipality?: string;
  county?: string;
  state?: string;
  country?: string;
  hamlet?: string;
  suburb?: string;
}

interface NominatimItem {
  lat: string;
  lon: string;
  name?: string;
  display_name: string;
  address?: NominatimAddress;
}

export interface GeocodingResult {
  name: string;
  subtitle: string;
  displayName: string;
  lat: number;
  lng: number;
}

const VENTANA_MS = 60_000;
const MAX_REQ_POR_IP = 30;
const CACHE_TTL_MS = 10 * 60_000;
const MAX_CACHE = 200;

const rateLimitMap = new Map<string, number[]>();
const cacheMap = new Map<string, { expiresAt: number; results: GeocodingResult[] }>();

function excedeLimite(ip: string): boolean {
  const ahora = Date.now();
  const previas = (rateLimitMap.get(ip) ?? []).filter((ts) => ahora - ts < VENTANA_MS);
  if (previas.length >= MAX_REQ_POR_IP) {
    rateLimitMap.set(ip, previas);
    return true;
  }
  previas.push(ahora);
  rateLimitMap.set(ip, previas);
  if (rateLimitMap.size > 500) {
    const primera = rateLimitMap.keys().next().value;
    if (primera) rateLimitMap.delete(primera);
  }
  return false;
}

function normalizarItem(item: NominatimItem): GeocodingResult | null {
  const lat = Number(item.lat);
  const lng = Number(item.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

  const addr = item.address ?? {};
  const primary =
    item.name ||
    addr.city ||
    addr.town ||
    addr.municipality ||
    addr.village ||
    addr.hamlet ||
    addr.suburb ||
    item.display_name.split(',')[0] ||
    'UBICACIÓN';

  const region = addr.state || addr.county || '';
  const country = addr.country || '';
  const subtitleParts = [region, country]
    .map((p) => p.trim())
    .filter((p) => p.length > 0 && p.toUpperCase() !== primary.trim().toUpperCase());

  return {
    name: primary.trim().toUpperCase(),
    subtitle: subtitleParts.join(' · ').toUpperCase(),
    displayName: item.display_name,
    lat,
    lng,
  };
}

async function consultarNominatim(query: string, soloColombia: boolean): Promise<GeocodingResult[]> {
  const params = new URLSearchParams({
    format: 'jsonv2',
    addressdetails: '1',
    limit: '6',
    'accept-language': 'es',
    q: query,
  });
  if (soloColombia) {
    params.set('countrycodes', 'co');
  }

  const res = await fetch(`https://nominatim.openstreetmap.org/search?${params.toString()}`, {
    headers: {
      'User-Agent': 'MapzyGenesisStudio/1.0 (https://www.mapzy.com.co; contacto@mapzy.com.co)',
      Accept: 'application/json',
    },
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    return [];
  }

  const data = (await res.json()) as NominatimItem[];
  if (!Array.isArray(data)) return [];

  const results: GeocodingResult[] = [];
  for (const item of data) {
    const norm = normalizarItem(item);
    if (norm) results.push(norm);
  }
  return results;
}

export async function GET(request: NextRequest) {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown';

  if (excedeLimite(ip)) {
    return NextResponse.json(
      { error: 'Demasiadas búsquedas seguidas. Espera unos segundos e intenta de nuevo.' },
      { status: 429, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const rawQuery = (request.nextUrl.searchParams.get('q') ?? '').trim();
  if (rawQuery.length < 2) {
    return NextResponse.json({ results: [] }, { status: 200 });
  }

  const query = rawQuery.slice(0, 100);
  const cacheKey = query.toLowerCase();
  const ahora = Date.now();
  const cached = cacheMap.get(cacheKey);
  if (cached && cached.expiresAt > ahora) {
    return NextResponse.json(
      { results: cached.results },
      { headers: { 'Cache-Control': 'public, max-age=300' } }
    );
  }

  try {
    let results = await consultarNominatim(query, true);
    if (results.length === 0) {
      results = await consultarNominatim(query, false);
    }

    if (cacheMap.size >= MAX_CACHE) {
      const oldest = cacheMap.keys().next().value;
      if (oldest) cacheMap.delete(oldest);
    }
    cacheMap.set(cacheKey, { expiresAt: ahora + CACHE_TTL_MS, results });

    return NextResponse.json(
      { results },
      { headers: { 'Cache-Control': 'public, max-age=300' } }
    );
  } catch {
    return NextResponse.json(
      { results: [], error: 'No se pudo conectar con el servicio de geocodificación.' },
      { status: 502 }
    );
  }
}
