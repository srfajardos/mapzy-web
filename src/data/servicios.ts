export interface EtapaServicio {
  numero: string;
  titulo: string;
  resumen: string;
  entregables: string[];
}

export interface TarjetaDiferenciador {
  titulo: string;
  descripcion: string;
}

export interface FilaComparativa {
  factor: string;
  antes: string;
  mapzy: string;
}

export interface FaqServicio {
  pregunta: string;
  respuesta: string;
}

export interface ServicioLanding {
  slug: string;
  titulo: string;
  tituloCorto: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  badge: string;
  heroSubtitulo: string;
  videoSources: string[];
  posterSrc: string;
  whatsappMensaje: string;
  metricasBanda: Array<{ valor: string; etiqueta: string }>;
  etapasTitulo: string;
  etapasSubtitulo: string;
  etapas: EtapaServicio[];
  diferenciadorEtiqueta: string;
  diferenciadorTitulo: string;
  diferenciadorDescripcion: string;
  diferenciadorTarjetas: TarjetaDiferenciador[];
  comparativa: {
    etiqueta: string;
    titulo: string;
    columnaAntes: string;
    columnaMapzy: string;
    filas: FilaComparativa[];
  };
  faqs: FaqServicio[];
  articuloRelacionado: {
    href: string;
    label: string;
    texto: string;
  };
  incluirComparativoOrthoDem?: boolean;
  herramientasRelacionadas?: Array<{ href: string; label: string }>;
  ctaTitulo: string;
  ctaDescripcion: string;
}

export const ENLACES_SERVICIOS_NAV: Array<{
  slug: string;
  href: string;
  tituloCorto: string;
}> = [
  {
    slug: 'geologia-mineria',
    href: '/servicios/geologia-mineria',
    tituloCorto: 'Geología, Minería y PTO',
  },
  {
    slug: 'gestion-ambiental',
    href: '/servicios/gestion-ambiental',
    tituloCorto: 'Gestión Ambiental y LASolar',
  },
  {
    slug: 'tecnologia-sig-fotogrametria',
    href: '/servicios/tecnologia-sig-fotogrametria',
    tituloCorto: 'Fotogrametría Dron y SIG CTM12',
  },
  {
    slug: 'ordenamiento-territorial',
    href: '/servicios/ordenamiento-territorial',
    tituloCorto: 'Ordenamiento y Riesgo',
  },
  {
    slug: 'servidumbres-mineras',
    href: '/servicios/servidumbres-mineras',
    tituloCorto: 'Servidumbres Mineras',
  },
];

