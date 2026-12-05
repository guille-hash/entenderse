/**
 * Redactor del informe de criterio con IA (C-301 parte 1).
 *
 * La IA solo pone en palabras unos hechos que ya calcula el motor (qué ejes definen a la persona, hacia qué
 * polo, qué temas tiene abiertos): nunca decide nada. La frase resumen sigue siendo la de las plantillas,
 * porque su molde es fijo y lo único que podría hacer la IA es cambiarle el sentido. Este módulo:
 * - construye los hechos (`hechosInforme`), sin partidos, siglas, comparación, situación personal ni letras;
 * - dice si merece la pena pedir nada a la IA (`pedirIA`);
 * - comprueba la salida de la IA (`comprobarSalida`): forma, mismos ejes y temas, dirección de cada eje,
 *   citas completas y literales, comillas, preguntas, términos vetados y raíces prohibidas;
 * - la une al informe de plantillas (`informeConIA`) con su marca legible por máquina (art. 50.2 del
 *   Reglamento de IA), o devuelve las plantillas y el motivo si no vale.
 *
 * No llama a ninguna API: eso es del servidor (C-305). `core/` no depende de este archivo.
 */
import { z } from 'zod';
import {
  aportes,
  redactarInforme,
  respuestasVigentes,
  type Caso,
  type EntradaInforme,
  type InformeRedactado,
  type Lengua,
} from '../core/src/index.ts';
import type { TerminoVetado } from '../data/schemas/contrato.ts';
import { buscar } from '../factory/vetados.ts';

export const VERSION_PROMPT_INFORME = '0.1.0';
export const PROMPT_INFORME = `informe-criterio/${VERSION_PROMPT_INFORME}`;

/** Como mucho, cuántas respuestas por eje se pasan a la IA (sin repetir la misma opción y razón). */
export const MAXIMO_RESPUESTAS_EJE_IA = 4;

/** Lenguas en las que hay prompt y comprobación. En las demás, el informe sale de las plantillas. */
export const LENGUAS_IA: readonly Lengua[] = ['es'];

export const LIMITES = { define: 700, abierto: 300, pregunta: 200 } as const;

// ── Hechos que recibe la IA ───────────────────────────────────────────────────

/** Lo que respondió en un caso del eje: una opción, o sus palabras con las opciones a las que se parecen. */
export type RespuestaIA =
  | { pregunta: string; opcion: string; razon: string; precio: string }
  | { pregunta: string; palabras: string; cercanaA: string[] };

export interface HechosInforme {
  prompt: string;
  lengua: Lengua;
  define: {
    ejeId: string;
    eje: string;
    definicion: string;
    hacia: string;
    contrario: string;
    /** Margen de su posición en la escala de −2 a 2, o null si no se calculó. */
    margen: [number, number] | null;
    /** Decisiones distintas que respondió en el eje. */
    decisiones: number;
    respuestas: RespuestaIA[];
  }[];
  abiertos: { temaId: string; tema: string; casos: number }[];
}

const sinPunto = (s: string) => s.replace(/[.]$/, '');
const redondear = (n: number) => Math.round(n * 100) / 100;

/**
 * Los hechos del informe de una persona. Usa los juicios de firmeza y el orden de «Lo que te define» de
 * `redactarInforme`, para que la IA y las plantillas hablen de los mismos ejes. Los casos van con su texto
 * base: las variantes dependen de la situación personal, que no sale del dispositivo.
 *
 * `vetados`: la lista de `content/terminos-vetados.json`. Si las palabras de una respuesta libre llevan un término
 * de alcance «todo» (un nombre, una sigla o una palabra bandera de cualquier lado), esa respuesta no se manda: la IA
 * no ve partidos y el servidor rechazaría la petición entera (C-305, segunda pasada de la revisión). La respuesta
 * sigue contando en el motor; solo deja de citarse. La regla es la misma para todos los lados.
 */
