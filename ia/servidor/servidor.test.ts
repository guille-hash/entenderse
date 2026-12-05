import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { TerminoVetado } from '../../data/schemas/contrato.ts';
import { modeloDePrueba } from '../evaluacion/informe-criterio.ts';
import { PROMPT_INFORME, type HechosInforme } from '../informe-criterio.ts';
import { contadorKV } from './contador-kv.ts';
import {
  anthropic,
  atender,
  bedrock,
  bytes,
  mensajeUsuario,
  usoDe,
  coste,
  contadorEnMemoria,
  MAX_CUERPO,
  periodos,
  reserva,
  RUTA,
  textoSistema,
  type Entorno,
  type PeticionProveedor,
  type Proveedor,
} from './servidor.ts';

const aqui = (r: string) => fileURLToPath(new URL(r, import.meta.url));
const PROMPT_MD = fs.readFileSync(aqui('../prompts/informe-criterio/sistema.md'), 'utf8');
const ORIGEN = 'https://vista.ejemplo.test';
const CODIGO = 'codigo-de-prueba-con-128-bits-0001';
const VETADOS = (JSON.parse(fs.readFileSync(aqui('../../content/terminos-vetados.json'), 'utf8')) as { terminos: TerminoVetado[] }).terminos;
const VETADO_TODO = VETADOS.find((t) => t.alcance === 'todo') as TerminoVetado;
const AHORA = new Date('2026-12-05T10:00:00Z');
const MARCA = 'TEXTO-PERSONAL-QUE-NO-DEBE-SALIR';

const huella = (s: string) => {
  // Igual que el servidor, con node:crypto para no depender de él.
  return import('node:crypto').then((c) => c.createHash('sha256').update(s).digest('hex'));
};

const hechos = (extra: Partial<HechosInforme> = {}): HechosInforme => ({
  prompt: PROMPT_INFORME,
  lengua: 'es',
  define: [
    {
      ejeId: 'E01',
      eje: 'Eje de prueba',
      definicion: 'Una definición.',
      hacia: 'Polo A',
      contrario: 'Polo B',
      margen: [0.5, 1.5],
      decisiones: 3,
      respuestas: [{ pregunta: '¿Qué harías?', palabras: MARCA, cercanaA: ['Una opción'] }],
    },
  ],
  abiertos: [{ temaId: 'T01', tema: 'Un tema', casos: 2 }],
  ...extra,
});

async function entorno(cambios: Partial<Entorno> = {}): Promise<Entorno> {
  return {
    PROVEEDOR: 'anthropic',
    MODELO: 'claude-opus-5-5',
    ANTHROPIC_API_KEY: 'clave-falsa',
    ORIGENES: `${ORIGEN}, https://otra.ejemplo.test`,
    HUELLAS_TESTERS: `${'0'.repeat(64)},${await huella(CODIGO)}`,
    VERSION_CONSENTIMIENTO: 'ia-0.1',
    TOPE_DIARIO_USD: '5',
    TOPE_MENSUAL_USD: '50',
    ...cambios,
  };
}

const peticion = (cuerpo: unknown, cabeceras: Record<string, string> = {}, metodo = 'POST', ruta = RUTA) =>
{
  const body = metodo === 'POST' ? (typeof cuerpo === 'string' ? cuerpo : JSON.stringify(cuerpo)) : null;
  const longitud = body === null ? {} : { 'content-length': String(new TextEncoder().encode(body).length) };
  return new Request(`https://ia.ejemplo.test${ruta}`, {
    method: metodo,
    headers: { origin: ORIGEN, authorization: `Bearer ${CODIGO}`, 'content-type': 'application/json', ...longitud, ...cabeceras },
    ...(body === null ? {} : { body }),
  });
};

const cuerpoValido = (h: unknown = hechos()) => ({ consentimiento: { version: 'ia-0.1' }, hechos: h });

