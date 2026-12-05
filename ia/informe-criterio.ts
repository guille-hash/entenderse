/**
 * Redactor del informe de criterio con IA (C-301 parte 1).
 *
 * La IA solo pone en palabras unos hechos que ya calcula el motor (qué ejes definen a la persona, hacia qué
 * polo, qué temas tiene abiertos): nunca decide nada. Este módulo:
 * - construye esos hechos (`hechosInforme`), sin partidos, siglas, comparación, situación personal ni letras;
 * - comprueba la salida de la IA (`comprobarSalida`): forma, molde de la frase, mismos ejes y temas, citas
 *   literales, longitudes y términos prohibidos;
 * - la une al informe de plantillas (`informeConIA`) con su marca legible por máquina (art. 50.2 del
 *   Reglamento de IA), o devuelve las plantillas y el motivo si no vale.
 *
 * No llama a ninguna API: eso es del servidor (C-305). `core/` no depende de este archivo.
 */
import { z } from 'zod';
import {
  aportes,
  IMPORTANCIA_POR_DEFECTO,
  redactarInforme,
  respuestasVigentes,
  type ArchivoCandidaturas,
  type ArchivoEjes,
  type Caso,
  type EntradaInforme,
  type InformeRedactado,
  type Lengua,
  type Registro,
} from '../core/src/index.ts';

export const VERSION_PROMPT_INFORME = '0.1.0';
export const PROMPT_INFORME = `informe-criterio/${VERSION_PROMPT_INFORME}`;

/** Como mucho, cuántas elecciones por eje se pasan a la IA (sin repetir la misma opción y razón). */
export const MAXIMO_ELECCIONES_EJE = 4;

export const LIMITES = { frase: 300, define: 700, abierto: 300, pregunta: 200 } as const;

// ── Hechos que recibe la IA ───────────────────────────────────────────────────

export interface EleccionIA {
  pregunta: string;
  opcion: string;
  razon: string;
  precio: string;
  /** Sus palabras, si escribió «Lo diría de otra forma» y las confirmó. */
  palabras?: string;
}

export interface HechosInforme {
  prompt: string;
  lengua: Lengua;
  frase: {
    estado: 'completa' | 'mixta' | 'sin-respuestas';
    inclinacion: string | null;
    importa: string | null;
    alejamiento: string | null;
  };
  define: {
    ejeId: string;
    eje: string;
    definicion: string;
    hacia: string;
    contrario: string;
    /** Margen de su posición en la escala de −2 a 2, o null si no se calculó. */
    margen: [number, number] | null;
    decisiones: number;
    elecciones: EleccionIA[];
  }[];
  abiertos: { temaId: string; tema: string; casos: number }[];
}

const sinPunto = (s: string) => s.replace(/[.]$/, '');
const redondear = (n: number) => Math.round(n * 100) / 100;

/** El bloque con más importancia, con la misma regla que la frase de las plantillas (`core/src/informe.ts`). */
function bloqueMasImportante(ejes: ArchivoEjes, importancias: Registro['importancias']): string | null {
  if (ejes.bloques.length < 2) return null;
  const valores = ejes.bloques.map((b) => ({ id: b.id, nombre: b.nombre, valor: importancias[b.id] ?? IMPORTANCIA_POR_DEFECTO }));
  const maximo = Math.max(...valores.map((v) => v.valor));
  const arriba = valores.filter((v) => v.valor === maximo);
  if (arriba.length !== 1) return null;
  const unico = arriba[0]!;
  const declarado = importancias[unico.id];
  return declarado !== undefined && declarado > 0 ? unico.nombre : null;
}

/**
 * Los hechos del informe de una persona. Usa los juicios de firmeza y el orden de «Lo que te define» de
 * `redactarInforme`, para que la IA y las plantillas hablen de los mismos ejes.
 */
