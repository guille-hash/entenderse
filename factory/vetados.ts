/**
 * Comprobador de términos vetados (C-108; D-022 y spec/producto-v2.md §2).
 *
 * - Alcance «todo»: el término (o una variante) no puede aparecer, como palabra
 *   entera, en ningún texto del banco ni de la interfaz.
 * - Alcance «principal»: palabra común del idioma; solo se veta en textos cortos
 *   que nombran o llaman a algo (botones, títulos y lemas), donde sería su palabra
 *   principal.
 * La comparación no distingue mayúsculas ni tildes.
 *
 * La compilación de la web (app/, X-103) usa comprobarVetados, textosDeCasos y textosDeInterfaz:
 * es una interfaz aceptada en la revisión del PR #17 y no cambia sin avisar a Codex en coord/ESTADO.md.
 */
import type { ArchivoCasos, ArchivoTerminosVetados, ArchivoTextos, TerminoVetado } from '../data/schemas/contrato.ts';

export interface Hallazgo {
  donde: string;
  texto: string;
  terminoId: string;
  termino: string;
}

const normalizar = (s: string) =>
  s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

/** ¿Aparece la expresión, como palabras enteras, en el texto? */
export function contiene(texto: string, expresion: string): boolean {
  const t = ` ${normalizar(texto)} `;
  const e = normalizar(expresion);
  return e !== '' && t.includes(` ${e} `);
}

/** Tipos de texto en los que una palabra común sería la palabra principal. */
const CORTOS = new Set(['boton', 'titulo', 'lema']);

export function buscar(texto: string, tipo: string, donde: string, terminos: readonly TerminoVetado[]): Hallazgo[] {
  const salida: Hallazgo[] = [];
  for (const t of terminos) {
    if (t.alcance === 'principal' && !CORTOS.has(tipo)) continue;
    if ([t.termino, ...t.variantes].some((x) => contiene(texto, x))) salida.push({ donde, texto, terminoId: t.id, termino: t.termino });
  }
  return salida;
}

/** Todos los textos de un banco de casos, con dónde están. Son textos «largos»: solo cuenta el alcance «todo». */
export function textosDeCasos(archivo: ArchivoCasos): { donde: string; tipo: string; texto: string }[] {
  const salida: { donde: string; tipo: string; texto: string }[] = [];
  for (const k of archivo.casos) {
    salida.push({ donde: `${k.id}.escena`, tipo: 'texto', texto: k.escena }, { donde: `${k.id}.pregunta`, tipo: 'texto', texto: k.pregunta });
    for (const o of k.opciones) {
      for (const campo of ['texto', 'razon', 'precio'] as const) salida.push({ donde: `${o.id}.${campo}`, tipo: 'texto', texto: o[campo] });
    }
    for (const v of k.variantes ?? []) {
      salida.push({ donde: `${k.id}[${v.situacionId}].escena`, tipo: 'texto', texto: v.escena });
      if (v.pregunta) salida.push({ donde: `${k.id}[${v.situacionId}].pregunta`, tipo: 'texto', texto: v.pregunta });
      for (const o of v.opciones ?? []) {
        for (const campo of ['texto', 'razon', 'precio'] as const) {
          const x = o[campo];
          if (x) salida.push({ donde: `${o.id}[${v.situacionId}].${campo}`, tipo: 'texto', texto: x });
        }
      }
    }
  }
  return salida;
}

/** Todos los textos de la interfaz, en todas sus lenguas, con su tipo. */
export function textosDeInterfaz(archivo: ArchivoTextos): { donde: string; tipo: string; texto: string }[] {
  const salida: { donde: string; tipo: string; texto: string }[] = [];
  for (const t of archivo.textos) {
    for (const lengua of ['es', 'ca', 'eu', 'gl'] as const) {
      const x = t[lengua];
      if (x) salida.push({ donde: `${t.id}.${lengua}`, tipo: t.tipo, texto: x });
    }
  }
  return salida;
}

export function comprobarVetados(
  lista: ArchivoTerminosVetados,
  textos: readonly { donde: string; tipo: string; texto: string }[],
): Hallazgo[] {
  return textos.flatMap((t) => buscar(t.texto, t.tipo, t.donde, lista.terminos));
}
