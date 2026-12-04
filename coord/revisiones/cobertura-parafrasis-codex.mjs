// X-205. Solo las clases de equivalencia del acta. El banco y las posturas quedan intactos.
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { CANALES_DECLARADO, MINIMO_CASOS_POR_EJE, decisionesDe } from '../../core/src/index.ts';
import { casosConRespaldoDistinto, respaldosPorCaso, valoresPorCaso } from '../../core/src/comparacion.ts';

const rev = '8821308734d0aeb619b44ebb65c4d14a4b2fe94d';
const git = (...args) => execFileSync('git', args, {encoding:'utf8', maxBuffer:8_000_000});
assert.equal(git('diff','--name-only',rev,'--','core/src'), '', 'Usar el mismo motor que el acta.');
const leer = f => git('show', rev + ':' + f);
const dato = n => JSON.parse(leer('data/' + n + '.json'));
const ids = dato('legislatura').referencia;
const ejes = dato('ejes').ejes.filter(e => e.uso === 'comparable').map(e => e.id);
const casos = ejes.flatMap(e => JSON.parse(leer('content/casos/borrador/ola1-' + e + '.json')).casos);
const decisiones = decisionesDe(casos);
const opciones = {canales:CANALES_DECLARADO,soloValidadas:false};
const enunciados = dato('enunciados').enunciados;
const posiciones = dato('posiciones').posiciones;
const anclas = enunciados.filter(e => ejes.includes(e.ejeId)).map(e => ({id:e.id, ejeId:e.ejeId, anclas:[e.id]}));
const filas = leer('coord/revisiones/2026-12-04-parafrasis-revisor.md').split(/\r?\n/).filter(l => /^\| \d+ \|/.test(l));
const pares = filas.map(l => {
  const c = l.split('|').map(x => x.trim());
  return {id:c[2], anclas:c[4].split(' / '), tipo:c.at(-3)};
});
assert.equal(pares.filter(p => p.tipo === 'paráfrasis').length,26);
assert.equal(pares.filter(p => p.tipo === 'dudosa').length,15);

function ensayo(permitir, renombrar, invertir) {
  const pp = posiciones.map(p => ({...p, candidaturaId:renombrar(p.candidaturaId)}));
  const red = respaldosPorCaso([...casos, ...anclas], enunciados, pp, opciones);
  const unir = pares.filter(p => permitir.includes(p.tipo));
  const salida = [];
  for (const id of ids) {
    const filas = red.get(renombrar(id));
    // El motor ya funde las citas idénticas. Unir sus representantes por transitividad.
    const marca = new Map();
    const raiz = k => marca.has(k) ? raiz(marca.get(k)) : k;
    for (const par of invertir ? unir.toReversed() : unir) {
      if (par.id !== id) continue;
      const [a,b] = par.anclas.map(k => raiz(filas.get(k)[0]));
      if (a !== b) marca.set(a,b);
    }
    for (const eje of ejes) {
      const grupos = new Map();
      const porCaso = casos.filter(c => c.ejeId === eje).map(c => {
        const claves = (filas?.get(c.id) ?? []).map(raiz);
        const decision = decisiones.get(c.id);
        grupos.set(decision, [...new Set([...(grupos.get(decision) ?? []), ...claves])]);
        return [...new Set(claves)];
      });
      salida.push({id, eje, caso:casosConRespaldoDistinto(porCaso), decision:casosConRespaldoDistinto([...grupos.values()])});
    }
  }
  return salida;
}
const cambiar = new Map(ids.map((id,i) => [id,ids.at(-1-i)]));
let base;
for (const reglas of [[],['paráfrasis'],['paráfrasis','dudosa']]) {
  const tabla = ensayo(reglas, id => id, false);
  assert.deepEqual(ensayo(reglas, id => cambiar.get(id) ?? id, true),tabla);
  base ??= tabla;
  console.log(reglas.join(' + ') || 'Actual');
  for (const unidad of ['caso','decision']) {
    console.log(unidad,ejes.map(e => tabla.filter(f => f.eje === e && f[unidad] >= MINIMO_CASOS_POR_EJE).length));
  }
  tabla.forEach((f,i) => {
    if (base[i].caso !== f.caso || base[i].decision !== f.decision) console.log(base[i], '→', f);
  });
}
// El conflicto de signo puede existir incluso sin unir las citas.
const v = valoresPorCaso([...casos, ...anclas], enunciados, posiciones, opciones);
for (const id of ids) for (const c of casos) {
  const puntos = c.anclas.map(k => v.get(id)?.get(k)).filter(x => x !== undefined);
  if (Math.min(...puntos) < 0 && Math.max(...puntos) > 0) console.log('Signos opuestos',id,c.id,puntos,v.get(id).get(c.id));
}
