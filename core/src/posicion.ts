/**
 * Posición de la persona en cada eje (C-102; spec/metodo.md §2).
 *
 * - Cada respuesta aporta el valor de su opción en el eje del caso y, si la opción
 *   tiene eje secundario, su valor allí con su peso.
 * - «Lo diría de otra forma» aporta la opción a la que se parece o el punto medio
 *   de las dos entre las que queda.
 * - «No lo tengo claro» cuenta como dato, pero no como un 0: no mueve la posición y
 *   se informa aparte. «Saltar» no cuenta.
 * - El contexto personal («Tu situación») no entra aquí: nunca mueve la posición.
 */
import type { Caso, Eje, PosicionPersona, Respuesta } from '../../data/schemas/contrato.ts';
import { remuestrear, semillaDe } from './azar.ts';
import { ordenDecisiones } from './comparacion.ts';

/** Con menos de este número de casos en un eje, no se informa su posición. */
export const MINIMO_RESPUESTAS_EJE = 2;

export interface Aporte {
  casoId: string;
  ejeId: string;
  valor: number;
  peso: number;
}

/** Lo que una respuesta aporta a cada eje; vacío para «no lo tengo claro» y «saltar». */
export function aportes(respuesta: Respuesta, caso: Caso): Aporte[] {
  const opcion = (id: string) => {
    const o = caso.opciones.find((x) => x.id === id);
    if (!o) throw new Error(`La opción ${id} no es del caso ${caso.id}`);
    return o;
  };
  let elegidas: { valor: Caso['opciones'][number]['valor']; parte: number }[];
  if (respuesta.tipo === 'opcion') elegidas = [{ valor: opcion(respuesta.opcionId).valor, parte: 1 }];
  else if (respuesta.tipo === 'libre') elegidas = respuesta.parecidaA.map((id) => ({ valor: opcion(id).valor, parte: 1 / respuesta.parecidaA.length }));
  else return [];

  const salida: Aporte[] = [{ casoId: caso.id, ejeId: caso.ejeId, valor: elegidas.reduce((s, e) => s + e.parte * e.valor.principal, 0), peso: 1 }];
  const secundarios = new Map<string, { suma: number; peso: number }>();
  for (const e of elegidas) {
    const s = e.valor.secundario;
    if (!s) continue;
    const previo = secundarios.get(s.ejeId) ?? { suma: 0, peso: 0 };
    previo.suma += e.parte * s.peso * s.valor;
    previo.peso += e.parte * s.peso;
    secundarios.set(s.ejeId, previo);
  }
  for (const [ejeId, { suma, peso }] of secundarios) salida.push({ casoId: caso.id, ejeId, valor: suma / peso, peso });
  return salida;
}

const mediaPonderada = (lista: readonly Aporte[], indices?: readonly number[]) => {
  let suma = 0;
  let pesos = 0;
  const n = indices ? indices.length : lista.length;
  for (let i = 0; i < n; i += 1) {
    const a = lista[indices ? (indices[i] as number) : i] as Aporte;
    suma += a.peso * a.valor;
    pesos += a.peso;
  }
  return suma / pesos;
};

export interface OpcionesPosicion {
  semilla: number;
  remuestreos: number;
  nivel: number;
}

/** Posición, intervalo y recuentos de cada eje, en el orden de `ejes`. */
export function posiciones(
  ejes: readonly Eje[],
  respuestas: readonly Respuesta[],
  casos: ReadonlyMap<string, Caso>,
  opciones: OpcionesPosicion,
): PosicionPersona[] {
  const porEje = new Map<string, Aporte[]>();
  const noClaro = new Map<string, number>();
  for (const r of respuestas) {
    const caso = casos.get(r.casoId);
    if (!caso) continue;
    if (r.tipo === 'no-claro') noClaro.set(caso.ejeId, (noClaro.get(caso.ejeId) ?? 0) + 1);
    for (const a of aportes(r, caso)) porEje.set(a.ejeId, [...(porEje.get(a.ejeId) ?? []), a]);
  }
  return ejes.map((eje) => {
    // Orden fijo por caso: el remuestreo no depende del orden en que se respondió.
    const lista = [...(porEje.get(eje.id) ?? [])].sort((a, b) => a.casoId.localeCompare(b.casoId));
    const base = { ejeId: eje.id, respuestas: lista.length, noClaro: noClaro.get(eje.id) ?? 0 };
    if (lista.length < MINIMO_RESPUESTAS_EJE) return { ...base, informable: false, valor: null, intervalo: null };
    const intervalo =
      opciones.remuestreos > 0
        ? remuestrear(lista.length, (indices) => mediaPonderada(lista, indices), { ...opciones, semilla: semillaDe(opciones.semilla, eje.id), veces: opciones.remuestreos })
        : null;
    return { ...base, informable: true, valor: mediaPonderada(lista), intervalo };
  });
}

