import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { ArchivoTextos } from '../../data/schemas/contrato.ts';
import { prepararRotulos } from '../../app/rotulos.ts';

// Catálogo de los textos de la interfaz (C-208): cada rótulo de la web tiene su texto con tipo.
const RAIZ = fileURLToPath(new URL('../../', import.meta.url));
const leer = (ruta: string): unknown => JSON.parse(fs.readFileSync(path.join(RAIZ, ruta), 'utf8'));
const catalogo = ArchivoTextos.parse(leer('content/textos/interfaz.json'));
const porId = new Map(catalogo.textos.map((t) => [t.id, t]));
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

  // Desde X-224 (#59) la web compila con este catálogo: cada entrada tiene que llegar a la web (menor de la revisión del #59).
  it('cada texto del catálogo lo usa la web', () => {
    const usados = new Set(Object.keys(prepararRotulos(catalogo.textos)).map((c) => kebab(PLURALES[c] ?? c)));
    for (const t of catalogo.textos) expect(usados.has(t.id), t.id).toBe(true);
  });
});

// Revisión de Codex del #61 (menor): el recorrido también lleva campos que no pueden perderse al traducir,
// como el {contacto} para salir de la beta.
// Los catálogos que la web aún no compila (C-208 partes 3 y 4): mismas comprobaciones de llaves y campos.
describe.each(['recorrido', 'informe'])('catálogo %s', (nombre) => {
  const textos = ArchivoTextos.parse(leer(`content/textos/${nombre}.json`)).textos;

  it('no repite identificadores', () => {
    expect(new Set(textos.map((t) => t.id)).size).toBe(textos.length);
  });

  it('las llaves y los campos de cada lengua son correctos', () => {
    expect(erroresDelCatalogo(textos)).toEqual([]);
  });
});

describe('catálogo del recorrido', () => {
  const recorrido = ArchivoTextos.parse(leer('content/textos/recorrido.json'));

  it('detecta un campo cambiado al traducir y una llave suelta', () => {
    const roto = recorrido.textos.map((t) => {
      if (t.id === 'testers.salir') return { ...t, gl: 'Escribe a {correo}.' };
      if (t.id === 'importancia.valor') return { ...t, es: t.es + ' {' };
      return t;
    });
    const errores = erroresDelCatalogo(roto);
    expect(errores).toContain('testers.salir (gl): campos distintos del castellano');
    expect(errores).toContain('importancia.valor (es): llave suelta');
  });
});
