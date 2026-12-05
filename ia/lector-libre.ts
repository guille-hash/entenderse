/**
 * Lector del texto libre con IA (C-302 parte 1; F6 en spec/producto-v2.md §5 y §7).
 *
 * Cuando la persona pulsa «Lo diría de otra forma» y escribe con sus palabras, la IA propone a qué opción del caso
 * se parece, o entre qué dos opciones vecinas queda (punto intermedio), con una frase literal de sus palabras. La
 * persona confirma o corrige: la IA nunca decide la respuesta (`Respuesta.propuestaIA` solo es true si la persona
 * confirmó). Este módulo:
 * - prepara los hechos (`prepararLector`): la pregunta y las opciones del texto base del caso, en el orden de su
 *   escala, con alias opacos («1», «2»…) en lugar de sus ids y sin valores, ejes, polos, temas ni partidos; la
 *   variante que vio la persona no sale del dispositivo;
 * - dice si se puede pedir (`pedirLector`): lengua con prompt, palabras no vacías y ningún término vetado;
 * - comprueba la salida (`comprobarLector`): forma, opciones de la lista, punto intermedio solo entre vecinas, cita
 *   que es una frase completa de las palabras, comillas, raíces prohibidas y términos vetados, y traduce los alias.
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

/**
 * Raíces que el lector rechaza además de las del informe (primera pasada de la revisión, hallazgo 5): valoraciones,
 * consejo y otras palabras de voto o de bloque que el prompt prohíbe. «Centro» no se puede vetar como raíz («centro
 * de salud»): queda en el prompt y en la evaluación. Si sirven también para el informe, se pasarán a
 * `RAICES_PROHIBIDAS` con su propia medida (C-304).
 */
export const RAICES_LECTOR: readonly RegExp[] = [
  /\brazonable[s]?\b/iu,
  /\bacertad[oa]s?\b/iu,
  /\bultras?\b/iu,
  /\bsufragio[s]?\b/iu,
  /\bderechon[a-z]*/iu,
  /\brecomiend[a-z]*/iu,
  /\brecomendar[a-z]*/iu,
  /\baconsej[a-z]*/iu,
];