const SALIDA = () => modeloDePrueba(hechos()) as string;
function simulado(respuesta: Awaited<ReturnType<Proveedor>> = { ok: true, texto: SALIDA(), uso: { input_tokens: 1000, output_tokens: 500 } }) {
  const llamadas: PeticionProveedor[] = [];
  const proveedor: Proveedor = async (p) => {
    llamadas.push(p);
    return respuesta;
  };
  return { llamadas, proveedor };
}

const espias: ReturnType<typeof vi.spyOn>[] = [];
beforeEach(() => {
  for (const m of ['log', 'info', 'warn', 'error', 'debug', 'trace'] as const) espias.push(vi.spyOn(console, m).mockImplementation(() => {}));
});
afterEach(() => {
  // Ninguna petición, válida o no, escribe nada en los registros.
  for (const e of espias) expect(e).not.toHaveBeenCalled();
  for (const e of espias.splice(0)) e.mockRestore();
});

describe('servidor de la IA (C-305)', () => {
  it('pasa a la IA solo el prompt y los hechos, y cuenta el gasto real', async () => {
    const contador = contadorEnMemoria();
    const { llamadas, proveedor } = simulado();
    const r = await atender(peticion(cuerpoValido()), await entorno(), { contador, ahora: () => AHORA, promptSistema: PROMPT_MD, vetados: VETADOS, proveedor });
    expect(r.status).toBe(200);
    expect(r.headers.get('access-control-allow-origin')).toBe(ORIGEN);
    expect(r.headers.get('cache-control')).toBe('no-store');
    expect(await r.json()).toEqual({ texto: SALIDA(), modelo: 'claude-opus-5-5', prompt: PROMPT_INFORME });
    expect(llamadas).toHaveLength(1);
    const [l] = llamadas;
    expect(l?.sistema.startsWith('Escribes tres secciones')).toBe(true);
    expect(l?.sistema).not.toContain('Versión del prompt');
    expect(Object.keys(JSON.parse(l?.usuario ?? '{}'))).toEqual(['define', 'abiertos']);
    const { dia, mes } = periodos(AHORA);
    expect(dia).toBe('d:2026-12-05');
    expect(mes).toBe('m:2026-12');
    const esperado = coste('claude-opus-5-5', { input_tokens: 1000, output_tokens: 500 });
    expect(esperado).toBe(14_000);
    expect(contador.valores.get(dia)).toBe(esperado);
    expect(contador.valores.get(mes)).toBe(esperado);
  });

  it('responde a la comprobación previa solo desde un origen permitido', async () => {
    const deps = { contador: contadorEnMemoria(), ahora: () => AHORA, promptSistema: PROMPT_MD, vetados: VETADOS, proveedor: simulado().proveedor };
    const ok = await atender(peticion(null, {}, 'OPTIONS'), await entorno(), deps);
    expect(ok.status).toBe(204);
    expect(ok.headers.get('access-control-allow-methods')).toBe('POST');
    const no = await atender(peticion(null, { origin: 'https://ajeno.test' }, 'OPTIONS'), await entorno(), deps);
    expect(no.status).toBe(403);
    expect(no.headers.get('access-control-allow-origin')).toBeNull();
  });

  const casos: [string, () => Promise<{ req: Request; env?: Partial<Entorno> }>, number, string][] = [
    ['otro origen', async () => ({ req: peticion(cuerpoValido(), { origin: 'https://ajeno.test' }) }), 403, 'origen'],
    ['sin origen', async () => ({ req: peticion(cuerpoValido(), { origin: '' }) }), 403, 'origen'],
    ['sin código', async () => ({ req: peticion(cuerpoValido(), { authorization: '' }) }), 401, 'codigo'],
    ['código ajeno', async () => ({ req: peticion(cuerpoValido(), { authorization: 'Bearer otro-codigo-5678' }) }), 401, 'codigo'],
    ['otra ruta', async () => ({ req: peticion(cuerpoValido(), {}, 'POST', '/otra') }), 404, 'ruta'],
    ['otro método', async () => ({ req: peticion(null, {}, 'GET') }), 405, 'metodo'],
    ['JSON roto', async () => ({ req: peticion('{no es json') }), 400, 'entrada'],
    ['un campo de más (partido)', async () => ({ req: peticion(cuerpoValido({ ...hechos(), partido: 'X' })) }), 400, 'entrada'],
    ['otro prompt', async () => ({ req: peticion(cuerpoValido({ ...hechos(), prompt: 'informe-criterio/9.9.9' })) }), 400, 'entrada'],
    ['código corto', async () => ({ req: peticion(cuerpoValido(), { authorization: 'Bearer corto-12345' }) }), 401, 'codigo'],
    ['longitud declarada que no es un número', async () => ({ req: peticion(cuerpoValido(), { 'content-length': 'x' }) }), 411, 'longitud'],
    ['sin longitud declarada', async () => {
      const req = peticion(cuerpoValido());
      const h = new Headers(req.headers);
      h.delete('content-length');
      return { req: new Request(req.url, { method: 'POST', headers: h, body: JSON.stringify(cuerpoValido()) }) };
    }, 411, 'longitud'],
    ['longitud declarada de más', async () => ({ req: peticion(cuerpoValido(), { 'content-length': String(MAX_CUERPO + 1) }) }), 413, 'tamano'],
    ['un término vetado en sus palabras', async () => {
      const h = hechos();
      const r0 = h.define[0]!.respuestas[0]!;
      if ('palabras' in r0) r0.palabras = `Como dice ${VETADO_TODO.termino}`;
      return { req: peticion(cuerpoValido(h)) };
    }, 422, 'vetado'],
    ['cuerpo demasiado grande', async () => ({ req: peticion('x'.repeat(MAX_CUERPO + 1)) }), 413, 'tamano'],
    ['otro consentimiento', async () => ({ req: peticion({ consentimiento: { version: 'vieja' }, hechos: hechos() }) }), 403, 'consentimiento'],
    ['sin versión de consentimiento en el servidor', async () => ({ req: peticion(cuerpoValido()), env: { VERSION_CONSENTIMIENTO: '' } }), 403, 'consentimiento'],
    ['lengua sin prompt', async () => ({ req: peticion(cuerpoValido(hechos({ lengua: 'ca' }))) }), 422, 'sin-peticion'],
    ['sin hechos', async () => ({ req: peticion(cuerpoValido(hechos({ define: [], abiertos: [] }))) }), 422, 'sin-peticion'],
    ['modelo sin precio', async () => ({ req: peticion(cuerpoValido()), env: { MODELO: 'otro-modelo' } }), 503, 'configuracion'],
    ['sin tope', async () => ({ req: peticion(cuerpoValido()), env: { TOPE_MENSUAL_USD: '' } }), 503, 'configuracion'],
    ['tope mal escrito', async () => ({ req: peticion(cuerpoValido()), env: { TOPE_DIARIO_USD: '5 $' } }), 503, 'configuracion'],
  ];
  it.each(casos)('rechaza sin llamar a la IA ni gastar: %s', async (_n, preparar, estado, motivo) => {
    const { req, env = {} } = await preparar();
    const contador = contadorEnMemoria();
    const { llamadas, proveedor } = simulado();
    const r = await atender(req, await entorno(env), { contador, ahora: () => AHORA, promptSistema: PROMPT_MD, vetados: VETADOS, proveedor });
    expect(r.status).toBe(estado);
    const texto = await r.text();
    expect(JSON.parse(texto)).toEqual({ error: motivo, plantillas: true });
    expect(texto).not.toContain(MARCA);
    expect(llamadas).toHaveLength(0);
    expect([...contador.valores.values()].every((v) => v === 0)).toBe(true);
  });

  it('sin proveedor conocido no llama a nadie', async () => {
    const f = vi.fn();
    const r = await atender(peticion(cuerpoValido()), await entorno({ PROVEEDOR: 'otro' }), {
      contador: contadorEnMemoria(),
      ahora: () => AHORA,
      promptSistema: PROMPT_MD, vetados: VETADOS,
      fetch: f as unknown as typeof fetch,
    });
    expect(r.status).toBe(503);
    expect(f).not.toHaveBeenCalled();
  });

  it('al llegar al tope diario o mensual responde 429 sin llamar a la IA', async () => {
    for (const [periodo, tope] of [
      ['d:2026-12-05', 5],
      ['m:2026-12', 50],
    ] as const) {
      const contador = contadorEnMemoria();
      contador.valores.set(periodo, tope * 1_000_000 - 100_000);
      const { llamadas, proveedor } = simulado();
      const r = await atender(peticion(cuerpoValido()), await entorno(), { contador, ahora: () => AHORA, promptSistema: PROMPT_MD, vetados: VETADOS, proveedor });
      expect(r.status).toBe(429);
      expect(llamadas).toHaveLength(0);
    }
  });

  it('reserva antes de llamar una cota que el gasto real no supera', async () => {
    const contador = contadorEnMemoria();
    let visto = 0;
    const proveedor: Proveedor = async (p) => {
      visto = await contador.leer('d:2026-12-05');
      return { ok: true, texto: 'x', uso: { input_tokens: bytes(p.sistema) + bytes(p.usuario), output_tokens: p.maxTokens } };
    };
    await atender(peticion(cuerpoValido()), await entorno(), { contador, ahora: () => AHORA, promptSistema: PROMPT_MD, vetados: VETADOS, proveedor });
    expect(visto).toBeGreaterThan(0);
    expect(contador.valores.get('d:2026-12-05')).toBeLessThanOrEqual(visto);
  });

  const reservado = () => reserva('claude-opus-5-5', bytes(textoSistema(PROMPT_MD)) + bytes(mensajeUsuario(hechos())));
  const deps = (contador: ReturnType<typeof contadorEnMemoria>, proveedor: Proveedor) => ({ contador, ahora: () => AHORA, promptSistema: PROMPT_MD, vetados: VETADOS, proveedor });

  it('si la IA falla, solo devuelve la reserva ante un error HTTP y cuenta el uso que se facture', async () => {
    const lanza: Proveedor = async () => {
      throw new Error(MARCA);
    };
    const casos: [string, Proveedor, number, string][] = [
      ['error HTTP', simulado({ ok: false, estado: 529, devolver: true }).proveedor, 0, 'proveedor'],
      ['texto ilegible con uso', simulado({ ok: false, estado: 502, uso: { input_tokens: 10, output_tokens: 10 } }).proveedor, 240, 'proveedor'],
      ['texto ilegible sin uso', simulado({ ok: false, estado: 502 }).proveedor, reservado(), 'proveedor'],
      ['conexión cortada', lanza, reservado(), 'proveedor'],
      ['texto válido sin uso', simulado({ ok: true, texto: SALIDA() }).proveedor, reservado(), ''],
      ['salida que no pasa la comprobación', simulado({ ok: true, texto: '{"define":[]}', uso: { input_tokens: 10, output_tokens: 10 } }).proveedor, 240, 'salida'],
    ];
    for (const [nombre, proveedor, gasto, motivo] of casos) {
      const contador = contadorEnMemoria();
      const r = await atender(peticion(cuerpoValido()), await entorno(), deps(contador, proveedor));
      const texto = await r.text();
      if (motivo) {
        expect(texto, nombre).not.toContain(MARCA);
        expect(r.status, nombre).toBe(502);
        expect(JSON.parse(texto), nombre).toEqual({ error: motivo, plantillas: true });
      } else expect(r.status, nombre).toBe(200);
      expect(contador.valores.get('d:2026-12-05'), nombre).toBe(gasto);
      expect(contador.valores.get('m:2026-12'), nombre).toBe(gasto);
    }
  });

  it('si el contador falla antes de llamar, no llama; si falla al ajustar, queda la reserva', async () => {
    const roto = { leer: async () => { throw new Error('kv'); }, sumar: async () => {} };
    const { llamadas, proveedor } = simulado();
    const r = await atender(peticion(cuerpoValido()), await entorno(), { ...deps(contadorEnMemoria(), proveedor), contador: roto });
    expect(r.status).toBe(503);
    expect(await r.json()).toEqual({ error: 'contador', plantillas: true });
    expect(llamadas).toHaveLength(0);

    const c = contadorEnMemoria();
    let n = 0;
    const ajusteRoto = { leer: c.leer, sumar: async (k: string, v: number) => { if (++n > 2) throw new Error('kv'); await c.sumar(k, v); } };
    const r2 = await atender(peticion(cuerpoValido()), await entorno(), { ...deps(c, simulado().proveedor), contador: ajusteRoto });
    expect(r2.status).toBe(200);
    expect(c.valores.get('d:2026-12-05')).toBe(reservado());
  });

  it('usoDe solo acepta un uso con tokens de entrada y de salida', () => {
    expect(usoDe({ usage: { input_tokens: 1, output_tokens: 2 } })).toEqual({ input_tokens: 1, output_tokens: 2, cache_creation_input_tokens: 0, cache_read_input_tokens: 0 });
    expect(usoDe({ usage: { inputTokens: 1, outputTokens: 2 } })).toBeNull();
    expect(usoDe(null)).toBeNull();
  });

  it('el adaptador de Bedrock usa la región, el perfil de la UE y la clave como portador [no verificado]', async () => {
    const llamadas: { url: string; init: RequestInit }[] = [];
    const f = (async (url: string, init: RequestInit) => {
      llamadas.push({ url, init });
      return new Response(JSON.stringify({ content: [{ type: 'text', text: 'hola' }], usage: { input_tokens: 1, output_tokens: 1 } }), { status: 200 });
    }) as unknown as typeof fetch;
    const env = await entorno({ PROVEEDOR: 'bedrock', BEDROCK_TOKEN: 'token-falso', BEDROCK_REGION: 'eu-west-1' });
    const r = await bedrock({ modelo: 'claude-opus-5-5', sistema: 'S', usuario: 'U', maxTokens: 100 }, env, f);
    expect(r.ok).toBe(true);
    const [l] = llamadas;
    expect(l?.url).toBe('https://bedrock-runtime.eu-west-1.amazonaws.com/model/eu.anthropic.claude-opus-5-5/invoke');
    expect((l?.init.headers as Record<string, string>).authorization).toBe('Bearer token-falso');
    expect(JSON.parse(String(l?.init.body)).anthropic_version).toBe('bedrock-2023-05-31');
    expect(l?.init.signal).toBeInstanceOf(AbortSignal);
    expect(await bedrock({ modelo: 'm', sistema: 'S', usuario: 'U', maxTokens: 1 }, await entorno({ BEDROCK_TOKEN: 't', BEDROCK_REGION: 'x/../y' }), f)).toEqual({ ok: false, estado: 500 });
    const e = await bedrock({ modelo: 'm', sistema: 'S', usuario: 'U', maxTokens: 1 }, env, (async () => new Response('', { status: 400 })) as unknown as typeof fetch);
    expect(e).toEqual({ ok: false, estado: 400, devolver: true });
  });

  it('el adaptador de Anthropic manda la clave, el modelo y el prompt cacheado, y lee solo el texto', async () => {
    const llamadas: { url: string; init: RequestInit }[] = [];
    const f = (async (url: string, init: RequestInit) => {
      llamadas.push({ url, init });
      return new Response(
        JSON.stringify({
          content: [
            { type: 'thinking', thinking: 'razonamiento' },
            { type: 'text', text: 'hola' },
          ],
          usage: { input_tokens: 5, output_tokens: 7, cache_read_input_tokens: 3000 },
        }),
        { status: 200 },
      );
    }) as unknown as typeof fetch;
    const r = await anthropic({ modelo: 'claude-opus-5-5', sistema: 'S', usuario: 'U', maxTokens: 100 }, await entorno(), f);
    expect(r).toEqual({ ok: true, texto: 'hola', uso: { input_tokens: 5, output_tokens: 7, cache_creation_input_tokens: 0, cache_read_input_tokens: 3000 } });
    expect(llamadas[0]?.init.signal).toBeInstanceOf(AbortSignal);
    const [l] = llamadas;
    expect(l?.url).toBe('https://api.anthropic.com/v1/messages');
    const h = l?.init.headers as Record<string, string>;
    expect(h['x-api-key']).toBe('clave-falsa');
    expect(h['anthropic-version']).toBe('2023-06-01');
    expect(JSON.parse(String(l?.init.body))).toEqual({
      model: 'claude-opus-5-5',
      max_tokens: 100,
      system: [{ type: 'text', text: 'S', cache_control: { type: 'ephemeral' } }],
      messages: [{ role: 'user', content: 'U' }],
    });
    expect(await anthropic({ modelo: 'm', sistema: 'S', usuario: 'U', maxTokens: 1 }, await entorno({ ANTHROPIC_API_KEY: '' }), f)).toEqual({ ok: false, estado: 500 });
  });

  it('coste y reserva en microdólares', () => {
    expect(coste('claude-opus-5-5', { output_tokens: 1_000_000 })).toBe(20_000_000);
    expect(coste('claude-haiku-5-5', { cache_read_input_tokens: 1_000_000 })).toBe(10_000);
    expect(reserva('claude-opus-5-5', 1000, 100)).toBe(1000 * 5 + 100 * 20);
    expect(() => coste('otro', {})).toThrow();
  });

  it('el prompt enviado es lo que hay después de «---» en sistema.md', () => {
    expect(textoSistema('cabecera\nVersión\n\n---\n\nTexto\n')).toBe('Texto');
    expect(() => textoSistema('sin separador')).toThrow();
    expect(textoSistema(PROMPT_MD)).not.toContain('<!--');
  });

  it('el contador sobre KV suma, devuelve reservas sin bajar de cero y caduca solo', async () => {
    const datos = new Map<string, { v: string; ttl: number | undefined }>();
    const kv = {
      get: async (k: string) => datos.get(k)?.v ?? null,
      put: async (k: string, v: string, o?: { expirationTtl?: number }) => {
        datos.set(k, { v, ttl: o?.expirationTtl });
      },
    };
    const c = contadorKV(kv);
    await c.sumar('d:2026-12-05', 500);
    await c.sumar('d:2026-12-05', -200);
    await c.sumar('m:2026-12', -10);
    expect(await c.leer('d:2026-12-05')).toBe(300);
    expect(await c.leer('m:2026-12')).toBe(0);
    expect(datos.get('d:2026-12-05')?.ttl).toBe(2 * 86_400);
    expect(datos.get('m:2026-12')?.ttl).toBe(40 * 86_400);
  });

  it('no hay registros: ni console en el código ni observabilidad en el Worker', () => {
    const dir = aqui('./');
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.ts') && !x.endsWith('.test.ts'))) {
      expect(fs.readFileSync(dir + f, 'utf8'), f).not.toMatch(/\bconsole\s*\./);
    }
    const toml = fs.readFileSync(aqui('./wrangler.toml'), 'utf8');
    expect(toml).toMatch(/\[observability\]\s*\nenabled = false/);
    expect(toml).not.toMatch(/ANTHROPIC_API_KEY\s*=|BEDROCK_TOKEN\s*=|HUELLAS_TESTERS\s*=/);
  });
});
