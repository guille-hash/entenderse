/** Contador de gasto sobre un espacio KV de Cloudflare (C-305). */
import type { Contador } from './servidor.ts';

/** Lo que usa el servidor de un espacio KV de Cloudflare. */
export interface EspacioKV {
  get(clave: string): Promise<string | null>;
  put(clave: string, valor: string, opciones?: { expirationTtl?: number }): Promise<void>;
}

/**
 * Contador sobre KV. KV no es atómico: dos peticiones a la vez pueden pisarse y contar de menos. Con pocos
 * testers basta, porque cada petición reserva su gasto máximo y el límite de la consola de Anthropic es la
 * segunda barrera (spec/ia.md §3); para el lanzamiento, un Durable Object.
 */
export function contadorKV(kv: EspacioKV): Contador {
  return {
    leer: async (k) => Number((await kv.get(k)) ?? '0') || 0,
    sumar: async (k, n) => {
      const actual = Number((await kv.get(k)) ?? '0') || 0;
      // Los contadores caducan solos: 2 días los del día y 40 los del mes.
      await kv.put(k, String(Math.max(0, actual + n)), { expirationTtl: k.startsWith('d:') ? 2 * 86_400 : 40 * 86_400 });
    },
  };
}
