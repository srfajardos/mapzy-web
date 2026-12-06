import { Resend } from 'resend';
import type { CategoriaNoticia, NoticiaSector } from '@/lib/noticias/feeds';
import type { SuscriptorRadar } from '@/lib/noticias/repository';

const ORDEN_CATEGORIAS: { key: CategoriaNoticia; label: string; color: string }[] = [
  { key: 'Minería', label: 'Minería y ANM (Colombia)', color: '#d97706' },
  { key: 'Ambiental', label: 'Gestión Ambiental, ANLA y MinAmbiente (Colombia)', color: '#059669' },
  { key: 'Energía', label: 'Energía Solar, FNCER y UPME (Colombia)', color: '#2563eb' },
  { key: 'Mundial', label: 'Panorama Mundial (Minerales Críticos y Mercados)', color: '#475569' },
];

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatDateEs(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('es-CO', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'America/Bogota',
    });
  } catch {
    return '';
  }
}

export function buildRadarEmailHtml(
  noticias: NoticiaSector[],
  unsubscribeToken?: string
): string {
  const fechaHoy = new Date().toLocaleDateString('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'America/Bogota',
  });

  const sectionsHtml = ORDEN_CATEGORIAS.map((cat) => {
    const items = noticias.filter((n) => n.categoria === cat.key).slice(0, 5);
    if (items.length === 0) return '';

    const rows = items
      .map(
        (n) => `
        <div style="padding: 14px 16px; border: 1px solid #e2e8f0; border-left: 4px solid ${cat.color}; border-radius: 10px; margin-bottom: 10px; background-color: #ffffff;">
          <div style="font-size: 11px; color: #64748b; margin-bottom: 4px; text-transform: uppercase; font-weight: bold;">
            ${escapeHtml(n.fuente)} · ${escapeHtml(formatDateEs(n.fecha_publicacion))}
          </div>
          <a href="${escapeHtml(n.url)}" target="_blank" style="color: #1a2a44; font-size: 15px; font-weight: bold; text-decoration: none; line-height: 1.35; display: block; margin-bottom: 6px;">
            ${escapeHtml(n.titulo)}
          </a>
          <a href="${escapeHtml(n.url)}" target="_blank" style="color: #b45309; font-size: 12px; font-weight: bold; text-decoration: none;">
            Leer fuente original →
          </a>
        </div>`
      )
      .join('');

    return `
      <div style="margin-bottom: 24px;">
        <h2 style="color: #1a2a44; font-size: 16px; margin: 0 0 12px 0; padding-bottom: 6px; border-bottom: 2px solid #facc15;">
          ${escapeHtml(cat.label)}
        </h2>
        ${rows}
      </div>`;
  }).join('');

  const unsubHtml = unsubscribeToken
    ? `<p style="color: #94a3b8; font-size: 11px; margin-top: 8px;">¿No deseas recibir más este resumen? <a href="https://www.mapzy.com.co/api/noticias/baja?token=${encodeURIComponent(
        unsubscribeToken
      )}" style="color: #64748b;">Cancelar suscripción</a>.</p>`
    : '';

  return `
    <div style="font-family: Arial, Helvetica, sans-serif; max-width: 640px; margin: 0 auto; background-color: #f8fafc; padding: 24px; border-radius: 16px; border: 1px solid #e2e8f0;">
      <div style="background-color: #1a2a44; padding: 24px; border-radius: 12px; text-align: center; margin-bottom: 24px;">
        <span style="display: inline-block; background-color: rgba(250,204,21,0.18); color: #facc15; font-size: 11px; font-weight: bold; letter-spacing: 1px; text-transform: uppercase; padding: 4px 12px; border-radius: 999px; margin-bottom: 8px;">
          Boletín Semanal Automático
        </span>
        <h1 style="color: #ffffff; margin: 4px 0 6px 0; font-size: 22px;">
          Radar Minero, Ambiental &amp; Energético
        </h1>
        <p style="color: #cbd5e1; margin: 0; font-size: 13px; text-transform: capitalize;">
          ${escapeHtml(fechaHoy)} · Mapzy S.A.S.
        </p>
      </div>

      ${sectionsHtml}

      <div style="text-align: center; margin-top: 28px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
        <a href="https://www.mapzy.com.co/noticias" target="_blank" style="display: inline-block; background-color: #facc15; color: #1a2a44; font-weight: bold; font-size: 13px; padding: 12px 24px; border-radius: 10px; text-decoration: none;">
          Ver Radar Completo en mapzy.com.co
        </a>
        <p style="color: #94a3b8; font-size: 11px; margin-top: 16px;">
          Enviado automáticamente por el pipeline de noticias de Mapzy (Colombia + Panorama Mundial).
        </p>
        ${unsubHtml}
      </div>
    </div>`;
}

export async function enviarBoletinSemanal(
  noticias: NoticiaSector[],
  suscriptores: SuscriptorRadar[] = []
): Promise<{ sent: boolean; recipientsCount: number; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { sent: false, recipientsCount: 0, error: 'RESEND_API_KEY no configurada' };
  }

  if (noticias.length === 0) {
    return { sent: false, recipientsCount: 0, error: 'Sin noticias nuevas para enviar' };
  }

  const ownerEmail = (process.env.NEWS_ALERT_EMAIL || 'srfajardos@gmail.com').toLowerCase();
  const resend = new Resend(apiKey);

  const fechaCorta = new Date().toLocaleDateString('es-CO', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'America/Bogota',
  });

  const subject = `[Mapzy Radar] Resumen semanal Minería, Ambiental y Energía (${fechaCorta})`;

  // Construir lista deduplicada: propietario + suscriptores activos
  const recipients: { email: string; token?: string }[] = [{ email: ownerEmail }];
  const seen = new Set<string>([ownerEmail]);

  for (const sub of suscriptores) {
    const clean = sub.email.trim().toLowerCase();
    if (!clean || seen.has(clean)) continue;
    seen.add(clean);
    recipients.push({ email: clean, token: sub.token_baja });
  }

  let sentCount = 0;
  let lastError: string | undefined;

  for (const recipient of recipients) {
    const html = buildRadarEmailHtml(noticias, recipient.token);
    const { error } = await resend.emails.send({
      from: 'Mapzy Radar <contacto@mapzy.com.co>',
      to: [recipient.email],
      subject,
      html,
    });
    if (error) {
      lastError = error.message;
    } else {
      sentCount += 1;
    }
  }

  return {
    sent: sentCount > 0,
    recipientsCount: sentCount,
    error: sentCount === 0 ? lastError : undefined,
  };
}
