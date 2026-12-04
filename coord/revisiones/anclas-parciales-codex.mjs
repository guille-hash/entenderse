// X-205. Sensibilidad de la cobertura a los casos que combinan dos enunciados.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { CANALES_DECLARADO, casosConRespaldoDistinto, MINIMO_CASOS_POR_EJE } from '../../core/src/index.ts';
import { respaldosPorCaso, valoresPorCaso } from '../../core/src/comparacion.ts';

const rev = '8821308734d0aeb619b44ebb65c4d14a4b2fe94d';
const git = (...args) => execFileSync('git', args, {encoding:'utf8', maxBuffer:8_000_000});
assert.equal(git('diff', '--name-only', rev, '--', 'core/src'), '', 'Usar el motor del acta.');
const leer = ruta => JSON.parse(git('show', rev + ':' + ruta + '.json'));
const ids = leer('data/legislatura').referencia;
const ejes = leer('data/ejes').ejes.filter(e => e.uso === 'comparable').map(e => e.id);
const casos = ejes.flatMap(e => leer('content/casos/borrador/ola1-' + e).casos);
const {enunciados} = leer('data/enunciados');
const {posiciones} = leer('data/posiciones');
const opciones = {canales:CANALES_DECLARADO, soloValidadas:false};

// Proyectar también cada ancla por separado, siempre sobre el eje de su escena.
const individuales = casos.flatMap(c => c.anclas.map(a =>
  ({id:c.id + a, ejeId:c.ejeId, anclas:[a]})));
const pruebas = [...casos, ...individuales];
const variantes = ['actual', 'todas', 'sinOpuestas', 'ambas'];
function medir(renombrar, invertir) {
  const pp = posiciones.map(p => ({...p, candidaturaId:renombrar(p.candidaturaId)}));
  const cc = invertir ? pruebas.map(c => ({...c, anclas:c.anclas.toReversed()})) : pruebas;
  const red = respaldosPorCaso(cc, enunciados, pp, opciones);
  const puntos = valoresPorCaso(cc, enunciados, pp, opciones);
  const parejas = new Map();
  const cobertura = [];
  for (const id of ids) for (const eje of ejes) {
    const tabla = puntos.get(renombrar(id));
    const filas = casos.filter(c => c.ejeId === eje).map(c => {
      const v = c.anclas.map(a => tabla?.get(c.id + a));
      const actual = tabla?.has(c.id) ?? false;
      const todas = actual && v.every(x => x !== undefined);
      const opuestas = v.some(x => x > 0) && v.some(x => x < 0);
      const r = red.get(renombrar(id))?.get(c.id) ?? [];
      assert.equal(actual, r.length > 0);
      if (v.length === 2) {
        // Cada hermano tiene una fila de control para no contarlo dos veces en el acta.
        if (!parejas.has(c.id)) parejas.set(c.id, {ninguna:0, primera:0, segunda:0, dos:0, opuestas:0, citaComun:0});
        const f = parejas.get(c.id);
        f[!actual ? 'ninguna' : todas ? 'dos' : v[0] !== undefined ? 'primera' : 'segunda']++;
        if (opuestas) f.opuestas++;
        if (todas && r.length === 1) f.citaComun++;
        if (actual && !todas) assert.equal(tabla.get(c.id), v[0] ?? v[1]);
      }
      return {r, actual, todas, sinOpuestas:actual && !opuestas, ambas:todas && !opuestas};
    });
    const f = {id, eje};
    for (const regla of variantes) f[regla] = casosConRespaldoDistinto(filas.filter(x => x[regla]).map(x => x.r));
    cobertura.push(f);
  }
  return {parejas, cobertura, desalojo: medirDesalojo(cc.filter(c => c.ejeId === 'D06' && c.opciones), pp, renombrar)};
}

// Mantener el resto del eje fijo. Comprobar también si la ausencia sustituye a un cero.
function medirDesalojo(escenas, pp, renombrar) {
  const anclas = ['AF008', 'A-D06-12'];
  assert.equal(escenas.length, 6);
  return [[], [anclas[0]], [anclas[1]], anclas].map(fuera => {
    const args = [escenas, enunciados, pp.filter(p => !fuera.includes(p.enunciadoId)), opciones];
    const valores = valoresPorCaso(...args);
    const red = respaldosPorCaso(...args);
    const filas = ids.map(id => {
      const lista = renombrar(id);
      const valor = valores.get(lista)?.get('CA-035');
      assert.equal(valor, valores.get(lista)?.get('CA-036'));
      const distintos = casosConRespaldoDistinto(escenas.map(c => red.get(lista)?.get(c.id) ?? []));
      return {valor, distintos};
    });
    return {fuera:fuera.join(' y '), filas};
  });
}

const base = medir(id => id, false);
const cambio = new Map(ids.map((id,i) => [id,ids.at(-i-1)]));
assert.deepEqual(medir(id => cambio.get(id) ?? id, true), base);
for (const c of casos.filter(c => c.anclas.length === 2 && c.id < c.hermanoId)) {
  assert.deepEqual(base.parejas.get(c.id), base.parejas.get(c.hermanoId));
  console.log(c.id, c.hermanoId, c.anclas, base.parejas.get(c.id));
}
for (const regla of variantes) {
  const sobreMinimo = ejes.map(e => base.cobertura.filter(f => f.eje === e && f[regla] >= MINIMO_CASOS_POR_EJE).length);
  console.log(regla, sobreMinimo);
}
console.table(base.cobertura.filter(f => f.actual >= MINIMO_CASOS_POR_EJE && f.ambas < MINIMO_CASOS_POR_EJE));
console.table(base.desalojo.map(({fuera, filas}) => ({
  fuera, conValor:filas.filter(f => f.valor !== undefined).length, ceros:filas.filter(f => f.valor === 0).length,
  minimoD06:filas.filter(f => f.distintos >= MINIMO_CASOS_POR_EJE).length,
})));
