import { execFileSync, spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

// Cada prueba copia el script a un repo temporal: nunca toca el cerrojo real.
const ORIGEN = fileURLToPath(new URL('../../scripts/cerrojo.mjs', import.meta.url));
let base: string;
let repo: string;

function git(cwd: string, args: string[]) {
  execFileSync('git', ['-c', 'user.name=prueba', '-c', 'user.email=prueba@ejemplo.invalid', '-c', 'commit.gpgsign=false', ...args], {
    cwd,
    stdio: 'ignore',
  });
}

function cerrojo(raiz: string, args: string[], opciones: { env?: Record<string, string>; entrada?: string } = {}) {
  const r = spawnSync(process.execPath, [path.join(raiz, 'scripts', 'cerrojo.mjs'), ...args], {
    cwd: base,
    encoding: 'utf8',
    input: opciones.entrada ?? '',
    env: { ...process.env, ...opciones.env },
  });
  return { codigo: r.status, salida: `${r.stdout}${r.stderr}`.trim() };
}

const leerCerrojo = (raiz: string) => JSON.parse(fs.readFileSync(path.join(raiz, '.cerrojos', 'claude.json'), 'utf8'));

beforeEach(() => {
  base = fs.mkdtempSync(path.join(os.tmpdir(), 'cerrojo-'));
  repo = path.join(base, 'repo');
  fs.mkdirSync(path.join(repo, 'scripts'), { recursive: true });
  fs.copyFileSync(ORIGEN, path.join(repo, 'scripts', 'cerrojo.mjs'));
  fs.writeFileSync(path.join(repo, '.gitignore'), '.cerrojos/\n');
  git(repo, ['init', '-q']);
  git(repo, ['add', '-A']);
  git(repo, ['commit', '-qm', 'inicio']);
});

afterEach(() => {
  fs.rmSync(base, { recursive: true, force: true });
});

describe('cerrojo de sesiones', () => {
  it('empieza libre y «estado» no escribe nada', () => {
    expect(cerrojo(repo, ['estado', 'claude']).codigo).toBe(0);
    expect(fs.existsSync(path.join(repo, '.cerrojos'))).toBe(false);
  });

  it('se toma una vez, bloquea a la segunda sesión y se suelta con su sesión', () => {
    const tomado = cerrojo(repo, ['tomar', 'claude', '--tarea', 'inicio']);
    expect(tomado.codigo).toBe(0);
    const sesion = tomado.salida;
    expect(sesion).toMatch(/^claude-\d{12}-[0-9a-f]{6}$/);

    expect(cerrojo(repo, ['estado', 'claude']).codigo).toBe(3);
    expect(cerrojo(repo, ['tomar', 'claude']).codigo).toBe(3);
    expect(cerrojo(repo, ['estado', 'codex']).codigo).toBe(0);

    expect(cerrojo(repo, ['renovar', 'claude', 'otra-sesion']).codigo).toBe(4);
    expect(cerrojo(repo, ['renovar', 'claude', sesion, '--tarea', 'C-101']).codigo).toBe(0);
    expect(cerrojo(repo, ['soltar', 'claude', 'otra-sesion']).codigo).toBe(4);
    expect(cerrojo(repo, ['soltar', 'claude', sesion]).codigo).toBe(0);
    expect(cerrojo(repo, ['estado', 'claude']).codigo).toBe(0);
  });

  it('un cerrojo caducado se puede tomar y queda archivado', () => {
    expect(cerrojo(repo, ['tomar', 'codex']).codigo).toBe(0);
    expect(cerrojo(repo, ['tomar', 'codex'], { env: { CERROJO_TTL_MIN: '0' } }).codigo).toBe(0);
    expect(fs.readdirSync(path.join(repo, '.cerrojos')).some((n) => n.startsWith('codex.caducado-'))).toBe(true);
  });

  it('hay un solo cerrojo por agente aunque haya varios worktrees', () => {
    const otro = path.join(base, 'otro');
    git(repo, ['worktree', 'add', '-q', otro, '-b', 'otra-rama']);
    expect(cerrojo(repo, ['tomar', 'claude']).codigo).toBe(0);
    expect(cerrojo(otro, ['estado', 'claude']).codigo).toBe(3);
    expect(cerrojo(otro, ['tomar', 'claude']).codigo).toBe(3);
  });

  it('un cerrojo a medio escribir cuenta como ocupado hasta que caduca', () => {
    fs.mkdirSync(path.join(repo, '.cerrojos'));
    fs.writeFileSync(path.join(repo, '.cerrojos', 'claude.json'), '{"agente": "cla');
    expect(cerrojo(repo, ['estado', 'claude']).codigo).toBe(3);
    expect(cerrojo(repo, ['estado', 'claude'], { env: { CERROJO_TTL_MIN: '0' } }).codigo).toBe(0);
  });

  it('con varias sesiones a la vez, solo una toma un cerrojo caducado', async () => {
    fs.mkdirSync(path.join(repo, '.cerrojos'));
    for (let ronda = 0; ronda < 3; ronda++) {
      const viejo = new Date(Date.now() - 3 * 3600_000).toISOString();
      fs.writeFileSync(
        path.join(repo, '.cerrojos', 'claude.json'),
        JSON.stringify({ agente: 'claude', sesion: `vieja-${ronda}`, inicio: viejo, latido: viejo }),
      );
      // Cada hijo devuelve su código y su salida: si falta un participante, el fallo dice qué imprimió cada uno.
      const hijos = await Promise.all(
        Array.from(
          { length: 6 },
          () =>
            new Promise<{ codigo: number | null; salida: string }>((listo) => {
              const p = spawn(process.execPath, [path.join(repo, 'scripts', 'cerrojo.mjs'), 'tomar', 'claude'], {
                cwd: base,
                stdio: ['ignore', 'pipe', 'pipe'],
              });
              let salida = '';
              p.stdout.on('data', (d) => (salida += d));
              p.stderr.on('data', (d) => (salida += d));
              p.on('close', (codigo) => listo({ codigo, salida: salida.trim() }));
            }),
        ),
      );
      const codigos = hijos.map((h) => h.codigo);
      const detalle = `ronda ${ronda}: ${JSON.stringify(hijos)}`;
      expect(codigos.filter((c) => c === 0), detalle).toHaveLength(1);
      expect(codigos.filter((c) => c === 3), detalle).toHaveLength(5);
    }
  });

  it('no toma un cerrojo libre o caducado si la copia tiene cambios recientes', () => {
    fs.writeFileSync(path.join(repo, 'a-medias.txt'), 'trabajo de una sesión viva');
    expect(cerrojo(repo, ['tomar', 'claude']).codigo).toBe(3);
    expect(cerrojo(repo, ['tomar', 'claude'], { env: { CERROJO_CAMBIOS_MIN: '0', CERROJO_CADUCADO_H: '0' } }).codigo).toBe(0);
  });

  it('ve también un archivo modificado sin preparar', () => {
    fs.appendFileSync(path.join(repo, '.gitignore'), '# cambio sin preparar\n');
    expect(cerrojo(repo, ['tomar', 'claude']).codigo).toBe(3);
  });

  it('ve un archivo editado dentro de una carpeta nueva', () => {
    const carpeta = path.join(repo, 'nueva');
    fs.mkdirSync(carpeta);
    fs.writeFileSync(path.join(carpeta, 'archivo.txt'), 'reciente');
    const antiguo = new Date(Date.now() - 5 * 3600_000);
    fs.utimesSync(carpeta, antiguo, antiguo);
    expect(cerrojo(repo, ['tomar', 'claude']).codigo).toBe(3);
  });

  it('ve un borrado reciente aunque un archivo borrado no tenga fecha (C-115)', () => {
    const carpeta = path.join(repo, 'docs');
    fs.mkdirSync(carpeta);
    fs.writeFileSync(path.join(carpeta, 'viejo.txt'), 'versionado');
    git(repo, ['add', '-A']);
    git(repo, ['commit', '-qm', 'docs']);
    const antiguo = new Date(Date.now() - 5 * 3600_000);
    fs.utimesSync(carpeta, antiguo, antiguo);
    expect(cerrojo(repo, ['tomar', 'claude']).codigo).toBe(0);
    expect(cerrojo(repo, ['soltar', 'claude', '--forzar']).codigo).toBe(0);
    fs.rmSync(path.join(carpeta, 'viejo.txt'));
    expect(cerrojo(repo, ['tomar', 'claude']).codigo).toBe(3);
  });

  it('el hook vincula el cerrojo a la sesión de Claude Code que lo toma, lo renueva y lo suelta al cerrar', () => {
    const tomado = cerrojo(repo, ['tomar', 'claude', '--tarea', 'inicio']);
    expect(tomado.codigo).toBe(0);
    const evento = (id: string, salida: string) =>
      JSON.stringify({
        session_id: id,
        hook_event_name: 'PostToolUse',
        tool_name: 'Bash',
        tool_input: { command: 'node scripts/cerrojo.mjs tomar claude --tarea inicio' },
        tool_response: { stdout: salida, stderr: '' },
      });
    // Otra sesión cuyo «tomar» falló no se vincula, aunque su salida real cite la sesión ganadora.
    const fallido = cerrojo(repo, ['tomar', 'claude', '--tarea', 'inicio']);
    expect(fallido.codigo).toBe(3);
    expect(fallido.salida).toContain(tomado.salida);
    expect(cerrojo(repo, ['hook', 'claude'], { entrada: evento('S0', fallido.salida) }).codigo).toBe(0);
    expect(leerCerrojo(repo).sesion_claude).toBeNull();
    expect(cerrojo(repo, ['hook', 'claude'], { entrada: evento('S1', tomado.salida) }).codigo).toBe(0);
    expect(leerCerrojo(repo).sesion_claude).toBe('S1');

    const fin = (id: string) => JSON.stringify({ session_id: id, hook_event_name: 'SessionEnd' });
    expect(cerrojo(repo, ['hook', 'claude'], { entrada: fin('S2') }).codigo).toBe(0);
    expect(leerCerrojo(repo).sesion_claude).toBe('S1');
    expect(cerrojo(repo, ['hook', 'claude'], { entrada: fin('S1') }).codigo).toBe(0);
    expect(cerrojo(repo, ['estado', 'claude']).codigo).toBe(0);
  });

  it('el hook nunca falla, aunque la entrada no sea JSON', () => {
    expect(cerrojo(repo, ['hook', 'claude'], { entrada: 'no es json' }).codigo).toBe(0);
  });

  it('rechaza agentes desconocidos y avisa si no está en un repo', () => {
    expect(cerrojo(repo, ['tomar', 'otro']).codigo).toBe(2);
    const suelto = path.join(base, 'suelto');
    fs.mkdirSync(path.join(suelto, 'scripts'), { recursive: true });
    fs.copyFileSync(ORIGEN, path.join(suelto, 'scripts', 'cerrojo.mjs'));
    expect(cerrojo(suelto, ['estado', 'claude']).codigo).toBe(2);
  });
});
