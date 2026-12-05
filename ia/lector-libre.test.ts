import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { ArchivoCasos, ArchivoTerminosVetados, type Caso } from '../data/schemas/contrato.ts';
import { comprobarLector, hechosLector, LIMITES_LECTOR, mensajeLector, pedirLector, PROMPT_LECTOR, type HechosLector } from './lector-libre.ts';

const leer = (ruta: string) => JSON.parse(fs.readFileSync(fileURLToPath(new URL(`../${ruta}`, import.meta.url)), 'utf8'));
const vetados = ArchivoTerminosVetados.parse(leer('content/terminos-vetados.json')).terminos;
const casos = ArchivoCasos.parse(leer('data/ejemplo/casos.json')).casos;
const caso = casos[0]!;
const PALABRAS = 'Yo lo haría poco a poco, probando primero en un barrio y mirando si funciona antes de cambiarlo todo.';
const hechos = hechosLector(caso, PALABRAS, 'es', false);
const ids = hechos.opciones.map((o) => o.id);
const salida = (x: object) => JSON.stringify(x);
const buena = (parecidaA: string[], extra: Partial<{ cita: string; explicacion: string }> = {}) =>
  salida({ encaja: true, parecidaA, cita: 'probando primero en un barrio', explicacion: 'Lo que escribes se parece a esta opción: pides ir por pasos.', ...extra });

describe('hechos del lector del texto libre (C-302)', () => {
  it('lleva la pregunta, las opciones del texto base y las palabras; nada de ejes, valores, temas ni variantes', () => {
    expect(hechos.prompt).toBe(PROMPT_LECTOR);
    expect(hechos.pregunta).toBe(caso.pregunta);
    expect(hechos.opciones).toHaveLength(caso.opciones.length);
    for (const o of hechos.opciones) expect(Object.keys(o).sort()).toEqual(['id', 'precio', 'razon', 'texto']);
    const m = mensajeLector(hechos);
    for (const prohibido of ['valor', 'ejeId', 'temaId', 'principal', 'escena', caso.ejeId, caso.temaId]) expect(m).not.toContain(`"${prohibido}"`);
    expect(Object.keys(hechos).sort()).toEqual(['lengua', 'opciones', 'palabras', 'pregunta', 'prompt']);
  });

  it('usa el texto base aunque el caso tenga variantes por situación', () => {
    const conVariante: Caso = { ...caso, variantes: [{ situacionId: 'SIT-01', escena: 'Escena de la variante', pregunta: '¿Pregunta de la variante?', opciones: [{ id: caso.opciones[0]!.id, texto: 'Texto de la variante' }] }] } as Caso;
    const h = hechosLector(conVariante, PALABRAS, 'es', false);
    expect(mensajeLector(h)).not.toContain('variante');
  });

  it('ordena las opciones por su valor en la escala; invertir da la vuelta al orden', () => {
    const valores = hechos.opciones.map((o) => caso.opciones.find((x) => x.id === o.id)!.valor.principal);
    expect(valores).toEqual([...valores].sort((a, b) => a - b));
    expect(hechosLector(caso, PALABRAS, 'es', true).opciones.map((o) => o.id)).toEqual([...ids].reverse());
  });

  it('no pide en otra lengua, sin palabras, con palabras de más ni con un término vetado de alcance «todo»', () => {
    expect(pedirLector(hechos, vetados)).toEqual({ pedir: true });
    expect(pedirLector({ ...hechos, lengua: 'ca' }, vetados)).toEqual({ pedir: false, motivo: 'lengua' });
    expect(pedirLector(hechosLector(caso, '   ', 'es', false), vetados)).toEqual({ pedir: false, motivo: 'vacio' });
    expect(pedirLector({ ...hechos, palabras: 'a'.repeat(1001) }, vetados)).toEqual({ pedir: false, motivo: 'largo' });
    const todo = vetados.filter((t) => t.alcance === 'todo');
    expect(todo.length).toBeGreaterThan(0);
    for (const t of todo) for (const forma of [t.termino, ...t.variantes]) expect(pedirLector({ ...hechos, palabras: `Como dice ${forma}, poco a poco.` }, vetados), forma).toEqual({ pedir: false, motivo: 'vetado' });
    // Una palabra corriente que también es un término de alcance «principal» no impide pedir.
    expect(pedirLector({ ...hechos, palabras: 'Podemos hacerlo poco a poco.' }, vetados)).toEqual({ pedir: true });
  });
});

