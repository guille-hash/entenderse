import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

// El comprobador se copia a una carpeta temporal con un core/ de prueba.
const ORIGEN = fileURLToPath(new URL('../../scripts/comprobar-limites.mjs', import.meta.url));
let raiz: string;

function comprobar(codigo: string) {
  fs.mkdirSync(path.join(raiz, 'core', 'src'), { recursive: true });
  fs.writeFileSync(path.join(raiz, 'core', 'src', 'prueba.ts'), codigo);
  const r = spawnSync(process.execPath, [path.join(raiz, 'scripts', 'comprobar-limites.mjs')], { encoding: 'utf8' });
  return { codigo: r.status, salida: `${r.stdout}${r.stderr}` };
}

beforeEach(() => {
  raiz = fs.mkdtempSync(path.join(os.tmpdir(), 'limites-'));
  fs.mkdirSync(path.join(raiz, 'scripts'));
  fs.copyFileSync(ORIGEN, path.join(raiz, 'scripts', 'comprobar-limites.mjs'));
});

afterEach(() => {
  fs.rmSync(raiz, { recursive: true, force: true });
});

describe('límites del motor', () => {
  it('acepta código puro, importaciones relativas y de solo tipos', () => {
    const r = comprobar(
      [
        "import type { Esquema } from 'zod';",
        "import { media } from './media';",
        "export type { Tipo } from 'otro';",
        "const url = 'https://ejemplo.invalid/a'; // un comentario con fetch(x)",
        '/* Math.random() en un comentario */',
        'export const doble = (x: number) => media([x, x]) * 2;',
      ].join('\n'),
    );
    expect(r.codigo, r.salida).toBe(0);
  });

  it('acepta tipos de fuera de core/, pero no valores (arrastrarían Zod al motor)', () => {
    expect(comprobar("import type { Caso } from '../../data/schemas/contrato.ts';\nexport type { Eje } from '../../data/schemas/contrato.ts';").codigo).toBe(0);
    const r = comprobar("import { Caso } from '../../data/schemas/contrato.ts';");
    expect(r.codigo).toBe(1);
    expect(r.salida).toMatch(/solo importa tipos de fuera de core/);
  });

  it.each([
    ['importación de varias líneas de un paquete', "import {\n  z,\n} from 'zod';"],
    ['reexportación de un paquete', "export { z } from 'zod';"],
    ['importación por efectos', "import 'zod';"],
    ['importación dinámica', "const m = await import('zod');"],
    ['módulo de Node', "import fs from 'node:fs';"],
    ['dependencia de ia/', "import { x } from '../../ia/prompts/x';"],
    ['red', 'fetch(url);'],
    ['navegador', 'window.alert(1);'],
    ['azar sin semilla', 'const r = Math.random();'],
    ['hora del sistema con Date()', 'const hoy = Date();'],
    ['hora del sistema con new Date()', 'const hoy = new Date();'],
    ['regla oculta tras una URL', "const u = 'http://x'; const r = Math.random();"],
  ])('rechaza %s', (_nombre, codigo) => {
    expect(comprobar(codigo).codigo).toBe(1);
  });
});
