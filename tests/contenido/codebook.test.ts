import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { ArchivoEjes, ArchivoTerminosVetados } from '../../data/schemas/contrato.ts';
import { buscar } from '../../factory/vetados.ts';

// Codebook v2 (C-201): los dos polos de cada eje con el mismo molde y sin términos vetados.
const RAIZ = fileURLToPath(new URL('../../', import.meta.url));
const leer = (ruta: string): unknown => JSON.parse(fs.readFileSync(path.join(RAIZ, ruta), 'utf8'));
const codebook = leer('content/codebook/polos-v2.json') as { ejes: Record<string, { menos2: string; mas2: string }> };
const ejes = ArchivoEjes.parse(leer('data/ejes.json'));
const vetados = ArchivoTerminosVetados.parse(leer('content/terminos-vetados.json')).terminos;
const palabras = (t: string) => t.split(/\s+/);

describe('polos del codebook v2', () => {
  it('cubre todos los ejes de los datos y la fábrica los aplica', () => {
    for (const eje of ejes.ejes) {
      const polos = codebook.ejes[eje.id];
      expect(polos, eje.id).toBeDefined();
      expect(eje.polos.menos2.etiqueta).toBe(polos!.menos2);
      expect(eje.polos.mas2.etiqueta).toBe(polos!.mas2);
    }
  });

  it('mismo molde: palabras compartidas, extensión parecida y sin etiquetas de bloque', () => {
    for (const [id, { menos2, mas2 }] of Object.entries(codebook.ejes)) {
      const [corto, largo] = [menos2.length, mas2.length].sort((a, b) => a - b) as [number, number];
      expect(largo / corto, id).toBeLessThanOrEqual(1.5);
      expect(Math.abs(palabras(menos2).length - palabras(mas2).length), id).toBeLessThanOrEqual(2);
      // Misma estructura: al menos el 40 % de las palabras de la etiqueta corta, y nunca menos de dos, están en la otra, contando
      // «Menos» como «Más» (el molde «Más X» frente a «Más Y» o «Menos X»).
      const norm = (t: string) => palabras(t.toLowerCase()).map((p) => (p === 'menos' ? 'más' : p));
      const [a, b] = [norm(menos2), norm(mas2)].sort((x, y) => x.length - y.length) as [string[], string[]];
      expect(a.filter((p) => b.includes(p)).length / a.length, id).toBeGreaterThanOrEqual(0.4);
      expect(a.filter((p) => b.includes(p)).length, id).toBeGreaterThanOrEqual(2);
      for (const t of [menos2, mas2]) expect(t, id).not.toMatch(/[:()]/);
    }
  });

  it('ningún polo usa un término vetado, ni como título', () => {
    for (const [id, polos] of Object.entries(codebook.ejes)) {
      for (const t of [polos.menos2, polos.mas2]) expect(buscar(t, 'titulo', id, vetados)).toEqual([]);
    }
  });

  it('ninguna definición ni ancla usa un término vetado ni cita un título entre comillas (posible lema)', () => {
    for (const e of ejes.ejes) {
      const textos = [e.nombre, e.definicion, e.ancla0, e.polos.menos2.ancla, e.polos.mas2.ancla];
      for (const t of textos) expect(buscar(t, 'texto', e.id, vetados), e.id).toEqual([]);
      for (const t of [e.ancla0, e.polos.menos2.ancla, e.polos.mas2.ancla]) expect(t, e.id).not.toMatch(/[«»"]/);
    }
  });
});
