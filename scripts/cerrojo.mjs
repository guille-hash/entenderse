#!/usr/bin/env node
/**
 * Cerrojo de sesiones de Entenderse.
 *
 * Evita que dos sesiones del mismo agente (por ejemplo, la tarea programada de
 * cada hora y una sesión interactiva) trabajen a la vez. Cada checkout guarda
 * sus cerrojos en su carpeta .cerrojos/ (ignorada por git), pero hay un solo
 * cerrojo por agente en todo el repo: «tomar» y «estado» miran los .cerrojos/
 * de todos los worktrees. El script localiza su propio checkout, así que da
 * igual desde qué carpeta se ejecute.
 *
 * Uso:
 *   node scripts/cerrojo.mjs estado [agente]                    0 = libre o caducado, 3 = ocupado, 2 = error
 *   node scripts/cerrojo.mjs tomar <agente> [--tarea "texto"]   imprime la sesión; 3 = ocupado
 *   node scripts/cerrojo.mjs renovar <agente> <sesión> [--tarea "texto"]
 *   node scripts/cerrojo.mjs soltar <agente> <sesión>
 *   node scripts/cerrojo.mjs soltar <agente> --forzar           solo para uso manual de Guille
 *   node scripts/cerrojo.mjs hook <agente>                      para los hooks de Claude Code (JSON por stdin)
 *
 * Un cerrojo caduca si su último latido tiene más de CERROJO_TTL_MIN minutos
 * (90 por defecto). Con los hooks de .claude/settings.json, la sesión de Claude
 * Code que lo toma queda vinculada a él: lo renueva sola cada vez que usa una
 * herramienta y lo suelta al cerrarse. «tomar» trabaja en exclusión mutua y no
 * toma un cerrojo caducado si la copia tiene cambios recientes (puede haber una
 * sesión viva que no renueva). «estado» no escribe nada. Cualquier salida
 * distinta de 0 significa: no toques nada.
 */
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AGENTES = ['claude', 'codex'];
const TTL_MIN = Number(process.env.CERROJO_TTL_MIN ?? 90);
// Guarda contra sesiones vivas que no renuevan (N2): con la copia sucia, no se toma
// un cerrojo caducado si hay cambios de hace menos de CAMBIOS_MIN minutos o si
// caducó hace menos de CADUCADO_H horas.
const CAMBIOS_MIN = Number(process.env.CERROJO_CAMBIOS_MIN ?? 60);
const CADUCADO_H = Number(process.env.CERROJO_CADUCADO_H ?? 3);
const LIMPIAR_ARCHIVADOS_DIAS = 7;
const SALIDA = { ok: 0, error: 2, ocupado: 3, ajeno: 4 };
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function git(args) {
  try {
    return execFileSync('git', args, { cwd: RAIZ, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return null;
  }
}

const enRepo = () => fs.existsSync(path.join(RAIZ, '.git'));
const rutaDe = (dir, agente) => path.join(dir, `${agente}.json`);
const minutosDesde = (iso) => (Date.now() - Date.parse(iso)) / 60000;

function dirPropio({ crear }) {
  const dir = path.join(RAIZ, '.cerrojos');
  if (crear) fs.mkdirSync(dir, { recursive: true });
  return dir;
}

/** Carpetas de cerrojos de todos los worktrees del repo; la propia, la primera. */
function dirsDeTodos() {
  const dirs = [dirPropio({ crear: false })];
  for (const linea of (git(['worktree', 'list', '--porcelain']) ?? '').split(/\r?\n/)) {
    if (linea.startsWith('worktree ')) {
      const dir = path.join(path.resolve(linea.slice('worktree '.length)), '.cerrojos');
      if (!dirs.some((d) => path.relative(d, dir) === '')) dirs.push(dir);
    }
  }
  return dirs;
}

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

const vigente = (c) => c != null && Number.isFinite(Date.parse(c.latido)) && minutosDesde(c.latido) < TTL_MIN;

/** El cerrojo vigente de un agente en cualquier worktree o, si no hay, el más reciente. */
function buscar(agente) {
  let mejor = null;
  for (const dir of dirsDeTodos()) {
    const c = fs.existsSync(dir) ? leer(rutaDe(dir, agente)) : null;
    if (!c) continue;
    if (!mejor || (vigente(c) && !vigente(mejor.c)) || (vigente(c) === vigente(mejor.c) && Date.parse(c.latido) > Date.parse(mejor.c.latido))) {
      mejor = { c, dir };
    }
  }
  return mejor;
}

function describir(agente, c, dir) {
  if (!c) return `${agente}: libre`;
  const hace = Math.max(0, Math.round(minutosDesde(c.latido)));
  if (!vigente(c)) return `${agente}: caducado (último latido hace ${hace} min; se puede tomar)`;
  const donde = dir && path.relative(dirPropio({ crear: false }), dir) !== '' ? `, en ${path.dirname(dir)}` : '';
  return (
    `${agente}: OCUPADO por la sesión ${c.sesion ?? '?'}` +
    (c.inicio ? ` desde ${c.inicio}` : '') +
    `, último latido hace ${hace} min` +
    (c.tarea ? `, tarea: ${c.tarea}` : '') +
    (c.equipo ? `, equipo: ${c.equipo}` : '') +
    donde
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

function limpiarArchivados(dir, agente) {
  try {
    for (const nombre of fs.readdirSync(dir)) {
      if (!nombre.startsWith(`${agente}.caducado-`)) continue;
      const ruta = path.join(dir, nombre);
      if ((Date.now() - fs.statSync(ruta).mtimeMs) / 86400000 > LIMPIAR_ARCHIVADOS_DIAS) fs.unlinkSync(ruta);
    }
  } catch {
    // La limpieza nunca impide tomar el cerrojo.
  }
}

/** Ejecuta fn en exclusión mutua dentro de dir (un mkdir atómico); null si no lo consigue. */
function enExclusion(dir, agente, fn) {
  const marca = path.join(dir, `${agente}.tomando`);
  const pausa = new Int32Array(new SharedArrayBuffer(4));
  const maxReintentos = 100;
  for (let intento = 0; ; intento++) {
    try {
      fs.mkdirSync(marca);
      break;
    } catch (e) {
      if (e.code === 'EEXIST') {
        if (intento >= maxReintentos) return null;
        try {
          if (Date.now() - fs.statSync(marca).mtimeMs > 60000) {
            fs.rmdirSync(marca); // marca huérfana de un proceso que murió
            continue;
          }
        } catch (lectura) {
          if (lectura.code !== 'ENOENT' && !(process.platform === 'win32' && lectura.code === 'EPERM')) throw lectura;
        }
      } else if (process.platform !== 'win32' || e.code !== 'EPERM' || intento >= maxReintentos) {
        throw e;
      }
      // En Windows, mkdir puede dar EPERM mientras se termina de retirar la marca de otra sesión.
      Atomics.wait(pausa, 0, 0, 50);
    }
  }
  try {
    return fn();
  } finally {
    try {
      fs.rmdirSync(marca);
    } catch {
      // Si no se puede borrar, caduca a los 60 s.
    }
  }
}

/**
 * Cambios sin commitear en este checkout (rutas relativas), también los de
 * archivos dentro de carpetas nuevas. Sin trim: cada entrada empieza por dos
 * letras de estado que pueden ser espacios (« M ruta»).
 */
function cambiosEnCopia() {
  let salida;
  try {
    salida = execFileSync('git', ['status', '--porcelain', '-z', '--untracked-files=all'], {
      cwd: RAIZ,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
  } catch {
    return [];
  }
  const partes = salida.split('\0');
  const rutas = [];
  for (let i = 0; i < partes.length; i++) {
    const entrada = partes[i];
    if (entrada.length < 4) continue;
    rutas.push(entrada.slice(3));
    if (entrada[0] === 'R' || entrada[0] === 'C') i++; // la ruta de origen viene en la parte siguiente
  }
  return rutas;
}

function cambioMasReciente(rutas) {
  let reciente = 0;
  for (const rel of rutas) {
    const ruta = path.join(RAIZ, rel);
    try {
      reciente = Math.max(reciente, fs.statSync(ruta).mtimeMs);
    } catch {
      // Borrado (C-115): un archivo borrado no tiene fecha, pero borrarlo cambia la de su
      // carpeta. Cuenta la de la carpeta más cercana que siga existiendo.
      let carpeta = path.dirname(ruta);
      while (!fs.existsSync(carpeta) && path.dirname(carpeta) !== carpeta) carpeta = path.dirname(carpeta);
      try {
        reciente = Math.max(reciente, fs.statSync(carpeta).mtimeMs);
      } catch {
        // Sin carpeta que mirar: no cuenta.
      }
    }
  }
  return reciente;
}

function exigirAgente(a) {
  if (!AGENTES.includes(a)) {
    console.error(`Agente desconocido: ${a ?? '(ninguno)'}. Usa ${AGENTES.join(' o ')}.`);
    process.exit(SALIDA.error);
  }
  return a;
}

function exigirRepo() {
  if (!enRepo()) {
    console.error(`No encuentro el repo en ${RAIZ}: no puedo saber el estado del cerrojo.`);
    process.exit(SALIDA.error);
  }
}

const [orden, ...resto] = process.argv.slice(2);

switch (orden) {
  case 'estado': {
    exigirRepo();
    const pedido = resto[0] ? exigirAgente(resto[0]) : null;
    let ocupado = false;
    for (const a of pedido ? [pedido] : AGENTES) {
      const hallado = buscar(a);
      console.log(describir(a, hallado?.c ?? null, hallado?.dir));
      if (pedido && vigente(hallado?.c)) ocupado = true;
    }
    process.exit(ocupado ? SALIDA.ocupado : SALIDA.ok);
    break;
  }
  case 'tomar': {
    exigirRepo();
    const agente = exigirAgente(resto[0]);
    const hallado = buscar(agente);
    if (vigente(hallado?.c)) {
      console.log(describir(agente, hallado.c, hallado.dir));
      process.exit(SALIDA.ocupado);
    }
    const dir = dirPropio({ crear: true });
    limpiarArchivados(dir, agente);
    const ruta = rutaDe(dir, agente);
    const resultado = enExclusion(dir, agente, () => {
      // Dentro de la exclusión nadie más escribe en esta carpeta: se vuelve a mirar todo.
      const otro = buscar(agente);
      if (vigente(otro?.c)) return { ocupado: describir(agente, otro.c, otro.dir) };
      const cambios = cambiosEnCopia();
      if (cambios.length) {
        const haceMin = (Date.now() - cambioMasReciente(cambios)) / 60000;
        const caducoHaceMin = otro?.c ? minutosDesde(otro.c.latido) - TTL_MIN : Infinity;
        if (haceMin < CAMBIOS_MIN || caducoHaceMin < CADUCADO_H * 60) {
          return {
            ocupado:
              `${agente}: la copia tiene cambios sin commitear (el último, hace ${Math.round(haceMin)} min)` +
              (Number.isFinite(caducoHaceMin) ? ` y el cerrojo caducó hace ${Math.round(caducoHaceMin)} min` : '') +
              '; puede haber una sesión viva que no renueva. No se toma (coord/PROTOCOLO.md §5).',
          };
        }
      }
      const actual = leer(ruta);
      if (actual) fs.renameSync(ruta, path.join(dir, `${agente}.caducado-${Date.now()}-${process.pid}.json`));
      const ahora = new Date().toISOString();
      const sesion = `${agente}-${ahora.slice(0, 16).replace(/[-:T]/g, '')}-${randomBytes(3).toString('hex')}`;
      const datos = {
        agente,
        sesion,
        inicio: ahora,
        latido: ahora,
        tarea: opcion(resto, '--tarea') ?? null,
        equipo: os.hostname(),
        sesion_claude: null,
      };
      fs.writeFileSync(ruta, JSON.stringify(datos, null, 2) + '\n', { flag: 'wx' });
      return { sesion };
    });
    if (!resultado || resultado.ocupado) {
      console.log(resultado?.ocupado ?? `${agente}: otra sesión está tomando el cerrojo en este momento.`);
      process.exit(SALIDA.ocupado);
    }
    console.log(resultado.sesion);
    process.exit(SALIDA.ok);
    break;
  }
  case 'renovar': {
    exigirRepo();
    const agente = exigirAgente(resto[0]);
    const sesion = resto[1];
    const ruta = rutaDe(dirPropio({ crear: true }), agente);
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
    exigirRepo();
    const agente = exigirAgente(resto[0]);
    const ruta = rutaDe(dirPropio({ crear: false }), agente);
    const actual = leer(ruta);
    if (!actual) {
      const enOtro = buscar(agente);
      console.log(enOtro?.c && vigente(enOtro.c) ? `En este checkout no hay cerrojo; ${describir(agente, enOtro.c, enOtro.dir)}` : `${agente}: ya estaba libre.`);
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
  case 'hook': {
    // Llamado por los hooks de Claude Code. Nunca falla ni escribe en la salida:
    // un error aquí no debe molestar a la sesión.
    try {
      const agente = AGENTES.includes(resto[0]) ? resto[0] : 'claude';
      let entrada = {};
      try {
        entrada = JSON.parse(fs.readFileSync(0, 'utf8') || '{}');
      } catch {
        entrada = {};
      }
      const idSesion = entrada.session_id;
      if (!idSesion || !enRepo()) process.exit(SALIDA.ok);
      const ruta = rutaDe(dirPropio({ crear: false }), agente);
      const actual = leer(ruta);
      if (!actual || actual.corrupto || !vigente(actual)) process.exit(SALIDA.ok);
      if (entrada.hook_event_name === 'SessionEnd') {
        if (actual.sesion_claude === idSesion) fs.unlinkSync(ruta);
        process.exit(SALIDA.ok);
      }
      if (!actual.sesion_claude) {
        // Vincula el cerrojo a la sesión de Claude Code que acaba de tomarlo: su
        // orden era «tomar» y su salida contiene la sesión creada (un «tomar»
        // fallido no la imprime).
        const orden = String(entrada.tool_input?.command ?? '');
        const acabaDeTomarlo = new RegExp(`cerrojo(\\.mjs)?["']?\\s+(--\\s+)?tomar\\s+${agente}\\b`).test(orden);
        // Una línea de la salida tiene que ser exactamente la sesión: así no vale
        // el «OCUPADO por la sesión …» de un tomar fallido.
        const respuesta = entrada.tool_response;
        const textos = typeof respuesta === 'string' ? [respuesta] : Object.values(respuesta ?? {}).filter((v) => typeof v === 'string');
        const suSalida = textos.some((t) => t.split(/\r?\n/).some((l) => l.trim() === actual.sesion));
        if (acabaDeTomarlo && suSalida && minutosDesde(actual.inicio) < 5) {
          escribirAtomico(ruta, { ...actual, sesion_claude: idSesion, latido: new Date().toISOString() });
        }
      } else if (actual.sesion_claude === idSesion && minutosDesde(actual.latido) >= 1) {
        escribirAtomico(ruta, { ...actual, latido: new Date().toISOString() });
      }
    } catch {
      // Silencio: el cerrojo sigue pudiendo renovarse a mano.
    }
    process.exit(SALIDA.ok);
    break;
  }
  default:
    console.error('Uso: node scripts/cerrojo.mjs estado|tomar|renovar|soltar|hook … (detalles en la cabecera del archivo).');
    process.exit(SALIDA.error);
}
