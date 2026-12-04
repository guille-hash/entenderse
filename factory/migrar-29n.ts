/**
 * Migración del 29-N (C-103 y C-104): del paquete del manual, que vive en el repo
 * privado entenderse-fuentes, y de fuentes/resultados-29n/ a data/*.json v0.
 *
 * - Solo lee los archivos de ARCHIVOS_PERMITIDOS: ninguno con datos personales
 *   (nada de candidatos, currículos ni equipos). Al repo público solo pasa lo transformado.
 * - Todo lo que codificó una IA en el manual queda «codificación con IA, pendiente de
 *   validación humana» (D-017 y P-022).
 * - Valida contra el contrato y su integridad antes de escribir, y deja el informe de
 *   cobertura por candidatura en factory/informes/cobertura-29n.md.
 * - Reproducible: con las mismas fuentes, los mismos archivos. `--comprobar` no escribe y
 *   falla si data/ no coincide con lo que se generaría.
 * - Sin la revisión privada de nombres de esta versión del paquete (manual29n/revision-nombres.json,
 *   con su huella) y sin que lleve exactamente las supresiones aprobadas en público
 *   (factory/revision-nombres.aprobada.json: huella, lugares y huella de cada campo resultante,
 *   nunca textos), con cada campo exactamente como se aprobó, no genera nada
 *   y no toca data/ (C-118).
 *
 * Uso: node factory/migrar-29n.ts [--paquete <carpeta manual29n>] [--comprobar | --huella | --aprobar]
 *      (por defecto, ENTENDERSE_FUENTES o ../entenderse-fuentes, y su carpeta manual29n;
 *      --huella escribe la huella del paquete, para la revisión de nombres;
 *      --aprobar, tras revisarla a mano, deja su huella, sus lugares y la huella de cada campo resultante en la aprobación pública)
 */
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ESQUEMA_POR_TIPO, type ArchivoCandidaturas, type ArchivoTerminosVetados, type Candidatura, type Cita, type Enunciado, type Fuente, type Medida, type Posicion } from '../data/schemas/contrato.ts';
import { comprobarIntegridad } from '../data/schemas/integridad.ts';
import { comprobarVetados } from './vetados.ts';

export const VERSION_CONTRATO_MIGRACION = '0.3.0';

/** Lo único que se lee del paquete privado. Ningún archivo con datos personales. */
export const ARCHIVOS_PERMITIDOS = [
  'ejes.csv',
  'dimensiones_y_prioridades.csv',
  'afirmaciones.csv',
  'posiciones.csv',
  'test_40.csv',
  'medidas.csv',
  'fuentes.csv',
  'versiones_programas.csv',
] as const;
type ArchivoPaquete = (typeof ARCHIVOS_PERMITIDOS)[number];

/** Identificadores del paquete que no encajan en el contrato (mayúsculas con guiones). */
const ID_CANDIDATURA: Record<string, string> = { 'EH BILDU': 'EH' };
/**
 * Regla de aptitud de un eje para la comparación (C-201, spec/metodo.md §2.1), la del manual del 29-N:
 * acuerdo entre las dos codificaciones independientes (alfa de Krippendorff ordinal de las posturas proyectables)
 * de al menos 0,67, y un mínimo editorial de cinco pares, dos enunciados con par y tres candidaturas con par.
 */
export const REGLA_APTITUD = { alfaMinimo: 0.67, paresMinimos: 5, enunciadosMinimos: 2, candidaturasMinimas: 3 } as const;
/** Tabla de fiabilidad por eje del manual: cifras agregadas, sin textos ni datos personales. */
export const ARCHIVO_FIABILIDAD = 'sintesis/acuerdo_posiciones/estado_ejes.csv';

/**
 * Aptitud de cada eje según REGLA_APTITUD. Se para si falta un eje, si se repite (el orden de las filas no puede decidir),
 * si una celda no es una cifra posible o si la regla no reproduce la columna del manual.
 * Un alfa vacío es el «no estimable» del manual (no apto); cualquier otro alfa tiene que ser finito y no pasar de 1,
 * y los recuentos, enteros no negativos.
 */
export function aptitudEjes(estadoEjes: string, ejes: readonly string[]): Map<string, boolean> {
  const problemas: string[] = [];
  const filas = new Map<string, Record<string, string>>();
  for (const f of leerCsv(estadoEjes)) {
    const eje = f.eje as string;
    if (filas.has(eje)) problemas.push(`${eje}: fila repetida en la tabla de fiabilidad`);
    else filas.set(eje, f as Record<string, string>);
  }
  const DECIMAL = /^-?\d+(\.\d+)?$/;
  const aptitud = new Map<string, boolean>();
  for (const eje of ejes) {
    const f = filas.get(eje);
    if (!f) {
      problemas.push(`${eje}: sin fila en la tabla de fiabilidad`);
      continue;
    }
    const celdaAlfa = (f.alfa_proyectable_antes ?? '').trim();
    let alfa = Number.NaN; // no estimable
    if (celdaAlfa !== '') {
      alfa = DECIMAL.test(celdaAlfa) ? Number(celdaAlfa) : Number.NaN;
      if (!Number.isFinite(alfa) || alfa > 1) problemas.push(`${eje}: alfa_proyectable_antes no es un alfa posible («${celdaAlfa}»)`);
    }
    const recuento = (columna: string) => {
      const v = (f[columna] ?? '').trim();
      if (!/^\d+$/.test(v)) {
        problemas.push(`${eje}: ${columna} no es un entero no negativo («${v}»)`);
        return Number.NaN;
      }
      return Number(v);
    };
    const pares = recuento('n_proyectable');
    const enunciados = recuento('preguntas_proyectables_con_par');
    const candidaturas = recuento('candidaturas_con_par');
    const apto =
      alfa >= REGLA_APTITUD.alfaMinimo &&
      pares >= REGLA_APTITUD.paresMinimos &&
      enunciados >= REGLA_APTITUD.enunciadosMinimos &&
      candidaturas >= REGLA_APTITUD.candidaturasMinimas;
    const manual = f.apto_fase2 === 'sí' ? true : f.apto_fase2 === 'no' ? false : undefined;
    if (manual === undefined) problemas.push(`${eje}: apto_fase2 no es «sí» ni «no»`);
    else if (manual !== apto) problemas.push(`${eje}: la regla da ${apto ? 'apto' : 'no apto'} y el manual, ${manual ? 'apto' : 'no apto'}`);
    aptitud.set(eje, apto);
  }
  if (problemas.length) throw new Error(`La tabla de fiabilidad de los ejes no cuadra con la regla de aptitud (C-201):\n${problemas.join('\n')}`);
  return aptitud;
}

/** Margen v0 según la confianza (spec/metodo.md §3.1; C-204 lo afina con las fuentes). */
const MARGEN = { alta: 0.5, media: 1, baja: 1.5 } as const;
const FECHA_MANUAL = '2026-11-24';

/**
 * Fuentes que son el mismo documento registrado con dos id (C-204, parte 4b; auditoría de paráfrasis del 4-dic).
 * Comprobado en el paquete privado (base_1_1/versiones_programas.csv y programas_trabajo/descargas.csv,
 * consultados el 24-nov): F0106 y F0079 son el mismo PDF (SHA-256 086211fb…); F0040 y SIN-POS-5C3A183CD175, la
 * misma página de compromisos (misma huella en la descarga del 24-nov); F0060 y SIN-POS-EC1034960211, dos
 * ediciones del mismo programa de 91 pp. (fd5aef26… y 1ab47bae…). En data/posiciones.json no hay otra candidatura
 * con la misma cita bajo dos id. La clave es la fuente que se une y el valor, la de id menor, que la representa.
 */
const MISMO_DOCUMENTO: Readonly<Record<string, string>> = {
  F0106: 'F0079',
  'SIN-POS-5C3A183CD175': 'F0040',
  'SIN-POS-EC1034960211': 'F0060',
};
/**
 * Paráfrasis de una misma declaración (C-204, parte 5): las parejas que la revisión independiente del 4-dic juzgó
 * «paráfrasis» (coord/revisiones/2026-12-04-parafrasis-revisor.md §4; constante VEREDICTOS de
 * fuentes/investigacion/2026-12-04-parafrasis-declaraciones.mjs), con los mismos umbrales para todas las candidaturas.
 * Las «dudosas» no se unen. Se deja fuera la pareja de PSOE A-D06-12 / AF008 (hallazgo 32): la misma frase empuja en
 * sentidos opuestos en D06 y la integridad rechaza esa unión; queda para la validación humana (C-209).
 */
export const PARAFRASIS: readonly (readonly [candidatura: string, a: string, b: string])[] = [
  ['BNG', 'A-D04-05', 'AF038'],
  ['BNG', 'A-D07-05', 'AF067'],
  ['COMPROMÍS-FV', 'A-D04-05', 'AF038'],
  ['EH', 'A-D04-05', 'AF038'],
  ['ERC', 'A-D04-03', 'AF031'],
  ['ERC', 'A-D04-03', 'AF035'],
  ['ERC', 'AF031', 'AF035'],
  ['ERC', 'A-D07-03', 'AF069'],
  ['ERC', 'A-D07-05', 'AF067'],
  ['FA', 'A-D07-04', 'AF072'],
  ['GBAI', 'A-D07-11', 'AF068'],
  ['JUNTS', 'A-D04-03', 'AF035'],
  ['PNV', 'A-D04-03', 'AF035'],
  ['PNV', 'A-D07-09', 'AF066'],
  ['PNV', 'A-D07-10', 'AF066'],
  ['PNV', 'A-D07-11', 'AF068'],
  ['PODEMOS', 'A-D04-03', 'AF031'],
  ['PP', 'A-D04-05', 'AF038'],
  ['PP', 'AF067', 'AF075'],
  ['UPN-PP', 'A-D06-12', 'AF008'],
  ['UPN-PP', 'A-D07-11', 'AF066'],
  ['UPN-PP', 'A-D07-11', 'AF068'],
  ['VOX', 'A-D04-01', 'AF098'],
  ['VOX', 'A-D04-10', 'AF034'],
  ['VOX', 'A-D06-12', 'AF008'],
];

