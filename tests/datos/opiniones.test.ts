import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  ArchivoCasos,
  ArchivoCandidaturas,
  ArchivoEjes,
  ArchivoFuentes,
  ArchivoOpiniones,
  Opinion,
  type Opinion as TOpinion,
} from '../../data/schemas/contrato.ts';
import { comprobarIntegridad } from '../../data/schemas/integridad.ts';

// Opiniones reales por electorado (C-303): reglas del contrato y de la integridad.
const leer = (archivo: string): unknown => JSON.parse(fs.readFileSync(new URL(`../../data/ejemplo/${archivo}`, import.meta.url), 'utf8'));
const archivo = ArchivoOpiniones.parse(leer('opiniones.json'));
const base = (): TOpinion => structuredClone(archivo.opiniones[0]!);
const errores = (o: unknown) => {
  const r = Opinion.safeParse(o);
  return r.success ? [] : r.error.issues.map((i) => i.message);
};

describe('contrato: opiniones por electorado', () => {
  it('el ejemplo valida', () => {
    expect(errores(base())).toEqual([]);
  });

  it('exige respuestas hacia los dos polos', () => {
    const o = base();
    o.categorias = o.categorias.map((c) => (c.sentido === -1 ? { ...c, sentido: 0 } : c));
    expect(errores(o)).toContain('La pregunta necesita respuestas hacia los dos polos');
    const p = base();
    p.categorias = p.categorias.map((c) => (c.sentido === 1 ? { ...c, sentido: 0 } : c));
    expect(errores(p)).toContain('La pregunta necesita respuestas hacia los dos polos');
  });

  it('exige una proporción por categoría, sin repetir, que sumen 1', () => {
    const falta = base();
    falta.grupos[0]!.proporciones.pop();
    expect(errores(falta).join(' ')).toMatch(/Una proporción por cada categoría/);
    const repetida = base();
    repetida.grupos[0]!.proporciones[1]!.categoria = repetida.grupos[0]!.proporciones[0]!.categoria;
    expect(errores(repetida).join(' ')).toMatch(/Una proporción por cada categoría/);
    const suma = base();
    suma.grupos[0]!.proporciones[0]!.proporcion += 0.1;
    expect(errores(suma).join(' ')).toMatch(/suman 1\.100/);
    const redondeo = base();
    redondeo.grupos[0]!.proporciones[0]!.proporcion += 0.01;
    expect(errores(redondeo)).toEqual([]);
  });

  it('rechaza electorados y categorías repetidos y un tamaño efectivo mayor que la base', () => {
    const e = base();
    e.grupos[1]!.candidaturaId = e.grupos[0]!.candidaturaId;
    expect(errores(e)).toContain('Electorado repetido');
    const c = base();
    c.categorias[1]!.id = c.categorias[0]!.id;
    expect(errores(c)).toContain('Categoría repetida');
    const k = base();
    k.grupos[0]!.baseEfectiva = k.grupos[0]!.baseSinPonderar + 1;
    expect(errores(k)).toContain('El tamaño efectivo no supera la base sin ponderar');
  });

  it('trata igual los dos sentidos: invertir los signos sigue validando', () => {
    const o = base();
    o.categorias = o.categorias.map((c) => ({ ...c, sentido: c.sentido === null ? null : ((-c.sentido || 0) as -1 | 0 | 1) }));
    expect(errores(o)).toEqual([]);
  });
});

describe('integridad: opiniones por electorado', () => {
  const conjunto = () => ({
    ejes: ArchivoEjes.parse(leer('ejes.json')),
    casos: ArchivoCasos.parse(leer('casos.json')),
    candidaturas: ArchivoCandidaturas.parse(leer('candidaturas.json')),
    fuentes: ArchivoFuentes.parse(leer('fuentes.json')),
    opiniones: structuredClone(archivo),
  });

  it('el ejemplo cuadra', () => {
    expect(comprobarIntegridad(conjunto())).toEqual([]);
  });

  it('rechaza casos de otro eje o inexistentes, fuentes que no son estudios, candidaturas desconocidas e ids repetidos', () => {
    const c = conjunto();
    const o = c.opiniones.opiniones[0]!;
    o.casos = ['CA-004', 'CA-999'];
    o.estudio.fuenteId = 'F-0001';
    o.grupos[0]!.candidaturaId = 'OMEGA';
    c.opiniones.opiniones[1]!.id = o.id;
    expect(comprobarIntegridad(c)).toEqual([
      'Opinión repetido: OP-0001',
      'Opinión OP-0001: la fuente F-0001 no es un estudio',
      'Opinión OP-0001: el caso CA-004 es de otro eje',
      'Opinión OP-0001: no existe el caso CA-999',
      'Opinión OP-0001: no existe la candidatura OMEGA',
    ]);
  });
});
