import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { ArchivoCasos, ArchivoEjes, type Caso } from '../../data/schemas/contrato.ts';
import { comprobarBanco, comprobarCaso, frases, sigueMoldePrecio } from '../../factory/banco.ts';

// Comprobador del banco de casos (C-202): reglas de redacción de spec/producto-v2.md §6.1.
const RAIZ = fileURLToPath(new URL('../../', import.meta.url));
const leer = (ruta: string): unknown => JSON.parse(fs.readFileSync(path.join(RAIZ, ruta), 'utf8'));
const DIR_BANCO = 'content/casos';

const ejesEjemplo = ArchivoEjes.parse(leer('data/ejemplo/ejes.json'));
const casosEjemplo = ArchivoCasos.parse(leer('data/ejemplo/casos.json'));
const base = casosEjemplo.casos[0]!;
const conCambios = (cambios: Partial<Caso>): Caso => ({ ...structuredClone(base), ...cambios });
const reglas = (c: Caso) => comprobarCaso(c, ejesEjemplo).map((x) => x.regla);

describe('comprobador de casos', () => {
  it('parte en frases por puntuación y saltos de línea', () => {
    expect(frases('Una. ¿Dos? Tres: cuatro\ncinco')).toEqual(['Una.', '¿Dos?', 'Tres:', 'cuatro', 'cinco']);
  });

  it('los casos del pueblo de ejemplo cumplen las reglas de redacción, salvo la excepción anotada', () => {
    // CA-010 (fiestas) tiene opciones de 4 a 8 palabras. Corregirlo cambia el texto y obliga a subir
    // la versión del caso, con efecto en las respuestas guardadas y en las pruebas de la web: se hará
    // en la próxima versión del pueblo. El banco real no admite excepciones.
    const excepciones = new Set(['CA-010:longitud']);
    const problemas = casosEjemplo.casos.flatMap((c) => comprobarCaso(c, ejesEjemplo)).filter((x) => !excepciones.has(`${x.casoId}:${x.regla}`));
    expect(problemas).toEqual([]);
  });

  it('detecta una frase de 25 palabras o más', () => {
    const larga = Array.from({ length: 25 }, (_, i) => `palabra${i}`).join(' ') + '.';
    expect(reglas(conCambios({ escena: larga }))).toContain('lectura-facil');
  });

  it('detecta opciones de longitud dispar', () => {
    const opciones = structuredClone(base.opciones);
    opciones[0]!.texto = `${opciones[0]!.texto} ${'y además otra cosa más que añadir aquí '.repeat(3)}`;
    expect(reglas(conCambios({ opciones }))).toContain('longitud');
  });

  it('detecta un precio sin «aunque» y opciones de un solo lado', () => {
    const opciones = structuredClone(base.opciones);
    opciones[0]!.precio = 'Cuesta dinero.';
    expect(reglas(conCambios({ opciones }))).toContain('precio');
    const unLado = structuredClone(base.opciones).map((o) => ({ ...o, valor: { ...o.valor, principal: Math.abs(o.valor.principal) || 1 } }));
    expect(reglas(conCambios({ opciones: unLado }))).toContain('polos');
  });

  it('una variante que cambia opciones las cambia todas', () => {
    const variantes = [{ situacionId: 'S01', escena: 'Otra escena.', opciones: [{ id: base.opciones[0]!.id, texto: 'Otra.' }] }];
    expect(reglas(conCambios({ variantes } as Partial<Caso>))).toContain('variante');
  });

  // Hallazgos de Codex en la comprobación de cobertura (coord/revisiones del 3-dic, X-205).
  it('una variante no puede repetir un ID de opción ni dejar alguna fuera', () => {
    const id = base.opciones[0]!.id;
    const repetida = base.opciones.map(() => ({ id, precio: 'Es gratis.' }));
    expect(reglas(conCambios({ variantes: [{ situacionId: 'S01', escena: 'Otra escena.', opciones: repetida }] } as Partial<Caso>))).toContain('variante');
    const opciones = structuredClone(base.opciones);
    opciones[1]!.id = opciones[0]!.id;
    expect(reglas(conCambios({ opciones }))).toContain('opciones');
  });

  it('el precio y la longitud se comprueban en lo que muestra la variante', () => {
    const conPrecio = base.opciones.map((o, i) => ({ id: o.id, ...(i === 0 ? { precio: 'Es gratis.' } : {}) }));
    expect(reglas(conCambios({ variantes: [{ situacionId: 'S01', escena: 'Otra escena.', opciones: conPrecio }] } as Partial<Caso>))).toContain('precio');
    const larga = base.opciones.map((o, i) => ({ id: o.id, ...(i === 0 ? { texto: `${o.texto} ${'y además otra cosa más que añadir aquí '.repeat(3)}` } : {}) }));
    expect(reglas(conCambios({ variantes: [{ situacionId: 'S01', escena: 'Otra escena.', opciones: larga }] } as Partial<Caso>))).toContain('longitud');
    const iguales = base.opciones.map((o) => ({ id: o.id, texto: o.texto }));
    expect(reglas(conCambios({ variantes: [{ situacionId: 'S01', escena: 'Otra escena.', opciones: iguales }] } as Partial<Caso>))).not.toContain('variante');
  });

  // Control positivo (revisión de Codex del #75): una variante con los precios originales no da errores,
  // y cambiar uno solo da exactamente un error de precio.
  it('una variante con los precios del caso no da errores de precio, y uno cambiado da uno', () => {
    expect(base.opciones.every((o) => sigueMoldePrecio(o.precio))).toBe(true);
    const precios = (cambiar: number | null) =>
      comprobarCaso(conCambios({ variantes: [{ situacionId: 'S01', escena: 'Otra escena.', opciones: base.opciones.map((o, i) => ({ id: o.id, precio: i === cambiar ? 'Es gratis.' : o.precio })) }] } as Partial<Caso>), ejesEjemplo)
        .filter((x) => x.regla === 'precio');
    expect(precios(null)).toEqual([]);
    expect(precios(0)).toHaveLength(1);
    expect(precios(base.opciones.length - 1)).toHaveLength(1);
  });

  it('el molde del precio pide la palabra «aunque» entera', () => {
    expect(sigueMoldePrecio('Sale barato, aunque tarda.')).toBe(true);
    expect(sigueMoldePrecio('AUNQUE tarda.')).toBe(true);
    expect(sigueMoldePrecio('Sale barato y tarda.')).toBe(false);
  });

  it('el tema tiene que incluir el eje del caso', () => {
    const otroEje = ejesEjemplo.ejes.find((e) => !ejesEjemplo.temas.find((t) => t.id === base.temaId)!.ejes.includes(e.id));
    if (otroEje) expect(reglas(conCambios({ ejeId: otroEje.id }))).toContain('tema');
  });
});

