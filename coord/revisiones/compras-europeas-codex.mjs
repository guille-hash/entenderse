// X-205. Contrastar en memoria CA-047/048 con las otras cuatro respuestas de D08.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { calcular, decisionesDe, redactarInforme, textosPorId } from '../../core/src/index.ts';
import { comprobarBanco } from '../../factory/banco.ts';

const rev = '8821308734d0aeb619b44ebb65c4d14a4b2fe94d';
const git = (...args) => execFileSync('git', args, {encoding:'utf8', maxBuffer:16_000_000});
assert.equal(git('diff', '--name-only', rev, '--', 'core/src', 'factory/banco.ts'), '', 'Usar el código del acta.');
const leer = ruta => JSON.parse(git('show', rev + ':' + ruta + '.json'));
const ejes = leer('data/ejes');
const archivos = ejes.ejes.filter(e => e.id !== 'D11').map(e => leer('content/casos/borrador/ola1-' + e.id));
const antes = {meta:archivos[0].meta, casos:archivos.flatMap(a => a.casos)};
const eje = ejes.ejes.find(e => e.id === 'D08');
const seis = antes.casos.filter(c => c.ejeId === eje.id);
const par = seis.slice(-2);
assert.deepEqual(par.map(c => c.id), ['CA-047','CA-048']);
assert.equal(eje.uso, 'personal');
assert.equal(new Set(decisionesDe(par).values()).size, 2);
const despues = {...antes, casos:antes.casos.filter(c => !par.includes(c))};
const datos = {candidaturas:leer('data/candidaturas'), posiciones:leer('data/posiciones'),
  enunciados:leer('data/enunciados'), referencia:leer('data/legislatura').referencia};
const anclas = new Map(datos.enunciados.enunciados.map(e => [e.id,e]));
const expres = banco => banco.casos.filter(c => c.expres);
assert.deepEqual(expres(antes), expres(despues));
assert.deepEqual(comprobarBanco([despues], ejes, anclas), []);
console.log('Banco sin la pareja', despues.casos.length, 'Exprés', expres(despues).length);

const textos = textosPorId(leer('content/textos/informe'), 'es');
const registro = respuestas => ({meta:{...antes.meta,tipo:'registro',datosDeEjemplo:true},
  bancoVersion:antes.meta.version,idioma:'es',importancias:{},situaciones:[],respuestas});
const responder = (c, o) => ({tipo:'opcion', casoId:c.id, casoVersion:c.version, opcionId:o.id});
function* perfiles(casos) {
  if (!casos.length) { yield []; return; }
  const [c, ...resto] = casos;
  for (const o of c.opciones) for (const cola of perfiles(resto)) yield [responder(c, o), ...cola];
}
const invertido = structuredClone({ejes, casos:antes});
const polos = invertido.ejes.ejes.find(e => e.id === eje.id).polos;
[polos.menos2, polos.mas2] = [polos.mas2, polos.menos2];
for (const c of invertido.casos.casos.filter(c => c.ejeId === eje.id)) {
  for (const o of c.opciones) o.valor.principal *= -1;
}
function medir(respuestas, banco = {ejes, casos:antes}) {
  const entrada = {...banco, registro:registro(respuestas)};
  const resultado = calcular(entrada);
  const {firmeza, frase, define} = redactarInforme({...entrada, resultado, textos,
    versionDatos:antes.meta.version, fechaDatos:antes.meta.fecha});
  const {valor} = resultado.ejes.find(e => e.ejeId === eje.id);
  const {juicio} = firmeza.find(j => j.ejeId === eje.id);
  return {valor, firme:juicio === 'define', frase, define};
}

const parejas = Array.from(perfiles(par));
let firmes = 0;
for (const respuestas of parejas) {
  const a = medir(respuestas);
  const b = medir(respuestas, invertido);
  assert.equal(a.valor + b.valor, 0);
  assert.deepEqual(a.frase, b.frase);
  assert.deepEqual(a.define, b.define);
  if (a.firme) firmes++;
  if (respuestas.map(r => r.opcionId.at(-1)).join('') === 'dc') console.log('CA-047-d y CA-048-c', a.frase.texto);
}
console.log('Pareja sola', firmes, 'firmes de', parejas.length);

const cuenta = {perfiles:0, cambiaPunto:0, cruzaCentro:0, firmeConSeis:0, firmeConCuatro:0, soloConSeis:0, soloConCuatro:0};
for (const cuatro of perfiles(seis.slice(0,4))) {
  const b = medir(cuatro, {ejes, casos:despues});
  assert.deepEqual(b, medir(cuatro));
  for (const pareja of parejas) {
    const a = medir(cuatro.concat(pareja));
    cuenta.perfiles++;
    if (a.valor !== b.valor) cuenta.cambiaPunto++;
    if (a.valor * b.valor < 0) cuenta.cruzaCentro++;
    if (a.firme) cuenta.firmeConSeis++;
    if (b.firme) cuenta.firmeConCuatro++;
    if (a.firme && !b.firme) cuenta.soloConSeis++;
    if (b.firme && !a.firme) cuenta.soloConCuatro++;
  }
}
console.log(cuenta);

for (const opcion of [0,3]) {
  const comparar = casos => calcular({casos,ejes,candidaturas:datos,
    registro:registro(casos.casos.map(c => responder(c, c.opciones[opcion])))}).comparacion;
  const antesDeQuitar = comparar(antes);
  assert.deepEqual(comparar(despues), antesDeQuitar);
  assert.equal(antesDeQuitar.candidaturas.filter(c => c.apta).length, 0);
}
console.log('Comparación idéntica en ambos extremos, sin porcentajes.');
