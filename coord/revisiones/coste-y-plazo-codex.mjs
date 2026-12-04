// X-205. Solo lectura de datos públicos. La alternativa es un ejercicio ficticio para el panel.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { ArchivoCasos, Enunciado } from '../../data/schemas/contrato.ts';
import { calcular, CANALES_DECLARADO, decisionesDe, redactarInforme, textosPorId } from '../../core/src/index.ts';
import { valoresPorCaso } from '../../core/src/comparacion.ts';
import { comprobarBanco } from '../../factory/banco.ts';
import { comprobarVetados, textosDeCasos } from '../../factory/vetados.ts';
import { leerBorrador } from '../../tests/e2e/leer-borrador.mjs';
import { visorParejas } from '../../tests/e2e/visor-parejas.mjs';

const rev = '8821308734d0aeb619b44ebb65c4d14a4b2fe94d';
const git = (...args) => execFileSync('git', args, {encoding:'utf8', maxBuffer:16_000_000});
assert.equal(git('diff', '--name-only', rev, '--', 'core/src', 'factory/banco.ts', 'factory/vetados.ts', 'data/schemas'), '');
const leer = ruta => JSON.parse(git('show', rev + ':' + ruta + '.json'));
const {casos, enunciados} = leerBorrador(rev);
const {meta} = leer('content/casos/borrador/ola1-D09');
const ejes = leer('data/ejes');
const eje = ejes.ejes.find(e => e.id === 'D09');
assert.equal(eje.uso, 'personal');
const datos = {candidaturas:leer('data/candidaturas'), posiciones:leer('data/posiciones'),
  enunciados:leer('data/enunciados'), referencia:leer('data/legislatura').referencia};
const originales = casos.filter(c => c.ejeId === eje.id);
const expres = casos => casos.filter(c => c.expres);
assert.deepEqual(expres(originales).map(c => c.id), ['CA-050','CA-051']);

// Las cifras y sus efectos solo existen en el supuesto. Se mantienen entre perspectivas.
const propuestas = [
  {
    id:'BUS', temaId:'T15', pregunta:'¿Cuántos autobuses cambiarías este año?',
    comun:'Imagina una línea con tres autobuses diésel. Cada cambio a eléctrico reduce las emisiones. Adelantarlo un año cuesta al ayuntamiento 10.000 euros extra por autobús. Los que queden se cambian el año que viene.',
    escenas:['A una vecina le preocupa cuánto dinero quedará para arreglar las paradas.',
      'A un vecino le preocupa cuánto tiempo seguirán las emisiones de la línea.'],
    opciones:[
      ['Ninguno este año, sin gasto extra.', 'Queda más dinero para otras mejoras.', 'Aunque tres seguirán con diésel un año más.'],
      ['Uno ahora, por 10.000 euros extra.', 'Se empieza por el menor gasto adicional.', 'Aunque dos seguirán con diésel un año más.'],
      ['Dos ahora, por 20.000 euros extra.', 'Solo uno seguirá con diésel un año más.', 'Aunque queda menos dinero para otras mejoras.'],
      ['Tres ahora, por 30.000 euros extra.', 'Toda la línea deja el diésel este año.', 'Aunque es la opción que más dinero requiere.'],
    ],
    enunciado:'Gastar más dinero municipal para adelantar el cambio a autobuses eléctricos.',
  },
  {
    id:'TEJADO', temaId:'T10', pregunta:'¿Cuándo pondrías en marcha los paneles?',
    comun:'Imagina que una comunidad va a poner paneles solares en su tejado. Las cuatro ofertas reducen las emisiones desde el primer día de uso. El coste total por vivienda ya descuenta el ahorro de luz.',
    escenas:['Un vecino hace cuentas para llegar a fin de mes cuando toque pagar.',
      'Una vecina cuenta los meses que faltan para que bajen las emisiones del edificio.'],
    opciones:[
      ['En cuatro años, por 400 euros.', 'Es el gasto más bajo para cada vivienda.', 'Aunque las emisiones tardarán más en bajar.'],
      ['En tres años, por 500 euros.', 'Se gana un año por 100 euros más.', 'Aunque la reducción tarda tres años en llegar.'],
      ['En dos años, por 600 euros.', 'Se reduce a la mitad la espera más larga.', 'Aunque cada vivienda aporta 200 euros extra.'],
      ['En un año, por 700 euros.', 'Es la forma más rápida de reducir las emisiones.', 'Aunque cada vivienda paga el precio más alto.'],
    ],
    enunciado:'Pagar más por vivienda para adelantar la instalación de paneles solares en un tejado común.',
  },
];