describe('comprobador del banco de una ola', () => {
  it('pide anclas, hermanos recíprocos, campos de auditoría, casos por eje y exprés', () => {
    const enunciados = new Map<string, { ejeId: string | null }>();
    const regla = new Set(comprobarBanco([casosEjemplo], ejesEjemplo, enunciados).map((x) => x.regla));
    for (const r of ['anclas', 'hermano', 'total', 'por-eje', 'expres']) expect(regla, r).toContain(r);
  });

  it('en un eje comparable hace falta un ancla del eje que sirva para proyectar', () => {
    const comparable = casosEjemplo.casos.find((c) => ejesEjemplo.ejes.find((e) => e.id === c.ejeId)?.uso === 'comparable')!;
    const archivo = { ...casosEjemplo, casos: [{ ...comparable, anclas: ['AF001', 'AF002'] }] };
    const detalles = (apta: boolean) =>
      comprobarBanco([archivo], ejesEjemplo, new Map([['AF001', { ejeId: comparable.ejeId, aptoProyeccion: false }], ['AF002', { ejeId: comparable.ejeId, aptoProyeccion: apta }]]))
        .filter((x) => x.regla === 'anclas').map((x) => x.detalle);
    expect(detalles(false).some((d) => d.includes('proyectar'))).toBe(true);
    expect(detalles(true)).toEqual([]);
  });

  it('un ancla repetida en el mismo caso se detecta, sea apta o descartada', () => {
    const comparable = casosEjemplo.casos.find((c) => ejesEjemplo.ejes.find((e) => e.id === c.ejeId)?.uso === 'comparable')!;
    const enunciados = new Map([['AF001', { ejeId: comparable.ejeId }], ['AF002', { ejeId: comparable.ejeId, aptoProyeccion: false }]]);
    const repetidas = (anclas: string[]) =>
      comprobarBanco([{ ...casosEjemplo, casos: [{ ...comparable, anclas }] }], ejesEjemplo, enunciados)
        .filter((x) => x.regla === 'anclas' && x.detalle.includes('repetidas'));
    expect(repetidas(['AF001', 'AF002'])).toEqual([]);
    expect(repetidas(['AF001', 'AF001', 'AF002'])).toHaveLength(1);
    expect(repetidas(['AF001', 'AF002', 'AF002'])).toHaveLength(1);
  });

  it('un hermano que no corresponde se detecta', () => {
    const [a, b] = casosEjemplo.casos;
    const archivo = { ...casosEjemplo, casos: [{ ...a!, hermanoId: b!.id }, { ...b!, hermanoId: undefined }] };
    const p = comprobarBanco([archivo], ejesEjemplo, new Map()).filter((x) => x.regla === 'hermano');
    expect(p.some((x) => x.casoId === a!.id && x.detalle.includes('no lo tiene'))).toBe(true);
  });
});

