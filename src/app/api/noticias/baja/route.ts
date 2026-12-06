import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const token = (req.nextUrl.searchParams.get('token') || '').trim();

  if (!token) {
    return new NextResponse(
      '<!doctype html><html lang="es"><body style="font-family:Arial,sans-serif;padding:40px;text-align:center;color:#1a2a44"><h2>Enlace inválido</h2><p>No se encontró un token de cancelación válido.</p><a href="https://www.mapzy.com.co/noticias">Volver a Mapzy</a></body></html>',
      { status: 400, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    );
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && serviceKey) {
    const admin = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false },
    });
    await admin
      .from('suscriptores_radar')
      .update({ activo: false })
      .eq('token_baja', token);
  }

  return new NextResponse(
    '<!doctype html><html lang="es"><body style="font-family:Arial,sans-serif;padding:48px 20px;text-align:center;background:#f8fafc;color:#1a2a44"><div style="max-width:480px;margin:0 auto;background:#fff;padding:32px;border-radius:20px;border:1px solid #e2e8f0"><h2>Suscripción cancelada</h2><p style="color:#475569;font-size:14px">Ya no recibirás el Radar Semanal de Mapzy en tu correo. Puedes volver a suscribirte cuando quieras.</p><a href="https://www.mapzy.com.co/noticias" style="display:inline-block;margin-top:16px;background:#1a2a44;color:#facc15;font-weight:bold;padding:10px 20px;border-radius:10px;text-decoration:none;font-size:13px">Volver a mapzy.com.co</a></div></body></html>',
    { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}