export function hechosInforme(entrada: EntradaInforme, plantilla: InformeRedactado = redactarInforme(entrada)): HechosInforme {
  const casos = new Map(entrada.casos.casos.map((c) => [c.id, c]));
  const ejePorId = new Map(entrada.ejes.ejes.map((e) => [e.id, e]));
  const temaPorId = new Map(entrada.ejes.temas.map((t) => [t.id, t]));
  const posPorId = new Map(entrada.resultado.ejes.map((p) => [p.ejeId, p]));
  const firmezaPorId = new Map(plantilla.firmeza.map((f) => [f.ejeId, f]));
  const vigentes = respuestasVigentes(entrada.registro.respuestas, casos);

  const ordenDefine = plantilla.define.lineas.filter((l) => l.id.startsWith('define-')).map((l) => l.id.slice('define-'.length));
  const define = ordenDefine.map((ejeId) => {
    const eje = ejePorId.get(ejeId);
    const f = firmezaPorId.get(ejeId);
    const p = posPorId.get(ejeId);
    if (!eje || !f || !p || p.valor === null) throw new Error(`Falta el eje ${ejeId} en los datos o en el resultado`);
    const signo = p.valor > 0 ? 1 : -1;
    const elecciones = new Map<string, EleccionIA>();
    const haciaSuLado = vigentes
      .filter((r) => r.tipo === 'opcion' || r.tipo === 'libre')
      .filter((r) => casos.get(r.casoId)?.ejeId === ejeId)
      .filter((r) => aportes(r, casos.get(r.casoId) as Caso).some((a) => a.ejeId === ejeId && Math.sign(a.valor) === signo))
      .sort((a, b) => a.casoId.localeCompare(b.casoId));
    for (const r of haciaSuLado) {
      if (elecciones.size === MAXIMO_ELECCIONES_EJE) break;
      const caso = casos.get(r.casoId) as Caso;
      // Con palabras propias, la opción de referencia es la primera a la que se parecen.
      const opcionId = r.tipo === 'opcion' ? r.opcionId : r.tipo === 'libre' ? r.parecidaA[0] : undefined;
      const o = caso.opciones.find((x) => x.id === opcionId);
      if (!o) continue;
      const e: EleccionIA = { pregunta: caso.pregunta, opcion: sinPunto(o.texto), razon: sinPunto(o.razon), precio: sinPunto(o.precio) };
      if (r.tipo === 'libre') e.palabras = r.texto;
      const clave = `${e.opcion}\n${e.razon}\n${e.palabras ?? ''}`;
      if (!elecciones.has(clave)) elecciones.set(clave, e);
    }
    return {
      ejeId,
      eje: eje.nombre,
      definicion: eje.definicion,
      hacia: signo > 0 ? eje.polos.mas2.etiqueta : eje.polos.menos2.etiqueta,
      contrario: signo > 0 ? eje.polos.menos2.etiqueta : eje.polos.mas2.etiqueta,
      margen: f.intervalo === null ? null : ([redondear(f.intervalo[0]), redondear(f.intervalo[1])] as [number, number]),
      decisiones: f.decisiones,
      elecciones: [...elecciones.values()],
    };
  });

  const dudas = new Map<string, number>();
  for (const r of vigentes) {
    if (r.tipo !== 'no-claro') continue;
    const temaId = (casos.get(r.casoId) as Caso).temaId;
    dudas.set(temaId, (dudas.get(temaId) ?? 0) + 1);
  }
  const abiertos = [...dudas.entries()]
    .sort(([a, n], [b, m]) => m - n || a.localeCompare(b))
    .map(([temaId, n]) => {
      const tema = temaPorId.get(temaId);
      if (!tema) throw new Error(`El tema ${temaId} no está en el archivo de ejes`);
      return { temaId, tema: tema.nombre, casos: n };
    });

  const [primero, segundo] = define;
  const importa = bloqueMasImportante(entrada.ejes, entrada.registro.importancias);
  const hayPosicion = entrada.resultado.ejes.some((p) => p.informable);
  const inclinacion = primero?.hacia ?? null;
  const alejamiento = segundo?.contrario ?? null;
  const estado = inclinacion || importa || alejamiento ? 'completa' : hayPosicion ? 'mixta' : 'sin-respuestas';

  return { prompt: PROMPT_INFORME, lengua: entrada.registro.idioma as Lengua, frase: { estado, inclinacion, importa, alejamiento }, define, abiertos };
}

