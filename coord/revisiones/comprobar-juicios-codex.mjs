// CC-005. Con el motor del #99. Solo datos inventados del pueblo.
import assert from 'node:assert/strict';
import {calcular, redactarInforme, textosPorId, NIVEL, REMUESTREOS} from '../../core/src/index.ts';
import {decisionesDe, posicionPorDecisiones} from '../../core/src/posicion.ts';
import {ArchivoCasos} from '../../data/schemas/contrato.ts';
import {comprobarIntegridad} from '../../data/schemas/integridad.ts';
import original from '../../data/ejemplo/casos.json' with {type:'json'};
import ejes from '../../data/ejemplo/ejes.json' with {type:'json'};
import base from '../../data/ejemplo/registro.json' with {type:'json'};
import catalogo from '../../content/textos/informe.json' with {type:'json'};

const casos = structuredClone(original);
const textos = textosPorId(catalogo, 'es');
for (const c of casos.casos.slice(0, 2)) c.decisionId = 'HORARIO';
const opcion = (id, letra) => ({
  tipo:'opcion', casoId:id, casoVersion:casos.casos.find(c => c.id === id).version, opcionId:id + '-' + letra,
});
function medir(respuestas, ejeId = 'D01') {
  const entrada = {casos, ejes, registro:{...base, respuestas}};
  const resultado = calcular(entrada);
  const informe = redactarInforme({...entrada, resultado, textos, versionDatos:casos.meta.version, fechaDatos:casos.meta.fecha});
  return {
    mapa: resultado.ejes.find(p => p.ejeId === ejeId),
    grupo: posicionPorDecisiones(ejeId, respuestas, new Map(casos.casos.map(c => [c.id, c])),
      decisionesDe(casos.casos), {semilla:resultado.semilla, nivel:NIVEL, remuestreos:REMUESTREOS}),
    juicio: informe.firmeza.find(j => j.ejeId === ejeId),
    define: informe.define.lineas.some(l => l.id === 'define-' + ejeId),
  };
}
const parcial = ['D02', 'D03'].map(e => medir([opcion('CA-006','b')], e));
for (const {mapa, juicio} of parcial) console.log(mapa.ejeId, mapa.respuestas, juicio);
const horarios = letras => medir([...letras].map((l, i) => opcion(casos.casos[i].id, l)));
for (const letras of ['dd', 'bdc', 'cab']) console.log(letras, horarios(letras));
const llega = ([a,b]) => a <= 0 && b >= 0;
const soloMapa = [];
const soloGrupo = [];
const juicios = {};
for (const a of 'abcd') for (const b of 'abcd') for (const c of 'abcd') {
  const perfil = a+b+c;
  const {mapa, grupo, juicio, define} = horarios(perfil);
  assert.equal(juicio.decisiones, 2);
  assert.equal(juicio.agrupadas, true);
  const m = llega(mapa.intervalo);
  const g = llega(grupo.intervalo);
  if (m && !g) soloMapa.push(perfil);
  if (!m && g) soloGrupo.push(perfil);
  assert.equal(define, !m && !g && Math.sign(mapa.valor) === Math.sign(grupo.valor));
  const cifras = m ? mapa : grupo;
  assert.equal(juicio.segun, m ? 'mapa' : 'decisiones');
  assert.equal(juicio.medida, 'margen');
  assert.deepEqual([juicio.valor, juicio.intervalo], [cifras.valor, cifras.intervalo]);
  if (m) assert.equal(juicio.juicio, 'centro-mapa');
  juicios[juicio.juicio] = (juicios[juicio.juicio] ?? 0) + 1;
}
console.log({soloMapa, soloGrupo, juicios});

// El contrato permite una decisión en más de dos escenas. Grupo de 18 y seis
// casos sueltos. No es la ola 1. Los dos márgenes excluyen el centro en lados opuestos.
casos.casos = Array.from({length:24}, (_, i) => {
  const c = structuredClone(original.casos[2]);
  const id = 'CA-' + (101 + i);
  for (const o of c.opciones) o.id = o.id.replace(c.id, id);
  c.id = id;
  if (i < 18) c.decisionId = 'HORARIO';
  else c.pregunta = 'Horario ' + (i - 17) + '. ' + c.pregunta;
  return c;
});
ArchivoCasos.parse(casos);
assert.deepEqual(comprobarIntegridad({casos, ejes}), []);
for (const [a,b] of [['d','a'], ['a','d']]) {
  const {mapa, juicio, define} = horarios(a.repeat(18) + b.repeat(6));
  console.log(mapa.intervalo, juicio.intervalo, juicio.juicio);
  assert.equal(juicio.decisiones, 7);
  assert.equal(juicio.juicio, 'cambia-de-lado');
  assert.equal(juicio.segun, 'decisiones');
  assert.ok(!llega(mapa.intervalo) && !llega(juicio.intervalo));
  assert.ok(mapa.valor * juicio.valor < 0 && !define);
}
assert.deepEqual(parcial.map(p => p.juicio.decisiones), [1, 1]);
