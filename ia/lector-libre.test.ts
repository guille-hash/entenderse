import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { ArchivoCasos, ArchivoTerminosVetados, type Caso } from '../data/schemas/contrato.ts';
import { buscar } from '../factory/vetados.ts';
import { comprobarLector, frasesDe, LIMITES_LECTOR, mensajeLector, pedirLector, prepararLector, PROMPT_LECTOR, type LectorPreparado } from './lector-libre.ts';

const leer = (ruta: string) => JSON.parse(fs.readFileSync(fileURLToPath(new URL(`../${ruta}`, import.meta.url)), 'utf8'));
const vetados = ArchivoTerminosVetados.parse(leer('content/terminos-vetados.json')).terminos;
const casos = ArchivoCasos.parse(leer('data/ejemplo/casos.json')).casos;
const caso = casos[0]!;
const FRASE = 'Probaría primero en un barrio y miraría si funciona antes de cambiarlo todo';
const PALABRAS = `Yo lo haría poco a poco. ${FRASE}.`;
const prep = prepararLector(caso, PALABRAS, 'es', false);
const { hechos } = prep;
const alias = hechos.opciones.map((o) => o.id);
const salida = (x: object) => JSON.stringify(x);
const buena = (parecidaA: string[], extra: Partial<{ cita: string; explicacion: string }> = {}) =>
  salida({ encaja: true, parecidaA, cita: FRASE, explicacion: 'Lo que escribes se parece a esta opción: pides ir por pasos.', ...extra });
const conPalabras = (p: LectorPreparado, palabras: string): LectorPreparado => ({ ...p, hechos: { ...p.hechos, palabras } });

describe('hechos del lector del texto libre (C-302)', () => {
  it('lleva la pregunta, las opciones del texto base y las palabras; nada de ejes, valores, temas, variantes ni ids reales', () => {
    expect(hechos.prompt).toBe(PROMPT_LECTOR);
    expect(hechos.pregunta).toBe(caso.pregunta);
    expect(alias).toEqual(caso.opciones.map((_, i) => String(i + 1)));
    for (const o of hechos.opciones) expect(Object.keys(o).sort()).toEqual(['id', 'precio', 'razon', 'texto']);
    const m = mensajeLector(hechos);
    for (const prohibido of ['valor', 'ejeId', 'temaId', 'principal', 'escena', caso.ejeId, caso.temaId]) expect(m).not.toContain(`"${prohibido}"`);
    for (const o of caso.opciones) expect(m).not.toContain(o.id);
    expect(Object.keys(hechos).sort()).toEqual(['lengua', 'opciones', 'palabras', 'pregunta', 'prompt']);
  });

  it('usa el texto base aunque el caso tenga variantes por situación', () => {
    const conVariante: Caso = { ...caso, variantes: [{ situacionId: 'SIT-01', escena: 'Escena de la variante', pregunta: '¿Pregunta de la variante?', opciones: [{ id: caso.opciones[0]!.id, texto: 'Texto de la variante' }] }] } as Caso;
    expect(mensajeLector(prepararLector(conVariante, PALABRAS, 'es', false).hechos)).not.toContain('variante');
  });

  it('ordena por valor en la escala; invertir da la vuelta a las opciones y los alias siguen siendo 1, 2, 3…', () => {
    const valores = prep.ids.map((id) => caso.opciones.find((x) => x.id === id)!.valor.principal);
    expect(valores).toEqual([...valores].sort((a, b) => a - b));
    const inv = prepararLector(caso, PALABRAS, 'es', true);
    expect(inv.ids).toEqual([...prep.ids].reverse());
    expect(inv.hechos.opciones.map((o) => o.id)).toEqual(alias);
    expect(inv.hechos.opciones.map((o) => o.texto)).toEqual([...hechos.opciones.map((o) => o.texto)].reverse());
  });

  it('no pide en otra lengua, sin palabras, con palabras de más ni con un término vetado', () => {
    expect(pedirLector(hechos, vetados)).toEqual({ pedir: true });
    expect(pedirLector({ ...hechos, lengua: 'ca' }, vetados)).toEqual({ pedir: false, motivo: 'lengua' });
    expect(pedirLector(prepararLector(caso, '   ', 'es', false).hechos, vetados)).toEqual({ pedir: false, motivo: 'vacio' });
    expect(pedirLector({ ...hechos, palabras: 'a'.repeat(1001) }, vetados)).toEqual({ pedir: false, motivo: 'largo' });
    const todo = vetados.filter((t) => t.alcance === 'todo');
    expect(todo.length).toBeGreaterThan(0);
    for (const t of todo) for (const forma of [t.termino, ...t.variantes]) expect(pedirLector({ ...hechos, palabras: `Como dice ${forma}, poco a poco.` }, vetados), forma).toEqual({ pedir: false, motivo: 'vetado' });
    // Los de alcance «principal», escritos como en la lista (un nombre de partido que es palabra corriente).
    const principales = vetados.filter((t) => t.alcance === 'principal');
    expect(principales.length).toBeGreaterThan(0);
    for (const t of principales) expect(pedirLector({ ...hechos, palabras: `Me gusta lo que propone ${t.termino} en esto.` }, vetados), t.termino).toEqual({ pedir: false, motivo: 'vetado' });
    // En minúscula, a media frase, es una palabra corriente y no impide pedir.
    expect(pedirLector({ ...hechos, palabras: 'Creo que podemos hacerlo poco a poco.' }, vetados)).toEqual({ pedir: true });
  });
});

