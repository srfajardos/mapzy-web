'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Printer, Scale, Layers, Users, AlertTriangle, Droplets, Wind, Mountain, FileWarning } from 'lucide-react';

export default function SGAMineroPlanificarPage() {
  return (
    <div className="bg-white text-[#37352f] min-h-screen py-10 selection:bg-blue-100">
      <div className="max-w-4xl mx-auto px-6 mb-6">
        <Link
          href="/articulos"
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-[#1a2a44] transition-colors"
        >
          <ArrowLeft size={16} /> Volver a Artículos
        </Link>
      </div>

      <main className="max-w-4xl mx-auto px-6 py-4">
        <article className="max-w-3xl mx-auto">
          {/* Header */}
          <header className="mb-12">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
              Guía Técnica · Serie SGA Minero (Parte 1 de 3)
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight font-serif text-[#37352f]">
              Planificar un Sistema de Gestión Ambiental Minero bajo ISO 14001
            </h1>

            {/* Copete / Resumen con borde amarillo distintivo Mapzy */}
            <div className="border-l-4 border-yellow-400 pl-5 py-1 mb-8">
              <p className="text-xl text-slate-600 font-light leading-relaxed italic font-serif">
                La edición 2026 de ISO 14001 reescribió las reglas de la planificación ambiental: ahora exige
                considerar el cambio climático y la biodiversidad al definir el contexto de la organización. Para
                un titular minero en Colombia, eso significa reconstruir la matriz de aspectos e impactos y la
                matriz legal sobre bases distintas a las que venía usando.
              </p>
            </div>

            <div className="flex items-center gap-4 py-4 border-y border-slate-200">
              <div className="w-10 h-10 rounded-full bg-[#1a2a44] text-yellow-400 flex items-center justify-center font-bold text-sm">
                SF
              </div>
              <div>
                <div className="text-sm font-semibold">Sergio Fajardo — Ingeniero Geólogo, Esp. Gestión Ambiental</div>
                <div className="text-xs text-slate-400">Mapzy S.A.S. · ISO 14001:2026 · Sector minero colombiano</div>
              </div>
            </div>
          </header>

          {/* Intro */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <p>
              El 15 de abril de 2026 se publicó una nueva edición de <strong>ISO 14001</strong>, la norma
              internacional de sistemas de gestión ambiental. Reemplaza a la edición de 2015 que rigió durante
              una década y que hoy sostiene la mayoría de los sistemas certificados en Colombia.
            </p>
            <p>
              Para una operación minera esto no es un trámite documental. La norma revisada pide que la
              planificación ambiental deje de ser un anexo del expediente de licenciamiento y pase a ser un
              instrumento de decisión sobre el frente de explotación, la cadena de proveedores y el cierre.
            </p>
            <p>
              Esta es la primera de tres entregas dedicadas a la fase <strong>Planificar</strong> del ciclo PHVA:
              contexto de la organización, partes interesadas, aspectos e impactos, y matriz legal. Las entregas
              siguientes abordarán <em>Hacer</em> y <em>Verificar–Actuar</em>.
            </p>
          </section>

          {/* H2 1 — Qué cambió */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              Qué cambió en la planificación con la edición 2026
            </h2>
            <p>
              Los fundamentos siguen intactos: enfoque por procesos, ciclo PHVA, pensamiento basado en riesgos y
              mejora continua. Lo que se movió es el nivel de exigencia sobre cómo se planifica y qué evidencia
              debe existir detrás de cada decisión.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8 font-sans text-base">
              <div className="border border-slate-200 rounded-2xl p-5 bg-[#f7f6f3]">
                <div className="flex items-center gap-2 mb-3 text-blue-600">
                  <Layers size={20} />
                  <h4 className="font-bold text-[#37352f] text-base">Contexto ampliado</h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Ahora deben considerarse de forma explícita la contaminación, la disponibilidad de recursos
                  naturales, el <strong>cambio climático</strong>, la <strong>biodiversidad</strong> y la salud de
                  los ecosistemas.
                </p>
              </div>

              <div className="border border-slate-200 rounded-2xl p-5 bg-[#f7f6f3]">
                <div className="flex items-center gap-2 mb-3 text-blue-600">
                  <AlertTriangle size={20} />
                  <h4 className="font-bold text-[#37352f] text-base">Gestión del cambio</h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Requisito nuevo. Los cambios que puedan afectar al sistema deben planificarse, no improvisarse:
                  maquinaria, insumos, proveedores, tecnología o procesos.
                </p>
              </div>

              <div className="border border-slate-200 rounded-2xl p-5 bg-[#f7f6f3]">
                <div className="flex items-center gap-2 mb-3 text-blue-600">
                  <Mountain size={20} />
                  <h4 className="font-bold text-[#37352f] text-base">Ciclo de vida reforzado</h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  El alcance se extiende a proveedores, transporte y destino final. No exige un análisis de ciclo
                  de vida completo: exige una <em>perspectiva</em> documentada.
                </p>
              </div>

              <div className="border border-slate-200 rounded-2xl p-5 bg-[#f7f6f3]">
                <div className="flex items-center gap-2 mb-3 text-blue-600">
                  <Users size={20} />
                  <h4 className="font-bold text-[#37352f] text-base">Cadena de valor</h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Los antes llamados procesos externalizados pasan a denominarse procesos proporcionados
                  externamente, con responsabilidad ampliada del titular.
                </p>
              </div>
            </div>

            <p>
              Las organizaciones ya certificadas conservan la validez de su certificado durante el período de
              transición, previsto en aproximadamente tres años. La fecha definitiva la fijará el organismo
              internacional de acreditación y, en Colombia, el Organismo Nacional de Acreditación (ONAC) la
              comunicará a los organismos certificadores. Esperar esa fecha para empezar el análisis de brechas
              es la decisión más costosa posible.
            </p>
          </section>

          {/* H2 2 — Contexto y partes interesadas */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              Contexto de la organización y partes interesadas
            </h2>
            <p>
              El punto de partida es determinar las cuestiones internas y externas que afectan los resultados
              del sistema. En minería la herramienta más práctica sigue siendo una matriz DOFA de enfoque
              estrictamente ambiental, no comercial.
            </p>

            <div className="my-8 overflow-x-auto font-sans">
              <table className="w-full text-sm border-collapse">
                <tbody>
                  <tr>
                    <td className="border border-slate-200 p-4 bg-[#f7f6f3] align-top w-1/2">
                      <div className="font-bold text-[#1a2a44] mb-2">Debilidades (internas)</div>
                      <ul className="text-slate-600 space-y-1.5 list-disc pl-4 text-xs leading-relaxed">
                        <li>Ausencia de método sistemático para valorar aspectos e impactos</li>
                        <li>Aguas de escorrentía y bombeo sin control de sedimentos</li>
                        <li>Manejo de estériles y botaderos sin criterio de estabilidad geotécnica</li>
                        <li>Personal operativo sin formación ambiental formal</li>
                      </ul>
                    </td>
                    <td className="border border-slate-200 p-4 bg-[#f7f6f3] align-top w-1/2">
                      <div className="font-bold text-[#1a2a44] mb-2">Fortalezas (internas)</div>
                      <ul className="text-slate-600 space-y-1.5 list-disc pl-4 text-xs leading-relaxed">
                        <li>Título minero e instrumento ambiental vigentes</li>
                        <li>Conocimiento geológico detallado del yacimiento</li>
                        <li>Compromiso de la alta dirección con el desempeño ambiental</li>
                        <li>Cartografía y levantamientos topográficos actualizados</li>
                      </ul>
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-4 align-top">
                      <div className="font-bold text-[#1a2a44] mb-2">Amenazas (externas)</div>
                      <ul className="text-slate-600 space-y-1.5 list-disc pl-4 text-xs leading-relaxed">
                        <li>Medidas sancionatorias de la autoridad ambiental competente</li>
                        <li>Restricciones de uso del suelo derivadas del ordenamiento territorial</li>
                        <li>Conflictividad social por afectación de fuentes hídricas</li>
                        <li>Variabilidad climática sobre la estabilidad de taludes</li>
                      </ul>
                    </td>
                    <td className="border border-slate-200 p-4 align-top">
                      <div className="font-bold text-[#1a2a44] mb-2">Oportunidades (externas)</div>
                      <ul className="text-slate-600 space-y-1.5 list-disc pl-4 text-xs leading-relaxed">
                        <li>Acceso a mercados que exigen certificación ambiental</li>
                        <li>Reúso de aguas de bombeo en procesos y control de vías</li>
                        <li>Restauración ecológica como activo del plan de cierre</li>
                        <li>Aprovechamiento de estériles como material de construcción</li>
                      </ul>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p>
              Enseguida se caracterizan las partes interesadas pertinentes y se separa lo que <em>necesitan</em>
              (requisitos exigibles) de lo que <em>esperan</em> (expectativas legítimas sin fuerza vinculante).
              Confundir ambas columnas es el error más frecuente en esta etapa.
            </p>

            <div className="my-8 overflow-x-auto font-sans">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-[#1a2a44] text-white">
                    <th className="p-3 text-left font-bold">Parte interesada</th>
                    <th className="p-3 text-left font-bold">Necesidades (requisitos)</th>
                    <th className="p-3 text-left font-bold">Expectativas</th>
                  </tr>
                </thead>
                <tbody className="text-xs text-slate-600">
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Autoridad ambiental (ANLA o CAR)</td>
                    <td className="border border-slate-200 p-3">Cumplimiento del instrumento ambiental, permisos y reportes de seguimiento</td>
                    <td className="border border-slate-200 p-3">Reporte oportuno y trazable, sin requerimientos reiterados</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Agencia Nacional de Minería</td>
                    <td className="border border-slate-200 p-3">Cumplimiento de las obligaciones del título minero</td>
                    <td className="border border-slate-200 p-3">Operación técnica alineada con el programa de trabajos</td>
                  </tr>
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Comunidad del área de influencia</td>
                    <td className="border border-slate-200 p-3">No afectación de fuentes hídricas, vías y calidad del aire</td>
                    <td className="border border-slate-200 p-3">Información clara y participación efectiva en el cierre</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Trabajadores</td>
                    <td className="border border-slate-200 p-3">Condiciones seguras y formación en manejo ambiental</td>
                    <td className="border border-slate-200 p-3">Continuidad laboral y reconversión productiva al cierre</td>
                  </tr>
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Municipio y ordenamiento territorial</td>
                    <td className="border border-slate-200 p-3">Compatibilidad con el uso del suelo definido en el POT o EOT</td>
                    <td className="border border-slate-200 p-3">Aporte al desarrollo local y uso posminero del área</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* H2 3 — Aspectos e impactos + Conesa */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              Aspectos, impactos y el criterio de significancia
            </h2>
            <p>
              El aspecto ambiental es la causa: el elemento de la actividad que interactúa con el medio. El
              impacto es el efecto: el cambio resultante, adverso o benéfico. La distinción parece trivial hasta
              que se audita una matriz donde ambas columnas dicen lo mismo.
            </p>

            <div className="my-8 overflow-x-auto font-sans">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-[#1a2a44] text-white">
                    <th className="p-3 text-left font-bold">Actividad</th>
                    <th className="p-3 text-left font-bold">Aspecto (causa)</th>
                    <th className="p-3 text-left font-bold">Impacto (efecto)</th>
                    <th className="p-3 text-left font-bold">Componente</th>
                  </tr>
                </thead>
                <tbody className="text-xs text-slate-600">
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Descapote y remoción</td>
                    <td className="border border-slate-200 p-3">Pérdida de cobertura vegetal y horizonte orgánico</td>
                    <td className="border border-slate-200 p-3">Erosión, pérdida de hábitat y de biodiversidad local</td>
                    <td className="border border-slate-200 p-3">Suelo / Biótico</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Perforación y voladura</td>
                    <td className="border border-slate-200 p-3">Emisión de material particulado, ruido y vibración</td>
                    <td className="border border-slate-200 p-3">Deterioro de la calidad del aire y molestia a la comunidad</td>
                    <td className="border border-slate-200 p-3">Aire</td>
                  </tr>
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Bombeo y manejo de aguas</td>
                    <td className="border border-slate-200 p-3">Vertimiento de aguas con sólidos suspendidos</td>
                    <td className="border border-slate-200 p-3">Alteración de la calidad del recurso hídrico</td>
                    <td className="border border-slate-200 p-3">Agua</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Disposición de estériles</td>
                    <td className="border border-slate-200 p-3">Conformación de botaderos y cambio morfológico</td>
                    <td className="border border-slate-200 p-3">Inestabilidad geotécnica y alteración del paisaje</td>
                    <td className="border border-slate-200 p-3">Suelo / Paisaje</td>
                  </tr>
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Mantenimiento de equipos</td>
                    <td className="border border-slate-200 p-3">Generación de aceites usados y envases contaminados</td>
                    <td className="border border-slate-200 p-3">Contaminación de suelo y riesgo químico</td>
                    <td className="border border-slate-200 p-3">Suelo / Salud</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-2xl font-bold font-sans text-[#37352f] pt-6 mb-4">
              Cómo se decide qué impacto es significativo
            </h3>
            <p>
              Aquí es donde fallan la mayoría de los sistemas. La norma exige determinar los aspectos
              significativos, pero no impone un método: la organización debe definirlo, documentarlo y
              justificarlo. En Colombia el método más extendido es la matriz de importancia de Conesa
              Fernández-Vítora, que traduce criterios cualitativos en un valor comparable.
            </p>

            <div className="my-8 py-6 px-4 bg-[#f7f6f3] border border-slate-200 rounded-2xl text-center font-mono text-lg md:text-xl text-[#1a2a44] font-bold shadow-inner">
              I = ± [ 3·IN + 2·EX + MO + PE + RV + SI + AC + EF + PR + MC ]
            </div>

            <p>
              La naturaleza fija el signo y diez atributos alimentan el cálculo: intensidad y extensión pesan más
              que los demás, seguidas de momento, persistencia, reversibilidad, sinergia, acumulación, efecto,
              periodicidad y recuperabilidad. El resultado se ubica entre 13 y 100.
            </p>

            <div className="my-8 grid grid-cols-2 md:grid-cols-4 gap-3 font-sans">
              <div className="border border-slate-200 rounded-xl p-4 bg-white text-center">
                <div className="text-2xl font-black text-slate-400">13–24</div>
                <div className="text-xs font-bold text-slate-500 mt-1">Irrelevante</div>
              </div>
              <div className="border border-slate-200 rounded-xl p-4 bg-yellow-50 text-center">
                <div className="text-2xl font-black text-yellow-600">25–49</div>
                <div className="text-xs font-bold text-slate-600 mt-1">Moderado</div>
              </div>
              <div className="border border-orange-200 rounded-xl p-4 bg-orange-50 text-center">
                <div className="text-2xl font-black text-orange-600">50–74</div>
                <div className="text-xs font-bold text-slate-600 mt-1">Severo</div>
              </div>
              <div className="border border-red-200 rounded-xl p-4 bg-red-50 text-center">
                <div className="text-2xl font-black text-red-600">75–100</div>
                <div className="text-xs font-bold text-slate-600 mt-1">Crítico</div>
              </div>
            </div>

            <p>
              El umbral de significancia es una decisión de la organización, no un dato de la norma. Fijarlo en
              moderado amplía el alcance del sistema y exige más recursos; fijarlo en severo lo concentra en lo
              material pero deja expuesta a la operación si el criterio no está bien sustentado. Lo que un
              auditor revisa no es el número elegido, sino la coherencia entre ese umbral, los objetivos
              ambientales y los controles operacionales que se derivan de él.
            </p>
          </section>

          {/* H2 4 — Matriz legal */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              La matriz legal minera: identificar no es cumplir
            </h2>
            <p>
              La norma separa dos obligaciones que suelen confundirse: determinar los requisitos legales
              aplicables, por un lado, y evaluar periódicamente su cumplimiento, por otro. Una empresa puede
              tener cincuenta normas listadas y aun así levantar una no conformidad, porque la lista no es la
              evidencia.
            </p>
            <p>
              El método correcto parte de los aspectos ambientales, no de la ley. Para cada aspecto se busca la
              norma que lo regula, se traduce en una obligación concreta, se define cómo se cumple, qué documento
              lo prueba y quién responde. Si una norma no aplica, se deja constancia escrita de por qué.
            </p>

            <div className="my-8 overflow-x-auto font-sans">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-[#1a2a44] text-white">
                    <th className="p-3 text-left font-bold">Norma</th>
                    <th className="p-3 text-left font-bold">Materia</th>
                    <th className="p-3 text-left font-bold">Obligación típica en minería</th>
                  </tr>
                </thead>
                <tbody className="text-xs text-slate-600">
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Ley 685 de 2001</td>
                    <td className="border border-slate-200 p-3">Código de Minas</td>
                    <td className="border border-slate-200 p-3">Obligaciones del título minero, incluido el plan de cierre y abandono</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Decreto 1076 de 2015</td>
                    <td className="border border-slate-200 p-3">Sector ambiente</td>
                    <td className="border border-slate-200 p-3">Licenciamiento, permisos y régimen de residuos peligrosos (Título 6)</td>
                  </tr>
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Resolución 631 de 2015</td>
                    <td className="border border-slate-200 p-3">Vertimientos</td>
                    <td className="border border-slate-200 p-3">Parámetros y límites máximos permisibles en vertimientos puntuales</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Ley 373 de 1997</td>
                    <td className="border border-slate-200 p-3">Recurso hídrico</td>
                    <td className="border border-slate-200 p-3">Programa para el uso eficiente y ahorro del agua</td>
                  </tr>
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Resolución 909 de 2008</td>
                    <td className="border border-slate-200 p-3">Emisiones atmosféricas</td>
                    <td className="border border-slate-200 p-3">Estándares para fuentes fijas (modificada por las Res. 1309 de 2010 y 2267 de 2018)</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Resolución 2184 de 2019</td>
                    <td className="border border-slate-200 p-3">Residuos</td>
                    <td className="border border-slate-200 p-3">Código de colores para separación en la fuente</td>
                  </tr>
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Decreto 0742 de 2026</td>
                    <td className="border border-slate-200 p-3">Cierre minero</td>
                    <td className="border border-slate-200 p-3">Cierre como fase obligatoria del ciclo de vida del proyecto</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="my-10 p-6 bg-[#f4eeee] rounded-2xl border border-rose-200 text-[#603b2c] flex items-start gap-4">
              <FileWarning size={26} className="shrink-0 mt-0.5" />
              <div className="font-sans text-sm leading-relaxed">
                <strong className="block font-bold text-base mb-1">Advertencia sobre normas derogadas</strong>
                Un error habitual es citar la Ley 1382 de 2010 como reforma vigente del Código de Minas. Fue
                declarada inexequible por la Corte Constitucional mediante la Sentencia C-366 de 2011 por
                ausencia de consulta previa, y los artículos que modificaba perdieron vigencia. Una matriz legal
                que la incluya como norma aplicable revela que fue copiada, no construida.
              </div>
            </div>

            <h3 className="text-2xl font-bold font-sans text-[#37352f] pt-6 mb-4">
              Quién es la autoridad competente
            </h3>
            <p>
              Antes de armar la matriz hay que resolver una pregunta previa: ante quién responde el proyecto. La
              competencia se define por volumen de producción, y determina si el interlocutor es la Autoridad
              Nacional de Licencias Ambientales o la corporación autónoma regional.
            </p>

            <blockquote className="my-8 border-l-4 border-yellow-400 bg-[#fefce8] pl-6 pr-5 py-5 font-sans">
              <p className="text-base text-slate-700 leading-relaxed">
                Un proyecto de explotación de carbón requiere licencia ambiental de competencia de la ANLA cuando
                la explotación proyectada es mayor o igual a <strong>800.000 toneladas por año</strong>. Para
                minerales metálicos y piedras preciosas el umbral es de <strong>2.000.000 de toneladas
                anuales</strong> de remoción total de material útil y estéril, conforme al Decreto 1076 de 2015.
              </p>
            </blockquote>

            <p>
              Por debajo de esos umbrales la competencia recae en la corporación autónoma regional. La diferencia
              no es menor: cambia el interlocutor, los tiempos de trámite y los términos de referencia
              aplicables al estudio de impacto ambiental.
            </p>
          </section>

          {/* H2 5 — Errores frecuentes */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              Cinco errores que cuestan una no conformidad
            </h2>

            <div className="space-y-4 font-sans my-8">
              {[
                { icon: <Layers size={18} />, t: 'Copiar una matriz de otra operación', d: 'Cada yacimiento tiene método de explotación, hidrogeología y entorno distintos. Una matriz heredada describe una realidad que no existe en el sitio.' },
                { icon: <Scale size={18} />, t: 'Listar normas sin evaluar cumplimiento', d: 'Sin columna de evidencia y sin estado asignado, la matriz legal es un inventario, no un control.' },
                { icon: <Droplets size={18} />, t: 'Definir el umbral de significancia sin sustento', d: 'El número elegido debe poder explicarse. Un umbral fijado para reducir el alcance del sistema se detecta en la primera auditoría.' },
                { icon: <Wind size={18} />, t: 'Olvidar los otros requisitos', d: 'Compromisos con comunidades, exigencias de clientes y condiciones de los permisos obligan igual que la ley.' },
                { icon: <Mountain size={18} />, t: 'No actualizar tras un cambio operativo', d: 'El avance del frente, un nuevo botadero o un cambio de proveedor modifican los aspectos. El requisito de gestión del cambio vuelve esto exigible.' },
              ].map((e, i) => (
                <div key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-[#f7f6f3] border border-slate-200">
                  <div className="w-8 h-8 rounded-lg bg-[#1a2a44] text-yellow-400 flex items-center justify-center shrink-0">
                    {e.icon}
                  </div>
                  <div>
                    <div className="font-bold text-[#37352f] text-base mb-1">{e.t}</div>
                    <p className="text-sm text-slate-600 leading-relaxed">{e.d}</p>
                  </div>
                </div>
              ))}
            </div>

            <p>
              La planificación bien hecha no produce un archivo: produce criterios de decisión. Cuando la matriz
              de aspectos determina dónde se invierte y la matriz legal anticipa el requerimiento antes de que
              llegue, el sistema dejó de ser documental.
            </p>
          </section>

          {/* Cierre metodológico obligatorio */}
          <section className="mb-10">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              Metodología e Inteligencia Territorial Mapzy
            </h2>
            <p className="text-lg leading-relaxed font-serif">
              Metodología e Inteligencia Territorial Mapzy: En Mapzy combinamos análisis de sensores remotos,
              cartografía geoespacial y normatividad técnica ambiental para garantizar viabilidad y continuidad
              en cada proyecto territorial en Colombia.
            </p>
          </section>

          {/* Nav siguiente entrega */}
          <div className="my-10 p-6 rounded-2xl bg-[#1a2a44] text-white font-sans">
            <div className="text-xs font-bold uppercase tracking-widest text-yellow-400 mb-2">
              Continúa la serie
            </div>
            <div className="text-lg font-bold mb-2">Parte 2 — Hacer: control operacional, programas e indicadores</div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Cómo se traducen los aspectos significativos en objetivos medibles, programas de gestión y
              controles verificables en campo.
            </p>
          </div>

          <hr className="my-10 border-slate-200" />

          {/* Footer */}
          <footer className="text-center font-sans space-y-4">
            <p className="text-slate-400 text-xs leading-relaxed">
              Documento elaborado con base en la edición 2026 de la norma ISO 14001 y en la normatividad ambiental
              y minera vigente en la República de Colombia.<br />
              Las referencias a la norma se describen por su contenido; su aplicación concreta debe validarse
              caso a caso contra el texto oficial vigente.
            </p>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-all shadow-md active:scale-95"
            >
              <Printer size={16} /> Exportar a PDF / Imprimir Documento
            </button>
          </footer>
        </article>
      </main>
    </div>
  );
}