/**
 * Anota `declaracion` en las posiciones declaradas de cada grupo de paráfrasis (unión de las parejas de PARAFRASIS).
 * Los códigos DEC-#### se numeran por candidatura y enunciado menor, así que no dependen del orden de la tabla.
 * Si una pareja no encuentra sus dos posiciones declaradas con valor, la tabla está desfasada: para.
 * Con un paquete que no trae a la candidatura o los enunciados de la pareja (el de las pruebas), se omite.
 */
export function anotarParafrasis(posiciones: Posicion[], enunciadosDelPaquete: ReadonlySet<string>, tabla: typeof PARAFRASIS = PARAFRASIS): void {
  const clave = (c: string, e: string) => `${c}\u0000${e}`;
  const declarada = new Map<string, Posicion>();
  for (const p of posiciones) if (p.canal !== 'votos' && p.valor !== null) declarada.set(clave(p.candidaturaId, p.enunciadoId), p);
  const presentes = new Set(posiciones.map((p) => p.candidaturaId));
  const padre = new Map<string, string>();
  const raiz = (x: string): string => (padre.get(x) === x ? x : raiz(padre.get(x) as string));
  for (const [c, a, b] of tabla) {
    if (!presentes.has(c) || !enunciadosDelPaquete.has(a) || !enunciadosDelPaquete.has(b)) continue;
    for (const e of [a, b]) {
      const k = clave(c, e);
      if (!declarada.has(k)) throw new Error(`PARAFRASIS: ${c} no tiene posición declarada con valor en ${e}; revisa la tabla (C-204).`);
      if (!padre.has(k)) padre.set(k, k);
    }
    const ra = raiz(clave(c, a));
    const rb = raiz(clave(c, b));
    if (ra !== rb) padre.set(ra < rb ? rb : ra, ra < rb ? ra : rb);
  }
  const grupos = new Map<string, string[]>();
  for (const k of padre.keys()) grupos.set(raiz(k), [...(grupos.get(raiz(k)) ?? []), k]);
  const ordenados = [...grupos.values()].map((g) => g.sort()).sort((x, y) => (x[0] as string).localeCompare(y[0] as string));
  ordenados.forEach((g, i) => {
    const codigo = `DEC-${String(i + 1).padStart(4, '0')}`;
    for (const k of g) (declarada.get(k) as Posicion).declaracion = codigo;
  });
}

const MODELOS: Record<string, string[]> = {
  'solo A': ['manual A: Claude', 'síntesis: Codex'],
  'solo B': ['manual B: Codex', 'síntesis: Codex'],
  ambos: ['manual A: Claude', 'manual B: Codex', 'síntesis: Codex'],
  ninguno: ['síntesis: Codex'],
};
const pendiente = (modelos?: string[]) => ({ codificacion: 'ia' as const, ...(modelos ? { modelos } : {}), validacion: { estado: 'pendiente' as const } });

export interface Entrada {
  paquete: Record<ArchivoPaquete, string>;
  /** Opciones razonadas del test de 40 (base/prototipo-29n/datos/opciones_*.json), por número. */
  opciones: Record<string, { contexto?: string; opciones?: { v: number; texto: string }[] }>;
  /** fuentes/resultados-29n/congreso.csv y generales.csv */
  congreso: string;
  generales: string;
  /** Revisión manual privada de nombres (manual29n/revision-nombres.json en entenderse-fuentes), si existe. */
  revisionNombres?: RevisionNombres;
  /** Polos del codebook v2 (content/codebook/polos-v2.json, C-201): sustituyen las etiquetas del v1. */
  codebook?: CodebookV2;
  /** Tabla de fiabilidad por eje del manual (ARCHIVO_FIABILIDAD): decide qué ejes son comparables (C-201). */
  fiabilidad: string;
  /** Capa de correcciones de la asignación (content/codebook/asignacion-v2.json, C-201). */
  asignacion?: AsignacionV2;
}

/** Ruta de la capa de correcciones de la asignación; si falta (raíces de prueba), queda la asignación del manual. */
export const ASIGNACION = 'content/codebook/asignacion-v2.json';

/**
 * Capa de correcciones de la asignación de los enunciados (C-201, spec/metodo.md §7): por ahora solo marca como
 * no aptos para proyectar los enunciados que no ordenan en su eje, con su motivo. El motivo no pasa a data/.
 */
export interface AsignacionV2 {
  version: string;
  noAptos: Record<string, { motivo: string; origen: string }>;
}

/**
 * Cada corrección tiene que encontrar su enunciado y hacer algo: si el manual ya lo descarta o el enunciado no
 * existe, la capa está desfasada y se para en lugar de dar por aplicada una corrección que no hace nada.
 * Sin el politólogo, la capa no toca los ejes comparables (spec/metodo.md §7): una corrección en uno de ellos se para.
 */
export function comprobarAsignacion(
  asignacion: AsignacionV2,
  aptosDelManual: ReadonlyMap<string, boolean>,
  ejeComparable: (id: string) => boolean = () => false,
): void {
  const problemas: string[] = [];
  if (typeof asignacion?.version !== 'string' || !asignacion.version.trim()) problemas.push('falta la versión');
  const noAptos = asignacion?.noAptos;
  if (!noAptos || typeof noAptos !== 'object' || Object.keys(noAptos).length === 0) problemas.push('noAptos falta o está vacío');
  const sobran = Object.keys(asignacion ?? {}).filter((k) => !['version', 'tarea', 'criterio', 'noAptos'].includes(k));
  if (sobran.length) problemas.push(`campos desconocidos: ${sobran.join(', ')}`);
  for (const [id, correccion] of Object.entries(noAptos ?? {})) {
    if (!aptosDelManual.has(id)) problemas.push(`${id}: no está en el paquete`);
    else if (!aptosDelManual.get(id)) problemas.push(`${id}: el manual ya lo descarta`);
    else if (ejeComparable(id)) problemas.push(`${id}: está en un eje comparable y espera al politólogo`);
    const { motivo, origen, ...resto } = correccion ?? ({} as { motivo?: string; origen?: string });
    if (!motivo?.trim() || !origen?.trim()) problemas.push(`${id}: falta el motivo o el origen`);
    if (Object.keys(resto).length) problemas.push(`${id}: campos desconocidos: ${Object.keys(resto).join(', ')}`);
  }
  if (problemas.length) throw new Error(`La capa de asignación ${asignacion.version} no cuadra con el paquete:\n${problemas.join('\n')}`);
}

/** Ruta del codebook v2 en el repo; si falta (raíces de prueba), quedan las etiquetas del v1. */
export const CODEBOOK = 'content/codebook/polos-v2.json';

/** Codebook v2 (C-201): etiquetas de los polos con el mismo molde y anclas corregidas, por eje. */
export interface CodebookV2 {
  version: string;
  ejes: Record<string, { menos2: string; mas2: string }>;
  anclas?: Record<string, { menos2?: string; mas2?: string; motivo: string }>;
}

/**
 * Correcciones editoriales de anclas aprobadas en el codebook v2 (C-201): forman parte obligatoria del catálogo.
 * Si faltan, la fábrica volvería a producir el texto del v1 que retiraban (el ancla −2 de D09 citaba un lema).
 */
export const ANCLAS_V2_OBLIGATORIAS = ['D09.menos2'] as const;

/**
 * Un codebook v2 vale entero o no vale: los dos polos de cada eje del paquete y las correcciones de anclas
 * obligatorias. Así un catálogo parcial no mezcla etiquetas del v1 con una procedencia que dice v2.
 */
export function comprobarCodebook(codebook: CodebookV2, ejes: readonly string[]): void {
  const faltan: string[] = [];
  for (const eje of ejes) {
    for (const polo of ['menos2', 'mas2'] as const) {
      const etiqueta = codebook.ejes[eje]?.[polo];
      if (typeof etiqueta !== 'string' || etiqueta.trim() === '') faltan.push(`${eje}.${polo}`);
    }
  }
  for (const lugar of ANCLAS_V2_OBLIGATORIAS) {
    const [eje, polo] = lugar.split('.') as [string, 'menos2' | 'mas2'];
    const ancla = codebook.anclas?.[eje]?.[polo];
    if (typeof ancla !== 'string' || ancla.trim() === '') faltan.push(`anclas.${lugar}`);
  }
  if (faltan.length) throw new Error(`El codebook ${codebook.version} está incompleto; falta: ${faltan.join(', ')}. No se mezcla con el v1.`);
}

/**
 * Nombres que la heurística no reconoce, revisados a mano: por archivo, registro y campo. La lista vive en el
 * repo privado, porque lleva los nombres; aquí solo se aplica, y falla si un registro ya no lo necesita.
 */
export interface RevisionNombres {
  /** Huella del paquete revisado (`huellaPaquete`): si el paquete cambia, la revisión deja de valer. */
  paquete: string;
  omitir: { archivo: string; id: string; campo: string; texto: string }[];
}

