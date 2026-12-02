// Reproduce X-106 en memoria. El argumento opcional es la carpeta privada paquete_datos.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { calcular, CANALES_VOTADO } from '../../core/src/index.ts';
import { ArchivoCasos, Registro } from '../../data/schemas/contrato.ts';
import { leerCsv } from '../../factory/migrar-29n.ts';

const leerDatos = nombre => JSON.parse(readFileSync(new URL(`../../data/${nombre}.json`, import.meta.url), 'utf8'));
const ejes = leerDatos('ejes');
const candidaturas = leerDatos('candidaturas');
const enunciados = leerDatos('enunciados');
const posiciones = leerDatos('posiciones');
const { referencia } = leerDatos('legislatura');
const bancoEjemplo = leerDatos('ejemplo/casos');
const registroEjemplo = leerDatos('ejemplo/registro');
const porId = new Map(enunciados.enunciados.map(e => [e.id, e]));
const test = enunciados.enunciados.filter(e => e.test29n).sort((a, b) => a.test29n.numero - b.test29n.numero);

// Un caso ficticio por ancla y la misma respuesta en todos. Solo interesa qué evidencias cuenta el motor.
function comparar(anclas, filas = posiciones.posiciones, listas = referencia, opciones = {}) {
  const plantilla = bancoEjemplo.casos[0];
  const casos = anclas.map((e, indice) => {
    const id = 'CA-' + String(indice + 1).padStart(3, '0');
    return {
      id, version: 1, ejeId: e.ejeId, temaId: e.temaId, anclas: [e.id],
      escena: plantilla.escena, pregunta: plantilla.pregunta,
      opciones: plantilla.opciones.map(o => ({ ...o, id: o.id.replace(plantilla.id, id) })),
      expres: false, ola: 1, procedencia: plantilla.procedencia,
    };
  });
  const registro = Registro.parse({
    meta: registroEjemplo.meta, bancoVersion: bancoEjemplo.meta.version, idioma: 'es',
    importancias: {}, situaciones: [],
    respuestas: casos.map(c => ({ tipo: 'opcion', casoId: c.id, casoVersion: c.version, opcionId: c.opciones[0].id })),
  });
  return calcular({
    ejes, registro, casos: ArchivoCasos.parse({ meta: bancoEjemplo.meta, casos }),
    candidaturas: { candidaturas, enunciados, posiciones: { ...posiciones, posiciones: filas }, referencia: listas },
  }, opciones).comparacion;
}

const resultado = comparar(test);
const aptas = comparacion => comparacion.candidaturas.filter(c => c.apta).length;
const ids = candidaturas.candidaturas.map(c => c.id).sort();
const rotacion = new Map(ids.map((id, i) => [id, ids[(i + 1) % ids.length]]));
const filasRotadas = posiciones.posiciones.map(p => ({ ...p, candidaturaId: rotacion.get(p.candidaturaId) }));
const rotada = comparar(test, filasRotadas, referencia.map(id => rotacion.get(id)));
for (const original of resultado.candidaturas) {
  const nuevoId = rotacion.get(original.candidaturaId);
  const nueva = rotada.candidaturas.find(c => c.candidaturaId === nuevoId);
  assert.ok(isDeepStrictEqual(nueva, { ...original, candidaturaId: nuevoId }), 'Una ficha cambió al rotar las etiquetas');
}
assert.equal(resultado.empate, rotada.empate);
assert.deepEqual(resultado.empatadas.map(id => rotacion.get(id)).sort(), [...rotada.empatadas].sort());

function casosComunes(ancla, lista, opciones = {}) {
  return comparar([porId.get(ancla)], posiciones.posiciones, [lista], opciones).candidaturas[0].casosComunes;
}
console.log({
  candidaturasDeReferencia: referencia.length, superanCobertura: aptas(resultado),
  etiquetasRotadas: ids.length, fichasIdenticasTrasRotar: resultado.candidaturas.length,
  casoDeVotacionEnDeclarado: casosComunes('AF067', 'EH'),
  mismoCasoEnVotado: casosComunes('AF067', 'EH', { canales: CANALES_VOTADO }),
  casoConAnclaDescartada: casosComunes('A-D06-01', 'PP'),
});

if (process.argv[2]) {
  const leerTabla = nombre => leerCsv(readFileSync(join(process.argv[2], nombre + '.csv'), 'utf8'));
  const matriz = leerTabla('posiciones');
  const clave = leerTabla('clave_test');
  const afirmaciones = leerTabla('afirmaciones');
  const par = (lista, enunciado) => JSON.stringify([lista, enunciado]);
  const parManual = fila => par(fila.candidatura === 'EH BILDU' ? 'EH' : fila.candidatura, fila.afirmacion_id);
  const sintesis = posiciones.posiciones.filter(p => p.canal === 'sintesis');
  const publicada = new Map(sintesis.map(p => [par(p.candidaturaId, p.enunciadoId), p.valor]));
  const celdasOrigen = new Set(matriz.map(parManual));
  assert.equal(celdasOrigen.size, matriz.length, 'Celda repetida en la matriz de origen');
  assert.equal(new Set(clave.map(parManual)).size, clave.length, 'Celda repetida en la clave del test');
  assert.equal(publicada.size, sintesis.length, 'Celda repetida en la síntesis publicada');
  assert.ok([...publicada.keys()].every(id => celdasOrigen.has(id)), 'La síntesis contiene una celda ajena a la matriz');
  const coincide = (fila, valor) => (publicada.get(parManual(fila)) ?? null) === (valor === '' ? null : Number(valor));
  const soloVotos = matriz.filter(p =>
    p.posicion_final !== '' && p.posicion_votos !== '' && p.posicion_programa === '' && p.posicion_declaraciones === '');
  const paresSoloVotos = new Set(soloVotos.map(parManual));
  const sinSoloVotos = posiciones.posiciones.filter(p => p.canal !== 'sintesis' || !paresSoloVotos.has(par(p.candidaturaId, p.enunciadoId)));
  const descartadas = new Set(afirmaciones.filter(a => a.apto_proyeccion === 'no').map(a => a.afirmacion_id));
  const posturasDescartadas = sintesis.filter(p => descartadas.has(p.enunciadoId));
  const comparables = new Set(ejes.ejes.filter(e => e.uso === 'comparable').map(e => e.id));
  console.log({
    celdasMatriz: matriz.length, diferenciasMatriz: matriz.filter(p => !coincide(p, p.posicion_final)).length,
    celdasClave: clave.length,
    diferenciasClave: clave.filter(p => !coincide(p, p.posicion) || porId.get(p.afirmacion_id)?.test29n?.numero !== Number(p.numero)).length,
    soloVotaciones: soloVotos.length, superanCoberturaSinSoloVotaciones: aptas(comparar(test, sinSoloVotos)),
    enunciadosDescartados: descartadas.size, posicionesSobreDescartados: posturasDescartadas.length,
    posicionesDescartadasEnEjesComparables: posturasDescartadas.filter(p => comparables.has(porId.get(p.enunciadoId).ejeId)).length,
  });
}
