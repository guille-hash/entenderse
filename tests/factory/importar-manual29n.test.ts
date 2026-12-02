import { execFileSync, spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

// El paquete del manual solo puede ir al repo privado de fuentes (D-025). Cada
// prueba usa repos temporales y datos inventados: nunca toca las fuentes reales
// ni la red (los remotos se declaran, pero no se contactan).
const IMPORTADOR = fileURLToPath(new URL('../../factory/importar-manual29n.mjs', import.meta.url));
const RAIZ = fileURLToPath(new URL('../../', import.meta.url));
const PRIVADO = 'https://github.com/guille-hash/entenderse-fuentes.git';
const PUBLICO = 'https://github.com/guille-hash/entenderse.git';
let base: string;
let origen: string;

function git(cwd: string, args: string[]) {
  execFileSync('git', ['-c', 'user.name=prueba', '-c', 'user.email=prueba@ejemplo.invalid', '-c', 'commit.gpgsign=false', ...args], {
    cwd,
    stdio: 'ignore',
  });
}

function repo(nombre: string, remoto?: string) {
  const dir = path.join(base, nombre);
  fs.mkdirSync(dir, { recursive: true });
  git(dir, ['init', '-q']);
  if (remoto) git(dir, ['remote', 'add', 'origin', remoto]);
  fs.writeFileSync(path.join(dir, 'LEEME.md'), 'prueba\n');
  git(dir, ['add', '-A']);
  git(dir, ['commit', '-qm', 'inicio']);
  return dir;
}

function publicoConWorktree() {
  const publico = repo('entenderse', PUBLICO);
  const worktree = path.join(base, 'entenderse-codex');
  git(publico, ['worktree', 'add', '-q', '-b', 'codex', worktree]);
  return { publico, worktree };
}

function importar(destino: string, ...extra: string[]) {
  const r = spawnSync(process.execPath, [IMPORTADOR, '--origen', origen, '--destino', destino, ...extra], {
    cwd: base,
    encoding: 'utf8',
  });
  return { codigo: r.status, salida: `${r.stdout}${r.stderr}` };
}

const recibio = (dir: string) => fs.existsSync(path.join(dir, 'manual29n')) || fs.existsSync(path.join(dir, 'sintesis'));

beforeEach(() => {
  base = fs.mkdtempSync(path.join(os.tmpdir(), 'importar-'));
  // Origen inventado con la forma del paquete: un CSV y la suma que lo avala.
  origen = path.join(base, 'origen');
  const csv = 'id,texto\n1,dato inventado\n';
  fs.mkdirSync(path.join(origen, 'sintesis', 'paquete_datos'), { recursive: true });
  fs.writeFileSync(path.join(origen, 'sintesis', 'paquete_datos', 'inventado.csv'), csv);
  const suma = crypto.createHash('sha256').update(csv).digest('hex');
  fs.writeFileSync(path.join(origen, 'sintesis', 'SHA256SUMS.txt'), `${suma}  paquete_datos/inventado.csv\n`);
});

afterEach(() => {
  fs.rmSync(base, { recursive: true, force: true });
});

describe('importador del manual: solo escribe en el repo privado de fuentes', () => {
  it('copia a la raíz de un clon del repo privado y deja el manifiesto', () => {
    const privado = repo('entenderse-fuentes', PRIVADO);
    const r = importar(privado);
    expect(r.codigo, r.salida).toBe(0);
    const copia = path.join(privado, 'manual29n', 'sintesis', 'paquete_datos', 'inventado.csv');
    expect(fs.readFileSync(copia, 'utf8')).toContain('dato inventado');
    expect(fs.readFileSync(path.join(privado, 'manual29n', 'MANIFIESTO.csv'), 'utf8')).toMatch(/inventado\.csv",\d+,[0-9a-f]{64},sí/);
  });

  it('acepta el remoto privado por SSH', () => {
    const privado = repo('entenderse-fuentes', 'git@github.com:guille-hash/entenderse-fuentes.git');
    expect(importar(privado).codigo).toBe(0);
  });

  it('se niega con el repo público y con otro worktree suyo, también al simular', () => {
    const { publico, worktree } = publicoConWorktree();
    for (const destino of [publico, worktree]) {
      for (const extra of [[], ['--simular']]) {
        const r = importar(destino, ...extra);
        expect(r.codigo, r.salida).toBe(1);
        expect(r.salida).toMatch(/Me niego/);
      }
      expect(recibio(destino)).toBe(false);
    }
  });

  it('se niega con el propio repo de este proyecto', () => {
    const r = importar(RAIZ, '--simular');
    expect(r.codigo, r.salida).toBe(1);
    expect(r.salida).toMatch(/dentro del repo público/);
  });

  it('se niega sin repo, con una subcarpeta del repo privado o si no existe', () => {
    const privado = repo('entenderse-fuentes', PRIVADO);
    const subcarpeta = path.join(privado, 'sub');
    const suelta = path.join(base, 'suelta');
    fs.mkdirSync(subcarpeta);
    fs.mkdirSync(suelta);
    for (const destino of [subcarpeta, suelta, path.join(base, 'no-existe')]) {
      const r = importar(destino);
      expect(r.codigo, r.salida).toBe(1);
      expect(recibio(destino)).toBe(false);
    }
  });

  it('se niega si el remoto no es el repo privado o si además hay uno del público', () => {
    const sinRemoto = repo('sin-remoto');
    const ajeno = repo('ajeno', 'https://github.com/otra-cuenta/entenderse-fuentes.git');
    const mixto = repo('entenderse-fuentes', PRIVADO);
    git(mixto, ['remote', 'add', 'publico', PUBLICO]);
    for (const destino of [sinRemoto, ajeno, mixto]) {
      const r = importar(destino);
      expect(r.codigo, r.salida).toBe(1);
      expect(recibio(destino)).toBe(false);
    }
  });

  it('se niega si manual29n es una unión que lleva a un worktree público', () => {
    const { worktree } = publicoConWorktree();
    const privado = repo('entenderse-fuentes', PRIVADO);
    fs.symlinkSync(worktree, path.join(privado, 'manual29n'), 'junction');
    const r = importar(privado);
    expect(r.codigo, r.salida).toBe(1);
    expect(recibio(worktree)).toBe(false);
  });

  it('se niega a escribir en un archivo con otros nombres (enlace duro hacia fuera)', () => {
    const privado = repo('entenderse-fuentes', PRIVADO);
    const fuera = path.join(base, 'fuera.csv');
    fs.writeFileSync(fuera, 'original de fuera\n');
    fs.mkdirSync(path.join(privado, 'manual29n', 'sintesis', 'paquete_datos'), { recursive: true });
    fs.linkSync(fuera, path.join(privado, 'manual29n', 'sintesis', 'paquete_datos', 'inventado.csv'));
    const r = importar(privado);
    expect(r.codigo, r.salida).toBe(1);
    expect(r.salida).toMatch(/otros nombres/);
    expect(fs.readFileSync(fuera, 'utf8')).toBe('original de fuera\n');
  });

  it('el aviso de un remoto equivocado no repite la URL (podría llevar credenciales)', () => {
    const ajeno = repo('ajeno', 'https://usuario:secreto123@github.com/otra-cuenta/otro.git');
    const r = importar(ajeno);
    expect(r.codigo).toBe(1);
    expect(r.salida).not.toMatch(/secreto123/);
  });

  it('se niega si una carpeta dentro de manual29n sale del repo privado', () => {
    const privado = repo('entenderse-fuentes', PRIVADO);
    const fuera = path.join(base, 'fuera');
    fs.mkdirSync(fuera);
    fs.mkdirSync(path.join(privado, 'manual29n'));
    fs.symlinkSync(fuera, path.join(privado, 'manual29n', 'sintesis'), 'junction');
    const r = importar(privado);
    expect(r.codigo, r.salida).toBe(1);
    expect(fs.readdirSync(fuera)).toEqual([]);
    expect(fs.existsSync(path.join(privado, 'manual29n', 'MANIFIESTO.csv'))).toBe(false);
  });
});
