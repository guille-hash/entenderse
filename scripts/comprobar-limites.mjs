#!/usr/bin/env node
/**
 * Comprueba los límites de arquitectura de Entenderse.
 *
 * core/ es el motor: TypeScript puro, determinista y sin red. No puede usar
 * módulos de Node, el navegador, la red, el azar sin semilla, la hora del
 * sistema ni paquetes externos, y no depende de ia/, app/ ni stats/.
 * Se permiten las importaciones solo de tipos («import type»).
 *
 * Uso: node scripts/comprobar-limites.mjs   (sale con 1 si hay infracciones)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const REGLAS_CORE = [
  { patron: /\bfrom\s+['"]node:|\bimport\s*\(\s*['"]node:/, motivo: 'no puede usar módulos de Node' },
  { patron: /\brequire\s*\(/, motivo: 'no usa require' },
  { patron: /\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b|\bEventSource\b|\bsendBeacon\b/, motivo: 'no hace llamadas de red' },
  { patron: /\b(window|document|localStorage|sessionStorage|indexedDB|navigator)\s*\./, motivo: 'no toca el navegador' },
  { patron: /\bMath\.random\s*\(/, motivo: 'es determinista: usa el generador con semilla' },
  { patron: /\bDate\.now\s*\(|\bnew\s+Date\s*\(\s*\)|\bperformance\.now\s*\(/, motivo: 'es determinista: la fecha y la hora entran como parámetro' },
  { patron: /\bfrom\s+['"][^'"]*\/(ia|app|stats)\//, motivo: 'no depende de ia/, app/ ni stats/' },
  {
    patron: /^\s*import\s+(?!type\b)[^;]*?\bfrom\s+['"](?![./])[^'"]+['"]/m,
    motivo: 'no importa paquetes externos (solo «import type»)',
  },
];

function archivos(dir, ext) {
  if (!fs.existsSync(dir)) return [];
  const salida = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const ruta = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name !== 'node_modules') salida.push(...archivos(ruta, ext));
    } else if (ext.some((x) => e.name.endsWith(x)) && !/\.test\.[cm]?[jt]s$/.test(e.name)) {
      salida.push(ruta);
    }
  }
  return salida;
}

const infracciones = [];
for (const archivo of archivos(path.join(RAIZ, 'core'), ['.ts', '.mts', '.js', '.mjs'])) {
  const lineas = fs.readFileSync(archivo, 'utf8').split(/\r?\n/);
  lineas.forEach((linea, i) => {
    const sinComentario = linea.replace(/\/\/.*$/, '');
    for (const { patron, motivo } of REGLAS_CORE) {
      if (patron.test(sinComentario)) {
        infracciones.push(`${path.relative(RAIZ, archivo)}:${i + 1}: core/ ${motivo}\n    ${linea.trim()}`);
      }
    }
  });
}

if (infracciones.length) {
  console.error(`Límites de arquitectura incumplidos (${infracciones.length}):\n` + infracciones.join('\n'));
  process.exit(1);
}
console.log('Límites de arquitectura: correctos.');
