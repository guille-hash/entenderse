// X-205. Ensayo con todas las respuestas cerradas de D06 en el borrador público.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { calcular, decisionesDe, redactarInforme, textosPorId } from '../../core/src/index.ts';
import { comprobarBanco } from '../../factory/banco.ts';
import { leerBorrador } from '../../tests/e2e/leer-borrador.mjs';

const rev = '8821308734d0aeb619b44ebb65c4d14a4b2fe94d';
const git = (...args) => execFileSync('git', args, {encoding:'utf8', maxBuffer:16_000_000});
assert.equal(git('diff', '--name-only', rev, '--', 'core/src', 'factory/banco.ts', 'data/schemas'), '', 'Usar el motor del acta.');
const leer = ruta => JSON.parse(git('show', rev + ':' + ruta + '.json'));
const ejes = leer('data/ejes');
const {casos, enunciados} = leerBorrador(rev);
const anclas = new Map(enunciados.map(e => [e.id, e]));
const textos = textosPorId(leer('content/textos/informe'), 'es');
const {meta} = leer('content/casos/borrador/ola1-D06');
const banco = {ejes, casos:{meta, casos}};
const seis = casos.filter(c => c.ejeId === 'D06');
assert.equal(seis.length, 6);
assert(casos.every(c => c.opciones.every(o => !o.valor.secundario)));
for (const c of seis) assert.deepEqual(c.opciones.map(o => o.valor.principal), [-2,-1,1,2]);
const decisiones = decisionesDe(seis);
assert.equal(new Set(decisiones.values()).size, 4);
const ejemplo = {meta:{...meta, tipo:'registro', datosDeEjemplo:true}, bancoVersion:meta.version,
  idioma:'es', importancias:{}, situaciones:[]};
function medir(respuestas, esquema = banco) {
  const entrada = {...esquema, registro:{...ejemplo, respuestas}};
  const resultado = calcular(entrada);
  const {firmeza, frase} = redactarInforme({...entrada, resultado, textos,
    versionDatos:meta.version, fechaDatos:meta.fecha});
  const {valor} = resultado.ejes.find(e => e.ejeId === 'D06');
  const {juicio} = firmeza.find(e => e.ejeId === 'D06');
  assert.notEqual(juicio, 'firme-fuera'); // No hay respuestas a otros ejes.
  return {valor, firme:juicio === 'define', frase:frase.texto};
}
const espejo = structuredClone(banco);
const polos = espejo.ejes.ejes.find(e => e.id === 'D06').polos;
[polos.menos2, polos.mas2] = [polos.mas2, polos.menos2];
for (const c of espejo.casos.casos.filter(c => c.ejeId === 'D06')) {
  for (const o of c.opciones.reverse()) o.valor.principal *= -1;
}
function* perfiles([c, ...resto]) {
  if (!c) { yield []; return; }
  for (const o of c.opciones) for (const cola of perfiles(resto)) {
    yield [{tipo:'opcion', casoId:c.id, casoVersion:c.version, opcionId:o.id}, ...cola];
  }
}

// La rejilla exige hermanos de parejas distintas y escenas que favorezcan polos opuestos.
const filas = git('show', rev + ':content/casos/rejilla-ola1.md').split('\n')
  .filter(s => /^\| D06-\d \|/.test(s)).map(s => s.split('|').map(x => x.trim()));
assert.equal(filas.length, 6);
const favorece = c => {
  const fila = filas.find(f => f[1] === 'D06-' + (seis.indexOf(c) + 1));
  assert.equal(fila[5], c.pregunta);
  assert(['menos2','mas2'].includes(fila[6]));
  return fila[6];
};
const alternativas = [];
let total = 0;
for (const [i,a] of seis.entries()) for (const b of seis.slice(i + 1)) {
  total++;
  if (b.id === a.hermanoId || favorece(a) === favorece(b)) continue;
  assert.notEqual(decisiones.get(a.id), decisiones.get(b.id));
  const par = [a,b];
  const variante = casos.map(c => c.ejeId === 'D06' ? {...c, expres:par.includes(c)} : c);
  assert.deepEqual(comprobarBanco([{meta,casos:variante}], ejes, anclas), []);
  const clave = respuestas => respuestas.filter(r => r.casoId === a.id || r.casoId === b.id)
    .map(r => r.opcionId.at(-1)).join('');
  const cortas = new Map();
  for (const rr of perfiles(par)) {
    const m = medir(rr);
    const inversa = medir(rr, espejo);
    assert.equal(m.valor + inversa.valor, 0);
    assert.equal(m.firme, inversa.firme);
    assert.equal(m.frase, inversa.frase);
    cortas.set(clave(rr), m);
    if (par.every(c => c.expres) && ['bb','dd'].includes(clave(rr))) console.log(clave(rr), m);
  }
  const firmes = [...cortas.values()].filter(m => m.firme);
  const cuenta = () => ({perfiles:0, firmeExprés:0, pierdeFirmeza:0, cruza:0, opuestaFirme:0});
  const todos = cuenta(), iguales = cuenta();
  alternativas.push({id:par.map(c => c.id).join(' '), menos:firmes.filter(m => m.valor < 0).length,
    mas:firmes.filter(m => m.valor > 0).length, todos, iguales, sumar(rr, completo, coincide) {
      const antes = cortas.get(clave(rr));
      for (const n of coincide ? [todos, iguales] : [todos]) {
        n.perfiles++;
        if (!antes.firme) continue;
        n.firmeExprés++;
        if (!completo.firme) n.pierdeFirmeza++;
        if (completo.valor * antes.valor < 0) {
          n.cruza++;
          if (completo.firme) n.opuestaFirme++;
        }
      }
    }});
}
assert.equal(total, 15);
assert.equal(alternativas.length, 6);
for (const rr of perfiles(seis)) {
  const completo = medir(rr);
  const pares = rr.map(r => decisiones.get(r.casoId) + '/' + r.opcionId.at(-1));
  const coincide = new Set(pares).size === 4;
  for (const a of alternativas) a.sumar(rr, completo, coincide);
  if (rr.map(r => r.opcionId.at(-1)).join('') === 'bdbbdd') {
    assert(coincide && completo.valor === .5 && !completo.firme);
    console.log('bdbbdd', completo);
  }
}
for (const grupo of ['todos','iguales']) {
  console.log(grupo);
  console.table(alternativas.map(a => ({par:a.id, menos:a.menos, mas:a.mas, ...a[grupo]})));
}

const ids = leer('data/legislatura').referencia;
const {posiciones} = leer('data/posiciones');
for (const id of ['A-D06-07','A-D06-08','A-D06-10']) {
  const p = posiciones.filter(p => ids.includes(p.candidaturaId) && p.enunciadoId === id);
  console.log(id, anclas.get(id).texto, p.map(x => [x.canal,x.procedencia.validacion.estado,x.cita.fuenteId]));
}
const omitir = casos.filter(c => c.ejeId !== 'D06');
console.log('Sin D06', omitir.length, omitir.filter(c => c.expres).length, comprobarBanco([{meta,casos:omitir}], ejes, anclas));
