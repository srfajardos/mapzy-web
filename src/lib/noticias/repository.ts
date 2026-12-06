import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import {
  fetchNoticiasFromRss,
  type CategoriaNoticia,
  type NoticiaSector,
} from '@/lib/noticias/feeds';

function getSupabasePublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  return createSupabaseClient(url, anonKey, {
    auth: { persistSession: false },
  });
}

function getSupabaseAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createSupabaseClient(url, serviceKey, {
    auth: { persistSession: false },
  });
}

export async function upsertNoticiasEnSupabase(
  noticias: NoticiaSector[]
): Promise<{ saved: number; supabaseAvailable: boolean; error?: string }> {
  const admin = getSupabaseAdminClient();
  if (!admin) {
    return {
      saved: 0,
      supabaseAvailable: false,
      error: 'Faltan NEXT_PUBLIC_SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY',
    };
  }

  if (noticias.length === 0) {
    // Ejecuta una lectura ligera para mantener activa la BD aunque no haya novedades
    await admin.from('noticias_sector').select('id').limit(1);
    return { saved: 0, supabaseAvailable: true };
  }

  const payload = noticias.map((n) => ({
    titulo: n.titulo,
    resumen: n.resumen,
    url: n.url,
    fuente: n.fuente,
    categoria: n.categoria,
    alcance: n.alcance,
    fecha_publicacion: n.fecha_publicacion,
  }));

  const { data, error } = await admin
    .from('noticias_sector')
    .upsert(payload, { onConflict: 'url', ignoreDuplicates: true })
    .select('id');

  if (error) {
    return { saved: 0, supabaseAvailable: false, error: error.message };
  }

  return { saved: data?.length ?? 0, supabaseAvailable: true };
}

export async function getNoticiasPendientesCorreo(limit = 20): Promise<NoticiaSector[]> {
  const admin = getSupabaseAdminClient();
  if (!admin) return [];

  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();

  const { data, error } = await admin
    .from('noticias_sector')
    .select('id, titulo, resumen, url, fuente, categoria, alcance, fecha_publicacion, notificada_email')
    .eq('notificada_email', false)
    .gte('fecha_publicacion', sevenDaysAgo)
    .order('fecha_publicacion', { ascending: false })
    .limit(limit);

  if (error || !data) {
    return [];
  }

  return data as NoticiaSector[];
}

export interface SuscriptorRadar {
  email: string;
  token_baja: string;
}

export async function getSuscriptoresActivos(): Promise<SuscriptorRadar[]> {
  const admin = getSupabaseAdminClient();
  if (!admin) return [];

  const { data, error } = await admin
    .from('suscriptores_radar')
    .select('email, token_baja')
    .eq('activo', true);

  if (error || !data) return [];
  return data as SuscriptorRadar[];
}

export async function marcarNoticiasNotificadas(ids: string[]): Promise<void> {
  if (ids.length === 0) return;
  const admin = getSupabaseAdminClient();
  if (!admin) return;

  await admin.from('noticias_sector').update({ notificada_email: true }).in('id', ids);
}

export async function getNoticiasPublicas(options?: {
  limit?: number;
  categoria?: CategoriaNoticia;
}): Promise<{ noticias: NoticiaSector[]; origen: 'supabase' | 'rss' }> {
  const limit = options?.limit ?? 24;
  const client = getSupabasePublicClient();

  if (client) {
    try {
      let query = client
        .from('noticias_sector')
        .select('id, titulo, resumen, url, fuente, categoria, alcance, fecha_publicacion')
        .order('fecha_publicacion', { ascending: false })
        .limit(limit);

      if (options?.categoria) {
        query = query.eq('categoria', options.categoria);
      }

      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        return { noticias: data as NoticiaSector[], origen: 'supabase' };
      }
    } catch (err) {
      console.warn('Error consultando noticias_sector en Supabase, usando fallback RSS:', err);
    }
  }

  // Fallback en vivo a RSS si Supabase aún no tiene registros o está restaurándose
  const live = await fetchNoticiasFromRss();
  const filtered = options?.categoria
    ? live.filter((n) => n.categoria === options.categoria)
    : live;

  return { noticias: filtered.slice(0, limit), origen: 'rss' };
}
