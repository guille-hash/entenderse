// X-105 y X-205. Ejecutar con el motor del PR #95 y el commit del banco como argumento.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import * as motor from '../../core/src/index.ts';
import { leerBorrador } from '../../tests/e2e/leer-borrador.mjs';

const {calcular, casosConRespaldoDistinto, redactarInforme, textosPorId} = motor;
assert.equal(typeof casosConRespaldoDistinto, 'function', 'Usar el motor del PR #95.');
// Referencia independiente: enumerar todas las asignaciones parciales.
function mayor(filas, usadas = 0, i = 0) {
  if (i === filas.length) return 0;
  let n = mayor(filas, usadas, i + 1);
  for (const id of filas[i]) {
    const bit = 1 << Number(id);
    if (!(usadas & bit)) n = Math.max(n, 1 + mayor(filas, usadas | bit, i + 1));
  }
  return n;
}
const ids = ['0','1','2','3'];
for (let mascara = 0; mascara < 65536; mascara++) {
  const filas = ids.map((_, i) => ids.filter((_, j) => mascara & (1 << (4 * i + j))));
  assert.equal(casosConRespaldoDistinto(filas), mayor(filas));
}
console.log('65 536 matrices de cuatro casos y cuatro enunciados verificadas.');

const {casos, sha} = leerBorrador(process.argv[2]);
const git = ruta => JSON.parse(execFileSync('git', ['show', sha + ':' + ruta], {encoding:'utf8'}));
const ejes = git('data/ejes.json');
const textos = textosPorId(git('content/textos/informe.json'), 'es');
const meta = git('content/casos/borrador/ola1-D01.json').meta;
const tupla = o => JSON.stringify([o.texto,o.razon,o.precio,o.valor]);
const firma = c => JSON.stringify([c.pregunta, c.opciones.map(tupla).sort()]);
function lectura(a, b, respuestas) {
  const registro = {meta:{...meta,tipo:'registro'},idioma:'es',bancoVersion:meta.version,
    situaciones:[],importancias:{},respuestas};
  const entrada = {casos:{meta,casos:[a,b]},ejes,registro};
  const resultado = calcular(entrada);
  const informe = redactarInforme({...entrada,resultado,textos,versionDatos:meta.version,fechaDatos:meta.fecha});
  return {resultado, firme:informe.define.lineas.some(l => l.id === 'define-' + a.ejeId)};
}
const respuesta = (c,o) => ({casoId:c.id, casoVersion:c.version, tipo:'opcion', opcionId:o.id});
const filas = [];
const distintas = [];
for (const a of casos.filter(c => c.id < c.hermanoId)) {
  const b = casos.find(c => c.id === a.hermanoId);
  if (firma(a) !== firma(b)) {
    const lecturas = a.opciones.flatMap(x => b.opciones.map(y => lectura(a,b,[respuesta(a,x),respuesta(b,y)])));
    distintas.push({caso:a.id, iguales:a.opciones.filter(x=>b.opciones.some(y=>tupla(x)===tupla(y))).length,
      firmes:lecturas.filter(l=>l.firme).length, perfiles:lecturas.length});
    continue;
  }
  for (const valor of [-2,2]) {
    const respuestas = [a,b].map(c => respuesta(c, c.opciones.find(o => o.valor.principal === valor)));
    const original = lectura(a,b,respuestas);
    const invertido = lectura(a,{...b,opciones:[...b.opciones].reverse()},respuestas);
    assert.deepEqual(invertido.resultado, original.resultado);
    filas.push({caso:a.id, valor, original:original.firme, invertido:invertido.firme});
  }
}
console.log('Parejas con alguna diferencia literal. Opciones iguales en texto, razón, precio y valor.');
console.table(distintas);
console.log('Ensayos con una decisión repetida', filas.length, 'firmes antes', filas.filter(f=>f.original).length,
  'firmes al invertir las opciones del segundo caso', filas.filter(f=>f.invertido).length);
assert.ok(filas.length);
assert.ok(filas.every(f => !f.original && !f.invertido), 'Una decisión repetida no basta, sea cual sea el orden.');
