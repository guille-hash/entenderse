/**
 * Servidor de la IA (C-305 parte 1 y C-302 parte 1b). Dos rutas:
 * - `POST /informe-criterio`: recibe los hechos del informe de criterio que calcula el dispositivo, los pasa a la
 *   IA con su prompt de sistema y devuelve su texto crudo, que el dispositivo comprueba con `informeConIA` antes
 *   de enseñar nada;
 * - `POST /lector-libre`: recibe la pregunta, las opciones con alias y las palabras de la persona
 *   (`prepararLector`), y devuelve el texto crudo de la propuesta, que el dispositivo comprueba con
 *   `comprobarLector` y la persona confirma o corrige.
 * Si algo falla, responde con un error sin contenido y la web usa las plantillas o la elección a mano.
 *
 * Lo que hace y lo que no (spec/ia.md §5):
 * - nunca registra contenido: no hay `console` en esta carpeta, los errores no repiten la entrada y el Worker
 *   lleva los registros desactivados (`wrangler.toml`);
 * - no guarda nada salvo dos contadores de gasto (día y mes), en microdólares, sin identificador de nadie;
 * - deja pasar solo a quien trae un código de tester (se comparan huellas SHA-256: el código no está en el
 *   servidor), desde un origen permitido y con la versión vigente del consentimiento;
 * - aplica un tope diario y otro mensual: reserva el gasto máximo de la petición antes de llamar y lo ajusta
 *   con el `usage` real; al llegar al tope responde 429 y la web pasa a plantillas;
 * - no manda a la IA más que los hechos (`define` y `abiertos`; en el lector, la pregunta, las opciones con alias y
 *   las palabras), nunca el id del perfil, los ids reales de las opciones ni nada más de la persona.
 *
 * Sin dependencias de Cloudflare: el Worker (`worker.ts`) le pasa el entorno, el contador y el reloj. Así se
 * prueba en Node con un proveedor simulado.
 */
import { z } from 'zod';
import type { TerminoVetado } from '../../data/schemas/contrato.ts';
import { buscar } from '../../factory/vetados.ts';
import { PROMPT_INFORME, comprobarSalida, pedirIA, principal, type HechosInforme } from '../informe-criterio.ts';
import { MAXIMO_PALABRAS, PROMPT_LECTOR, comprobarLector, mensajeLector, pedirLector, type HechosLector } from '../lector-libre.ts';

// ── Entorno ──────────────────────────────────────────────────────────────────

export interface Entorno {
  /** `anthropic` (API de Anthropic) o `bedrock` (Claude en la UE con Amazon Bedrock, P-018). */
  PROVEEDOR?: string;
  /** Modelo; tiene que estar en `PRECIOS`. Por defecto, `claude-opus-5-5` (D-014). */
  MODELO?: string;
  /** Secreto: clave de la API de Anthropic. La pone Guille (P-004). */
  ANTHROPIC_API_KEY?: string;
  /** Secreto: clave de Bedrock y su región [no verificado]. */
  BEDROCK_TOKEN?: string;
  BEDROCK_REGION?: string;
  /** Orígenes permitidos, separados por comas (la vista privada). */
  ORIGENES?: string;
  /** Secreto: huellas SHA-256 en hexadecimal de los códigos de los testers, separadas por comas. */
  HUELLAS_TESTERS?: string;
  /** Versión del texto de consentimiento vigente (`legal/beta/consentimiento-ia.md`). */
  VERSION_CONSENTIMIENTO?: string;
  /** Topes en dólares. Sin ellos, el servidor no llama a la IA. */
  TOPE_DIARIO_USD?: string;
  TOPE_MENSUAL_USD?: string;
}

/** Contador de gasto por periodo. `sumar` admite negativos para devolver una reserva. */
export interface Contador {
  leer(periodo: string): Promise<number>;
  sumar(periodo: string, microdolares: number): Promise<void>;
}

export interface Uso {
  input_tokens?: number;
  output_tokens?: number;
  cache_creation_input_tokens?: number;
  cache_read_input_tokens?: number;
}