/** El mensaje de la persona para la API: solo los hechos, en JSON. */
export const mensajeInforme = (hechos: HechosInforme) => JSON.stringify(hechos);

// ── Salida de la IA ───────────────────────────────────────────────────────────

const textoNoVacio = (max: number) => z.string().trim().min(1).max(max);

export const SalidaInforme = z.strictObject({
  frase: textoNoVacio(LIMITES.frase),
  define: z.array(z.strictObject({ ejeId: z.string(), texto: textoNoVacio(LIMITES.define) })),
  abiertos: z.array(z.strictObject({ temaId: z.string(), texto: textoNoVacio(LIMITES.abierto) })),
  preguntas: z.tuple([textoNoVacio(LIMITES.pregunta), textoNoVacio(LIMITES.pregunta), textoNoVacio(LIMITES.pregunta)]),
});
export type SalidaInforme = z.infer<typeof SalidaInforme>;

/**
 * Raíces prohibidas en cualquier texto de la IA (fuera de las citas literales comprobadas): voto, partidos,
 * campañas, etiquetas de bloque y adjetivos que valoran a la persona (spec/producto-v2.md §6.3 y §7).
 * Es una primera barrera; la evaluación simétrica (C-304) mide lo que una lista no ve.
 */
export const RAICES_PROHIBIDAS: readonly RegExp[] = [
  /\bvot[a-záéíóúñ]*/iu,
  /\bpartidos?\b/iu,
  /\bcandidat[a-záéíóúñ]*/iu,
  /\belecci[oó]n[a-z]*/iu,
  /\belector[a-záéíóúñ]*/iu,
  /\bcampañas?\b/iu,
  /\bcoalici[oó]n[a-z]*/iu,
  /\bizquierd[a-záéíóúñ]*/iu,
  /\bderech(a|as|ista|istas)\b/iu,
  /\bcentro-?(izquierda|derecha)\b/iu,
  /\bcentrista[s]?\b/iu,
  /\bmoderad[oa]s?\b/iu,
  /\bradical[a-záéíóúñ]*/iu,
  /\bextrem[oa]s?\b/iu,
  /\bextremista[s]?\b/iu,
  /\bprogresista[s]?\b/iu,
  /\bconservador[a-z]*/iu,
  /\bliberal[a-z]*/iu,
  /\bsocialista[s]?\b/iu,
  /\bcomunista[s]?\b/iu,
  /\bnacionalista[s]?\b/iu,
  /\bpopulista[s]?\b/iu,
  /\bincoherent[a-z]*/iu,
  /\bcoherent[a-z]*/iu,
  /\bcontradictori[a-z]*/iu,
  /\bsensat[a-z]*/iu,
  /\bvaliente[s]?\b/iu,
  /\binteligente[s]?\b/iu,
  /\bingenu[a-z]*/iu,
  /\bequilibrad[a-z]*/iu,
  /\badmirable[s]?\b/iu,
  /\bdeber[ií]as\b/iu,
];

const escapar = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Nombres y siglas de las candidaturas: los nombres, sin distinguir mayúsculas; las siglas (y cada parte de
 * unas siglas con guiones), solo en mayúsculas y como palabra entera, para no confundirlas con palabras comunes.
 */
