'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Printer, ShieldCheck, GraduationCap, Radio, FileText, Target, Settings, RefreshCw, Truck, Flame } from 'lucide-react';

export default function SGAMineroHacerPage() {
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
              Guía Técnica · Serie SGA Minero (Parte 2 de 3)
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight font-serif text-[#37352f]">
              Implementar el Sistema de Gestión Ambiental Minero: la fase Hacer
            </h1>

            {/* Copete / Resumen con borde amarillo distintivo Mapzy */}
            <div className="border-l-4 border-yellow-400 pl-5 py-1 mb-8">
              <p className="text-xl text-slate-600 font-light leading-relaxed italic font-serif">
                Entre la matriz de aspectos y el desempeño ambiental real hay una distancia que ningún documento
                cubre por sí solo. La fase Hacer es donde el sistema se gana o se pierde: liderazgo que asigna
                recursos, personal competente, controles que operan en el frente y contratistas que responden
                bajo las mismas reglas.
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

          {/* Enlace a Parte 1 */}
          <div className="mb-10 p-5 rounded-2xl bg-[#f7f6f3] border border-slate-200 font-sans">
            <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
              Viene de la Parte 1
            </div>
            <Link
              href="/articulos/sga-minero-planificar"
              className="inline-flex items-center gap-2 text-base font-bold text-[#1a2a44] hover:text-yellow-600 transition-colors"
            >
              Planificar un Sistema de Gestión Ambiental Minero bajo ISO 14001
              <ArrowRight size={16} />
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed mt-2">
              Contexto de la organización, partes interesadas, matriz de aspectos e impactos con método Conesa y
              matriz legal minera.
            </p>
          </div>

          {/* Intro */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <p>
              La planificación deja una lista de aspectos significativos y un conjunto de obligaciones legales.
              Nada de eso modifica por sí solo una tonelada de estéril ni un litro de agua de contacto. La fase
              Hacer del ciclo PHVA es la que convierte ese diagnóstico en operación.
            </p>
            <p>
              En términos de la norma, esta fase concentra los capítulos de apoyo y operación, junto con los
              objetivos ambientales que vienen de la planificación. Es también donde la edición 2026 introdujo
              sus exigencias más incómodas para el sector minero.
            </p>
          </section>

          {/* H2 1 — Liderazgo */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              Liderazgo: donde fracasan la mayoría de las implementaciones
            </h2>
            <p>
              La norma asigna a la alta dirección la responsabilidad y la rendición de cuentas sobre la eficacia
              del sistema. No es una declaración protocolaria: significa que la gerencia responde por el
              desempeño ambiental igual que responde por producción o costos.
            </p>
            <p>
              La edición 2026 refuerza este punto. Amplía la responsabilidad del liderazgo hacia funciones no
              directivas y pide que las consideraciones ambientales se integren en la cultura de la
              organización, no solo en su organigrama.
            </p>

            <div className="my-8 p-6 bg-[#f7f6f3] border border-slate-200 rounded-2xl font-sans">
              <div className="flex items-center gap-2 mb-4 text-[#1a2a44]">
                <ShieldCheck size={20} />
                <h4 className="font-bold text-base">Señales de que el liderazgo es real, no declarativo</h4>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed list-disc pl-5">
                <li>El presupuesto ambiental está aprobado y separado del rubro de contingencias</li>
                <li>El coordinador ambiental tiene autoridad para detener una actividad, no solo para reportarla</li>
                <li>Los indicadores ambientales se revisan en el mismo comité donde se revisa producción</li>
                <li>Las funciones ambientales están asignadas por escrito y son conocidas en el frente de trabajo</li>
              </ul>
            </div>

            <p>
              La asignación de roles y responsabilidades es un requisito explícito. En minería suele fallar por
              una razón concreta: se nombra un responsable ambiental sin desprender de él ninguna autoridad
              operativa, con lo cual el cargo existe en el papel y no en el turno.
            </p>
          </section>

          {/* H2 2 — Competencia, conciencia, comunicación */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              Competencia, toma de conciencia y comunicación
            </h2>
            <p>
              El sistema exige que quien realiza tareas con impacto ambiental significativo sea competente por
              educación, formación o experiencia. Competencia no equivale a asistencia: una lista de firmas no
              demuestra que el operario sepa qué hacer ante un derrame.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-8 font-sans text-base">
              <div className="border border-slate-200 rounded-2xl p-5 bg-[#f7f6f3]">
                <div className="flex items-center gap-2 mb-3 text-blue-600">
                  <GraduationCap size={20} />
                  <h4 className="font-bold text-[#37352f] text-base">Competencia</h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Capacidad demostrable de aplicar conocimientos. Se evidencia con evaluación, no con
                  convocatoria.
                </p>
              </div>
              <div className="border border-slate-200 rounded-2xl p-5 bg-[#f7f6f3]">
                <div className="flex items-center gap-2 mb-3 text-blue-600">
                  <Radio size={20} />
                  <h4 className="font-bold text-[#37352f] text-base">Toma de conciencia</h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Que cada persona sepa qué aspectos significativos genera su tarea y qué consecuencia tiene
                  incumplir.
                </p>
              </div>
              <div className="border border-slate-200 rounded-2xl p-5 bg-[#f7f6f3]">
                <div className="flex items-center gap-2 mb-3 text-blue-600">
                  <FileText size={20} />
                  <h4 className="font-bold text-[#37352f] text-base">Comunicación</h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Definir qué se comunica, cuándo, a quién y por qué medio. Aplica hacia adentro y hacia afuera.
                </p>
              </div>
            </div>

            <p>
              La comunicación externa es el punto más descuidado en operaciones mineras. La organización debe
              establecer qué informa a la autoridad ambiental, a la comunidad del área de influencia y a los
              contratistas, y conservar evidencia de haberlo hecho. En un territorio con conflictividad social,
              este proceso vale más que cualquier procedimiento interno.
            </p>

            <h3 className="text-2xl font-bold font-sans text-[#37352f] pt-6 mb-4">
              Información documentada: menos papel, mejor papel
            </h3>
            <p>
              La edición 2026 aclaró qué debe documentarse y qué debe simplemente estar disponible como
              evidencia de implementación. Es una invitación explícita a reducir volumen. El error clásico es el
              inverso: sistemas con doscientos procedimientos que nadie consulta y ningún registro que demuestre
              operación real.
            </p>

            <div className="my-8 overflow-x-auto font-sans">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-[#1a2a44] text-white">
                    <th className="p-3 text-left font-bold">Documentar siempre</th>
                    <th className="p-3 text-left font-bold">Rara vez necesario</th>
                  </tr>
                </thead>
                <tbody className="text-xs text-slate-600">
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3">Alcance del sistema y política ambiental</td>
                    <td className="border border-slate-200 p-3">Procedimientos que replican el texto de la norma</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3">Matriz de aspectos e impactos y criterio de significancia</td>
                    <td className="border border-slate-200 p-3">Manuales que describen tareas evidentes del oficio</td>
                  </tr>
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3">Matriz legal con evidencia y estado de cumplimiento</td>
                    <td className="border border-slate-200 p-3">Formatos duplicados entre áreas</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3">Objetivos, programas y resultados de indicadores</td>
                    <td className="border border-slate-200 p-3">Actas sin decisiones ni responsables</td>
                  </tr>
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3">Registros de monitoreo, calibración y disposición de residuos</td>
                    <td className="border border-slate-200 p-3">Versiones impresas de documentos ya controlados</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* H2 3 — Objetivos, metas, programas */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              De aspecto significativo a programa con indicador
            </h2>
            <p>
              Cada aspecto significativo identificado en la planificación debe derivar en un objetivo medible,
              una meta con plazo, un programa que asigne recursos y un indicador que permita verificar avance.
              La cadena completa es lo que un auditor recorre hacia atrás.
            </p>
            <p>
              La edición 2026 desplaza el énfasis del proceso hacia el resultado: importa menos que el programa
              exista y más que el desempeño ambiental mejore de forma demostrable.
            </p>

            <div className="my-8 overflow-x-auto font-sans">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-[#1a2a44] text-white">
                    <th className="p-3 text-left font-bold">Aspecto significativo</th>
                    <th className="p-3 text-left font-bold">Objetivo</th>
                    <th className="p-3 text-left font-bold">Programa</th>
                    <th className="p-3 text-left font-bold">Indicador</th>
                  </tr>
                </thead>
                <tbody className="text-xs text-slate-600">
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Vertimiento de aguas de contacto con sólidos suspendidos</td>
                    <td className="border border-slate-200 p-3">Asegurar la calidad del efluente antes de su descarga</td>
                    <td className="border border-slate-200 p-3">Programa de manejo de aguas y sedimentadores</td>
                    <td className="border border-slate-200 p-3">Porcentaje de caracterizaciones dentro de los parámetros exigidos</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Emisión de material particulado en vías y frentes</td>
                    <td className="border border-slate-200 p-3">Reducir la dispersión de partículas en el área de influencia</td>
                    <td className="border border-slate-200 p-3">Programa de control de emisiones fugitivas</td>
                    <td className="border border-slate-200 p-3">Frecuencia de riego por kilómetro de vía y resultados de monitoreo</td>
                  </tr>
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Conformación de botaderos de estéril</td>
                    <td className="border border-slate-200 p-3">Garantizar estabilidad geotécnica y revegetalización progresiva</td>
                    <td className="border border-slate-200 p-3">Programa de manejo de estériles y cierre progresivo</td>
                    <td className="border border-slate-200 p-3">Hectáreas intervenidas frente a hectáreas restauradas</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Generación de residuos peligrosos en mantenimiento</td>
                    <td className="border border-slate-200 p-3">Asegurar disposición final con gestor autorizado</td>
                    <td className="border border-slate-200 p-3">Programa de gestión integral de RESPEL</td>
                    <td className="border border-slate-200 p-3">Kilogramos entregados con certificado sobre kilogramos generados</td>
                  </tr>
                  <tr className="bg-[#f7f6f3]">
                    <td className="border border-slate-200 p-3 font-semibold text-[#37352f]">Consumo de combustible en maquinaria</td>
                    <td className="border border-slate-200 p-3">Mejorar la eficiencia energética de la flota</td>
                    <td className="border border-slate-200 p-3">Programa de mantenimiento preventivo y eficiencia</td>
                    <td className="border border-slate-200 p-3">Galones consumidos por tonelada movida</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p>
              Las metas deben tener número y plazo. Un objetivo redactado como propósito general no es
              auditable: reducir el consumo de agua no dice nada; reducirlo en un porcentaje definido por
              tonelada producida en un horizonte determinado sí puede verificarse.
            </p>
          </section>

          {/* H2 4 — Control operacional */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              Control operacional en el frente de trabajo
            </h2>
            <p>
              El control operacional consiste en establecer criterios para los procesos que generan impactos
              significativos y verificar que se ejecuten conforme a ellos. En una operación minera son cinco
              frentes recurrentes.
            </p>

            <div className="space-y-4 font-sans my-8">
              {[
                { icon: <Settings size={18} />, t: 'Manejo de estériles', d: 'Diseño geotécnico del botadero, control de taludes y bermas, y revegetalización progresiva de terrazas ya conformadas.' },
                { icon: <Target size={18} />, t: 'Aguas de contacto', d: 'Canales perimetrales de desviación, sedimentadores dimensionados, y caracterización por laboratorio acreditado ante el IDEAM.' },
                { icon: <Radio size={18} />, t: 'Material particulado', d: 'Riego programado de vías internas, control de velocidad, carpado de volquetas y humectación en puntos de transferencia.' },
                { icon: <FileText size={18} />, t: 'Residuos peligrosos', d: 'Bodega con diques de contención, rotulado conforme al Sistema Globalmente Armonizado, hojas de seguridad y kit antiderrame.' },
                { icon: <Truck size={18} />, t: 'Combustibles y aceites', d: 'Almacenamiento con contención secundaria, superficie impermeabilizada y protocolo de trasiego con bandeja.' },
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
              Cada control debe tener un responsable, una frecuencia y un registro. Un criterio operacional sin
              evidencia de aplicación equivale, ante una auditoría, a no tenerlo.
            </p>
          </section>

          {/* H2 5 — Gestión del cambio */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              Gestión del cambio: el requisito nuevo de la edición 2026
            </h2>
            <p>
              La edición 2026 incorporó una cláusula específica para la planificación de los cambios. Exige que
              toda modificación que pueda afectar al sistema se planifique de forma estructurada, en lugar de
              resolverse sobre la marcha.
            </p>
            <p>
              Ningún sector lo necesita tanto como el minero. La operación cambia de manera permanente: avanza
              el frente, se abre un botadero nuevo, se cambia el método de arranque, se contrata otro
              transportador, se sustituye un explosivo. Cada uno de esos movimientos altera aspectos
              ambientales, obligaciones legales y controles vigentes.
            </p>

            <div className="my-8 p-6 bg-[#f7f6f3] border border-slate-200 rounded-2xl font-sans">
              <div className="flex items-center gap-2 mb-4 text-[#1a2a44]">
                <RefreshCw size={20} />
                <h4 className="font-bold text-base">Disparadores de gestión del cambio en minería</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-slate-600">
                <div>· Avance o reubicación del frente de explotación</div>
                <div>· Apertura o ampliación de botaderos</div>
                <div>· Cambio de método de arranque o de voladura</div>
                <div>· Sustitución de insumos o sustancias químicas</div>
                <div>· Ingreso de un contratista nuevo</div>
                <div>· Modificación del sistema de manejo de aguas</div>
                <div>· Incorporación de maquinaria de mayor capacidad</div>
                <div>· Cambio en la ruta de transporte del mineral</div>
              </div>
            </div>

            <p>
              La implementación práctica es sencilla y rara: un formato breve que, ante cualquiera de esos
              disparadores, obligue a revisar si cambian los aspectos significativos, si aparece un requisito
              legal nuevo y si algún control queda obsoleto. Sin ese paso, la matriz de aspectos envejece en
              meses y el sistema describe una mina que ya no existe.
            </p>
          </section>

          {/* H2 6 — Contratistas */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              Contratistas: procesos proporcionados externamente
            </h2>
            <p>
              La edición 2026 reemplazó la noción de procesos externalizados por la de procesos proporcionados
              externamente. El cambio de término amplía el alcance: la responsabilidad del titular se extiende
              sobre productos y servicios de terceros, no solo sobre procesos que antes eran propios.
            </p>
            <p>
              En minería esto toca el núcleo del modelo operativo. La voladura, el transporte del mineral, el
              mantenimiento de maquinaria y la disposición de residuos peligrosos suelen estar tercerizados, y
              es allí donde ocurren buena parte de los incidentes ambientales.
            </p>

            <blockquote className="my-8 border-l-4 border-yellow-400 bg-[#fefce8] pl-6 pr-5 py-5 font-sans">
              <p className="text-base text-slate-700 leading-relaxed">
                Más de <strong>670.000 organizaciones certificadas</strong> en el mundo utilizan ISO 14001 como
                marco de gestión ambiental, según la ISO Survey de 2024. La exigencia de la certificación se
                traslada cada vez más a lo largo de la cadena de suministro, y los contratistas mineros son el
                eslabón donde esa presión se hace visible primero.
              </p>
            </blockquote>

            <p>
              El control se ejerce en tres momentos: en la selección, incorporando criterios ambientales al
              pliego; en la contratación, trasladando obligaciones concretas al clausulado; y durante la
              ejecución, con inspecciones y verificación documental. Exigir la licencia vigente del gestor de
              residuos peligrosos es el ejemplo más simple y el que más se omite.
            </p>
          </section>

          {/* H2 7 — Emergencias */}
          <section className="mb-12 space-y-6 text-lg leading-relaxed font-serif">
            <h2 className="text-3xl font-bold font-sans text-[#37352f] pt-4 mb-5 border-b border-slate-200 pb-3">
              Preparación y respuesta ante emergencias ambientales
            </h2>
            <p>
              La organización debe establecer los procesos necesarios para prepararse y responder ante
              situaciones potenciales de emergencia con consecuencias ambientales. El requisito incluye probar
              periódicamente esa respuesta, no solo documentarla.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-8 font-sans text-base">
              <div className="border border-slate-200 rounded-2xl p-5 bg-[#f7f6f3]">
                <div className="flex items-center gap-2 mb-3 text-red-600">
                  <Truck size={20} />
                  <h4 className="font-bold text-[#37352f] text-base">Derrame</h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Combustibles, aceites o reactivos. Requiere kit antiderrame accesible, personal entrenado y
                  ruta de disposición del material contaminado.
                </p>
              </div>
              <div className="border border-slate-200 rounded-2xl p-5 bg-[#f7f6f3]">
                <div className="flex items-center gap-2 mb-3 text-red-600">
                  <Target size={20} />
                  <h4 className="font-bold text-[#37352f] text-base">Falla de dique o piscina</h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Evento de baja probabilidad y consecuencia alta. Exige inspección estructural periódica y plan
                  de contención aguas abajo.
                </p>
              </div>
              <div className="border border-slate-200 rounded-2xl p-5 bg-[#f7f6f3]">
                <div className="flex items-center gap-2 mb-3 text-red-600">
                  <Flame size={20} />
                  <h4 className="font-bold text-[#37352f] text-base">Incendio</h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  En bodegas de combustible, depósitos de carbón o cobertura vegetal circundante. Requiere
                  coordinación con autoridades locales.
                </p>
              </div>
            </div>

            <p>
              El simulacro no realizado es una de las no conformidades más frecuentes en auditoría. Documentar
              un plan de emergencias y no ejercitarlo produce exactamente el mismo resultado ambiental que no
              tenerlo, con el agravante de haber declarado que existe.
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
            <div className="text-lg font-bold mb-2">Parte 3 — Verificar y Actuar: auditoría interna, no conformidades y transición</div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Seguimiento y medición, evaluación del cumplimiento legal, auditoría interna con programa
              documentado, tratamiento de no conformidades y ruta de transición hacia la edición 2026.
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
