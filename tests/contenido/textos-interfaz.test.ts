import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { ArchivoTextos } from '../../data/schemas/contrato.ts';

// Catálogo de los textos de la interfaz (C-208): cada rótulo de la web tiene su texto con tipo.
const RAIZ = fileURLToPath(new URL('../../', import.meta.url));
const leer = (ruta: string): unknown => JSON.parse(fs.readFileSync(path.join(RAIZ, ruta), 'utf8'));
const catalogo = ArchivoTextos.parse(leer('content/textos/interfaz.json'));
const porId = new Map(catalogo.textos.map((t) => [t.id, t]));
const ROTULOS = 'app/src/rotulos.json';
const kebab = (clave: string) => 'interfaz.' + clave.replace(/([A-Z])/g, '-$1').toLowerCase();
const campos = (texto: string) => [...texto.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
// Los plurales se escriben «singular | plural»; las dos claves de la web se funden en la plural.
const PLURALES: Record<string, string> = { respuesta: 'respuestas', duda: 'dudas' };

describe('catálogo de la interfaz', () => {
  it('no repite identificadores', () => {
    expect(porId.size).toBe(catalogo.textos.length);
  });

  it('las formas plurales tienen dos partes con los mismos campos', () => {
    for (const t of catalogo.textos) {
      if (!t.es.includes(' | ')) continue;
      const partes = t.es.split(' | ');
      expect(partes, t.id).toHaveLength(2);
      expect(campos(partes[0]!), t.id).toEqual(campos(partes[1]!));
    }
  });

  it('los campos solo usan letras y van entre llaves cerradas', () => {
    for (const t of catalogo.textos) {
      expect(t.es.replace(/\{\w+\}/g, ''), t.id).not.toMatch(/[{}]/);
    }
  });

  describe.runIf(fs.existsSync(path.join(RAIZ, ROTULOS)))('frente a los rótulos de la web', () => {
    const rotulos = leer(ROTULOS) as Record<string, { es: string }>;

    it('cada rótulo de la web tiene su texto con los mismos campos', () => {
      for (const [clave, { es }] of Object.entries(rotulos)) {
        const id = kebab(PLURALES[clave] ?? clave);
        const texto = porId.get(id);
        expect(texto, `${clave} → ${id}`).toBeDefined();
        const forma = PLURALES[clave] ? texto!.es.split(' | ')[0]! : texto!.es.split(' | ').at(-1)!;
        expect(campos(forma), clave).toEqual(campos(es));
      }
    });

    it('el catálogo no tiene textos de la web que no existan', () => {
      const ids = new Set(Object.keys(rotulos).map((c) => kebab(PLURALES[c] ?? c)));
      for (const t of catalogo.textos) expect(ids.has(t.id), t.id).toBe(true);
    });
  });
});
