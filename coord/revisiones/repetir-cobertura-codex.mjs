// X-205. Datos sintéticos. ¿Se mantiene el empate al repetir todas las decisiones
// si una escena tiene dos respaldos y otra carece de postura en una propuesta?
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { calcular, decisionesDe, VERSION_MOTOR } from '../../core/src/index.ts';
import { ArchivoCasos, ArchivoEnunciados, ArchivoPosiciones, Registro } from '../../data/schemas/contrato.ts';
import { comprobarIntegridad } from '../../data/schemas/integridad.ts';

const dato = n => JSON.parse(readFileSync(new URL('../../data/ejemplo/' + n + '.json', import.meta.url)));
const ejes = dato('ejes'), casos = dato('casos'), modelo = dato('registro');
const enunciados = dato('enunciados');
enunciados.enunciados.push({...enunciados.enunciados[1], id:'EN010', texto:'Abrir la biblioteca los viernes por la noche.'});
ArchivoEnunciados.parse(enunciados);
const originales = casos.casos.filter(c => ejes.ejes.find(e => e.id === c.ejeId).uso === 'comparable');
originales.find(c => c.id === 'CA-002').anclas = ['EN010'];
for (const c of originales) {
  delete c.variantes;
  const id = c.id.replace('CA-0', 'CA-1');
  c.hermanoId = id;
  casos.casos.push({...c, id, hermanoId:c.id, expres:false,
    opciones:c.opciones.map(o => ({...o, id:o.id.replace(c.id,id)}))});
}
ArchivoCasos.parse(casos);
const todos = casos.casos.filter(c => c.hermanoId);
const grupos = decisionesDe(casos.casos);
assert.equal(todos.length, 18);
assert.equal(new Set(todos.map(c => grupos.get(c.id))).size, 9);

function ensayo(cercana, signo, control) {
  const posiciones = dato('posiciones');
  const candidaturas = {enunciados, posiciones, candidaturas:dato('candidaturas'), referencia:dato('legislatura').referencia};
  // Tres propuestas documentadas, con el mismo número de fuentes y valores simétricos.
  // La cuarta conserva sus dos posturas. El control aporta la declaración que falta.
  for (const id of ['ALFA','BETA','GAMMA']) {
    const filas = posiciones.posiciones.filter(p => p.candidaturaId === id && p.canal === 'programa');
    assert.equal(filas.length, 9);
    if (control || id !== cercana) {
      const extra = {...filas[1], enunciadoId:'EN010', cita:{...filas[1].cita, localizador:'p. 20'}};
      posiciones.posiciones.push(extra);
      filas.push(extra);
    }
    for (const p of filas) {
      const e = enunciados.enunciados.find(e => e.id === p.enunciadoId);
      p.valor = (id === cercana ? 2 : -2) * signo * e.direccion;
      p.cita = {...p.cita, cita:'Declaración inventada ' + e.id};
    }
  }
  ArchivoPosiciones.parse(posiciones);
  assert.deepEqual(comprobarIntegridad({casos,ejes,...candidaturas}), []);
  return [originales, todos].map(lista => {
    const respuestas = lista.map(c => ({tipo:'opcion', casoId:c.id, casoVersion:c.version,
      opcionId:c.opciones.find(o => o.valor.principal === signo * 2).id}));
    const registro = Registro.parse({...modelo, importancias:{}, situaciones:[], respuestas});
    const r = calcular({casos, ejes, registro, candidaturas}).comparacion;
    const c = r.candidaturas.find(x => x.candidaturaId === cercana);
    const d = c.coberturaPorEje.find(e => e.ejeId === 'D01');
    return {respuestas:lista.length, casosEnD01:d.casos, respaldados:d.conRespaldo, apta:c.apta,
      coincidencia:c.coincidencia, empate:r.empate, propuestas:r.empatadas.length};
  });
}
console.log('Motor', VERSION_MOTOR);
for (const control of [false,true]) {
  const base = ensayo('ALFA', 1, control);
  for (const id of ['ALFA','BETA','GAMMA']) for (const signo of [1,-1]) {
    assert.deepEqual(ensayo(id, signo, control), base);
  }
  console.log(control ? 'Con postura en las nueve decisiones' : 'Sin postura en CA-002 ni CA-102');
  console.table(base);
}
