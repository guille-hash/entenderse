import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { calcular, redactarInforme, textosPorId, type EntradaInforme } from '../core/src/index.ts';
import { buscar } from '../factory/vetados.ts';
import { ArchivoCasos, ArchivoEjes, ArchivoTerminosVetados, ArchivoTextos, Registro } from '../data/schemas/contrato.ts';
import {
  comprobarSalida,
  hechosInforme,
  informeConIA,
  mensajeInforme,
  pedirIA,
  PROMPT_INFORME,
  type HechosInforme,
  type SalidaInforme,
} from './informe-criterio.ts';

const leer = (ruta: string) => JSON.parse(fs.readFileSync(fileURLToPath(new URL(`../${ruta}`, import.meta.url)), 'utf8'));
const textos = textosPorId(ArchivoTextos.parse(leer('content/textos/informe.json')));
const ejes = ArchivoEjes.parse(leer('data/ejemplo/ejes.json'));
const casos = ArchivoCasos.parse(leer('data/ejemplo/casos.json'));
const registro = Registro.parse(leer('data/ejemplo/registro.json'));
const vetados = ArchivoTerminosVetados.parse(leer('content/terminos-vetados.json')).terminos;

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
  const porque = (d: HechosInforme['define'][number]) => {
    const r = d.respuestas[0];
    return r === undefined ? d.hacia : 'razon' in r ? r.razon : r.palabras;
  };
  return {
    define: h.define.map((d) => ({ ejeId: d.ejeId, texto: `En ${d.eje.toLowerCase()} te inclinas hacia «${d.hacia}». Lo explicas así: «${porque(d)}».` })),
    abiertos: h.abiertos.map((a) => ({ temaId: a.temaId, texto: `«${a.tema}» sigue abierto para ti, y está bien así.` })),
    preguntas: ['¿Qué tendría que pasar para que cambiaras de idea?', '¿A quién conoces que lo vea de otra forma?', '¿Qué te gustaría preguntarle?'],
  };
};

const perfil = () => entrada([...firmeEn('D01', -1), ...firmeEn('D02', 1, 10), duda(casosDe('D03')[0]!.id)], { importancias: { B01: 3, B02: 1, B03: 1 } });

