import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { ArchivoCasos, ArchivoEjes, type Caso } from '../../data/schemas/contrato.ts';
import { comprobarBanco, comprobarCaso, frases } from '../../factory/banco.ts';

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
    const { enunciados } = leer('data/enunciados.json') as { enunciados: { id: string; ejeId: string | null }[] };
    expect(comprobarBanco(archivos, ejes, new Map(enunciados.map((e) => [e.id, e])))).toEqual([]);
  });
});