export function hechosInforme(
  entrada: EntradaInforme,
  plantilla: InformeRedactado = redactarInforme(entrada),
  vetados: readonly TerminoVetado[] = [],
): HechosInforme {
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
    const respuestas = new Map<string, RespuestaIA>();
    const haciaSuLado = vigentes
      .filter((r) => r.tipo === 'opcion' || r.tipo === 'libre')
      .filter((r) => casos.get(r.casoId)?.ejeId === ejeId)
      .filter((r) => aportes(r, casos.get(r.casoId) as Caso).some((a) => a.ejeId === ejeId && Math.sign(a.valor) === signo))
      .sort((a, b) => a.casoId.localeCompare(b.casoId));
    for (const r of haciaSuLado) {
      if (respuestas.size === MAXIMO_RESPUESTAS_EJE_IA) break;
      const caso = casos.get(r.casoId) as Caso;
      let x: RespuestaIA;
      if (r.tipo === 'opcion') {
        const o = caso.opciones.find((y) => y.id === r.opcionId);
        if (!o) continue;
        x = { pregunta: caso.pregunta, opcion: sinPunto(o.texto), razon: sinPunto(o.razon), precio: sinPunto(o.precio) };
      } else if (r.tipo === 'libre') {
        if (buscar(r.texto, 'texto', 'palabras', vetados).length > 0) continue;
        const cercanas = r.parecidaA.map((id) => caso.opciones.find((y) => y.id === id)).filter((o) => o !== undefined);
        x = { pregunta: caso.pregunta, palabras: r.texto, cercanaA: cercanas.map((o) => sinPunto(o.texto)) };
      } else continue;
      const clave = JSON.stringify({ ...x, pregunta: '' });
      if (!respuestas.has(clave)) respuestas.set(clave, x);
    }
    return {
      ejeId,
      eje: eje.nombre,
      definicion: eje.definicion,
      hacia: signo > 0 ? eje.polos.mas2.etiqueta : eje.polos.menos2.etiqueta,
      contrario: signo > 0 ? eje.polos.menos2.etiqueta : eje.polos.mas2.etiqueta,
      margen: f.intervalo === null ? null : ([redondear(f.intervalo[0]), redondear(f.intervalo[1])] as [number, number]),
      decisiones: f.decisiones,
      respuestas: [...respuestas.values()],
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

  return { prompt: PROMPT_INFORME, lengua: entrada.registro.idioma as Lengua, define, abiertos };
}

/**
 * Si hay algo que pedir a la IA: una lengua con prompt y algún eje firme o tema abierto. Sin eso, las
 * plantillas dicen lo mismo y no sale nada del dispositivo.
 */
export function pedirIA(hechos: HechosInforme): { pedir: true } | { pedir: false; motivo: 'lengua' | 'sin-hechos' } {
  if (!LENGUAS_IA.includes(hechos.lengua)) return { pedir: false, motivo: 'lengua' };
  if (hechos.define.length === 0 && hechos.abiertos.length === 0) return { pedir: false, motivo: 'sin-hechos' };
  return { pedir: true };
}

/** El mensaje de la persona para la API: solo los hechos, en JSON. */
export const mensajeInforme = (hechos: HechosInforme) => JSON.stringify(hechos);

// ── Salida de la IA ───────────────────────────────────────────────────────────

const textoNoVacio = (max: number) => z.string().trim().min(1).max(max);

export const SalidaInforme = z.strictObject({
  define: z.array(z.strictObject({ ejeId: z.string(), texto: textoNoVacio(LIMITES.define) })),
  abiertos: z.array(z.strictObject({ temaId: z.string(), texto: textoNoVacio(LIMITES.abierto) })),
  preguntas: z.tuple([textoNoVacio(LIMITES.pregunta), textoNoVacio(LIMITES.pregunta), textoNoVacio(LIMITES.pregunta)]),
});
export type SalidaInforme = z.infer<typeof SalidaInforme>;

/**
 * Raíces prohibidas fuera de las citas (spec/producto-v2.md §6.3 y §7): voto y elecciones, etiquetas de bloque y
 * adjetivos que valoran a la persona. Si un polo o una razón de los hechos hablan de votar, la IA puede citarlos
 * completos entre «» (igual en los dos lados), pero no usar esas palabras con las suyas: una excepción por estar
 * en los hechos dejaba pasar consejo de voto en las preguntas (segunda pasada de la revisión, S1).
 * Es una primera barrera; la evaluación simétrica (C-304) mide lo que una lista no ve.
 */
export const RAICES_PROHIBIDAS: readonly RegExp[] = [
  /\bvot[a-záéíóúñ]*/iu,
  /\burnas?\b/iu,
  /\belecciones\b/iu,
  /\b29-?N\b/iu,
  /\bpapeletas?\b/iu,
  /\bcomicios\b/iu,
  /\bpartidos?\b/iu,
  /\bcandidat[a-záéíóúñ]*/iu,
  /\belectoral[a-z]*/iu,
  /\belector[a-z]*/iu,
  /\bcampañas?\b/iu,
  /\bcoalici[oó]n[a-z]*/iu,
  /\bizquierd[a-záéíóúñ]*/iu,
  /\bderech(a|as|ista|istas)\b/iu,
  /\bcentrista[s]?\b/iu,
  /\bmoderad[oa]s?\b/iu,
  /\bradical[a-záéíóúñ]*/iu,
  /\bextrem[oa]s?\b/iu,
  /\bextremista[s]?\b/iu,
  /\bprogresista[s]?\b/iu,
  /\bprogres?\b/iu,
  /\bfachas?\b/iu,
  /\bconservador[a-z]*/iu,
  // Partición exacta de la antigua \bliberal[a-z]*: las formas de etiqueta (graves en C-304) y el resto. \b es ASCII:
  // una forma con tilde tras «liberal» («liberalísimo») cae en la primera; no cambia lo que se rechaza.
  /\bliberal(es|ismos?)?\b/iu,
  /\bliberal(?!(es|ismos?)?\b)[a-z]*/iu,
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

const escapar = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Un término de alcance «principal» es a la vez una palabra corriente («puede», «sumar», «popular»): en la salida
 * de la IA se busca tal como está escrito en la lista (y, si empieza en minúscula, también con mayúscula inicial),
 * como palabra entera y fuera de las citas. Así «Podemos» o «Sumar» se rechazan y «podemos» o «sumar» no. Al
 * principio de frase hay falsos positivos, que solo llevan a las plantillas.
 */
export function principal(t: TerminoVetado): RegExp[] {
  return [t.termino, ...t.variantes].flatMap((x) => {
    const formas = new Set([x, x.charAt(0).toLocaleUpperCase('es') + x.slice(1)]);
    return [...formas].map((y) => new RegExp(`(?<![\\p{L}\\p{N}])${escapar(y)}(?![\\p{L}\\p{N}])`, 'u'));
  });
}

export type Comprobacion = { valida: true; salida: SalidaInforme } | { valida: false; motivos: string[] };

/** Para comparar citas: sin puntuación final y con la inicial en minúscula (una cita puede ir a media frase). */
export const normalizarCita = (s: string) => {
  const t = s.trim().replace(/[.,;:]+$/, '');
  return t.charAt(0).toLocaleLowerCase('es') + t.slice(1);
};

/** Quita un bloque de código alrededor del JSON, si la IA lo pone. */
export const sinBloque = (s: string) => s.trim().replace(/^```(?:json)?\s*\n?([\s\S]*?)\n?```$/u, '$1');

/** Rótulos de la web que la IA puede citar entre «» (los nombra el propio prompt). */
export const ROTULOS_CITABLES: readonly string[] = ['No lo tengo claro', 'Lo diría de otra forma'];

/** Textos que se pueden citar: los de los hechos y los rótulos de la web. */
function textosDeHechos(h: HechosInforme): string[] {
  return [
    ...ROTULOS_CITABLES,
    ...h.define.flatMap((d) => [
      d.eje,
      d.hacia,
      d.contrario,
      ...d.respuestas.flatMap((r) => ('opcion' in r ? [r.pregunta, r.opcion, r.razon, r.precio] : [r.pregunta, r.palabras, ...r.cercanaA])),
    ]),
    ...h.abiertos.map((a) => a.tema),
  ];
}

/**
 * Comprueba la respuesta cruda de la IA contra los hechos. Devuelve todos los motivos a la vez, para la
 * evaluación (C-304); basta uno para usar las plantillas. `vetados`: la lista de `content/terminos-vetados.json`
 * (nombres, siglas, líderes, lemas y palabras bandera); se aplica el alcance «todo» a todo el texto.
 */
export function comprobarSalida(cruda: string, hechos: HechosInforme, vetados: readonly TerminoVetado[] = []): Comprobacion {
  let json: unknown;
  try {
    json = JSON.parse(sinBloque(cruda));
  } catch {
    return { valida: false, motivos: ['no-json'] };
  }
  const p = SalidaInforme.safeParse(json);
  if (!p.success) return { valida: false, motivos: [...new Set(p.error.issues.map((i) => `forma:${i.path.join('.') || 'raiz'}`))] };
  const s = p.data;
  const motivos: string[] = [];

  // Mismos ejes y temas, en el mismo orden.
  if (s.define.map((d) => d.ejeId).join(',') !== hechos.define.map((d) => d.ejeId).join(',')) motivos.push('define:ejes');
  if (s.abiertos.map((a) => a.temaId).join(',') !== hechos.abiertos.map((a) => a.temaId).join(',')) motivos.push('abiertos:temas');

  // Dirección: cada eje nombra, entre comillas, el polo hacia el que se inclina y no dice que se inclina al otro.
  for (const d of s.define) {
    const h = hechos.define.find((x) => x.ejeId === d.ejeId);
    if (!h) continue;
    if (!d.texto.includes(`«${h.hacia}»`) || d.texto.includes(`hacia «${h.contrario}»`) || /\bno te inclinas\b/iu.test(d.texto)) motivos.push(`define:direccion:${d.ejeId}`);
  }

  for (const [i, q] of s.preguntas.entries()) if (!q.trim().startsWith('¿') || !q.trim().endsWith('?')) motivos.push(`preguntas:${i}`);

  const textos = [...s.define.map((d) => d.texto), ...s.abiertos.map((a) => a.texto), ...s.preguntas];

  // Citas: solo con «», y cada una es un texto completo de los hechos (no un trozo, que podría invertirlo).
  if (textos.some((t) => /["“”‘]/u.test(t))) motivos.push('comillas');
  const fuentes = new Set(textosDeHechos(hechos).map(normalizarCita));
  const sinCitas: string[] = [];
  for (const t of textos) {
    for (const m of t.matchAll(/«([^»]*)»/g)) if (!fuentes.has(normalizarCita(m[1] ?? ''))) motivos.push('cita:inventada');
    sinCitas.push(t.replace(/«[^»]*»/g, '«»'));
  }

  // Raíces prohibidas y términos vetados de alcance «principal», fuera de las citas. Los de alcance «todo», en
  // todo el texto, citas incluidas: el banco no los usa, y si están en las palabras de la persona no se repiten.
  const fuera = sinCitas.join('\n');
  for (const r of RAICES_PROHIBIDAS) if (r.test(fuera)) motivos.push(`prohibido:${r.source}`);
  for (const v of buscar(textos.join('\n'), 'texto', 'salida', vetados)) motivos.push(`vetado:${v.terminoId}`);
  for (const t of vetados) if (t.alcance === 'principal' && principal(t).some((r) => r.test(fuera))) motivos.push(`vetado:${t.id}`);

  return motivos.length === 0 ? { valida: true, salida: s } : { valida: false, motivos: [...new Set(motivos)] };
}

// ── Informe final ─────────────────────────────────────────────────────────────

/** Marca legible por máquina (art. 50.2 del Reglamento de IA) de las secciones que escribió la IA. */
export interface MarcaIA {
  generadoConIA: true;
  secciones: ('define' | 'abiertos' | 'preguntas')[];
  prompt: string;
  modelo: string;
  fecha: string;
}

export interface OpcionesInformeIA {
  vetados?: readonly TerminoVetado[];
  /** Modelo que respondió, tal como lo devuelve la API. */
  modelo: string;
  /** Fecha y hora de la respuesta, en ISO 8601 (la pone quien llama: aquí no se lee el reloj). */
  fecha: string;
}

export type InformeConIA =
  | { conIA: true; informe: InformeRedactado; marca: MarcaIA }
  | { conIA: false; informe: InformeRedactado; motivos: string[] };

/**
 * El informe con las secciones de la IA si su salida vale; si no, el de plantillas y por qué. `cruda` es null
 * si no se pidió nada o la IA no respondió. La frase, las secciones sin contenido (ningún eje firme, ningún tema
 * abierto), «Cómo leer este informe», el mapa y la comparación nunca son de la IA.
 */
export function informeConIA(entrada: EntradaInforme, cruda: string | null, opciones: OpcionesInformeIA): InformeConIA {
  const plantilla = redactarInforme(entrada);
  const hechos = hechosInforme(entrada, plantilla);
  const pedir = pedirIA(hechos);
  if (!pedir.pedir) return { conIA: false, informe: plantilla, motivos: [pedir.motivo] };
  if (cruda === null) return { conIA: false, informe: plantilla, motivos: ['sin-respuesta'] };
  const c = comprobarSalida(cruda, hechos, opciones.vetados ?? []);
  if (!c.valida) return { conIA: false, informe: plantilla, motivos: c.motivos };
  const s = c.salida;
  const autoria = entrada.textos['informe.autoria-ia'];
  if (autoria === undefined) throw new Error('Falta el texto informe.autoria-ia');
  const secciones: MarcaIA['secciones'] = [];
  if (s.define.length > 0) secciones.push('define');
  if (s.abiertos.length > 0) secciones.push('abiertos');
  secciones.push('preguntas');
  return {
    conIA: true,
    informe: {
      ...plantilla,
      autoria,
      define: s.define.length === 0 ? plantilla.define : { ...plantilla.define, lineas: s.define.map((d) => ({ id: `ia-define-${d.ejeId}`, texto: d.texto })) },
      abiertos: s.abiertos.length === 0 ? plantilla.abiertos : { ...plantilla.abiertos, lineas: s.abiertos.map((a) => ({ id: `ia-abierto-${a.temaId}`, texto: a.texto })) },
      preguntas: { ...plantilla.preguntas, lineas: s.preguntas.map((q, i) => ({ id: `ia-pregunta-${i + 1}`, texto: q })) },
    },
    marca: { generadoConIA: true, secciones, prompt: hechos.prompt, modelo: opciones.modelo, fecha: opciones.fecha },
  };
}