describe('comprobación de la salida del lector (C-302)', () => {
  it('acepta una opción, dos vecinas y «no encaja», y traduce los alias a los ids reales', () => {
    expect(comprobarLector(buena(['2']), prep, vetados)).toMatchObject({ valida: true, encaja: true, parecidaA: [prep.ids[1]] });
    expect(comprobarLector(buena(['2', '3']), prep, vetados)).toMatchObject({ valida: true, encaja: true, parecidaA: [prep.ids[1], prep.ids[2]] });
    expect(comprobarLector(buena(['3', '2']), prep, vetados)).toMatchObject({ valida: true, encaja: true });
    expect(comprobarLector(salida({ encaja: false }), prep, vetados)).toEqual({ valida: true, encaja: false });
    expect(comprobarLector('```json\n' + buena(['1']) + '\n```', prep, vetados)).toMatchObject({ valida: true });
    // Con la lista invertida, el alias 1 es la otra punta.
    const inv = prepararLector(caso, PALABRAS, 'es', true);
    expect(comprobarLector(buena(['1']), inv, vetados)).toMatchObject({ valida: true, parecidaA: [prep.ids.at(-1)] });
  });

  it('rechaza la forma: texto fuera del JSON, campos de más, ninguna o tres opciones, textos vacíos o largos', () => {
    expect(comprobarLector('Creo que la primera. ' + buena(['1']), prep, vetados)).toEqual({ valida: false, motivos: ['no-json'] });
    expect(comprobarLector(salida({ encaja: true, parecidaA: ['1'], cita: FRASE, explicacion: 'x', partido: 'x' }), prep).valida).toBe(false);
    expect(comprobarLector(buena([]), prep).valida).toBe(false);
    expect(comprobarLector(buena(['1', '2', '3']), prep).valida).toBe(false);
    expect(comprobarLector(buena(['1'], { explicacion: ' ' }), prep).valida).toBe(false);
    expect(comprobarLector(buena(['1'], { explicacion: 'a'.repeat(LIMITES_LECTOR.explicacion + 1) }), prep).valida).toBe(false);
    expect(comprobarLector(salida({ encaja: false, parecidaA: ['1'] }), prep).valida).toBe(false);
  });

  it('rechaza ids reales, opciones repetidas o un punto intermedio entre opciones que no son vecinas', () => {
    expect(comprobarLector(buena([prep.ids[0]!]), prep)).toEqual({ valida: false, motivos: ['opcion:desconocida'] });
    expect(comprobarLector(buena(['9']), prep)).toEqual({ valida: false, motivos: ['opcion:desconocida'] });
    expect(comprobarLector(buena(['1', '1']), prep)).toEqual({ valida: false, motivos: ['opcion:repetida'] });
    expect(comprobarLector(buena(['1', '3']), prep)).toEqual({ valida: false, motivos: ['opcion:no-vecinas'] });
    expect(comprobarLector(buena(['1', alias.at(-1)!]), prep)).toEqual({ valida: false, motivos: ['opcion:no-vecinas'] });
  });

  it('la cita es una frase completa de las palabras (sin distinguir mayúsculas, espacios ni el punto final), nunca un trozo', () => {
    expect(comprobarLector(buena(['1'], { cita: `${FRASE.toLowerCase()}.` }), prep)).toMatchObject({ valida: true });
    expect(comprobarLector(buena(['1'], { cita: 'Yo lo haría poco a poco' }), prep)).toMatchObject({ valida: true });
    expect(comprobarLector(buena(['1'], { cita: PALABRAS }), prep)).toMatchObject({ valida: true });
    expect(comprobarLector(buena(['1'], { cita: FRASE.replace('barrio y', 'barrio\n y') }), prep)).toMatchObject({ valida: true });
    for (const trozo of ['probaría primero en un barrio', 'a', 'robaría prim', 'probaría primero en todo el país'])
      expect(comprobarLector(buena(['1'], { cita: trozo }), prep), trozo).toEqual({ valida: false, motivos: ['cita:inventada'] });
    expect(comprobarLector(buena(['1'], { cita: `«${FRASE}»` }), prep)).toEqual({ valida: false, motivos: ['cita:comillas'] });
  });

  it('una cita no puede quitar una negación (primera pasada de la revisión, hallazgo 1)', () => {
    const p = conPalabras(prep, 'No quiero subir los impuestos a nadie. Prefiero recortar otros gastos.');
    const r = comprobarLector(buena(['1'], { cita: 'quiero subir los impuestos a nadie', explicacion: 'Dices «quiero subir los impuestos a nadie».' }), p);
    expect(r.valida === false && r.motivos.includes('cita:inventada') && r.motivos.includes('cita:explicacion')).toBe(true);
    expect(comprobarLector(buena(['1'], { cita: 'No quiero subir los impuestos a nadie', explicacion: 'Dices «No quiero subir los impuestos a nadie».' }), p)).toMatchObject({ valida: true });
    expect(frasesDe('¿Y si probamos? Sí: poco a poco…\nNo todo de golpe')).toEqual(['Y si probamos', 'Sí: poco a poco', 'No todo de golpe']);
    // Ni «:», «;», «…» ni el punto de «p. ej.» separan una negación de lo que niega (tercera pasada, hallazgo 13).
    const casosNegacion: [string, string][] = [
      ['Lo que nunca haría: subir los impuestos.', 'subir los impuestos'],
      ['Eso no lo aceptaría nunca; cerrar las escuelas del barrio.', 'cerrar las escuelas del barrio'],
      ['Subir los impuestos… jamás.', 'Subir los impuestos'],
      ['No lo haría, p. ej. subir los impuestos a todos.', 'subir los impuestos a todos'],
      // Cuarta pasada, hallazgo 16.
      ['No lo haría, p. ej. Subir los impuestos a todos.', 'Subir los impuestos a todos'],
      ['Ni lo uno ni lo otro, etc. Subir los impuestos nunca.', 'Subir los impuestos nunca'],
      ['Subir los impuestos... Jamás.', 'Subir los impuestos'],
    ];
    expect(frasesDe('¡Hola!! Adiós? Sí.')).toEqual(['Hola', 'Adiós', 'Sí']);
    for (const [palabras, cita] of casosNegacion) expect(comprobarLector(buena(['1'], { cita }), conPalabras(prep, palabras)), palabras).toEqual({ valida: false, motivos: ['cita:inventada'] });
  });

  it('acepta la frase copiada con sus signos y no corta en abreviaturas ni decimales (segunda pasada, hallazgo 9)', () => {
    const p = conPalabras(prep, '¿Por qué no probar primero en un barrio? ¡Ya está bien de cambiarlo todo de golpe! Poco a poco…');
    for (const cita of ['¿Por qué no probar primero en un barrio?', '¡Ya está bien de cambiarlo todo de golpe!', 'Poco a poco…', 'Por qué no probar primero en un barrio'])
      expect(comprobarLector(buena(['1'], { cita, explicacion: `Dices «${cita}».` }), p), cita).toMatchObject({ valida: true });
    const q = conPalabras(prep, 'Como hacen en EE. UU. con los barrios. Subiría un 3.5 por ciento.');
    expect(comprobarLector(buena(['1'], { cita: 'Como hacen en EE. UU. con los barrios' }), q)).toMatchObject({ valida: true });
    expect(comprobarLector(buena(['1'], { cita: 'Subiría un 3.5 por ciento' }), q)).toMatchObject({ valida: true });
    expect(comprobarLector(buena(['1'], { cita: 'Como hacen en EE' }), q)).toEqual({ valida: false, motivos: ['cita:inventada'] });
  });

  it('no pide si ninguna frase cabe en la cita (un texto largo sin puntuación)', () => {
    const largo = Array.from({ length: 40 }, () => 'poco a poco').join(' y ');
    expect(pedirLector({ ...hechos, palabras: largo }, vetados)).toEqual({ pedir: false, motivo: 'sin-frase' });
    expect(pedirLector({ ...hechos, palabras: `${largo}. Poco a poco.` }, vetados)).toEqual({ pedir: true });
  });

  it('la explicación no nombra las opciones por su número ni por su lugar en la lista (segunda pasada, hallazgo 10)', () => {
    for (const e of ['Se parece a la opción 1.', 'Queda entre la 1 y la 2.', 'Se parece a la primera opción.', 'Es la última de la lista.', 'Se parece al número 3.', 'Queda entre la primera y la segunda.', 'Se parece a la opción uno.', 'Se parece a la #1.', 'Se parece a la opción (1).', 'Es la de más arriba.'])
      expect(comprobarLector(buena(['1'], { explicacion: e }), prep), e).toEqual({ valida: false, motivos: ['explicacion:numero'] });
    // Cifras corrientes que no nombran una opción (tercera pasada, hallazgo 14).
    for (const e of ['Pides probar en 1 o 2 barrios antes.', 'Pides esperar entre 2 y 3 años.', 'Hablas de abrir a las 8 de la tarde.', 'Pides dar el primer paso con cuidado.', 'Es la primera vez que lo planteas así.', 'Quieres que se decida más arriba.'])
      expect(comprobarLector(buena(['1'], { explicacion: e }), prep), e).toMatchObject({ valida: true });
  });

  it('la cita puede llevar palabras corrientes de la persona, pero no voto ni etiquetas de bloque (segunda pasada, hallazgo 11)', () => {
    const p = conPalabras(prep, 'Es lo más razonable. Como en un partido de fútbol. Lo extremo nunca funciona. Hubo una votación de vecinos. Gira a la derecha y luego a la izquierda. Eso es de progresistas. Eso es de conservadores.');
    for (const cita of ['Es lo más razonable', 'Como en un partido de fútbol', 'Lo extremo nunca funciona', 'Hubo una votación de vecinos', 'Gira a la derecha y luego a la izquierda'])
      expect(comprobarLector(buena(['1'], { cita }), p), cita).toMatchObject({ valida: true });
    for (const cita of ['Eso es de progresistas', 'Eso es de conservadores']) expect(comprobarLector(buena(['1'], { cita }), p).valida, cita).toBe(false);
  });

  it('en la explicación, citas completas con «» y nada de otras comillas', () => {
    const o = caso.opciones.find((x) => x.id === prep.ids[0])!;
    expect(comprobarLector(buena(['1'], { explicacion: `Se parece a «${o.texto}»: pides ir por pasos.` }), prep)).toMatchObject({ valida: true });
    expect(comprobarLector(buena(['1'], { explicacion: `Se parece a «${o.razon}».` }), prep)).toMatchObject({ valida: true });
    expect(comprobarLector(buena(['1'], { explicacion: `Dices «${FRASE}».` }), prep)).toMatchObject({ valida: true });
    const conSalto = conPalabras(prep, 'Poco a poco\ny sin prisa');
    expect(comprobarLector(buena(['1'], { cita: 'Poco a poco y sin prisa', explicacion: 'Dices «Poco a poco y sin prisa».' }), conSalto)).toMatchObject({ valida: true });
    const cortada = o.texto.split(' ').slice(1).join(' ');
    expect(comprobarLector(buena(['1'], { explicacion: `Se parece a «${cortada}».` }), prep)).toEqual({ valida: false, motivos: ['cita:explicacion'] });
    for (const e of ['Dices "poco a poco".', "Dices 'poco a poco'.", 'Dices ‹poco a poco›.', 'Dices “poco a poco”.'])
      expect(comprobarLector(buena(['1'], { explicacion: e }), prep), e).toEqual({ valida: false, motivos: ['comillas'] });
  });

  it('rechaza voto, etiquetas de bloque, valoraciones y consejo, de cualquier lado', () => {
    const frases = [
      'Esto es lo que votaría alguien prudente.', 'Esto se decide en el sufragio.', 'Es una postura de izquierdas.', 'Es una postura de derechas.', 'Es una idea derechona.',
      'Es una idea ultra.', 'Es una idea progresista.', 'Es una idea conservadora.', 'Es una respuesta muy coherente.', 'Es una idea razonable.', 'Es una elección acertada.',
      'Te recomiendo elegir esta opción.', 'Te aconsejo esta opción.', 'Deberías pensarlo más.',
    ];
    for (const frase of frases) expect(comprobarLector(buena(['1'], { explicacion: frase }), prep, vetados).valida, frase).toBe(false);
  });

  it('rechaza los términos vetados, de alcance «todo» y «principal», en la explicación y en la cita', () => {
    for (const t of vetados) {
      for (const forma of t.alcance === 'todo' ? [t.termino, ...t.variantes] : [t.termino]) {
        const r = comprobarLector(buena(['1'], { explicacion: `Se parece a lo que dice ${forma}.` }), prep, vetados);
        expect(r.valida === false && r.motivos.includes(`vetado:${t.id}`), forma).toBe(true);
        const c = comprobarLector(buena(['1'], { cita: `Como dice ${forma}` }), conPalabras(prep, `Como dice ${forma}. ${FRASE}.`), vetados);
        expect(c.valida === false && c.motivos.includes(`vetado:${t.id}`), forma).toBe(true);
      }
    }
  });

  it('el comprobador trata igual los dos sentidos: cada opción y cada par de vecinas vale y apunta a la misma opción real', () => {
    for (const c of casos) {
      const a = prepararLector(c, PALABRAS, 'es', false);
      const b = prepararLector(c, PALABRAS, 'es', true);
      const n = a.ids.length;
      const propuestas = [...a.ids.map((_, i) => [i]), ...a.ids.slice(1).map((_, i) => [i, i + 1])];
      for (const p of propuestas) {
        const x = comprobarLector(buena(p.map((i) => String(i + 1))), a, vetados);
        const y = comprobarLector(buena(p.map((i) => String(n - i))), b, vetados);
        expect(x, `${c.id} ${p.join('+')}`).toMatchObject({ valida: true, encaja: true });
        expect(y.valida && y.encaja && [...y.parecidaA].sort()).toEqual(x.valida && x.encaja && [...x.parecidaA].sort());
      }
    }
  });
});