export interface PeticionProveedor {
  modelo: string;
  sistema: string;
  usuario: string;
  maxTokens: number;
}

/**
 * `uso`: lo que la API dice que factura. `devolver`: la API respondió con un error HTTP, que no se factura, y se
 * puede devolver la reserva. Sin uso y sin `devolver` (cuerpo ilegible, uso con otro nombre o conexión cortada
 * cuando la API ya tenía la petición), la reserva se queda entera.
 */
export type RespuestaProveedor = { ok: true; texto: string; uso?: Uso } | { ok: false; estado: number; uso?: Uso; devolver?: true };

export type Proveedor = (p: PeticionProveedor, entorno: Entorno, fetch: typeof globalThis.fetch) => Promise<RespuestaProveedor>;

export interface Dependencias {
  contador: Contador;
  ahora: () => Date;
  /** Prompt de sistema tal como está en `ia/prompts/informe-criterio/sistema.md`. */
  promptSistema: string;
  /** Prompt del lector tal como está en `ia/prompts/lector-libre/sistema.md`. Sin él, la ruta del lector no llama. */
  promptLector?: string;
  fetch?: typeof globalThis.fetch;
  /** Lista de `content/terminos-vetados.json`: filtra la entrada y la salida. */
  vetados: readonly TerminoVetado[];
  /** Para las pruebas: sustituye al proveedor que diga `PROVEEDOR`. */
  proveedor?: Proveedor;
}

// ── Precios y topes ──────────────────────────────────────────────────────────

/**
 * Dólares por millón de tokens (spec/ia.md §1: página de precios de Anthropic, consultada el 1-dic-2026).
 * Un modelo que no esté aquí no se puede usar: sin precio no hay tope. En Bedrock se suponen los mismos
 * precios [no verificado].
 */
export const PRECIOS: Readonly<Record<string, { entrada: number; escrituraCache: number; lecturaCache: number; salida: number }>> = {
  'claude-opus-5-5': { entrada: 4, escrituraCache: 5, lecturaCache: 0.2, salida: 20 },
  'claude-sonnet-5-5': { entrada: 2, escrituraCache: 2.5, lecturaCache: 0.1, salida: 10 },
  'claude-haiku-5-5': { entrada: 0.1, escrituraCache: 0.125, lecturaCache: 0.01, salida: 0.5 },
};

/** Tokens de salida como mucho, razonamiento incluido (spec/ia.md §2 supone unos 4.000). */
export const MAX_TOKENS = 8000;
/**
 * Lo mismo para el lector, cuya salida es un JSON corto (una cita de hasta 200 caracteres y una explicación de hasta
 * 300). Si el razonamiento no cabe, la salida llega cortada, no pasa la comprobación y la persona elige a mano [no
 * verificado: se mide con la API, mirando `stop_reason`].
 */
export const MAX_TOKENS_LECTOR = 2000;
/** Tamaño máximo del cuerpo de la petición, en bytes. */
export const MAX_CUERPO = 100_000;
/** Espera máxima a la API, en milisegundos. */
export const TIEMPO_MAXIMO = 120_000;

/** Coste en microdólares (1 $ = 1.000.000) de un uso; con precios por millón de tokens, sale tokens × precio. */
export function coste(modelo: string, uso: Uso): number {
  const p = PRECIOS[modelo];
  if (!p) throw new Error('modelo sin precio');
  return Math.ceil(
    (uso.input_tokens ?? 0) * p.entrada +
      (uso.cache_creation_input_tokens ?? 0) * p.escrituraCache +
      (uso.cache_read_input_tokens ?? 0) * p.lecturaCache +
      (uso.output_tokens ?? 0) * p.salida,
  );
}

/**
 * Cota superior del coste de una petición: cada byte UTF-8 de la entrada cuenta como un token a precio de escritura
 * de caché (la más cara de las entradas) y la salida, entera. Se supone que un token ocupa al menos un byte [no
 * verificado: contrastar con `count_tokens`]; un carácter no siempre basta (revisión del lector, menor 3).
 */