/** Lector de CSV con comillas, BOM y finales CRLF. */
export function leerCsv(texto: string): Record<string, string>[] {
  const t = texto.replace(/^﻿/, '');
  const filas: string[][] = [];
  let fila: string[] = [];
  let campo = '';
  let entreComillas = false;
  for (let i = 0; i < t.length; i += 1) {
    const c = t[i] as string;
    if (entreComillas) {
      if (c === '"') {
        if (t[i + 1] === '"') {
          campo += '"';
          i += 1;
        } else entreComillas = false;
      } else campo += c;
    } else if (c === '"') entreComillas = true;
    else if (c === ',') {
      fila.push(campo);
      campo = '';
    } else if (c === '\n') {
      fila.push(campo.replace(/\r$/, ''));
      filas.push(fila);
      fila = [];
      campo = '';
    } else campo += c;
  }
  if (campo !== '' || fila.length > 0) {
    fila.push(campo.replace(/\r$/, ''));
    filas.push(fila);
  }
  const cabecera = filas.shift() ?? [];
  return filas.filter((f) => f.some((x) => x !== '')).map((f) => Object.fromEntries(cabecera.map((h, i) => [h.trim(), (f[i] ?? '').trim()])));
}

const idCandidatura = (id: string) => ID_CANDIDATURA[id] ?? id;
// ── Nombres de personas (D-025, C-118) ──
// Al repo público no pasa ningún nombre de persona: ni en los textos propios (localizadores, títulos de fuentes),
// que pierden la atribución, ni en las citas y los resúmenes, donde el nombre se cambia por «[nombre omitido]».
// Es una heurística: reconoce tratamientos, cargos, actos atribuidos, «según…», nombres de pila con apellido,
// apellidos sueltos tras «Gobierno de…» y párrafos que empiezan por una persona, y respeta instituciones, lugares
// y medios. Lo que no reconoce se omite con la revisión privada (RevisionNombres). Las URL de las fuentes se
// conservan. La prueba de datos exige que todo lo publicado ya haya pasado por aquí.
const PALABRA = String.raw`\p{Lu}\p{Ll}[\p{L}'’-]*`;
const NOMBRE = String.raw`${PALABRA}(?:\s+${PALABRA}){0,2}`;
/** Partículas dentro de un nombre: «de», «del», «de la», «de los», «de las». */
const PARTICULA = String.raw`(?:de\s+(?:la\s+|los\s+|las\s+)?|del\s+)`;
/**
 * Nombres de pila frecuentes: seguidos de un apellido señalan a una persona. Se quedan fuera los que abren
 * nombres de lugar o de programa («San Vicente del…», «Marina Alta», «Soledad No Deseada», «Pilar Europeo…»).
 */
const PILA = [
  'Abel', 'Ada', 'Adela', 'Adolfo', 'Adrián', 'Agustín', 'Aina', 'Ainhoa', 'Aitor', 'Alberto', 'Alejandro', 'Alfonso', 'Alfredo', 'Álvaro', 'Amaia', 'Ana',
  'Ander', 'Andoni', 'Andrea', 'Andrés', 'Ángel', 'Ángela', 'Antoni', 'Antonia', 'Antonio', 'Arantza', 'Arnaldo', 'Arnau', 'Asier', 'Aurelio', 'Beatriz',
  'Begoña', 'Borja', 'Bruno', 'Camilo', 'Carles', 'Carlos', 'Carme', 'Carmen', 'Carolina', 'Cayetana', 'Celia', 'Cristina', 'Daniel', 'David', 'Diego',
  'Eduardo', 'Elena', 'Elisa', 'Emiliano', 'Emilio', 'Enrique', 'Ernest', 'Esther', 'Eugenio', 'Eva', 'Federico', 'Felipe', 'Fernando', 'Francesc',
  'Francisco', 'Gabriel', 'Gemma', 'Gerardo', 'Germán', 'Gonzalo', 'Guillermo', 'Hugo', 'Ibon', 'Ignacio', 'Iker', 'Iñaki', 'Íñigo', 'Ione', 'Iratxe',
  'Irene', 'Isabel', 'Itziar', 'Jaime', 'Jaume', 'Javier', 'Jesús', 'Joan', 'Joaquín', 'Jon', 'Jordi', 'Jorge', 'José', 'Josefa', 'Josep', 'Josu', 'Juan',
  'Juana', 'Julia', 'Julio', 'Laia', 'Laura', 'Leire', 'Leonor', 'Lidia', 'Lluís', 'Lorena', 'Luis', 'Luisa', 'Macarena', 'Manuel', 'Manuela', 'Marcos',
  'Margarita', 'María', 'Mariano', 'Mario', 'Marta', 'Mateo', 'Matías', 'Meritxell', 'Mertxe', 'Miguel', 'Mikel', 'Mireia', 'Miren', 'Míriam', 'Mónica',
  'Montserrat', 'Nadia', 'Nerea', 'Néstor', 'Neus', 'Noelia', 'Núria', 'Nuria', 'Olga', 'Óscar', 'Oriol', 'Pablo', 'Patxi', 'Pau', 'Paula', 'Pedro',
  'Pepa', 'Pere', 'Rafael', 'Ramiro', 'Ramón', 'Raquel', 'Ricardo', 'Roberto', 'Rocío', 'Rodrigo', 'Rubén', 'Samuel', 'Santiago', 'Sara', 'Sergio',
  'Sílvia', 'Silvia', 'Sofía', 'Susana', 'Teresa', 'Tomás', 'Toni', 'Unai', 'Valentín', 'Víctor', 'Xabier', 'Xavier', 'Ximo', 'Xosé', 'Yolanda',
];
/** Comunidades, provincias, islas, ciudades, países y regiones: tras «Gobierno de…» o en «según…» no son personas. */
const LUGARES = new Set([
  'España', 'Andalucía', 'Aragón', 'Asturias', 'Baleares', 'Balears', 'Canarias', 'Cantabria', 'Castilla', 'Cataluña', 'Catalunya', 'Extremadura', 'Galicia',
  'Galiza', 'Madrid', 'Murcia', 'Navarra', 'Nafarroa', 'Euskadi', 'Rioja', 'Valencia', 'València', 'Ceuta', 'Melilla', 'Álava', 'Araba', 'Albacete', 'Alicante',
  'Alacant', 'Almería', 'Ávila', 'Badajoz', 'Barcelona', 'Bizkaia', 'Vizcaya', 'Burgos', 'Cáceres', 'Cádiz', 'Castellón', 'Castelló', 'Córdoba', 'Cuenca',
  'Gipuzkoa', 'Guipúzcoa', 'Girona', 'Gerona', 'Granada', 'Guadalajara', 'Huelva', 'Huesca', 'Jaén', 'León', 'Lleida', 'Lérida', 'Lugo', 'Málaga', 'Ourense',
  'Orense', 'Palencia', 'Pontevedra', 'Salamanca', 'Segovia', 'Sevilla', 'Soria', 'Tarragona', 'Teruel', 'Toledo', 'Valladolid', 'Zamora', 'Zaragoza', 'Coruña',
  'Tenerife', 'Mallorca', 'Menorca', 'Ibiza', 'Eivissa', 'Formentera', 'Lanzarote', 'Fuerteventura', 'Bilbao', 'Vitoria', 'Gasteiz', 'Pamplona', 'Iruñea',
  'Donostia', 'Vigo', 'Gijón', 'Oviedo', 'Santander', 'Logroño', 'Mérida', 'Europa', 'África', 'América', 'Asia', 'Oceanía', 'Iberoamérica', 'Francia',
  'Portugal', 'Alemania', 'Italia', 'Marruecos', 'Argelia', 'Mauritania', 'Túnez', 'Libia', 'Egipto', 'Israel', 'Palestina', 'Gaza', 'Ucrania', 'Rusia',
  'China', 'Japón', 'India', 'Irán', 'Irak', 'Siria', 'Turquía', 'Grecia', 'Polonia', 'Hungría', 'Rumanía', 'Suecia', 'Noruega', 'Finlandia', 'Dinamarca',
  'Irlanda', 'Bélgica', 'Holanda', 'Austria', 'Suiza', 'Venezuela', 'Cuba', 'Argentina', 'Chile', 'Colombia', 'Perú', 'Bolivia', 'Ecuador', 'México',
  'Brasil', 'Uruguay', 'Paraguay', 'Nicaragua', 'Honduras', 'Guatemala', 'Panamá', 'Canadá', 'Senegal', 'Níger', 'Malí', 'Nigeria', 'Sudán', 'Guinea',
  'Gibraltar', 'Andorra', 'Sáhara',
]);
/** Palabras de instituciones, organismos y medios: una frase que las lleva no es una persona. */
const INSTITUCION = new Set([
  'Naciones', 'Unidas', 'Unión', 'Europea', 'Europeo', 'Comisión', 'Consejo', 'Parlamento', 'Tribunal', 'Banco', 'Fondo', 'Organización', 'Agencia',
  'Oficina', 'Instituto', 'Institut', 'Defensor', 'Defensora', 'Cortes', 'Congreso', 'Senado', 'Gobierno', 'Ministerio', 'Junta', 'Generalitat', 'Xunta',
  'Diputación', 'Cabildo', 'Ayuntamiento', 'Comunidad', 'Guardia', 'Policía', 'Fiscalía', 'Audiencia', 'Autoridad', 'Observatorio', 'Plataforma',
  'Asociación', 'Confederación', 'Federación', 'Sindicato', 'Cámara', 'Colegio', 'Academia', 'Universidad', 'Fundación', 'Cruz', 'Roja', 'Cáritas', 'Iglesia',
  'Conferencia', 'Estado', 'Administración', 'Servicio', 'Sistema', 'Red', 'Grupo', 'Foro', 'Consorcio', 'Corporación', 'Sociedad', 'Centro', 'Programa',
  'Plan', 'Ley', 'Estrategia', 'Pacto', 'Acuerdo', 'Carta', 'Constitución', 'Estatuto', 'Código', 'Directiva', 'Reglamento', 'Informe', 'Encuesta',
  'Estudio', 'Barómetro', 'Índice', 'Anuario', 'Memoria', 'Boletín', 'Mundial', 'Internacional', 'Nacional', 'General', 'Central', 'Social', 'Económico',
  'Seguridad', 'Salud', 'Trabajo', 'Empleo', 'Estadística', 'Hacienda', 'Justicia', 'Defensa', 'Interior', 'Poder', 'Real', 'Formación', 'Garantía',
  'Participación', 'Fiscal', 'Mar', 'Costas', 'Nación', 'Transición', 'Diario', 'Periódico', 'País', 'Mundo', 'Vanguardia', 'Confidencial', 'Razón',
  'Público', 'Expansión', 'Cadena', 'Radio', 'Televisión', 'Prensa', 'International', 'Institute', 'Office', 'Agency', 'Bank', 'Fund', 'Council',
  'Commission', 'Union', 'Organization', 'Foundation', 'University', 'Center', 'Centre', 'Forum', 'Network', 'Watch', 'Rights', 'Statistics', 'Monitor',
  'Survey', 'Report', 'Times', 'Post', 'News', 'Press', 'Journal',
]);
/** Artículos que abren el nombre de un medio o de una institución («según El País»), no el de una persona. */
const ARTICULOS = new Set(['El', 'La', 'Los', 'Las', 'Els', 'Les', 'O', 'A', 'Os', 'As']);
const esInstitucion = (frase: string) => {
  const palabras = frase.split(/[\s-]+/u).filter((p) => /^\p{Lu}/u.test(p));
  return ARTICULOS.has(palabras[0] ?? '') || palabras.some((p) => INSTITUCION.has(p) || LUGARES.has(p));
};
const CARGO = String.raw`(?:[Pp]resident[ae]?|[Mm]inistr[oa]|[Cc]onseller[a]?|[Cc]onsejer[oa]|[Ll]ehendakari|[Aa]lcalde(?:sa)?|[Pp]ortavoz|[Ll]íder|[Ss]ecretari[oa] general|[Cc]andidat[oa]|[Dd]iputad[oa]|[Ss]enador[a]?|[Dd]elegad[oa]|[Oo]positor[a]?)`;
const ACTO = String.raw`(?:[Rr]ueda de prensa|[Cc]omparecencia|[Cc]omunicado|[Ee]ntrevista(?: propia| de \p{Lu}{2,})?)`;
/** Instituciones y programas con nombre de persona («ayudas Margarita Salas»): no se tocan. */
const ENTIDAD = ['Ayudas', 'Becas', 'Beca', 'Premios', 'Premio', 'Programa', 'Plan', 'Ley', 'Fundación', 'Instituto', 'Hospital', 'Colegio', 'Centro', 'Aeropuerto', 'Calle', 'Avenida', 'Plaza', 'Universidad', 'Universitat', 'Biblioteca', 'Teatro', 'Museo', 'Estadio', 'Puerto', 'Parque', 'Cátedra', 'Escuela', 'Residencia', 'Estación', 'Paseo', 'Barrio', 'Contratos', 'Convocatoria']
  .map((p) => `[${p[0]}${p[0]!.toLowerCase()}]${p.slice(1)}`)
  .join('|');
