// X-205. Solo datos inventados del pueblo. No cambia el motor, los archivos ni la web.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { calcular, causaDelEmpate, decisionesDe, NIVEL, REMUESTREOS, SEMILLA, VERSION_MOTOR } from '../../core/src/index.ts';
import { ArchivoCasos, ArchivoPosiciones, Registro } from '../../data/schemas/contrato.ts';
import { comprobarIntegridad } from '../../data/schemas/integridad.ts';

const dato = n => JSON.parse(readFileSync(new URL('../../data/ejemplo/' + n + '.json', import.meta.url)));
const ejes = dato('ejes'), casos = dato('casos'), posiciones = dato('posiciones');
const candidaturas = {referencia:dato('legislatura').referencia, candidaturas:dato('candidaturas'),
  posiciones, enunciados:dato('enunciados')};
const modelo = dato('registro');
const simples = casos.casos.filter(c => ejes.ejes.some(e => e.id === c.ejeId && e.uso === 'comparable'));
assert.equal(simples.length, 9);
const gemelos = simples.map(c => {
  delete c.variantes;
  const id = c.id.replace('CA-0','CA-1');
  c.hermanoId = id;
  return {...c, id, hermanoId:c.id, expres:false,
    opciones:c.opciones.map(o => ({...o, id:o.id.replace(c.id,id)}))};
});
casos.casos.push(...gemelos);
ArchivoCasos.parse(casos);
assert.deepEqual(comprobarIntegridad({casos,ejes,...candidaturas}),[]);
const decision = decisionesDe(casos.casos);
assert.equal(new Set([...simples,...gemelos].map(c => decision.get(c.id))).size,9);

function responder(mascara, doble) {
  const respuestas = (doble ? [...simples,...gemelos] : simples).map((c,i) => {
    const valor = (mascara >> (i % 9)) & 1 ? 2 : -2;
    return {tipo:'opcion', casoId:c.id, casoVersion:c.version, opcionId:c.opciones.find(o => o.valor.principal === valor).id};
  });
  return Registro.parse({...modelo, situaciones:[], importancias:{}, respuestas});
}
function comparar(mascara, doble, semilla=SEMILLA, listas=candidaturas) {
  return calcular({casos,ejes,registro:responder(mascara,doble),candidaturas:listas},{semilla}).comparacion;
}
const cifras = r => r.candidaturas.filter(c => c.apta).map(c => [c.candidaturaId,c.coincidencia,c.puestos,
  c.coberturaPorEje.map(e => e.conRespaldo)]);
const amplitudes = r => r.candidaturas.filter(c => c.apta).map(c => c.intervalo[1] - c.intervalo[0]);
console.log({VERSION_MOTOR,SEMILLA,NIVEL,REMUESTREOS});
const cambios = {pierden:0,ganan:0,otras:0};
const amplitud = [0,0], empates = [0,0];
for (let m=0; m<512; m++) {
  const a = comparar(m,false), b = comparar(m,true);
  assert.deepEqual(cifras(a),cifras(b));
  for (const [i,r] of [a,b].entries()) {
    const valores = amplitudes(r);
    assert.equal(valores.length,3);
    empates[i] += Number(r.empate);
    amplitud[i] += valores.reduce((s,x) => s+x,0) / (512*3);
  }
  if (a.empate && !b.empate) cambios.pierden++;
  else if (!a.empate && b.empate) cambios.ganan++;
  else if (a.empatadas.join() !== b.empatadas.join()) cambios.otras++;
}
console.log({empates, amplitud, cambios});

// Perfil 12, en el orden de las preguntas: − − + + − − − − −.
const semillas = [SEMILLA,...Array.from({length:16},(_,i) => i+1)];
const cambiar = id => id === 'ALFA' ? 'GAMMA' : id === 'GAMMA' ? 'ALFA' : id;
const permutadas = structuredClone(candidaturas);
for (const p of permutadas.posiciones.posiciones) p.candidaturaId = cambiar(p.candidaturaId);
let perdidas = 0;
for (const semilla of semillas) {
  const [antes,despues] = [false,true].map(doble => {
    const a = comparar(12,doble,semilla);
    const b = comparar(12,doble,semilla,permutadas);
    assert.deepEqual(a.empatadas, b.empatadas.map(cambiar).sort());
    for (const c of a.candidaturas) {
      const inversa = b.candidaturas.find(x => x.candidaturaId === cambiar(c.candidaturaId));
      assert.deepEqual({...inversa, candidaturaId:c.candidaturaId}, c);
    }
    if (semilla === SEMILLA) {
      console.log(doble ? 'Dos escenas' : 'Una escena', a.empate ? causaDelEmpate({comparacion:a}) : 'sin empate');
      console.table(a.candidaturas.filter(c => c.apta).map(c =>
        [c.candidaturaId,c.coincidencia,...c.intervalo,c.puestos.principal,c.puestos.euclidea,c.puestos.acuerdos]));
    }
    return a;
  });
  if (antes.empate && !despues.empate) perdidas++;
}
console.log('Perfil 12, semillas que pierden el empate', perdidas, 'de', semillas.length);

// Control sin remuestreo: añadir solo un hermano en lugar de repetir todas las parejas.
function primera(respuestas) {
  const registro = {...modelo, situaciones:[], importancias:{}, respuestas};
  return calcular({casos,ejes,registro,candidaturas},{remuestreos:0}).comparacion.candidaturas
    .filter(c => c.puestos?.principal === 1).map(c => c.candidaturaId);
}
let giros = 0;
const perfiles = new Set();
for (let m=0; m<512; m++) {
  const todas = responder(m,true).respuestas;
  const unas = todas.slice(0,9);
  const a = primera(unas);
  for (const repetida of todas.slice(9)) {
    const b = primera([...unas,repetida]);
    if (a.length !== 1 || b.length !== 1 || a[0] === b[0]) continue;
    if (!giros) console.log('Primer cambio', m, repetida.casoId, a[0], b[0]);
    giros++;
    perfiles.add(m);
  }
}
console.log('Cambio de primera única en el método principal al repetir solo una', giros, 'de 4608, perfiles', perfiles.size);

// Prueba de mínimo por eje. Las tres citas de una fuente reaparecen en los otros dos ejes.
const repetidas = structuredClone(candidaturas);
const citas = new Set();
for (const p of repetidas.posiciones.posiciones) {
  if (p.candidaturaId !== 'ALFA') continue;
  const n = Number(p.enunciadoId.slice(2));
  p.cita.cita = 'Declaración ficticia ' + (1 + (n - 1) % 3);
  citas.add(p.cita.fuenteId + p.cita.cita);
}
ArchivoPosiciones.parse(repetidas.posiciones);
assert.equal(citas.size,3);
const alfa = comparar(12,false,SEMILLA,repetidas).candidaturas.find(c => c.candidaturaId === 'ALFA');
console.log('Tres citas distintas en total', {apta:alfa.apta, desglose:alfa.coberturaPorEje});