export function reserva(modelo: string, bytesEntrada: number, maxTokens = MAX_TOKENS): number {
  const p = PRECIOS[modelo];
  if (!p) throw new Error('modelo sin precio');
  return Math.ceil(bytesEntrada * Math.max(p.entrada, p.escrituraCache) + maxTokens * p.salida);
}

/** Bytes UTF-8 de un texto, para la reserva. */
export const bytes = (t: string) => new TextEncoder().encode(t).length;

/** Periodos del contador, en UTC: `d:2026-12-05` y `m:2026-12`. */
export function periodos(fecha: Date): { dia: string; mes: string } {
  const iso = fecha.toISOString();
  return { dia: `d:${iso.slice(0, 10)}`, mes: `m:${iso.slice(0, 7)}` };
}

const dolares = (x: string | undefined): number | null => {
  if (x === undefined || !/^\d+(\.\d+)?$/.test(x.trim())) return null;
  return Math.round(Number(x) * 1_000_000);
};

// ── Entrada ──────────────────────────────────────────────────────────────────

const texto = (max: number) => z.string().max(max);

/** Los hechos tal como los construye `hechosInforme`, con límites para que nadie mande más de la cuenta. */
export const EsquemaHechos = z.strictObject({
  prompt: z.literal(PROMPT_INFORME),
  lengua: z.enum(['es', 'ca', 'eu', 'gl']),
  define: z
    .array(
      z.strictObject({
        ejeId: texto(40),
        eje: texto(200),
        definicion: texto(600),
        hacia: texto(200),
        contrario: texto(200),
        margen: z.tuple([z.number(), z.number()]).nullable(),
        decisiones: z.number().int().min(0).max(1000),
        respuestas: z
          .array(
            z.union([
              z.strictObject({ pregunta: texto(600), opcion: texto(400), razon: texto(400), precio: texto(400) }),
              z.strictObject({ pregunta: texto(600), palabras: texto(1000), cercanaA: z.array(texto(400)).max(6) }),
            ]),
          )
          .max(4),
      }),
    )
    .max(20),
  abiertos: z.array(z.strictObject({ temaId: texto(40), tema: texto(200), casos: z.number().int().min(1).max(1000) })).max(40),
});

export const EsquemaPeticion = z.strictObject({
  consentimiento: z.strictObject({ version: texto(40) }),
  hechos: EsquemaHechos,
});

/**
 * Los hechos del lector tal como los construye `prepararLector`: de 4 a 5 opciones (como `Caso.opciones`) con
 * alias «1», «2»… en orden, nunca ids reales; y las palabras ya recortadas. Los textos, con los límites del contrato
 * (`Caso.pregunta` y `Opcion`: 300 caracteres).
 */
export const EsquemaHechosLector = z
  .strictObject({
    prompt: z.literal(PROMPT_LECTOR),
    lengua: z.enum(['es', 'ca', 'eu', 'gl']),
    pregunta: texto(300),
    opciones: z.array(z.strictObject({ id: z.string(), texto: texto(300), razon: texto(300), precio: texto(300) })).min(4).max(5),
    palabras: texto(MAXIMO_PALABRAS),
  })
  .refine((h) => h.opciones.every((o, i) => o.id === String(i + 1)), { path: ['opciones'] })
  .refine((h) => h.palabras === h.palabras.trim(), { path: ['palabras'] });

/**
 * El lector tiene su propia casilla en el consentimiento (`legal/beta/consentimiento-ia.md`, PB9): el cliente declara
 * que está marcada con `textoLibre: true`, junto a la versión del texto aceptado. No identifica a nadie.
 */
export const EsquemaPeticionLector = z.strictObject({
  consentimiento: z.strictObject({ version: texto(40), textoLibre: z.literal(true) }),
  hechos: EsquemaHechosLector,
});

/** Lo que recibe la IA: solo `define` y `abiertos` (el prompt de sistema ya dice qué son). */
export function mensajeUsuario(h: HechosInforme): string {
  return JSON.stringify({ define: h.define, abiertos: h.abiertos });
}

