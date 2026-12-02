import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { asignarLetras, redactarComparacion, rellenar, TEXTOS_COMPARACION, textosPorId, type ComparacionRedactada, type EntradaRedaccion } from '../../core/src/plantillas.ts';
import { ArchivoCasos, ArchivoEjes, ArchivoTextos, Resultado } from '../../data/schemas/contrato.ts';

const leer = (ruta: string) => JSON.parse(fs.readFileSync(fileURLToPath(new URL(`../../${ruta}`, import.meta.url)), 'utf8'));
const archivoTextos = ArchivoTextos.parse(leer('content/textos/comparacion.json'));
const textos = textosPorId(archivoTextos);
const resultado = Resultado.parse(leer('data/ejemplo/resultado.json'));
const temas = Object.fromEntries(ArchivoEjes.parse(leer('data/ejemplo/ejes.json')).temas.map((t) => [t.id, t.nombre]));
const casos = Object.fromEntries(ArchivoCasos.parse(leer('data/ejemplo/casos.json')).casos.map((c) => [c.id, c.pregunta]));
const ids = resultado.comparacion!.candidaturas.map((c) => c.candidaturaId);
const letras = asignarLetras(ids, 7);
const entrada = (r: Resultado = resultado, l: Record<string, string> = letras): EntradaRedaccion => ({
  resultado: r,
  textos,
  letras: l,
  temas,
  casos,
  versionDatos: '0.1.0',
  fechaDatos: '1-dic-2026',
});

/** Todo el texto que ve la persona, sin los identificadores de las candidaturas. */
const textoVisible = (c: ComparacionRedactada) =>
  [
    c.titulo,
    c.explicacion,
    c.empate ?? '',
    c.sinComparacion ?? '',
    ...Object.values(c.botones),
    ...c.tarjetas.flatMap((t) => [t.titulo, ...t.lineas.map((l) => l.texto), ...t.temas.map((l) => l.texto)]),
    ...[c.criterioPropio, c.lejanas, c.puentes].flatMap((a) => (a ? [a.titulo, a.explicacion, ...a.lineas.map((l) => l.texto)] : [])),
    c.comoLeer.titulo,
    ...c.comoLeer.lineas.map((l) => l.texto),
  ].join('\n');

/** Cambia la etiqueta de dos candidaturas en todo el resultado. */
function intercambiar(r: Resultado, a: string, b: string): Resultado {
  const cambia = (id: string) => (id === a ? b : id === b ? a : id);
  return {
    ...r,
    comparacion: r.comparacion && {
      ...r.comparacion,
      candidaturas: r.comparacion.candidaturas.map((c) => ({ ...c, candidaturaId: cambia(c.candidaturaId) })),
      empatadas: r.comparacion.empatadas.map(cambia),
    },
    criterioPropio: r.criterioPropio.map((x) => ({ ...x, candidaturaId: cambia(x.candidaturaId) })),
    coincidenciasLejanas: r.coincidenciasLejanas.map((x) => ({ ...x, candidaturaId: cambia(x.candidaturaId) })),
  };
}

