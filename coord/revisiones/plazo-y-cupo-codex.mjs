// X-205. Solo mide respaldos de D04. No introduce posturas ni calcula afinidades.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { calcular, CANALES_DECLARADO, casosConRespaldoDistinto, decisionesDe, MINIMO_CASOS_POR_EJE } from '../../core/src/index.ts';
import { respaldosPorCaso, valoresPorCaso } from '../../core/src/comparacion.ts';
import { Enunciado } from '../../data/schemas/contrato.ts';
import { comprobarBanco } from '../../factory/banco.ts';

const rev = '8821308734d0aeb619b44ebb65c4d14a4b2fe94d';
const git = (...args) => execFileSync('git', args, {encoding:'utf8', maxBuffer:16_000_000});
assert.equal(git('diff', '--name-only', rev, '--', 'core/src', 'factory/banco.ts', 'data/schemas/contrato.ts'), '', 'Usar el código del acta.');
const leer = ruta => JSON.parse(git('show', rev + ':' + ruta + '.json'));
const ids = leer('data/legislatura').referencia;
const {enunciados} = leer('data/enunciados');
const {posiciones} = leer('data/posiciones');
const {casos} = leer('content/casos/borrador/ola1-D04');
const decisiones = decisionesDe(casos);
const pares = casos.filter(c => c.id < c.hermanoId);
assert.equal(pares.length, 3);
assert.equal(new Set(decisiones.values()).size, pares.length);
for (const c of pares) assert.equal(decisiones.get(c.id), decisiones.get(c.hermanoId));

const variantes = [[], ['AF038'], ['AF098'], ['AF041'], ['AF035'], ['AF038', 'AF035']];
function medir(fuera, espejo) {
  const nombre = id => espejo ? ids.at(-1 - ids.indexOf(id)) : id;
  const pp = posiciones.filter(p => ids.includes(p.candidaturaId) && !fuera.includes(p.enunciadoId))
    .map(p => ({...p, candidaturaId:nombre(p.candidaturaId)}));
  const escenas = espejo ? casos.toReversed().map(c => ({...c, anclas:c.anclas.toReversed()})) : casos;
  const args = [escenas, enunciados, pp, {canales:CANALES_DECLARADO, soloValidadas:false}];
  const valores = valoresPorCaso(...args);
  const red = respaldosPorCaso(...args);
  return ids.map(id => {
    const valor = clave => valores.get(nombre(id))?.get(clave);
    const respaldo = clave => red.get(nombre(id))?.get(clave) ?? [];
    for (const c of pares) {
      assert.equal(valor(c.id), valor(c.hermanoId));
      assert.deepEqual(respaldo(c.id), respaldo(c.hermanoId));
    }
    const contar = grupo => casosConRespaldoDistinto(grupo.map(c => respaldo(c.id)));
    return {id, plazo:valor('CA-019'), vivienda:valor('CA-021'), taller:valor('CA-023'),
      escenas:contar(escenas), decisiones:contar(pares)};
  });
}

console.table(variantes.map(fuera => {
  const filas = medir(fuera, false);
  assert.deepEqual(medir(fuera, true), filas);
  const conValor = k => filas.filter(f => f[k] !== undefined).length;
  const minimo = k => filas.filter(f => f[k] >= MINIMO_CASOS_POR_EJE).length;
  if (!fuera.length) console.table(filas);
  return {fuera:fuera.join(' y '), plazo:conValor('plazo'), vivienda:conValor('vivienda'),
    taller:conValor('taller'), minimoPorEscena:minimo('escenas'), minimoPorDecision:minimo('decisiones'),
    viviendaYTaller:filas.filter(f => f.vivienda !== undefined && f.taller !== undefined).length};
}));

const inventario = leer('data/medidas').medidas.filter(m => ids.includes(m.candidaturaId));
const pasajes = inventario.filter(m =>
  /arraigo|arrelament|regulari[zt]|extranjer|estranger|estranxeir|sociolaboral|autorizaci.n de (trabajo|residencia)/iu.test(m.resumen));
console.log(pasajes.length, 'resúmenes con coincidencias entre', inventario.length);
if (process.argv.includes('--resumenes')) for (const m of pasajes) console.log(m.id, m.resumen);

// Solución provisional para C-204. Un enunciado específico sin ninguna posición.
// El identificador es ficticio y solo existe en memoria. En el catálogo harían falta fuentes.
const temporal = Enunciado.parse({id:'EN999', ejeId:'D04', temaId:'T05', direccion:1, origen:'nuevo', fuentes:[],
  texto:'Acortar la permanencia previa exigida para solicitar el arraigo sociolaboral.'});
assert(!enunciados.some(e => e.id === temporal.id) && !posiciones.some(p => p.enunciadoId === temporal.id));
const ejes = leer('data/ejes');
const archivos = ejes.ejes.filter(e => e.id !== 'D11').map(e => leer('content/casos/borrador/ola1-' + e.id));
const antes = {meta:archivos[0].meta, casos:archivos.flatMap(a => a.casos)};
const pareja = casos.filter(c => c.anclas.includes('AF038'));
assert.deepEqual(pareja.map(c => c.id), ['CA-019', 'CA-020']);
const despues = {...antes, casos:antes.casos.map(c => pareja.some(x => x.id === c.id) ? {...c, anclas:[temporal.id]} : c)};
const ee = enunciados.concat(temporal);
assert.deepEqual(comprobarBanco([despues], ejes, new Map(ee.map(e => [e.id, e]))), []);
const puntos = valoresPorCaso(despues.casos, ee, posiciones, {canales:CANALES_DECLARADO, soloValidadas:false});
for (const id of ids) for (const c of pareja) assert(!puntos.get(id)?.has(c.id));
const registro = leer('data/ejemplo/registro');
let mapas = 0;
for (const a of pareja[0].opciones) for (const b of pareja[1].opciones) {
  registro.respuestas = [a, b].map((o, i) => ({tipo:'opcion', casoId:pareja[i].id, casoVersion:pareja[i].version, opcionId:o.id}));
  const mapa = banco => calcular({ejes, casos:banco, registro}).ejes;
  assert.deepEqual(mapa(despues), mapa(antes));
  mapas++;
}
console.log('Enunciado de prueba sin posturas. Casos comprobados:', despues.casos.length, 'Mapas iguales:', mapas);
