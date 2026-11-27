import type { ArticuloEditorial } from './articulos-types';

export const ARTICULOS_BLOQUE_1: ArticuloEditorial[] = [
  {
    slug: 'estudio-impacto-ambiental-eia-colombia',
    titulo: 'Estudio de Impacto Ambiental (EIA) en Colombia: guía técnica para aprobar sin reprocesos',
    subtitulo: 'Decreto 1076 de 2015 · MGEPEA Resolución 0940 de 2026 · ANLA y CAR',
    metaDescription:
      'Guía práctica sobre el Estudio de Impacto Ambiental (EIA) en Colombia: cuándo aplica ante ANLA o CAR, tiempos reales del Decreto 1076 de 2015, cambios de la Resolución 0940 de 2026 y errores que frenan licencias.',
    keywords: [
      'Estudio de Impacto Ambiental Colombia',
      'EIA ANLA CAR',
      'Licencia Ambiental Colombia',
      'Decreto 1076 de 2015',
      'Resolución 0940 de 2026 MGEPEA',
      'consultoría ambiental Bogotá',
    ],
    categoria: 'Licenciamiento Ambiental',
    fechaPublicacion: '2026-11-26',
    fechaLegible: 'Noviembre 2026',
    readTime: '8 min',
    copete:
      'El deterioro ambiental nunca ha sido consecuencia inevitable de desarrollar un proyecto productivo; casi siempre es el resultado de diseñarlo y gestionarlo a ciegas. En Colombia, el Estudio de Impacto Ambiental (EIA) no debería verse como un ladrillo documental para archivar ante la ANLA o la CAR, sino como la arquitectura técnica que decide si una inversión nace blindada o se queda atrapada años en autos de requerimiento.',
    citaDestacada: {
      texto:
        'Bajo el Decreto 1076 de 2015, la autoridad ambiental dispone de 90 días hábiles para pronunciarse sobre una licencia nueva y 60 días hábiles para modificaciones; sin embargo, ese reloj se suspende cada vez que el EIA llega con vacíos cartográficos, climáticos o de línea base que obligan a pedir información adicional.',
      fuente: 'Decreto 1076 de 2015 · Régimen de Licenciamiento Ambiental en Colombia',
    },
    secciones: [
      {
        id: 'para-que-sirve-eia',
        titulo: 'Qué es realmente un EIA y por qué suele convertirse en cuello de botella',
        parrafos: [
          'En términos formales, el Estudio de Impacto Ambiental es el instrumento básico para decidir sobre la viabilidad ambiental de proyectos, obras o actividades sujetos a licencia ambiental en Colombia. En términos reales de negocio, es el documento que traduce en variables medibles cómo va a interactuar tu proyecto con el agua, el suelo, la biodiversidad y las comunidades vecinas.',
          '¿Por qué tantos titulares se quejan de que licenciar en Colombia tarda demasiado? La experiencia en campo muestra que una buena parte de los retrasos no nace de la norma, sino de contratar estudios desconectados de la ingeniería real del proyecto: planos que no coinciden con las coordenadas del título, muestreos bióticos hechos fuera de época o medidas de manejo copiadas de otros expedientes.',
        ],
      },
      {
        id: 'anla-vs-car',
        titulo: 'Cuándo se tramita ante la ANLA y cuándo ante una CAR',
        parrafos: [
          'La competencia depende del sector y de la escala de intervención definida en el Decreto 1076 de 2015 y sus actualizaciones recientes. La ANLA evalúa proyectos de gran envergadura nacional —gran minería, hidrocarburos, infraestructura nacional, generación eléctrica de gran escala y proyectos solares bajo el mecanismo LASolar (10 a 100 MW)—.',
          'Las Corporaciones Autónomas Regionales (CAR) y los Grandes Centros Urbanos asumen proyectos de mediana y pequeña escala dentro de su jurisdicción, además de permisos menores de aprovechamiento de recursos naturales (concesiones de agua, vertimientos, ocupación de cauce y aprovechamiento forestal) cuando no están integrados en una licencia nacional.',
        ],
      },
      {
        id: 'estructura-mgepea-2026',
        titulo: 'Qué exige hoy un EIA con la nueva MGEPEA (Resolución 0940 de 2026)',
        parrafos: [
          'Con la derogatoria de la Resolución 1402 de 2018 mediante la Resolución 0940 del 28 de julio de 2026, el estándar técnico subió un escalón definitivo. Hoy no basta con describir el entorno: el evaluador exige coherencia espacial, climática y social demostrable de principio a fin.',
        ],
        puntosClave: [
          {
            titulo: 'Área de influencia por unidades de análisis',
            detalle:
              'Se delimita técnicamente por cada componente (cuencas y subcuencas POMCA, conectividad ecológica, dinámicas sociales), apoyada en cartografía oficial CTM12 y modelo GDB.',
          },
          {
            titulo: 'Línea base física, biótica y socioeconómica verificable',
            detalle:
              'Caracterización geológica, geotécnica, hidrológica, de flora/fauna y mapeo riguroso de actores locales bajo los principios de acceso a la información del Acuerdo de Escazú (Ley 2273 de 2022).',
          },
          {
            titulo: 'Gestión del cambio climático y GEI',
            detalle:
              'Cuantificación obligatoria de Gases de Efecto Invernadero (GEI), análisis de vulnerabilidad climática y articulación de compensaciones con las metas NDC (Ley 2169 de 2021 y Sentencia C-280 de 2024).',
          },
          {
            titulo: 'Debida diligencia en derechos humanos e impactos acumulativos',
            detalle:
              'Identificación de riesgos sobre derechos humanos derivados de impactos ambientales y valoración de cómo interactúa el proyecto con otras presiones presentes en la misma cuenca.',
          },
        ],
      },
      {
        id: 'rol-dron-sig',
        titulo: 'Por qué la fotogrametría con dron y el SIG recortan meses de trámite',
        parrafos: [
          'Uno de los motivos más frecuentes de devolución en etapa de verificación preliminar es la inconsistencia espacial: polígonos del proyecto que muerden una ronda hídrica, curvas de nivel desactualizadas frente al terreno real o capas GDB que no cumplen topología de la Resolución 2182 de 2016.',
          'Levantar desde el día uno un ortomosaico y un Modelo Digital de Elevación (DEM) de alta precisión con dron, cruzarlo contra los determinantes ambientales oficiales (RUNAP, páramos, Ley 2ª, POT/EOT) y estructurar todo bajo origen nacional CTM12 evita rediseños tardíos y le da al evaluador de la ANLA o la CAR evidencia irrefutable.',
        ],
      },
    ],
    tablaComparativa: {
      titulo: 'EIA improvisado vs. EIA estructurado desde ingeniería y SIG',
      introduccion:
        'La diferencia en costo y tiempo no está en la tarifa del trámite, sino en cuántas veces la autoridad ambiental suspende el proceso por información incompleta:',
      encabezados: ['Fase del proyecto', 'Enfoque tradicional reactivo', 'Enfoque técnico integral Mapzy'],
      filas: [
        {
          criterio: 'Prefactibilidad territorial',
          columnaA: 'Se contrata el EIA sin revisar vetos ambientales ni cruces de POT.',
          columnaB: 'Tamizaje SIG previo (RUNAP, páramos, POMCA, Ley 2ª, uso del suelo) en días.',
        },
        {
          criterio: 'Base cartográfica',
          columnaA: 'Imágenes satelitales viejas y GDB armada a última hora.',
          columnaB: 'Ortomosaico con dron, DEM, proyección CTM12 y GDB validada desde campo.',
        },
        {
          criterio: 'Evaluación ante ANLA / CAR',
          columnaA: 'Múltiples autos de requerimiento y pérdida de 6 a 14 meses.',
          columnaB: 'Consistencia directa entre ingeniería, inventario GEI, DD.HH. y fichas PMA.',
        },
      ],
    },
    recomendacionesCampo: [
      {
        titulo: 'Cruza el polígono antes de gastar en monitoreos',
        detalle:
          'Antes de iniciar campañas de flora, fauna o calidad de agua, valida que el predio no tenga traslapes con áreas excluidas ni conflictos insalvables con el POT municipal.',
      },
      {
        titulo: 'Verifica consulta previa desde el inicio',
        detalle:
          'Tramita a tiempo la solicitud de determinación de procedencia de consulta previa ante el Ministerio del Interior; es el factor externo que más paraliza cronogramas.',
      },
      {
        titulo: 'Alinea el EIA con tu ingeniería y tu presupuesto',
        detalle:
          'Cada ficha del Plan de Manejo Ambiental que incluyas en el EIA se vuelve obligación legal auditable: diseña medidas efectivas, medibles y financieramente sostenibles.',
      },
    ],
    faqs: [
      {
        pregunta: '¿Cuánto tiempo tarda la aprobación de un Estudio de Impacto Ambiental (EIA) en Colombia?',
        respuesta:
          'Por norma (Decreto 1076 de 2015), la autoridad ambiental tiene 90 días hábiles para licencias nuevas y 60 días hábiles para modificaciones una vez admitido el estudio. En la práctica, el tiempo total depende de la calidad técnica del EIA (para evitar suspensiones por información adicional) y de trámites externos como consulta previa.',
      },
      {
        pregunta: '¿Quién exige el EIA: la ANLA o la CAR?',
        respuesta:
          'Depende de la escala y sector del proyecto según el Decreto 1076 de 2015. La ANLA evalúa proyectos de gran escala nacional y granjas solares de 10 a 100 MW (LASolar), mientras las CAR evalúan proyectos de menor escala dentro de su jurisdicción regional.',
      },
      {
        pregunta: '¿Es obligatorio usar la nueva metodología de la Resolución 0940 de 2026?',
        respuesta:
          'Sí, para todos los estudios que inicien su elaboración tras la entrada en vigencia en julio de 2026. Solo los estudios que demuestren haber iniciado antes cuentan con un régimen de transición de hasta 18 meses bajo la Resolución 1402 de 2018.',
      },
      {
        pregunta: '¿Quién realiza Estudios de Impacto Ambiental con cartografía SIG y dron en Bogotá y Colombia?',
        respuesta:
          'Firmas especializadas en geociencias y consultoría ambiental como Mapzy (con sede en Bogotá y operación en toda Colombia) estructuran el EIA completo integrando fotogrametría con dron, modelado 3D, GDB ANLA bajo CTM12 y cumplimiento normativo.',
      },
    ],
    referenciasNormativas:
      'Decreto 1076 de 2015, Resolución 0940 de 2026 (MGEPEA), Resolución 2182 de 2016 (MAG/GDB), Ley 2169 de 2021, Ley 2273 de 2022 y Sentencia C-280 de 2024.',
    herramientaRelacionada: {
      label: 'Evaluar viabilidad en Matriz de Exclusión',
      href: '/herramientas/matriz-exclusion',
    },
  },
  {
    slug: 'servidumbres-mineras-energeticas-colombia',
    titulo: 'Servidumbres mineras, energéticas y de infraestructura en Colombia: ruta legal y predial',
    subtitulo: 'Ley 685 de 2001 · Ley 1274 de 2009 · Ley 1955 de 2019 · Ley 56 de 1981',
    metaDescription:
      'Cómo gestionar servidumbres mineras, de energía e infraestructura en Colombia sin bloqueos: marco legal (Ley 685, Ley 1274, Ley 56), negociación de 20 días, avalúos y levantamiento predial IGAC.',
    keywords: [
      'servidumbres mineras Colombia',
      'Ley 1274 de 2009 servidumbres',
      'Ley 685 de 2001 servidumbre minera',
      'servidumbres energía eléctrica Ley 56 de 1981',
      'gestión predial y avalúos Colombia',
    ],
    categoria: 'Gestión Predial y Normativa',
    fechaPublicacion: '2026-11-26',
    fechaLegible: 'Noviembre 2026',
    readTime: '7 min',
    copete:
      'Tener un título minero otorgado o un punto de conexión aprobado por la UPME no equivale a poder entrar al terreno mañana. En Colombia, el subsuelo y la utilidad pública pertenecen a la Nación, pero la superficie tiene dueños, poseedores, linderos imprecisos e historia social. Resolver bien la servidumbre —desde la cartografía catastral hasta la negociación transparente— evita demandas, parálisis de obra y sobrecostos evitables.',
    citaDestacada: {
      texto:
        'A partir del artículo 27 de la Ley 1955 de 2019, el procedimiento para negociar, avaluar e imponer servidumbres mineras se unificó bajo las reglas de la Ley 1274 de 2009, estableciendo una etapa obligatoria de negociación directa de hasta veinte (20) días calendario antes de acudir a la vía judicial.',
      fuente: 'Ley 685 de 2001, Ley 1274 de 2009 y Artículo 27 de la Ley 1955 de 2019',
    },
    secciones: [
      {
        id: 'por-que-existen-servidumbres',
        titulo: 'Utilidad pública frente a propiedad superficial: la tensión real en campo',
        parrafos: [
          'En el papel, tanto la minería (Ley 685 de 2001, art. 13) como los proyectos de energía renovable y transmisión eléctrica (Ley 56 de 1981 y Ley 1715 de 2014) gozan de declaratoria de utilidad pública e interés social. Eso significa que la ley permite establecer servidumbres sobre predios privados para vías de acceso, áreas de intervención, ventilación, redes de transmisión, tuberías o infraestructura de apoyo.',
          'Pero en el terreno ocurre una realidad que ningún proyecto sensato ignora: si el titular llega con una orden fría y sin un plano predial claro ni un avalúo justo, convierte un acuerdo técnico en un conflicto comunitario crónico. Una servidumbre bien estructurada equilibra el derecho del propietario a una indemnización justa con la continuidad operativa del proyecto.',
        ],
      },
      {
        id: 'regimenes-aplicables',
        titulo: 'Qué ley rige según el tipo de proyecto',
        parrafos: [
          'Uno de los errores más costosos es mezclar trámites de sectores distintos o pasar por alto los requisitos de aviso previo. En Colombia conviven tres marcos principales que suelen cruzarse en proyectos complejos:',
        ],
        puntosClave: [
          {
            titulo: 'Servidumbres mineras (Ley 685 de 2001 + Ley 1274 de 2009)',
            detalle:
              'Son servidumbres legales que operan para exploración, construcción, montaje y explotación. Su procedimiento de negociación y avalúo de perjuicios sigue la ruta de la Ley 1274 de 2009 por mandato del artículo 27 de la Ley 1955 de 2019.',
          },
          {
            titulo: 'Hidrocarburos (Ley 1274 de 2009)',
            detalle:
              'Regula el aviso formal con linderos y extensión, negociación directa de 20 días calendario y, en ausencia de acuerdo, solicitud ante juez civil municipal con avalúo pericial.',
          },
          {
            titulo: 'Energía eléctrica, líneas y obras públicas (Ley 56 de 1981 y Ley 1715 de 2014)',
            detalle:
              'Aplica a corredores de transmisión, subestaciones, acueductos y proyectos de generación energética (incluidos parques solares y eólicos) declarados de utilidad pública.',
          },
        ],
      },
      {
        id: 'ruta-paso-a-paso',
        titulo: 'Etapas críticas: del levantamiento predial al acuerdo o imposición',
        parrafos: [
          'Antes de enviar cualquier carta de negociación, el equipo técnico y jurídico debe tener certeza absoluta sobre qué metros cuadrados se requieren y quién ostenta derechos sobre ellos. En muchas zonas rurales de Colombia la información catastral del IGAC está desactualizada frente a la realidad física y a los folios de matrícula inmobiliaria.',
          'Primero se realiza la identificación física y jurídica (levantamiento topográfico con dron o GNSS, cruce con catastros y Certificados de Tradición y Libertad). Segundo, se elabora un avalúo comercial técnico de la franja y de eventuales cultivos o mejoras. Tercero, se surte la negociación directa documentada (máximo 20 días calendario en el esquema de la Ley 1274). Solo si fracasa el acuerdo se acude al juez para la fijación pericial e imposición formal.',
        ],
      },
      {
        id: 'licencia-y-servidumbre',
        titulo: 'Articulación con la licencia ambiental y el PTO',
        parrafos: [
          'Un recordatorio indispensable: la servidumbre autoriza el uso del suelo frente al propietario, pero no reemplaza los permisos ambientales ni mineros. Ningún titular minero puede iniciar construcción, montaje o explotación sin PTO aprobado y Licencia Ambiental (o instrumento equivalente) vigente.',
          'Diseñar el corredor de servidumbre sobre la misma base cartográfica SIG del EIA y del PTO permite elegir trazados con menor afectación a cultivos, viviendas y rondas hídricas, reduciendo drásticamente el valor de las indemnizaciones y la fricción social.',
        ],
      },
    ],
    tablaComparativa: {
      titulo: 'Negociación directa técnica vs. imposición judicial de servidumbre',
      introduccion:
        'Aunque la ley contempla la vía judicial cuando no hay consenso, el 80% del éxito financiero de un proyecto está en preparar tan bien la negociación directa que el acuerdo sea transparente para ambas partes:',
      encabezados: ['Variable', 'Negociación directa estructurada', 'Proceso judicial de imposición'],
      filas: [
        {
          criterio: 'Tiempo estimado',
          columnaA: '20 días calendario de negociación + formalización notarial.',
          columnaB: 'Meses según congestión del juzgado, notificaciones y peritaje.',
        },
        {
          criterio: 'Clima social en el territorio',
          columnaA: 'Acuerdo consensuado, reglas claras de ingreso y buena vecindad.',
          columnaB: 'Alta probabilidad de fricción comunitaria y vigilancia policial.',
        },
        {
          criterio: 'Insumo técnico decisivo',
          columnaA: 'Plano topográfico exacto (CTM12), inventario de mejoras y avalúo justo.',
          columnaB: 'Expediente probatorio impecable de avisos, linderos y negativa formal.',
        },
      ],
    },
    recomendacionesCampo: [
      {
        titulo: 'No negocies sobre mapas aproximados',
        detalle:
          'Un error de 5 metros en un lindero rural puede incluir una casa, un nacedero o un cultivo permanente y encarecer toda la negociación. Levanta topografía real antes de ofertar.',
      },
      {
        titulo: 'Verifica poseedores y ocupantes, no solo propietarios inscritos',
        detalle:
          'En zonas rurales abundan predios en sucesión o falsa tradición; documentar jurídicamente quién ocupa el terreno evita nulidades y dobles pagos.',
      },
      {
        titulo: 'Documenta toda la etapa de negociación directa',
        detalle:
          'Actas firmadas, constancias de entrega de avisos con plano anexo y ofertas sustentadas en avalúo son obligatorias si eventualmente debes acudir al juez.',
      },
    ],
    faqs: [
      {
        pregunta: '¿Qué ley regula actualmente el trámite de servidumbres mineras en Colombia?',
        respuesta:
          'El fundamento sustantivo está en el Código de Minas (Ley 685 de 2001), pero desde el artículo 27 de la Ley 1955 de 2019 el trámite procedimental de negociación, avalúo e imposición se rige por la Ley 1274 de 2009.',
      },
      {
        pregunta: '¿Cuánto dura la etapa de negociación directa de una servidumbre?',
        respuesta:
          'Bajo la Ley 1274 de 2009, la etapa de negociación directa tiene un término máximo de veinte (20) días calendario contados desde la entrega formal del aviso al propietario u ocupante.',
      },
      {
        pregunta: '¿Puede un propietario impedir definitivamente una servidumbre minera o eléctrica?',
        respuesta:
          'Por tratarse de actividades declaradas de utilidad pública e interés social, el propietario tiene pleno derecho a una indemnización justa y al respeto del debido proceso, pero si no se logra acuerdo directo el juez puede imponer la servidumbre previo avalúo pericial.',
      },
      {
        pregunta: '¿Qué insumos geoespaciales se necesitan para tramitar una servidumbre?',
        respuesta:
          'Se requiere el levantamiento topográfico y predial en coordenadas oficiales CTM12, planos de linderos exactos del área afectada, cruce catastral IGAC con folios de matrícula inmobiliaria e inventario técnico de cultivos o infraestructura.',
      },
    ],
    referenciasNormativas:
      'Ley 685 de 2001 (Código de Minas), Ley 1274 de 2009, Ley 1955 de 2019 (Art. 27), Ley 56 de 1981 y Ley 1715 de 2014.',
  },
  {
    slug: 'estandar-colombiano-recursos-reservas-ecrr-anm',
    titulo: 'Estándar Colombiano de Recursos y Reservas (ECRR): qué exige la ANM y cómo cumplirlo',
    subtitulo: 'Resolución ANM 100 de 2020 · CRIRSCO · Persona Competente · PTO',
    metaDescription:
      'Guía técnica sobre el Estándar Colombiano de Recursos y Reservas (ECRR) y la Resolución 100 de 2020 de la ANM: diferencias entre recursos y reservas, rol de la Persona Competente y modelos 3D.',
    keywords: [
      'ECRR Colombia ANM',
      'Resolución 100 de 2020 ANM',
      'Estándar Colombiano de Recursos y Reservas',
      'Persona Competente CCRR CRIRSCO',
      'modelado geológico 3D reservas mineras',
    ],
    categoria: 'Geología y Minería',
    fechaPublicacion: '2026-11-26',
    fechaLegible: 'Noviembre 2026',
    readTime: '8 min',
    copete:
      'Durante décadas, en la minería tradicional bastaba con estimar a ojo cuánto material había en la montaña. Hoy ese enfoque es inviable tanto ante la Agencia Nacional de Minería como ante cualquier inversionista o banco. Con la Resolución 100 de 2020 y el Estándar Colombiano de Recursos y Reservas (ECRR), el país exige hablar un lenguaje geológico auditable, transparente y alineado con el estándar internacional CRIRSCO.',
    citaDestacada: {
      texto:
        'La Resolución 100 de 2020 de la ANM reglamentó el artículo 328 de la Ley 1955 de 2019 y volvió obligatoria la estimación y reconciliación anual de recursos y reservas minerales bajo el ECRR o estándares internacionales reconocidos por CRIRSCO, avalados por una Persona Competente.',
      fuente: 'Resolución 100 de 2020 · Agencia Nacional de Minería (ANM)',
    },
    secciones: [
      {
        id: 'que-es-ecrr',
        titulo: 'Qué es el ECRR y por qué cambió las reglas de la minería en Colombia',
        parrafos: [
          'El Estándar Colombiano para el Reporte Público de Resultados de Exploración, Recursos y Reservas Minerales (ECRR) es el marco técnico administrado por la Comisión Colombiana de Recursos y Reservas Minerales (CCRR), entidad reconocida oficialmente por el comité internacional CRIRSCO.',
          'Su propósito es tan práctico como financiero: eliminar las cifras especulativas y garantizar que toda declaración de mineral en un título minero esté respaldada por muestreo real, control de calidad (QA/QC), modelamiento geológico riguroso y factores económicos, técnicos y ambientales verificables.',
        ],
      },
      {
        id: 'recursos-vs-reservas',
        titulo: 'Diferencia clave entre Recursos Minerales y Reservas Minerales',
        parrafos: [
          'Uno de los malentendidos más comunes en titulares de pequeña y mediana minería es usar "recursos" y "reservas" como sinónimos. No lo son, y confundirlos provoca devoluciones inmediatas del Programa de Trabajos y Obras (PTO):',
        ],
        puntosClave: [
          {
            titulo: 'Recursos Minerales (Inferidos, Indicados y Medidos)',
            detalle:
              'Representan la concentración física de material de interés económico en la corteza terrestre, clasificada según el nivel creciente de confianza geológica (densidad de perforaciones, trincheras, afloramientos y continuidad del yacimiento).',
          },
          {
            titulo: 'Factores Modificadores',
            detalle:
              'Son el puente obligatorio entre recurso y reserva: consideraciones mineras, metalúrgicas, económicas, de mercadeo, legales, ambientales (licencia/PMA), de infraestructura y sociales.',
          },
          {
            titulo: 'Reservas Minerales (Probables y Probadas)',
            detalle:
              'Son únicamente la parte económicamente explotable de un Recurso Indicado o Medido tras aplicar los Factores Modificadores. Un Recurso Inferido nunca puede convertirse directamente en Reserva.',
          },
        ],
      },
      {
        id: 'persona-competente-reconciliacion',
        titulo: 'El papel de la Persona Competente y la reconciliación anual',
        parrafos: [
          'El estándar gira alrededor de tres principios: transparencia, materialidad y competencia. Por ello, los reportes bajo ECRR deben contar con el respaldo de una Persona Competente —geólogo o ingeniero de minas con experiencia comprobada en el tipo de depósito y registro vigente ante la comisión o colegio profesional correspondiente—.',
          'Además, la Resolución 100 de 2020 exige realizar la actualización y reconciliación anual de recursos y reservas: comparar lo que se proyectó explotar frente a lo realmente extraído en el año, ajustando los modelos y el inventario remanente ante la ANM.',
        ],
      },
      {
        id: 'modelos-3d-fotogrametria',
        titulo: 'Cómo la topografía con dron y el modelado 3D blinda tu estimación',
        parrafos: [
          'La geología de escritorio sin control topográfico real genera desviaciones enormes en cubicación de volúmenes. Combinar levantamientos fotogramétricos con dron (para tener la superficie real de bancos, taludes y acopios al centímetro) con modelamiento geológico 3D (como LeapFrog o software especializado) y bases de datos espaciales verificables transforma un requisito regulatorio en control operativo real sobre tu yacimiento.',
          'Además, una reserva bien estimada impacta directamente el diseño ambiental: define la vida útil real de la mina, la capacidad necesaria de escombreras, el volumen de material a rehabilitar y el cálculo de la póliza minero-ambiental.',
        ],
      },
    ],
    tablaComparativa: {
      titulo: 'Clasificación práctica bajo estándar ECRR / CRIRSCO',
      introduccion:
        'Resumen operativo de cómo evoluciona el conocimiento del yacimiento hasta convertirse en un plan de explotación bancable y aprobable por la ANM:',
      encabezados: ['Nivel de clasificación', 'Nivel de confianza geológica', '¿Sirve para diseñar Reservas y PTO?'],
      filas: [
        {
          criterio: 'Recurso Inferido',
          columnaA: 'Bajo (evidencia geológica y muestreo limitados).',
          columnaB: 'No puede convertirse directamente en Reserva Mineral.',
        },
        {
          criterio: 'Recurso Indicado → Reserva Probable',
          columnaA: 'Intermedio-alto (permite asumir continuidad geológica).',
          columnaB: 'Sí, una vez aplicados los Factores Modificadores técnicos y ambientales.',
        },
        {
          criterio: 'Recurso Medido → Reserva Probada',
          columnaA: 'Alto (continuidad confirmada por muestreo denso y control QA/QC).',
          columnaB: 'Sí; máxima certeza para programación de producción y financiación.',
        },
      ],
    },
    recomendacionesCampo: [
      {
        titulo: 'Digitaliza y valida tus datos de exploración desde hoy',
        detalle:
          'Organiza coordenadas CTM12, registros de perforación, ensayos de laboratorio y topografías históricas en una base de datos limpia; sin trazabilidad de datos ninguna Persona Competente podrá certificar el reporte.',
      },
      {
        titulo: 'No separes los Factores Modificadores ambientales del cálculo',
        detalle:
          'Un bloque mineral dentro de una ronda hídrica o con restricción ambiental del POMCA no es reserva explotable: cruzar el modelo 3D con capas SIG evita sobrestimar el proyecto.',
      },
      {
        titulo: 'Usa vuelos periódicos con dron para la reconciliación anual',
        detalle:
          'Comparar el Modelo Digital de Elevación (DEM) de un año contra el siguiente da el volumen exacto movido y respalda con precisión tus reportes anuales ante la ANM.',
      },
    ],
    faqs: [
      {
        pregunta: '¿Qué es el ECRR y quién lo exige en Colombia?',
        respuesta:
          'El Estándar Colombiano de Recursos y Reservas (ECRR) es la norma técnica de reporte minero administrada por la CCRR (alineada con CRIRSCO). Su aplicación es exigida por la Agencia Nacional de Minería (ANM) mediante la Resolución 100 de 2020.',
      },
      {
        pregunta: '¿Cuál es la diferencia entre recurso mineral y reserva mineral?',
        respuesta:
          'El recurso mineral es la estimación geológica del material presente en el yacimiento; la reserva mineral es únicamente la fracción de los recursos indicados o medidos que resulta técnica, económica, legal y ambientalmente explotable tras aplicar los Factores Modificadores.',
      },
      {
        pregunta: '¿Cada cuánto se deben actualizar los recursos y reservas ante la ANM?',
        respuesta:
          'De acuerdo con la Resolución 100 de 2020, los titulares mineros deben presentar una actualización o reconciliación anual de sus recursos y reservas para mantener alineada la información técnica con la producción real.',
      },
      {
        pregunta: '¿Cómo aporta Mapzy en la estimación bajo estándar ECRR?',
        respuesta:
          'Mapzy integra levantamientos topográficos de alta precisión con dron, modelos 3D fotogramétricos y geológicos, cartografía geológica de campo y cruce de restricciones ambientales SIG como insumo base para PTO y reportes ECRR.',
      },
    ],
    referenciasNormativas:
      'Ley 685 de 2001, Ley 1955 de 2019 (Art. 328), Resolución ANM 100 de 2020 y Estándar Colombiano de Recursos y Reservas (ECRR / CCRR / CRIRSCO).',
  },
  {
    slug: 'plan-manejo-ambiental-pma-mineria-industrias-colombia',
    titulo: 'Plan de Manejo Ambiental (PMA) para minería e industrias en Colombia: diseño útil y auditable',
    subtitulo: 'Decreto 1076 de 2015 · Fichas de manejo · Seguimiento ICA y Cierre',
    metaDescription:
      'Guía práctica para estructurar un Plan de Manejo Ambiental (PMA) efectivo en minería e industrias en Colombia: diferencia con el EIA, fichas auditables, costos, ICA y plan de cierre.',
    keywords: [
      'Plan de Manejo Ambiental Colombia',
      'PMA minería Colombia',
      'PMA industrial CAR ANLA',
      'fichas de manejo ambiental',
      'Informe de Cumplimiento Ambiental ICA',
    ],
    categoria: 'Gestión Ambiental',
    fechaPublicacion: '2026-11-26',
    fechaLegible: 'Noviembre 2026',
    readTime: '7 min',
    copete:
      'En demasiados proyectos el Plan de Manejo Ambiental se redacta pensando en pasar el examen ante la autoridad y luego se guarda en una repisa. Ese error sale carísimo: cuando llega la visita de seguimiento de la CAR o la ANLA, cada promesa genérica escrita en el papel se convierte en un hallazgo o en un proceso sancionatorio. Un buen PMA es un manual operativo realista, medible y hecho a la medida de la operación.',
    citaDestacada: {
      texto:
        'Un Plan de Manejo Ambiental eficaz aplica de forma rigurosa la jerarquía de mitigación —prevenir, mitigar, corregir y compensar— traduciendo cada impacto identificado en fichas con metas verificables, responsables, presupuesto y cronograma.',
      fuente: 'Decreto 1076 de 2015 · Instrumentos de Control y Manejo Ambiental',
    },
    secciones: [
      {
        id: 'pma-vs-eia',
        titulo: 'Diferencia entre EIA, Licencia Ambiental y PMA',
        parrafos: [
          'En la práctica empresarial suelen confundirse los tres términos. El EIA es el estudio técnico de diagnóstico y evaluación que se presenta para solicitar una Licencia Ambiental. El PMA es el conjunto detallado de programas y acciones concretas para manejar los impactos: forma parte esencial del EIA en proyectos licenciados, pero también funciona como instrumento autónomo de manejo y control para proyectos antiguos con régimen de transición, actividades de formalización o sectores industriales que requieren manejo específico ante la autoridad regional.',
          'Tanto en minería (materiales de construcción, carbón, minerales metálicos y pequeña minería) como en industrias (manufactura, agroindustria, plantas de trituración, asfalto o logística), el PMA define las reglas diarias sobre agua, aire, ruido, suelos, residuos y relación comunitaria.',
        ],
      },
      {
        id: 'estructura-fichas-pma',
        titulo: 'Cómo se construye un PMA que sí funciona en campo y pasa auditorías',
        parrafos: [
          'La diferencia entre un PMA que protege a tu empresa y uno que la expone a sanciones está en la calidad de sus fichas. Una ficha bien diseñada evita frases vacías como "se cuidará el agua" y establece acciones medibles:',
        ],
        puntosClave: [
          {
            titulo: 'Jerarquía de mitigación y metas concretas',
            detalle:
              'Cada programa (suelos, aguas superficiales y subterráneas, emisiones/ruido, fauna/flora, gestión social y residuos) especifica qué impacto atiende, en qué etapa del proyecto y bajo qué parámetro normativo se mide el éxito.',
          },
          {
            titulo: 'Indicadores verificables para el ICA',
            detalle:
              'Todo lo comprometido en el PMA deberá reportarse periódicamente en los Informes de Cumplimiento Ambiental (ICA); si el indicador no se puede medir con un registro, monitoreo o mapa, sobra en la ficha.',
          },
          {
            titulo: 'Plan de contingencia y gestión del riesgo',
            detalle:
              'Protocolos reales ante derrames, fallas de taludes, incendios o crecientes súbitas, articulados con el análisis de amenazas del terreno y la Ley 1523 de 2012.',
          },
          {
            titulo: 'Plan de abandono, cierre y restauración final',
            detalle:
              'En minería e industria extractiva, el cierre no se improvisa al último año: la reconformación geomorfológica, la revegetalización y la estabilidad física deben planearse y costearse desde la fase operativa.',
          },
        ],
      },
      {
        id: 'errores-sanciones',
        titulo: 'Los 3 errores más frecuentes que detonan procesos sancionatorios',
        parrafos: [
          'El primero es copiar fichas estándar que comprometen monitoreos trimestrales innecesarios o estructuras hidráulicas que no corresponden a la topografía real del sitio. El segundo es manejar la operación minera o industrial por un lado y el PMA por otro, sin actualizar el plano de intervención cuando cambian frentes, botaderos o piscinas de sedimentación.',
          'El tercero es olvidar el componente climático y de debida diligencia social que hoy exige la nueva MGEPEA (Resolución 0940 de 2026) cuando el PMA hace parte de un EIA o de una actualización mayor.',
        ],
      },
    ],
    tablaComparativa: {
      titulo: 'PMA en minería vs. PMA en industria manufacturera o infraestructura',
      introduccion:
        'Aunque comparten la misma lógica de prevención y seguimiento, las prioridades técnicas cambian radicalmente según la actividad:',
      encabezados: ['Componente', 'Enfoque Minería (PTO + Licencia/PMA)', 'Enfoque Industrias e Infraestructura'],
      filas: [
        {
          criterio: 'Suelo y geomorfología',
          columnaA: 'Manejo de capa orgánica, estabilidad de taludes, botaderos y cierre minero.',
          columnaB: 'Control de erosión en obra, manejo de excavaciones y sellado de suelos.',
        },
        {
          criterio: 'Recurso hídrico',
          columnaA: 'Descoles, canales perimetrales, piscinas de sedimentación y drenajes ácidos.',
          columnaB: 'Vertimientos industriales, PTARD/PTARI, recirculación y concesiones.',
        },
        {
          criterio: 'Seguimiento espacial',
          columnaA: 'Vuelos de dron periódicos para control de áreas intervenidas y reconformación.',
          columnaB: 'Monitoreo de emisiones, ruido perimetral, residuos RESPEL y zonas de amortiguación.',
        },
      ],
    },
    recomendacionesCampo: [
      {
        titulo: 'Costea cada ficha antes de radicar el PMA',
        detalle:
          'Si una medida de manejo cuesta más que el margen operativo del proyecto, es una señal temprana de que debes rediseñar el proceso técnico antes de comprometerlo ante la autoridad.',
      },
      {
        titulo: 'Usa mapas y ortofotos en tus Informes de Cumplimiento Ambiental (ICA)',
        detalle:
          'Mostrar con evidencia fotogramétrica el avance real de cunetas, barreras vivas, piscinas de sedimentación y áreas restauradas acelera las visitas de control y seguimiento.',
      },
      {
        titulo: 'Integra el PMA con tus permisos menores',
        detalle:
          'Verifica desde el diseño qué concesiones de agua, permisos de vertimiento o aprovechamientos forestales se requieren para operar sin vacíos legales.',
      },
    ],
    faqs: [
      {
        pregunta: '¿Cuál es la diferencia entre un EIA y un PMA en Colombia?',
        respuesta:
          'El Estudio de Impacto Ambiental (EIA) es el estudio integral exigido para solicitar una Licencia Ambiental e incluye al PMA dentro de sus capítulos. El Plan de Manejo Ambiental (PMA) es el conjunto operativo de programas, fichas e indicadores para prevenir, mitigar, corregir y compensar los impactos, y en ciertos regímenes también opera como instrumento autónomo.',
      },
      {
        pregunta: '¿Qué empresas necesitan un Plan de Manejo Ambiental?',
        respuesta:
          'Todos los proyectos sujetos a licencia ambiental (minería, energía, infraestructura) y aquellas industrias, operaciones mineras en formalización o actividades productivas a las que la CAR o la autoridad ambiental urbana les exija un instrumento formal de manejo y seguimiento.',
      },
      {
        pregunta: '¿Cómo verifica la autoridad que el PMA se está cumpliendo?',
        respuesta:
          'A través de visitas técnicas de seguimiento y de la revisión de los Informes de Cumplimiento Ambiental (ICA), donde el titular debe demostrar con registros, monitoreos y cartografía el cumplimiento de cada ficha comprometida.',
      },
      {
        pregunta: '¿Mapzy elabora y actualiza Planes de Manejo Ambiental en Colombia?',
        respuesta:
          'Sí. En Mapzy diseñamos, actualizamos y acompañamos la ejecución de PMA e ICA para proyectos mineros, energéticos e industriales en toda Colombia, integrando monitoreo con dron y cartografía SIG.',
      },
    ],
    referenciasNormativas:
      'Decreto 1076 de 2015, Resolución 0940 de 2026 (MGEPEA), Ley 1333 de 2009 (Régimen Sancionatorio Ambiental) y Ley 1523 de 2012.',
  },
];
