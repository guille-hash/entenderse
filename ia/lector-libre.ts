/**
 * Lector del texto libre con IA (C-302 parte 1; F6 en spec/producto-v2.md §5 y §7).
 *
 * Cuando la persona pulsa «Lo diría de otra forma» y escribe con sus palabras, la IA propone a qué opción del caso
 * se parece, o entre qué dos opciones vecinas queda (punto intermedio), con una cita literal de sus palabras. La
 * persona confirma o corrige: la IA nunca decide la respuesta (`Respuesta.propuestaIA` solo es true si la persona
 * confirmó). Este módulo:
 * - construye los hechos (`hechosLector`): la pregunta y las opciones del texto base del caso, en el orden de su
 *   escala y sin valores, ejes, polos, temas ni partidos; la variante que vio la persona no sale del dispositivo;
 * - dice si se puede pedir (`pedirLector`): lengua con prompt, palabras no vacías y ningún término vetado;
 * - comprueba la salida (`comprobarLector`): forma, opciones del caso, punto intermedio solo entre vecinas, cita
 *   literal de las palabras, comillas, raíces prohibidas y términos vetados, con las mismas barreras que el informe.
 *
 * No llama a ninguna API: eso es del servidor (C-305). `core/` no depende de este archivo.
 */
import { z } from 'zod';
import type { Caso, Lengua } from '../core/src/index.ts';
import type { TerminoVetado } from '../data/schemas/contrato.ts';
import { buscar } from '../factory/vetados.ts';
import { LENGUAS_IA, normalizarCita, principal, RAICES_PROHIBIDAS, sinBloque } from './informe-criterio.ts';

export const VERSION_PROMPT_LECTOR = '0.1.0';
export const PROMPT_LECTOR = `lector-libre/${VERSION_PROMPT_LECTOR}`;

/** Igual que `Respuesta.texto` en el contrato. */
export const MAXIMO_PALABRAS = 1000;
export const LIMITES_LECTOR = { cita: 200, explicacion: 300 } as const;

// ── Hechos que recibe la IA ───────────────────────────────────────────────────

export interface HechosLector {
  prompt: string;
  lengua: Lengua;
  pregunta: string;
  /** Las opciones en el orden de su escala, de un extremo al otro. El sentido lo elige quien llama (`invertir`). */
  opciones: { id: string; texto: string; razon: string; precio: string }[];
  palabras: string;
}

/**
 * Los hechos de una lectura. Las opciones van en el orden de su valor en el eje del caso (y, a igual valor, por id),
 * para que la IA pueda proponer un punto intermedio entre dos vecinas; nunca con el valor, el eje ni sus polos.
 * `invertir` da la vuelta al orden: la web lo sortea en cada petición (o lo fija por persona), así el primer lugar
 * de la lista no dice nada de qué lado es cuál. Las pruebas comprueban que el resultado no depende de él.
 */
export function hechosLector(caso: Caso, palabras: string, lengua: Lengua, invertir: boolean): HechosLector {
  const orden = [...caso.opciones].sort((a, b) => a.valor.principal - b.valor.principal || a.id.localeCompare(b.id));
  if (invertir) orden.reverse();
  return {
    prompt: PROMPT_LECTOR,
    lengua,
    pregunta: caso.pregunta,
    opciones: orden.map((o) => ({ id: o.id, texto: o.texto, razon: o.razon, precio: o.precio })),
    palabras: palabras.trim(),
  };
}

export type MotivoNoPedir = 'lengua' | 'vacio' | 'largo' | 'vetado';

/**
 * Si se puede pedir la lectura. Si las palabras llevan un término vetado de alcance «todo» (un nombre, una sigla o
 * una palabra bandera de cualquier lado), no se manda nada: la IA no ve partidos. La persona elige la opción a mano,
 * como sin IA. La regla es la misma para todos los lados.
 */
export function pedirLector(hechos: HechosLector, vetados: readonly TerminoVetado[] = []): { pedir: true } | { pedir: false; motivo: MotivoNoPedir } {
  if (!LENGUAS_IA.includes(hechos.lengua)) return { pedir: false, motivo: 'lengua' };
  if (hechos.palabras === '') return { pedir: false, motivo: 'vacio' };
  if (hechos.palabras.length > MAXIMO_PALABRAS) return { pedir: false, motivo: 'largo' };
  if (buscar(hechos.palabras, 'texto', 'palabras', vetados).length > 0) return { pedir: false, motivo: 'vetado' };
  return { pedir: true };
}