/**
 * Firma literal de la decisión de un caso (C-205): eje, pregunta y opciones (texto, razón, precio y valor),
 * campo a campo y sin depender del orden de las opciones (se ordenan sus tuplas serializadas, con sus repetidas).
 * Dos hermanos con la misma firma piden la misma decisión; solo cambia la escena.
 */
export function firmaDecision(c: Caso): string {
  return JSON.stringify([
    c.ejeId,
    c.pregunta,
    c.opciones
      .map((o) => JSON.stringify([o.texto, o.razon, o.precio, o.valor.principal, o.valor.secundario?.ejeId ?? null, o.valor.secundario?.valor ?? null, o.valor.secundario?.peso ?? null]))
      .sort(),
  ]);
}


/**
 * Casos que repiten una misma decisión (C-205). Si el banco marca `decisionId` (CC-004), los casos del
 * mismo eje con el mismo ID son una decisión aunque cambien la pregunta o las opciones. Sin ID, solo dos
 * hermanos del mismo eje con la misma pregunta y las mismas opciones (texto, razón, precio y valor, en
 * cualquier orden); solo cambia la escena. Devuelve, para cada caso, la clave de su decisión: `decision:`
 * con el eje y el ID marcado, el id menor de la pareja si la repiten sin marca, o el suyo si no.
 */
export function decisionesDe(casos: readonly Caso[]): Map<string, string> {
  const porId = new Map(casos.map((c) => [c.id, c]));
  const salida = new Map<string, string>();
  const marcada = (c: Caso) => `decision:${c.ejeId}:${c.decisionId}`;
  for (const c of casos) {
    if (c.decisionId !== undefined) {
      salida.set(c.id, marcada(c));
      continue;
    }
    const h = c.hermanoId ? porId.get(c.hermanoId) : undefined;
    const repite = h !== undefined && h.hermanoId === c.id && firmaDecision(h) === firmaDecision(c);
    // Un hermano idéntico sin marca va con la decisión marcada del otro: marcar solo uno no los separa.
    if (repite && h.decisionId !== undefined) salida.set(c.id, marcada(h));
    else salida.set(c.id, repite && h.id < c.id ? h.id : c.id);
  }
  return salida;
}

/**
 * Posición de un eje contando cada decisión una vez (C-205): los aportes de los casos que repiten
 * una decisión se promedian en uno, con el peso medio. Devuelve cuántas decisiones hay, si alguna
 * se repetía, el valor y su intervalo (si se piden remuestreos y alguna se repetía; si ninguna se repite,
 * coincide con el de `posiciones` y no se vuelve a remuestrear).
 */
export function posicionPorDecisiones(
  ejeId: string,
  respuestas: readonly Respuesta[],
  casos: ReadonlyMap<string, Caso>,
  decisionDe: ReadonlyMap<string, string>,
  opciones: OpcionesPosicion,
): { decisiones: number; agrupadas: boolean; valor: number | null; intervalo: [number, number] | null } {
  const grupos = new Map<string, Aporte[]>();
  for (const r of respuestas) {
    const caso = casos.get(r.casoId);
    if (!caso) continue;
    for (const a of aportes(r, caso)) {
      if (a.ejeId !== ejeId) continue;
      const d = decisionDe.get(caso.id) ?? caso.id;
      grupos.set(d, [...(grupos.get(d) ?? []), a]);
    }
  }
  // Orden fijo por caso dentro de cada decisión: la media no depende del orden en que se respondió.
  for (const xs of grupos.values()) xs.sort((a, b) => a.casoId.localeCompare(b.casoId));
  // Orden fijo de las decisiones por su menor caso en todo el banco, nunca por su clave ni por el hermano
  // respondido: renombrar un `decisionId` (revisión de Codex del #97) o contestar la otra escena
  // (revisión de Codex del #114) no reasigna los índices del remuestreo.
  const ordenDe = ordenDecisiones(decisionDe);
  const orden = (d: string, xs: Aporte[]) => ordenDe.get(d) ?? xs[0]!.casoId;
  const lista: Aporte[] = [...grupos.entries()]
    .sort(([da, a], [db, b]) => orden(da, a).localeCompare(orden(db, b)))
    .map(([, xs]) => xs)
    .map((xs) => ({ casoId: xs[0]!.casoId, ejeId, valor: mediaPonderada(xs), peso: xs.reduce((s, x) => s + x.peso, 0) / xs.length }));
  const agrupadas = [...grupos.values()].some((xs) => xs.length > 1);
  if (lista.length === 0) return { decisiones: 0, agrupadas, valor: null, intervalo: null };
  const intervalo =
    agrupadas && opciones.remuestreos > 0
      ? remuestrear(lista.length, (indices) => mediaPonderada(lista, indices), { ...opciones, semilla: semillaDe(opciones.semilla, ejeId), veces: opciones.remuestreos })
      : null;
  return { decisiones: lista.length, agrupadas, valor: mediaPonderada(lista), intervalo };
}