/** Palabras que abren un párrafo sin ser una persona («También ha criticado…»). */
const COMUNES = new Set(['También', 'Además', 'Ayer', 'Hoy', 'Ahora', 'Este', 'Esta', 'Esto', 'Ese', 'Esa', 'Eso', 'Ello', 'Todo', 'Toda', 'Nadie', 'Nada', 'Cada', 'Quien', 'Nunca', 'Siempre', 'Así', 'Antes', 'Luego', 'Mientras', 'Aunque', 'Pero', 'Por', 'Para', 'Desde', 'Hasta', 'Tras', 'Durante', 'Cuando', 'Donde', 'Como', 'Ella', 'Ellos', 'Ellas', 'Nosotros', 'Usted', 'Ustedes', 'Se', 'Le', 'Lo', 'La', 'El', 'Los', 'Las', 'Un', 'Una', 'Su', 'Sus', 'Ya', 'No', 'Sí', 'Hay', 'Otro', 'Otra', 'Mucho', 'Mucha', 'Muchos', 'Muchas']);
const OMITIDO = '[nombre omitido]';
const RE_ACTO = new RegExp(String.raw`(?<!\p{L})(${ACTO})\s+(?:de|a)\s+${NOMBRE}`, 'gu');
const RE_REUNION = new RegExp(String.raw`(?<!\p{L})(reunión|encuentro)\s+con\s+${NOMBRE}`, 'gu');
const RE_CARGO = new RegExp(String.raw`(?<!\p{L})((?:el|la|del|al|els|les)\s+${CARGO})\s+${NOMBRE}`, 'gu');
const RE_SEGUN = new RegExp(String.raw`(?<!\p{L})([Ss]egún)\s+(${PALABRA}(?:\s+${PARTICULA}?${PALABRA}){1,3})`, 'gu');
const RE_PILA = new RegExp(String.raw`(?<!(?:${ENTIDAD})\s)(?<!\p{L})(?:${PILA.join('|')})(?!\p{L})(?:\s+${PARTICULA}?${PALABRA}){1,3}(?:\s+[IVX]+(?!\p{L}))?`, 'gu');
/** Apellido suelto tras un gobierno, una etapa o una ley atribuida a alguien («el Gobierno de Apellido»). */
const RE_GOBIERNO = new RegExp(
  String.raw`(?<!\p{L})((?:[Gg]obiernos?|[Ee]jecutivo|[Ll]egislación(?: laboral)?|[Rr]eformas?(?: laborale?s?)?|[Ee]tapa|[Ee]ra|[Mm]andato|[Pp]residencia|[Rr]égimen|[Dd]ictadura)\s+(?:de|del))\s+(${PALABRA})(?![\p{L}'’-])(?!\s+${PARTICULA}?\p{Lu})`,
  'gu',
);
const RE_PARRAFO = new RegExp(String.raw`«(${NOMBRE})(?=\s+(?:ha|han|había)\s+\p{Ll}+(?:do|da|to|cho)(?!\p{L}))`, 'gu');

/** Quita nombres de personas de un texto que va al repo público (D-025). */
export const sinNombres = (texto: string) =>
  texto
    .replace(/\s*\((?:Sr|Sra|Señor|Señora|D|Dña)\.?\s[^)]*\)/gu, '')
    .replace(/\b(?:Sr|Sra|Señor|Señora)\.?\s+[A-ZÁÉÍÓÚÑ][\p{L}-]*(?:\s+[A-ZÁÉÍÓÚÑ][\p{L}-]*)*/gu, OMITIDO)
    .replace(RE_ACTO, '$1')
    .replace(RE_REUNION, '$1')
    .replace(RE_CARGO, `$1 ${OMITIDO}`)
    .replace(RE_SEGUN, (m, segun: string, frase: string) => (esInstitucion(frase) ? m : `${segun} ${OMITIDO}`))
    .replace(RE_PILA, OMITIDO)
    .replace(RE_GOBIERNO, (m, previo: string, palabra: string) => (LUGARES.has(palabra) || INSTITUCION.has(palabra) ? m : `${previo} ${OMITIDO}`))
    .replace(RE_PARRAFO, (m, n: string) => (COMUNES.has(n.split(/\s+/)[0]!) ? m : `«${OMITIDO}`));

/** Localiza un campo («a.b») de un registro por archivo e id; falla sin dar textos si el registro no existe. */
function campoDe(archivos: Record<string, unknown>, lugar: { archivo: string; id: string; campo: string }) {
  const contenido = archivos[lugar.archivo];
  const listas = contenido && typeof contenido === 'object' ? Object.values(contenido).filter((v): v is Record<string, unknown>[] => Array.isArray(v)) : [];
  const registro = listas.flat().find((x) => x && typeof x === 'object' && x.id === lugar.id);
  if (!registro) throw new Error(`Revisión de nombres: no encuentro ${lugar.archivo} ${lugar.id}.`);
  const claves = lugar.campo.split('.');
  let padre: Record<string, unknown> | undefined = registro;
  for (const c of claves.slice(0, -1)) padre = padre?.[c] as Record<string, unknown> | undefined;
  const ultima = claves.at(-1)!;
  return { padre, ultima, valor: padre?.[ultima] };
}
const escaparRegExp = (texto: string) => texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/**
 * Aplica la revisión privada de nombres: en cada registro y campo señalado, el texto pasa a «[nombre omitido]».
 * Falla si el registro no existe o ya no contiene el texto, para que la lista no se quede vieja. Los mensajes
 * de error dan el archivo, el registro y el campo, nunca el nombre.
 */
export function aplicarRevision(archivos: Record<string, unknown>, revision: RevisionNombres | undefined) {
  for (const r of revision?.omitir ?? []) {
    const { padre, ultima, valor } = campoDe(archivos, r);
    const patron = new RegExp(`(?<![\\p{L}\\p{N}])${escaparRegExp(r.texto)}(?![\\p{L}\\p{N}])`, 'gu');
    if (!padre || typeof valor !== 'string' || !patron.test(valor)) {
      throw new Error(`Revisión de nombres: ${r.archivo} ${r.id} ${r.campo} ya no contiene el texto que hay que omitir.`);
    }
    padre[ultima] = valor.replace(patron, OMITIDO);
  }
}
const fechaValida = (f: string) => /^\d{4}-\d{2}-\d{2}$/.test(f);
const recortar = (texto: string, maximo: number, avisos: { recortes: number }) => {
  if (texto.length <= maximo) return texto;
  avisos.recortes += 1;
  return `${texto.slice(0, maximo - 1).trimEnd()}…`;
};
/** Texto libre que va al repo público: sin nombres de personas y dentro del máximo del contrato. */
const publico = (texto: string, maximo: number, avisos: { recortes: number }) => recortar(sinNombres(texto), maximo, avisos);
const tipoFuente = (tipo: string): Fuente['tipo'] =>
  tipo.includes('organismo') ? 'oficial' : tipo.includes('candidatura') ? 'programa' : tipo.includes('académico') ? 'estudio' : tipo.includes('medio') ? 'prensa' : 'otra';