describe.runIf(fs.existsSync(path.join(RAIZ, DIR_BANCO)) && fs.readdirSync(path.join(RAIZ, DIR_BANCO)).some((f) => f.endsWith('.json')))('banco real (content/casos)', () => {
  it('cumple las reglas de la ola 1', () => {
    const archivos = fs
      .readdirSync(path.join(RAIZ, DIR_BANCO))
      .filter((f) => f.endsWith('.json'))
      .map((f) => ArchivoCasos.parse(leer(`${DIR_BANCO}/${f}`)));
    const ejes = ArchivoEjes.parse(leer('data/ejes.json'));
    const { enunciados } = leer('data/enunciados.json') as { enunciados: { id: string; ejeId: string | null; aptoProyeccion?: boolean }[] };
    expect(comprobarBanco(archivos, ejes, new Map(enunciados.map((e) => [e.id, e])))).toEqual([]);
  });
});

// Borradores por eje (C-202): las reglas de cada caso, anclas y hermanos, sin los totales de la ola,
// que solo se exigen al banco completo de content/casos.
const DIR_BORRADOR = `${DIR_BANCO}/borrador`;
describe.runIf(fs.existsSync(path.join(RAIZ, DIR_BORRADOR)))('borradores del banco (content/casos/borrador)', () => {
  it('cada caso cumple las reglas del banco, salvo los totales', () => {
    const archivos = fs
      .readdirSync(path.join(RAIZ, DIR_BORRADOR))
      .filter((f) => f.endsWith('.json'))
      .map((f) => ArchivoCasos.parse(leer(`${DIR_BORRADOR}/${f}`)));
    const ejes = ArchivoEjes.parse(leer('data/ejes.json'));
    const { enunciados } = leer('data/enunciados.json') as { enunciados: { id: string; ejeId: string | null; aptoProyeccion?: boolean }[] };
    expect(comprobarBanco(archivos, ejes, new Map(enunciados.map((e) => [e.id, e]))).filter((x) => x.casoId !== null)).toEqual([]);
  });
});
