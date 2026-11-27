export interface SeccionArticulo {
  id: string;
  titulo: string;
  parrafos: string[];
  puntosClave?: {
    titulo: string;
    detalle: string;
  }[];
}

export interface FilaComparativa {
  criterio: string;
  columnaA: string;
  columnaB: string;
}

export interface PreguntaFrecuente {
  pregunta: string;
  respuesta: string;
}

export interface ArticuloEditorial {
  slug: string;
  titulo: string;
  subtitulo: string;
  metaDescription: string;
  keywords: string[];
  categoria: string;
  fechaPublicacion: string;
  fechaLegible: string;
  readTime: string;
  copete: string;
  citaDestacada: {
    texto: string;
    fuente: string;
  };
  secciones: SeccionArticulo[];
  tablaComparativa?: {
    titulo: string;
    introduccion: string;
    encabezados: [string, string, string];
    filas: FilaComparativa[];
  };
  recomendacionesCampo: {
    titulo: string;
    detalle: string;
  }[];
  faqs: PreguntaFrecuente[];
  referenciasNormativas: string;
  herramientaRelacionada?: {
    label: string;
    href: string;
  };
}
