import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { calcular } from '../../core/src/index.ts';
import {
  asignarLetras,
  causaDelEmpate,
  redactarComparacion,
  rellenar,
  TEXTOS_COMPARACION,
  textosPorId,
  type ComparacionRedactada,
  type EntradaRedaccion,
} from '../../core/src/plantillas.ts';
import { ArchivoCandidaturas, ArchivoCasos, ArchivoEjes, ArchivoEnunciados, ArchivoPosiciones, ArchivoTextos, Registro, Resultado } from '../../data/schemas/contrato.ts';

const leer = (ruta: string) => JSON.parse(fs.readFileSync(fileURLToPath(new URL(`../../${ruta}`, import.meta.url)), 'utf8'));
const archivoTextos = ArchivoTextos.parse(leer('content/textos/comparacion.json'));
const textos = textosPorId(archivoTextos);
const resultado = Resultado.parse(leer('data/ejemplo/resultado.json'));
const temas = Object.fromEntries(ArchivoEjes.parse(leer('data/ejemplo/ejes.json')).temas.map((t) => [t.id, t.nombre]));
const archivoCasos = ArchivoCasos.parse(leer('data/ejemplo/casos.json'));
const casos = Object.fromEntries(archivoCasos.casos.map((c) => [c.id, c.pregunta]));
// El motor sobre el pueblo ficticio, para probar las plantillas con su salida real.
const registroEjemplo = Registro.parse(leer('data/ejemplo/registro.json'));
const datosEjemplo = {
  candidaturas: ArchivoCandidaturas.parse(leer('data/ejemplo/candidaturas.json')),
  enunciados: ArchivoEnunciados.parse(leer('data/ejemplo/enunciados.json')),
  posiciones: ArchivoPosiciones.parse(leer('data/ejemplo/posiciones.json')),
};
const motor = (respuestas: Registro['respuestas']) =>
  calcular({ ejes: ArchivoEjes.parse(leer('data/ejemplo/ejes.json')), casos: archivoCasos, registro: { ...registroEjemplo, respuestas }, candidaturas: datosEjemplo });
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
    c.alcance ?? '',
    c.citaUnica ?? '',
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

  it('ordena por coincidencia, con su margen, y deja al final las que no llegan a la cobertura, con sus temas sin porcentaje', () => {
    const c = redactarComparacion(entrada());
    expect(c.tarjetas.map((t) => t.candidaturaId)).toEqual(['BETA', 'ALFA', 'GAMMA', 'DELTA']);
    const beta = c.tarjetas[0]!;
    expect(beta.titulo).toBe(`Propuesta ${letras.BETA}`);
    expect(beta.lineas.map((l) => l.texto)).toEqual([
      'Coincidencia con tus respuestas: 65\u00a0%, con un margen de 58\u00a0% a 80\u00a0%.',
      'Comparada en 9\u00a0casos en común contigo, con 3\u00a0ejes que llegan al mínimo de 3\u00a0casos con enunciados distintos con postura documentada.',
    ]);
    const delta = c.tarjetas[3]!;
    expect(delta.apta).toBe(false);
    // El mínimo es de casos en cada eje: se distinguen los casos en común de los ejes que ya llegan.
    expect(delta.lineas[0]!.texto).toBe(
      'Hay 2\u00a0casos en común. Hacen falta 3\u00a0casos en común en cada uno de al menos 3\u00a0ejes, cada caso con un enunciado distinto de la propuesta con postura documentada. Ejes con ese mínimo: 0 de 3.',
    );
    // Conserva los temas con casos documentados, sin porcentaje (spec/metodo.md §3.2).
    expect(delta.temas.map((l) => l.texto)).toEqual([`${temas.T01}: 1\u00a0caso en común.`, `${temas.T02}: 1\u00a0caso en común.`]);
    expect(delta.temas.map((l) => l.texto).join(' ')).not.toMatch(/%/);
  });

  it('un empate se dice con las letras, con su causa sacada del resultado, y que no hay un partido tuyo', () => {
    const c = redactarComparacion(entrada());
    const empatadas = ['ALFA', 'BETA', 'GAMMA'].map((id) => letras[id]!).sort();
    // En el ejemplo, los márgenes de ALFA y GAMMA se solapan con el de BETA y, desde los pesos por declaración (motor
    // 0.10.0), GAMMA comparte con BETA el primer puesto de acuerdos: la causa son el margen y los métodos.
    expect(causaDelEmpate(resultado)).toBe('comparacion.empate-ambos');
    expect(c.empate).toBe(
      `Empate entre ${empatadas[0]}, ${empatadas[1]} y ${empatadas[2]}: sus márgenes se solapan y, según cómo se mida la cercanía, va primera una u otra. No se puede decir cuál está más cerca de tus respuestas. No hay un partido tuyo.`,
    );
  });

  it('un empate por métodos no se atribuye al margen: perfil de la revisión del PR #28, del motor al texto', () => {
    const elegidas = ['c', 'c', 'b', 'a', 'd', 'e', 'c', 'a', 'b'];
    const r = motor(elegidas.map((l, i) => ({ tipo: 'opcion' as const, casoId: `CA-00${i + 1}`, casoVersion: 1, opcionId: `CA-00${i + 1}-${l}` })));
    const porId = Object.fromEntries(r.comparacion!.candidaturas.map((c) => [c.candidaturaId, c]));
    // BETA va primera por el método principal y GAMMA por acuerdos, con márgenes separados; el de ALFA sí se solapa con el de BETA.
    expect(porId.BETA!.puestos?.principal).toBe(1);
    expect(porId.GAMMA!.puestos?.acuerdos).toBe(1);
    expect(porId.GAMMA!.intervalo![1]).toBeLessThan(porId.BETA!.intervalo![0]);
    expect(r.comparacion!.empatadas).toEqual(['ALFA', 'BETA', 'GAMMA']);
    expect(causaDelEmpate(r)).toBe('comparacion.empate-ambos');
    const l = ['ALFA', 'BETA', 'GAMMA'].map((id) => letras[id]!).sort();
    expect(redactarComparacion(entrada(r)).empate).toBe(
      `Empate entre ${l[0]}, ${l[1]} y ${l[2]}: sus márgenes se solapan y, según cómo se mida la cercanía, va primera una u otra. No se puede decir cuál está más cerca de tus respuestas. No hay un partido tuyo.`,
    );
    // Si ningún margen se solapa con el de la primera, la causa son solo los métodos.
    const separados: Resultado = {
      ...r,
      comparacion: {
        ...r.comparacion!,
        candidaturas: r.comparacion!.candidaturas.map((c) => (c.candidaturaId === 'ALFA' ? { ...c, intervalo: [20, 40] as [number, number] } : c)),
        empatadas: ['BETA', 'GAMMA'],
      },
    };
    expect(causaDelEmpate(separados)).toBe('comparacion.empate-metodos');
    expect(redactarComparacion(entrada(separados)).empate).toMatch(/: según cómo se mida la cercanía, va primera una u otra, así que no se puede decir/);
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

  it('un empate exacto sin márgenes dice que comparten la puntuación; con márgenes, que se solapan (segunda revisión del PR #28)', () => {
    // Solo ALFA y BETA, las dos con las posiciones de BETA.
    const dos = ['ALFA', 'BETA'];
    const deBeta = datosEjemplo.posiciones.posiciones.filter((p) => p.candidaturaId === 'BETA');
    const datosIguales = {
      ...datosEjemplo,
      candidaturas: { ...datosEjemplo.candidaturas, candidaturas: datosEjemplo.candidaturas.candidaturas.filter((c) => dos.includes(c.id)) },
      posiciones: { ...datosEjemplo.posiciones, posiciones: [...deBeta, ...deBeta.map((p) => ({ ...p, candidaturaId: 'ALFA' }))] },
    };
    const correr = (opciones: { remuestreos?: number }) =>
      calcular({ ejes: ArchivoEjes.parse(leer('data/ejemplo/ejes.json')), casos: archivoCasos, registro: registroEjemplo, candidaturas: datosIguales }, opciones);
    const letrasDos = asignarLetras(dos, 7);
    const l = dos.map((id) => letrasDos[id]!).sort();

    const sinMargen = correr({ remuestreos: 0 });
    expect(sinMargen.comparacion!.empatadas).toEqual(dos);
    expect(sinMargen.comparacion!.candidaturas.every((c) => c.intervalo === null)).toBe(true);
    expect(causaDelEmpate(sinMargen)).toBe('comparacion.empate-igualdad');
    expect(redactarComparacion(entrada(sinMargen, letrasDos)).empate).toBe(
      `Empate entre ${l[0]} y ${l[1]}: tienen la misma coincidencia con tus respuestas. No hay un partido tuyo.`,
    );

    const conMargen = correr({});
    expect(conMargen.comparacion!.candidaturas.every((c) => c.intervalo !== null)).toBe(true);
    expect(causaDelEmpate(conMargen)).toBe('comparacion.empate-margen');
    expect(redactarComparacion(entrada(conMargen, letrasDos)).empate).toMatch(/: sus márgenes se solapan, así que/);
  });

  it('sin cobertura suficiente: el aviso y las tarjetas sin porcentaje, con la salida real del motor', () => {
    const pocos = registroEjemplo.respuestas.filter((x) => ['CA-001', 'CA-004', 'CA-007'].includes(x.casoId));
    const r = motor(pocos);
    expect(r.sinComparacion).toBe('cobertura-insuficiente');
    const c = redactarComparacion(entrada(r));
    expect(c.sinComparacion).toBe(textos['sin-comparacion.cobertura-insuficiente']);
    expect(c.empate).toBeNull();
    expect(c.tarjetas).toHaveLength(4);
    for (const t of c.tarjetas) {
      expect(t.apta).toBe(false);
      expect(t.lineas.map((l) => l.id)).toEqual(['comparacion.no-apta']);
      expect(t.temas.every((l) => l.id === 'comparacion.tema-sin-porcentaje')).toBe(true);
    }
    // Tres casos de ejes distintos: tres en común, y ningún eje llega aún a tres.
    expect(c.tarjetas.find((t) => t.candidaturaId === 'ALFA')!.lineas[0]!.texto).toMatch(/^Hay 3\u00a0casos en común\. .*Ejes con ese mínimo: 0 de 3\.$/);
    expect(c.tarjetas.map((t) => t.letra)).toEqual([...c.tarjetas.map((t) => t.letra)].sort());
  });

  it('sin respuestas comparables, el motivo no se atribuye a todos los casos', () => {
    const mezcla = motor([
      { tipo: 'no-claro', casoId: 'CA-001', casoVersion: 1 },
      { tipo: 'saltar', casoId: 'CA-002', casoVersion: 1 },
    ]);
    expect(mezcla.sinComparacion).toBe('nada-claro');
    const c = redactarComparacion(entrada(mezcla));
    expect(c.sinComparacion).toBe(textos['sin-comparacion.nada-claro']);
    expect(c.sinComparacion).not.toMatch(/todos los casos/);
    expect(c.tarjetas).toEqual([]);
    expect([c.criterioPropio, c.lejanas, c.puentes]).toEqual([null, null, null]);
    for (const respuestas of [[], [{ tipo: 'saltar', casoId: 'CA-001', casoVersion: 1 }]] as Registro['respuestas'][]) {
      const r = motor(respuestas);
      expect(r.sinComparacion).toBe('sin-respuestas');
      expect(redactarComparacion(entrada(r)).sinComparacion).toBe('Aún no hay ninguna respuesta que comparar.');
    }
  });

  it('con una sola propuesta con porcentaje no la llama «la más cercana» y dice cuántas se comparan (revisión de Codex del PR #81)', () => {
    // Todo el resultado del ejemplo, pero solo BETA llega a la cobertura: las demás quedan sin porcentaje.
    const una: Resultado = {
      ...resultado,
      comparacion: {
        ...resultado.comparacion!,
        empate: false,
        empatadas: [],
        candidaturas: resultado.comparacion!.candidaturas.map((c) =>
          c.candidaturaId === 'BETA' ? c : { ...c, apta: false, coincidencia: null, intervalo: null, porTema: c.porTema.map((tm) => ({ ...tm, coincidencia: null })) },
        ),
      },
      criterioPropio: resultado.criterioPropio.filter((x) => x.candidaturaId === 'BETA'),
      coincidenciasLejanas: [],
      puentes: [],
    };
    const c = redactarComparacion(entrada(Resultado.parse(una)));
    expect(c.tarjetas.filter((x) => x.apta).map((x) => x.candidaturaId)).toEqual(['BETA']);
    expect(c.alcance).toBe(
      'Hay porcentaje para 1 de 4 propuestas. Las demás van al final, sin porcentaje, porque no llegan al mínimo de casos en común, cada uno con un enunciado distinto con postura documentada. El orden y las lecturas de abajo solo tienen en cuenta las que tienen porcentaje.',
    );
    expect(c.criterioPropio?.explicacion).toBe(textos['criterio-propio.explicacion-una']);
    expect(textoVisible(c) + c.alcance).not.toMatch(/más cercana/);
    expect([c.lejanas, c.puentes]).toEqual([null, null]);
    // Con varias aptas, el superlativo se acota a las que tienen porcentaje; con todas o ninguna, no hay aviso.
    const varias = redactarComparacion(entrada());
    expect(varias.alcance).toBe(textos['comparacion.alcance']!.replace('{aptas}', '3').replace('{total}', '4'));
    expect(varias.criterioPropio?.explicacion).toMatch(/más cercana a ti en conjunto, entre las que tienen porcentaje.$/);
    expect(varias.lejanas?.explicacion).toMatch(/entre las que tienen porcentaje.$/);
    const pocos = motor(registroEjemplo.respuestas.filter((x) => ['CA-001', 'CA-004', 'CA-007'].includes(x.casoId)));
    expect(redactarComparacion(entrada(pocos)).alcance).toBeNull();
  });

  it('da la regla de la cita única una sola vez si alguna propuesta no tiene porcentaje', () => {
    const regla = textos['comparacion.cita-unica']!;
    expect(regla).toMatch(/^Para alcanzar el mínimo de cada eje, una misma cita/);
    // Algunas sin porcentaje (3 de 4 aptas en el ejemplo): una vez, fuera de las tarjetas.
    const varias = redactarComparacion(entrada());
    expect(varias.tarjetas.some((x) => !x.apta)).toBe(true);
    expect(varias.citaUnica).toBe(regla);
    // Ninguna con porcentaje: no hay `alcance`, pero la regla sigue.
    const pocos = redactarComparacion(entrada(motor(registroEjemplo.respuestas.filter((x) => ['CA-001', 'CA-004', 'CA-007'].includes(x.casoId)))));
    expect(pocos.alcance).toBeNull();
    expect(pocos.tarjetas.length).toBeGreaterThan(0);
    expect(pocos.citaUnica).toBe(regla);
    // En todo el texto visible, la regla sale una sola vez (los moldes ya no la repiten).
    for (const c of [varias, pocos]) expect(textoVisible(c).match(/misma cita/gi)).toHaveLength(1);
    // Todas con porcentaje: sobra.
    const aptas = resultado.comparacion!.candidaturas.filter((c) => c.apta);
    const todas = Resultado.parse({ ...resultado, comparacion: { ...resultado.comparacion!, candidaturas: aptas } });
    expect(redactarComparacion(entrada(todas)).citaUnica).toBeNull();
    // El mismo texto al intercambiar etiquetas: la regla no depende de quién falta.
    const otras = asignarLetras([...ids].reverse(), 7);
    expect(redactarComparacion(entrada(resultado, otras)).citaUnica).toBe(regla);
  });

  it('rellenar lanza si falta un valor, para que ningún texto llegue a medias', () => {
    expect(rellenar('Propuesta {letra}', { letra: 'C' })).toBe('Propuesta C');
    expect(() => rellenar('Propuesta {letra}', {})).toThrow(/letra/);
  });
});
