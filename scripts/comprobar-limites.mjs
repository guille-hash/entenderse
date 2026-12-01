#!/usr/bin/env node
/**
 * Comprueba los límites de arquitectura de Entenderse.
 *
 * core/ es el motor: TypeScript puro, determinista y sin red. No puede usar
 * módulos de Node, el navegador, la red, el azar sin semilla, la hora del
 * sistema ni paquetes externos, y no depende de ia/, app/ ni stats/.
 * Se permiten las importaciones solo de tipos («import type», «export type»).
 * El tsconfig de core/ (sin tipos de Node ni del DOM) es la segunda barrera.
 *
 * Uso: node scripts/comprobar-limites.mjs   (sale con 1 si hay infracciones)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Reglas sobre el código sin comentarios y con el contenido de las cadenas vaciado.
const REGLAS_CODIGO = [
  { patron: /\brequire\s*\(/g, motivo: 'no usa require' },
  { patron: /\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b|\bEventSource\b|\bsendBeacon\b/g, motivo: 'no hace llamadas de red' },
  { patron: /\b(?:window|document|localStorage|sessionStorage|indexedDB|navigator|globalThis)\s*[.[]/g, motivo: 'no toca el navegador ni el entorno global' },
  { patron: /\bMath\.random\s*\(/g, motivo: 'es determinista: usa el generador con semilla' },
  {
    patron: /\bDate\.now\s*\(|\bnew\s+Date\s*\(\s*\)|(?<![.\w])Date\s*\(|\bperformance\.now\s*\(/g,
    motivo: 'es determinista: la fecha y la hora entran como parámetro',
  },
];

// Especificadores de módulo: import/export … from '…', import '…' e import('…').
const IMPORTACIONES = [
  /(?:^|[;\n])\s*import\s+(?!type\b)(?:[\s\S]*?\bfrom\s*)?(['"])([^'"\n]+)\1/g,
  /(?:^|[;\n])\s*export\s+(?!type\b)[^;]*?\bfrom\s*(['"])([^'"\n]+)\1/g,
  /\bimport\s*\(\s*(['"])([^'"\n]+)\1\s*\)/g,
];

function sinComentarios(texto) {
  return texto
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))
    .replace(/(^|[^:'"`\\])\/\/[^\n]*/g, (m, antes) => antes + ' '.repeat(m.length - antes.length));
}

function cadenasVaciadas(texto) {
  return texto.replace(/'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`/g, (m) => m[0] + ' '.repeat(m.length - 2) + m[0]);
}

const lineaDe = (texto, indice) => texto.slice(0, indice).split('\n').length;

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
for (const archivo of archivos(path.join(RAIZ, 'core'), ['.ts', '.mts', '.cts', '.js', '.mjs'])) {
  const original = fs.readFileSync(archivo, 'utf8');
  const limpio = sinComentarios(original);
  const lineas = original.split(/\r?\n/);
  const anotar = (indice, motivo) => {
    const n = lineaDe(limpio, indice);
    infracciones.push(`${path.relative(RAIZ, archivo)}:${n}: core/ ${motivo}\n    ${(lineas[n - 1] ?? '').trim()}`);
  };

  for (const patron of IMPORTACIONES) {
    for (const m of limpio.matchAll(patron)) {
      const modulo = m[2];
      const indice = m.index + m[0].indexOf(modulo);
      if (modulo.startsWith('node:')) anotar(indice, 'no puede usar módulos de Node');
      else if (!modulo.startsWith('.') && !modulo.startsWith('/')) anotar(indice, `no importa paquetes externos (${modulo}); solo «import type»`);
      else if (/(^|\/)(ia|app|stats)\//.test(modulo)) anotar(indice, 'no depende de ia/, app/ ni stats/');
      else if (path.relative(path.join(RAIZ, 'core'), path.resolve(path.dirname(archivo), modulo)).startsWith('..')) {
        // Fuera de core/ solo se importan tipos: un valor del contrato arrastraría Zod al motor.
        anotar(indice, `solo importa tipos de fuera de core/ (${modulo}); usa «import type»`);
      }
    }
  }

  const codigo = cadenasVaciadas(limpio);
  for (const { patron, motivo } of REGLAS_CODIGO) {
    for (const m of codigo.matchAll(patron)) anotar(m.index, motivo);
  }
}

if (infracciones.length) {
  console.error(`Límites de arquitectura incumplidos (${infracciones.length}):\n` + infracciones.join('\n'));
  process.exit(1);
}
console.log('Límites de arquitectura: correctos.');
