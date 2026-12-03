// Claves del catálogo de C-208. La compilación y las vistas usan el mismo índice.
export const indice = {
  mapa: ['caso', 'eje', 'polo', 'posicion', 'margen'],
  comparacion: ['comparacion-a-ciegas', 'coincidencia', 'cobertura', 'empate', 'criterio-propio', 'puente'],
  fuentes: ['enunciado', 'posicion-declarada', 'votacion', 'legislatura', 'pendiente-de-validacion'],
} as const;

export const palabras = Object.values(indice).flat();
export type Palabra = typeof palabras[number];
