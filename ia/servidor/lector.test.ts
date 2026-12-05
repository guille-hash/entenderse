import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ArchivoCasos, ArchivoTerminosVetados, type TerminoVetado } from '../../data/schemas/contrato.ts';
import { modeloDePrueba } from '../evaluacion/informe-criterio.ts';
import { PROMPT_INFORME, type HechosInforme } from '../informe-criterio.ts';
import { comprobarLector, prepararLector, PROMPT_LECTOR, type HechosLector } from '../lector-libre.ts';
import {
  atender,
  bytes,
  contadorEnMemoria,
  MAX_TOKENS,
  MAX_TOKENS_LECTOR,
  reserva,
  RUTA,
  RUTA_LECTOR,
  textoSistema,
  type Dependencias,
  type Entorno,
  type PeticionProveedor,
  type Proveedor,
} from './servidor.ts';

const aqui = (r: string) => fileURLToPath(new URL(r, import.meta.url));
const leer = (r: string) => JSON.parse(fs.readFileSync(aqui(r), 'utf8'));
const PROMPT_INFORME_MD = fs.readFileSync(aqui('../prompts/informe-criterio/sistema.md'), 'utf8');
const PROMPT_LECTOR_MD = fs.readFileSync(aqui('../prompts/lector-libre/sistema.md'), 'utf8');
const VETADOS = ArchivoTerminosVetados.parse(leer('../../content/terminos-vetados.json')).terminos;
const VETADO_TODO = VETADOS.find((t) => t.alcance === 'todo') as TerminoVetado;
const VETADO_PRINCIPAL = VETADOS.find((t) => t.alcance === 'principal') as TerminoVetado;
const CASO = ArchivoCasos.parse(leer('../../data/ejemplo/casos.json')).casos[0]!;
const ORIGEN = 'https://vista.ejemplo.test';
const CODIGO = 'codigo-de-prueba-con-128-bits-0001';
const AHORA = new Date('2026-12-05T10:00:00Z');
const MARCA = 'TEXTOPERSONALQUENODEBESALIR';
const FRASE = `Probaría primero en un barrio y miraría si funciona ${MARCA}`;
const PALABRAS = `Yo lo haría poco a poco. ${FRASE}.`;

const huella = async (s: string) => (await import('node:crypto')).createHash('sha256').update(s).digest('hex');

async function entorno(cambios: Partial<Entorno> = {}): Promise<Entorno> {
  return {
    PROVEEDOR: 'anthropic',
    MODELO: 'claude-opus-5-5',
    ANTHROPIC_API_KEY: 'clave-falsa',
    ORIGENES: ORIGEN,
    HUELLAS_TESTERS: await huella(CODIGO),
    VERSION_CONSENTIMIENTO: 'ia-0.1',
    TOPE_DIARIO_USD: '5',
    TOPE_MENSUAL_USD: '50',
    ...cambios,
  };
}

const preparado = (palabras = PALABRAS, invertir = false) => prepararLector(CASO, palabras, 'es', invertir);
const hechos = (extra: Partial<HechosLector> = {}): HechosLector => ({ ...preparado().hechos, ...extra });
const cuerpo = (h: unknown = hechos(), consentimiento: unknown = { version: 'ia-0.1', textoLibre: true }) => ({ consentimiento, hechos: h });

function peticion(c: unknown, ruta = RUTA_LECTOR, cabeceras: Record<string, string> = {}): Request {
  const body = typeof c === 'string' ? c : JSON.stringify(c);
  return new Request(`https://ia.ejemplo.test${ruta}`, {
    method: 'POST',
    headers: {
      origin: ORIGEN,
      authorization: `Bearer ${CODIGO}`,
      'content-type': 'application/json',
      'content-length': String(new TextEncoder().encode(body).length),
      ...cabeceras,
    },
    body,
  });
}

const SALIDA = JSON.stringify({ encaja: true, parecidaA: ['2'], cita: FRASE, explicacion: 'Lo que escribes se parece a esta opción: pides ir por pasos.' });
const USO = { input_tokens: 1000, output_tokens: 200 };