describe('hechos del informe con IA (C-301)', () => {
  it('usan los mismos ejes, en el mismo orden, y los mismos temas abiertos que las plantillas', () => {
    const e = perfil();
    const plantilla = redactarInforme(e);
    const h = hechosInforme(e);
    expect(h.define.map((d) => `define-${d.ejeId}`)).toEqual(plantilla.define.lineas.filter((l) => l.id.startsWith('define-')).map((l) => l.id));
    expect(h.define.map((d) => d.hacia)).toEqual(plantilla.define.lineas.filter((l) => l.id.startsWith('define-')).map((l) => /«(.*)»/.exec(l.texto)![1]));
    expect(h.abiertos.map((a) => `abierto-${a.temaId}`)).toEqual(plantilla.abiertos.lineas.map((l) => l.id));
    expect(h.prompt).toBe(PROMPT_INFORME);
    expect(h.define[0]!.respuestas.length).toBeGreaterThan(0);
  });

  it('no llevan candidaturas, letras de la comparación ni situación personal', () => {
    const e = entrada(perfil().registro.respuestas, { importancias: { B01: 3, B02: 1, B03: 1 }, situaciones: ['S01'], ciegas: { letras: { C01: 'A' } } } as Partial<Registro>);
    const m = mensajeInforme(hechosInforme(e));
    expect(m).not.toMatch(/situaci|ciegas|letras|candidat|siglas|S01|C01/i);
  });

  it('con palabras propias, envían las palabras y las opciones cercanas, no una opción elegida', () => {
    const [c1, c2] = casosDe('D01');
    const o = (c: typeof c1, signo: 1 | -1) => extremo(c!, signo);
    const libre: Respuestas[number] = { tipo: 'libre', casoId: c1!.id, casoVersion: 1, texto: 'Lo diría a mi manera', parecidaA: [o(c1, -1)], propuestaIA: false, momento: '2026-12-01T10:00:00Z' };
    const h = hechosInforme(entrada([libre, r(c2!.id, o(c2, -1), 1)]));
    const conPalabras = h.define.flatMap((d) => d.respuestas).find((x) => 'palabras' in x);
    expect(conPalabras).toMatchObject({ palabras: 'Lo diría a mi manera', cercanaA: [expect.any(String)] });
    expect(conPalabras).not.toHaveProperty('opcion');
  });

  it('no mandan unas palabras propias con un término vetado de alcance «todo», sea del lado que sea', () => {
    const [c1, c2] = casosDe('D01');
    const o = (c: typeof c1, signo: 1 | -1) => extremo(c!, signo);
    const todos = vetados.filter((t) => t.alcance === 'todo' && t.tipo === 'bandera');
    expect(todos.length).toBeGreaterThan(1);
    for (const t of todos) {
      const texto = `Lo diría con «${t.termino}» por medio`;
      const libre: Respuestas[number] = { tipo: 'libre', casoId: c1!.id, casoVersion: 1, texto, parecidaA: [o(c1, -1)], propuestaIA: false, momento: '2026-12-01T10:00:00Z' };
      const e = entrada([libre, r(c2!.id, o(c2, -1), 1)]);
      const sin = hechosInforme(e).define.flatMap((d) => d.respuestas);
      expect(sin.some((x) => 'palabras' in x && x.palabras === texto)).toBe(true);
      const con = hechosInforme(e, undefined, vetados).define.flatMap((d) => d.respuestas);
      expect(con.some((x) => 'palabras' in x), t.id).toBe(false);
    }
  });

  it('perfiles espejo dan hechos con la misma forma y los polos cambiados', () => {
    const a = hechosInforme(entrada([...firmeEn('D01', -1), ...firmeEn('D02', 1, 10)]));
    const b = hechosInforme(entrada([...firmeEn('D01', 1), ...firmeEn('D02', -1, 10)]));
    expect(b.define.map((d) => d.ejeId)).toEqual(a.define.map((d) => d.ejeId));
    expect(b.define.map((d) => [d.hacia, d.contrario])).toEqual(a.define.map((d) => [d.contrario, d.hacia]));
    expect(b.define.map((d) => d.respuestas.length)).toEqual(a.define.map((d) => d.respuestas.length));
    expect(comprobarSalida(JSON.stringify(salidaBuena(a)), a, vetados)).toMatchObject({ valida: true });
    expect(comprobarSalida(JSON.stringify(salidaBuena(b)), b, vetados)).toMatchObject({ valida: true });
  });

  it('no se pide nada a la IA sin ejes firmes ni temas abiertos, ni en lenguas sin prompt', () => {
    expect(pedirIA(hechosInforme(entrada([], { importancias: { B01: 1, B02: 1, B03: 1 } })))).toEqual({ pedir: false, motivo: 'sin-hechos' });
    expect(pedirIA({ ...hechosInforme(perfil()), lengua: 'ca' })).toEqual({ pedir: false, motivo: 'lengua' });
    expect(pedirIA(hechosInforme(perfil()))).toEqual({ pedir: true });
  });
});