const ROMANOS: [number, string][] = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
/** Legislatura de una votación del Congreso a partir de su URL de datos abiertos («…/Leg15/…» → «XV»). */
export function legislaturaDeVotacion(url: string | undefined): string {
  const n = Number(/\/Leg(\d{1,2})\//.exec(url ?? '')?.[1]);
  if (!Number.isInteger(n) || n < 1 || n > 39) throw new Error(`Votación sin legislatura reconocible: ${url ?? '(sin URL)'}`);
  let resto = n;
  let romano = '';
  for (const [valor, letra] of ROMANOS) while (resto >= valor) { romano += letra; resto -= valor; }
  return romano;
}

export interface Salida {
  archivos: Record<string, unknown>;
  informe: string;
}

export function migrar(entrada: Entrada): Salida {
  const avisos = { soloVotos: 0, recortes: 0, medidasSinFuente: 0, medidasSinTema: 0, posicionesSinFuente: 0, ejesSecundarios: 0, noAptosAsignacion: 0 };
  const csv = (archivo: ArchivoPaquete) => leerCsv(entrada.paquete[archivo]);
  const congreso = leerCsv(entrada.congreso);
  const generales = Object.fromEntries(leerCsv(entrada.generales).map((r) => [r.clave as string, r]));
  const fechaResultados = [...congreso.map((r) => r.fecha_consulta as string)].sort().at(-1) ?? FECHA_MANUAL;
  const meta = (tipo: string, fecha: string, aviso?: string) => ({
    tipo,
    version: '0.1.0',
    contrato: VERSION_CONTRATO_MIGRACION,
    fecha,
    generadoPor: 'factory/migrar-29n.ts',
    datosDeEjemplo: false,
    ...(aviso ? { aviso } : {}),
  });
  const AVISO_IA = 'Codificación con IA, pendiente de validación humana.';

  // ── Fuentes ──
  const fuentes = new Map<string, Fuente>();
  const porUrl = new Map<string, string>();
  for (const f of csv('fuentes.csv')) {
    if (!f.url || !fechaValida(f.fecha_consulta ?? '')) continue;
    porUrl.set(f.url, f.fuente_id as string);
  }
  const fuentesCsv = new Map(csv('fuentes.csv').map((f) => [f.fuente_id as string, f]));
  const programas = csv('versiones_programas.csv');
  const programaDe = new Map<string, string>();
  const programasPendientes: [string, string, string][] = [];
  for (const p of programas) {
    if (!p.url || !fechaValida(p.fecha_consulta ?? '') || !p.documento_id) continue;
    const id = `F-${p.documento_id.toUpperCase()}`;
    if (!porUrl.has(p.url)) porUrl.set(p.url, id);
    fuentes.set(id, { id, titulo: sinNombres(`Programa electoral de ${p.candidatura}: «${p.titulo}»`), tipo: 'programa', url: p.url, fechaConsulta: p.fecha_consulta as string, ...(p.sha256 ? { sha256: p.sha256 } : {}) });
    programasPendientes.push([idCandidatura(p.candidatura as string), p.url, id]);
  }
  const usarFuente = (url: string | undefined): string | undefined => {
    if (!url) return undefined;
    const id = porUrl.get(url);
    if (!id) return undefined;
    if (!fuentes.has(id)) {
      const f = fuentesCsv.get(id);
      if (!f) return undefined;
      fuentes.set(id, { id, titulo: publico(f.titulo as string, 1000, avisos), tipo: tipoFuente(f.tipo ?? ''), url: f.url as string, fechaConsulta: f.fecha_consulta as string });
    }
    return id;
  };
  for (const [candidatura, url, id] of programasPendientes) programaDe.set(candidatura, usarFuente(url) ?? id);
  fuentes.set('F-MANUAL-29N', { id: 'F-MANUAL-29N', titulo: 'Manual del votante 29-N, síntesis 1.2 (paquete de datos, repo privado entenderse-fuentes)', tipo: 'estudio', editor: 'Promotor de Entenderse, con Claude y Codex', fechaConsulta: FECHA_MANUAL });
  const fuenteResultados = congreso[0]?.fuente_url;
  if (fuenteResultados) {
    fuentes.set('F-RES-29N', { id: 'F-RES-29N', titulo: 'Ministerio del Interior: escrutinio provisional del Congreso, elecciones generales del 29-N-2026', tipo: 'oficial', url: fuenteResultados, fechaConsulta: fechaResultados });
  }
  for (const r of Object.values(generales)) {
    if (r.fuente_id && r.fuente_url && !fuentes.has(r.fuente_id)) {
      fuentes.set(r.fuente_id, { id: r.fuente_id, titulo: sinNombres(r.fuente_titulo as string), tipo: 'oficial', url: r.fuente_url, fechaConsulta: r.fecha_consulta as string });
    }
  }

  // ── Ejes, bloques y temas ──
  const afirmaciones = csv('afirmaciones.csv');
  const ejesCsv = csv('ejes.csv');
  if (entrada.codebook) comprobarCodebook(entrada.codebook, ejesCsv.map((e) => e.eje_id as string));
  const aptitud = aptitudEjes(entrada.fiabilidad, ejesCsv.map((e) => e.eje_id as string));
  const ejes = ejesCsv.map((e) => ({
    id: e.eje_id as string,
    nombre: sinNombres(e.nombre as string),
    definicion: sinNombres(e.definicion as string),
    polos: {
      menos2: {
        etiqueta: entrada.codebook?.ejes[e.eje_id as string]?.menos2 ?? sinNombres(e.polo_menos2 as string),
        ancla: entrada.codebook?.anclas?.[e.eje_id as string]?.menos2 ?? sinNombres(e.ancla_menos2 as string),
      },
      mas2: {
        etiqueta: entrada.codebook?.ejes[e.eje_id as string]?.mas2 ?? sinNombres(e.polo_mas2 as string),
        ancla: entrada.codebook?.anclas?.[e.eje_id as string]?.mas2 ?? sinNombres(e.ancla_mas2 as string),
      },
    },
    ancla0: e.ancla_0 as string,
    procedencia: pendiente(
      entrada.codebook?.ejes[e.eje_id as string]
        ? ['codebook v1 del manual del 29-N: Claude y Codex', `polos del codebook ${entrada.codebook.version}: Claude`]
        : ['codebook v1 del manual del 29-N: Claude y Codex'],
    ),
    uso: aptitud.get(e.eje_id as string) ? 'comparable' : 'personal',
    orientacion: 'sorteo',
  }));
  const temasCsv = csv('dimensiones_y_prioridades.csv').filter((t) => /^T\d{2}$/.test(t.dimension ?? ''));
  const ejesDeTema = (tema: string) => [...new Set(afirmaciones.filter((a) => a.dimension_tematica === tema).map((a) => a.eje_id as string))].sort();
  const temas = temasCsv.map((t) => ({ id: t.dimension as string, nombre: sinNombres(t.nombre as string), bloqueId: `B${(t.dimension as string).slice(1)}`, ejes: ejesDeTema(t.dimension as string) }));
  // Un bloque por tema: agruparlos es una decisión de diseño que queda para C-201.
  const bloques = temasCsv.map((t) => ({ id: `B${(t.dimension as string).slice(1)}`, nombre: sinNombres(t.nombre as string) }));

  // ── Candidaturas y legislatura ──
  const posicionesCsv = csv('posiciones.csv');
  const medidasCsv = csv('medidas.csv');
  const resultados = new Map(congreso.map((r) => [r.candidatura_id as string, r]));
  const sinFila = Object.fromEntries(
    Object.values(generales)
      .filter((r) => (r.clave as string).startsWith('nombre:'))
      .map((r) => [(r.clave as string).slice('nombre:'.length), r]),
  );
  const ids = [...new Set([...posicionesCsv.map((p) => idCandidatura(p.candidatura as string)), ...congreso.map((r) => r.candidatura_id as string)])].sort();
  const candidaturas: Candidatura[] = ids.map((id) => {
    const r = resultados.get(id);
    const s = sinFila[id];
    const citas: Cita[] = [];
    if (r && fuentes.has('F-RES-29N')) citas.push({ fuenteId: 'F-RES-29N' });
    if (s?.fuente_id) citas.push({ fuenteId: s.fuente_id });
    const programa = programaDe.get(id);
    if (programa) citas.push({ fuenteId: programa });
    return { id, nombre: r?.nombre_oficial ?? s?.valor ?? id, siglas: r?.siglas_oficiales ?? s?.siglas ?? id, fuentes: citas.length ? citas : [{ fuenteId: 'F-MANUAL-29N' }] };
  });

  const num = (clave: string) => Number(generales[clave]?.valor);
  const legislatura = {
    meta: meta('legislatura', fechaResultados, 'Resultados provisionales del Ministerio del Interior; los oficiales los publicará la Junta Electoral Central en el BOE.'),
    legislatura: generales.legislatura?.valor ?? 'XVI',
    eleccion: { tipo: 'generales', camara: 'congreso', fecha: '2026-11-29' },
    estado: congreso.every((r) => r.estado === 'oficial') ? 'oficial' : 'provisional',
    escanosTotales: num('escanos'),
    participacion: num('participacion'),
    constitucionCortes: generales.constitucion?.valor,
    resultados: congreso.map((r) => ({
      candidaturaId: r.candidatura_id,
      nombreOficial: r.nombre_oficial,
      siglasOficiales: r.siglas_oficiales,
      votos: Number(r.votos),
      porcentaje: Number(r.porcentaje_votos_validos),
      escanos: Number(r.escanos),
    })),
    // P-009, opción por defecto: las candidaturas con escaño (la parte provincial espera a C-104b).
    referencia: congreso.filter((r) => Number(r.escanos) > 0).map((r) => r.candidatura_id),
    fuentes: [{ fuenteId: 'F-RES-29N' }, ...(generales.constitucion?.fuente_id ? [{ fuenteId: generales.constitucion.fuente_id }] : [])],
  };

  // ── Enunciados ──
  if (entrada.asignacion) {
    const ejeDe = new Map(afirmaciones.map((a) => [a.afirmacion_id as string, a.eje_id as string]));
    comprobarAsignacion(entrada.asignacion, new Map(afirmaciones.map((a) => [a.afirmacion_id as string, a.apto_proyeccion !== 'no'])), (id) => aptitud.get(ejeDe.get(id) ?? '') === true);
  }
  const test = new Map(csv('test_40.csv').map((t) => [t.afirmacion_id as string, Number(t.numero)]));
  const enunciados: Enunciado[] = afirmaciones.map((a) => {
    if (a.eje_secundario) avisos.ejesSecundarios += 1;
    const numero = test.get(a.afirmacion_id as string);
    const razonadas = numero ? entrada.opciones[String(numero)] : undefined;
    const e: Enunciado = {
      id: a.afirmacion_id as string,
      texto: sinNombres(a.texto as string),
      temaId: a.dimension_tematica as string,
      ejeId: a.eje_id as string,
      direccion: Number(a.direccion) === -1 ? -1 : 1,
      origen: 'manual29n',
      fuentes: [{ fuenteId: 'F-MANUAL-29N', localizador: 'afirmaciones.csv' }],
      procedencia: pendiente(['manual del 29-N: Claude y Codex']),
    };
    // CC-001: el manual descarta algunos enunciados para proyectar posturas en su eje; se conservan sin servir de ancla.
    if (a.apto_proyeccion === 'no') e.aptoProyeccion = false;
    else if (a.apto_proyeccion !== 'sí') throw new Error(`Enunciado ${a.afirmacion_id}: apto_proyeccion debe ser «sí» o «no».`);
    // C-201: la capa de asignación descarta los que no ordenan en su eje; la procedencia dice quién lo decidió.
    if (entrada.asignacion?.noAptos[e.id]) {
      e.aptoProyeccion = false;
      e.procedencia!.modelos!.push(`no apto en la asignación ${entrada.asignacion.version}: Claude`);
    }
    if (a.explicacion_neutral) e.explicacion = publico(a.explicacion_neutral, 2000, avisos);
    if (a.argumento_a_favor && a.argumento_en_contra) e.argumentos = { aFavor: publico(a.argumento_a_favor, 2000, avisos), enContra: publico(a.argumento_en_contra, 2000, avisos) };
    if (numero) e.test29n = { numero };
    if (razonadas?.contexto) e.contexto = publico(razonadas.contexto, 1000, avisos);
    if (razonadas?.opciones?.length) e.opcionesRazonadas = razonadas.opciones.map((o) => ({ valor: o.v, texto: publico(o.texto, 600, avisos) }));
    return e;
  });

  // ── Posiciones (canal «síntesis»: la posición final del manual) ──
  const posiciones: Posicion[] = [];
  for (const p of posicionesCsv) {
    if (p.posicion_final === '' || p.posicion_final === undefined) continue;
    const fuenteId = usarFuente(p.url);
    if (!fuenteId) {
      avisos.posicionesSinFuente += 1;
      continue;
    }
    const confianza = (['alta', 'media', 'baja'] as const).find((c) => c === p.confianza) ?? 'baja';
    // C-210: una postura sostenida solo por votaciones no es una declaración. Va al canal «votos» con su legislatura.
    const soloVotos = !p.posicion_programa && !p.posicion_declaraciones && !!p.posicion_votos;
    const legislatura = soloVotos ? legislaturaDeVotacion(p.url) : undefined;
    if (soloVotos) {
      avisos.soloVotos += 1;
      if (Number(p.posicion_votos) !== Number(p.posicion_final)) throw new Error(`Posición ${p.candidatura} ${p.afirmacion_id}: solo votos, pero la final no coincide con el voto.`);
    }
    posiciones.push({
      candidaturaId: idCandidatura(p.candidatura as string),
      enunciadoId: p.afirmacion_id as string,
      canal: soloVotos ? 'votos' : 'sintesis',
      ...(legislatura ? { legislatura } : {}),
      valor: Number(p.posicion_final),
      margen: MARGEN[confianza],
      confianza,
      cita: { fuenteId, ...(p.pagina ? { localizador: publico(p.pagina, 500, avisos) } : {}), ...(p.cita ? { cita: publico(p.cita, 1000, avisos) } : {}) },
      procedencia: pendiente(MODELOS[p.modelos_sostienen_final ?? 'ninguno'] ?? MODELOS.ninguno),
    });
  }

  anotarParafrasis(posiciones, new Set(enunciados.map((e) => e.id)));

  // ── Medidas ──
  const TIPOS: Record<string, Medida['tipo']> = { 'medida concreta': 'medida', 'declaración genérica': 'declaracion', objetivo: 'objetivo', 'objetivo general': 'objetivo' };
  const medidas: Medida[] = [];
  for (const m of medidasCsv) {
    if (!/^T\d{2}$/.test(m.dimension_sintesis ?? '')) {
      avisos.medidasSinTema += 1;
      continue;
    }
    const fuenteId = usarFuente(m.url);
    if (!fuenteId) {
      avisos.medidasSinFuente += 1;
      continue;
    }
    const medida: Medida = {
      id: (m.medida_id as string).toUpperCase(),
      candidaturaId: idCandidatura(m.candidatura as string),
      temaId: m.dimension_sintesis as string,
      tipo: TIPOS[m.tipo ?? ''] ?? 'medida',
      resumen: publico(m.resumen as string, 2000, avisos),
      cita: { fuenteId, ...(m.pagina ? { localizador: `p. ${m.pagina}` } : {}) },
      procedencia: pendiente(),
    };
    if (m.instrumento) medida.instrumento = publico(m.instrumento, 200, avisos);
    if (m.calendario) medida.calendario = publico(m.calendario, 500, avisos);
    if (m.coste_declarado) medida.coste = publico(m.coste_declarado, 500, avisos);
    if (m.financiacion_declarada) medida.financiacion = publico(m.financiacion_declarada, 1000, avisos);
    medidas.push(medida);
  }

  const porId = <T extends { id: string }>(a: T, b: T) => a.id.localeCompare(b.id);
  // Mismo documento con dos id (C-204, parte 4b): la cita única los une (spec/metodo.md §3.1).
  for (const [id, documento] of Object.entries(MISMO_DOCUMENTO)) {
    const f = fuentes.get(id);
    const doc = fuentes.has(documento);
    if (!f && !doc) continue; // paquete sin ese documento (p. ej., el de las pruebas)
    // Si el paquete trae solo una de las dos, la tabla está desfasada: mejor parar que dejar de unir sin avisar.
    if (!f || !doc) throw new Error(`MISMO_DOCUMENTO: falta la fuente ${f ? documento : id} en el paquete; revisa la tabla (C-204).`);
    fuentes.set(id, { ...f, documento });
  }
  const archivos: Record<string, unknown> = {
    'ejes.json': { meta: meta('ejes', FECHA_MANUAL, 'Ejes del codebook v1 del manual; C-201 los revisa (codebook v2).'), ejes, bloques, temas },
    'candidaturas.json': { meta: meta('candidaturas', fechaResultados), candidaturas },
    'enunciados.json': { meta: meta('enunciados', FECHA_MANUAL, AVISO_IA), enunciados: enunciados.sort(porId) },
    'posiciones.json': {
      meta: meta('posiciones', FECHA_MANUAL, AVISO_IA),
      posiciones: posiciones.sort((a, b) => a.candidaturaId.localeCompare(b.candidaturaId) || a.enunciadoId.localeCompare(b.enunciadoId)),
    },
    'medidas.json': { meta: meta('medidas', FECHA_MANUAL, AVISO_IA), medidas: medidas.sort(porId) },
    'fuentes.json': { meta: meta('fuentes', fechaResultados), fuentes: [...fuentes.values()].sort(porId) },
    'legislatura.json': legislatura,
  };
  aplicarRevision(archivos, entrada.revisionNombres);
  avisos.noAptosAsignacion = Object.keys(entrada.asignacion?.noAptos ?? {}).length;
  return { archivos, informe: informe(archivos, avisos) };
}

function informe(archivos: Record<string, unknown>, avisos: Record<string, number>): string {
  const cands = (archivos['candidaturas.json'] as ArchivoCandidaturas).candidaturas;
  const posiciones = (archivos['posiciones.json'] as { posiciones: Posicion[] }).posiciones;
  const enunciados = (archivos['enunciados.json'] as { enunciados: Enunciado[] }).enunciados;
  const medidas = (archivos['medidas.json'] as { medidas: Medida[] }).medidas;
  const legislatura = archivos['legislatura.json'] as { resultados: { candidaturaId: string; escanos: number }[] };
  const ejes = [...new Set(enunciados.map((e) => e.ejeId))].sort();
  const ejeDe = new Map(enunciados.map((e) => [e.id, e.ejeId]));
  const enTest = new Set(enunciados.filter((e) => e.test29n).map((e) => e.id));
  const lineas = [
    '# Cobertura de la migración del 29-N',
    '',
    'Generado por `factory/migrar-29n.ts` (C-103). No se edita a mano: se rehace al migrar.',
    '',
    `Posiciones documentadas de cada candidatura (canales síntesis y votos; la columna «Votos» dice cuántas son solo de votaciones) sobre los ${enunciados.length} enunciados del manual, por eje; las del test de 40; medidas; escaños provisionales del 29-N. Todo lo codificado por IA está pendiente de validación humana.`,
    '',
    `| Candidatura | Escaños | Posiciones | Votos | ${ejes.join(' | ')} | Test de 40 | Medidas |`,
    `| --- | --- | --- | --- | ${ejes.map(() => '---').join(' | ')} | --- | --- |`,
  ];
  for (const c of cands) {
    const suyas = posiciones.filter((p) => p.candidaturaId === c.id);
    const porEje = ejes.map((e) => suyas.filter((p) => ejeDe.get(p.enunciadoId) === e).length);
    const escanos = legislatura.resultados.find((r) => r.candidaturaId === c.id)?.escanos;
    lineas.push(
      `| ${c.id} | ${escanos ?? '—'} | ${suyas.length} | ${suyas.filter((p) => p.canal === 'votos').length} | ${porEje.join(' | ')} | ${suyas.filter((p) => enTest.has(p.enunciadoId)).length} | ${medidas.filter((m) => m.candidaturaId === c.id).length} |`,
    );
  }
  lineas.push(
    '',
    '## Avisos de la migración',
    '',
    `- Enunciados con eje secundario en el manual, sin dirección ni peso: ${avisos.ejesSecundarios}. Quedan fuera hasta el codebook v2 (C-201).`,
    `- Posiciones documentadas sin fuente localizable: ${avisos.posicionesSinFuente}. No se migran.`,
    `- Medidas sin tema o sin fuente localizable: ${avisos.medidasSinTema} y ${avisos.medidasSinFuente}. No se migran.`,
    `- Textos recortados al máximo del contrato (con «…»): ${avisos.recortes}.`,
    `- Canal «síntesis» (la posición final del manual) cuando la sostiene un programa o una declaración. Las ${avisos.soloVotos} posturas sostenidas solo por votaciones van al canal «votos» con su legislatura y no cuentan como declaradas (C-210). Programa, votos y declaraciones por separado, con sus fuentes, en C-204.`,
    `- Enunciados descartados para proyectar posturas en su eje: ${enunciados.filter((e) => e.aptoProyeccion === false).length} (${avisos.noAptosAsignacion ?? 0} de ellos por la capa de asignación de C-201, el resto por el manual), con ${posiciones.filter((p) => enunciados.find((e) => e.id === p.enunciadoId)?.aptoProyeccion === false).length} posiciones. Se conservan, pero no sirven de ancla (CC-001).`,
    '- Ejes comparables según el manual: D04, D06 y D07 (exploratorio). El resto, «para conocerte» hasta el codebook v2 y la regla de aptitud (C-201).',
    '- Un bloque de importancia por tema: agruparlos es una decisión de diseño que queda para C-201.',
    '',
  );
  return lineas.join('\n');
}

/**
 * Los rótulos de los polos se leen como títulos y sus anclas como texto corrido: ninguno puede llevar un término
 * vetado (C-108). Se comprueba antes de escribir, sobre lo que se va a escribir.
 */
export function comprobarPolos(archivos: Record<string, unknown>, vetados: ArchivoTerminosVetados): void {
  const { ejes } = archivos['ejes.json'] as { ejes: { id: string; polos: Record<'menos2' | 'mas2', { etiqueta: string; ancla: string }> }[] };
  const textos = ejes.flatMap((e) =>
    (['menos2', 'mas2'] as const).flatMap((p) => [
      { donde: `${e.id}.${p}.etiqueta`, tipo: 'titulo', texto: e.polos[p].etiqueta },
      { donde: `${e.id}.${p}.ancla`, tipo: 'texto', texto: e.polos[p].ancla },
    ]),
  );
  const hallazgos = comprobarVetados(vetados, textos);
  if (hallazgos.length) throw new Error(`Los polos llevan términos vetados: ${hallazgos.map((h) => `${h.donde} (${h.terminoId})`).join(', ')}`);
}

/** Valida cada archivo contra su esquema y la integridad del conjunto; lanza si algo falla. */
export function validar(archivos: Record<string, unknown>): void {
  const problemas: string[] = [];
  const conjunto: Record<string, unknown> = {};
  for (const [nombre, datos] of Object.entries(archivos)) {
    const tipo = (datos as { meta: { tipo: keyof typeof ESQUEMA_POR_TIPO } }).meta.tipo;
    const r = ESQUEMA_POR_TIPO[tipo].safeParse(datos);
    if (!r.success) problemas.push(...r.error.issues.slice(0, 5).map((i) => `${nombre}: ${i.path.join('.')}: ${i.message}`));
    conjunto[tipo] = datos;
  }
  problemas.push(...comprobarIntegridad(conjunto));
  if (problemas.length) throw new Error(`La migración no cumple el contrato:\n${problemas.slice(0, 30).join('\n')}`);
}

// ── Generación ──
/** Lee los archivos permitidos del paquete privado (carpeta manual29n). */
export function leerPaquete(paquete: string): Record<ArchivoPaquete, string> {
  const datos = path.join(paquete, 'sintesis', 'paquete_datos');
  if (!fs.existsSync(datos)) throw new Error(`No encuentro el paquete del manual en ${datos} (repo privado entenderse-fuentes, D-025).`);
  return Object.fromEntries(ARCHIVOS_PERMITIDOS.map((a) => [a, fs.readFileSync(path.join(datos, a), 'utf8')])) as Record<ArchivoPaquete, string>;
}

/** Lee la tabla de fiabilidad por eje del manual (ARCHIVO_FIABILIDAD); sin ella no se genera data/. */
export function leerFiabilidad(paquete: string): string {
  const ruta = path.join(paquete, ARCHIVO_FIABILIDAD);
  if (!fs.existsSync(ruta)) throw new Error(`Falta la tabla de fiabilidad de los ejes (${ARCHIVO_FIABILIDAD}): sin ella no se sabe qué ejes son comparables (C-201).`);
  return fs.readFileSync(ruta, 'utf8');
}

/** Huella del paquete: sha256 de los archivos permitidos, en orden. La revisión de nombres declara la que revisó. */
export function huellaPaquete(paquete: Readonly<Record<ArchivoPaquete, string>>): string {
  const huella = createHash('sha256');
  for (const a of ARCHIVOS_PERMITIDOS) huella.update(`${a}\n${paquete[a] ?? ''}\n`);
  return huella.digest('hex');
}

/**
 * Lo aprobado en público de la revisión privada (factory/revision-nombres.aprobada.json): la huella del paquete
 * revisado y, por cada supresión, su lugar (archivo, registro y campo) con la huella sha256 del campo público
 * ya suprimido, nunca el texto omitido. El campo resultante está en data/, así que nada de esto revela nada:
 * el lugar impide que una copia truncada de la revisión pase, y la huella del resultado, que una supresión
 * cambiada por otra palabra del mismo campo deje el nombre (cuarta revisión del PR #28). Cualquiera puede
 * comprobar la huella contra data/ sin el paquete privado (tests/datos/contrato.test.ts).
 */
export interface RevisionAprobada {
  paquete: string;
  /** «archivo id campo» → sha256 del campo tal como queda en data/. */
  lugares: Record<string, string>;
}

/** sha256 de un texto, en hexadecimal. */
export const huellaTexto = (texto: string) => createHash('sha256').update(texto, 'utf8').digest('hex');

/** Lugar «archivo id campo» a sus partes. */
const partesDe = (lugar: string) => {
  const [archivo = '', id = '', campo = ''] = lugar.split(' ');
  return { archivo, id, campo };
};

/** Huella del campo de un lugar en unos archivos ya generados; undefined si el campo no es un texto. */
export function huellaCampo(archivos: Record<string, unknown>, lugar: string): string | undefined {
  const { valor } = campoDe(archivos, partesDe(lugar));
  return typeof valor === 'string' ? huellaTexto(valor) : undefined;
}

/** Lugar de una supresión: «archivo id campo». */
export const lugarDe = (o: { archivo: string; id: string; campo: string }) => `${o.archivo} ${o.id} ${o.campo}`;

/**
 * Lo que se aprueba en público de una revisión privada: su huella y sus lugares, ordenados, con la huella del
 * campo resultante en los archivos ya generados con esa revisión.
 */
export function aprobacionDe(revision: RevisionNombres, archivos: Record<string, unknown>): RevisionAprobada {
  const lugares: Record<string, string> = {};
  for (const lugar of revision.omitir.map(lugarDe).sort()) {
    const huella = huellaCampo(archivos, lugar);
    if (!huella) throw new Error(`Revisión de nombres: ${lugar} no es un texto.`);
    lugares[lugar] = huella;
  }
  return { paquete: revision.paquete, lugares };
}

/**
 * Comprueba, antes de escribir nada, que cada campo aprobado sale exactamente como se aprobó. Una supresión
 * cambiada por otra palabra del mismo campo, o recortada, da otro texto y para la generación. El mensaje da el
 * lugar, nunca el texto.
 */
export function comprobarResultado(archivos: Record<string, unknown>, aprobada: RevisionAprobada) {
  const distintos = Object.entries(aprobada.lugares)
    .filter(([lugar, huella]) => huellaCampo(archivos, lugar) !== huella)
    .map(([lugar]) => lugar);
  if (distintos.length) {
    throw new Error(`El resultado de la revisión de nombres no coincide con el aprobado en ${distintos.length} campos (${distintos.join('; ')}): revisa la privada y apruébala de nuevo (--aprobar).`);
  }
}

/**
 * Comprueba la revisión privada antes de usarla: su forma, que sea de esta versión del paquete y, si se da la
 * aprobación pública, que lleve exactamente sus supresiones (ni una menos, ni una sin aprobar).
 */
export function comprobarRevision(revision: unknown, huella: string, aprobada?: RevisionAprobada): RevisionNombres {
  const r = revision as Partial<RevisionNombres> | null;
  const entradaValida = (o: unknown) =>
    !!o && typeof o === 'object' && ['archivo', 'id', 'campo', 'texto'].every((k) => typeof (o as Record<string, unknown>)[k] === 'string' && (o as Record<string, string>)[k] !== '');
  if (!r || typeof r !== 'object' || typeof r.paquete !== 'string' || !Array.isArray(r.omitir) || !r.omitir.every(entradaValida)) {
    throw new Error('La revisión privada de nombres está mal formada: hace falta {paquete, omitir: [{archivo, id, campo, texto}]}.');
  }
  if (r.paquete !== huella) throw new Error('La revisión privada de nombres es de otra versión del paquete: revísala y actualiza su huella (--huella).');
  if (aprobada) {
    if (aprobada.paquete !== huella) throw new Error('La revisión aprobada (factory/revision-nombres.aprobada.json) es de otra versión del paquete: revisa la privada y apruébala de nuevo (--aprobar).');
    const tiene = new Set(r.omitir.map(lugarDe));
    const aprobados = Object.keys(aprobada.lugares);
    const faltan = aprobados.filter((l) => !tiene.has(l));
    const sobran = [...tiene].filter((l) => !aprobados.includes(l));
    if (faltan.length || sobran.length || tiene.size !== r.omitir.length) {
      throw new Error(
        `La revisión privada de nombres no coincide con la aprobada: ${faltan.length} supresiones aprobadas que faltan${faltan.length ? ` (${faltan.join('; ')})` : ''}, ${sobran.length} sin aprobar${sobran.length ? ` (${sobran.join('; ')})` : ''}${tiene.size !== r.omitir.length ? ', y lugares repetidos' : ''}.`,
      );
    }
  }
  return r as RevisionNombres;
}

/** Lee y comprueba la aprobación pública de la revisión; sin ella no se genera nada. */
export function leerAprobada(raiz: string): RevisionAprobada {
  const ruta = path.join(raiz, RUTA_APROBADA);
  if (!fs.existsSync(ruta)) throw new Error(`Falta la revisión aprobada (${RUTA_APROBADA}): sin ella no se genera data/ (C-118).`);
  let a: Partial<RevisionAprobada>;
  try {
    a = JSON.parse(fs.readFileSync(ruta, 'utf8'));
  } catch {
    throw new Error('La revisión aprobada está mal formada: no es un JSON válido.');
  }
  const lugares = a?.lugares;
  const lugarValido = (l: string) => l.split(' ').length === 3 && !l.split(' ').includes('');
  if (
    !a ||
    typeof a.paquete !== 'string' ||
    !lugares ||
    typeof lugares !== 'object' ||
    Array.isArray(lugares) ||
    !Object.entries(lugares).every(([l, h]) => lugarValido(l) && typeof h === 'string' && /^[0-9a-f]{64}$/.test(h))
  ) {
    throw new Error('La revisión aprobada está mal formada: hace falta {paquete, lugares: {"archivo id campo": "sha256 del campo resultante"}}.');
  }
  return a as RevisionAprobada;
}

/** Ruta, desde la raíz del repo, de la aprobación pública de la revisión privada de nombres. */
export const RUTA_APROBADA = 'factory/revision-nombres.aprobada.json';

export interface OpcionesGenerar {
  /** Raíz del repo: de ella se leen las opciones y los resultados, y en su data/ se escribe. */
  raiz: string;
  /** Carpeta manual29n del repo privado. */
  paquete: string;
  /** No escribe: devuelve lo que no coincide con lo que hay. */
  comprobar?: boolean;
}

/** Lee la revisión privada, la comprueba (contra la aprobada si se da) y migra el paquete, sin escribir nada. */
function preparar(raiz: string, paquete: string, aprobada?: RevisionAprobada): { salida: Salida; revision: RevisionNombres } {
  const archivosPaquete = leerPaquete(paquete);
  const rutaRevision = path.join(paquete, 'revision-nombres.json');
  if (!fs.existsSync(rutaRevision)) throw new Error('Falta la revisión privada de nombres (manual29n/revision-nombres.json): sin ella no se genera data/ (C-118).');
  let bruta: unknown;
  try {
    bruta = JSON.parse(fs.readFileSync(rutaRevision, 'utf8'));
  } catch {
    throw new Error('La revisión privada de nombres está mal formada: no es un JSON válido.');
  }
  const revision = comprobarRevision(bruta, huellaPaquete(archivosPaquete), aprobada);
  const leer = (ruta: string) => fs.readFileSync(ruta, 'utf8');
  const salida = migrar({
    paquete: archivosPaquete,
    opciones: {
      ...JSON.parse(leer(path.join(raiz, 'base/prototipo-29n/datos/opciones_01_20.json'))),
      ...JSON.parse(leer(path.join(raiz, 'base/prototipo-29n/datos/opciones_21_40.json'))),
    },
    congreso: leer(path.join(raiz, 'fuentes/resultados-29n/congreso.csv')),
    generales: leer(path.join(raiz, 'fuentes/resultados-29n/generales.csv')),
    revisionNombres: revision,
    fiabilidad: leerFiabilidad(paquete),
    ...(fs.existsSync(path.join(raiz, CODEBOOK)) ? { codebook: JSON.parse(leer(path.join(raiz, CODEBOOK))) as CodebookV2 } : {}),
    ...(fs.existsSync(path.join(raiz, ASIGNACION)) ? { asignacion: JSON.parse(leer(path.join(raiz, ASIGNACION))) as AsignacionV2 } : {}),
  });
  validar(salida.archivos);
  comprobarPolos(salida.archivos, JSON.parse(leer(path.join(raiz, 'content/terminos-vetados.json'))) as ArchivoTerminosVetados);
  return { salida, revision };
}

/**
 * Aprueba en público la revisión privada tal como está: su huella, sus lugares y la huella de cada campo
 * resultante. Solo tras revisar a mano la lista privada.
 */
export function aprobar(raiz: string, paquete: string): RevisionAprobada {
  const { salida, revision } = preparar(raiz, paquete);
  const aprobada = aprobacionDe(revision, salida.archivos);
  fs.mkdirSync(path.join(raiz, path.dirname(RUTA_APROBADA)), { recursive: true });
  fs.writeFileSync(path.join(raiz, RUTA_APROBADA), `${JSON.stringify(aprobada, null, 2)}\n`);
  return aprobada;
}

/**
 * Genera data/ desde el paquete privado. Antes de escribir nada exige la revisión privada de nombres de esta
 * versión del paquete, con exactamente las supresiones aprobadas en factory/revision-nombres.aprobada.json: si
 * falta, está mal formada, es de otra versión o le falta o sobra una supresión, se para sin tocar los destinos.
 * Tampoco escribe si algún campo aprobado no sale exactamente con la huella aprobada.
 */
export function generar({ raiz, paquete, comprobar = false }: OpcionesGenerar): { distintos: string[]; escritos: number } {
  const aprobada = leerAprobada(raiz);
  const { salida } = preparar(raiz, paquete, aprobada);
  comprobarResultado(salida.archivos, aprobada);
  const leer = (ruta: string) => fs.readFileSync(ruta, 'utf8');
  const destino = (nombre: string) => path.join(raiz, 'data', nombre);
  const texto = (d: unknown) => `${JSON.stringify(d, null, 2)}\n`;
  const rutaInforme = path.join(raiz, 'factory/informes/cobertura-29n.md');
  if (comprobar) {
    const distintos = Object.entries(salida.archivos)
      .filter(([n, d]) => !fs.existsSync(destino(n)) || leer(destino(n)) !== texto(d))
      .map(([n]) => n);
    if (!fs.existsSync(rutaInforme) || leer(rutaInforme) !== salida.informe) distintos.push('factory/informes/cobertura-29n.md');
    return { distintos, escritos: 0 };
  }
  fs.mkdirSync(path.join(raiz, 'data'), { recursive: true });
  for (const [nombre, d] of Object.entries(salida.archivos)) fs.writeFileSync(destino(nombre), texto(d));
  fs.mkdirSync(path.dirname(rutaInforme), { recursive: true });
  fs.writeFileSync(rutaInforme, salida.informe);
  return { distintos: [], escritos: Object.keys(salida.archivos).length };
}

// ── Ejecución ──
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const args = process.argv.slice(2);
  const i = args.indexOf('--paquete');
  const paquete = path.resolve(i >= 0 ? (args[i + 1] as string) : path.join(process.env.ENTENDERSE_FUENTES ?? path.join(RAIZ, '..', 'entenderse-fuentes'), 'manual29n'));
  try {
    if (args.includes('--huella')) {
      console.log(huellaPaquete(leerPaquete(paquete)));
    } else if (args.includes('--aprobar')) {
      // Solo tras revisar a mano la lista privada: deja en público su huella, sus lugares y la huella de cada campo resultante, nunca los textos.
      const aprobada = aprobar(RAIZ, paquete);
      console.log(`Aprobadas ${Object.keys(aprobada.lugares).length} supresiones en ${RUTA_APROBADA}.`);
    } else if (args.includes('--comprobar')) {
      const { distintos } = generar({ raiz: RAIZ, paquete, comprobar: true });
      if (distintos.length) {
        console.error(`No coincide con lo que genera la migración: ${distintos.join(', ')}`);
        process.exit(1);
      }
      console.log('data/ coincide con la migración del 29-N.');
    } else {
      const { escritos } = generar({ raiz: RAIZ, paquete });
      console.log(`Migrados ${escritos} archivos a data/ e informe en factory/informes/cobertura-29n.md`);
    }
  } catch (e) {
    console.error((e as Error).message);
    process.exit(1);
  }
}