/** El mensaje de la persona para la API: solo los hechos, en JSON. */
export const mensajeLector = (hechos: HechosLector) => JSON.stringify(hechos);

// ── Salida de la IA ───────────────────────────────────────────────────────────

export const SalidaLector = z.discriminatedUnion('encaja', [
  z.strictObject({
    encaja: z.literal(true),
    parecidaA: z.array(z.string()).min(1).max(2),
    cita: z.string().trim().min(1).max(LIMITES_LECTOR.cita),
    explicacion: z.string().trim().min(1).max(LIMITES_LECTOR.explicacion),
  }),
  z.strictObject({ encaja: z.literal(false) }),
]);
export type SalidaLector = z.infer<typeof SalidaLector>;

export type Lectura =
  | { valida: true; encaja: true; parecidaA: string[]; cita: string; explicacion: string }
  | { valida: true; encaja: false }
  | { valida: false; motivos: string[] };

/** Espacios seguidos como uno solo, para comparar la cita con las palabras sin depender de saltos de línea. */
const espacios = (s: string) => s.replace(/\s+/gu, ' ').trim();

/**
 * Comprueba la respuesta cruda de la IA contra los hechos. Devuelve todos los motivos a la vez (para la evaluación);
 * basta uno para que la persona elija a mano. «No encaja» es una salida válida: la IA no tiene que forzar una opción.
 */
export function comprobarLector(cruda: string, hechos: HechosLector, vetados: readonly TerminoVetado[] = []): Lectura {
  let json: unknown;
  try {
    json = JSON.parse(sinBloque(cruda));
  } catch {
    return { valida: false, motivos: ['no-json'] };
  }
  const p = SalidaLector.safeParse(json);
  if (!p.success) return { valida: false, motivos: [...new Set(p.error.issues.map((i) => `forma:${i.path.join('.') || 'raiz'}`))] };
  const s = p.data;
  if (!s.encaja) return { valida: true, encaja: false };
  const motivos: string[] = [];

  // Opciones del caso, sin repetir; dos, solo si son vecinas en la escala (un punto intermedio).
  const posicion = new Map(hechos.opciones.map((o, i) => [o.id, i]));
  if (s.parecidaA.some((id) => !posicion.has(id))) motivos.push('opcion:desconocida');
  else if (new Set(s.parecidaA).size !== s.parecidaA.length) motivos.push('opcion:repetida');
  else if (s.parecidaA.length === 2 && Math.abs(posicion.get(s.parecidaA[0]!)! - posicion.get(s.parecidaA[1]!)!) !== 1) motivos.push('opcion:no-vecinas');

  // La cita es un trozo literal de las palabras de la persona (sin «», que se añaden al enseñarla).
  if (/[«»"“”‘]/u.test(s.cita)) motivos.push('cita:comillas');
  else if (!espacios(hechos.palabras).toLocaleLowerCase('es').includes(espacios(s.cita).replace(/[.,;:]+$/u, '').toLocaleLowerCase('es'))) motivos.push('cita:inventada');

  // La explicación cita solo con «» y textos completos: las palabras, la cita o una opción, razón o precio.
  if (/["“”‘]/u.test(s.explicacion)) motivos.push('comillas');
  const fuentes = new Set([hechos.palabras, s.cita, ...hechos.opciones.flatMap((o) => [o.texto, o.razon, o.precio])].map(normalizarCita));
  for (const m of s.explicacion.matchAll(/«([^»]*)»/g)) if (!fuentes.has(normalizarCita(m[1] ?? ''))) motivos.push('cita:explicacion');

  // Raíces prohibidas y vetados de alcance «principal», fuera de las citas; los de alcance «todo», en todo el texto.
  const fuera = s.explicacion.replace(/«[^»]*»/g, '«»');
  for (const r of RAICES_PROHIBIDAS) if (r.test(fuera)) motivos.push(`prohibido:${r.source}`);
  for (const v of buscar(`${s.explicacion}\n${s.cita}`, 'texto', 'salida', vetados)) motivos.push(`vetado:${v.terminoId}`);
  for (const t of vetados) if (t.alcance === 'principal' && principal(t).some((r) => r.test(fuera))) motivos.push(`vetado:${t.id}`);

  return motivos.length === 0
    ? { valida: true, encaja: true, parecidaA: s.parecidaA, cita: s.cita, explicacion: s.explicacion }
    : { valida: false, motivos: [...new Set(motivos)] };
}