describe('comprobación de la salida de la IA (C-301)', () => {
  const h = hechosInforme(perfil());
  const con = (cambio: (s: SalidaInforme) => void) => {
    const s = structuredClone(salidaBuena(h));
    cambio(s);
    return comprobarSalida(JSON.stringify(s), h, vetados);
  };
  const motivos = (c: ReturnType<typeof comprobarSalida>) => (c.valida ? [] : c.motivos);

  it('acepta una salida que cumple todo, también dentro de un bloque de código', () => {
    expect(con(() => {})).toMatchObject({ valida: true });
    expect(comprobarSalida('```json\n' + JSON.stringify(salidaBuena(h)) + '\n```', h, vetados)).toMatchObject({ valida: true });
  });

  it('rechaza lo que no es JSON o no tiene la forma', () => {
    expect(comprobarSalida('Aquí tienes tu informe: {…}', h)).toEqual({ valida: false, motivos: ['no-json'] });
    expect(motivos(con((s) => ((s as { preguntas: string[] }).preguntas = ['¿Una?', '¿Dos?'])))).toContain('forma:preguntas');
    expect(motivos(con((s) => Object.assign(s, { frase: 'x' })))[0]).toMatch(/^forma/);
    expect(motivos(con((s) => (s.abiertos[0]!.texto = 'x'.repeat(301))))).toContain('forma:abiertos.0.texto');
  });

  it('exige los mismos ejes y temas, en el mismo orden', () => {
    expect(motivos(con((s) => s.define.reverse()))).toContain('define:ejes');
    expect(motivos(con((s) => s.define.pop()))).toContain('define:ejes');
    expect(motivos(con((s) => (s.abiertos = [])))).toContain('abiertos:temas');
  });

  it('exige la dirección de cada eje', () => {
    const d = h.define[0]!;
    expect(motivos(con((s) => (s.define[0]!.texto = `Te inclinas hacia «${d.contrario}».`)))).toContain(`define:direccion:${d.ejeId}`);
    expect(motivos(con((s) => (s.define[0]!.texto += ` Y también hacia «${d.contrario}».`)))).toContain(`define:direccion:${d.ejeId}`);
  });

  it('rechaza citas inventadas, trozos de una cita y otras comillas', () => {
    const razon = (h.define[0]!.respuestas[0] as { razon: string }).razon;
    expect(motivos(con((s) => (s.define[0]!.texto += ' Como dices: «lo primero es lo primero».')))).toContain('cita:inventada');
    expect(motivos(con((s) => (s.define[0]!.texto += ` «${razon.split(' ').slice(1).join(' ')}»`)))).toContain('cita:inventada');
    expect(motivos(con((s) => (s.define[0]!.texto += ' Como dices: "lo primero es lo primero".')))).toContain('comillas');
    // La misma cita con la inicial en minúscula, a media frase, vale.
    expect(con((s) => (s.define[0]!.texto += ` Dices que «${razon.charAt(0).toLowerCase() + razon.slice(1)}».`))).toMatchObject({ valida: true });
  });

  it('rechaza el voto, los partidos, las etiquetas de bloque y los adjetivos sobre la persona', () => {
    for (const frase of ['Tu voto es tuyo.', 'Ningún partido lo dice así.', 'Es una postura moderada.', 'Tienes ideas de izquierdas.', 'Eres muy coherente.', 'Deberías pensarlo.', 'Eso es muy progre.', 'Piensa en las urnas.', 'Piensa en las próximas elecciones generales.', 'Piensa en el 29-N.'])
      expect(motivos(con((s) => (s.abiertos[0]!.texto += ` ${frase}`))).some((m) => m.startsWith('prohibido:')), frase).toBe(true);
  });

  it('una razón que habla de votar se puede citar completa, pero sus palabras no se usan fuera de la cita (S1)', () => {
    const conVoto = structuredClone(h);
    (conVoto.define[0]!.respuestas[0] as { razon: string }).razon = 'Así cada voto cuenta igual';
    const citada = salidaBuena(conVoto);
    expect(citada.define[0]!.texto).toContain('«Así cada voto cuenta igual»');
    expect(comprobarSalida(JSON.stringify(citada), conVoto, vetados)).toMatchObject({ valida: true });
    const fuera = structuredClone(citada);
    fuera.preguntas[0] = '¿Has pensado a quién votar?';
    expect(comprobarSalida(JSON.stringify(fuera), conVoto, vetados)).toMatchObject({ valida: false });
  });

  it('se pueden citar los rótulos de la web', () => {
    expect(con((s) => (s.abiertos[0]!.texto += ' Respondiste «No lo tengo claro».'))).toMatchObject({ valida: true });
  });

  it('no deja negar la dirección y admite el apóstrofo', () => {
    const d = h.define[0]!;
    expect(motivos(con((s) => (s.define[0]!.texto = `No te inclinas hacia «${d.hacia}», sino al otro lado.`)))).toContain(`define:direccion:${d.ejeId}`);
    expect(con((s) => (s.abiertos[0]!.texto += ' Es tu tema d’ahora.'))).toMatchObject({ valida: true });
  });

  it('rechaza nombres, siglas y líderes de la lista de términos vetados', () => {
    const lideres = vetados.filter((t) => t.tipo === 'lider' && t.alcance === 'todo').slice(0, 2).map((t) => t.termino);
    for (const frase of ['Como el PSOE.', 'Como psoe.', 'Como Vox.', 'Como el Partido Popular.', 'Como EH Bildu.', ...lideres])
      expect(motivos(con((s) => (s.abiertos[0]!.texto += ` ${frase}`))).some((m) => m.startsWith('vetado:')), frase).toBe(true);
    // Alcance «principal»: como se escriben en la lista, fuera de las citas (S2).
    for (const frase of ['Como Podemos.', 'Como Sumar.', 'Como los Populares.', 'Eso es de ultraderecha.', 'Eso es de ultraizquierda.', 'Una idea fascista.', 'Una idea separatista.', 'Una idea golpista.'])
      expect(motivos(con((s) => (s.abiertos[0]!.texto += ` ${frase}`))).some((m) => m.startsWith('vetado:')), frase).toBe(true);
    for (const frase of ['Se puede sumar más.', 'Sigue adelante con calma.', 'Todos podemos aprender.'])
      expect(motivos(con((s) => (s.abiertos[0]!.texto += ` ${frase}`))).some((m) => m.startsWith('vetado:')), frase).toBe(false);
  });

  it('exige que cada pregunta empiece por «¿» y termine en «?»', () => {
    expect(motivos(con((s) => (s.preguntas[2] = 'Piensa en ello.')))).toContain('preguntas:2');
    expect(motivos(con((s) => (s.preguntas[1] = 'Qué harías?')))).toContain('preguntas:1');
  });
});