describe('comprobación de la salida del lector (C-302)', () => {
  it('acepta una opción, dos vecinas y «no encaja»', () => {
    expect(comprobarLector(buena([ids[1]!]), hechos, vetados)).toMatchObject({ valida: true, encaja: true, parecidaA: [ids[1]] });
    expect(comprobarLector(buena([ids[1]!, ids[2]!]), hechos, vetados)).toMatchObject({ valida: true, encaja: true });
    expect(comprobarLector(buena([ids[2]!, ids[1]!]), hechos, vetados)).toMatchObject({ valida: true, encaja: true });
    expect(comprobarLector(salida({ encaja: false }), hechos, vetados)).toEqual({ valida: true, encaja: false });
    expect(comprobarLector('```json\n' + buena([ids[0]!]) + '\n```', hechos, vetados)).toMatchObject({ valida: true });
  });

  it('rechaza la forma: texto fuera del JSON, campos de más, ninguna o tres opciones, textos vacíos o largos', () => {
    expect(comprobarLector('Creo que la primera. ' + buena([ids[0]!]), hechos, vetados)).toEqual({ valida: false, motivos: ['no-json'] });
    expect(comprobarLector(salida({ encaja: true, parecidaA: [ids[0]], cita: 'poco a poco', explicacion: 'x', partido: 'x' }), hechos).valida).toBe(false);
    expect(comprobarLector(buena([]), hechos).valida).toBe(false);
    expect(comprobarLector(buena(ids.slice(0, 3)), hechos).valida).toBe(false);
    expect(comprobarLector(buena([ids[0]!], { explicacion: ' ' }), hechos).valida).toBe(false);
    expect(comprobarLector(buena([ids[0]!], { explicacion: 'a'.repeat(LIMITES_LECTOR.explicacion + 1) }), hechos).valida).toBe(false);
    expect(comprobarLector(salida({ encaja: false, parecidaA: [ids[0]] }), hechos).valida).toBe(false);
  });

  it('rechaza opciones de otro caso, repetidas o un punto intermedio entre opciones que no son vecinas', () => {
    expect(comprobarLector(buena(['CA-999-a']), hechos)).toEqual({ valida: false, motivos: ['opcion:desconocida'] });
    expect(comprobarLector(buena([ids[0]!, ids[0]!]), hechos)).toEqual({ valida: false, motivos: ['opcion:repetida'] });
    expect(comprobarLector(buena([ids[0]!, ids[2]!]), hechos)).toEqual({ valida: false, motivos: ['opcion:no-vecinas'] });
    expect(comprobarLector(buena([ids[0]!, ids.at(-1)!]), hechos)).toEqual({ valida: false, motivos: ['opcion:no-vecinas'] });
  });

  it('la cita es un trozo literal de las palabras (sin distinguir mayúsculas ni saltos de línea) y sin comillas', () => {
    expect(comprobarLector(buena([ids[0]!], { cita: 'Probando primero en un barrio.' }), hechos)).toMatchObject({ valida: true });
    expect(comprobarLector(buena([ids[0]!], { cita: 'probando primero\n en un barrio' }), hechos)).toMatchObject({ valida: true });
    expect(comprobarLector(buena([ids[0]!], { cita: 'probando primero en todo el país' }), hechos)).toEqual({ valida: false, motivos: ['cita:inventada'] });
    expect(comprobarLector(buena([ids[0]!], { cita: '«probando primero en un barrio»' }), hechos)).toEqual({ valida: false, motivos: ['cita:comillas'] });
  });

  it('en la explicación, citas completas con «» y nada de otras comillas', () => {
    const o = caso.opciones.find((x) => x.id === ids[0])!;
    expect(comprobarLector(buena([ids[0]!], { explicacion: `Se parece a «${o.texto}»: pides ir por pasos.` }), hechos)).toMatchObject({ valida: true });
    expect(comprobarLector(buena([ids[0]!], { explicacion: `Se parece a «${o.razon}».` }), hechos)).toMatchObject({ valida: true });
    expect(comprobarLector(buena([ids[0]!], { explicacion: 'Dices «probando primero en un barrio».' }), hechos)).toMatchObject({ valida: true });
    const cortada = o.texto.split(' ').slice(1).join(' ');
    expect(comprobarLector(buena([ids[0]!], { explicacion: `Se parece a «${cortada}».` }), hechos)).toEqual({ valida: false, motivos: ['cita:explicacion'] });
    expect(comprobarLector(buena([ids[0]!], { explicacion: 'Dices "poco a poco".' }), hechos)).toEqual({ valida: false, motivos: ['comillas'] });
  });

  it('rechaza voto, etiquetas de bloque y adjetivos sobre la persona, de cualquier lado', () => {
    for (const frase of ['Esto es lo que votaría alguien prudente.', 'Es una postura de izquierdas.', 'Es una postura de derechas.', 'Es una idea progresista.', 'Es una idea conservadora.', 'Es una respuesta muy coherente.', 'Deberías pensarlo más.']) {
      const r = comprobarLector(buena([ids[0]!], { explicacion: frase }), hechos, vetados);
      expect(r.valida, frase).toBe(false);
    }
  });

  it('rechaza todos los términos vetados de alcance «todo», en la explicación y en la cita', () => {
    for (const t of vetados.filter((x) => x.alcance === 'todo')) {
      for (const forma of [t.termino, ...t.variantes]) {
        const r = comprobarLector(buena([ids[0]!], { explicacion: `Se parece a lo que dice ${forma}.` }), hechos, vetados);
        expect(r.valida === false && r.motivos.includes(`vetado:${t.id}`), forma).toBe(true);
        const conPalabras = { ...hechos, palabras: `${PALABRAS} ${forma}` };
        const c = comprobarLector(buena([ids[0]!], { cita: forma }), conPalabras, vetados);
        expect(c.valida === false && c.motivos.includes(`vetado:${t.id}`), forma).toBe(true);
      }
    }
  });

  it('el veredicto no depende del sentido de la lista: cada opción y cada par de vecinas vale igual en los dos sentidos', () => {
    for (const c of casos) {
      const a = hechosLector(c, PALABRAS, 'es', false);
      const b = hechosLector(c, PALABRAS, 'es', true);
      const orden = a.opciones.map((o) => o.id);
      const propuestas = [...orden.map((id) => [id]), ...orden.slice(1).map((id, i) => [orden[i]!, id])];
      for (const p of propuestas) {
        const x = comprobarLector(buena(p), a, vetados);
        const y = comprobarLector(buena(p), b, vetados);
        expect(x, `${c.id} ${p.join('+')}`).toMatchObject({ valida: true });
        expect(y).toEqual(x);
      }
    }
  });
});

