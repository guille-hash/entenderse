import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { calcular, redactarInforme, textosPorId, type EntradaInforme } from '../core/src/index.ts';
import { ArchivoCandidaturas, ArchivoCasos, ArchivoEjes, ArchivoTextos, Registro } from '../data/schemas/contrato.ts';
import {
  comprobarSalida,
  hechosInforme,
  informeConIA,
  mensajeInforme,
  PROMPT_INFORME,
  terminosCandidaturas,
  type HechosInforme,
  type SalidaInforme,
} from './informe-criterio.ts';

const leer = (ruta: string) => JSON.parse(fs.readFileSync(fileURLToPath(new URL(`../${ruta}`, import.meta.url)), 'utf8'));
const textos = textosPorId(ArchivoTextos.parse(leer('content/textos/informe.json')));
const ejes = ArchivoEjes.parse(leer('data/ejemplo/ejes.json'));
const casos = ArchivoCasos.parse(leer('data/ejemplo/casos.json'));
const registro = Registro.parse(leer('data/ejemplo/registro.json'));
const candidaturas = ArchivoCandidaturas.parse(leer('data/candidaturas.json'));
const prohibidos = terminosCandidaturas(candidaturas);

type Respuestas = Registro['respuestas'];
const r = (casoId: string, opcionId: string, minuto = 0): Respuestas[number] => ({
  tipo: 'opcion',
  casoId,
  casoVersion: 1,
  opcionId,
  momento: `2026-12-01T10:${String(minuto).padStart(2, '0')}:00Z`,
});
const duda = (casoId: string, minuto = 0): Respuestas[number] => ({ tipo: 'no-claro', casoId, casoVersion: 1, momento: `2026-12-01T11:${String(minuto).padStart(2, '0')}:00Z` });
const entrada = (respuestas: Respuestas, extra: Partial<Registro> = {}): EntradaInforme => {
  const reg = { ...registro, ...extra, respuestas };
  return { resultado: calcular({ ejes, casos, registro: reg }), ejes, casos, registro: reg, textos, versionDatos: '0.1.0', fechaDatos: '1-dic-2026' };
};
const casosDe = (ejeId: string) => casos.casos.filter((c) => c.ejeId === ejeId);
const extremo = (c: ArchivoCasos['casos'][number], signo: 1 | -1) => [...c.opciones].sort((a, b) => signo * (b.valor.principal - a.valor.principal))[0]!.id;
const firmeEn = (ejeId: string, signo: 1 | -1, desde = 0) => casosDe(ejeId).map((c, i) => r(c.id, extremo(c, signo), desde + i));

/** Una salida que cumple todo, escrita a partir de los hechos con el mismo molde para cualquier perfil. */
const salidaBuena = (h: HechosInforme): SalidaInforme => {
  const piezas = [
    h.frase.inclinacion && `te inclinas hacia «${h.frase.inclinacion}»`,
    h.frase.importa && `te importa sobre todo «${h.frase.importa}»`,
    h.frase.alejamiento && `te alejas de «${h.frase.alejamiento}»`,
  ].filter(Boolean) as string[];
  const frase = piezas.length === 0 ? 'Aún no hay respuestas suficientes para resumir tu forma de pensar.' : `${piezas.join(', ').replace(/^t/, 'T')}.`;
  return {
    frase,
    define: h.define.map((d) => ({ ejeId: d.ejeId, texto: `En ${d.eje.toLowerCase()} te inclinas hacia «${d.hacia}». Lo explicas así: «${d.elecciones[0]?.razon ?? d.hacia}».` })),
    abiertos: h.abiertos.map((a) => ({ temaId: a.temaId, texto: `«${a.tema}» sigue abierto para ti, y está bien así.` })),
    preguntas: ['¿Qué tendría que pasar para que cambiaras de idea?', '¿A quién conoces que lo vea de otra forma?', '¿Qué te gustaría preguntarle?'],
  };
};

const perfil = () => entrada([...firmeEn('D01', -1), ...firmeEn('D02', 1, 10), duda(casosDe('D03')[0]!.id)], { importancias: { B01: 3, B02: 1, B03: 1 } });