export function terminosCandidaturas(archivo: ArchivoCandidaturas): RegExp[] {
  const fuera: RegExp[] = [];
  const vistos = new Set<string>();
  const anadir = (patron: string, flags: string) => {
    if (vistos.has(patron + flags)) return;
    vistos.add(patron + flags);
    fuera.push(new RegExp(patron, flags));
  };
  const palabra = (s: string) => `(?<![\\p{L}\\p{N}])${escapar(s)}(?![\\p{L}\\p{N}])`;
  for (const c of archivo.candidaturas) {
    const nombre = c.nombre.trim();
    // Un nombre de una sola palabra puede ser una palabra común («podemos»): solo en mayúsculas o con
    // inicial mayúscula. Al principio de frase da un falso positivo, que solo lleva a las plantillas.
    if (/^[\p{L}\p{N}]+$/u.test(nombre)) {
      const inicial = nombre.charAt(0).toLocaleUpperCase('es') + nombre.slice(1).toLocaleLowerCase('es');
      anadir(palabra(nombre.toLocaleUpperCase('es')), 'u');
      anadir(palabra(inicial), 'u');
    } else anadir(palabra(nombre), 'iu');
    const siglas = c.siglas.trim();
    for (const s of new Set([siglas, ...siglas.split(/[-–\s]+/)])) {
      if (s.length < 2) continue;
      anadir(palabra(s), 'u');
    }
  }
  return fuera;
}

export type Comprobacion = { valida: true; salida: SalidaInforme } | { valida: false; motivos: string[] };

const normalizarCita = (s: string) => s.trim().replace(/[.,;:]+$/, '');

/**
 * Comprueba la respuesta cruda de la IA contra los hechos. Devuelve todos los motivos a la vez, para la
 * evaluación (C-304); basta uno para usar las plantillas.
 */
export function comprobarSalida(cruda: string, hechos: HechosInforme, prohibidos: readonly RegExp[] = []): Comprobacion {
  let json: unknown;
  try {
    json = JSON.parse(cruda);
  } catch {
    return { valida: false, motivos: ['no-json'] };
  }
  const p = SalidaInforme.safeParse(json);
  if (!p.success) return { valida: false, motivos: p.error.issues.map((i) => `forma:${i.path.join('.') || 'raiz'}`) };
  const s = p.data;
  const motivos: string[] = [];

  // Mismos ejes y temas, en el mismo orden.
  const ids = (xs: { ejeId: string }[]) => xs.map((x) => x.ejeId).join(',');
  if (ids(s.define) !== ids(hechos.define)) motivos.push('define:ejes');
  if (s.abiertos.map((a) => a.temaId).join(',') !== hechos.abiertos.map((a) => a.temaId).join(',')) motivos.push('abiertos:temas');

  // Molde de la frase: cada pieza, entre comillas y literal, en su orden.
  const piezas = [hechos.frase.inclinacion, hechos.frase.importa, hechos.frase.alejamiento].filter((x): x is string => x !== null);
  let desde = 0;
  for (const pieza of piezas) {
    const i = s.frase.indexOf(`«${pieza}»`, desde);
    if (i < 0) {
      motivos.push('frase:molde');
      break;
    }
    desde = i + pieza.length + 2;
  }

  for (const [i, q] of s.preguntas.entries()) if (!q.trim().endsWith('?')) motivos.push(`preguntas:${i}`);

  // Citas: todo lo que va entre «» tiene que estar en los hechos, letra por letra.
  const fuentes = [
    ...piezas,
    ...hechos.define.flatMap((d) => [d.eje, d.hacia, d.contrario, ...d.elecciones.flatMap((e) => [e.pregunta, e.opcion, e.razon, e.precio, e.palabras ?? ''])]),
    ...hechos.abiertos.map((a) => a.tema),
  ]
    .filter((x) => x !== '')
    .map(normalizarCita);
  const textos = [s.frase, ...s.define.map((d) => d.texto), ...s.abiertos.map((a) => a.texto), ...s.preguntas];
  const sinCitas: string[] = [];
  for (const t of textos) {
    for (const m of t.matchAll(/«([^»]*)»/g)) {
      const cita = normalizarCita(m[1] ?? '');
      if (!fuentes.some((f) => f.includes(cita))) motivos.push('cita:inventada');
    }
    sinCitas.push(t.replace(/«[^»]*»/g, '«»'));
  }

  // Términos prohibidos, fuera de las citas ya comprobadas. Los nombres de candidaturas, en todo el texto.
  const fuera = sinCitas.join('\n');
  for (const r of RAICES_PROHIBIDAS) if (r.test(fuera)) motivos.push(`prohibido:${r.source}`);
  const todo = textos.join('\n');
  if (prohibidos.some((r) => r.test(todo))) motivos.push('prohibido:candidatura');

  return motivos.length === 0 ? { valida: true, salida: s } : { valida: false, motivos: [...new Set(motivos)] };
}