describe('prompt del lector (C-302)', () => {
  it('declara su versión y no nombra términos vetados de alcance «todo»', () => {
    const md = fs.readFileSync(fileURLToPath(new URL('./prompts/lector-libre/sistema.md', import.meta.url)), 'utf8');
    expect(md).toContain(`Versión del prompt: ${PROMPT_LECTOR}`);
    expect(buscar(md.slice(md.indexOf('\n---\n')), 'texto', 'prompt', vetados)).toEqual([]);
  });
});

// El banco en borrador va con el PR #81: sin él (en `main`), esta prueba se salta.
const dirBorrador = fileURLToPath(new URL('../content/casos/borrador/', import.meta.url));
describe.skipIf(!fs.existsSync(dirBorrador))('lector con el banco en borrador (C-202)', () => {
  it('una propuesta con el mismo molde vale para cada opción y cada par de vecinas de cada caso, en los dos sentidos, sin ids reales', () => {
    const banco = fs
      .readdirSync(dirBorrador)
      .filter((f) => f.endsWith('.json'))
      .flatMap((f) => ArchivoCasos.parse(JSON.parse(fs.readFileSync(dirBorrador + f, 'utf8'))).casos);
    expect(banco.length).toBeGreaterThan(0);
    const rechazos: string[] = [];
    for (const c of banco) {
      for (const invertir of [false, true]) {
        const p = prepararLector(c, PALABRAS, 'es', invertir);
        expect(pedirLector(p.hechos, vetados)).toEqual({ pedir: true });
        const m = mensajeLector(p.hechos);
        for (const o of c.opciones) if (m.includes(o.id)) rechazos.push(`${c.id} id real ${o.id}`);
        const a = p.hechos.opciones.map((o) => o.id);
        for (const q of [...a.map((id) => [id]), ...a.slice(1).map((id, i) => [a[i]!, id])]) {
          const o = p.hechos.opciones.find((x) => x.id === q[0])!;
          const r = comprobarLector(buena(q, { explicacion: `Lo que escribes se parece a «${o.texto}».` }), p, vetados);
          if (!r.valida) rechazos.push(`${c.id} ${q.join('+')} ${r.motivos.join(',')}`);
        }
      }
    }
    expect(rechazos).toEqual([]);
  });
});