function simulado(respuesta: Awaited<ReturnType<Proveedor>> = { ok: true, texto: SALIDA, uso: USO }) {
  const llamadas: PeticionProveedor[] = [];
  const proveedor: Proveedor = async (p) => {
    llamadas.push(p);
    return respuesta;
  };
  return { llamadas, proveedor };
}

const deps = (contador = contadorEnMemoria(), proveedor: Proveedor = simulado().proveedor, extra: Partial<Dependencias> = {}): Dependencias => ({
  contador,
  ahora: () => AHORA,
  promptSistema: PROMPT_INFORME_MD,
  promptLector: PROMPT_LECTOR_MD,
  vetados: VETADOS,
  proveedor,
  ...extra,
});

const espias: ReturnType<typeof vi.spyOn>[] = [];
beforeEach(() => {
  for (const m of ['log', 'info', 'warn', 'error', 'debug', 'trace'] as const) espias.push(vi.spyOn(console, m).mockImplementation(() => {}));
});
afterEach(() => {
  // Ninguna petición del lector, válida o no, escribe nada en los registros.
  for (const e of espias) expect(e).not.toHaveBeenCalled();
  for (const e of espias.splice(0)) e.mockRestore();
});

describe('ruta del lector del texto libre en el servidor (C-302 parte 1b)', () => {
  it('pasa a la IA solo su prompt y los hechos del lector, con alias y sin ids reales, y cuenta el gasto', async () => {
    const contador = contadorEnMemoria();
    const { llamadas, proveedor } = simulado();
    const r = await atender(peticion(cuerpo()), await entorno(), deps(contador, proveedor));
    expect(r.status).toBe(200);
    expect(r.headers.get('access-control-allow-origin')).toBe(ORIGEN);
    expect(r.headers.get('cache-control')).toBe('no-store');
    const json = (await r.json()) as { texto: string; modelo: string; prompt: string };
    expect(json).toEqual({ texto: SALIDA, modelo: 'claude-opus-5-5', prompt: PROMPT_LECTOR });

    expect(llamadas).toHaveLength(1);
    const [l] = llamadas;
    expect(l?.sistema).toBe(textoSistema(PROMPT_LECTOR_MD));
    expect(l?.sistema.startsWith('Ayudas a una persona')).toBe(true);
    expect(l?.maxTokens).toBe(MAX_TOKENS_LECTOR);
    const usuario = JSON.parse(l?.usuario ?? '{}') as HechosLector;
    expect(Object.keys(usuario)).toEqual(['prompt', 'lengua', 'pregunta', 'opciones', 'palabras']);
    for (const o of CASO.opciones) expect(l?.usuario).not.toContain(o.id);
    expect(l?.usuario).not.toContain(CASO.ejeId);

    // El dispositivo comprueba lo que devuelve el servidor y traduce los alias con los ids que nunca salieron.
    expect(comprobarLector(json.texto, preparado(), VETADOS)).toMatchObject({ valida: true, encaja: true, parecidaA: [preparado().ids[1]] });
    expect(contador.valores.get('d:2026-12-05')).toBe(1000 * 4 + 200 * 20);
  });

  it('deja pasar «no encaja», que es una respuesta válida', async () => {
    const r = await atender(peticion(cuerpo()), await entorno(), deps(contadorEnMemoria(), simulado({ ok: true, texto: '{"encaja":false}', uso: USO }).proveedor));
    expect(r.status).toBe(200);
  });

  it('acepta la lista en los dos sentidos y con 4 o 5 opciones', async () => {
    for (const invertir of [false, true]) {
      const r = await atender(peticion(cuerpo(preparado(PALABRAS, invertir).hechos)), await entorno(), deps());
      expect(r.status, String(invertir)).toBe(200);
    }
    const cuatro = hechos();
    cuatro.opciones = cuatro.opciones.slice(0, 4);
    expect((await atender(peticion(cuerpo(cuatro)), await entorno(), deps())).status).toBe(200);
  });

  const conOpcion = (cambio: Partial<HechosLector['opciones'][number]>) => {
    const h = hechos();
    h.opciones = h.opciones.map((o, i) => (i === 1 ? { ...o, ...cambio } : o));
    return h;
  };
  const casos: [string, () => Promise<{ req: Request; env?: Partial<Entorno>; extra?: Partial<Dependencias> }>, number, string][] = [
    ['sin la casilla del texto libre', async () => ({ req: peticion(cuerpo(hechos(), { version: 'ia-0.1' })) }), 400, 'entrada'],
    ['casilla del texto libre sin marcar', async () => ({ req: peticion(cuerpo(hechos(), { version: 'ia-0.1', textoLibre: false })) }), 400, 'entrada'],
    ['otra versión del consentimiento', async () => ({ req: peticion(cuerpo(hechos(), { version: 'vieja', textoLibre: true })) }), 403, 'consentimiento'],
    ['sin código', async () => ({ req: peticion(cuerpo(), RUTA_LECTOR, { authorization: '' }) }), 401, 'codigo'],
    ['otro origen', async () => ({ req: peticion(cuerpo(), RUTA_LECTOR, { origin: 'https://ajeno.test' }) }), 403, 'origen'],
    ['ids reales en lugar de alias', async () => ({ req: peticion(cuerpo(hechos({ opciones: preparado().hechos.opciones.map((o, i) => ({ ...o, id: preparado().ids[i]! })) }))) }), 400, 'entrada'],
    ['alias desordenados', async () => ({ req: peticion(cuerpo(hechos({ opciones: [...preparado().hechos.opciones].reverse() }))) }), 400, 'entrada'],
    ['tres opciones', async () => ({ req: peticion(cuerpo(hechos({ opciones: preparado().hechos.opciones.slice(0, 3) }))) }), 400, 'entrada'],
    ['el valor de una opción', async () => ({ req: peticion(cuerpo(conOpcion({ valor: 2 } as never))) }), 400, 'entrada'],
    ['un campo de más (eje)', async () => ({ req: peticion(cuerpo({ ...hechos(), eje: CASO.ejeId })) }), 400, 'entrada'],
    ['otro prompt', async () => ({ req: peticion(cuerpo(hechos({ prompt: 'lector-libre/9.9.9' }))) }), 400, 'entrada'],
    ['palabras sin recortar', async () => ({ req: peticion(cuerpo(hechos({ palabras: ` ${PALABRAS}` }))) }), 400, 'entrada'],
    ['palabras de más de 1.000 caracteres', async () => ({ req: peticion(cuerpo(hechos({ palabras: 'a'.repeat(1001) }))) }), 400, 'entrada'],
    ['los hechos del informe en la ruta del lector', async () => ({ req: peticion(cuerpo({ prompt: PROMPT_INFORME, lengua: 'es', define: [], abiertos: [] })) }), 400, 'entrada'],
    ['palabras vacías', async () => ({ req: peticion(cuerpo(hechos({ palabras: '' }))) }), 422, 'sin-peticion'],
    ['lengua sin prompt', async () => ({ req: peticion(cuerpo(hechos({ lengua: 'ca' }))) }), 422, 'sin-peticion'],
    ['sin ninguna frase que quepa en la cita', async () => ({ req: peticion(cuerpo(hechos({ palabras: `${MARCA} ${'palabra '.repeat(60)}`.trim() }))) }), 422, 'sin-peticion'],
    ['un término vetado en las palabras', async () => ({ req: peticion(cuerpo(hechos({ palabras: `${MARCA}. Como dice ${VETADO_TODO.termino}.` }))) }), 422, 'vetado'],
    ['un término vetado de alcance «principal», como en la lista', async () => ({ req: peticion(cuerpo(hechos({ palabras: `${MARCA}. Me gusta lo que propone ${VETADO_PRINCIPAL.termino}.` }))) }), 422, 'vetado'],
    ['un término vetado en la pregunta', async () => ({ req: peticion(cuerpo(hechos({ pregunta: `¿Qué haría ${VETADO_TODO.termino}?` }))) }), 422, 'vetado'],
    ['un término vetado en una opción', async () => ({ req: peticion(cuerpo(conOpcion({ texto: `Lo que diga ${VETADO_TODO.termino}.` }))) }), 422, 'vetado'],
    ['un término de alcance «principal» en la pregunta', async () => ({ req: peticion(cuerpo(hechos({ pregunta: `¿Harías lo que propone ${VETADO_PRINCIPAL.termino}?` }))) }), 422, 'vetado'],
    ['un término de alcance «principal» en una razón', async () => ({ req: peticion(cuerpo(conOpcion({ razon: `Lo defiende ${VETADO_PRINCIPAL.termino}.` }))) }), 422, 'vetado'],
    ['una opción de más de 300 caracteres', async () => ({ req: peticion(cuerpo(conOpcion({ texto: 'a'.repeat(301) }))) }), 400, 'entrada'],
    ['un término vetado en un precio', async () => ({ req: peticion(cuerpo(conOpcion({ precio: `Perder el apoyo de ${VETADO_TODO.termino}.` }))) }), 422, 'vetado'],
    ['sin el prompt del lector en el servidor', async () => ({ req: peticion(cuerpo()), extra: { promptLector: undefined } }), 503, 'configuracion'],
    ['prompt del lector sin la línea ---', async () => ({ req: peticion(cuerpo()), extra: { promptLector: 'sin separador' } }), 503, 'configuracion'],
    ['sin tope', async () => ({ req: peticion(cuerpo()), env: { TOPE_DIARIO_USD: '' } }), 503, 'configuracion'],
  ];
  it.each(casos)('rechaza sin llamar a la IA ni gastar: %s', async (_n, preparar, estado, motivo) => {
    const { req, env = {}, extra = {} } = await preparar();
    const contador = contadorEnMemoria();
    const { llamadas, proveedor } = simulado();
    const r = await atender(req, await entorno(env), deps(contador, proveedor, extra));
    expect(r.status).toBe(estado);
    const texto = await r.text();
    expect(JSON.parse(texto)).toEqual({ error: motivo, plantillas: true });
    expect(texto).not.toContain(MARCA);
    expect(llamadas).toHaveLength(0);
    expect([...contador.valores.values()].every((v) => v === 0)).toBe(true);
  });

  it('el cuerpo del lector no sirve en la ruta del informe', async () => {
    const { llamadas, proveedor } = simulado();
    const r = await atender(peticion(cuerpo(), RUTA), await entorno(), deps(contadorEnMemoria(), proveedor));
    expect(r.status).toBe(400);
    expect(llamadas).toHaveLength(0);
  });

  it('no devuelve una salida que el dispositivo rechazaría, y cuenta lo facturado', async () => {
    const malas: [string, string][] = [
      ['cita inventada', JSON.stringify({ encaja: true, parecidaA: ['2'], cita: 'quiero cambiarlo todo', explicacion: 'Se parece.' })],
      ['opciones no vecinas', JSON.stringify({ encaja: true, parecidaA: ['1', '3'], cita: FRASE, explicacion: 'Se parece.' })],
      ['opción que no está', JSON.stringify({ encaja: true, parecidaA: ['9'], cita: FRASE, explicacion: 'Se parece.' })],
      ['un término vetado en la explicación', JSON.stringify({ encaja: true, parecidaA: ['2'], cita: FRASE, explicacion: `Como ${VETADO_TODO.termino}.` })],
      ['consejo', JSON.stringify({ encaja: true, parecidaA: ['2'], cita: FRASE, explicacion: 'Te recomiendo esta opción.' })],
      ['texto fuera del JSON', `Creo que la segunda. ${SALIDA}`],
    ];
    for (const [nombre, texto] of malas) {
      const contador = contadorEnMemoria();
      const r = await atender(peticion(cuerpo()), await entorno(), deps(contador, simulado({ ok: true, texto, uso: { input_tokens: 10, output_tokens: 10 } }).proveedor));
      expect(r.status, nombre).toBe(502);
      const t = await r.text();
      expect(JSON.parse(t), nombre).toEqual({ error: 'salida', plantillas: true });
      expect(t, nombre).not.toContain(MARCA);
      expect(contador.valores.get('d:2026-12-05'), nombre).toBe(240);
    }
  });

  it('reserva con su propio máximo de salida, menor que el del informe', async () => {
    expect(MAX_TOKENS_LECTOR).toBeLessThan(MAX_TOKENS);
    const contador = contadorEnMemoria();
    let visto = 0;
    const proveedor: Proveedor = async (p) => {
      visto = await contador.leer('d:2026-12-05');
      return { ok: false, estado: 529, devolver: true };
    };
    await atender(peticion(cuerpo()), await entorno(), deps(contador, proveedor));
    const usuario = JSON.stringify(hechos());
    expect(visto).toBe(reserva('claude-opus-5-5', bytes(textoSistema(PROMPT_LECTOR_MD)) + bytes(usuario), MAX_TOKENS_LECTOR));
    expect(contador.valores.get('d:2026-12-05')).toBe(0);
  });

  it('comparte el tope con el informe: si el informe lo ha gastado, el lector no llama', async () => {
    const contador = contadorEnMemoria();
    contador.valores.set('d:2026-12-05', 5_000_000 - 1000);
    const { llamadas, proveedor } = simulado();
    const r = await atender(peticion(cuerpo()), await entorno(), deps(contador, proveedor));
    expect(r.status).toBe(429);
    expect(llamadas).toHaveLength(0);
  });

  it('la ruta del informe sigue igual con el lector configurado', async () => {
    const h: HechosInforme = {
      prompt: PROMPT_INFORME,
      lengua: 'es',
      define: [{ ejeId: 'E01', eje: 'Eje', definicion: 'Def.', hacia: 'A', contrario: 'B', margen: [0.5, 1.5], decisiones: 3, respuestas: [] }],
      abiertos: [],
    };
    const { llamadas, proveedor } = simulado({ ok: true, texto: modeloDePrueba(h) as string, uso: USO });
    const r = await atender(peticion({ consentimiento: { version: 'ia-0.1' }, hechos: h }, RUTA), await entorno(), deps(contadorEnMemoria(), proveedor));
    expect(r.status).toBe(200);
    expect(((await r.json()) as { prompt: string }).prompt).toBe(PROMPT_INFORME);
    expect(llamadas[0]?.maxTokens).toBe(MAX_TOKENS);
    expect(llamadas[0]?.sistema).toBe(textoSistema(PROMPT_INFORME_MD));
  });
});

