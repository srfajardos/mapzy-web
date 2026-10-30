import { NextResponse, type NextRequest } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

interface BaseOrden {
  id: string;
  titulo: string;
  tipo: string;
  frente: string;
  prioridad: string;
  estado: string;
  asignado_a: string;
  responsable_nombre: string;
  creado_por: string;
  fecha_creacion: string;
  fecha_limite: string;
  radicado_oficial: string | null;
  fecha_radicacion: string | null;
  descripcion: string;
  criterios_aceptacion: string[];
  checklist: Array<{ item: string; ok: boolean }>;
  evidencias: Array<{ nombre: string; url: string; tipo: string }>;
  historial: Array<{ fecha: string; usuario: string; evento: string }>;
}

function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false },
  });
}

function getLocalSeedData() {
  try {
    const filePath = path.join(process.cwd(), 'src', 'data', 'pto-dja152-seed.json');
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Error leyendo semilla local:', err);
  }
  return null;
}

// GET /api/ordenes-pto
export async function GET() {
  const supabase = getSupabaseAdmin();

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('pto_dja152_ordenes')
        .select('*')
        .order('fecha_creacion', { ascending: false });

      if (!error && data && data.length > 0) {
        // Mapear campos de base de datos a formato de cliente
        const ordenesMapeadas = (data as BaseOrden[]).map((o) => ({
          id: o.id,
          titulo: o.titulo,
          tipo: o.tipo,
          frente: o.frente,
          prioridad: o.prioridad,
          estado: o.estado,
          asignadoA: o.asignado_a,
          responsableNombre: o.responsable_nombre,
          creadoPor: o.creado_por,
          fechaCreacion: o.fecha_creacion,
          fechaLimite: o.fecha_limite,
          radicadoOficial: o.radicado_oficial,
          fechaRadicacion: o.fecha_radicacion,
          descripcion: o.descripcion,
          criteriosAceptacion: o.criterios_aceptacion || [],
          checklist: o.checklist || [],
          evidencias: o.evidencias || [],
          historial: o.historial || [],
        }));

        const seed = getLocalSeedData();
        return NextResponse.json({
          source: 'supabase',
          proyecto: seed?.proyecto || 'Contrato DJA-152 — Río Cócora',
          concesionario: seed?.concesionario || 'Víctor Hernán Espinosa Quevedo',
          director_tecnico: seed?.director_tecnico || 'Ing. Sergio Ricardo Fajardo Sánchez',
          expediente_cortolima: seed?.expediente_cortolima || '14496 / LAM-1-20387',
          expediente_anm: seed?.expediente_anm || 'DJA-152 / Auto 783 de 2026',
          poliza_vigente: seed?.poliza_vigente || 'Póliza Seguros del Estado No. 25-43101003021',
          telemetria_hidrologica: seed?.telemetria_hidrologica || {},
          roles_disponibles: seed?.roles_disponibles || [],
          estados_disponibles: seed?.estados_disponibles || [],
          frentes_disponibles: seed?.frentes_disponibles || [],
          ordenes: ordenesMapeadas,
        });
      }
    } catch (e) {
      console.warn('Fallo consulta a Supabase, usando fallback local:', e);
    }
  }

  // Fallback a semilla local oficial
  const seed = getLocalSeedData();
  if (seed) {
    return NextResponse.json({
      source: 'local_seed',
      ...seed,
    });
  }

  return NextResponse.json({ error: 'No se encontraron datos de órdenes' }, { status: 500 });
}

// PATCH /api/ordenes-pto
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, estado, checklist, radicadoOficial, fechaRadicacion, usuario, rol, evento } = body;

    if (!id) {
      return NextResponse.json({ error: 'Falta ID de la orden' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    if (supabase) {
      const updateData: Record<string, unknown> = {};
      if (estado) updateData.estado = estado;
      if (checklist) updateData.checklist = checklist;
      if (radicadoOficial !== undefined) updateData.radicado_oficial = radicadoOficial;
      if (fechaRadicacion !== undefined) updateData.fecha_radicacion = fechaRadicacion;

      const { data, error } = await supabase
        .from('pto_dja152_ordenes')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();

      if (!error) {
        // Registrar en tabla de auditoría inmutable
        if (usuario && rol && evento) {
          await supabase.from('pto_dja152_auditoria').insert({
            orden_id: id,
            usuario,
            rol,
            accion: 'ACTUALIZACION_ORDEN',
            estado_nuevo: estado || null,
            detalle: evento,
          });
        }

        return NextResponse.json({ success: true, orden: data, persisted: 'supabase' });
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Orden actualizada (almacenamiento local del cliente activo)',
      persisted: 'client_local',
      update: body,
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Error al actualizar orden';
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}

// POST /api/ordenes-pto
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { titulo, tipo, frente, prioridad, asignadoA, responsableNombre, fechaLimite, descripcion, creadoPor } = body;

    if (!titulo || !tipo || !asignadoA || !fechaLimite) {
      return NextResponse.json({ error: 'Faltan campos obligatorios' }, { status: 400 });
    }

    const nuevaOrdenId = `ORD-DJA-${String(Math.floor(Math.random() * 900) + 100)}`;
    const fechaCreacion = new Date().toISOString().split('T')[0];

    const supabase = getSupabaseAdmin();
    if (supabase) {
      const { data, error } = await supabase
        .from('pto_dja152_ordenes')
        .insert({
          id: nuevaOrdenId,
          titulo,
          tipo,
          frente: frente || 'General / Toda la Concesión',
          prioridad: prioridad || 'media',
          estado: 'por_hacer',
          asignado_a: asignadoA,
          responsable_nombre: responsableNombre || asignadoA,
          creado_por: creadoPor || 'Director Técnico',
          fecha_creacion: fechaCreacion,
          fecha_limite: fechaLimite,
          descripcion: descripcion || '',
          checklist: [],
          evidencias: [],
          historial: [{ fecha: `${fechaCreacion} 08:00`, usuario: creadoPor || 'Director Técnico', evento: 'Orden creada.' }],
        })
        .select()
        .single();

      if (!error) {
        return NextResponse.json({ success: true, orden: data, persisted: 'supabase' });
      }
    }

    return NextResponse.json({
      success: true,
      orden: {
        id: nuevaOrdenId,
        titulo,
        tipo,
        frente: frente || 'General / Toda la Concesión',
        prioridad: prioridad || 'media',
        estado: 'por_hacer',
        asignadoA,
        responsableNombre: responsableNombre || asignadoA,
        creadoPor: creadoPor || 'Director Técnico',
        fechaCreacion,
        fechaLimite,
        descripcion: descripcion || '',
        checklist: [],
        evidencias: [],
        historial: [{ fecha: `${fechaCreacion} 08:00`, usuario: creadoPor || 'Director Técnico', evento: 'Orden creada.' }],
      },
      persisted: 'client_local',
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Error al crear orden';
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
