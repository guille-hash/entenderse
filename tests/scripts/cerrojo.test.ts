import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const SCRIPT = fileURLToPath(new URL('../../scripts/cerrojo.mjs', import.meta.url));
let dir: string;

function cerrojo(args: string[], env: Record<string, string> = {}) {
  const r = spawnSync(process.execPath, [SCRIPT, ...args], {
    cwd: dir,
    encoding: 'utf8',
    env: { ...process.env, GIT_CEILING_DIRECTORIES: path.dirname(dir), ...env },
  });
  return { codigo: r.status, salida: `${r.stdout}${r.stderr}`.trim() };
}

beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cerrojo-'));
});

afterEach(() => {
  fs.rmSync(dir, { recursive: true, force: true });
});

describe('cerrojo de sesiones', () => {
  it('empieza libre y «estado» no escribe nada', () => {
    expect(cerrojo(['estado', 'claude']).codigo).toBe(0);
    expect(fs.readdirSync(dir)).toEqual([]);
  });

  it('se toma una vez, bloquea a la segunda sesión y se suelta con su sesión', () => {
    const tomado = cerrojo(['tomar', 'claude', '--tarea', 'C-001']);
    expect(tomado.codigo).toBe(0);
    const sesion = tomado.salida;
    expect(sesion).toMatch(/^claude-\d{12}-[0-9a-f]{6}$/);

    expect(cerrojo(['estado', 'claude']).codigo).toBe(3);
    expect(cerrojo(['tomar', 'claude']).codigo).toBe(3);
    expect(cerrojo(['estado', 'codex']).codigo).toBe(0);

    expect(cerrojo(['renovar', 'claude', 'otra-sesion']).codigo).toBe(4);
    expect(cerrojo(['renovar', 'claude', sesion, '--tarea', 'C-002']).codigo).toBe(0);
    expect(cerrojo(['soltar', 'claude', 'otra-sesion']).codigo).toBe(4);
    expect(cerrojo(['soltar', 'claude', sesion]).codigo).toBe(0);
    expect(cerrojo(['estado', 'claude']).codigo).toBe(0);
  });

  it('un cerrojo caducado se puede tomar', () => {
    expect(cerrojo(['tomar', 'codex']).codigo).toBe(0);
    expect(cerrojo(['tomar', 'codex'], { CERROJO_TTL_MIN: '0' }).codigo).toBe(0);
  });

  it('rechaza agentes desconocidos', () => {
    expect(cerrojo(['tomar', 'otro']).codigo).toBe(2);
  });
});
