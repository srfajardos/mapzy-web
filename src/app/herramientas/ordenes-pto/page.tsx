'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  CheckCircle2, LayoutGrid, List, ShieldCheck, Stamp, Plus,
  RefreshCw, X, Activity, ArrowRight
} from 'lucide-react';
import './ordenes.css';

interface ChecklistItem {
  item: string;
  ok: boolean;
}

interface Evidencia {
  nombre: string;
  url: string;
  tipo: string;
}

interface HistorialItem {
  fecha: string;
  usuario: string;
  evento: string;
}

interface OrdenMinera {
  id: string;
  titulo: string;
  tipo: string;
  frente: string;
  prioridad: 'alta' | 'media' | 'baja';
  estado: 'por_hacer' | 'en_elaboracion' | 'en_revision' | 'listo_radicacion' | 'radicado_sticker';
  asignadoA: string;
  responsableNombre: string;
  creadoPor: string;
  fechaCreacion: string;
  fechaLimite: string;
  radicadoOficial: string | null;
  fechaRadicacion: string | null;
  descripcion: string;
  criteriosAceptacion: string[];
  checklist: ChecklistItem[];
  evidencias: Evidencia[];
  historial: HistorialItem[];
}

const ESTADOS_INFO = {
  por_hacer: { label: 'Por Hacer', color: 'badge-por_hacer' },
  en_elaboracion: { label: 'En Elaboración', color: 'badge-en_elaboracion' },
  en_revision: { label: 'En Revisión QA', color: 'badge-en_revision' },
  listo_radicacion: { label: 'Listo Radicación', color: 'badge-listo_radicacion' },
  radicado_sticker: { label: 'Radicado / Sticker', color: 'badge-radicado_sticker' },
};

