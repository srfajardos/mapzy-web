import type { ArticuloEditorial } from './articulos-types';
import { ARTICULOS_BLOQUE_1 } from './articulos-bloque1';
import { ARTICULOS_BLOQUE_2 } from './articulos-bloque2';

export type { ArticuloEditorial, SeccionArticulo, FilaComparativa, PreguntaFrecuente } from './articulos-types';

export const ARTICULOS_EDITORIALES: ArticuloEditorial[] = [
  ...ARTICULOS_BLOQUE_1,
  ...ARTICULOS_BLOQUE_2,
];

export function getArticuloBySlug(slug: string): ArticuloEditorial | undefined {
  return ARTICULOS_EDITORIALES.find((art) => art.slug === slug);
}