describe('plantillas de la comparación a ciegas (C-206)', () => {
  it('el archivo de textos trae exactamente los textos que usan las plantillas', () => {
    expect(archivoTextos.textos.map((t) => t.id).sort()).toEqual([...TEXTOS_COMPARACION].sort());
  });

  it('las letras se sortean por persona, sin depender del orden de llegada ni de los nombres', () => {
    expect(Object.values(letras).sort()).toEqual(['A', 'B', 'C', 'D']);
    expect(asignarLetras([...ids].reverse(), 7)).toEqual(letras);
    expect(asignarLetras(ids, 7)).toEqual(letras);
    // Con semillas distintas, cada candidatura recibe la A alguna vez: el reparto no sigue el orden alfabético.
    const conA = new Set(Array.from({ length: 60 }, (_, s) => Object.entries(asignarLetras(ids, s)).find(([, l]) => l === 'A')![0]));
    expect([...conA].sort()).toEqual([...ids].sort());
  });

  it('ordena por coincidencia, con su margen, y deja al final las que no llegan a la cobertura', () => {
    const c = redactarComparacion(entrada());
    expect(c.tarjetas.map((t) => t.candidaturaId)).toEqual(['BETA', 'ALFA', 'GAMMA', 'DELTA']);
    const beta = c.tarjetas[0]!;
    expect(beta.titulo).toBe(`Propuesta ${letras.BETA}`);
    expect(beta.lineas.map((l) => l.texto)).toEqual(['Coincidencia con tus respuestas: 67 %, con un margen de 58 % a 79 %.', 'Comparada en 9 casos de los tuyos y en 3 ejes.']);
    const delta = c.tarjetas[3]!;
    expect(delta.apta).toBe(false);
    expect(delta.temas).toEqual([]);
    expect(delta.lineas[0]!.texto).toBe('Sin porcentaje: no hay datos suficientes. Hacen falta al menos 3 casos en 3 ejes, y aquí hay 2 casos en 0 ejes.');
  });

  it('un empate se dice con las letras, y que no hay un partido tuyo', () => {
    const c = redactarComparacion(entrada());
    const empatadas = ['ALFA', 'BETA', 'GAMMA'].map((id) => letras[id]!).sort();
    expect(c.empate).toBe(`Empate entre ${empatadas[0]}, ${empatadas[1]} y ${empatadas[2]}: con el margen, no se puede decir cuál está más cerca de tus respuestas. No hay un partido tuyo.`);
  });

  it('mismo molde para todas: las tarjetas aptas tienen las mismas líneas en el mismo orden', () => {
    const c = redactarComparacion(entrada());
    const moldes = new Set(c.tarjetas.filter((t) => t.apta).map((t) => JSON.stringify([t.lineas.map((l) => l.id), t.temas.map((l) => l.id)])));
    expect(moldes.size).toBe(1);
  });

  it('intercambiar dos etiquetas solo intercambia sus tarjetas: el texto no cambia', () => {
    for (const [a, b] of [
      ['ALFA', 'GAMMA'],
      ['BETA', 'DELTA'],
      ['ALFA', 'BETA'],
    ] as const) {
      const letrasCambiadas = { ...letras, [a]: letras[b]!, [b]: letras[a]! };
      const original = redactarComparacion(entrada());
      const cambiado = redactarComparacion(entrada(intercambiar(resultado, a, b), letrasCambiadas));
      expect(textoVisible(cambiado)).toBe(textoVisible(original));
      const vuelta = (id: string) => (id === a ? b : id === b ? a : id);
      expect(cambiado.tarjetas.map((t) => vuelta(t.candidaturaId))).toEqual(original.tarjetas.map((t) => t.candidaturaId));
    }
  });

  it('el orden de entrada de las candidaturas no cambia nada', () => {
    const desordenado: Resultado = { ...resultado, comparacion: { ...resultado.comparacion!, candidaturas: [...resultado.comparacion!.candidaturas].reverse() } };
    expect(redactarComparacion(entrada(desordenado))).toEqual(redactarComparacion(entrada()));
  });

  it('no deja huecos, no proclama ganadores, no etiqueta a nadie y no recomienda voto', () => {
    const c = redactarComparacion(entrada());
    const visible = textoVisible(c);
    expect(visible).not.toMatch(/\{[a-zA-Z]+\}/);
    const prohibidas = /ganador|ganadora|\bgana\b|vence|moderad|radical|extremis|extremo|centrist|te recomendamos|deberías votar|tu voto|la mejor|el mejor/i;
    expect(visible).not.toMatch(prohibidas);
    for (const t of archivoTextos.textos) expect(t.es, t.id).not.toMatch(prohibidas);
  });

  it('cuenta en singular y en plural, y escribe el criterio propio, las lejanas y los puentes', () => {
    const c = redactarComparacion(entrada());
    expect(c.criterioPropio?.lineas[0]?.texto).toBe(`En «${casos['CA-001']}», te separas de la propuesta ${letras.BETA}.`);
    expect(c.lejanas?.lineas.every((l) => l.texto.endsWith(`coincides con la propuesta ${letras.GAMMA}.`))).toBe(true);
    expect(c.puentes?.lineas.map((l) => l.texto)).toEqual([`${temas.T01}, en 1 caso.`, `${temas.T02}, en 2 casos.`, `${temas.T03}, en 2 casos.`]);
    expect(c.comoLeer.lineas.at(-1)?.texto).toBe('Cada posición enlaza a su fuente, con su fecha. Datos: versión 0.1.0, del 1-dic-2026.');
  });

  it('sin comparación, explica por qué y no enseña tarjetas ni empates', () => {
    for (const motivo of ['nada-claro', 'cobertura-insuficiente', 'sin-respuestas'] as const) {
      const c = redactarComparacion(entrada({ ...resultado, comparacion: null, sinComparacion: motivo, criterioPropio: [], coincidenciasLejanas: [], puentes: [] }));
      expect(c.tarjetas).toEqual([]);
      expect(c.empate).toBeNull();
      expect(c.sinComparacion).toBe(textos[`sin-comparacion.${motivo}`]);
      expect([c.criterioPropio, c.lejanas, c.puentes]).toEqual([null, null, null]);
    }
  });

  it('rellenar lanza si falta un valor, para que ningún texto llegue a medias', () => {
    expect(rellenar('Propuesta {letra}', { letra: 'C' })).toBe('Propuesta C');
    expect(() => rellenar('Propuesta {letra}', {})).toThrow(/letra/);
  });
});
