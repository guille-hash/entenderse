/**
 * Azar con semilla y estadística mínima para el motor (C-102). Nada de Math.random
 * ni de la hora del sistema: con la misma semilla, el mismo resultado siempre.
 */

/** Generador mulberry32: rápido, de 32 bits y suficiente para remuestrear. */
export function generador(semilla: number): () => number {
  let estado = semilla >>> 0;
  return () => {
    estado = (estado + 0x6d2b79f5) >>> 0;
    let t = estado;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Semilla derivada para una pieza (un eje, una candidatura): FNV-1a sobre la semilla y la etiqueta. */
export function semillaDe(semilla: number, etiqueta: string): number {
  let h = 0x811c9dc5 ^ (semilla >>> 0);
  for (let i = 0; i < etiqueta.length; i += 1) {
    h ^= etiqueta.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

/** Cuantil con interpolación lineal (tipo 7): simétrico, q_p(−X) = −q_(1−p)(X). */
export function cuantil(ordenados: readonly number[], p: number): number {
  if (ordenados.length === 0) throw new Error('Cuantil de una lista vacía');
  const h = (ordenados.length - 1) * p;
  const abajo = Math.floor(h);
  const arriba = Math.ceil(h);
  const a = ordenados[abajo] as number;
  const b = ordenados[arriba] as number;
  return a + (h - abajo) * (b - a);
}

/**
 * Intervalo por remuestreo: repite `estadistico` sobre `n` elementos sorteados con
 * reemplazo, `veces` veces, y devuelve los cuantiles del nivel pedido.
 */
export function remuestrear(
  n: number,
  estadistico: (indices: readonly number[]) => number,
  opciones: { semilla: number; veces: number; nivel: number },
): [number, number] {
  const azar = generador(opciones.semilla);
  const valores: number[] = [];
  const indices = new Array<number>(n);
  for (let r = 0; r < opciones.veces; r += 1) {
    for (let i = 0; i < n; i += 1) indices[i] = Math.floor(azar() * n);
    valores.push(estadistico(indices));
  }
  valores.sort((a, b) => a - b);
  const cola = (1 - opciones.nivel) / 2;
  return [cuantil(valores, cola), cuantil(valores, 1 - cola)];
}