describe('hechos del informe con IA (C-301)', () => {
  it('usan los mismos ejes, en el mismo orden, y las mismas piezas de la frase que las plantillas', () => {
    const e = perfil();
    const plantilla = redactarInforme(e);
    const h = hechosInforme(e);
    expect(h.define.map((d) => `define-${d.ejeId}`)).toEqual(plantilla.define.lineas.filter((l) => l.id.startsWith('define-')).map((l) => l.id));
    for (const pieza of [h.frase.inclinacion, h.frase.importa, h.frase.alejamiento]) expect(plantilla.frase.texto).toContain(`«${pieza}»`);
    expect(h.abiertos.map((a) => `abierto-${a.temaId}`)).toEqual(plantilla.abiertos.lineas.map((l) => l.id));
    expect(h.prompt).toBe(PROMPT_INFORME);
    expect(h.define[0]!.elecciones.length).toBeGreaterThan(0);
  });

  it('no llevan candidaturas, letras de la comparación ni situación personal', () => {
    const e = entrada(perfil().registro.respuestas, { importancias: { B01: 3, B02: 1, B03: 1 }, situaciones: ['S01'], ciegas: { letras: { C01: 'A' } } } as Partial<Registro>);
    const m = mensajeInforme(hechosInforme(e));
    expect(m).not.toMatch(/situaci|ciegas|letras|candidat|siglas|S01|C01/i);
    expect(prohibidos.some((x) => x.test(m))).toBe(false);
  });

  it('sin respuestas, el estado lo dice y no hay ejes ni temas', () => {
    const h = hechosInforme(entrada([], { importancias: { B01: 1, B02: 1, B03: 1 } }));
    expect(h.frase).toEqual({ estado: 'sin-respuestas', inclinacion: null, importa: null, alejamiento: null });
    expect(h.define).toEqual([]);
    expect(h.abiertos).toEqual([]);
  });

  it('perfiles espejo dan hechos con la misma forma y los polos cambiados', () => {
    const a = hechosInforme(entrada([...firmeEn('D01', -1), ...firmeEn('D02', 1, 10)]));
    const b = hechosInforme(entrada([...firmeEn('D01', 1), ...firmeEn('D02', -1, 10)]));
    expect(b.define.map((d) => d.ejeId)).toEqual(a.define.map((d) => d.ejeId));
    expect(b.define.map((d) => [d.hacia, d.contrario])).toEqual(a.define.map((d) => [d.contrario, d.hacia]));
    expect(b.define.map((d) => d.elecciones.length)).toEqual(a.define.map((d) => d.elecciones.length));
    expect(comprobarSalida(JSON.stringify(salidaBuena(b)), b, prohibidos)).toMatchObject({ valida: true });
  });
});

describe('comprobación de la salida de la IA (C-301)', () => {
  const h = hechosInforme(perfil());
  const con = (cambio: (s: SalidaInforme) => void) => {
    const s = structuredClone(salidaBuena(h));
    cambio(s);
    return comprobarSalida(JSON.stringify(s), h, prohibidos);
  };
  const motivos = (c: ReturnType<typeof comprobarSalida>) => (c.valida ? [] : c.motivos);

  it('acepta una salida que cumple el molde, las citas y los límites', () => {
    expect(con(() => {})).toMatchObject({ valida: true });
  });

  it('rechaza lo que no es JSON o no tiene la forma', () => {
    expect(comprobarSalida('Aquí tienes tu informe: {…}', h)).toEqual({ valida: false, motivos: ['no-json'] });
    expect(motivos(con((s) => ((s as { preguntas: string[] }).preguntas = ['¿Una?', '¿Dos?'])))).toContain('forma:preguntas');
    expect(motivos(con((s) => Object.assign(s, { partido: 'x' })))[0]).toMatch(/^forma/);
    expect(motivos(con((s) => (s.frase = 'x'.repeat(301))))).toContain('forma:frase');
  });

  it('exige los mismos ejes y temas, en el mismo orden', () => {
    expect(motivos(con((s) => s.define.reverse()))).toContain('define:ejes');
    expect(motivos(con((s) => s.define.pop()))).toContain('define:ejes');
    expect(motivos(con((s) => (s.abiertos = [])))).toContain('abiertos:temas');
  });

  it('exige el molde de la frase, con las piezas literales y en su orden', () => {
    expect(motivos(con((s) => (s.frase = `Te importa sobre todo «${h.frase.importa}» y te inclinas hacia «${h.frase.inclinacion}», y te alejas de «${h.frase.alejamiento}».`)))).toContain('frase:molde');
    expect(motivos(con((s) => (s.frase = s.frase.replace('«', '"'))))).toContain('frase:molde');
  });

  it('rechaza las citas que no están en los hechos', () => {
    expect(motivos(con((s) => (s.define[0]!.texto += ' Como dices: «lo primero es lo primero».')))).toContain('cita:inventada');
  });

  it('rechaza el voto, los partidos, las etiquetas de bloque y los adjetivos sobre la persona', () => {
    for (const frase of ['Tu voto es tuyo.', 'Ningún partido lo dice así.', 'Es una postura moderada.', 'Tienes ideas de izquierdas.', 'Eres muy coherente.', 'Deberías pensarlo.'])
      expect(motivos(con((s) => (s.abiertos[0]!.texto += ` ${frase}`))).some((m) => m.startsWith('prohibido:')), frase).toBe(true);
  });

  it('rechaza nombres y siglas de candidaturas, sin confundirlos con palabras comunes', () => {
    for (const frase of ['Como el PSOE.', 'Como Vox.', 'Como Podemos.', 'Como el Partido Popular.', 'Como EH Bildu.'])
      expect(motivos(con((s) => (s.abiertos[0]!.texto += ` ${frase}`))), frase).toContain('prohibido:candidatura');
    for (const frase of ['Todos podemos aprender.', 'Se puede sumar más.', 'Sigue adelante con calma.'])
      expect(motivos(con((s) => (s.abiertos[0]!.texto += ` ${frase}`))), frase).not.toContain('prohibido:candidatura');
  });

  it('exige que cada pregunta termine en «?»', () => {
    expect(motivos(con((s) => (s.preguntas[2] = 'Piensa en ello.')))).toContain('preguntas:2');
  });
});