/** El texto del prompt que se envía: lo que hay después de la primera línea «---» de `sistema.md`. */
export function textoSistema(md: string): string {
  const lineas = md.replace(/\r\n/g, '\n').split('\n');
  const i = lineas.findIndex((l) => l.trim() === '---');
  if (i < 0) throw new Error('el prompt de sistema no tiene la línea ---');
  return lineas
    .slice(i + 1)
    .join('\n')
    .trim();
}

// ── Proveedores ──────────────────────────────────────────────────────────────

const textoDe = (cuerpo: unknown): string | null => {
  const c = (cuerpo as { content?: { type?: string; text?: string }[] } | null)?.content;
  if (!Array.isArray(c)) return null;
  const t = c
    .filter((b) => b.type === 'text' && typeof b.text === 'string')
    .map((b) => b.text)
    .join('');
  return t.length > 0 ? t : null;
};

const cuerpoMensajes = (p: PeticionProveedor) => ({
  max_tokens: p.maxTokens,
  system: [{ type: 'text', text: p.sistema, cache_control: { type: 'ephemeral' } }],
  messages: [{ role: 'user', content: p.usuario }],
});

/** El uso de la respuesta, solo si trae al menos los tokens de entrada y de salida como números. */
export function usoDe(cuerpo: unknown): Uso | null {
  const u = (cuerpo as { usage?: Record<string, unknown> } | null)?.usage;
  if (!u || typeof u.input_tokens !== 'number' || typeof u.output_tokens !== 'number') return null;
  const n = (x: unknown) => (typeof x === 'number' && x >= 0 ? x : 0);
  return {
    input_tokens: n(u.input_tokens),
    output_tokens: n(u.output_tokens),
    cache_creation_input_tokens: n(u.cache_creation_input_tokens),
    cache_read_input_tokens: n(u.cache_read_input_tokens),
  };
}

async function leerRespuesta(r: Response): Promise<RespuestaProveedor> {
  if (!r.ok) return { ok: false, estado: r.status, devolver: true };
  const cuerpo: unknown = await r.json().catch(() => null);
  const uso = usoDe(cuerpo);
  const t = textoDe(cuerpo);
  if (t === null) return uso ? { ok: false, estado: 502, uso } : { ok: false, estado: 502 };
  return uso ? { ok: true, texto: t, uso } : { ok: true, texto: t };
}

/** API de Anthropic (Messages API, versión 2023-06-01). */
export const anthropic: Proveedor = async (p, entorno, f) => {
  if (!entorno.ANTHROPIC_API_KEY) return { ok: false, estado: 500 };
  const r = await f('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': entorno.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: p.modelo, ...cuerpoMensajes(p) }),
    signal: AbortSignal.timeout(TIEMPO_MAXIMO),
  });
  return leerRespuesta(r);
};

/**
 * Claude en la UE con Amazon Bedrock (P-018), con una clave de API de Bedrock como portador [no verificado:
 * la ruta, la cabecera, el perfil `eu.anthropic.<modelo>` y `anthropic_version` se comprueban con la
 * documentación de AWS antes de usarlo; hoy no hay cuenta de AWS].
 */