const procedencia = {codificacion:'ia', modelos:['Codex'], validacion:{estado:'pendiente'}};
const contexto = propuestas.map(p => Enunciado.parse({id:'EN-' + p.id, texto:p.enunciado,
  temaId:p.temaId, ejeId:eje.id, direccion:1, aptoProyeccion:false, origen:'nuevo', fuentes:[], procedencia}));
const nuevos = propuestas.flatMap((p, i) => p.escenas.map((escena, j) => {
  const numero = 901 + 2 * i;
  const id = 'CA-' + (numero + j);
  return {id, version:1, ola:1, ejeId:eje.id, temaId:p.temaId, expres:i !== j,
    hermanoId:'CA-' + (numero + 1 - j), decisionId:'D09-' + p.id, procedencia,
    escena:p.comun + ' ' + escena, pregunta:p.pregunta, anclas:[contexto[i].id],
    porQueMide:'Las cuatro ofertas hacen explícito el coste de reducir antes las emisiones.',
    riesgoSesgo:'La cantidad elegida y quién paga pueden determinar la respuesta.',
    opciones:p.opciones.map(([texto, razon, precio], k) => ({id:id + '-' + 'abcd'[k],
      texto, razon, precio, valor:{principal:[-2,-1,1,2][k]}}))};
}));
const variante = ArchivoCasos.parse({meta:{...meta, datosDeEjemplo:true, generadoPor:'Ensayo X-205'},
  casos:[...casos.filter(c => c.ejeId !== eje.id), ...nuevos]});
const anclas = new Map([...enunciados, ...contexto].map(e => [e.id, e]));
assert.equal(anclas.size, enunciados.length + 2);
assert.deepEqual(comprobarBanco([variante], ejes, anclas), []);
assert.deepEqual(comprobarVetados(leer('content/terminos-vetados'), textosDeCasos(variante)), []);
console.log('Casos y exprés', variante.casos.length, expres(variante.casos).length);

const textos = textosPorId(leer('content/textos/informe'), 'es');
const registro = (seleccion, letras) => ({meta:{...meta,tipo:'registro',datosDeEjemplo:true},
  bancoVersion:meta.version,idioma:'es',importancias:{},situaciones:[],
  respuestas:seleccion.map((c,i) => ({tipo:'opcion',casoId:c.id,casoVersion:c.version,opcionId:c.id+'-'+letras[i]}))});
