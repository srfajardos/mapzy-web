import { NextResponse } from 'next/server';

/**
 * Comparación en tiempo constante para evitar filtrar longitud o contenido
 * de la clave mediante latencia.
 */
function comparaSeguro(a: string, b: string): boolean {
  let diff = a.length ^ b.length;
  const largo = Math.max(a.length, b.length);
  for (let i = 0; i < largo; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

/**
 * Protege endpoints internos de envío de correo (Resend) mediante el header
 * `x-mapzy-send-key` validado contra `MAPZY_TOOLS_PASSWORD`.
 * Retorna una NextResponse de error cuando debe bloquear, o null si es válida.
 */
export function validarClaveEnvio(request: Request): NextResponse | null {
  const claveEsperada = process.env.MAPZY_TOOLS_PASSWORD;

  // Falla cerrado: sin clave configurada en el servidor no se permite enviar correos.
  if (!claveEsperada) {
    return NextResponse.json(
      { error: 'Envío deshabilitado: falta configurar MAPZY_TOOLS_PASSWORD en el servidor.' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const recibida = request.headers.get('x-mapzy-send-key') ?? '';
  if (!recibida || !comparaSeguro(recibida, claveEsperada)) {
    return NextResponse.json(
      { error: 'Clave de autorización requerida para enviar correos.' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  return null;
}
