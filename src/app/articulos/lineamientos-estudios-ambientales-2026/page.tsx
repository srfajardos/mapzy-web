import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  Calendar,
  Clock,
  CloudSun,
  Scale,
  Map as MapIcon,
  Layers,
  FileCheck2,
  ShieldAlert,
  ChevronRight,
} from 'lucide-react';
import PrintArticleButton from '@/components/PrintArticleButton';

export const metadata: Metadata = {
  title: 'Nuevos Lineamientos para Estudios Ambientales y Términos de Referencia 2026',
  description:
    'Análisis técnico de la Resolución 0940 de 2026 (MGEPEA) del Ministerio de Ambiente de Colombia: cambio climático, derechos humanos, rigor cartográfico SIG, TdR sectoriales y régimen de transición.',
  alternates: {
    canonical: 'https://www.mapzy.com.co/articulos/lineamientos-estudios-ambientales-2026',
  },
  openGraph: {
    title: 'Nuevos Lineamientos para Estudios Ambientales y Términos de Referencia 2026 | Mapzy',
    description:
      'Qué cambia con la Resolución 0940 de 2026 que deroga la Resolución 1402 de 2018 para EIA, DAA y PMA en Colombia.',
    type: 'article',
    locale: 'es_CO',
  },
};

export default function LineamientosEstudiosAmbientales2026Page() {
  const comparativa = [
    {
      dimension: 'Norma rectora',
      anterior: 'Resolución 1402 de 2018 (derogada).',
      nueva: 'Resolución 0940 del 28 de julio de 2026 (MGEPEA vigente).',
    },
    {
      dimension: 'Cambio climático y GEI',
      anterior: 'Abordaje general sin articulación obligatoria con metas NDC.',
      nueva: 'Cuantificación obligatoria de GEI, gestión climática y vínculo con metas NDC (Ley 2169 de 2021 y Sentencia C-280 de 2024).',
    },
    {
      dimension: 'Derechos humanos',
      anterior: 'Enfoque centrado en caracterización socioeconómica tradicional.',
      nueva: 'Debida diligencia transversal en DD.HH. alineada con estándares OCDE/ONU y sustento explícito en el PMA.',
    },
    {
      dimension: 'Área de influencia y SIG',
      anterior: 'Delimitación más estática por zonas directa e indirecta.',
      nueva: 'Unidades de análisis específicas por componente (cuencas, conectividad ecológica) y mayor rigor cartográfico.',
    },
    {
      dimension: 'Evaluación de impactos',
      anterior: 'Foco predominante en impactos directos del proyecto individual.',
      nueva: 'Trazabilidad reforzada para impactos acumulativos, sinérgicos y residuales a escala regional.',
    },
    {
      dimension: 'Participación pública',
      anterior: 'Socialización estándar del proceso de licenciamiento.',
      nueva: 'Mapeo de actores y acceso a la información fortalecidos bajo principios del Acuerdo de Escazú (Ley 2273 de 2022).',
    },
  ];

  const tdrSectoriales = [
    {
      norma: 'Resolución 868 de 2026',
      sector: 'Pequeña Minería (TdR-032)',
      detalle:
        'Adopta términos de referencia para el EIA de licencia ambiental global o definitiva en explotación a cielo abierto y subterránea, incorporando criterios proporcionales de cambio climático, cierre minero y articulación con Licencias Ambientales Temporales.',
    },
    {
      norma: 'Resolución 0419 de 2026',
      sector: 'Exploración Geotérmica',
      detalle:
        'Actualiza los lineamientos técnicos para el Estudio de Impacto Ambiental en proyectos de exploración de fuentes de energía geotérmica en el territorio nacional.',
    },
    {
      norma: 'Resolución 808 de 2026',
      sector: 'Energía Eólica Costa Afuera',
      detalle:
        'Establece los términos de referencia específicos para la elaboración de EIA en proyectos de generación eólica offshore, impulsando la transición energética.',
    },
  ];

  return (
    <div className="bg-white text-[#1e293b] min-h-screen py-10 selection:bg-yellow-200">
      <div className="max-w-4xl mx-auto px-6 mb-6">
        <Link
          href="/articulos"
          className="no-print inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-[#1a2a44] transition-colors"
        >
          <ArrowLeft size={16} /> Volver a Artículos
        </Link>
      </div>

      <main className="max-w-4xl mx-auto px-6 py-4">
        <article className="max-w-3xl mx-auto">
          {/* Header */}
          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-xs font-bold uppercase tracking-widest bg-[#1a2a44] text-yellow-400 px-3 py-1 rounded-full">
                Normatividad Ambiental · MADS 2026
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                <Calendar size={14} /> Noviembre 2026
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                <Clock size={14} /> 7 min de lectura
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight text-[#1a2a44]">
              Nuevos Lineamientos para Estudios Ambientales y Términos de Referencia 2026
            </h1>

            {/* Copete / Resumen con borde lateral amarillo distintivo de Mapzy */}
            <p className="text-lg md:text-xl text-slate-700 italic leading-relaxed pl-5 border-l-4 border-yellow-400 py-1 mb-8 bg-slate-50/70 pr-4 rounded-r-xl">
              Con la expedición de la Resolución 0940 de 2026, el Ministerio de Ambiente y Desarrollo Sostenible reemplazó la metodología vigente desde 2018 y redefinió el estándar técnico para formular Diagnósticos Ambientales de Alternativas y Estudios de Impacto Ambiental en Colombia. Comprender sus nuevos ejes en cambio climático, cartografía SIG, derechos humanos y plazos de transición es decisivo para blindar la viabilidad de cualquier proyecto ante la ANLA y las CAR.
            </p>

            <div className="flex items-center gap-4 py-4 border-y border-slate-200">
              <div className="w-10 h-10 rounded-full bg-[#1a2a44] text-yellow-400 flex items-center justify-center font-black text-xs">
                MZ
              </div>
              <div>
                <div className="text-sm font-bold text-[#1a2a44]">
                  Dirección Técnica de Geociencias y Licenciamiento — Mapzy
                </div>
                <div className="text-xs text-slate-500">
                  Resolución 0940 de 2026 (MGEPEA) · Decreto 1076 de 2015 · Colombia
                </div>
              </div>
            </div>
          </header>

          {/* Body */}
          <div className="space-y-6 text-[17px] leading-relaxed text-[#1e293b]">
            <p>
              En el marco del <strong>Decreto 1076 de 2015</strong>, todo proyecto sujeto a Licenciamiento Ambiental debe estructurar sus estudios tomando como base los Términos de Referencia (TdR) genéricos expedidos por el Ministerio de Ambiente y Desarrollo Sostenible, adaptándolos a las particularidades físicas, bióticas y sociales del territorio. Sin embargo, los TdR nunca operan aislados: su columna vertebral metodológica es la <strong>Metodología General para la Elaboración y Presentación de Estudios Ambientales (MGEPEA)</strong>.
            </p>

            <p>
              Durante ocho años, consultoras, titulares mineros y desarrolladores de infraestructura trabajaron bajo los lineamientos de la Resolución 1402 de 2018. La entrada en vigor de la <strong>Resolución 0940 del 28 de julio de 2026</strong> deroga expresamente ese esquema y eleva el estándar técnico exigido tanto por la <strong>ANLA</strong> como por las Corporaciones Autónomas Regionales (CAR) y los Grandes Centros Urbanos.
            </p>

            <h2 className="text-2xl md:text-3xl font-extrabold text-[#1a2a44] pt-6">
              Por qué cambió el marco de los estudios ambientales en Colombia
            </h2>

            <p>
              La actualización no es un ajuste cosmético de formatos, sino la materialización de cuatro mandatos jurídicos e internacionales acumulados en los últimos años. En primer lugar, responde a la <strong>Ley 2169 de 2021</strong> de Acción Climática y a la <strong>Sentencia C-280 de 2024</strong> de la Corte Constitucional, que ordenó incorporar de forma obligatoria y proporcional la variable climática en los instrumentos de licenciamiento.
            </p>

            <p>
              En paralelo, el Ministerio incorporó las directrices de transparencia y participación del <strong>Acuerdo de Escazú (Ley 2273 de 2022)</strong> y las recomendaciones de gobernanza ambiental de la OCDE. El resultado es un documento técnico que exige mayor trazabilidad científica desde el diseño de alternativas hasta el seguimiento del Plan de Manejo Ambiental (PMA).
            </p>

            {/* Cita destacada */}
            <blockquote className="my-8 p-6 bg-[#1a2a44] text-white rounded-2xl border-l-4 border-yellow-400 shadow-lg">
              <p className="text-base md:text-lg font-medium leading-relaxed text-slate-100">
                &ldquo;La Resolución 0940 del 28 de julio de 2026 deroga la Resolución 1402 de 2018 y otorga un régimen de transición máximo de dieciocho (18) meses únicamente para aquellos DAA, EIA y PMA cuya elaboración haya iniciado antes de su entrada en vigencia, siempre que el titular pueda acreditarlo ante la autoridad ambiental.&rdquo;
              </p>
              <footer className="mt-3 text-xs uppercase tracking-widest text-yellow-400 font-bold">
                Hito normativo · Ministerio de Ambiente y Desarrollo Sostenible (MADS, 2026)
              </footer>
            </blockquote>

            <h2 className="text-2xl md:text-3xl font-extrabold text-[#1a2a44] pt-4">
              Ejes técnicos que transforman la formulación de DAA y EIA
            </h2>

            <p>
              Para los equipos de ingeniería, geología y SIG, la nueva MGEPEA cambia la forma de levantar línea base, delimitar el territorio y sustentar medidas de manejo. Cuatro transformaciones concentran el mayor impacto operativo en campo y oficina:
            </p>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-8">
              <div className="p-6 rounded-2xl border border-slate-200 bg-[#f8fafc]">
                <div className="w-11 h-11 rounded-xl bg-[#1a2a44] text-yellow-400 flex items-center justify-center mb-4">
                  <CloudSun size={22} />
                </div>
                <h3 className="text-lg font-bold text-[#1a2a44] mb-2">
                  Gestión climática e inventario de GEI
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Los EIA deben cuantificar emisiones de Gases de Efecto Invernadero (GEI), integrar un análisis de vulnerabilidad y adaptación al cambio climático y articular las compensaciones con las Contribuciones Determinadas a Nivel Nacional (NDC).
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-slate-200 bg-[#f8fafc]">
                <div className="w-11 h-11 rounded-xl bg-[#1a2a44] text-yellow-400 flex items-center justify-center mb-4">
                  <Scale size={22} />
                </div>
                <h3 className="text-lg font-bold text-[#1a2a44] mb-2">
                  Debida diligencia en derechos humanos
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Introduce un enfoque transversal basado en estándares de la ONU y la OCDE: el estudio debe identificar riesgos sobre derechos humanos derivados de impactos ambientales y demostrar cómo el PMA los previene o mitiga.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-slate-200 bg-[#f8fafc]">
                <div className="w-11 h-11 rounded-xl bg-[#1a2a44] text-yellow-400 flex items-center justify-center mb-4">
                  <MapIcon size={22} />
                </div>
                <h3 className="text-lg font-bold text-[#1a2a44] mb-2">
                  Unidades de análisis y rigor SIG
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Supera la delimitación genérica del área de influencia y exige construir unidades de análisis por componente (cuencas POMCA, conectividad biótica, dinámicas sociales), además del concepto de superficie de ajuste técnico en el DAA.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-slate-200 bg-[#f8fafc]">
                <div className="w-11 h-11 rounded-xl bg-[#1a2a44] text-yellow-400 flex items-center justify-center mb-4">
                  <Layers size={22} />
                </div>
                <h3 className="text-lg font-bold text-[#1a2a44] mb-2">
                  Impactos acumulativos y sinérgicos
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Refuerza la obligación de evaluar cómo se superponen los efectos del proyecto con otras intervenciones presentes en la cuenca o región, exigiendo mayor precisión sobre impactos residuales y planes de seguimiento.
                </p>
              </div>
            </div>

            <h2 className="text-2xl md:text-3xl font-extrabold text-[#1a2a44] pt-4">
              Comparativa práctica: Resolución 1402 de 2018 frente a Resolución 0940 de 2026
            </h2>

            <p>
              Antes de iniciar un trámite o actualizar un estudio en curso, conviene contrastar qué exigía el estándar anterior y qué revisarán ahora los evaluadores técnicos de la autoridad ambiental:
            </p>

            {/* Comparative Table */}
            <div className="overflow-x-auto my-6 rounded-2xl border border-slate-200 shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#1a2a44] text-white">
                    <th className="p-4 font-bold">Dimensión técnica</th>
                    <th className="p-4 font-bold">Esquema anterior (2018)</th>
                    <th className="p-4 font-bold text-yellow-400">Nuevo lineamiento (2026)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {comparativa.map((row) => (
                    <tr key={row.dimension} className="even:bg-slate-50/70">
                      <td className="p-4 font-bold text-[#1a2a44] align-top">{row.dimension}</td>
                      <td className="p-4 text-slate-600 align-top">{row.anterior}</td>
                      <td className="p-4 text-slate-800 font-medium align-top">{row.nueva}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="text-2xl md:text-3xl font-extrabold text-[#1a2a44] pt-4">
              Articulación con los nuevos Términos de Referencia sectoriales
            </h2>

            <p>
              La renovación de la MGEPEA avanza en paralelo con la expedición de Términos de Referencia actualizados para sectores estratégicos. En estos documentos, el componente geoespacial —alineado con cartografía oficial del <strong>IGAC</strong>, proyección <strong>CTM12</strong> y determinantes de los <strong>POT, PBOT y EOT</strong>— pasa a ser el filtro principal de consistencia del estudio.
            </p>

            <div className="space-y-4 my-6">
              {tdrSectoriales.map((item) => (
                <div
                  key={item.norma}
                  className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col sm:flex-row sm:items-start gap-4"
                >
                  <div className="shrink-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-yellow-400/20 text-[#1a2a44] border border-yellow-400/40 px-3 py-1.5 rounded-xl">
                      <FileCheck2 size={14} /> {item.norma}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#1a2a44] mb-1">{item.sector}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.detalle}</p>
                  </div>
                </div>
              ))}
            </div>

            <p>
              Para el sector minero regulado ante la <strong>ANM</strong> y las autoridades ambientales regionales, la convergencia entre la Resolución 0940 y la Resolución 868 de 2026 obliga a alinear desde etapas tempranas el Plan de Trabajos y Obras (PTO), los modelos topográficos de alta resolución con dron y el Estudio de Impacto Ambiental, evitando reprocesos costosos por inconsistencias cartográficas o vacíos climáticos.
            </p>

            <h2 className="text-2xl md:text-3xl font-extrabold text-[#1a2a44] pt-4">
              Recomendaciones inmediatas durante el régimen de transición
            </h2>

            <p>
              Si tu empresa u organización tiene estudios en estructuración o proyecta radicar una solicitud de licencia ambiental en los próximos meses, una revisión temprana evita autos de requerimiento de información adicional o rechazos en etapa de verificación preliminar:
            </p>

            <div className="my-6 p-6 rounded-2xl bg-[#f8fafc] border border-slate-200 space-y-3 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <ShieldAlert size={18} className="text-yellow-600 shrink-0 mt-0.5" />
                <p>
                  <strong>Audita la fecha de inicio de estudios en curso:</strong> recopila actas, contratos, solicitudes de pronunciamiento o radicados previos a julio de 2026 si planeas acogerte al plazo de transición de 18 meses bajo la Resolución 1402 de 2018.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <ShieldAlert size={18} className="text-yellow-600 shrink-0 mt-0.5" />
                <p>
                  <strong>Estandariza la base cartográfica desde campo:</strong> integra vuelos fotogramétricos con dron, zonificación de cuencas (POMCA) y capas oficiales de ordenamiento territorial (POT/EOT) bajo un mismo modelo de datos SIG desde la fase de prefactibilidad.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <ShieldAlert size={18} className="text-yellow-600 shrink-0 mt-0.5" />
                <p>
                  <strong>Diseña el inventario GEI y la matriz de DD.HH. desde el inicio:</strong> tratar el cambio climático y la debida diligencia como anexos tardíos rompe la coherencia con las fichas del PMA y alarga los tiempos de evaluación ante la ANLA o la CAR.
                </p>
              </div>
            </div>

            {/* Cierre metodológico obligatorio de Mapzy (GUIA_CONTENIDO_Y_DESARROLLO.md) */}
            <div className="my-10 p-6 md:p-8 rounded-3xl bg-[#1a2a44] text-white border border-slate-800 shadow-lg">
              <p className="text-sm md:text-base leading-relaxed text-slate-100">
                <strong className="text-yellow-400">
                  Metodología e Inteligencia Territorial Mapzy:
                </strong>{' '}
                En Mapzy combinamos análisis de sensores remotos, cartografía geoespacial y normatividad técnica ambiental para garantizar viabilidad y continuidad en cada proyecto territorial en Colombia.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 no-print">
                <Link
                  href="/#contacto"
                  className="inline-flex items-center gap-2 bg-yellow-400 text-[#1a2a44] px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-yellow-300 transition-all"
                >
                  Solicitar diagnóstico de tu EIA / TdR <ChevronRight size={15} />
                </Link>
                <Link
                  href="/servicios"
                  className="inline-flex items-center gap-2 bg-white/10 text-white border border-white/20 px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-white/20 transition-all"
                >
                  Ver servicios ambientales y SIG
                </Link>
              </div>
            </div>
          </div>

          <hr className="my-10 border-slate-200" />

          {/* Footer & Print Button */}
          <footer className="text-center space-y-4">
            <p className="text-slate-500 text-xs leading-relaxed">
              Referencias normativas: Decreto 1076 de 2015, Ley 2169 de 2021, Ley 2273 de 2022, Sentencia C-280 de 2024, Resolución 0940 de 2026 y Resoluciones 0419, 808 y 868 de 2026 (Ministerio de Ambiente y Desarrollo Sostenible de Colombia).
            </p>
            <PrintArticleButton />
          </footer>
        </article>
      </main>
    </div>
  );
}