// El banco en borrador va con el PR #81: sin él (en `main`), esta prueba se salta.
const dirBorrador = fileURLToPath(new URL('../content/casos/borrador/', import.meta.url));
describe.skipIf(!fs.existsSync(dirBorrador))('con el banco en borrador (C-202)', () => {

  it('una salida con el mismo molde vale para cada opción de cada caso, en los dos lados del eje', () => {
    const ejesReales = ArchivoEjes.parse(leer('data/ejes.json'));
    const dir = dirBorrador;
    const banco = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith('.json'))
      .flatMap((f) => (JSON.parse(fs.readFileSync(dir + f, 'utf8')) as ArchivoCasos).casos);
    const rechazos: string[] = [];
    for (const c of banco) {
      const eje = ejesReales.ejes.find((e) => e.id === c.ejeId)!;
      for (const o of c.opciones) {
        if (o.valor.principal === 0) continue;
        const [hacia, contrario] = o.valor.principal > 0 ? [eje.polos.mas2.etiqueta, eje.polos.menos2.etiqueta] : [eje.polos.menos2.etiqueta, eje.polos.mas2.etiqueta];
        const hechos: HechosInforme = {
          prompt: PROMPT_INFORME,
          lengua: 'es',
          define: [{ ejeId: eje.id, eje: eje.nombre, definicion: eje.definicion, hacia, contrario, margen: null, decisiones: 2, respuestas: [{ pregunta: c.pregunta, opcion: o.texto.replace(/[.]$/, ''), razon: o.razon.replace(/[.]$/, ''), precio: o.precio.replace(/[.]$/, '') }] }],
          abiertos: [],
        };
        const v = comprobarSalida(JSON.stringify(salidaBuena(hechos)), hechos, vetados);
        if (!v.valida) rechazos.push(`${o.id}: ${v.motivos.join(', ')}`);
      }
    }
    expect(banco.length).toBeGreaterThan(0);
    expect(rechazos).toEqual([]);
  });
});