// El banco en borrador va con el PR #81: sin él (en `main`), esta prueba se salta.
const dirBorrador = aqui('../../content/casos/borrador/');
describe.skipIf(!fs.existsSync(dirBorrador))('ruta del lector con el banco en borrador (C-202)', () => {
  it('ninguna pregunta ni opción del banco se rechaza antes de llamar, en los dos sentidos', async () => {
    const banco = fs
      .readdirSync(dirBorrador)
      .filter((f) => f.endsWith('.json'))
      .flatMap((f) => ArchivoCasos.parse(JSON.parse(fs.readFileSync(dirBorrador + f, 'utf8'))).casos);
    expect(banco.length).toBeGreaterThan(0);
    const env = await entorno({ TOPE_DIARIO_USD: '100000', TOPE_MENSUAL_USD: '100000' });
    const rechazos: string[] = [];
    for (const c of banco) {
      for (const invertir of [false, true]) {
        const p = prepararLector(c, PALABRAS, 'es', invertir);
        const r = await atender(peticion(cuerpo(p.hechos)), env, deps(contadorEnMemoria(), simulado({ ok: true, texto: '{"encaja":false}', uso: USO }).proveedor));
        if (r.status !== 200) rechazos.push(`${c.id} ${invertir} ${r.status} ${await r.text()}`);
      }
    }
    expect(rechazos).toEqual([]);
  });
});
