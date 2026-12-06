import { NextRequest, NextResponse } from 'next/server';
import { fetchNoticiasFromRss } from '@/lib/noticias/feeds';
import {
  getNoticiasPendientesCorreo,
  getSuscriptoresActivos,
  marcarNoticiasNotificadas,
  upsertNoticiasEnSupabase,
} from '@/lib/noticias/repository';
import { enviarBoletinSemanal } from '@/lib/noticias/email';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

function isMondayInBogota(): boolean {
  const weekday = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    timeZone: 'America/Bogota',
  }).format(new Date());
  return weekday === 'Mon';
}

function isAuthorized(req: NextRequest): boolean {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) return true;

  const authHeader = req.headers.get('authorization');
  if (authHeader === `Bearer ${cronSecret}`) return true;

  const querySecret = req.nextUrl.searchParams.get('secret');
  if (querySecret === cronSecret) return true;

  return false;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }

  const forceEmail = req.nextUrl.searchParams.get('sendEmail') === '1';

  try {
    // 1. Ingestar noticias frescas (Colombia: Minería, Ambiental, Energía + Panorama Mundial)
    const fetched = await fetchNoticiasFromRss();

    // 2. Guardar en Supabase (también mantiene el proyecto activo a diario)
    const upsertResult = await upsertNoticiasEnSupabase(fetched);

    // 3. Envío semanal automático los lunes a las 7:00 AM Colombia (o manual con ?sendEmail=1)
    let emailResult: { sent: boolean; recipientsCount: number; error?: string } = {
      sent: false,
      recipientsCount: 0,
    };
    let emailItemsCount = 0;

    if (forceEmail || isMondayInBogota()) {
      const [pendientes, suscriptores] = await Promise.all([
        getNoticiasPendientesCorreo(18),
        getSuscriptoresActivos(),
      ]);
      const candidatos = pendientes.length > 0 ? pendientes : fetched.slice(0, 15);
      emailItemsCount = candidatos.length;

      if (candidatos.length > 0) {
        emailResult = await enviarBoletinSemanal(candidatos, suscriptores);
        if (emailResult.sent) {
          const ids = pendientes
            .map((n) => n.id)
            .filter((id): id is string => Boolean(id));
          await marcarNoticiasNotificadas(ids);
        }
      }
    }

    return NextResponse.json({
      ok: true,
      timestamp: new Date().toISOString(),
      fetched: fetched.length,
      inserted: upsertResult.saved,
      supabaseAvailable: upsertResult.supabaseAvailable,
      supabaseError: upsertResult.error,
      isMondayBogota: isMondayInBogota(),
      emailRequested: forceEmail || isMondayInBogota(),
      emailSent: emailResult.sent,
      emailRecipientsCount: emailResult.recipientsCount,
      emailItemsCount,
      emailError: emailResult.error,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error ejecutando cron de noticias';
    console.error('Error en /api/cron/noticias:', error);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