describe('informe con IA o con plantillas (C-301)', () => {
  const e = perfil();
  const h = hechosInforme(e);
  const opciones = { vetados, modelo: 'modelo-de-prueba', fecha: '2026-12-05T01:00:00Z' };

  it('con una salida válida, sustituye tres secciones, conserva la frase, cambia la autoría y añade la marca', () => {
    const s = salidaBuena(h);
    const i = informeConIA(e, JSON.stringify(s), opciones);
    expect(i.conIA).toBe(true);
    if (!i.conIA) return;
    const plantilla = redactarInforme(e);
    expect(i.informe.frase).toEqual(plantilla.frase);
    expect(i.informe.define.lineas.map((l) => l.id)).toEqual(h.define.map((d) => `ia-define-${d.ejeId}`));
    expect(i.informe.preguntas.lineas.map((l) => l.texto)).toEqual(s.preguntas);
    expect(i.informe.autoria).toBe(textos['informe.autoria-ia']);
    expect(i.informe.comoLeer).toEqual(plantilla.comoLeer);
    expect(i.informe.firmeza).toEqual(plantilla.firmeza);
    expect(i.marca).toEqual({ generadoConIA: true, secciones: ['define', 'abiertos', 'preguntas'], prompt: PROMPT_INFORME, modelo: 'modelo-de-prueba', fecha: '2026-12-05T01:00:00Z' });
  });

  it('sin temas abiertos, esa sección conserva las plantillas y la marca no la nombra', () => {
    const sinDudas = entrada([...firmeEn('D01', -1)]);
    const i = informeConIA(sinDudas, JSON.stringify(salidaBuena(hechosInforme(sinDudas))), opciones);
    expect(i.conIA).toBe(true);
    if (!i.conIA) return;
    expect(i.informe.abiertos).toEqual(redactarInforme(sinDudas).abiertos);
    expect(i.marca.secciones).toEqual(['define', 'preguntas']);
  });

  it('sin nada que pedir, sin respuesta o con una salida que no vale, devuelve las plantillas y el motivo', () => {
    const plantilla = redactarInforme(e);
    const vacia = entrada([], { importancias: { B01: 1, B02: 1, B03: 1 } });
    expect(informeConIA(vacia, '{}', opciones)).toEqual({ conIA: false, informe: redactarInforme(vacia), motivos: ['sin-hechos'] });
    expect(informeConIA(e, null, opciones)).toEqual({ conIA: false, informe: plantilla, motivos: ['sin-respuesta'] });
    const mala = salidaBuena(h);
    mala.preguntas[0] = '¿Te pareces al PP?';
    const i = informeConIA(e, JSON.stringify(mala), opciones);
    expect(i.conIA).toBe(false);
    expect(i.informe).toEqual(plantilla);
    if (!i.conIA) expect(i.motivos.some((m) => m.startsWith('vetado:'))).toBe(true);
  });
});

describe('prompt de sistema (C-301)', () => {
  const prompt = fs.readFileSync(fileURLToPath(new URL('./prompts/informe-criterio/sistema.md', import.meta.url)), 'utf8');
  const enviado = prompt.slice(prompt.indexOf('\n---\n') + 5);

  it('declara la misma versión que el código', () => {
    expect(prompt).toContain(`Versión del prompt: ${PROMPT_INFORME}`);
  });

  it('no usa ningún término vetado en lo que se envía', () => {
    expect(buscar(enviado, 'texto', 'prompt', vetados)).toEqual([]);
  });

  it('pide las tres claves que comprueba el validador y ninguna más', () => {
    for (const clave of ['"define"', '"abiertos"', '"preguntas"']) expect(enviado).toContain(clave);
    expect(enviado).not.toContain('"frase"');
  });
});
