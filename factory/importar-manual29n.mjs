#!/usr/bin/env node
/**
 * Copia el paquete de datos del «Manual del votante 29-N, síntesis 1.2» desde la
 * carpeta de trabajo de Guille, sin tocar el original, al repo PRIVADO de
 * fuentes (por defecto ../entenderse-fuentes/manual29n; D-025), y deja un
 * manifiesto con el tamaño y el SHA-256 de cada archivo. Nunca escribe en el
 * repo público: el paquete contiene datos personales de personas candidatas.
 *
 * Uso: node factory/importar-manual29n.mjs [--origen <ruta>] [--destino <repo privado>] [--simular]
 *      (también se puede indicar el repo privado con la variable ENTENDERSE_FUENTES)
 *
 * El destino tiene que ser la raíz de un clon de guille-hash/entenderse-fuentes,
 * comprobada por su ruta física, su raíz Git y sus remotos (factory/destino-privado.mjs),
 * también al simular. Ninguna carpeta del destino puede salir de él por un enlace o una unión.
 *
 * Qué entra: el paquete oficial de la síntesis y las tablas de método (CSV, MD,
 * PY y JSON). Qué no entra, y por qué, está en manual29n/PROCEDENCIA.md del repo privado.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { asegurarArchivo, asegurarDentro, comprobarDestinoPrivado } from './destino-privado.mjs';

/** Escribe un archivo solo si su destino físico sigue dentro del repo privado (sin enlaces ni nombres duros). */
function escribirSeguro(ruta, escribir) {
  try {
    asegurarArchivo(ruta, raizPrivada);
  } catch (error) {
    negarse(error.message);
  }
  escribir();
}

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const valor = (nombre) => {
  const i = args.indexOf(nombre);
  return i === -1 ? undefined : args[i + 1];
};
const origen = path.resolve(valor('--origen') ?? path.join(os.homedir(), 'Documents', 'manual29n'));
const fuentesPrivadas = path.resolve(valor('--destino') ?? process.env.ENTENDERSE_FUENTES ?? path.join(RAIZ, '..', 'entenderse-fuentes'));
const simular = args.includes('--simular');

const negarse = (motivo) => {
  console.error(`Me niego a escribir el paquete del manual: ${motivo}. Solo va al repo privado de fuentes (D-025).`);
  process.exit(1);
};

let raizPrivada;
let destino;
try {
  ({ raiz: raizPrivada, destino } = comprobarDestinoPrivado(RAIZ, fuentesPrivadas, 'manual29n'));
} catch (error) {
  negarse(error.message);
}

const REGLAS = [
  { dir: 'sintesis/paquete_datos' },
  { dir: 'sintesis/acuerdo_posiciones', ext: ['.csv', '.md', '.py', '.txt'] },
  { dir: 'sintesis/acuerdo_puntuaciones', ext: ['.csv', '.md', '.py', '.json'] },
  { dir: 'sintesis/actualizacion_23nov', ext: ['.csv', '.md', '.py'] },
  { dir: 'sintesis/control', ext: ['.csv', '.md', '.json'], soloRaiz: true },
  { dir: 'sintesis/codigo', ext: ['.py'] },
  { archivo: 'sintesis/README.md' },
  { archivo: 'sintesis/Registro_de_cambios.md' },
  { archivo: 'sintesis/SHA256SUMS.txt' },
  { archivo: 'sintesis/ESTADO.md' },
  { dir: 'kit', ext: ['.md'] },
  { archivo: '00_LEEME.md' },
];

function recorrer(dir, { ext, soloRaiz }) {
  const salida = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const ruta = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (!soloRaiz) salida.push(...recorrer(ruta, { ext, soloRaiz }));
    } else if (!ext || ext.includes(path.extname(e.name).toLowerCase())) {
      salida.push(ruta);
    }
  }
  return salida;
}

const sha256 = (ruta) => crypto.createHash('sha256').update(fs.readFileSync(ruta)).digest('hex');
const relativa = (ruta) => path.relative(origen, ruta).split(path.sep).join('/');

if (!fs.existsSync(origen)) {
  console.error(`No encuentro la carpeta de origen: ${origen}`);
  process.exit(1);
}

