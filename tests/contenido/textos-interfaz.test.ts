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
const hayRotulos = fs.existsSync(path.join(RAIZ, ROTULOS));
const kebab = (clave: string) => 'interfaz.' + clave.replace(/([A-Z])/g, '-$1').toLowerCase();
// Conjunto de nombres: una traducción puede repetir un campo que ya existe.
const campos = (texto: string) => [...new Set([...texto.matchAll(/\{(\w+)\}/g)].map((m) => m[1]))].sort();
const TRADUCCIONES = ['ca', 'eu', 'gl'] as const;
// Los plurales se escriben «singular | plural»; las dos claves de la web se funden en la plural.
const PLURALES: Record<string, string> = { respuesta: 'respuestas', duda: 'dudas' };
const IDS_PLURALES = new Set(Object.values(PLURALES).map(kebab));

function erroresDelCatalogo(textos: ArchivoTextos['textos']): string[] {
  const errores: string[] = [];
  for (const t of textos) {
    const plural = IDS_PLURALES.has(t.id);
    const formas = (cadena: string) => cadena.split(' | ');
    for (const lengua of ['es', ...TRADUCCIONES] as const) {
      const cadena = t[lengua];
      if (cadena === undefined) continue;
      if (cadena.replace(/\{\w+\}/g, '').match(/[{}]/)) errores.push(`${t.id} (${lengua}): llave suelta`);
      const partes = formas(cadena);
      if (plural || partes.length > 1) {
        if (!plural) errores.push(`${t.id} (${lengua}): separador de plural en un texto que no es plural`);
        if (partes.length !== 2 || partes.some((p) => p.trim() === '')) errores.push(`${t.id} (${lengua}): el plural necesita «singular | plural»`);
        else if (campos(partes[0]!).join() !== campos(partes[1]!).join()) errores.push(`${t.id} (${lengua}): campos distintos en singular y plural`);
      }
      if (lengua === 'es') continue;
      // Cada traducción conserva, forma a forma, los campos del castellano.
      const original = formas(t.es);
      partes.forEach((parte, i) => {
        if (original[i] !== undefined && campos(parte).join() !== campos(original[i]!).join()) errores.push(`${t.id} (${lengua}): campos distintos del castellano`);
      });
    }
  }
  return errores;
}

describe('catálogo de la interfaz', () => {
  it('no repite identificadores', () => {
    expect(porId.size).toBe(catalogo.textos.length);
  });

  it('los plurales, las llaves y los campos de cada lengua son correctos', () => {
    expect(erroresDelCatalogo(catalogo.textos)).toEqual([]);
  });

  it('detecta un plural sin singular, un separador fuera de un plural y un campo cambiado al traducir', () => {
    const roto = catalogo.textos.map((t) => {
      if (t.id === 'interfaz.respuestas') return { ...t, es: '{n} respuestas' };
      if (t.id === 'interfaz.fecha-consulta') return { ...t, gl: 'Consulta do {dia}' };
      if (t.id === 'interfaz.marca') return { ...t, es: 'Entenderse | Entenderse' };
      return t;
    });
    const errores = erroresDelCatalogo(roto);
    expect(errores).toContain('interfaz.respuestas (es): el plural necesita «singular | plural»');
    expect(errores).toContain('interfaz.fecha-consulta (gl): campos distintos del castellano');
    expect(errores).toContain('interfaz.marca (es): separador de plural en un texto que no es plural');
  });

  // El archivo de la web se lee dentro de cada prueba: al retirarlo, el resto del catálogo se sigue comprobando.
  describe.runIf(hayRotulos)('frente a los rótulos de la web', () => {
    const rotulos = () => leer(ROTULOS) as Record<string, { es: string }>;

    it('cada rótulo de la web tiene su texto con los mismos campos', () => {
      for (const [clave, { es }] of Object.entries(rotulos())) {
        const id = kebab(PLURALES[clave] ?? clave);
        const texto = porId.get(id);
        expect(texto, `${clave} → ${id}`).toBeDefined();
        const forma = PLURALES[clave] ? texto!.es.split(' | ')[0]! : texto!.es.split(' | ').at(-1)!;
        expect(campos(forma), clave).toEqual(campos(es));
      }
    });

    it('el catálogo no tiene textos de la web que no existan', () => {
      const ids = new Set(Object.keys(rotulos()).map((c) => kebab(PLURALES[c] ?? c)));
      for (const t of catalogo.textos) expect(ids.has(t.id), t.id).toBe(true);
    });
  });
});
