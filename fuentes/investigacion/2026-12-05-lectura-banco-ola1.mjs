// Tiempo de lectura del banco ola 1 en borrador (C-202 · 2026-12-05).
// Cuenta las palabras que la persona lee en cada caso (escena, pregunta y, por opción, texto, razón y precio)
// y estima el tiempo del exprés y del banco completo frente a lo que promete la llegada
// (spec/producto-v2.md: «exprés unos 10 minutos; completo unos 25»). Solo lee content/casos/borrador/.
//
// Uso: node fuentes/investigacion/2026-12-05-lectura-banco-ola1.mjs
//
// Supuestos (los mismos para todos los ejes y todas las opciones):
// - una palabra es una secuencia de letras o cifras (incluye tildes y ñ); la puntuación no cuenta;
// - velocidades de lectura silenciosa en palabras por minuto:
//     150  la cota prudente que usó Codex en su revisión del #81 (2026-12-03), sin fuente;
//     184  media de 17 idiomas de los textos IReST (Trauzettel-Klosinski y Dietz, IOVS 53(9):5452-5461, 2012;
//          resumen consultado el 2026-12-05), adultos con visión normal leyendo en voz alta;
// - más 15 segundos por decisión para elegir (supuesto de Codex en la misma revisión, sin fuente).
// No incluye «Tu situación», «Importancia», el mapa ni el informe: es solo leer y decidir los casos.
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const dir = join(raiz, 'content', 'casos', 'borrador');
const casos = readdirSync(dir)
  .filter((f) => /^ola1-D\d\d\.json$/.test(f))
  .sort()
  .flatMap((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')).casos);

export const palabras = (s) => (s.match(/[\p{L}\p{N}]+/gu) ?? []).length;

export function palabrasCaso(c) {
  const opciones = c.opciones.map((o) => palabras(o.texto) + palabras(o.razon) + palabras(o.precio));
  return {
    id: c.id,
    eje: c.ejeId,
    expres: c.expres,
    enunciado: palabras(c.escena) + palabras(c.pregunta),
    opciones: opciones.reduce((a, b) => a + b, 0),
  };
}

const filas = casos.map(palabrasCaso).map((f) => ({ ...f, total: f.enunciado + f.opciones }));
const suma = (xs) => xs.reduce((a, f) => a + f.total, 0);
const VELOCIDADES = [150, 184];
const POR_DECISION_S = 15;
const minutos = (pal, n, ppm) => pal / ppm + (n * POR_DECISION_S) / 60;

const grupos = [
  ['Exprés', filas.filter((f) => f.expres)],
  ['Completo', filas],
];

console.log('| Conjunto | Casos | Palabras | Por caso (media) | ' + VELOCIDADES.map((v) => `Min. a ${v} ppm + ${POR_DECISION_S} s`).join(' | ') + ' |');
console.log('| --- | ---: | ---: | ---: | ' + VELOCIDADES.map(() => '---:').join(' | ') + ' |');
for (const [nombre, fs] of grupos) {
  const p = suma(fs);
  console.log(
    `| ${nombre} | ${fs.length} | ${p} | ${Math.round(p / fs.length)} | ` +
      VELOCIDADES.map((v) => minutos(p, fs.length, v).toFixed(1)).join(' | ') +
      ' |',
  );
}

console.log('\n| Eje | Palabras (6 casos) | Exprés (2 casos) | Caso más largo |');
console.log('| --- | ---: | ---: | --- |');
for (const eje of [...new Set(filas.map((f) => f.eje))]) {
  const fs = filas.filter((f) => f.eje === eje);
  const largo = fs.reduce((a, b) => (b.total > a.total ? b : a));
  console.log(`| ${eje} | ${suma(fs)} | ${suma(fs.filter((f) => f.expres))} | ${largo.id} (${largo.total}) |`);
}

// Presupuesto por caso para cumplir la promesa con la velocidad más alta.
for (const [nombre, objetivo, n] of [['Exprés', 10, filas.filter((f) => f.expres).length], ['Completo', 25, filas.length]]) {
  for (const v of VELOCIDADES) {
    const presupuesto = Math.floor(((objetivo - (n * POR_DECISION_S) / 60) * v) / n);
    console.log(`${nombre} en ${objetivo} min a ${v} ppm: como mucho ${presupuesto} palabras por caso.`);
  }
}