describe('prompt del lector (C-302)', () => {
  it('declara su versión y no nombra términos vetados de alcance «todo»', () => {
    const md = fs.readFileSync(fileURLToPath(new URL('./prompts/lector-libre/sistema.md', import.meta.url)), 'utf8');
    expect(md).toContain(`Versión del prompt: ${PROMPT_LECTOR}`);
    const cuerpo = md.slice(md.indexOf('\n---\n'));
    for (const t of vetados.filter((x) => x.alcance === 'todo')) for (const forma of [t.termino, ...t.variantes]) expect(cuerpo.toLowerCase().includes(` ${forma.toLowerCase()} `), forma).toBe(false);
  });
});

// El banco en borrador va con el PR #81: sin él (en `main`), esta prueba se salta.
const dirBorrador = fileURLToPath(new URL('../content/casos/borrador/', import.meta.url));
describe.skipIf(!fs.existsSync(dirBorrador))('lector con el banco en borrador (C-202)', () => {
  it('una propuesta con el mismo molde vale para cada opción y cada par de vecinas de cada caso, en los dos sentidos', () => {
    const banco = fs
      .readdirSync(dirBorrador)
      .filter((f) => f.endsWith('.json'))
      .flatMap((f) => ArchivoCasos.parse(JSON.parse(fs.readFileSync(dirBorrador + f, 'utf8'))).casos);
    expect(banco.length).toBeGreaterThan(0);
    const rechazos: string[] = [];
    for (const c of banco) {
      for (const invertir of [false, true]) {
        const h: HechosLector = hechosLector(c, PALABRAS, 'es', invertir);
        expect(pedirLector(h, vetados)).toEqual({ pedir: true });
        const orden = h.opciones.map((o) => o.id);
        for (const p of [...orden.map((id) => [id]), ...orden.slice(1).map((id, i) => [orden[i]!, id])]) {
          const o = h.opciones.find((x) => x.id === p[0])!;
          const r = comprobarLector(buena(p, { explicacion: `Lo que escribes se parece a «${o.texto}».` }), h, vetados);
          if (!r.valida) rechazos.push(`${c.id} ${p.join('+')} ${r.motivos.join(',')}`);
        }
      }
    }
    expect(rechazos).toEqual([]);
  });
});