export const bedrock: Proveedor = async (p, entorno, f) => {
  if (!entorno.BEDROCK_TOKEN || !entorno.BEDROCK_REGION || !/^[a-z0-9-]+$/.test(entorno.BEDROCK_REGION)) return { ok: false, estado: 500 };
  const perfil = encodeURIComponent(`eu.anthropic.${p.modelo}`);
  const r = await f(`https://bedrock-runtime.${entorno.BEDROCK_REGION}.amazonaws.com/model/${perfil}/invoke`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${entorno.BEDROCK_TOKEN}` },
    body: JSON.stringify({ anthropic_version: 'bedrock-2023-05-31', ...cuerpoMensajes(p) }),
    signal: AbortSignal.timeout(TIEMPO_MAXIMO),
  });
  return leerRespuesta(r);
};

// ── Respuesta HTTP ───────────────────────────────────────────────────────────

/** Motivos de error. Nunca llevan contenido de la petición ni de la IA. */
export type Motivo =
  | 'metodo'
  | 'ruta'
  | 'origen'
  | 'codigo'
  | 'tamano'
  | 'longitud'
  | 'vetado'
  | 'contador'
  | 'salida'
  | 'entrada'
  | 'consentimiento'
  | 'sin-peticion'
  | 'configuracion'
  | 'tope'
  | 'proveedor';

const ESTADO: Record<Motivo, number> = {
  metodo: 405,
  ruta: 404,
  origen: 403,
  codigo: 401,
  tamano: 413,
  longitud: 411,
  vetado: 422,
  contador: 503,
  salida: 502,
  entrada: 400,
  consentimiento: 403,
  'sin-peticion': 422,
  configuracion: 503,
  tope: 429,
  proveedor: 502,
};

export const RUTA = '/informe-criterio';
export const RUTA_LECTOR = '/lector-libre';

const lista = (x: string | undefined) =>
  (x ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

function cabeceras(origen: string | null, entorno: Entorno): Headers {
  const h = new Headers({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  if (origen !== null && lista(entorno.ORIGENES).includes(origen)) {
    h.set('access-control-allow-origin', origen);
    h.set('vary', 'Origin');
  }
  return h;
}

const error = (motivo: Motivo, origen: string | null, entorno: Entorno) =>
  new Response(JSON.stringify({ error: motivo, plantillas: true }), { status: ESTADO[motivo], headers: cabeceras(origen, entorno) });

async function huella(codigo: string): Promise<string> {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(codigo));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Compara sin cortar en el primer carácter distinto. */
function iguales(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let x = 0;
  for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return x === 0;
}

// ── Atender una petición ─────────────────────────────────────────────────────

export async function atender(peticion: Request, entorno: Entorno, deps: Dependencias): Promise<Response> {
  const origen = peticion.headers.get('origin');
  const url = new URL(peticion.url);
  const permitido = origen !== null && lista(entorno.ORIGENES).includes(origen);

  if (peticion.method === 'OPTIONS') {
    if (!permitido) return error('origen', origen, entorno);
    const h = cabeceras(origen, entorno);
    h.set('access-control-allow-methods', 'POST');
    h.set('access-control-allow-headers', 'authorization, content-type');
    h.set('access-control-max-age', '600');
    return new Response(null, { status: 204, headers: h });
  }
  const ruta = RUTAS[url.pathname];
  if (!ruta) return error('ruta', origen, entorno);
  if (peticion.method !== 'POST') return error('metodo', origen, entorno);
  if (!permitido) return error('origen', origen, entorno);

  // Código de tester: «Authorization: Bearer <código>», comparado por su huella.
  const auth = peticion.headers.get('authorization') ?? '';
  const codigo = /^Bearer (\S{22,200})$/.exec(auth)?.[1];
  if (!codigo) return error('codigo', origen, entorno);
  const h = await huella(codigo);
  if (!lista(entorno.HUELLAS_TESTERS).some((x) => iguales(x.toLowerCase(), h))) return error('codigo', origen, entorno);

  // Cuerpo, con tamaño máximo y esquema estricto.
  // Sin longitud declarada no se lee el cuerpo: así no se carga entero uno enorme.
  const longitud = peticion.headers.get('content-length');
  if (longitud === null || !/^\d+$/.test(longitud)) return error('longitud', origen, entorno);
  if (Number(longitud) > MAX_CUERPO) return error('tamano', origen, entorno);
  const crudo = await peticion.text();
  if (new TextEncoder().encode(crudo).length > MAX_CUERPO) return error('tamano', origen, entorno);
  let json: unknown;
  try {
    json = JSON.parse(crudo);
  } catch {
    return error('entrada', origen, entorno);
  }
  const p = ruta.esquema.safeParse(json);
  if (!p.success) return error('entrada', origen, entorno);
  const { consentimiento, hechos } = p.data;
  if (!entorno.VERSION_CONSENTIMIENTO || consentimiento.version !== entorno.VERSION_CONSENTIMIENTO) {
    return error('consentimiento', origen, entorno);
  }
  const antes = ruta.pedir(hechos, deps.vetados);
  if (antes) return error(antes, origen, entorno);

  // Configuración: modelo con precio, proveedor conocido, los dos topes y el prompt de la ruta.
  const modelo = entorno.MODELO ?? 'claude-opus-5-5';
  const proveedor = deps.proveedor ?? (entorno.PROVEEDOR === 'bedrock' ? bedrock : entorno.PROVEEDOR === 'anthropic' ? anthropic : null);
  const topeDia = dolares(entorno.TOPE_DIARIO_USD);
  const topeMes = dolares(entorno.TOPE_MENSUAL_USD);
  const md = ruta.prompt(deps);
  if (!PRECIOS[modelo] || !proveedor || topeDia === null || topeMes === null || md === undefined) return error('configuracion', origen, entorno);

  let sistema: string;
  try {
    sistema = textoSistema(md);
  } catch {
    return error('configuracion', origen, entorno);
  }
  const usuario = ruta.usuario(hechos);

  // Tope: reserva el máximo antes de llamar y lo ajusta con el uso real. Las dos rutas comparten los contadores.
  const { dia, mes } = periodos(deps.ahora());
  const reservado = reserva(modelo, bytes(sistema) + bytes(usuario), ruta.maxTokens);
  // Si el contador falla, no se llama: sin cuenta no hay tope.
  try {
    const [gastoDia, gastoMes] = await Promise.all([deps.contador.leer(dia), deps.contador.leer(mes)]);
    if (gastoDia + reservado > topeDia || gastoMes + reservado > topeMes) return error('tope', origen, entorno);
    await Promise.all([deps.contador.sumar(dia, reservado), deps.contador.sumar(mes, reservado)]);
  } catch {
    return error('contador', origen, entorno);
  }

  let r: RespuestaProveedor;
  try {
    r = await proveedor({ modelo, sistema, usuario, maxTokens: ruta.maxTokens }, entorno, deps.fetch ?? globalThis.fetch);
  } catch {
    r = { ok: false, estado: 502 };
  }
  // Se cuenta el uso que dice la API; un error HTTP devuelve la reserva; en lo demás, la reserva se queda.
  const real = r.uso ? coste(modelo, r.uso) : !r.ok && r.devolver ? 0 : reservado;
  try {
    await Promise.all([deps.contador.sumar(dia, real - reservado), deps.contador.sumar(mes, real - reservado)]);
  } catch {
    // Si el ajuste falla, queda contada la reserva, que es mayor: el tope sigue a salvo.
  }
  if (!r.ok) return error('proveedor', origen, entorno);
  // Segunda barrera: solo sale lo que también daría por bueno el dispositivo. Así el servidor no sirve para
  // pedir otra cosa a la IA aunque se le manden hechos inventados.
  if (!ruta.valida(r.texto, hechos, deps.vetados)) return error('salida', origen, entorno);

  return new Response(JSON.stringify({ texto: r.texto, modelo, prompt: ruta.id }), { status: 200, headers: cabeceras(origen, entorno) });
}

// ── Rutas ────────────────────────────────────────────────────────────────────

/** Lo que cambia de una ruta a otra; el resto (acceso, cuerpo, consentimiento, tope y registros) es común. */
interface Ruta<H> {
  /** Versión del prompt que se devuelve con el texto. */
  id: string;
  esquema: z.ZodType<{ consentimiento: { version: string }; hechos: H }>;
  /** Motivo para no llamar, o null si se puede pedir. */
  pedir(hechos: H, vetados: readonly TerminoVetado[]): Motivo | null;
  prompt(deps: Dependencias): string | undefined;
  usuario(hechos: H): string;
  maxTokens: number;
  valida(texto: string, hechos: H, vetados: readonly TerminoVetado[]): boolean;
}

/** Comprueba los tipos de cada ruta contra su esquema y la guarda en la tabla, que no distingue hechos. */
const definir = <H,>(r: Ruta<H>) => r as unknown as Ruta<unknown>;

const conVetado = (textos: string[], vetados: readonly TerminoVetado[]) => textos.some((t) => buscar(t, 'texto', 'hechos', vetados).length > 0);

const RUTAS: Readonly<Record<string, Ruta<unknown>>> = {
  [RUTA]: definir<HechosInforme>({
    id: PROMPT_INFORME,
    esquema: EsquemaPeticion,
    pedir: (hechos, vetados) => {
      if (!pedirIA(hechos).pedir) return 'sin-peticion';
      // Ningún nombre, sigla, líder, lema ni palabra bandera de alcance «todo» llega a la IA, tampoco en las
      // palabras que escribe la persona (spec/ia.md §4 y el consentimiento: la IA no ve partidos). El dispositivo ya
      // quita esas respuestas (`hechosInforme` con `vetados`): esto es la red de último recurso.
      return conVetado(textosDe(hechos), vetados) ? 'vetado' : null;
    },
    prompt: (deps) => deps.promptSistema,
    usuario: mensajeUsuario,
    maxTokens: MAX_TOKENS,
    valida: (texto, hechos, vetados) => comprobarSalida(texto, hechos, vetados).valida,
  }),
  [RUTA_LECTOR]: definir<HechosLector>({
    id: PROMPT_LECTOR,
    esquema: EsquemaPeticionLector,
    pedir: (hechos, vetados) => {
      // Las mismas condiciones que el dispositivo (lengua, palabras, frase que quepa en la cita y términos vetados
      // en las palabras, también los de alcance «principal»), y ningún término vetado en la pregunta ni en las
      // opciones, tampoco de alcance «principal» (ninguno aparece en el banco en borrador; prueba).
      // Las raíces prohibidas no se pueden aplicar aquí: el banco usa «votar», «votantes» o «candidatos» con su
      // sentido corriente. Por eso, con una pregunta o unas opciones inventadas, la explicación puede citar entre «»
      // una opción con esas palabras: solo se cierra fijando el banco en el Worker (spec/ia.md §5, condiciones).
      const pedir = pedirLector(hechos, vetados);
      if (!pedir.pedir) return pedir.motivo === 'vetado' ? 'vetado' : 'sin-peticion';
      const textos = [hechos.pregunta, ...hechos.opciones.flatMap((o) => [o.texto, o.razon, o.precio])];
      const principales = vetados.filter((t) => t.alcance === 'principal');
      if (textos.some((t) => principales.some((v) => principal(v).some((r) => r.test(t))))) return 'vetado';
      return conVetado(textos, vetados) ? 'vetado' : null;
    },
    prompt: (deps) => deps.promptLector,
    usuario: mensajeLector,
    maxTokens: MAX_TOKENS_LECTOR,
    // Los ids reales se quedan en el dispositivo: aquí basta con los alias, que es lo que comprueba la forma.
    valida: (texto, hechos, vetados) => comprobarLector(texto, { hechos, ids: hechos.opciones.map((o) => o.id) }, vetados).valida,
  }),
};

/** Todos los textos de los hechos, para filtrarlos. */
function textosDe(h: HechosInforme): string[] {
  return [
    ...h.define.flatMap((d) => [
      d.eje,
      d.definicion,
      d.hacia,
      d.contrario,
      ...d.respuestas.flatMap((r) => ('opcion' in r ? [r.pregunta, r.opcion, r.razon, r.precio] : [r.pregunta, r.palabras, ...r.cercanaA])),
    ]),
    ...h.abiertos.map((a) => a.tema),
  ];
}

/** Respuesta de último recurso del Worker: sin contenido, sin registros. */
export function errorInterno(): Response {
  return new Response(JSON.stringify({ error: 'interno', plantillas: true }), {
    status: 500,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}

/** Contador en memoria, para las pruebas y el desarrollo local. */
export function contadorEnMemoria(): Contador & { valores: Map<string, number> } {
  const valores = new Map<string, number>();
  return {
    valores,
    leer: async (k) => valores.get(k) ?? 0,
    sumar: async (k, n) => {
      valores.set(k, (valores.get(k) ?? 0) + n);
    },
  };
}