function medir(entrada) {
  const resultado = calcular(entrada);
  const {frase, firmeza} = redactarInforme({...entrada, resultado, textos,
    versionDatos:meta.version, fechaDatos:meta.fecha});
  return {valor:resultado.ejes.find(e => e.ejeId === eje.id).valor,
    juicio:firmeza.find(f => f.ejeId === eje.id).juicio, frase:frase.texto};
}
for (const grupo of [originales,nuevos]) {
  const banco = {ejes, casos:{meta, casos:grupo}};
  const espejo = structuredClone(banco);
  const polos = espejo.ejes.ejes.find(e => e.id === eje.id).polos;
  [polos.menos2, polos.mas2] = [polos.mas2, polos.menos2];
  for (const c of espejo.casos.casos) for (const o of c.opciones.reverse()) o.valor.principal *= -1;
  const firmes = [];
  for (const a of 'abcd') for (const b of 'abcd') {
    const r = registro(expres(grupo), a+b);
    const m = medir({...banco,registro:r});
    const inversa = medir({...espejo,registro:r});
    assert.equal(m.valor + inversa.valor, 0);
    assert.equal(m.juicio, inversa.juicio);
    assert.equal(m.frase, inversa.frase);
    if (m.juicio === 'define') firmes.push(a+b);
    if (grupo === originales && ['bb','cc'].includes(a+b)) console.log(a+b, m);
    if (grupo === nuevos) {
      const completa = medir({...banco,registro:registro(grupo,a+a+b+b)});
      assert.equal(completa.valor, m.valor);
      assert.equal(completa.juicio, m.juicio);
      for (const par of [grupo.slice(0,2),grupo.slice(2)]) {
        assert.notEqual(medir({...banco,registro:registro(par,a+b)}).juicio, 'define');
      }
    }
  }
  console.log(grupo[0].id, new Set(decisionesDe(grupo).values()).size, 'decisiones. Firmes', firmes);
}

const opciones = {canales:CANALES_DECLARADO, soloValidadas:false};
const posiciones = datos.posiciones.posiciones;
const proyectadas = valoresPorCaso(originales, enunciados, posiciones, opciones);
console.log('CA-051, incluyendo pendientes', [...proyectadas].filter(([,p]) => p.has('CA-051'))
  .map(([id,p]) => [id,p.get('CA-051'),datos.referencia.includes(id)]));
// Separar la corrección de las atribuciones de la revisión de las preguntas.
const sinProyectar = enunciados.map(e => e.id === 'AF101' ? {...e, aptoProyeccion:false} : e);
assert.deepEqual(comprobarBanco([{meta,casos}], ejes, new Map(sinProyectar.map(e => [e.id,e]))), []);
const conLimite = valoresPorCaso(casos, sinProyectar, posiciones, opciones);
const sinLimite = valoresPorCaso(casos, enunciados, posiciones, opciones);
for (const lista of sinLimite.values()) lista.delete('CA-051');
assert.deepEqual(conLimite, sinLimite);
assert([...conLimite.values()].every(lista => !lista.has('CA-051')));
const entrada = {ejes, casos:{meta,casos}, registro:registro(expres(originales),'bb')};
assert.deepEqual(medir({...entrada,candidaturas:datos}), medir({...entrada,candidaturas:{
  ...datos,enunciados:{...datos.enunciados,enunciados:sinProyectar}}}));
const excluidas = posiciones.filter(p => datos.referencia.includes(p.candidaturaId)
  && opciones.canales.includes(p.canal) && p.valor !== null && p.procedencia.validacion.estado !== 'rechazada'
  && anclas.get(p.enunciadoId).aptoProyeccion === false);
console.log('Declaraciones excluidas en las listas de referencia', excluidas.length, new Set(excluidas.map(p => p.enunciadoId)).size);
const ampliados = {...datos, enunciados:{...datos.enunciados, enunciados:[...anclas.values()]}};
assert([...valoresPorCaso(nuevos, ampliados.enunciados.enunciados, posiciones, opciones).values()].every(m => !m.size));
for (const letra of 'ad') {
  const comparar = (casos,candidaturas) => calcular({casos,ejes,candidaturas,
    registro:registro(casos.casos,letra.repeat(casos.casos.length))}).comparacion;
  const antes = comparar({meta,casos},datos);
  assert.deepEqual(comparar(variante,ampliados), antes);
  assert.equal(antes.candidaturas.filter(c => c.apta).length, 0);
}
if (process.argv.includes('--visor')) {
  const carpeta = 'test-results/lectura';
  mkdirSync(carpeta, {recursive:true});
  const html = visorParejas({ejes:[eje], temas:ejes.temas, casos:nuevos, enunciados:contexto}, '01a2b3c4');
  writeFileSync(carpeta + '/coste-y-plazo.html', html);
}
