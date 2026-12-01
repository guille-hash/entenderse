#!/usr/bin/env node
/**
 * Cerrojo de sesiones de Entenderse.
 *
 * Evita que dos sesiones del mismo agente (por ejemplo, la tarea programada de
 * cada hora y una sesión interactiva) trabajen a la vez. Cada agente guarda su
 * cerrojo en la carpeta .cerrojos/ de su propio checkout (ignorada por git), y
 * «estado» lee los de todos los worktrees del repo, así que cada agente ve
 * también el del otro.
 *
 * Uso (desde cualquier carpeta del repo o de un worktree):
 *   node scripts/cerrojo.mjs estado [agente]                    0 = libre o caducado, 3 = ocupado
 *   node scripts/cerrojo.mjs tomar <agente> [--tarea "texto"]   imprime la sesión; 3 = ocupado
 *   node scripts/cerrojo.mjs renovar <agente> <sesión> [--tarea "texto"]
 *   node scripts/cerrojo.mjs soltar <agente> <sesión>
 *   node scripts/cerrojo.mjs soltar <agente> --forzar           solo para uso manual de Guille
 *
 * Un cerrojo caduca si su último latido tiene más de CERROJO_TTL_MIN minutos
 * (90 por defecto). «estado» no escribe nada.
 */
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const AGENTES = ['claude', 'codex'];
const TTL_MIN = Number(process.env.CERROJO_TTL_MIN ?? 90);
const SALIDA = { ok: 0, uso: 2, ocupado: 3, ajeno: 4 };

function git(args) {
  try {
    return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return null;
  }
}

/** Carpeta de cerrojos del checkout actual (la raíz del worktree o, fuera de git, la carpeta actual). */
function directorio({ crear }) {
  const dir = path.join(path.resolve(git(['rev-parse', '--show-toplevel']) ?? '.'), '.cerrojos');
  if (crear) fs.mkdirSync(dir, { recursive: true });
  return dir;
}

/** Carpetas de cerrojos de todos los worktrees del repo, empezando por la propia. */
function directoriosDeTodos() {
  const dirs = [directorio({ crear: false })];
  const lista = git(['worktree', 'list', '--porcelain']) ?? '';
  for (const linea of lista.split(/\r?\n/)) {
    if (linea.startsWith('worktree ')) {
      const dir = path.join(path.resolve(linea.slice('worktree '.length)), '.cerrojos');
      if (!dirs.includes(dir)) dirs.push(dir);
    }
  }
  return dirs;
}

/** El cerrojo más reciente de un agente en cualquier worktree. */
function leerDeTodos(agente) {
  let mejor = null;
  for (const dir of directoriosDeTodos()) {
    const c = fs.existsSync(dir) ? leer(rutaDe(dir, agente)) : null;
    if (c && (!mejor || Date.parse(c.latido) > Date.parse(mejor.latido))) mejor = c;
  }
  return mejor;
}

const rutaDe = (dir, agente) => path.join(dir, `${agente}.json`);

function leer(ruta) {
  let texto;
  try {
    texto = fs.readFileSync(ruta, 'utf8');
  } catch (e) {
    if (e.code === 'ENOENT') return null;
    throw e;
  }
  try {
    return JSON.parse(texto);
  } catch {
    // Escritura a medias: se trata como vigente hasta que caduque por fecha.
    return { corrupto: true, latido: new Date(fs.statSync(ruta).mtimeMs).toISOString() };
  }
}

const minutosDesde = (iso) => (Date.now() - Date.parse(iso)) / 60000;

function vigente(c) {
  return c != null && Number.isFinite(Date.parse(c.latido)) && minutosDesde(c.latido) < TTL_MIN;
}

function describir(agente, c) {
  if (!c) return `${agente}: libre`;
  const hace = Math.max(0, Math.round(minutosDesde(c.latido)));
  if (!vigente(c)) return `${agente}: caducado (último latido hace ${hace} min; se puede tomar)`;
  return (
    `${agente}: OCUPADO por la sesión ${c.sesion ?? '?'}` +
    (c.inicio ? ` desde ${c.inicio}` : '') +
    `, último latido hace ${hace} min` +
    (c.tarea ? `, tarea: ${c.tarea}` : '') +
    (c.equipo ? `, equipo: ${c.equipo}` : '')
  );
}