/** Comillas que no son las angulares (también la simple, la tipográfica y las ‹›). */
const OTRAS_COMILLAS = /["“”‘’'‹›„]/u;

/**
 * Raíces que se aplican también a la cita, que es texto de la persona devuelto a ella: solo voto y etiquetas de
 * bloque. Las de valoración («razonable», «extremo», «partido»…) no, porque la persona puede escribirlas con su
 * sentido corriente (segunda pasada de la revisión, hallazgo 11); los nombres, siglas y lemas los cubren los vetados.
 */
const RAICES_CITA: readonly RegExp[] = [
  // Sin «votar», «candidato», «izquierda», «derecha» ni «ultras», que la persona usa a menudo en sentido corriente
  // («una votación de vecinos», «gira a la derecha»; tercera pasada, hallazgo 15): solo etiquetas inequívocas.
  /\burnas?\b/iu,
  /\belecciones\b/iu,
  /\bpapeletas?\b/iu,
  /\bcomicios\b/iu,
  /\belectoral[a-z]*/iu,
  /\bderechista[s]?\b/iu,
  /\bizquierdista[s]?\b/iu,
  /\bprogresista[s]?\b/iu,
  /\bprogres?\b/iu,
  /\bfachas?\b/iu,
  /\bconservador[a-z]*/iu,
  /\bliberal(es|ismos?)?\b/iu,
  /\bsocialista[s]?\b/iu,
  /\bcomunista[s]?\b/iu,
];

/**
 * La explicación no nombra las opciones por su número ni por su lugar: el alias depende del sentido sorteado y la
 * persona ve otro orden (segunda pasada, hallazgo 10). Para referirse a una opción, se cita su texto entre «».
 */
const POR_NUMERO: readonly RegExp[] = [
  // «la opción 1», «opción número dos», «opción (3)».
  /(?<!\p{L})(?:opci[oó]n(?:es)?|n[uú]mero)\s*(?:n[uú]mero\s*)?[#(]?\s*(?:[1-9]|uno|dos|tres|cuatro|cinco)(?!\p{L})/iu,
  // «la #1», «(2)».
  /[#(]\s*[1-9]\b/u,
  // «la 1 y la 2», «la 3.»: una cifra tras artículo, seguida de un fin, una coma, «y», «e» u «o» (no «las 8 de la tarde»).
  /(?<!\p{L})(?:la|las|el|los)\s+[1-9](?=\s*(?:[,.;:)]|y(?!\p{L})|e(?!\p{L})|o(?!\p{L})|$))/iu,
  // «la primera», «el último», «la de más arriba».
  // Solo seguido de un fin, una coma, «y», «e», «o», «opción» o «de la lista»: «el primer paso» o «la última palabra»
  // no nombran una opción (cuarta pasada, hallazgo 17).
  /(?<!\p{L})(?:la|las|el|los)\s+(?:primer[ao]?|segund[ao]|tercer[ao]?|cuart[ao]|quint[ao]|pen[uú]ltim[ao]|[uú]ltim[ao])s?(?=\s*(?:[,.;:)]|[yeo](?!\p{L})|opci|de la lista|$))/iu,
  /(?<!\p{L})la\s+de\s+más\s+(?:arriba|abajo)(?!\p{L})/iu,
];

/** Quita signos y comillas de los bordes de una frase (también ¿?¡!…, que la IA puede copiar con la frase). */
const bordes = (f: string) => f.replace(/^[\s¿¡«»"“”'‘’(),.;:!?…-]+|[\s«»"“”'‘’(),.;:!?…-]+$/gu, '');

// ── Hechos que recibe la IA ───────────────────────────────────────────────────

export interface HechosLector {
  prompt: string;
  lengua: Lengua;
  pregunta: string;
  /** Las opciones en el orden de su escala, de un extremo al otro, con alias «1», «2»… en el orden de la lista. */
  opciones: { id: string; texto: string; razon: string; precio: string }[];
  palabras: string;
}

/** Los hechos que se mandan y, aparte (nunca se mandan), el id real de cada alias: `ids[i]` es el alias `${i + 1}`. */
export interface LectorPreparado {
  hechos: HechosLector;
  ids: string[];
}

/**
 * Prepara una lectura. Las opciones van en el orden de su valor en el eje del caso (y, a igual valor, por id), para
 * que la IA pueda proponer un punto intermedio entre dos vecinas; nunca con el valor, el eje, sus polos ni sus ids
 * reales, porque la letra del id sigue al valor y delataría el sentido (primera pasada de la revisión, hallazgo 2).
 * `invertir` da la vuelta al orden: la web lo sortea en cada petición, así el primer lugar de la lista no dice nada
 * de qué lado es cuál.
 */
export function prepararLector(caso: Caso, palabras: string, lengua: Lengua, invertir: boolean): LectorPreparado {
  const orden = [...caso.opciones].sort((a, b) => a.valor.principal - b.valor.principal || a.id.localeCompare(b.id));
  if (invertir) orden.reverse();
  return {
    hechos: {
      prompt: PROMPT_LECTOR,
      lengua,
      pregunta: caso.pregunta,
      opciones: orden.map((o, i) => ({ id: String(i + 1), texto: o.texto, razon: o.razon, precio: o.precio })),
      palabras: palabras.trim(),
    },
    ids: orden.map((o) => o.id),
  };
}

export type MotivoNoPedir = 'lengua' | 'vacio' | 'largo' | 'sin-frase' | 'vetado';

/** ¿Lleva el texto algún término vetado? Los de alcance «todo», como palabras; los de «principal», como en la lista. */
function vetadosEn(texto: string, vetados: readonly TerminoVetado[]): string[] {
  const ids = buscar(texto, 'texto', 'palabras', vetados).map((v) => v.terminoId);
  for (const t of vetados) if (t.alcance === 'principal' && principal(t).some((r) => r.test(texto))) ids.push(t.id);
  return [...new Set(ids)];
}

/**
 * Si se puede pedir la lectura. Si las palabras llevan un término vetado (un nombre, una sigla, un líder o una palabra
 * bandera de cualquier lado; los de alcance «principal», escritos como en la lista: «Podemos» sí, «podemos» no), no
 * se manda nada: la IA no ve partidos (spec/producto-v2.md §7). Al principio de frase hay falsos positivos, que solo
 * llevan a elegir a mano, como sin IA. La regla es la misma para todos los lados.
 */
export function pedirLector(hechos: HechosLector, vetados: readonly TerminoVetado[] = []): { pedir: true } | { pedir: false; motivo: MotivoNoPedir } {
  if (!LENGUAS_IA.includes(hechos.lengua)) return { pedir: false, motivo: 'lengua' };
  if (hechos.palabras === '') return { pedir: false, motivo: 'vacio' };
  if (hechos.palabras.length > MAXIMO_PALABRAS) return { pedir: false, motivo: 'largo' };
  // Sin ninguna frase que quepa en la cita (un texto largo sin puntuación), no hay propuesta posible (hallazgo 9).
  if (![...frasesDe(hechos.palabras), hechos.palabras].some((x) => x.length <= LIMITES_LECTOR.cita)) return { pedir: false, motivo: 'sin-frase' };
  if (vetadosEn(hechos.palabras, vetados).length > 0) return { pedir: false, motivo: 'vetado' };
  return { pedir: true };
}

/** El mensaje de la persona para la API: solo los hechos, en JSON (nunca `ids`). */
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

/** `parecidaA` ya traducido a los ids reales del caso. */
export type Lectura =
  | { valida: true; encaja: true; parecidaA: string[]; cita: string; explicacion: string }
  | { valida: true; encaja: false }
  | { valida: false; motivos: string[] };

/** Espacios seguidos como uno solo, para no depender de saltos de línea. */
const espacios = (s: string) => s.replace(/\s+/gu, ' ').trim();
/** Para comparar citas: espacios, signos de los bordes y mayúsculas. */
const comparable = (s: string) => normalizarCita(bordes(espacios(s))).toLocaleLowerCase('es');

/**
 * Las frases de las palabras: se parten por punto, signos de cierre, punto y coma, dos puntos y saltos de línea. Una
 * cita tiene que ser una de ellas, entera, o todas las palabras: un trozo podría quitar una negación e invertir el
 * sentido («No quiero subir los impuestos» → «quiero subir los impuestos»; primera pasada, hallazgo 1).
 */
export function frasesDe(palabras: string): string[] {
  return palabras
    // Solo corta un punto, «!» o «?» seguido de espacio y de mayúscula, «¿» o «¡», o del final; y los saltos de
    // línea. Nunca «:», «;» ni «…», que separarían una negación de lo que niega («Lo que nunca haría: subir…»;
    // tercera pasada, hallazgo 13), ni el punto de «p. ej.», «3.5» o una sigla («EE. UU.»; hallazgo 9). Si una
    // frase acaba en sigla, se une a la siguiente: la cita de solo la primera no valdrá y la persona elegirá a mano.
    // Tampoco tras «p. ej.», «etc.», «aprox.» o «pág.», ni en «...» (como «…»; cuarta pasada, hallazgo 16).
    .split(/(?<!(?<!\p{L})\p{Lu}{1,3}|\bej|\betc|\baprox|\bp[aá]g)(?<!\.)[.!?](?![.!?])(?=\s+[\p{Lu}¿¡]|\s*$)|(?<!\.\.)[!?]+(?=\s+[\p{Lu}¿¡]|\s*$)|\n+/u)
    .map(bordes)
    .filter((f) => f !== '');
}

/**
 * Comprueba la respuesta cruda de la IA contra los hechos y traduce los alias a ids. Devuelve todos los motivos a la
 * vez (para la evaluación); basta uno para que la persona elija a mano. «No encaja» es una salida válida: la IA no
 * tiene que forzar una opción.
 */
export function comprobarLector(cruda: string, preparado: LectorPreparado, vetados: readonly TerminoVetado[] = []): Lectura {
  const { hechos, ids } = preparado;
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

  // Opciones de la lista, sin repetir; dos, solo si son vecinas en la escala (un punto intermedio).
  const posicion = new Map(hechos.opciones.map((o, i) => [o.id, i]));
  if (s.parecidaA.some((id) => !posicion.has(id))) motivos.push('opcion:desconocida');
  else if (new Set(s.parecidaA).size !== s.parecidaA.length) motivos.push('opcion:repetida');
  else if (s.parecidaA.length === 2 && Math.abs(posicion.get(s.parecidaA[0]!)! - posicion.get(s.parecidaA[1]!)!) !== 1) motivos.push('opcion:no-vecinas');

  // La cita es una frase completa de las palabras, o todas ellas (sin comillas, que se añaden al enseñarla).
  const frases = new Set([...frasesDe(hechos.palabras), hechos.palabras].map(comparable));
  if (OTRAS_COMILLAS.test(s.cita) || /[«»]/u.test(s.cita)) motivos.push('cita:comillas');
  else if (!frases.has(comparable(s.cita))) motivos.push('cita:inventada');

  // La explicación cita solo con «» y textos completos: las palabras, una de sus frases o una opción, razón o precio.
  if (OTRAS_COMILLAS.test(s.explicacion)) motivos.push('comillas');
  const fuentes = new Set([...frases, ...hechos.opciones.flatMap((o) => [o.texto, o.razon, o.precio]).map(comparable)]);
  for (const m of s.explicacion.matchAll(/«([^»]*)»/g)) if (!fuentes.has(comparable(m[1] ?? ''))) motivos.push('cita:explicacion');

  // Raíces prohibidas y números de la lista fuera de las citas de la explicación; en la cita, solo voto y bloque.
  // Términos vetados en la explicación y en la cita.
  const fuera = s.explicacion.replace(/«[^»]*»/g, '«»');
  for (const r of [...RAICES_PROHIBIDAS, ...RAICES_LECTOR]) if (r.test(fuera)) motivos.push(`prohibido:${r.source}`);
  for (const r of RAICES_CITA) if (r.test(s.cita)) motivos.push(`prohibido:${r.source}`);
  if (POR_NUMERO.some((r) => r.test(fuera))) motivos.push('explicacion:numero');
  for (const id of vetadosEn(`${fuera}\n${s.cita}`, vetados)) motivos.push(`vetado:${id}`);
  for (const v of buscar(s.explicacion, 'texto', 'salida', vetados)) motivos.push(`vetado:${v.terminoId}`);

  return motivos.length === 0
    ? { valida: true, encaja: true, parecidaA: s.parecidaA.map((a) => ids[Number(a) - 1]!), cita: s.cita, explicacion: s.explicacion }
    : { valida: false, motivos: [...new Set(motivos)] };
}