export const SERVICIOS_LANDING: ServicioLanding[] = [
  {
    slug: 'geologia-mineria',
    titulo: 'Geología, Minería, PTO y Modelado 3D en Colombia',
    tituloCorto: 'Geología & Minería',
    metaTitle: 'Geología, Minería, PTO y Modelado 3D ante ANM | Mapzy Colombia',
    metaDescription:
      'Estructuración y actualización de Planes de Trabajos y Obras (PTO), soporte al Estándar ECRR (Resolución 100 de 2020), modelamiento geológico 3D (LeapFrog / Agisoft), volumetría con dron y estabilidad de taludes ante la ANM.',
    keywords: [
      'PTO minero Colombia ANM',
      'Estándar Colombiano Recursos y Reservas ECRR',
      'Resolución 100 de 2020 ANM',
      'modelamiento geológico 3D LeapFrog',
      'cálculo volumétrico cantera dron',
      'geotecnia estabilidad de taludes minería',
    ],
    badge: 'Soporte Técnico ANM · PTO & ECRR (Res. 100/2020)',
    heroSubtitulo:
      'Integramos cartografía geológica de campo, fotogrametría con dron en CTM12 y modelamiento tridimensional (Agisoft Metashape / LeapFrog) para blindar tu Plan de Trabajos y Obras (PTO), reconciliación de reservas y estabilidad geotécnica.',
    videoSources: ['/videos/servicio-geologia.mp4', '/videos/hero-territorio.mp4'],
    posterSrc: '/videos/servicio-geologia-poster.jpg',
    whatsappMensaje:
      'Hola Mapzy, necesito asesoría en Geología & Minería (PTO, soporte ECRR, modelado 3D o cálculo volumétrico con dron).',
    metricasBanda: [
      { valor: '59.1 M', etiqueta: 'Puntos en nube densa fotogramétrica (240 pts/m²)' },
      { valor: '10.0 M', etiqueta: 'Caras en malla 3D texturizada de frentes' },
      { valor: 'CTM12', etiqueta: 'Base topográfica MAGNA-SIRGAS Origen Nacional' },
      { valor: 'Res. 100', etiqueta: 'Soporte geométrico para estándar ECRR ante ANM' },
    ],
    etapasTitulo: 'De la captura en campo al expediente aprobado ante la ANM',
    etapasSubtitulo:
      'Un flujo geológico-minero trazable que unifica la topografía de tus frentes, el modelo estructural y el diseño de explotación con el mismo rigor cartográfico que exige tu PMA.',
    etapas: [
      {
        numero: '01',
        titulo: 'Diagnóstico del Título Minero, PTO Vigente y Requerimientos ANM',
        resumen:
          'Revisamos el estado técnico y cartográfico del contrato de concesión, los requerimientos pendientes de la autoridad minera y la congruencia entre los frentes ejecutados y el diseño aprobado.',
        entregables: [
          'Matriz de brechas técnicas frente a Términos de Referencia ANM.',
          'Verificación de linderos, cotas y polígonos operativos en CTM12.',
          'Plan de trabajo de campo optimizado para exploración o actualización.',
        ],
      },
      {
        numero: '02',
        titulo: 'Cartografía Geológica de Superficie y Levantamiento con Dron',
        resumen:
          'Ejecutamos mapeo litológico y estructural en campo complementado con vuelos fotogramétricos de alta resolución para capturar taludes, bermas, patios de acopio y escombreras con trazabilidad.',
        entregables: [
          'Ortomosaico RGB y DEM de frentes activos y zonas de expansión.',
          'Mapa geológico-estructural con estaciones de campo georreferenciadas.',
          'Base unificada para seguimiento de avances y control de botaderos.',
        ],
      },
      {
        numero: '03',
        titulo: 'Modelamiento Geológico 3D y Volumetría de Precisión',
        resumen:
          'Construimos superficies DTM, mallas tridimensionales y modelos geológicos 3D (LeapFrog / Agisoft) para calcular volúmenes reales de extracción, estéril y acopios con respaldo verificable.',
        entregables: [
          'Modelo tridimensional de frentes de explotación y unidades litológicas.',
          'Cuadro comparativo de volúmenes extraídos, estéril y reservas remanentes.',
          'Secciones transversales y longitudinales listas para sustentación técnica.',
        ],
      },
      {
        numero: '04',
        titulo: 'Geotecnia Operativa, Estabilidad de Taludes y Diseño Minero',
        resumen:
          'Evaluamos geometría de bancos, drenaje de escorrentía y condiciones geomecánicas para proponer ángulos de talud, bermas y secuencias de explotación seguras y rentables.',
        entregables: [
          'Planos de diseño minero por fases, bancos, vías internas y drenajes.',
          'Recomendaciones geotécnicas y monitoreo de deformaciones superficiales.',
          'Integración de medidas de estabilidad con el Plan de Cierre progresivo.',
        ],
      },
      {
        numero: '05',
        titulo: 'Estructuración del PTO y Soporte Geométrico al Estándar ECRR',
        resumen:
          'Empaquetamos memorias, anexos cartográficos y reconciliación de recursos y reservas articulados con la Resolución 100 de 2020 y la base SIG de tu instrumento ambiental.',
        entregables: [
          'Documento técnico de PTO o modificación con anexos en CTM12.',
          'Soporte cartográfico y volumétrico para estimación bajo Estándar ECRR.',
          'Paquete de respuesta técnica ante requerimientos de la ANM.',
        ],
      },
    ],
    diferenciadorEtiqueta: 'Rigor Técnico-Operativo',
    diferenciadorTitulo: 'Un solo gemelo digital para operación, ANM y autoridad ambiental',
    diferenciadorDescripcion:
      'El error más costoso en minería ocurre cuando el plano del PTO no coincide con la topografía real de campo ni con la GDB ambiental. Nuestro flujo elimina esa brecha.',
    diferenciadorTarjetas: [
      {
        titulo: '1. Control Volumétrico Auditable',
        descripcion:
          'Comparaciones multitemporales exactas entre vuelos sucesivos para sustentar regalías, producción real y reconciliación anual de reservas.',
      },
      {
        titulo: '2. Integración LeapFrog + SIG CTM12',
        descripcion:
          'La geometría 3D del yacimiento conversa directamente con el sistema oficial MAGNA-SIRGAS Origen Nacional (EPSG:9377) exigido en Colombia.',
      },
      {
        titulo: '3. Sinergia con EIA, PMA y Servidumbres',
        descripcion:
          'El mismo levantamiento con dron y modelo de terreno alimenta tu Plan de Manejo Ambiental, diseño de drenajes y expediente predial.',
      },
    ],
    comparativa: {
      etiqueta: 'Mitigación de Requerimientos',
      titulo: 'Topografía Tradicional vs. Gemelo Digital + PTO Mapzy',
      columnaAntes: 'Enfoque tradicional',
      columnaMapzy: 'Enfoque Mapzy 3D',
      filas: [
        {
          factor: 'Cobertura de frentes',
          antes: 'Puntos dispersos y zonas inaccesibles sin medir',
          mapzy: 'Nube densa continua (240 pts/m²) y malla 3D completa',
        },
        {
          factor: 'Volumetría y reservas',
          antes: 'Estimaciones manuales difíciles de auditar',
          mapzy: 'Cálculo digital trazable sobre DTM de alta resolución',
        },
        {
          factor: 'Coherencia PTO / PMA',
          antes: 'Planos aislados en distintos sistemas de coordenadas',
          mapzy: 'Base única en MAGNA-SIRGAS Origen Nacional CTM12',
        },
        {
          factor: 'Requerimientos ANM',
          antes: 'Reprocesos y retrasos por inconsistencias gráficas',
          mapzy: 'Soporte técnico-geométrico listo para ECRR y revisión',
        },
      ],
    },
    faqs: [
      {
        pregunta: '¿Qué exige la Resolución 100 de 2020 de la ANM para el reporte de recursos y reservas?',
        respuesta:
          'La Resolución 100 de 2020 adopta el Estándar Colombiano para el Reporte Público de Resultados de Exploración, Recursos y Reservas Minerales (ECRR). Exige sustento técnico verificable, trazabilidad de la información geológica y topográfica y estimaciones avaladas por una Persona Competente según el estado del título.',
      },
      {
        pregunta: '¿Cada cuánto conviene hacer vuelos fotogramétricos para control de PTO y regalías?',
        respuesta:
          'En canteras y explotaciones a cielo abierto se recomienda un levantamiento semestral o anual —y trimestral en frentes de alto movimiento— para reconciliar volúmenes extraídos, validar estabilidad de taludes y evitar desviaciones frente al diseño aprobado.',
      },
      {
        pregunta: '¿Sirve el mismo vuelo con dron para el PTO y para el Plan de Manejo Ambiental (PMA)?',
        respuesta:
          'Sí. Al capturar el ortomosaico y el DEM en MAGNA-SIRGAS Origen Nacional (CTM12), esa misma base cartográfica respalda el cálculo volumétrico minero, el diseño de obras de drenaje y control de erosión, y la zonificación de manejo ambiental.',
      },
      {
        pregunta: '¿Mapzy apoya la atención de requerimientos técnicos emitidos por la ANM?',
        respuesta:
          'Sí. Estructuramos respuestas técnicas puntuales, actualizaciones cartográficas en CTM12, recálculos de reservas, planos de diseño de bancos y soportes geométricos requeridos durante la evaluación o fiscalización del título.',
      },
    ],
    articuloRelacionado: {
      href: '/articulos/pto-minero-fotogrametria-dron-modelado-3d-colombia',
      label: 'Leer guía completa de PTO + Dron 3D',
      texto: '¿Quieres profundizar en cómo se articula el PTO con fotogrametría y modelado 3D?',
    },
    ctaTitulo: '¿Necesitas estructurar o actualizar tu PTO o modelo 3D minero?',
    ctaDescripcion:
      'Compártenos el polígono del título (KML/KMZ/SHP) o el municipio de operación y te enviamos el alcance técnico y cronograma.',
  },
  {
    slug: 'gestion-ambiental',
    titulo: 'Gestión Ambiental, EIA (MGEPEA 2026) y Licencia LASolar',
    tituloCorto: 'Gestión Ambiental',
    metaTitle: 'EIA (Resolución 0940 de 2026), PMA y Licencia LASolar | Mapzy Colombia',
    metaDescription:
      'Consultoría ambiental especializada ante ANLA y CAR en Colombia: Estudios de Impacto Ambiental (EIA MGEPEA 2026), DAA, Planes de Manejo Ambiental (PMA), Licencia Ambiental Solar (LASolar Decreto 1033 de 2025), ICA e inventarios GEI.',
    keywords: [
      'Estudio de Impacto Ambiental EIA Colombia 2026',
      'Resolución 0940 de 2026 MGEPEA',
      'Licencia Ambiental Solar LASolar Decreto 1033 de 2025',
      'Plan de Manejo Ambiental PMA ANLA CAR',
      'Informe de Cumplimiento Ambiental ICA',
      'inventario GEI estudios ambientales Colombia',
    ],
    badge: 'MGEPEA Res. 0940/2026 · LASolar Decreto 1033/2025',
    heroSubtitulo:
      'Acompañamos proyectos mineros, solares y de infraestructura ante la ANLA y las CAR con Estudios de Impacto Ambiental (EIA), Planes de Manejo Ambiental (PMA), inventarios GEI y licenciamiento solar con cartografía SIG auditable.',
    videoSources: ['/videos/servicio-ambiental.mp4', '/videos/drone-valle-aluvial.mp4'],
    posterSrc: '/videos/servicio-ambiental-poster.jpg',
    whatsappMensaje:
      'Hola Mapzy, necesito asesoría en Gestión Ambiental (EIA Res. 0940/2026, PMA, ICA o Licencia Ambiental Solar LASolar).',
    metricasBanda: [
      { valor: 'Res. 0940', etiqueta: 'Alineación total con la nueva MGEPEA 2026' },
      { valor: 'LASolar', etiqueta: 'Ruta especializada 10–100 MW (Dec. 1033/2025)' },
      { valor: '18 Meses', etiqueta: 'Análisis del régimen de transición 2018 → 2026' },
      { valor: 'GDB MAG', etiqueta: 'Cartografía conforme a Res. 2182/2016 ANLA' },
    ],
    etapasTitulo: 'Ingeniería ambiental rigurosa para viabilizar proyectos sin sobrecostos',
    etapasSubtitulo:
      'Sustentamos cada ficha de manejo, área de influencia y estimación de gases de efecto invernadero sobre cartografía real de campo y normativa colombiana vigente.',
    etapas: [
      {
        numero: '01',
        titulo: 'Tamizaje Normativo, Autoridad Competente y Viabilidad Territorial',
        resumen:
          'Definimos si tu proyecto tramita ante ANLA o CAR, verificamos régimen de transición (Res. 0940 de 2026 vs. Res. 1402 de 2018) y ejecutamos cruces tempranos de restricciones ambientales.',
        entregables: [
          'Concepto técnico de competencia (ANLA / CAR) y ruta de trámite.',
          'Cruce preliminar de áreas protegidas, páramos, Ley 2ª, RUNAP y POMCA.',
          'Cronograma de línea base, permisos menores y participación.',
        ],
      },
      {
        numero: '02',
        titulo: 'Línea Base Abiótica, Biótica y Socioeconómica con Soporte Dron',
        resumen:
          'Levantamos coberturas CORINE Land Cover, inventarios forestales al 100 %, caracterización hídrica y delimitación de unidades de análisis SIG sobre imágenes de alta resolución.',
        entregables: [
          'Caracterización abiótica, biótica y socioeconómica por unidad de análisis.',
          'Cartografía de coberturas de la tierra, rondas hídricas y zonificación ambiental.',
          'Insumos técnicos para concesiones de aguas, ocupación de cauces y vertimientos.',
        ],
      },
      {
        numero: '03',
        titulo: 'Evaluación de Impactos, Inventario GEI y Debida Diligencia',
        resumen:
          'Modelamos escenarios de impacto con y sin proyecto incorporando los ejes exigidos por la MGEPEA 2026: cuantificación de Gases de Efecto Invernadero (GEI), riesgo climático y enfoque de derechos humanos.',
        entregables: [
          'Matriz de evaluación de impactos y delimitación definitiva del área de influencia.',
          'Estimación de emisiones de GEI y medidas de adaptación/mitigación climática.',
          'Componente de debida diligencia socioambiental e indicadores de seguimiento.',
        ],
      },
      {
        numero: '04',
        titulo: 'Estructuración de PMA, Compensaciones y Plan de Cierre',
        resumen:
          'Diseñamos fichas verificables de manejo ambiental, seguimiento y monitoreo, planes de contingencia, esquemas de compensación biótica y cierre progresivo orientados a cumplimiento real en obra.',
        entregables: [
          'Fichas del Plan de Manejo Ambiental (PMA) con metas e indicadores medibles.',
          'Plan de Seguimiento y Monitoreo + Plan de Gestión del Riesgo.',
          'Estructura del Plan de Compensación e Inversión Forzosa de no menos del 1 %.',
        ],
      },
      {
        numero: '05',
        titulo: 'GDB Oficial ANLA, Radicación e Informes ICA',
        resumen:
          'Consolidamos la Geodatabase bajo el Modelo de Almacenamiento Geográfico (Res. 2182 de 2016) en CTM12, acompañamos la radicación y ejecutamos el seguimiento mediante Informes de Cumplimiento Ambiental (ICA).',
        entregables: [
          'GDB validada topológicamente y mapas temáticos en CTM12 (EPSG:9377).',
          'Documento final de EIA, DAA o modificación de licencia listo para radicación.',
          'Acompañamiento en requerimientos técnicos, ICA y auditorías ambientales.',
        ],
      },
    ],
    diferenciadorEtiqueta: 'Sostenibilidad con Rigor de Ingeniería',
    diferenciadorTitulo: 'Desarrollo productivo y cumplimiento ambiental sobre datos reales',
    diferenciadorDescripcion:
      'El deterioro ambiental casi nunca nace de desarrollar un proyecto; casi siempre nace de diseñarlo a ciegas. Convertimos la licencia ambiental en una hoja de ruta técnica clara.',
    diferenciadorTarjetas: [
      {
        titulo: '1. Enfoque MGEPEA 2026',
        descripcion:
          'Actualizamos desde el día uno tus términos de referencia a la Resolución 0940 de 2026 para evitar devoluciones por falta de GEI o unidades de análisis SIG.',
      },
      {
        titulo: '2. Ruta Acelerada LASolar',
        descripcion:
          'Validación predial y de áreas transformadas (CORINE Land Cover) antes de firmar opción de compra en parques solares de 10 a 100 MW.',
      },
      {
        titulo: '3. Cartografía sin Fricciones',
        descripcion:
          'Validación topológica y de dominios en la GDB para que la autoridad evalúe el fondo técnico de tu proyecto y no pierda meses en errores de forma.',
      },
    ],
    comparativa: {
      etiqueta: 'Actualización Normativa 2026',
      titulo: 'EIA Tradicional (2018) vs. Estructuración Mapzy (2026)',
      columnaAntes: 'Metodología anterior (Res. 1402/2018)',
      columnaMapzy: 'Estándar Mapzy (Res. 0940/2026)',
      filas: [
        {
          factor: 'Cambio climático',
          antes: 'Mención cualitativa sin inventario obligatorio',
          mapzy: 'Cuantificación GEI y gestión climática integrada',
        },
        {
          factor: 'Derechos humanos',
          antes: 'Enfoque social general',
          mapzy: 'Debida diligencia transversal documentada',
        },
        {
          factor: 'Área de influencia',
          antes: 'Polígonos envolventes amplios',
          mapzy: 'Unidades de análisis reales sustentadas en SIG/dron',
        },
        {
          factor: 'Parques solares',
          antes: 'Trámite ordinario extenso sin filtro predial',
          mapzy: 'Tamizaje previo + ruta LASolar (Dec. 1033/2025)',
        },
      ],
    },
    faqs: [
      {
        pregunta: '¿Qué cambió con la Resolución 0940 de 2026 (MGEPEA) frente a la Resolución 1402 de 2018?',
        respuesta:
          'La Resolución 0940 de 2026 actualiza la Metodología General para la Elaboración y Presentación de Estudios Ambientales, incorporando obligatoriamente inventario de GEI y gestión climática, debida diligencia en derechos humanos y delimitación del área de influencia por unidades de análisis reales con cartografía SIG estricta.',
      },
      {
        pregunta: '¿Puedo aplicar al régimen de transición si mi estudio comenzó antes de julio de 2026?',
        respuesta:
          'Sí, siempre que se acredite el inicio efectivo del estudio conforme a las reglas y plazos del régimen de transición de 18 meses previsto en la norma. En la etapa 01 revisamos la documentación para elegir la ruta jurídicamente más segura.',
      },
      {
        pregunta: '¿Qué proyectos solares aplican a la Licencia Ambiental Solar (LASolar)?',
        respuesta:
          'El Decreto 1033 de 2025 reglamenta la ruta LASolar ante la ANLA para proyectos de generación solar entre 10 y 100 MW que cumplan requisitos estrictos de localización en áreas transformadas, distancias y no traslape con áreas protegidas o determinantes ambientales excluyentes.',
      },
      {
        pregunta: '¿También atienden trámites y PMA ante Corporaciones Autónomas Regionales (CAR)?',
        respuesta:
          'Sí. Estructuramos PMA, EIA, modificaciones de licencia, concesiones de aguas, ocupación de cauces, aprovechamiento forestal e Informes de Cumplimiento Ambiental (ICA) ante la ANLA y las distintas CAR del país.',
      },
    ],
    articuloRelacionado: {
      href: '/articulos/lineamientos-estudios-ambientales-2026',
      label: 'Leer análisis completo de la Resolución 0940 de 2026',
      texto: 'Consulta la comparativa detallada 2018 vs. 2026 y la guía de proyectos LASolar.',
    },
    herramientasRelacionadas: [
      { href: '/articulos/proyectos-paneles-solares-licencia-ambiental-colombia', label: 'Guía LASolar (10–100 MW)' },
      { href: '/herramientas/matriz-exclusion', label: 'Matriz de Exclusión Territorial' },
    ],
    ctaTitulo: '¿Vas a radicar un EIA, PMA o parque solar en Colombia?',
    ctaDescripcion:
      'Compártenos el área del proyecto (KML/KMZ/SHP) y realizamos un tamizaje normativo y de exclusiones para dimensionar tu estudio.',
  },
  {
    slug: 'tecnologia-sig-fotogrametria',
    titulo: 'Fotogrametría con Dron, Cartografía CTM12 y Tecnología SIG',
    tituloCorto: 'Tecnología SIG & Dron',
    metaTitle: 'Fotogrametría con Dron, Cartografía CTM12 y GDB ANLA | Mapzy Colombia',
    metaDescription:
      'Levantamientos fotogramétricos con dron, ortomosaicos de alta resolución (1.54 cm/px), DEM/MDT, nubes de puntos densas, cartografía oficial MAGNA-SIRGAS Origen Nacional CTM12 (EPSG:9377) y GDB ANLA (Res. 2182/2016) en Colombia.',
    keywords: [
      'fotogrametría con dron Colombia',
      'cartografía oficial CTM12 EPSG 9377',
      'GDB ANLA Resolución 2182 de 2016',
      'ortomosaico alta resolución Agisoft',
      'modelo digital de elevación DEM MDT',
      'Resolución IGAC 471 de 2020',
    ],
    badge: 'Agisoft Metashape · CTM12 (EPSG:9377) · GDB ANLA',
    heroSubtitulo:
      'Transformamos capturas aéreas con dron y datos de campo en inteligencia espacial verificable: ortomosaicos centimétricos, modelos digitales de elevación (DEM/MDT), nubes de puntos densas y Geodatabases oficiales listas para radicación ante IGAC, ANLA y ANM.',
    videoSources: ['/videos/servicio-sig.mp4', '/videos/drone-cenital-rio.mp4'],
    posterSrc: '/videos/servicio-sig-poster.jpg',
    whatsappMensaje:
      'Hola Mapzy, quiero cotizar un levantamiento de Fotogrametría con Dron, cartografía CTM12 o estructuración de GDB ANLA/ANM.',
    metricasBanda: [
      { valor: '1.54 cm/px', etiqueta: 'Resolución real de ortomosaico (GSD)' },
      { valor: '6.46 cm/px', etiqueta: 'Resolución de Modelo Digital de Elevación' },
      { valor: '0.64 px', etiqueta: 'Error de reproyección subpíxel verificado' },
      { valor: '100 %', etiqueta: 'Tasa de alineación (189 / 189 cámaras)' },
    ],
    etapasTitulo: 'Flujo fotogramétrico y SIG con trazabilidad de calidad',
    etapasSubtitulo:
      'Entregamos datos crudos, modelos procesados, reportes de precisión y bases espaciales conformes a las resoluciones vigentes del IGAC y la ANLA.',
    etapas: [
      {
        numero: '01',
        titulo: 'Planificación de Misión Aérea y Control Geodésico',
        resumen:
          'Diseñamos la grilla de vuelo con traslapes longitudinal y transversal adecuados al relieve, definimos la altura de captura según el GSD objetivo y verificamos el marco de referencia oficial.',
        entregables: [
          'Plan de vuelo optimizado por topografía, obstáculos y espacio aéreo.',
          'Especificación de GSD objetivo y estrategia de puntos de control en tierra.',
          'Verificación de datum y proyección MAGNA-SIRGAS Origen Nacional (CTM12).',
        ],
      },
      {
        numero: '02',
        titulo: 'Captura Fotogramétrica con Dron y Registro Multiespectral/RGB',
        resumen:
          'Ejecutamos la operación aérea en campo bajo estándares de seguridad, capturando series fotográficas con alta redundancia sobre canteras, corredores viales, cuencas y predios rurales.',
        entregables: [
          'Banco organizado de imágenes aéreas con metadatos EXIF y cobertura verificada.',
          'Inspección visual de campo y video aéreo 4K de contexto operativo.',
          'Verificación inmediata de cobertura en sitio antes de cerrar comisión.',
        ],
      },
      {
        numero: '03',
        titulo: 'Procesamiento Agisoft Metashape: Nube Densa, Malla 3D y DEM',
        resumen:
          'Procesamos la fotogrametría generando tie points, nubes densas clasificables, mallas tridimensionales texturizadas, ortomosaicos GeoTIFF y Modelos Digitales de Elevación (DEM/MDT).',
        entregables: [
          'Ortomosaico georreferenciado (GeoTIFF) y DEM/MDT listo para CAD y SIG.',
          'Nube de puntos densa y malla 3D texturizada para análisis de relieve.',
          'Reporte técnico de procesamiento con métricas de calibración y reproyección.',
        ],
      },
      {
        numero: '04',
        titulo: 'Estructuración Cartográfica CTM12 y Geodatabase (GDB ANLA / ANM)',
        resumen:
          'Migramos y validamos capas vectoriales y ráster en el sistema oficial Origen Nacional (EPSG:9377, Res. IGAC 471 de 2020) y bajo el Modelo de Almacenamiento Geográfico (Res. 2182 de 2016).',
        entregables: [
          'GDB validada en topología, dominios, atributos y metadatos oficiales.',
          'Salidas gráficas en PDF/DWG con grillas, rótulos y escalas normativas.',
          'Trazabilidad de reproyecciones desde MAGNA orígenes antiguos hacia CTM12.',
        ],
      },
      {
        numero: '05',
        titulo: 'Visores Web Geográficos, Curvas de Nivel y Entrega en Nube',
        resumen:
          'Publicamos entregables ligeros y organizados en la nube para descarga inmediata por tu equipo de ingeniería, topografía o jurídico, sin depender de archivos corruptos ni versiones perdidas.',
        entregables: [
          'Curvas de nivel, mapas de pendientes, sombreado (Hillshade) y drenajes.',
          'Carpeta organizada en Google Drive con control de versiones e insumos GIS.',
          'Soporte para publicación en visores interactivos web o portales de seguimiento.',
        ],
      },
    ],
    diferenciadorEtiqueta: 'Precisión Verificable',
    diferenciadorTitulo: 'Métricas reales de procesamiento, no promesas genéricas',
    diferenciadorDescripcion:
      'Cada levantamiento entrega su propio reporte formal de calidad fotogramétrica y cumple con la normativa cartográfica colombiana.',
    diferenciadorTarjetas: [
      {
        titulo: '1. Estándar IGAC CTM12',
        descripcion:
          'Producción nativa en MAGNA-SIRGAS Origen Nacional (EPSG:9377) evitando desplazamientos al cruzar capas con IGAC, ANM, ANLA o UPME.',
      },
      {
        titulo: '2. GDB Libre de Errores de Forma',
        descripcion:
          'Validación rigurosa de topología, dominios, códigos y metadatos para pasar el primer filtro técnico de las autoridades.',
      },
      {
        titulo: '3. Datos Listos para Ingeniería',
        descripcion:
          'Compatibilidad directa con QGIS, ArcGIS Pro, AutoCAD Civil 3D y LeapFrog para que tus ingenieros trabajen sin convertir archivos.',
      },
    ],
    comparativa: {
      etiqueta: 'Calidad Cartográfica',
      titulo: 'Insumos Satelitales Genéricos vs. Fotogrametría & SIG Mapzy',
      columnaAntes: 'Cartografía básica / satélite libre',
      columnaMapzy: 'Captura Dron + SIG Mapzy',
      filas: [
        {
          factor: 'Resolución espacial',
          antes: '5 m – 30 m/px (SRTM / Sentinel)',
          mapzy: '1.54 cm/px ortomosaico · 6.46 cm/px DEM',
        },
        {
          factor: 'Actualidad del terreno',
          antes: 'Imágenes de meses o años atrás con nubes',
          mapzy: 'Captura del día exacto sin nubosidad bajo copa',
        },
        {
          factor: 'Proyección oficial',
          antes: 'Mezcla de WGS84 y orígenes Gauss-Krüger',
          mapzy: 'Unificado en CTM12 (EPSG:9377) / GDB ANLA',
        },
        {
          factor: 'Respaldo de precisión',
          antes: 'Sin reporte de error ni control en tierra',
          mapzy: 'Reporte formal Agisoft con error subpíxel',
        },
      ],
    },
    faqs: [
      {
        pregunta: '¿Qué es CTM12 (EPSG:9377) y por qué es obligatorio en Colombia?',
        respuesta:
          'Es la proyección cartográfica única de Origen Nacional adoptada por el IGAC mediante la Resolución 471 de 2020 (y sus actualizaciones). Reemplaza los antiguos seis orígenes Gauss-Krüger y garantiza que proyectos en todo el país encajen sin saltos geométricos ante IGAC, ANLA, ANM y municipios.',
      },
      {
        pregunta: '¿En qué formatos entregan los resultados del vuelo fotogramétrico?',
        respuesta:
          'Entregamos ortomosaico en GeoTIFF, Modelos Digitales de Elevación (DEM/MDT), nube de puntos (.LAS/.LAZ), curvas de nivel (.DWG/.SHP), malla 3D texturizada cuando se requiere, KML/KMZ de visualización rápida y el reporte de procesamiento.',
      },
      {
        pregunta: '¿Pueden estructurar o corregir una GDB rechazada por la ANLA o una CAR?',
        respuesta:
          'Sí. Auditamos geometrías, topología, tablas de atributos, dominios, nomenclatura y metadatos frente al Modelo de Almacenamiento Geográfico (Resolución 2182 de 2016) para subsanar observaciones y dejarla lista para validación.',
      },
      {
        pregunta: '¿Los proyectos de dron incluyen confidencialidad sobre la ubicación del cliente?',
        respuesta:
          'Sí. Todos los insumos se entregan de forma privada y nunca publicamos coordenadas sensibles, nombres de predios ni datos de clientes sin autorización expresa.',
      },
    ],
    articuloRelacionado: {
      href: '/articulos/cartografia-ctm12-gdb-anla-anm-colombia',
      label: 'Leer guía técnica de CTM12 y GDB ANLA / ANM',
      texto: 'Revisa los errores más frecuentes al radicar cartografía y GDB ante autoridades en Colombia.',
    },
    incluirComparativoOrthoDem: true,
    ctaTitulo: '¿Necesitas volar un predio, modelar en 3D o validar tu GDB?',
    ctaDescripcion:
      'Sube tu polígono KML/KMZ/SHP y te preparamos una cotización ajustada a hectáreas, relieve y nivel de precisión requerido.',
  },
  {
    slug: 'ordenamiento-territorial',
    titulo: 'Ordenamiento Territorial (POT/PBOT/EOT) y Gestión del Riesgo',
    tituloCorto: 'Ordenamiento & Riesgo',
    metaTitle: 'Ordenamiento Territorial (POT/PBOT/EOT) y Ley 1523 | Mapzy Colombia',
    metaDescription:
      'Consultoría técnica en ordenamiento territorial (POT, PBOT, EOT), estudios básicos y detallados de amenazas, vulnerabilidad y riesgo (Ley 1523 de 2012 y Decreto 1077 de 2015), PMGRD/EMRE, determinantes POMCA y matriz de exclusiones en Colombia.',
    keywords: [
      'ordenamiento territorial POT PBOT EOT Colombia',
      'estudios de riesgo Ley 1523 de 2012',
      'Decreto 1077 de 2015 gestión del riesgo',
      'determinantes ambientales POMCA Colombia',
      'PMGRD EMRE actualización municipal',
      'viabilidad territorial matriz de exclusión',
    ],
    badge: 'POT / PBOT / EOT · Ley 1523 de 2012 · POMCA',
    heroSubtitulo:
      'Acompañamos a municipios, consultoras y desarrolladores en la planificación del suelo y la evaluación de amenazas, vulnerabilidad y riesgo, articulando determinantes ambientales (POMCA, RUNAP, páramos, Ley 2ª) con cartografía oficial CTM12.',
    videoSources: ['/videos/servicio-ordenamiento.mp4', '/videos/servicios-bg.mp4'],
    posterSrc: '/videos/servicio-ordenamiento-poster.jpg',
    whatsappMensaje:
      'Hola Mapzy, necesito asesoría en Ordenamiento Territorial (POT/PBOT/EOT), estudios de riesgo (Ley 1523) o viabilidad territorial.',
    metricasBanda: [
      { valor: 'Ley 1523', etiqueta: 'Marco de gestión del riesgo y Decreto 1077/2015' },
      { valor: 'POMCA', etiqueta: 'Incorporación rigurosa de determinantes ambientales' },
      { valor: 'CTM12', etiqueta: 'Cartografía base y temática municipal unificada' },
      { valor: '2 Apps', etiqueta: 'Matriz de Exclusión y Monitor GeoRisk integrados' },
    ],
    etapasTitulo: 'Planificación territorial basada en evidencia física y normativa',
    etapasSubtitulo:
      'Convertimos capas geográficas dispersas en decisiones claras de uso del suelo, expansión urbana, mitigación de amenazas y viabilidad de inversión.',
    etapas: [
      {
        numero: '01',
        titulo: 'Diagnóstico Territorial y Compilación de Determinantes Superiores',
        resumen:
          'Consolidamos los insumos oficiales (IGAC, SGC, IDEAM, CAR, DANE) y verificamos las determinantes ambientales de superior jerarquía (POMCA, áreas protegidas, rondas hídricas y suelos de protección).',
        entregables: [
          'Matriz de determinantes ambientales y restricciones legales vigentes.',
          'Inventario y estandarización de cartografía municipal en CTM12.',
          'Análisis de brechas del instrumento vigente (POT/PBOT/EOT o PMGRD).',
        ],
      },
      {
        numero: '02',
        titulo: 'Evaluación Básica y Detallada de Amenazas (Movimientos en Masa e Inundación)',
        resumen:
          'Integramos geología, geomorfología, pendientes derivadas de DEM, coberturas e información histórica para zonificar escenarios de amenaza por fenómenos naturales en áreas urbanas y rurales.',
        entregables: [
          'Mapas temáticos de amenaza (baja, media, alta) y condiciones de riesgo.',
          'Análisis de exposición de vivienda, vías y equipamiento crítico.',
          'Soporte para estudios básicos y lineamientos de estudios detallados (Dec. 1077/2015).',
        ],
      },
      {
        numero: '03',
        titulo: 'Zonificación Ecológica, Clasificación del Suelo y Capacidad de Soporte',
        resumen:
          'Evaluamos aptitud, uso actual frente a uso potencial y conflictos de uso del suelo para sustentar perímetros urbanos, zonas de expansión, corredores suburbanos y suelos de protección.',
        entregables: [
          'Cartografía de clasificación del suelo y zonas de protección ambiental.',
          'Evaluación de capacidad de soporte y conflictos de uso agropecuario/urbano.',
          'Insumos técnicos para concertación ante CAR y Consejo Territorial.',
        ],
      },
      {
        numero: '04',
        titulo: 'Formulación de PMGRD, EMRE y Componente Programático',
        resumen:
          'Estructuramos escenarios priorizados de riesgo, acciones de conocimiento y reducción del riesgo, estrategias de respuesta a emergencias (EMRE) e indicadores de seguimiento financiero.',
        entregables: [
          'Fichas de escenarios de riesgo y cartera de medidas de intervención.',
          'Protocolos operativos alineados a la guía metodológica UNGRD.',
          'Matriz programática con fuentes de financiación e indicadores.',
        ],
      },
      {
        numero: '05',
        titulo: 'Geodatabase Municipal, Memoria Técnica y Socialización',
        resumen:
          'Entregamos la Geodatabase completa, atlas cartográfico imprimible y documentos técnicos listos para mesas de concertación ambiental, revisión del concejo y consulta ciudadana.',
        entregables: [
          'GDB municipal estructurada y mapas de salida en formatos PDF/SHP.',
          'Documento técnico de soporte (DTS) con trazabilidad normativa.',
          'Piezas cartográficas ejecutivas para socialización comunitaria y técnica.',
        ],
      },
    ],
    diferenciadorEtiqueta: 'Territorio sin Puntos Ciegos',
    diferenciadorTitulo: 'Decisiones de suelo y riesgo sustentadas en SIG real',
    diferenciadorDescripcion:
      'Alineamos la realidad física del terreno con el Decreto 1077 de 2015 y la Ley 1523 de 2012 para evitar proyectos bloqueados por rondas hídricas, suelos de protección o amenazas no previstas.',
    diferenciadorTarjetas: [
      {
        titulo: '1. Filtro Temprano de Vetos',
        descripcion:
          'Cruce instantáneo contra páramos, RUNAP, reservas forestales Ley 2ª, comunidades étnicas y zonificación POMCA antes de invertir.',
      },
      {
        titulo: '2. Base Topográfica con Dron',
        descripcion:
          'Cuando la escala 1:25.000 no alcanza en zonas críticas urbanas o suburbanas, reforzamos el análisis con DEM de alta resolución.',
      },
      {
        titulo: '3. Herramientas Abiertas Propias',
        descripcion:
          'Ponemos a disposición pública nuestra Matriz de Exclusión Geoespacial y el monitor GeoRisk Colombia para tamizaje inicial.',
      },
    ],
    comparativa: {
      etiqueta: 'Blindaje en Planeación',
      titulo: 'Revisión Documental Aislada vs. Ordenamiento SIG Mapzy',
      columnaAntes: 'Enfoque tradicional',
      columnaMapzy: 'Enfoque Mapzy SIG',
      filas: [
        {
          factor: 'Escala de análisis',
          antes: 'Mapas generales desactualizados en distintos datums',
          mapzy: 'Capas oficiales depuradas en CTM12 + apoyo DEM dron',
        },
        {
          factor: 'Determinantes POMCA',
          antes: 'Revisiones parciales propensas a objeción de la CAR',
          mapzy: 'Cruce exhaustivo de jerarquías y suelos de protección',
        },
        {
          factor: 'Gestión del riesgo',
          antes: 'Zonificación genérica sin articulación programática',
          mapzy: 'Análisis Ley 1523 / Dec. 1077 con cartera de acciones',
        },
        {
          factor: 'Toma de decisiones',
          antes: 'PDFs extensos difíciles de consultar por actores',
          mapzy: 'GDB limpia, mapas claros y herramientas interactivas',
        },
      ],
    },
    faqs: [
      {
        pregunta: '¿Qué exige el Decreto 1077 de 2015 al revisar o modificar un POT, PBOT o EOT?',
        respuesta:
          'Exige incorporar de manera obligatoria los estudios básicos de amenaza (movimientos en masa, inundaciones y avenidas torrenciales) y delimitar las áreas con condición de amenaza y de riesgo que requerirán estudios detallados antes de autorizar desarrollo urbano o expansión.',
      },
      {
        pregunta: '¿Cómo se relacionan el POMCA y el ordenamiento municipal o un proyecto privado?',
        respuesta:
          'El Plan de Ordenación y Manejo de la Cuenca Hidrográfica (POMCA) es una determinante ambiental de superior jerarquía. Tanto los municipios al actualizar su POT como los titulares de proyectos productivos deben respetar sus categorías de conservación y uso múltiple.',
      },
      {
        pregunta: '¿También atienden a empresas privadas que evalúan lotes o predios antes de comprar?',
        respuesta:
          'Sí. Realizamos análisis rápidos de viabilidad territorial (debida diligencia ambiental y urbanística) para verificar si un predio tiene vetos por páramo, Ley 2ª, RUNAP, rondas hídricas o incompatibilidad con el POT/EOT vigente.',
      },
      {
        pregunta: '¿Qué herramientas gratuitas de Mapzy puedo usar antes de cotizar?',
        respuesta:
          'Puedes usar directamente nuestra Matriz de Exclusión Geoespacial para tamizar restricciones normativas y el monitor GeoRisk Colombia para explorar sismicidad reciente y vulnerabilidad en corredores viales.',
      },
    ],
    articuloRelacionado: {
      href: '/articulos/viabilidad-territorial-vetos-ambientales-colombia',
      label: 'Leer guía de vetos ambientales y viabilidad territorial',
      texto: 'Conoce cómo identificar páramos, RUNAP, Ley 2ª y POMCA antes de comprometer capital.',
    },
    herramientasRelacionadas: [
      { href: '/herramientas/matriz-exclusion', label: 'Matriz de Exclusión Geoespacial' },
      { href: '/herramientas/geo-risk', label: 'GeoRisk Colombia Monitor' },
      { href: '/articulos/sgr-andino', label: 'Guía SGR Andino (Ley 1523)' },
    ],
    ctaTitulo: '¿Necesitas soporte técnico en POT/PBOT/EOT, riesgo o viabilidad predial?',
    ctaDescripcion:
      'Envíanos el municipio o el polígono del área de estudio y definimos el alcance cartográfico, normativo y el cronograma.',
  },
];

export function getServicioBySlug(slug: string): ServicioLanding | undefined {
  return SERVICIOS_LANDING.find((s) => s.slug === slug);
}