const seleccion = [];
for (const regla of REGLAS) {
  if (regla.archivo) {
    const ruta = path.join(origen, regla.archivo);
    if (fs.existsSync(ruta)) seleccion.push(ruta);
    else console.warn(`Aviso: falta ${regla.archivo}`);
  } else {
    const dir = path.join(origen, regla.dir);
    if (fs.existsSync(dir)) seleccion.push(...recorrer(dir, regla));
    else console.warn(`Aviso: falta la carpeta ${regla.dir}`);
  }
}

// Sumas publicadas por la propia síntesis (rutas relativas a sintesis/).
const publicadas = new Map();
const sumas = path.join(origen, 'sintesis', 'SHA256SUMS.txt');
if (!fs.existsSync(sumas)) {
  console.error(`Falta ${sumas}: sin las sumas publicadas no se puede comprobar el paquete.`);
  process.exit(1);
}
for (const linea of fs.readFileSync(sumas, 'utf8').split(/\r?\n/)) {
  const m = linea.match(/^([0-9a-fA-F]{64})\s+\*?(.+?)\s*$/);
  if (m) publicadas.set(m[2].replace(/\\/g, '/').replace(/^\.\//, ''), m[1].toLowerCase());
}

// Antes de copiar nada: ninguna carpeta de destino puede salir del repo privado.
for (const ruta of seleccion) {
  try {
    asegurarDentro(path.dirname(path.join(destino, relativa(ruta))), raizPrivada);
  } catch (error) {
    negarse(error.message);
  }
}

let bytes = 0;
let verificadas = 0;
const discrepancias = [];
const filas = ['ruta,bytes,sha256,verificado_con_SHA256SUMS'];
for (const ruta of seleccion) {
  const rel = relativa(ruta);
  const tam = fs.statSync(ruta).size;
  const hash = sha256(ruta);
  bytes += tam;
  const clave = rel.replace(/^sintesis\//, '');
  let verificado = 'no listado';
  if (publicadas.has(clave)) {
    verificado = publicadas.get(clave) === hash ? 'sí' : 'NO';
    if (verificado === 'sí') verificadas += 1;
    else discrepancias.push(rel);
  }
  filas.push(`"${rel}",${tam},${hash},${verificado}`);
  if (!simular) {
    const dest = path.join(destino, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    escribirSeguro(dest, () => fs.copyFileSync(ruta, dest));
  }
}

if (!simular) {
  const manifiesto = path.join(destino, 'MANIFIESTO.csv');
  escribirSeguro(manifiesto, () => fs.writeFileSync(manifiesto, filas.join('\n') + '\n'));
}

// Avisa de lo que sobra en el destino (ya no está en el origen); no lo borra.
if (fs.existsSync(destino)) {
  const esperados = new Set(
    seleccion.map((r) => relativa(r)).concat(['MANIFIESTO.csv', 'PROCEDENCIA.md', 'Manual_del_votante_29N_sintesis_1.2.pdf']),
  );
  const sobrantes = [];
  const recorrerDestino = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const ruta = path.join(dir, e.name);
      if (e.isDirectory()) recorrerDestino(ruta);
      else {
        const rel = path.relative(destino, ruta).split(path.sep).join('/');
        if (!esperados.has(rel)) sobrantes.push(rel);
      }
    }
  };
  recorrerDestino(destino);
  if (sobrantes.length) console.warn(`Aviso: ${sobrantes.length} archivos del destino ya no están en el origen:\n` + sobrantes.join('\n'));
}

console.log(
  `${simular ? 'Simulación: se copiarían' : 'Copiados'} ${seleccion.length} archivos (${(bytes / 1048576).toFixed(1)} MB) ` +
    `a ${path.relative(process.cwd(), destino) || destino}. ` +
    `Comprobados con SHA256SUMS.txt: ${verificadas}; discrepancias: ${discrepancias.length}.`,
);
if (discrepancias.length) {
  console.error('Archivos que no cuadran con SHA256SUMS.txt:\n' + discrepancias.join('\n'));
  process.exit(1);
}