function opcion(args, nombre) {
  const i = args.indexOf(nombre);
  return i === -1 ? undefined : args[i + 1];
}

function escribirAtomico(ruta, datos) {
  const tmp = `${ruta}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(datos, null, 2) + '\n');
  fs.renameSync(tmp, ruta);
}

function exigirAgente(a) {
  if (!AGENTES.includes(a)) {
    console.error(`Agente desconocido: ${a ?? '(ninguno)'}. Usa ${AGENTES.join(' o ')}.`);
    process.exit(SALIDA.uso);
  }
  return a;
}

const [orden, ...resto] = process.argv.slice(2);

switch (orden) {
  case 'estado': {
    const pedido = resto[0] ? exigirAgente(resto[0]) : null;
    let ocupado = false;
    for (const a of pedido ? [pedido] : AGENTES) {
      const c = leerDeTodos(a);
      console.log(describir(a, c));
      if (pedido && vigente(c)) ocupado = true;
    }
    process.exit(ocupado ? SALIDA.ocupado : SALIDA.ok);
    break;
  }
  case 'tomar': {
    const agente = exigirAgente(resto[0]);
    const dir = directorio({ crear: true });
    const ruta = rutaDe(dir, agente);
    const actual = leer(ruta);
    if (vigente(actual)) {
      console.log(describir(agente, actual));
      process.exit(SALIDA.ocupado);
    }
    if (actual) {
      try {
        fs.renameSync(ruta, path.join(dir, `${agente}.caducado-${Date.now()}.json`));
      } catch (e) {
        if (e.code !== 'ENOENT') throw e;
      }
    }
    const ahora = new Date().toISOString();
    const sesion = `${agente}-${ahora.slice(0, 16).replace(/[-:T]/g, '')}-${randomBytes(3).toString('hex')}`;
    const datos = {
      agente,
      sesion,
      inicio: ahora,
      latido: ahora,
      tarea: opcion(resto, '--tarea') ?? null,
      equipo: os.hostname(),
    };
    try {
      fs.writeFileSync(ruta, JSON.stringify(datos, null, 2) + '\n', { flag: 'wx' });
    } catch (e) {
      if (e.code === 'EEXIST') {
        console.log(describir(agente, leer(ruta)));
        process.exit(SALIDA.ocupado);
      }
      throw e;
    }
    console.log(sesion);
    process.exit(SALIDA.ok);
    break;
  }
  case 'renovar': {
    const agente = exigirAgente(resto[0]);
    const sesion = resto[1];
    const ruta = rutaDe(directorio({ crear: true }), agente);
    const actual = leer(ruta);
    if (!actual || actual.sesion !== sesion) {
      console.error(`El cerrojo de ${agente} no es de la sesión ${sesion ?? '(ninguna)'}. ${describir(agente, actual)}`);
      process.exit(SALIDA.ajeno);
    }
    const tarea = opcion(resto, '--tarea');
    escribirAtomico(ruta, { ...actual, latido: new Date().toISOString(), ...(tarea ? { tarea } : {}) });
    console.log(`Cerrojo de ${agente} renovado.`);
    process.exit(SALIDA.ok);
    break;
  }
  case 'soltar': {
    const agente = exigirAgente(resto[0]);
    const dir = directorio({ crear: false });
    const ruta = rutaDe(dir, agente);
    const actual = fs.existsSync(dir) ? leer(ruta) : null;
    if (!actual) {
      console.log(`${agente}: ya estaba libre.`);
      process.exit(SALIDA.ok);
    }
    if (resto[1] !== '--forzar' && actual.sesion !== resto[1]) {
      console.error(`El cerrojo de ${agente} no es de la sesión ${resto[1] ?? '(ninguna)'}. ${describir(agente, actual)}`);
      process.exit(SALIDA.ajeno);
    }
    fs.unlinkSync(ruta);
    console.log(`Cerrojo de ${agente} liberado.`);
    process.exit(SALIDA.ok);
    break;
  }
  default:
    console.error('Uso: node scripts/cerrojo.mjs estado|tomar|renovar|soltar … (detalles en la cabecera del archivo).');
    process.exit(SALIDA.uso);
}