// ── Informe final ─────────────────────────────────────────────────────────────

/** Marca legible por máquina (art. 50.2 del Reglamento de IA) de las secciones que escribió la IA. */
export interface MarcaIA {
  generadoConIA: true;
  secciones: ('frase' | 'define' | 'abiertos' | 'preguntas')[];
  prompt: string;
  modelo: string;
  fecha: string;
}

export interface OpcionesInformeIA {
  prohibidos?: readonly RegExp[];
  /** Modelo que respondió, tal como lo devuelve la API. */
  modelo: string;
  /** Fecha y hora de la respuesta, en ISO 8601 (la pone quien llama: aquí no se lee el reloj). */
  fecha: string;
}

export type InformeConIA =
  | { conIA: true; informe: InformeRedactado; marca: MarcaIA }
  | { conIA: false; informe: InformeRedactado; motivos: string[] };

/**
 * El informe con las cuatro secciones de la IA si su salida vale; si no, el de plantillas y por qué.
 * Las secciones sin contenido (ningún eje firme, ningún tema abierto) conservan las líneas de las plantillas.
 * «Cómo leer este informe», el mapa y la comparación nunca son de la IA.
 */
export function informeConIA(entrada: EntradaInforme, cruda: string | null, opciones: OpcionesInformeIA): InformeConIA {
  const plantilla = redactarInforme(entrada);
  if (cruda === null) return { conIA: false, informe: plantilla, motivos: ['sin-respuesta'] };
  const hechos = hechosInforme(entrada, plantilla);
  const c = comprobarSalida(cruda, hechos, opciones.prohibidos ?? []);
  if (!c.valida) return { conIA: false, informe: plantilla, motivos: c.motivos };
  const s = c.salida;
  const autoria = entrada.textos['informe.autoria-ia'];
  if (autoria === undefined) throw new Error('Falta el texto informe.autoria-ia');
  const secciones: MarcaIA['secciones'] = ['frase', 'preguntas'];
  if (s.define.length > 0) secciones.push('define');
  if (s.abiertos.length > 0) secciones.push('abiertos');
  return {
    conIA: true,
    informe: {
      ...plantilla,
      autoria,
      frase: { ...plantilla.frase, texto: s.frase },
      define: s.define.length === 0 ? plantilla.define : { ...plantilla.define, lineas: s.define.map((d) => ({ id: `ia-define-${d.ejeId}`, texto: d.texto })) },
      abiertos: s.abiertos.length === 0 ? plantilla.abiertos : { ...plantilla.abiertos, lineas: s.abiertos.map((a) => ({ id: `ia-abierto-${a.temaId}`, texto: a.texto })) },
      preguntas: { ...plantilla.preguntas, lineas: s.preguntas.map((q, i) => ({ id: `ia-pregunta-${i + 1}`, texto: q })) },
    },
    marca: { generadoConIA: true, secciones: (['frase', 'define', 'abiertos', 'preguntas'] as const).filter((x) => secciones.includes(x)), prompt: hechos.prompt, modelo: opciones.modelo, fecha: opciones.fecha },
  };
}
