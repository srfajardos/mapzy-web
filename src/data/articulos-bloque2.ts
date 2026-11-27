import type { ArticuloEditorial } from './articulos-types';

export const ARTICULOS_BLOQUE_2: ArticuloEditorial[] = [
  {
    slug: 'proyectos-paneles-solares-licencia-ambiental-colombia',
    titulo: 'Proyectos de paneles solares en Colombia: licencia ambiental LASolar, MW y viabilidad territorial',
    subtitulo: 'Decreto 1033 de 2025 (LASolar) · Ley 1715 / 2099 · UPME y ANLA',
    metaDescription:
      'Guía ambiental y territorial para granjas y parques de paneles solares en Colombia: umbrales en MW, Licencia Ambiental Solar (LASolar Decreto 1033 de 2025), áreas protegidas, UPME y fotogrametría con dron.',
    keywords: [
      'licencia ambiental paneles solares Colombia',
      'LASolar Decreto 1033 de 2025',
      'granjas solares EIA Colombia MW',
      'Ley 1715 Ley 2099 energía solar',
      'viabilidad territorial parques solares SIG',
    ],
    categoria: 'Energías Renovables · FNCER',
    fechaPublicacion: '2026-11-26',
    fechaLegible: 'Noviembre 2026',
    readTime: '8 min',
    copete:
      'La energía solar fotovoltaica dejó de ser una promesa en Colombia para convertirse en una de las líneas de inversión más dinámicas del país. Sin embargo, muchos desarrolladores descubren demasiado tarde que un buen índice de radiación solar no sirve de nada si el predio tiene conflictos con el POT, drenajes mal modelados, restricciones en áreas protegidas o servidumbres de conexión sin resolver.',
    citaDestacada: {
      texto:
        'Con el Decreto 1033 de 2025, Colombia adoptó la Licencia Ambiental Solar con Diseño Optimizado (LASolar) ante la ANLA para proyectos fotovoltaicos entre 10 MW y 100 MW —incluyendo líneas de conexión hasta 220 kV—, diseñada para reducir hasta en un 70% los tiempos de evaluación cuando se cumplen criterios estrictos de localización.',
      fuente: 'Decreto 1033 de 2025 · Ministerio de Ambiente y ANLA',
    },
    secciones: [
      {
        id: 'umbrales-mw-licencia',
        titulo: 'Cuándo requiere licencia ambiental un proyecto de paneles solares',
        parrafos: [
          'La primera pregunta de cualquier inversionista o estructurador solar siempre gira en torno a la capacidad instalada en megavatios (MW) y al tipo de trámite ambiental que activa. En Colombia el panorama actual se organiza en tres grandes segmentos:',
        ],
        puntosClave: [
          {
            titulo: 'Autogeneración a pequeña escala (AGPE hasta 1 MW) y proyectos menores a 10 MW',
            detalle:
              'Las instalaciones sobre cubiertas y parques menores a 10 MW en zonas intervenidas no suelen requerir licencia ambiental ordinaria (sí trámites de conexión CREG 174 o permisos menores ante CAR). Atención: conceptos recientes de MinAmbiente en 2026 aclaran que si un proyecto menor a 10 MW se ubica dentro de áreas protegidas regionales como un DRMI, sí queda sujeto a licenciamiento.',
          },
          {
            titulo: 'Parques solares entre 10 MW y 100 MW (Mecanismo LASolar)',
            detalle:
              'Regulados por el Decreto 1033 de 2025 bajo competencia de la ANLA. Permite un licenciamiento acelerado siempre que el proyecto se implante en áreas previamente transformadas (verificadas con coberturas CORINE Land Cover), respete rondas y guarde distancias mínimas respecto a otros parques solares vecinos.',
          },
          {
            titulo: 'Proyectos mayores a 100 MW',
            detalle:
              'Corresponden al licenciamiento ambiental ordinario de gran escala ante la ANLA, junto con su evaluación integral de infraestructura de transmisión asociada.',
          },
        ],
      },
      {
        id: 'marco-ley-1715-upme',
        titulo: 'Ley 1715 de 2014, Ley 2099 de 2021 y el papel clave de la UPME',
        parrafos: [
          'El atractivo financiero de los proyectos solares en Colombia se apoya en las Leyes 1715 de 2014 y 2099 de 2021, que declararon las Fuentes No Convencionales de Energía Renovable (FNCER) como actividades de utilidad pública e interés social —lo que habilita mecanismos de servidumbre para líneas de evacuación— y crearon incentivos tributarios como deducción de renta, exclusión de IVA y depreciación acelerada.',
          'Para acceder a esos beneficios y conectar la planta al Sistema Interconectado Nacional (SIN), el proyecto debe articular su registro, asignación de punto de conexión y certificación técnica ante la UPME. Por eso, la viabilidad eléctrica y la viabilidad territorial tienen que evaluarse al mismo tiempo, no una después de la otra.',
        ],
      },
      {
        id: 'riesgos-territoriales-solares',
        titulo: 'Por qué el análisis SIG y los vuelos de dron definen la rentabilidad de una granja solar',
        parrafos: [
          'Un parque solar parece simple en el plano conceptual, pero ocupa decenas o cientos de hectáreas continuas. Un error en la selección del predio se traduce en sobrecostos de movimiento de tierras, inundación de inversores o imposibilidad de obtener la licencia LASolar.',
          'Desde la etapa de prefactibilidad, el cruce geoespacial permite filtrar coberturas CORINE Land Cover, pendiente del terreno, manchas de inundación, rondas hídricas, servidumbres de la línea de conexión hasta la subestación y compatibilidad de uso del suelo en el POT o EOT municipal. Luego, el vuelo fotogramétrico con dron genera el Modelo Digital de Elevación (DEM) al centímetro para optimizar el layout de mesas solares, drenajes y vías internas.',
        ],
      },
    ],
    tablaComparativa: {
      titulo: 'Hoja de ruta regulatoria según escala del proyecto solar en Colombia',
      introduccion:
        'Panorama resumido de competencias y requisitos clave según la capacidad instalada del proyecto:',
      encabezados: ['Escala (MW)', 'Trámite ambiental principal', 'Factores críticos de éxito'],
      filas: [
        {
          criterio: 'Hasta 1 MW (AGPE)',
          columnaA: 'Sin licencia ambiental en cubiertas; conexión bajo Resolución CREG 174.',
          columnaB: 'Estudio eléctrico, certificación UPME para incentivos tributarios.',
        },
        {
          criterio: '1 MW a 9.9 MW',
          columnaA: 'Permisos menores ante CAR (salvo ubicación en áreas protegidas como DRMI).',
          columnaB: 'Compatibilidad de uso del suelo POT, drenajes y servidumbre de conexión.',
        },
        {
          criterio: '10 MW a 100 MW',
          columnaA: 'Licencia Ambiental Solar (LASolar – Decreto 1033 de 2025) ante ANLA.',
          columnaB: 'Áreas transformadas CORINE, distancia a otros parques, DEM con dron y GDB.',
        },
      ],
    },
    recomendacionesCampo: [
      {
        titulo: 'Valida CORINE Land Cover y áreas protegidas antes de firmar opción de compra',
        detalle:
          'Si el predio incluye coberturas naturales sensibles o cae en un DRMI, puedes perder el acceso a la vía rápida LASolar o disparar los costos de compensación.',
      },
      {
        titulo: 'Modela drenajes y pendientes con dron antes del diseño eléctrico',
        detalle:
          'Un DEM de alta resolución revela microcuencas y zonas encharcables que no aparecen en cartografía 1:25.000, protegiendo las fundaciones y el cableado subterráneo.',
      },
      {
        titulo: 'Revisa el corredor de evacuación desde el día uno',
        detalle:
          'Muchos parques quedan listos en el predio principal pero frenados por 4 kilómetros de servidumbre de línea hasta la subestación. Mapea predios y avalúos en paralelo.',
      },
    ],
    faqs: [
      {
        pregunta: '¿A partir de cuántos MW se necesita licencia ambiental para paneles solares en Colombia?',
        respuesta:
          'Por regla general, los proyectos solares desde 10 MW requieren licencia ambiental ante la ANLA (entre 10 MW y 100 MW aplica el mecanismo optimizado LASolar del Decreto 1033 de 2025). Sin embargo, proyectos menores a 10 MW ubicados en ciertas áreas protegidas como un DRMI también pueden requerir licenciamiento ambiental.',
      },
      {
        pregunta: '¿Qué es la licencia LASolar en Colombia?',
        respuesta:
          'Es la Licencia Ambiental Solar con Diseño Optimizado creada por el Decreto 1033 de 2025 para proyectos fotovoltaicos de 10 a 100 MW ante la ANLA, que agiliza sustancialmente los tiempos de evaluación cuando se cumplen criterios estrictos de ubicación en áreas transformadas y de bajo impacto.',
      },
      {
        pregunta: '¿Qué estudios geoespaciales requiere una granja solar antes de construirse?',
        respuesta:
          'Requiere análisis de viabilidad territorial SIG (POT, RUNAP, POMCA, coberturas CORINE Land Cover), levantamiento fotogramétrico con dron y DEM de alta resolución, modelación de drenajes, estudio geotécnico y estructuración de GDB ambiental.',
      },
      {
        pregunta: '¿Puedo recibir asesoría territorial y ambiental para un proyecto solar en Colombia?',
        respuesta:
          'Sí. Mapzy acompaña a desarrolladores e inversionistas solares desde el tamizaje de predios con SIG y vuelos de dron hasta la estructuración ambiental (EIA / LASolar), gestión predial y servidumbres de conexión.',
      },
    ],
    referenciasNormativas:
      'Decreto 1033 de 2025 (LASolar), Decreto 1076 de 2015, Decreto 0852 de 2024, Ley 1715 de 2014, Ley 2099 de 2021 y Resolución CREG 174.',
    herramientaRelacionada: {
      label: 'Revisar restricciones en Matriz de Exclusión',
      href: '/herramientas/matriz-exclusion',
    },
  },
  {
    slug: 'pto-minero-fotogrametria-dron-modelado-3d-colombia',
    titulo: 'Plan de Trabajos y Obras (PTO) minero: cómo integrarlo con dron y modelado 3D ante la ANM',
    subtitulo: 'Ley 685 de 2001 (Art. 84) · Resolución 100 de 2020 · Agisoft Metashape y CTM12',
    metaDescription:
      'Cómo estructurar un Programa de Trabajos y Obras (PTO) minero sólido en Colombia: requisitos del artículo 84 de la Ley 685 de 2001, integración con ECRR, fotogrametría con dron y modelos 3D.',
    keywords: [
      'Plan de Trabajos y Obras PTO Colombia',
      'PTO ANM Ley 685 de 2001',
      'fotogrametría con dron minería',
      'modelado 3D canteras Agisoft Metashape',
      'cálculo de volúmenes mineros Colombia',
    ],
    categoria: 'Geología y Minería',
    fechaPublicacion: '2026-11-26',
    fechaLegible: 'Noviembre 2026',
    readTime: '7 min',
    copete:
      'El Programa de Trabajos y Obras (PTO) es la columna vertebral técnica de todo contrato de concesión minera en Colombia: sin su aprobación por la ANM no hay explotación legal posible. Hoy, pretender sustentarlo con planos en 2D desconectados del terreno real es la forma más rápida de acumular requerimientos técnicos. Integrar fotogrametría con dron, modelos 3D y estándar ECRR convierte al PTO en una herramienta de control real.',
    citaDestacada: {
      texto:
        'Conforme al artículo 84 del Código de Minas (Ley 685 de 2001), el PTO debe definir con rigor técnico la delimitación del área de explotación, el mapa topográfico, la estimación de reservas, el diseño minero, el plan de obras y el cierre, armonizados hoy con la Resolución 100 de 2020.',
      fuente: 'Artículo 84 · Ley 685 de 2001 (Código de Minas de Colombia)',
    },
    secciones: [
      {
        id: 'que-evalua-anm-pto',
        titulo: 'Qué revisa con lupa la ANM al evaluar un PTO',
        parrafos: [
          'Al finalizar la etapa de exploración —o al actualizar un título en operación—, el titular presenta el PTO para demostrar que conoce su yacimiento y sabe cómo explotarlo de forma racional, segura y económicamente viable. La autoridad minera verifica consistencia entre cuatro piezas que rara vez pueden fallar por separado:',
        ],
        puntosClave: [
          {
            titulo: 'Base topográfica y cartografía geológica oficial',
            detalle:
              'Planos georreferenciados en el sistema de referencia nacional vigente (MAGNA-SIRGAS / CTM12) con precisión acorde a la escala del proyecto y sin contradicciones frente a la cuadrícula minera.',
          },
          {
            titulo: 'Estimación de Recursos y Reservas bajo ECRR',
            detalle:
              'Cálculo documentado de reservas explotables avalado por Persona Competente conforme a la Resolución 100 de 2020.',
          },
          {
            titulo: 'Diseño minero, geotecnia y secuencia de explotación',
            detalle:
              'Geometría de bancos, ángulos de talud estables, vías de acarreo, botaderos, drenajes y cronograma anual de producción.',
          },
          {
            titulo: 'Plan de cierre y coherencia con el EIA/PMA',
            detalle:
              'Reconformación final del terreno y correspondencia exacta entre los polígonos de intervención del PTO y los del instrumento ambiental.',
          },
        ],
      },
      {
        id: 'ventaja-dron-3d',
        titulo: 'El salto técnico: fotogrametría con dron y modelos 3D de cantera',
        parrafos: [
          'En explotaciones a cielo abierto (materiales de construcción, calizas, arenas, recebo o carbón), la topografía convencional punto a punto suele dejar zonas sin detalle en frentes escarpados o de alto riesgo geotécnico. Un levantamiento fotogramétrico con dron procesado en plataformas como Agisoft Metashape captura millones de puntos reales en una fracción del tiempo.',
          'De un solo vuelo bien georreferenciado con puntos de control en tierra (GCP) o RTK se obtienen ortomosaicos de resolución centimétrica, curvas de nivel confiables, modelos digitales de elevación (DEM), perfiles de taludes y cubiertas 3D interactivas que permiten medir avances de frente, capacidad de escombreras y volúmenes exactos de acopios.',
        ],
      },
      {
        id: 'coherencia-pto-eia',
        titulo: 'Por qué el PTO y el EIA deben diseñarse bajo el mismo techo',
        parrafos: [
          'Cuando un equipo redacta el PTO para la ANM y otro distinto redacta el EIA para la CAR o la ANLA, casi siempre aparecen divergencias: botaderos en sitios distintos, volúmenes anuales que no coinciden o vías que no aparecen en la GDB ambiental. Esas contradicciones terminan bloqueando ambos trámites.',
          'Trabajar ambos instrumentos sobre el mismo modelo 3D y la misma geodatabase garantiza que el diseño minero ya nazca respetando retiros hídricos, zonas de exclusión y medidas de cierre ambiental.',
        ],
      },
    ],
    tablaComparativa: {
      titulo: 'Topografía tradicional vs. Fotogrametría con dron y modelo 3D en el PTO',
      introduccion:
        'Impacto técnico y operativo al modernizar el levantamiento base del Programa de Trabajos y Obras:',
      encabezados: ['Entregable técnico', 'Topografía convencional aislada', 'Fotogrametría Dron + Modelo 3D (Mapzy)'],
      filas: [
        {
          criterio: 'Densidad del terreno',
          columnaA: 'Puntos dispersos; interpolación ciega en frentes escarpados.',
          columnaB: 'Nube densa y malla 3D texturizada con precisión centimétrica.',
        },
        {
          criterio: 'Seguridad en campo',
          columnaA: 'Exposición del personal en taludes activos o inestables.',
          columnaB: 'Captura aérea segura sin exponer topógrafos en zonas críticas.',
        },
        {
          criterio: 'Control de volúmenes y cierre',
          columnaA: 'Estimaciones difíciles de auditar en visitas de fiscalización.',
          columnaB: 'Comparación exacta DEM vs. DEM para volúmenes, regalías y reconciliación ECRR.',
        },
      ],
    },
    recomendacionesCampo: [
      {
        titulo: 'Amarra siempre el vuelo de dron a puntos de control GNSS (CTM12)',
        detalle:
          'Un dron sin puntos de control en tierra puede tener desplazamientos verticales de varios metros que distorsionan el cálculo de reservas y volúmenes.',
      },
      {
        titulo: 'Actualiza el modelo antes de cada visita de fiscalización',
        detalle:
          'Llevar la superficie real actualizada permite responder con cifras exactas cualquier observación de la ANM sobre avance de bancos o cumplimiento del PTO.',
      },
      {
        titulo: 'Revisa los nuevos TdR de pequeña minería si estás en formalización',
        detalle:
          'La articulación entre PTO y la Resolución 868 de 2026 (TdR-032) exige coherencia total entre diseño de cierre minero y manejo ambiental.',
      },
    ],
    faqs: [
      {
        pregunta: '¿Qué es el Programa de Trabajos y Obras (PTO) en Colombia?',
        respuesta:
          'Es el estudio técnico obligatorio exigido por el artículo 84 de la Ley 685 de 2001 que define la exploración, estimación de reservas, diseño minero, cronograma de explotación, infraestructura y plan de cierre ante la Agencia Nacional de Minería (ANM).',
      },
      {
        pregunta: '¿Acepta la ANM levantamientos topográficos realizados con dron?',
        respuesta:
          'Sí, siempre que cumplan las especificaciones técnicas de cartografía oficial del IGAC (Resolución 471 de 2020), estén georreferenciados en MAGNA-SIRGAS / Origen Nacional CTM12 y cuenten con control geodésico verificable.',
      },
      {
        pregunta: '¿Se puede explotar solo con el PTO aprobado?',
        respuesta:
          'No. Para iniciar labores de construcción, montaje y explotación se requiere contar tanto con el PTO aprobado por la ANM como con la Licencia Ambiental (o instrumento ambiental aplicable) otorgada por la autoridad ambiental competente.',
      },
      {
        pregunta: '¿Qué servicios ofrece Mapzy para el PTO minero?',
        respuesta:
          'Mapzy realiza vuelos fotogramétricos con dron, modelos 3D en Agisoft Metashape, cálculo de volúmenes, cartografía geológica, estructuración de PTO y su alineación con el EIA y el PMA.',
      },
    ],
    referenciasNormativas:
      'Ley 685 de 2001 (Art. 84), Resolución ANM 100 de 2020, Resolución IGAC 471 de 2020 y Resolución MinAmbiente 868 de 2026.',
  },
  {
    slug: 'cartografia-ctm12-gdb-anla-anm-colombia',
    titulo: 'Cartografía oficial CTM12 y GDB ANLA / ANM: cómo evitar rechazos cartográficos en tus estudios',
    subtitulo: 'Resolución IGAC 471 de 2020 · Resolución 2182 de 2016 (MAG) · AnnA Minería',
    metaDescription:
      'Guía práctica de cartografía oficial CTM12 (Origen Nacional MAGNA-SIRGAS) y Geodatabase (GDB) para estudios ante ANLA, CAR y ANM en Colombia: errores comunes y lista de verificación SIG.',
    keywords: [
      'CTM12 Colombia IGAC',
      'GDB ANLA Resolución 2182 de 2016',
      'Modelo de Almacenamiento Geográfico MAG',
      'Resolución 471 de 2020 IGAC',
      'cartografía SIG licenciamiento ambiental',
    ],
    categoria: 'Tecnología SIG y Cartografía',
    fechaPublicacion: '2026-11-26',
    fechaLegible: 'Noviembre 2026',
    readTime: '6 min',
    copete:
      'Un estudio ambiental o minero puede tener meses de trabajo de campo impecable y, aun así, ser devuelto en la primera semana por un fallo cartográfico: coordenadas en una zona Gauss-Krüger obsoleta, polígonos con errores topológicos o tablas vacías en la Geodatabase. Dominar el estándar CTM12 del IGAC y el Modelo de Almacenamiento Geográfico (MAG) es hoy requisito básico para operar con rigor.',
    citaDestacada: {
      texto:
        'La adopción del Origen Nacional MAGNA-SIRGAS (CTM12) bajo las especificaciones de la Resolución IGAC 471 de 2020 y la entrega obligatoria en el Modelo de Almacenamiento Geográfico de la Resolución 2182 de 2016 permiten que ANLA, CAR y ANM crucen automáticamente tu proyecto contra todas las capas oficiales del Estado.',
      fuente: 'Resolución IGAC 471 de 2020 y Resolución MinAmbiente 2182 de 2016',
    },
    secciones: [
      {
        id: 'que-es-ctm12',
        titulo: 'Por qué Colombia migró a CTM12 (Origen Nacional) y qué cambia en tus planos',
        parrafos: [
          'Históricamente, Colombia trabajaba con seis orígenes planos distintos bajo proyección Gauss-Krüger (Bogotá, Este, Este Central, Oeste, Oeste-Oeste e Insular). Cuando un proyecto lineal —una vía, una línea eléctrica o un título grande— cruzaba dos zonas, aparecían saltos de coordenadas, áreas distorsionadas y dolores de cabeza al integrar capas.',
          'El IGAC unificó la cartografía oficial del país en una única proyección plana llamada Origen Nacional (MAGNA-SIRGAS / CTM12, EPSG:9377) y fijó en la Resolución 471 de 2020 los estándares mínimos de calidad para ortoimágenes, modelos digitales de terreno y bases vectoriales. Hoy entregar mapas en orígenes antiguos sin justificación técnica es buscar una devolución segura.',
        ],
      },
      {
        id: 'gdb-anla-mag',
        titulo: 'Qué es la GDB de la Resolución 2182 de 2016 y por qué fallan tantas entregas',
        parrafos: [
          'La Resolución 2182 de 2016 estableció el Modelo de Almacenamiento Geográfico (MAG): una estructura estricta en formato Geodatabase (.gdb) donde cada capa (geología, hidrología, coberturas, muestreos, área de influencia, zonificación ambiental, infraestructura del proyecto) tiene nombres exactos, dominios controlados y atributos obligatorios.',
          'Las autoridades ambientales ya no revisan esa GDB solo a ojo: corren validadores automáticos de topología y consistencia. Con la MGEPEA 2026 (Resolución 0940), la exigencia sobre precisión planimétrica, unidades de análisis por componente y estandarización numérica es todavía más estricta.',
        ],
        puntosClave: [
          {
            titulo: 'Errores de topología',
            detalle:
              'Polígonos superpuestos (overlaps), huecos diminutos (slivers) entre coberturas de la tierra o vértices duplicados que rompen el cálculo de áreas.',
          },
          {
            titulo: 'Desfase entre el texto del estudio y la GDB',
            detalle:
              'Reportar 42,5 hectáreas en el documento Word del EIA mientras el polígono dentro de la Geodatabase mide 44,1 hectáreas.',
          },
          {
            titulo: 'Atributos nulos o fuera de dominio',
            detalle:
              'Dejar campos obligatorios vacíos, escribir textos libres donde el modelo exige un código de dominio oficial o no adjuntar metadatos.',
          },
        ],
      },
      {
        id: 'buenas-practicas-sig',
        titulo: 'Flujo limpio de producción cartográfica desde campo hasta radicación',
        parrafos: [
          'El error clásico es dejar el SIG para la última semana antes de radicar. Cuando los especialistas (biólogos, geólogos, hidrólogos y equipo social) entregan hojas de cálculo sueltas con distintos sistemas de coordenadas, el analista SIG queda obligado a adivinar o recortar a la fuerza.',
          'La solución es trabajar desde el día uno con una plantilla única en CTM12, recolectar todos los puntos de campo con formularios georreferenciados, procesar los ortomosaicos con dron en ese mismo sistema y ejecutar pruebas de validación topológica antes de cerrar las tablas del informe.',
        ],
      },
    ],
    tablaComparativa: {
      titulo: 'Checklist rápido antes de radicar cartografía ante ANLA, CAR o ANM',
      introduccion:
        'Cinco controles técnicos que evitan la gran mayoría de rechazos en verificación preliminar:',
      encabezados: ['Control técnico', 'Error típico que genera devolución', 'Estándar correcto'],
      filas: [
        {
          criterio: 'Sistema de referencia',
          columnaA: 'Mezcla de WGS84 geográfico y antiguas zonas Gauss-Krüger.',
          columnaB: 'Unificación completa en MAGNA-SIRGAS Origen Nacional (CTM12 / EPSG:9377).',
        },
        {
          criterio: 'Consistencia de áreas',
          columnaA: 'Cifras distintas entre texto, tablas Excel, planos PDF y GDB.',
          columnaB: 'Cálculo directo desde la GDB validada y redondeo consistente (mín. 2 decimales).',
        },
        {
          criterio: 'Topología y dominios',
          columnaA: 'Slivers, traslapes en zonificación y campos vacíos.',
          columnaB: 'Reglas topológicas en cero errores y cumplimiento íntegro de dominios Res. 2182.',
        },
      ],
    },
    recomendacionesCampo: [
      {
        titulo: 'Exige el archivo nativo validado, no solo mapas en PDF',
        detalle:
          'Si contratas estudios externos, asegúrate de recibir la Geodatabase validada, los metadatos, el ortomosaico y el DEM en CTM12; te ahorrará rehacer el trabajo en futuras modificaciones.',
      },
      {
        titulo: 'Alinea tus capas con la cuadrícula de AnnA Minería',
        detalle:
          'En proyectos mineros, verifica siempre el ajuste exacto de los frentes y servidumbres contra el polígono oficial vigente en la plataforma de la ANM.',
      },
      {
        titulo: 'Versiona tus bases de datos espaciales',
        detalle:
          'Mantener un control de versiones claro evita el error frecuente de adjuntar un polígono preliminar en vez del diseño definitivo.',
      },
    ],
    faqs: [
      {
        pregunta: '¿Qué código EPSG corresponde a CTM12 (Origen Nacional) en Colombia?',
        respuesta:
          'El sistema de proyección oficial único de Colombia MAGNA-SIRGAS / Origen Nacional (CTM12) adoptado por el IGAC corresponde al código EPSG:9377.',
      },
      {
        pregunta: '¿Qué es el Modelo de Almacenamiento Geográfico (MAG / GDB ANLA)?',
        respuesta:
          'Es la estructura estándar en formato Geodatabase establecida por la Resolución 2182 de 2016 del Ministerio de Ambiente, obligatoria para entregar la información cartográfica de DAA, EIA, PMA e Informes de Cumplimiento Ambiental (ICA).',
      },
      {
        pregunta: '¿Por qué rechazan una GDB en la ANLA o en una CAR?',
        respuesta:
          'Las causas más frecuentes son errores topológicos (polígonos superpuestos o con huecos), inconsistencia entre áreas reportadas en texto vs. geometría, campos obligatorios vacíos, dominios mal diligenciados y sistemas de coordenadas incorrectos.',
      },
      {
        pregunta: '¿Mapzy estructura y valida GDB para trámites ante ANLA, CAR y ANM?',
        respuesta:
          'Sí. En Mapzy desarrollamos y auditamos cartografía oficial en CTM12, Geodatabases bajo Resolución 2182 de 2016, ortofotos con dron y modelos digitales de elevación listos para radicación.',
      },
    ],
    referenciasNormativas:
      'Resolución IGAC 471 de 2020 (Especificaciones técnicas de cartografía oficial), Resolución MinAmbiente 2182 de 2016 (MAG/GDB) y Resolución 0940 de 2026 (MGEPEA).',
  },
  {
    slug: 'viabilidad-territorial-vetos-ambientales-colombia',
    titulo: 'Viabilidad territorial y vetos ambientales en Colombia: páramos, RUNAP, Ley 2ª y POMCA',
    subtitulo: 'Ley 1930 de 2018 · Ley 2ª de 1959 · RUNAP · POMCA · Matriz de Exclusión',
    metaDescription:
      'Cómo evaluar en 48 horas si un predio o título en Colombia tiene vetos ambientales insalvables: páramos (Ley 1930), RUNAP, Reservas Forestales de Ley 2ª, POMCA y determinantes de POT.',
    keywords: [
      'vetos ambientales Colombia',
      'viabilidad territorial proyectos SIG',
      'Ley 1930 de 2018 páramos',
      'sustracción Reserva Forestal Ley 2 de 1959',
      'RUNAP POMCA restricciones ambientales',
    ],
    categoria: 'Ordenamiento Territorial',
    fechaPublicacion: '2026-11-26',
    fechaLegible: 'Noviembre 2026',
    readTime: '7 min',
    copete:
      'El error más caro en minería, energía, infraestructura o desarrollo inmobiliario en Colombia es enamorarse de un predio o de un negocio antes de revisar sus determinantes ambientales. La naturaleza y el marco legal tienen líneas rojas muy claras: distinguir en 48 horas entre un veto absoluto y una restricción manejable salva millones en estudios, opciones de compra y tiempo perdido.',
    citaDestacada: {
      texto:
        'En Colombia, las áreas del Sistema Nacional de Áreas Protegidas (RUNAP) con vocación de preservación y los ecosistemas de páramo delimitados bajo la Ley 1930 de 2018 constituyen exclusiones de alto rigor que prevalecen sobre intereses sectoriales y sobre el uso del suelo municipal.',
      fuente: 'Ley 1930 de 2018 (Ley de Páramos) y Decreto 1076 de 2015',
    },
    secciones: [
      {
        id: 'vetos-vs-fricciones',
        titulo: 'No toda restricción mata un proyecto: aprende a separar vetos de fricciones',
        parrafos: [
          'En ordenamiento territorial existe una trampa habitual: ver una mancha de color en un visor público y abandonar un buen proyecto sin analizar el régimen jurídico exacto, o lo contrario —ignorar una exclusión legal confiando en que "después se arregla en el trámite"—.',
          'La manera profesional de decidir es clasificar las capas del territorio en dos niveles: exclusiones absolutas (donde la actividad está prohibida por ley o sentencia judicial) y zonas de restricción condicionada o fricción (donde el proyecto puede ser viable mediante sustracción, compensación, rediseño del polígono o manejo técnico especializado).',
        ],
      },
      {
        id: 'cuatro-capas-criticas',
        titulo: 'Las cuatro capas territoriales que debes cruzar antes de invertir',
        parrafos: [
          'Antes de comprometer capital en un título minero, una granja solar, una planta industrial o un proyecto vial, el tamizaje geoespacial mínimo debe cruzar el polígono contra cuatro determinantes clave:',
        ],
        puntosClave: [
          {
            titulo: 'Páramos delimitados (Ley 1930 de 2018)',
            detalle:
              'La Ley de Páramos prohíbe expresamente actividades de exploración y explotación minera e hidrocarburos dentro de ecosistemas de páramo delimitados, protegiendo estas despensas hídricas estratégicas.',
          },
          {
            titulo: 'Áreas Protegidas (RUNAP / SINAP)',
            detalle:
              'Parques Nacionales Naturales y Parques Regionales son vetos absolutos para actividades extractivas. En otras categorías como Distritos Regionales de Manejo Integrado (DRMI), la viabilidad depende estrictamente de su zonificación interna y plan de manejo (y puede activar licencia incluso en proyectos pequeños).',
          },
          {
            titulo: 'Reservas Forestales de Ley 2ª de 1959',
            detalle:
              'No siempre son un veto absoluto, pero sí exigen un trámite previo de sustracción (temporal o definitiva) ante el Ministerio de Ambiente —con sus respectivas medidas de compensación— antes de poder intervenir el área.',
          },
          {
            titulo: 'POMCA y Ordenamiento Municipal (POT / PBOT / EOT)',
            detalle:
              'Los Planes de Ordenamiento y Manejo de Cuencas Hidrográficas (POMCA) son determinantes ambientales de superior jerarquía frente al POT municipal: zonifican rondas hídricas, zonas de amenaza alta por movimientos en masa o inundación y suelos de protección.',
          },
        ],
      },
      {
        id: 'diagnostico-rapido-decision',
        titulo: 'Cómo convertir el tamizaje SIG en ventaja de negociación',
        parrafos: [
          'Ejecutar un análisis multicriterio de viabilidad territorial en la primera semana te entrega tres beneficios inmediatos: evita comprar o arrendar predios inviables, permite recortar o reubicar el polígono del proyecto fuera de franjas conflictivas antes de radicar trámites, y te da argumentos técnicos objetivos para negociar precios de tierra o cronogramas realistas con socios e inversionistas.',
          'En Mapzy incluso habilitamos una herramienta interactiva gratuita —la Matriz de Exclusión Geoespacial— para que puedas evaluar preliminarmente vetos, fricciones y factores de viabilidad antes de dar el siguiente paso.',
        ],
      },
    ],
    tablaComparativa: {
      titulo: 'Semáforo rápido de determinantes ambientales en Colombia',
      introduccion:
        'Guía orientativa para lectura preliminar de cruces territoriales (siempre sujeta a verificación cartográfica oficial y régimen particular del predio):',
      encabezados: ['Determinante territorial', 'Nivel de riesgo', 'Acción técnica recomendada'],
      filas: [
        {
          criterio: 'Páramos (Ley 1930) / PNN en RUNAP',
          columnaA: 'Rojo — Exclusión legal de alto rigor.',
          columnaB: 'Descartar intervención o rediseñar polígono completamente por fuera.',
        },
        {
          criterio: 'Reserva Forestal Ley 2ª / DRMI',
          columnaA: 'Ámbar — Fricción alta condicionada.',
          columnaB: 'Evaluar zonificación, viabilidad de sustracción ante MADS y costo de compensación.',
        },
        {
          criterio: 'POMCA / Rondas / Amenaza en POT',
          columnaA: 'Ámbar a Verde — Manejable con diseño.',
          columnaB: 'Ajustar diseño con DEM de dron, retiros hídricos y estudios detallados de riesgo.',
        },
      ],
    },
    recomendacionesCampo: [
      {
        titulo: 'Cruza fuentes oficiales actualizadas, no solo Google Earth',
        detalle:
          'Google Earth sirve para contexto visual, pero no contiene límites jurídicos oficiales de RUNAP, páramos, Ley 2ª, comunidades étnicas ni zonificación POMCA.',
      },
      {
        titulo: 'Revisa amenaza por movimientos en masa e inundaciones',
        detalle:
          'En la región andina colombiana, una zona de amenaza alta no mitigable en el POT o POMCA bloquea licencias urbanísticas e infraestructura igual que un área protegida.',
      },
      {
        titulo: 'Incluye el componente étnico desde el primer mapa',
        detalle:
          'Verificar cercanía a resguardos indígenas y consejos comunitarios te permite anticipar si el proyecto activará Consulta Previa.',
      },
    ],
    faqs: [
      {
        pregunta: '¿Cómo saber si un predio o título minero tiene restricciones ambientales en Colombia?',
        respuesta:
          'Mediante un análisis de viabilidad territorial SIG que cruza el polígono del predio (en coordenadas CTM12) contra capas oficiales de RUNAP, páramos (Ley 1930), Reservas Forestales de Ley 2ª, POMCA, amenaza y riesgo del POT y territorios étnicos.',
      },
      {
        pregunta: '¿Se puede desarrollar un proyecto dentro de una Reserva Forestal de Ley 2ª de 1959?',
        respuesta:
          'No de manera directa. Para actividades que impliquen cambio en el uso del suelo —como minería, infraestructura o ciertos proyectos energéticos— se debe evaluar y tramitar previamente la sustracción (temporal o definitiva) ante el Ministerio de Ambiente.',
      },
      {
        pregunta: '¿Qué prevalece si el POT municipal dice una cosa y el POMCA dice otra?',
        respuesta:
          'El POMCA constituye una determinante ambiental de superior jerarquía frente al POT, PBOT o EOT municipal; por tanto, las restricciones ambientales y de riesgo definidas en la cuenca prevalecen sobre el ordenamiento local.',
      },
      {
        pregunta: '¿Mapzy ofrece evaluación rápida de viabilidad territorial antes de comprar un predio?',
        respuesta:
          'Sí. Contamos con una Matriz de Exclusión interactiva gratuita en nuestra web y realizamos informes ejecutivos de debida diligencia territorial y ambiental SIG en pocos días para proyectos en toda Colombia.',
      },
    ],
    referenciasNormativas:
      'Ley 1930 de 2018 (Páramos), Ley 2ª de 1959 (Reservas Forestales), Decreto 1076 de 2015 (SINAP/RUNAP y POMCA) y Ley 388 de 1997 (POT).',
    herramientaRelacionada: {
      label: 'Probar Matriz de Exclusión Geoespacial',
      href: '/herramientas/matriz-exclusion',
    },
  },
];
