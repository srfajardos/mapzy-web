'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Printer, Gauge, Scale, ClipboardCheck, Users, Search, TrendingUp, Award, CalendarClock, Mountain } from 'lucide-react';

export default function SGAMineroVerificarActuarPage() {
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
              Guía Técnica · Serie SGA Minero (Parte 3 de 3)
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight font-serif text-[#37352f]">
              Verificar y Actuar: auditoría, mejora y certificación del SGA minero
            </h1>

            {/* Copete / Resumen con borde amarillo distintivo Mapzy */}
            <div className="border-l-4 border-yellow-400 pl-5 py-1 mb-8">
              <p className="text-xl text-slate-600 font-light leading-relaxed italic font-serif">
                Un sistema de gestión ambiental solo demuestra que funciona cuando alguien lo audita y encuentra
                hallazgos que se corrigen de raíz. Esta entrega cierra la serie con lo que separa un sistema
                certificable de uno documental: medición útil, evaluación del cumplimiento legal, auditoría
                interna y decisiones que cambian la operación.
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

          {/* Enlaces a Partes 1 y 2 */}
          <div className="mb-10 p-5 rounded-2xl bg-[#f7f6f3] border border-slate-200 font-sans">
            <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">
              Entregas anteriores de la serie
            </div>
            <div className="space-y-3">
              <Link
                href="/articulos/sga-minero-planificar"
                className="flex items-start gap-2 text-sm font-bold text-[#1a2a44] hover:text-yellow-600 transition-colors"
              >
                <ArrowRight size={16} className="shrink-0 mt-0.5" />
                <span>Parte 1 — Planificar: contexto, aspectos e impactos y matriz legal minera</span>
              </Link>
              <Link
                href="/articulos/sga-minero-hacer"
                className="flex items-start gap-2 text-sm font-bold text-[#1a2a44] hover:text-yellow-600 transition-colors"
              >
                <ArrowRight size={16} className="shrink-0 mt-0.5" />
                <span>Parte 2 — Hacer: liderazgo, control operacional, gestión del cambio y contratistas</span>
              </Link>
            </div>
          </div>

          {/* Intro */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <p>
              Las dos primeras fases del ciclo dejan una operación con criterios definidos y controles
              funcionando. Falta lo que la norma considera el mecanismo de aprendizaje: medir, comparar contra lo
              planificado y corregir lo que no está sirviendo.
            </p>
            <p>
              La edición 2026 endureció precisamente esta parte. Pide programas de auditoría documentados con
              objetivos definidos, una revisión por la dirección más estructurada y un desplazamiento del
              énfasis desde el cumplimiento del proceso hacia el resultado ambiental demostrable.
            </p>
          </section>

          {/* H2 1 — Seguimiento y medición */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              Seguimiento y medición: qué vale la pena medir
            </h2>
            <p>
              La organización debe determinar qué necesita seguimiento, con qué métodos y con qué frecuencia. La
              trampa habitual es medir lo fácil en lugar de lo significativo: se llenan tableros con datos que
              nadie usa para decidir.
            </p>
            <p>
              Un indicador útil se reconoce porque alguien cambia algo cuando se desvía. Si el número sube o baja
              y nadie hace nada distinto, ese indicador es relleno y conviene eliminarlo.
            </p>

            <div className="my-8 overflow-x-auto font-sans">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-[#1a2a44] text-white">
                    <th className="p-3 text-left font-bold">Indicador útil</th>
                    <th className="p-3 text-left font-bold">Indicador de relleno</th>
                  </tr>
                </thead>
                <tbody className="text-xs text-slate-600">
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3">Caracterizaciones del efluente dentro de los parámetros exigidos, sobre el total realizado</td>
                    <td className="border border-slate-200 p-3">Número de muestras tomadas en el mes</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3">Hectáreas restauradas frente a hectáreas intervenidas acumuladas</td>
                    <td className="border border-slate-200 p-3">Número de árboles sembrados</td>
                  </tr>
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3">Residuos peligrosos entregados con certificado, sobre residuos generados</td>
                    <td className="border border-slate-200 p-3">Kilogramos totales de residuos producidos</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3">Personal evaluado y aprobado en el control ambiental de su tarea</td>
                    <td className="border border-slate-200 p-3">Horas de capacitación dictadas</td>
                  </tr>
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3">Cambios operativos que pasaron por evaluación ambiental previa</td>
                    <td className="border border-slate-200 p-3">Número de reuniones del comité ambiental</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="my-8 p-6 bg-[#f7f6f3] border border-slate-200 rounded-2xl font-sans">
              <div className="flex items-center gap-2 mb-3 text-[#1a2a44]">
                <Gauge size={20} />
                <h4 className="font-bold text-base">Calibración: el detalle que invalida los datos</h4>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Los equipos de seguimiento deben estar calibrados o verificados, y esa condición debe poder
                demostrarse. Un resultado de monitoreo obtenido con un equipo sin certificado vigente no sirve
                como evidencia, por correcta que sea la medición. Aplica a equipos propios y también a los
                laboratorios contratados, que deben contar con la acreditación correspondiente ante el IDEAM.
              </p>
            </div>
          </section>

          {/* H2 2 — Evaluación cumplimiento legal */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              Evaluación del cumplimiento legal
            </h2>
            <p>
              Este es uno de los requisitos que más no conformidades genera, y la causa casi siempre es la misma:
              la organización confunde tener identificada la norma con haber verificado que la cumple. Son dos
              obligaciones distintas, como vimos al construir la matriz legal en la primera entrega.
            </p>
            <p>
              Evaluar el cumplimiento significa recorrer la matriz requisito por requisito y asignar un estado
              respaldado por evidencia objetiva: el permiso vigente, el informe de laboratorio, el certificado de
              disposición, el soporte del reporte presentado.
            </p>

            <div className="my-8 overflow-x-auto font-sans">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-[#1a2a44] text-white">
                    <th className="p-3 text-left font-bold">Estado</th>
                    <th className="p-3 text-left font-bold">Qué significa</th>
                    <th className="p-3 text-left font-bold">Qué dispara</th>
                  </tr>
                </thead>
                <tbody className="text-xs text-slate-600">
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Cumple</td>
                    <td className="border border-slate-200 p-3">La obligación se cumple y existe evidencia disponible</td>
                    <td className="border border-slate-200 p-3">Conservar y mantener actualizada la evidencia</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Cumplimiento parcial</td>
                    <td className="border border-slate-200 p-3">Se cumple en parte, o la evidencia está incompleta</td>
                    <td className="border border-slate-200 p-3">Plan de acción con responsable y plazo</td>
                  </tr>
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">No cumple</td>
                    <td className="border border-slate-200 p-3">La obligación no se cumple</td>
                    <td className="border border-slate-200 p-3">No conformidad y acción correctiva inmediata</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">No aplica</td>
                    <td className="border border-slate-200 p-3">El requisito no se relaciona con ningún aspecto de la operación</td>
                    <td className="border border-slate-200 p-3">Justificación escrita de la no aplicabilidad</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p>
              La frecuencia debe definirse en el procedimiento y ser suficiente para detectar un incumplimiento
              antes de que lo detecte la autoridad. En operaciones mineras conviene además evaluar cada vez que
              cambie el instrumento ambiental, se otorgue un permiso nuevo o se modifique la normatividad
              aplicable.
            </p>
          </section>

          {/* H2 3 — Auditoría interna */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              Auditoría interna: programa, independencia y lista de chequeo
            </h2>
            <p>
              La edición 2026 elevó el estándar de este requisito. Ya no basta con ejecutar auditorías: exige un
              programa documentado y objetivos definidos para cada ejercicio. Auditar por costumbre, sin objetivo
              declarado, dejó de ser suficiente.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-8 font-sans text-base">
              <div className="border border-slate-200 rounded-2xl p-5 bg-[#f7f6f3]">
                <div className="flex items-center gap-2 mb-3 text-blue-600">
                  <CalendarClock size={20} />
                  <h4 className="font-bold text-[#37352f] text-base">Programa</h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Documentado, con alcance, frecuencia y criterios. Debe priorizar los procesos de mayor impacto
                  ambiental y los hallazgos previos.
                </p>
              </div>
              <div className="border border-slate-200 rounded-2xl p-5 bg-[#f7f6f3]">
                <div className="flex items-center gap-2 mb-3 text-blue-600">
                  <Users size={20} />
                  <h4 className="font-bold text-[#37352f] text-base">Competencia</h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  El auditor debe conocer la norma y la operación minera. Un auditor que no distingue un estéril
                  de un mineral no detecta lo relevante.
                </p>
              </div>
              <div className="border border-slate-200 rounded-2xl p-5 bg-[#f7f6f3]">
                <div className="flex items-center gap-2 mb-3 text-blue-600">
                  <Scale size={20} />
                  <h4 className="font-bold text-[#37352f] text-base">Independencia</h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Nadie audita su propio trabajo. En operaciones pequeñas se resuelve con auditores cruzados
                  entre áreas o con apoyo externo.
                </p>
              </div>
            </div>

            <h3 className="text-2xl font-bold font-sans text-[#37352f] pt-6 mb-4">
              Recorrido de verificación en una operación minera
            </h3>
            <p>
              La lista de chequeo debe recorrer todo el sistema, no solo la parte operativa. Este es un extracto
              del tipo de verificación que se aplica en campo, con ejemplos de hallazgos reales.
            </p>

            <div className="my-8 overflow-x-auto font-sans">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-[#1a2a44] text-white">
                    <th className="p-3 text-left font-bold">Requisito verificado</th>
                    <th className="p-3 text-left font-bold">Resultado</th>
                    <th className="p-3 text-left font-bold">Observación de auditoría</th>
                  </tr>
                </thead>
                <tbody className="text-xs text-slate-600">
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Contexto y partes interesadas</td>
                    <td className="border border-slate-200 p-3 text-green-700 font-bold">Conforme</td>
                    <td className="border border-slate-200 p-3">DOFA ambiental documentada e identificación de comunidad del área de influencia</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Política ambiental y roles</td>
                    <td className="border border-slate-200 p-3 text-green-700 font-bold">Conforme</td>
                    <td className="border border-slate-200 p-3">Política aprobada y divulgada; coordinador ambiental designado por escrito</td>
                  </tr>
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Aspectos e impactos</td>
                    <td className="border border-slate-200 p-3 text-green-700 font-bold">Conforme</td>
                    <td className="border border-slate-200 p-3">Matriz elaborada con criterio de significancia documentado y justificado</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Requisitos legales</td>
                    <td className="border border-slate-200 p-3 text-green-700 font-bold">Conforme</td>
                    <td className="border border-slate-200 p-3">Matriz legal actualizada con evidencia por requisito</td>
                  </tr>
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Competencia del personal</td>
                    <td className="border border-slate-200 p-3 text-red-600 font-bold">No conformidad</td>
                    <td className="border border-slate-200 p-3">Falta formación evaluada al personal de mantenimiento sobre manejo de residuos peligrosos y sustancias químicas</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Control operacional</td>
                    <td className="border border-slate-200 p-3 text-green-700 font-bold">Conforme</td>
                    <td className="border border-slate-200 p-3">Criterios de manejo de estériles y aguas de contacto implementados con registro</td>
                  </tr>
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Respuesta ante emergencias</td>
                    <td className="border border-slate-200 p-3 text-red-600 font-bold">No conformidad</td>
                    <td className="border border-slate-200 p-3">No se ha ejecutado el simulacro de derrame de combustible en la zona de almacenamiento</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Seguimiento y medición</td>
                    <td className="border border-slate-200 p-3 text-green-700 font-bold">Conforme</td>
                    <td className="border border-slate-200 p-3">Monitoreos ejecutados con laboratorio acreditado y equipos con calibración vigente</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* H2 4 — Revisión por la dirección */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              Revisión por la dirección: decisión, no acta de trámite
            </h2>
            <p>
              La alta dirección debe revisar el sistema a intervalos planificados. La edición 2026 estructuró
              mejor qué entra y qué debe salir de esa revisión, con énfasis en la evaluación del desempeño
              ambiental real.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8 font-sans">
              <div className="border border-slate-200 rounded-2xl p-5 bg-[#f7f6f3]">
                <h4 className="font-bold text-[#37352f] text-base mb-3">Entradas</h4>
                <ul className="text-sm text-slate-600 space-y-2 list-disc pl-4 leading-relaxed">
                  <li>Resultados de auditorías internas y hallazgos abiertos</li>
                  <li>Estado de la evaluación del cumplimiento legal</li>
                  <li>Desempeño de los indicadores frente a las metas</li>
                  <li>Comunicaciones de comunidades y autoridades</li>
                  <li>Cambios en el contexto, incluidos los ambientales</li>
                </ul>
              </div>
              <div className="border border-slate-200 rounded-2xl p-5 bg-[#f7f6f3]">
                <h4 className="font-bold text-[#37352f] text-base mb-3">Salidas</h4>
                <ul className="text-sm text-slate-600 space-y-2 list-disc pl-4 leading-relaxed">
                  <li>Decisiones sobre oportunidades de mejora</li>
                  <li>Cambios necesarios en el sistema</li>
                  <li>Asignación concreta de recursos</li>
                  <li>Ajuste de objetivos y metas cuando no son alcanzables</li>
                  <li>Implicaciones para la dirección estratégica</li>
                </ul>
              </div>
            </div>

            <p>
              La prueba de que la revisión fue real es simple: si del acta no salió ninguna decisión con
              responsable, recurso y fecha, la reunión no fue una revisión por la dirección. Fue una
              presentación.
            </p>
          </section>

          {/* H2 5 — No conformidades y causa raíz */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              No conformidades, causa raíz y acción correctiva
            </h2>
            <p>
              Aquí vive la confusión más extendida de todo el sistema. Corrección y acción correctiva no son lo
              mismo: la corrección elimina el problema visible; la acción correctiva elimina la causa que lo
              produjo, para que no vuelva.
            </p>

            <div className="my-8 overflow-x-auto font-sans">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-[#1a2a44] text-white">
                    <th className="p-3 text-left font-bold">Hallazgo</th>
                    <th className="p-3 text-left font-bold">Corrección</th>
                    <th className="p-3 text-left font-bold">Acción correctiva</th>
                  </tr>
                </thead>
                <tbody className="text-xs text-slate-600">
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Derrame de aceite en el patio de maquinaria</td>
                    <td className="border border-slate-200 p-3">Contener, recoger el suelo contaminado y disponerlo con gestor autorizado</td>
                    <td className="border border-slate-200 p-3">Instalar contención secundaria y modificar el protocolo de trasiego que permitió el derrame</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Personal sin formación evaluada en manejo de residuos peligrosos</td>
                    <td className="border border-slate-200 p-3">Dictar y evaluar la formación pendiente</td>
                    <td className="border border-slate-200 p-3">Incorporar el requisito de competencia al proceso de inducción y a la contratación de personal nuevo</td>
                  </tr>
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Simulacro de emergencia no ejecutado</td>
                    <td className="border border-slate-200 p-3">Programar y realizar el simulacro</td>
                    <td className="border border-slate-200 p-3">Integrar los simulacros al cronograma anual con responsable asignado y seguimiento en comité</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-2xl font-bold font-sans text-[#37352f] pt-6 mb-4">
              Cómo llegar a la causa raíz
            </h3>
            <p>
              Dos herramientas bastan para la mayoría de los casos. Los cinco porqués funcionan cuando la cadena
              causal es lineal: se pregunta por qué ocurrió, y sobre cada respuesta se vuelve a preguntar hasta
              llegar a una causa sobre la que sí se puede actuar.
            </p>

            <div className="my-8 p-6 bg-[#f7f6f3] border border-slate-200 rounded-2xl font-sans">
              <div className="flex items-center gap-2 mb-4 text-[#1a2a44]">
                <Search size={20} />
                <h4 className="font-bold text-base">Ejemplo: sedimentador desbordado</h4>
              </div>
              <ol className="text-sm text-slate-600 space-y-2 list-decimal pl-5 leading-relaxed">
                <li>¿Por qué se desbordó? Porque acumulaba sedimento por encima de su capacidad.</li>
                <li>¿Por qué acumulaba tanto sedimento? Porque no se retiró en el momento previsto.</li>
                <li>¿Por qué no se retiró? Porque no había una frecuencia definida de limpieza.</li>
                <li>¿Por qué no había frecuencia definida? Porque el control operacional no la especificaba.</li>
                <li>¿Por qué no la especificaba? Porque se redactó antes de ampliar el frente y nunca se revisó.</li>
              </ol>
              <p className="text-sm text-slate-600 leading-relaxed mt-4">
                La causa raíz no es el desborde ni la falta de limpieza: es la ausencia de gestión del cambio
                cuando la operación creció. Corregir solo el desborde garantiza que se repita.
              </p>
            </div>

            <p>
              El diagrama de Ishikawa sirve cuando concurren varias causas. Agrupa los factores en categorías
              —método, maquinaria, mano de obra, materiales, medio ambiente y medición— y ayuda a ver que un
              hallazgo rara vez tiene un único origen.
            </p>
            <p>
              Toda acción correctiva debe cerrarse con una verificación de eficacia. Cerrar el hallazgo el mismo
              día en que se ejecuta la acción es un error frecuente: sin dejar transcurrir un ciclo operativo no
              hay forma de saber si la causa quedó eliminada.
            </p>
          </section>

          {/* H2 6 — Mejora continua */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              Mejora continua como resultado, no como declaración
            </h2>
            <p>
              La norma pide mejorar de manera continua la conveniencia, adecuación y eficacia del sistema para
              elevar el desempeño ambiental. La edición 2026 refuerza que la mejora debe poder demostrarse con
              datos, no afirmarse en una política.
            </p>

            <div className="my-8 p-6 bg-[#f7f6f3] border border-slate-200 rounded-2xl font-sans">
              <div className="flex items-center gap-2 mb-3 text-[#1a2a44]">
                <TrendingUp size={20} />
                <h4 className="font-bold text-base">Evidencias de mejora en una operación minera</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-sm text-slate-600">
                <div>· Reducción sostenida de sólidos en el efluente</div>
                <div>· Aumento del área restaurada frente a la intervenida</div>
                <div>· Disminución de hallazgos repetidos entre auditorías</div>
                <div>· Menor consumo de combustible por tonelada movida</div>
                <div>· Reducción de incidentes ambientales de contratistas</div>
                <div>· Cierre progresivo ejecutado según cronograma</div>
              </div>
            </div>
          </section>

          {/* H2 7 — Cierre de minas */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              El cierre minero como obligación del ciclo de vida
            </h2>
            <p>
              Durante décadas el cierre fue el capítulo que se dejaba para el final y que muchas veces nunca
              llegaba, dejando pasivos ambientales y sociales en el territorio. Eso cambió en 2026.
            </p>

            <blockquote className="my-8 border-l-4 border-yellow-400 bg-[#fefce8] pl-6 pr-5 py-5 font-sans">
              <p className="text-base text-slate-700 leading-relaxed">
                El <strong>Decreto 0742 del 9 de julio de 2026</strong> estableció la primera reglamentación
                integral para el cierre de minas en Colombia, articulando las competencias de los ministerios de
                Minas y Energía, Ambiente y Desarrollo Sostenible, y Trabajo. Con él, el cierre pasa a ser una
                fase obligatoria del ciclo de vida de todo proyecto minero, con obligaciones técnicas,
                ambientales, sociales, laborales y financieras.
              </p>
            </blockquote>

            <p>
              La norma reconoce distintas modalidades —progresivo, temporal, anticipado, final y un cierre
              técnico gradual para la pequeña minería y los procesos de formalización— y contempla el
              seguimiento posterior al cierre. También incorpora garantías financieras y planes de transición
              laboral con acompañamiento institucional.
            </p>

            <div className="my-8 p-6 bg-[#f4eeee] rounded-2xl border border-rose-200 text-[#603b2c] flex items-start gap-4">
              <Mountain size={26} className="shrink-0 mt-0.5" />
              <div className="font-sans text-sm leading-relaxed">
                <strong className="block font-bold text-base mb-1">Por qué esto le importa a su sistema de gestión</strong>
                El plan de cierre deja de ser un anexo del expediente y pasa a ser un instrumento vivo que se
                actualiza de forma periódica. Un sistema de gestión ambiental con cierre progresivo documentado,
                indicadores de restauración y control sobre contratistas llega a esa exigencia con la evidencia
                ya construida. Uno documental tiene que empezar de cero.
              </div>
            </div>
          </section>

          {/* H2 8 — Certificación */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              La ruta a la certificación en Colombia
            </h2>
            <p>
              La certificación la otorga un organismo de certificación, no la organización ni su consultor. En
              Colombia esos organismos son acreditados por el Organismo Nacional de Acreditación de Colombia
              conforme a la norma internacional aplicable a organismos que auditan y certifican sistemas de
              gestión.
            </p>

            <div className="space-y-4 font-sans my-8">
              {[
                { icon: <ClipboardCheck size={18} />, t: 'Auditoría de Etapa 1', d: 'Revisión documental y de preparación. Verifica que el sistema esté completo y que la organización esté lista para la evaluación en campo.' },
                { icon: <Search size={18} />, t: 'Auditoría de Etapa 2', d: 'Evaluación de la implementación y de la eficacia real del sistema en la operación. Es donde se levantan los hallazgos que condicionan la decisión.' },
                { icon: <Award size={18} />, t: 'Certificado', d: 'Se emite con vigencia de tres años tras un resultado satisfactorio de la Etapa 2.' },
                { icon: <CalendarClock size={18} />, t: 'Auditorías de seguimiento', d: 'Se ejecutan dentro del ciclo para verificar que el sistema se mantiene y mejora.' },
                { icon: <TrendingUp size={18} />, t: 'Recertificación', d: 'Al cierre del ciclo de tres años, para renovar la vigencia del certificado.' },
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

            <h3 className="text-2xl font-bold font-sans text-[#37352f] pt-6 mb-4">
              Qué determina el costo
            </h3>
            <p>
              No existe una tarifa pública comparable para el mercado colombiano, porque el precio se construye
              sobre variables propias de cada operación. Antes de pedir cotizaciones conviene tener claras estas
              seis: número de sitios y su dispersión geográfica, número de personas en el alcance, complejidad de
              los aspectos ambientales, existencia de vertimientos o residuos peligrosos, alcance definido para
              el sistema y grado de integración con otros sistemas de gestión ya certificados.
            </p>
            <p>
              Cualquier cotización seria parte de esas variables para estimar los días de auditoría. Una cifra
              ofrecida sin conocerlas no es un precio: es un anzuelo.
            </p>

            <h3 className="text-2xl font-bold font-sans text-[#37352f] pt-6 mb-4">
              La transición a la edición 2026
            </h3>
            <p>
              Las organizaciones certificadas bajo la edición anterior conservan la validez de su certificado
              durante el período de transición, previsto en aproximadamente tres años desde la publicación de
              abril de 2026. La fecha límite definitiva aún no está fijada.
            </p>
            <p>
              La razón es de contexto institucional: el foro internacional de acreditación que históricamente
              fijaba estos plazos dejó de operar el 1 de enero de 2026 y fue reemplazado por la Global
              Accreditation Cooperation Incorporated, que es hoy la entidad encargada de definir la ventana de
              transición. En Colombia, el ONAC la comunicará a los organismos certificadores acreditados.
            </p>
            <p>
              Esperar esa fecha es el peor cálculo posible. El análisis de brechas se puede hacer ya, y la
              mayoría de los ajustes —contexto ampliado, gestión del cambio, control sobre procesos
              proporcionados externamente, programa de auditoría con objetivos— toman más de un ciclo operativo
              en producir evidencia. Quien empiece cuando se anuncie la fecha llegará tarde.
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

          {/* CTA final de serie */}
          <div className="my-10 p-8 rounded-3xl bg-[#1a2a44] text-white font-sans">
            <div className="text-xs font-bold uppercase tracking-widest text-yellow-400 mb-3">
              Cierre de la serie
            </div>
            <div className="text-2xl font-bold mb-3 leading-snug">
              ¿Su sistema está listo para la edición 2026?
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              Un diagnóstico de brechas compara su sistema actual contra los requisitos de la nueva edición e
              identifica qué evidencia falta construir y en qué orden. Para una operación minera con instrumento
              ambiental vigente, es el punto de partida natural antes de convocar al organismo certificador.
            </p>
            <Link
              href="/servicios"
              className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-400 text-[#1a2a44] font-bold hover:bg-yellow-300 transition-all rounded-xl text-sm"
            >
              Conocer los servicios de Mapzy <ArrowRight size={16} />
            </Link>
          </div>

          {/* Recorrido completo de la serie */}
          <div className="my-10 p-6 rounded-2xl bg-[#f7f6f3] border border-slate-200 font-sans">
            <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">
              Serie completa
            </div>
            <div className="space-y-3">
              <Link href="/articulos/sga-minero-planificar" className="flex items-start gap-2 text-sm font-bold text-[#1a2a44] hover:text-yellow-600 transition-colors">
                <ArrowRight size={16} className="shrink-0 mt-0.5" />
                <span>Parte 1 — Planificar</span>
              </Link>
              <Link href="/articulos/sga-minero-hacer" className="flex items-start gap-2 text-sm font-bold text-[#1a2a44] hover:text-yellow-600 transition-colors">
                <ArrowRight size={16} className="shrink-0 mt-0.5" />
                <span>Parte 2 — Hacer</span>
              </Link>
              <div className="flex items-start gap-2 text-sm font-bold text-slate-400">
                <ArrowRight size={16} className="shrink-0 mt-0.5" />
                <span>Parte 3 — Verificar y Actuar (está aquí)</span>
              </div>
            </div>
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
