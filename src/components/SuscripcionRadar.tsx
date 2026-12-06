'use client';

import React, { useState } from 'react';
import { Mail, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface SuscripcionRadarProps {
  compact?: boolean;
}

export default function SuscripcionRadar({ compact = false }: SuscripcionRadarProps) {
  const [email, setEmail] = useState('');
  const [nombre, setNombre] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    setFeedback('');

    try {
      const res = await fetch('/api/noticias/suscribir', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, nombre }),
      });

      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };

      if (res.ok && data.ok) {
        setStatus('success');
        setFeedback(
          data.message || '¡Listo! Recibirás el Radar Semanal cada lunes a las 7:00 AM.'
        );
        setEmail('');
        setNombre('');
      } else {
        setStatus('error');
        setFeedback(data.error || 'No pudimos completar tu suscripción.');
      }
    } catch {
      setStatus('error');
      setFeedback('Error de conexión. Intenta nuevamente en unos segundos.');
    }
  };

  return (
    <div
      className={`rounded-3xl bg-[#1a2a44] text-white border border-slate-800 shadow-xl ${
        compact ? 'p-6 md:p-8' : 'p-8 md:p-10'
      }`}
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-yellow-400 bg-yellow-400/10 border border-yellow-400/25 px-3 py-1 rounded-full mb-3">
            <Mail size={13} /> Boletín Semanal Gratuito
          </span>
          <h3 className="text-xl md:text-2xl font-extrabold text-white leading-snug">
            Recibe el Radar Minero, Ambiental &amp; Solar cada lunes
          </h3>
          <p className="text-slate-300 text-xs md:text-sm mt-2 leading-relaxed">
            Un solo correo a la semana con los cambios clave de ANM, ANLA, MinAmbiente, UPME y el pulso global de minerales críticos. Sin spam y cancelas en 1 clic.
          </p>
        </div>

        <div className="w-full lg:w-auto lg:min-w-[400px]">
          {status === 'success' ? (
            <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/35 flex items-start gap-3 text-emerald-200 text-sm">
              <CheckCircle2 size={20} className="shrink-0 mt-0.5 text-emerald-400" />
              <span>{feedback}</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-2.5">
                {!compact && (
                  <input
                    type="text"
                    name="nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Tu nombre (opcional)"
                    aria-label="Tu nombre"
                    className="sm:w-44 px-4 py-3 rounded-xl bg-slate-950/70 border border-white/15 text-white placeholder:text-slate-400 text-sm outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                )}
                <input
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@correo.com"
                  aria-label="Correo electrónico"
                  className="flex-1 px-4 py-3 rounded-xl bg-slate-950/70 border border-white/15 text-white placeholder:text-slate-400 text-sm outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="bg-yellow-400 hover:bg-yellow-300 text-[#1a2a44] font-bold px-5 py-3 rounded-xl text-sm transition-all shrink-0 inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Guardando...
                    </>
                  ) : (
                    'Suscribirme'
                  )}
                </button>
              </div>
              {status === 'error' && (
                <p className="text-xs text-rose-300 flex items-center gap-1.5">
                  <AlertCircle size={14} className="shrink-0" /> {feedback}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