export default function OrdenesPtoDashboardPage() {
  const [ordenes, setOrdenes] = useState<OrdenMinera[]>([]);
  const [cargando, setCargando] = useState(true);
  const [origenDatos, setOrigenDatos] = useState<string>('');
  const [vista, setVista] = useState<'tabla' | 'kanban'>('kanban');
  const [rolFiltro, setRolFiltro] = useState<string>('todos');
  const [estadoFiltro, setEstadoFiltro] = useState<string>('todos');
  const [ordenSeleccionada, setOrdenSeleccionada] = useState<OrdenMinera | null>(null);
  const [modalStickerAbierto, setModalStickerAbierto] = useState(false);
  const [modalNuevaAbierto, setModalNuevaAbierto] = useState(false);

  // Formulario Sticker
  const [formSticker, setFormSticker] = useState({
    numero: '',
    entidad: 'CORTOLIMA',
    fecha: new Date().toISOString().split('T')[0],
  });

  // Formulario Nueva Orden
  const [formNueva, setFormNueva] = useState({
    titulo: '',
    tipo: 'Operación Minera y Extracción',
    frente: 'General / Toda la Concesión',
    prioridad: 'alta' as 'alta' | 'media' | 'baja',
    asignadoA: 'Especialista Minera',
    responsableNombre: 'Ingeniera de Minas',
    fechaLimite: '',
    descripcion: '',
  });

  const cargarDatos = async () => {
    setCargando(true);
    try {
      const res = await fetch('/api/ordenes-pto');
      if (res.ok) {
        const json = await res.json();
        setOrdenes(json.ordenes || []);
        setOrigenDatos(json.source || 'api');
      }
    } catch (e) {
      console.error('Error cargando órdenes:', e);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const ordenesFiltradas = useMemo(() => {
    return ordenes.filter((o) => {
      const cumpleRol = rolFiltro === 'todos' || o.asignadoA === rolFiltro;
      const cumpleEstado = estadoFiltro === 'todos' || o.estado === estadoFiltro;
      return cumpleRol && cumpleEstado;
    });
  }, [ordenes, rolFiltro, estadoFiltro]);

  const kpis = useMemo(() => {
    const total = ordenes.length;
    const radicadas = ordenes.filter((o) => o.estado === 'radicado_sticker').length;
    const listos = ordenes.filter((o) => o.estado === 'listo_radicacion').length;
    const enRevision = ordenes.filter((o) => o.estado === 'en_revision').length;
    const porcentaje = total > 0 ? Math.round((radicadas / total) * 100) : 0;
    return { total, radicadas, listos, enRevision, porcentaje };
  }, [ordenes]);

  const avanzarEstado = async (orden: OrdenMinera) => {
    const flujo: Record<string, OrdenMinera['estado']> = {
      por_hacer: 'en_elaboracion',
      en_elaboracion: 'en_revision',
      en_revision: 'listo_radicacion',
      listo_radicacion: 'radicado_sticker',
    };

    const siguiente = flujo[orden.estado];
    if (!siguiente) return;

    if (siguiente === 'radicado_sticker') {
      setOrdenSeleccionada(orden);
      setModalStickerAbierto(true);
      return;
    }

    const payload = {
      id: orden.id,
      estado: siguiente,
      usuario: 'Director Técnico',
      rol: 'Director Técnico',
      evento: `Estado cambiado a ${siguiente}`,
    };

    setOrdenes((prev) =>
      prev.map((o) => (o.id === orden.id ? { ...o, estado: siguiente } : o))
    );
    if (ordenSeleccionada?.id === orden.id) {
      setOrdenSeleccionada((prev) => prev ? { ...prev, estado: siguiente } : null);
    }

    try {
      await fetch('/api/ordenes-pto', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch (e) {
      console.error('Error sincronizando cambio de estado:', e);
    }
  };

  const guardarSticker = async () => {
    if (!ordenSeleccionada || !formSticker.numero) return;

    const radicadoStr = `Rad. ${formSticker.entidad} No. ${formSticker.numero}`;
    const payload = {
      id: ordenSeleccionada.id,
      estado: 'radicado_sticker',
      radicadoOficial: radicadoStr,
      fechaRadicacion: formSticker.fecha,
      usuario: 'Titular Minero',
      rol: 'Titular Minero',
      evento: `Radicado formalmente bajo sticker ${radicadoStr}`,
    };

    setOrdenes((prev) =>
      prev.map((o) =>
        o.id === ordenSeleccionada.id
          ? {
              ...o,
              estado: 'radicado_sticker',
              radicadoOficial: radicadoStr,
              fechaRadicacion: formSticker.fecha,
            }
          : o
      )
    );

    setModalStickerAbierto(false);
    setOrdenSeleccionada(null);

    try {
      await fetch('/api/ordenes-pto', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch (e) {
      console.error('Error guardando sticker:', e);
    }
  };

  const toggleChecklist = async (index: number) => {
    if (!ordenSeleccionada) return;
    const nuevoChecklist = ordenSeleccionada.checklist.map((item, i) =>
      i === index ? { ...item, ok: !item.ok } : item
    );

    const ordenActualizada = { ...ordenSeleccionada, checklist: nuevoChecklist };
    setOrdenSeleccionada(ordenActualizada);
    setOrdenes((prev) =>
      prev.map((o) => (o.id === ordenSeleccionada.id ? ordenActualizada : o))
    );

    try {
      await fetch('/api/ordenes-pto', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: ordenSeleccionada.id,
          checklist: nuevoChecklist,
        }),
      });
    } catch (e) {
      console.error('Error sincronizando checklist:', e);
    }
  };

  const crearNuevaOrden = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/ordenes-pto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formNueva),
      });
      if (res.ok) {
        const json = await res.json();
        if (json.orden) {
          setOrdenes((prev) => [json.orden, ...prev]);
        }
        setModalNuevaAbierto(false);
      }
    } catch (err) {
      console.error('Error creando orden:', err);
    }
  };

  return (
    <div className="pto-console">
      {/* Telemetry Header Strip */}
      <header className="pto-telemetry-strip">
        <div className="pto-telem-item">
          <Activity size={14} className="text-cyan-400" />
          <span className="pto-telem-label">TÍTULO:</span>
          <span className="pto-telem-val">DJA-152 (Río Cócora)</span>
        </div>
        <div className="pto-telem-item">
          <span className="pto-telem-label">PRODUCCIÓN ROM:</span>
          <span className="pto-telem-val">30.000 m³/año (115.38 m³/d)</span>
        </div>
        <div className="pto-telem-item">
          <span className="pto-telem-label">MÉTODO:</span>
          <span className="pto-telem-val">6 Trampas MPM / Cosecha Seca</span>
        </div>
        <div className="pto-telem-item">
          <span className="pto-telem-label">ORIGEN:</span>
          <span className="pto-telem-val">CTM12 (EPSG:9377)</span>
        </div>
        <div className="pto-telem-item ml-auto">
          <span className="pto-telem-label">FUENTE DATOS:</span>
          <span className="pto-telem-val text-emerald-400 font-mono">
            {origenDatos === 'supabase' ? '⚡ SUPABASE PG' : '📁 LOCAL SEED'}
          </span>
          <button
            onClick={cargarDatos}
            title="Refrescar"
            className="p-1 hover:text-cyan-400 transition"
          >
            <RefreshCw size={12} className={cargando ? 'animate-spin' : ''} />
          </button>
        </div>
      </header>

      {/* Main Console Controls & Filters */}
      <div className="pto-controls-bar">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-cyan-400" />
            <h1 className="text-sm font-bold tracking-wider text-slate-100 uppercase">
              Consola C2 • Órdenes de Obra y Radicados
            </h1>
          </div>

          <div className="pto-filter-group">
            <span className="text-[11px] text-slate-500 font-semibold uppercase">Rol:</span>
            {['todos', 'Director Técnico', 'Especialista Minera', 'Especialista Ambiental', 'Titular Minero'].map((rol) => (
              <button
                key={rol}
                onClick={() => setRolFiltro(rol)}
                className={`pto-pill-btn ${rolFiltro === rol ? 'active' : ''}`}
              >
                {rol === 'todos' ? 'Todos' : rol}
              </button>
            ))}
          </div>

          <div className="pto-filter-group">
            <span className="text-[11px] text-slate-500 font-semibold uppercase">Estado:</span>
            {['todos', 'por_hacer', 'en_elaboracion', 'en_revision', 'listo_radicacion', 'radicado_sticker'].map((st) => (
              <button
                key={st}
                onClick={() => setEstadoFiltro(st)}
                className={`pto-pill-btn ${estadoFiltro === st ? 'active' : ''}`}
              >
                {st === 'todos' ? 'Todos' : ESTADOS_INFO[st as keyof typeof ESTADOS_INFO]?.label || st}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center border border-slate-700 rounded p-0.5 bg-slate-900">
            <button
              onClick={() => setVista('tabla')}
              className={`p-1.5 rounded ${vista === 'tabla' ? 'bg-cyan-900/60 text-cyan-300' : 'text-slate-400 hover:text-slate-200'}`}
              title="Vista Tabla Densa"
            >
              <List size={14} />
            </button>
            <button
              onClick={() => setVista('kanban')}
              className={`p-1.5 rounded ${vista === 'kanban' ? 'bg-cyan-900/60 text-cyan-300' : 'text-slate-400 hover:text-slate-200'}`}
              title="Vista Kanban"
            >
              <LayoutGrid size={14} />
            </button>
          </div>

          <button
            onClick={() => setModalNuevaAbierto(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs rounded transition"
          >
            <Plus size={14} />
            Nueva Orden
          </button>
        </div>
      </div>

      {/* KPI Progress Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 p-4 bg-[#0d121c] border-b border-[#1e283a]">
        <div className="p-2.5 bg-[#121926] border border-[#1e283a] rounded">
          <div className="text-[10px] text-slate-500 uppercase font-semibold">Total Órdenes</div>
          <div className="text-xl font-mono font-bold text-slate-200">{kpis.total}</div>
        </div>
        <div className="p-2.5 bg-[#121926] border border-[#1e283a] rounded">
          <div className="text-[10px] text-amber-500 uppercase font-semibold">En Revisión QA</div>
          <div className="text-xl font-mono font-bold text-amber-400">{kpis.enRevision}</div>
        </div>
        <div className="p-2.5 bg-[#121926] border border-[#1e283a] rounded">
          <div className="text-[10px] text-purple-400 uppercase font-semibold">Listos Radicación</div>
          <div className="text-xl font-mono font-bold text-purple-300">{kpis.listos}</div>
        </div>
        <div className="p-2.5 bg-[#121926] border border-[#1e283a] rounded">
          <div className="text-[10px] text-emerald-400 uppercase font-semibold">Radicados / Sticker</div>
          <div className="text-xl font-mono font-bold text-emerald-400">{kpis.radicadas}</div>
        </div>
        <div className="p-2.5 bg-[#121926] border border-[#1e283a] rounded flex flex-col justify-between">
          <div className="text-[10px] text-cyan-400 uppercase font-semibold">Avance Global</div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-mono font-bold text-cyan-300">{kpis.porcentaje}%</span>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-cyan-400 h-full rounded-full transition-all"
                style={{ width: `${kpis.porcentaje}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="p-4">
        {vista === 'tabla' ? (
          <div className="pto-table-wrapper rounded border border-[#1e283a]">
            <table className="pto-dense-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Título de la Orden / Tarea PTO</th>
                  <th>Especialidad</th>
                  <th>Responsable</th>
                  <th>Prioridad</th>
                  <th>Estado</th>
                  <th>Fecha Límite</th>
                  <th>Radicado / Evidencia</th>
                  <th className="text-right">Acción</th>
                </tr>
              </thead>
              <tbody>
                {ordenesFiltradas.map((o) => (
                  <tr
                    key={o.id}
                    onClick={() => setOrdenSeleccionada(o)}
                    className="cursor-pointer"
                  >
                    <td className="pto-mono font-bold text-cyan-400 text-xs">{o.id}</td>
                    <td className="font-medium max-w-md truncate" title={o.titulo}>
                      {o.titulo}
                    </td>
                    <td className="text-slate-400 text-xs">{o.tipo}</td>
                    <td className="text-slate-300 text-xs">
                      <div className="font-semibold">{o.responsableNombre}</div>
                      <div className="text-[10px] text-slate-500">{o.asignadoA}</div>
                    </td>
                    <td>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded uppercase font-bold ${
                        o.prioridad === 'alta' ? 'bg-rose-950 text-rose-300 border border-rose-800' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {o.prioridad}
                      </span>
                    </td>
                    <td>
                      <span className={`pto-badge ${ESTADOS_INFO[o.estado].color}`}>
                        {ESTADOS_INFO[o.estado].label}
                      </span>
                    </td>
                    <td className="pto-mono text-xs text-slate-400">{o.fechaLimite}</td>
                    <td className="text-xs">
                      {o.radicadoOficial ? (
                        <span className="flex items-center gap-1 text-emerald-400 font-mono text-[11px]">
                          <Stamp size={12} />
                          {o.radicadoOficial}
                        </span>
                      ) : (
                        <span className="text-slate-600">—</span>
                      )}
                    </td>
                    <td className="text-right">
                      {o.estado !== 'radicado_sticker' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            avanzarEstado(o);
                          }}
                          className="px-2 py-1 bg-slate-800 hover:bg-cyan-900/50 hover:text-cyan-300 text-slate-300 text-[11px] font-semibold rounded border border-slate-700 transition"
                        >
                          Avanzar →
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="pto-kanban-board">
            {(['por_hacer', 'en_elaboracion', 'en_revision', 'listo_radicacion', 'radicado_sticker'] as const).map(
              (colKey) => {
                const tarjetas = ordenesFiltradas.filter((o) => o.estado === colKey);
                return (
                  <div key={colKey} className="pto-kanban-col">
                    <div className="pto-kanban-header">
                      <span className="flex items-center gap-2">
                        <span className={`pto-badge ${ESTADOS_INFO[colKey].color}`}>
                          {ESTADOS_INFO[colKey].label}
                        </span>
                      </span>
                      <span className="pto-mono text-slate-500 font-bold">{tarjetas.length}</span>
                    </div>

                    <div className="pto-kanban-cards">
                      {tarjetas.map((o) => (
                        <div
                          key={o.id}
                          onClick={() => setOrdenSeleccionada(o)}
                          className="pto-kanban-card"
                        >
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="pto-mono font-bold text-cyan-400">{o.id}</span>
                            <span className={`text-[9px] px-1 py-0.5 rounded uppercase font-bold ${
                              o.prioridad === 'alta' ? 'bg-rose-950 text-rose-300 border border-rose-800' : 'bg-slate-800 text-slate-400'
                            }`}>
                              {o.prioridad}
                            </span>
                          </div>

                          <h3 className="text-xs font-semibold text-slate-100 line-clamp-2">
                            {o.titulo}
                          </h3>

                          <div className="text-[10px] text-slate-400 line-clamp-2">
                            {o.descripcion}
                          </div>

                          <div className="mt-1 pt-2 border-t border-[#1e283a] flex items-center justify-between text-[10px] text-slate-400">
                            <span className="truncate max-w-[140px] text-slate-300">
                              👤 {o.responsableNombre.split(' ')[0]} ({o.asignadoA})
                            </span>
                            <span className="pto-mono text-slate-500">{o.fechaLimite}</span>
                          </div>

                          {o.radicadoOficial && (
                            <div className="bg-emerald-950/40 border border-emerald-800/60 p-1.5 rounded flex items-center gap-1.5 text-[10px] text-emerald-300 font-mono">
                              <Stamp size={11} />
                              <span className="truncate">{o.radicadoOficial}</span>
                            </div>
                          )}

                          {o.estado !== 'radicado_sticker' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                avanzarEstado(o);
                              }}
                              className="mt-1 w-full py-1 bg-slate-900 hover:bg-cyan-950 text-cyan-400 border border-slate-700 hover:border-cyan-700 text-[11px] font-semibold rounded flex items-center justify-center gap-1 transition"
                            >
                              <span>Avanzar Estado</span>
                              <ArrowRight size={11} />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }
            )}
          </div>
        )}
      </main>

      {/* Modal Detalle de Orden & Checklist */}
      {ordenSeleccionada && !modalStickerAbierto && (
        <div className="pto-modal-backdrop" onClick={() => setOrdenSeleccionada(null)}>
          <div className="pto-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="pto-modal-header">
              <div className="flex items-center gap-2">
                <span className="pto-mono text-xs font-bold text-cyan-400">{ordenSeleccionada.id}</span>
                <span className={`pto-badge ${ESTADOS_INFO[ordenSeleccionada.estado].color}`}>
                  {ESTADOS_INFO[ordenSeleccionada.estado].label}
                </span>
              </div>
              <button
                onClick={() => setOrdenSeleccionada(null)}
                className="text-slate-400 hover:text-slate-100 p-1"
              >
                <X size={16} />
              </button>
            </div>

            <div className="pto-modal-body">
              <div>
                <h2 className="text-base font-bold text-slate-100">{ordenSeleccionada.titulo}</h2>
                <div className="flex items-center gap-3 mt-1 text-xs text-slate-400">
                  <span>📍 {ordenSeleccionada.frente}</span>
                  <span>•</span>
                  <span>🏷️ {ordenSeleccionada.tipo}</span>
                </div>
              </div>

              <div className="p-3 bg-[#0a0e17] rounded border border-[#1e283a] text-xs text-slate-300">
                <div className="text-[10px] text-slate-500 uppercase font-bold mb-1">Alcance Técnico:</div>
                <p>{ordenSeleccionada.descripcion}</p>
              </div>

              {/* Responsable & Plazos */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-2.5 bg-[#0a0e17] rounded border border-[#1e283a]">
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">Asignado a:</div>
                  <div className="font-bold text-slate-200 mt-0.5">{ordenSeleccionada.responsableNombre}</div>
                  <div className="text-[11px] text-slate-400">{ordenSeleccionada.asignadoA}</div>
                </div>
                <div className="p-2.5 bg-[#0a0e17] rounded border border-[#1e283a]">
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">Fecha Límite:</div>
                  <div className="font-mono font-bold text-cyan-300 mt-0.5">{ordenSeleccionada.fechaLimite}</div>
                  <div className="text-[11px] text-slate-500">Creación: {ordenSeleccionada.fechaCreacion}</div>
                </div>
              </div>

              {/* Checklist de Validación */}
              <div>
                <div className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-2 flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-cyan-400" />
                  Checklist de Calidad y Criterios ANM / CORTOLIMA
                </div>
                <div className="space-y-1.5">
                  {ordenSeleccionada.checklist.map((item, idx) => (
                    <label
                      key={idx}
                      className="flex items-start gap-2.5 p-2 bg-[#0a0e17] hover:bg-[#121927] border border-[#1e283a] rounded cursor-pointer transition text-xs"
                    >
                      <input
                        type="checkbox"
                        checked={item.ok}
                        onChange={() => toggleChecklist(idx)}
                        className="mt-0.5 rounded border-slate-700 text-cyan-600 focus:ring-0 bg-slate-900"
                      />
                      <span className={item.ok ? 'line-through text-slate-500' : 'text-slate-200'}>
                        {item.item}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Radicado Sticker si ya existe */}
              {ordenSeleccionada.radicadoOficial && (
                <div className="p-3 bg-emerald-950/30 border border-emerald-800/60 rounded">
                  <div className="text-[10px] text-emerald-400 uppercase font-bold flex items-center gap-1">
                    <Stamp size={12} />
                    Radicado Oficial de Entrada
                  </div>
                  <div className="font-mono font-bold text-emerald-300 text-sm mt-1">
                    {ordenSeleccionada.radicadoOficial}
                  </div>
                  <div className="text-xs text-emerald-500 mt-0.5">
                    Fecha Radicación: {ordenSeleccionada.fechaRadicacion || 'Registrada en expediente'}
                  </div>
                </div>
              )}
            </div>

            <div className="pto-modal-footer">
              <button
                onClick={() => setOrdenSeleccionada(null)}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded transition"
              >
                Cerrar
              </button>
              {ordenSeleccionada.estado !== 'radicado_sticker' && (
                <button
                  onClick={() => avanzarEstado(ordenSeleccionada)}
                  className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-bold rounded flex items-center gap-1.5 transition"
                >
                  <span>Avanzar Estado</span>
                  <ArrowRight size={13} />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal Registrar Sticker Radicado */}
      {modalStickerAbierto && ordenSeleccionada && (
        <div className="pto-modal-backdrop" onClick={() => setModalStickerAbierto(false)}>
          <div className="pto-modal-card max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="pto-modal-header">
              <div className="flex items-center gap-2">
                <Stamp size={16} className="text-emerald-400" />
                <h3 className="font-bold text-sm text-slate-100">Estampillar Sticker de Radicación</h3>
              </div>
              <button onClick={() => setModalStickerAbierto(false)} className="text-slate-400 hover:text-slate-100">
                <X size={16} />
              </button>
            </div>

            <div className="pto-modal-body">
              <div className="text-xs text-slate-300 mb-2">
                Orden: <strong className="text-cyan-400">{ordenSeleccionada.id}</strong> — {ordenSeleccionada.titulo}
              </div>

              <div>
                <label className="text-[11px] text-slate-400 font-semibold block mb-1">Entidad Receptora:</label>
                <select
                  className="pto-input"
                  value={formSticker.entidad}
                  onChange={(e) => setFormSticker({ ...formSticker, entidad: e.target.value })}
                >
                  <option value="CORTOLIMA">CORTOLIMA (Autoridad Ambiental)</option>
                  <option value="ANM">ANM (Agencia Nacional de Minería - ZETA / AnnA)</option>
                  <option value="ALCALDÍA_IBAGUÉ">Alcaldía de Ibagué / Corregimiento Coello-Cócora</option>
                  <option value="MINMINAS">Ministerio de Minas y Energía</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] text-slate-400 font-semibold block mb-1">Número de Radicado / Consecutivo Oficial:</label>
                <input
                  type="text"
                  placeholder="Ej: 2026-ER-048912 o 146060-0"
                  className="pto-input font-mono"
                  value={formSticker.numero}
                  onChange={(e) => setFormSticker({ ...formSticker, numero: e.target.value })}
                />
              </div>

              <div>
                <label className="text-[11px] text-slate-400 font-semibold block mb-1">Fecha de Radicación:</label>
                <input
                  type="date"
                  className="pto-input font-mono"
                  value={formSticker.fecha}
                  onChange={(e) => setFormSticker({ ...formSticker, fecha: e.target.value })}
                />
              </div>
            </div>

            <div className="pto-modal-footer">
              <button
                onClick={() => setModalStickerAbierto(false)}
                className="px-3 py-1.5 bg-slate-800 text-slate-300 text-xs rounded"
              >
                Cancelar
              </button>
              <button
                onClick={guardarSticker}
                disabled={!formSticker.numero}
                className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-slate-950 font-bold text-xs rounded transition flex items-center gap-1.5"
              >
                <Stamp size={13} />
                Confirmar Radicación Oficial
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Nueva Orden */}
      {modalNuevaAbierto && (
        <div className="pto-modal-backdrop" onClick={() => setModalNuevaAbierto(false)}>
          <div className="pto-modal-card" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={crearNuevaOrden}>
              <div className="pto-modal-header">
                <div className="flex items-center gap-2">
                  <Plus size={16} className="text-cyan-400" />
                  <h3 className="font-bold text-sm text-slate-100">Nueva Orden Minera DJA-152</h3>
                </div>
                <button type="button" onClick={() => setModalNuevaAbierto(false)} className="text-slate-400 hover:text-slate-100">
                  <X size={16} />
                </button>
              </div>

              <div className="pto-modal-body">
                <div>
                  <label className="text-[11px] text-slate-400 font-semibold block mb-1">Título de la Tarea / Entregable:</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Batimetría de control Frente 3 - Curva Cócora"
                    className="pto-input"
                    value={formNueva.titulo}
                    onChange={(e) => setFormNueva({ ...formNueva, titulo: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-slate-400 font-semibold block mb-1">Especialidad:</label>
                    <select
                      className="pto-input"
                      value={formNueva.tipo}
                      onChange={(e) => setFormNueva({ ...formNueva, tipo: e.target.value })}
                    >
                      <option value="Operación Minera y Extracción">Operación Minera y Extracción</option>
                      <option value="Hidrología y Dinámica Fluvial">Hidrología y Dinámica Fluvial</option>
                      <option value="Fiscalización y Regalías ANM">Fiscalización y Regalías ANM</option>
                      <option value="Compensación y Manejo Ambiental">Compensación y Manejo Ambiental</option>
                      <option value="Seguridad y Salud en el Trabajo (SST)">Seguridad y Salud en el Trabajo (SST)</option>
                      <option value="Topografía y Cartografía CTM12">Topografía y Cartografía CTM12</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-400 font-semibold block mb-1">Frente de Cosecha:</label>
                    <select
                      className="pto-input"
                      value={formNueva.frente}
                      onChange={(e) => setFormNueva({ ...formNueva, frente: e.target.value })}
                    >
                      <option value="General / Toda la Concesión">General / Toda la Concesión</option>
                      <option value="Frente 1 - La Balastrera (K0+000 - K0+500)">Frente 1 - La Balastrera</option>
                      <option value="Frente 2 - Trinchos Filtrantes (K0+500 - K1+000)">Frente 2 - Trinchos Filtrantes</option>
                      <option value="Frente 3 - Curva Cócora (K1+000 - K1+500)">Frente 3 - Curva Cócora</option>
                      <option value="Frente 4 - Dársena Central (K1+500 - K2+000)">Frente 4 - Dársena Central</option>
                      <option value="Frente 5 - Isla Media (K2+000 - K2+500)">Frente 5 - Isla Media</option>
                      <option value="Frente 6 - Vado Santa Ana (K2+500 - K3+100)">Frente 6 - Vado Santa Ana</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-[11px] text-slate-400 font-semibold block mb-1">Asignado a:</label>
                    <select
                      className="pto-input"
                      value={formNueva.asignadoA}
                      onChange={(e) => {
                        const rol = e.target.value;
                        const mapaNombres: Record<string, string> = {
                          'Director Técnico': 'Ing. Sergio Ricardo Fajardo Sánchez',
                          'Especialista Minera': 'Ingeniera de Minas',
                          'Especialista Ambiental': 'Biólogo',
                          'Titular Minero': 'Víctor Hernán Espinosa Quevedo',
                        };
                        setFormNueva({
                          ...formNueva,
                          asignadoA: rol,
                          responsableNombre: mapaNombres[rol] || rol,
                        });
                      }}
                    >
                      <option value="Director Técnico">Director Técnico</option>
                      <option value="Especialista Minera">Especialista Minera</option>
                      <option value="Especialista Ambiental">Especialista Ambiental</option>
                      <option value="Titular Minero">Titular Minero</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] text-slate-400 font-semibold block mb-1">Prioridad:</label>
                    <select
                      className="pto-input"
                      value={formNueva.prioridad}
                      onChange={(e) =>
                        setFormNueva({
                          ...formNueva,
                          prioridad: e.target.value as 'alta' | 'media' | 'baja',
                        })
                      }
                    >
                      <option value="alta">Alta</option>
                      <option value="media">Media</option>
                      <option value="baja">Baja</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] text-slate-400 font-semibold block mb-1">Fecha Límite:</label>
                    <input
                      type="date"
                      required
                      className="pto-input font-mono"
                      value={formNueva.fechaLimite}
                      onChange={(e) => setFormNueva({ ...formNueva, fechaLimite: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] text-slate-400 font-semibold block mb-1">Alcance y Criterios Técnicos:</label>
                  <textarea
                    rows={3}
                    placeholder="Detalle de las actividades y justificación técnica ante la autoridad minera..."
                    className="pto-input resize-none"
                    value={formNueva.descripcion}
                    onChange={(e) => setFormNueva({ ...formNueva, descripcion: e.target.value })}
                  />
                </div>
              </div>

              <div className="pto-modal-footer">
                <button
                  type="button"
                  onClick={() => setModalNuevaAbierto(false)}
                  className="px-3 py-1.5 bg-slate-800 text-slate-300 text-xs rounded"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs rounded transition"
                >
                  Crear Orden
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