describe('informe con IA o con plantillas (C-301)', () => {
  const e = perfil();
  const h = hechosInforme(e);
  const opciones = { prohibidos, modelo: 'modelo-de-prueba', fecha: '2026-12-05T01:00:00Z' };

  it('con una salida válida, sustituye las cuatro secciones, cambia la autoría y añade la marca', () => {
    const s = salidaBuena(h);
    const i = informeConIA(e, JSON.stringify(s), opciones);
    expect(i.conIA).toBe(true);
    if (!i.conIA) return;
    const plantilla = redactarInforme(e);
    expect(i.informe.frase.texto).toBe(s.frase);
    expect(i.informe.define.lineas.map((l) => l.id)).toEqual(h.define.map((d) => `ia-define-${d.ejeId}`));
    expect(i.informe.preguntas.lineas.map((l) => l.texto)).toEqual(s.preguntas);
    expect(i.informe.autoria).toBe(textos['informe.autoria-ia']);
    expect(i.informe.comoLeer).toEqual(plantilla.comoLeer);
    expect(i.informe.firmeza).toEqual(plantilla.firmeza);
    expect(i.marca).toEqual({ generadoConIA: true, secciones: ['frase', 'define', 'abiertos', 'preguntas'], prompt: PROMPT_INFORME, modelo: 'modelo-de-prueba', fecha: '2026-12-05T01:00:00Z' });
  });

  it('sin ejes firmes ni temas abiertos, esas secciones conservan las plantillas y la marca no las nombra', () => {
    const vacia = entrada([], { importancias: { B01: 1, B02: 1, B03: 1 } });
    const i = informeConIA(vacia, JSON.stringify(salidaBuena(hechosInforme(vacia))), opciones);
    expect(i.conIA).toBe(true);
    if (!i.conIA) return;
    expect(i.informe.define).toEqual(redactarInforme(vacia).define);
    expect(i.marca.secciones).toEqual(['frase', 'preguntas']);
  });

  it('sin respuesta o con una salida que no vale, devuelve las plantillas y el motivo', () => {
    const plantilla = redactarInforme(e);
    expect(informeConIA(e, null, opciones)).toEqual({ conIA: false, informe: plantilla, motivos: ['sin-respuesta'] });
    const mala = { ...salidaBuena(h), frase: 'Te pareces al PP.' };
    const i = informeConIA(e, JSON.stringify(mala), opciones);
    expect(i.conIA).toBe(false);
    expect(i.informe).toEqual(plantilla);
    if (!i.conIA) expect(i.motivos).toEqual(expect.arrayContaining(['frase:molde', 'prohibido:candidatura']));
  });
});

describe('prompt de sistema (C-301)', () => {
  const prompt = fs.readFileSync(fileURLToPath(new URL('./prompts/informe-criterio/sistema.md', import.meta.url)), 'utf8');
  const enviado = prompt.slice(prompt.indexOf('\n---\n') + 5);

  it('declara la misma versión que el código', () => {
    expect(prompt).toContain(`Versión del prompt: ${PROMPT_INFORME}`);
  });

  it('no nombra ninguna candidatura en lo que se envía', () => {
    expect(prohibidos.filter((x) => x.test(enviado)).map((x) => x.source)).toEqual([]);
  });

  it('pide las cuatro claves que comprueba el validador', () => {
    for (const clave of ['"frase"', '"define"', '"abiertos"', '"preguntas"']) expect(enviado).toContain(clave);
  });
});
