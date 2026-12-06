import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { email?: string; nombre?: string };
    const email = (body.email || '').trim().toLowerCase();
    const nombre = (body.nombre || '').trim().slice(0, 100);

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, error: 'Por favor ingresa un correo electrónico válido.' },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceKey) {
      return NextResponse.json(
        { ok: false, error: 'El servicio de suscripción no está configurado en el servidor.' },
        { status: 503 }
      );
    }

    const admin = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false },
    });

    const { data, error } = await admin
      .from('suscriptores_radar')
      .upsert(
        {
          email,
          nombre,
          activo: true,
        },
        { onConflict: 'email' }
      )
      .select('email, token_baja')
      .single();

    if (error) {
      console.error('Error guardando suscriptor Radar:', error);
      return NextResponse.json(
        { ok: false, error: 'No pudimos registrar tu suscripción. Intenta de nuevo.' },
        { status: 500 }
      );
    }

    // Enviar correo de bienvenida con enlace de baja en 1 clic si Resend está disponible
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey && data?.token_baja) {
      try {
        const resend = new Resend(resendKey);
        const bajaUrl = `https://www.mapzy.com.co/api/noticias/baja?token=${encodeURIComponent(
          data.token_baja
        )}`;

        await resend.emails.send({
          from: 'Mapzy Radar <contacto@mapzy.com.co>',
          to: [email],
          subject: '¡Bienvenido al Radar Semanal Minero y Ambiental de Mapzy!',
          html: `
            <div style="font-family: Arial, Helvetica, sans-serif; max-width: 560px; margin: 0 auto; background-color: #f8fafc; padding: 24px; border-radius: 16px; border: 1px solid #e2e8f0;">
              <div style="background-color: #1a2a44; padding: 20px; border-radius: 12px; text-align: center; margin-bottom: 20px;">
                <h1 style="color: #facc15; margin: 0; font-size: 20px;">Mapzy Radar Sectorial</h1>
                <p style="color: #cbd5e1; margin: 6px 0 0 0; font-size: 12px;">Minería · Licenciamiento Ambiental · Energía Solar · Panorama Mundial</p>
              </div>
              <div style="background-color: #ffffff; padding: 20px; border-radius: 12px; border: 1px solid #e2e8f0; color: #1e293b; font-size: 14px; line-height: 1.6;">
                <p style="margin-top: 0;">Hola${nombre ? ` <strong>${nombre.replace(/</g, '&lt;')}</strong>` : ''},</p>
                <p>Tu suscripción al <strong>Radar Semanal de Mapzy</strong> quedó confirmada. Cada <strong>lunes a las 7:00 AM</strong> recibirás un resumen curado con las noticias clave de la ANM, ANLA, MinAmbiente, UPME y mercados globales de minerales críticos.</p>
                <p style="text-align: center; margin: 22px 0;">
                  <a href="https://www.mapzy.com.co/noticias" style="display: inline-block; background-color: #facc15; color: #1a2a44; font-weight: bold; padding: 11px 22px; border-radius: 10px; text-decoration: none; font-size: 13px;">Explorar Radar en Vivo</a>
                </p>
                <p style="font-size: 11px; color: #94a3b8; margin-bottom: 0; text-align: center;">
                  ¿Deseas darte de baja en cualquier momento? <a href="${bajaUrl}" style="color: #64748b;">Cancelar suscripción aquí</a>.
                </p>
              </div>
            </div>
          `,
        });
      } catch (mailErr) {
        console.warn('No se pudo enviar correo de bienvenida:', mailErr);
      }
    }

    return NextResponse.json({
      ok: true,
      message: '¡Suscripción confirmada! Recibirás el Radar Semanal cada lunes a las 7:00 AM.',
    });
  } catch (err) {
    console.error('Error en /api/noticias/suscribir:', err);
    return NextResponse.json(
      { ok: false, error: 'Error procesando tu solicitud.' },
      { status: 500 }
    );
  }
}
