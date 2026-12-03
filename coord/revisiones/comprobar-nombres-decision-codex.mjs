// X-205. Ejecutar con el motor que admite CC-004. Solo datos públicos y respuestas sintéticas.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { calcular, redactarInforme, textosPorId, SEMILLA, REMUESTREOS, NIVEL } from '../../core/src/index.ts';
import { decisionesDe, posicionPorDecisiones } from '../../core/src/posicion.ts';
import { ArchivoCasos } from '../../data/schemas/contrato.ts';

const sha = 'a1b1e9369dcb002ab31b11d9150e6cffe6d6df0b';
const leer = (ruta, commit = sha) => JSON.parse(execFileSync('git', ['show', commit + ':' + ruta], {encoding: 'utf8'}));
const ejes = leer('data/ejes.json');
const textos = textosPorId(leer('content/textos/informe.json'), 'es');
const base = ArchivoCasos.parse(leer('content/casos/borrador/ola1-D02.json'));
const opciones = {semilla: SEMILLA, remuestreos: REMUESTREOS, nivel: NIVEL};

function ensayo(signo, nombre) {
  const casos = structuredClone(base);
  for (const c of casos.casos) if (nombre && ['CA-011','CA-012'].includes(c.id)) c.decisionId = nombre;
  const respuestas = casos.casos.filter(c => c.id !== 'CA-010').map(c => ({
    casoId: c.id, casoVersion: c.version, tipo: 'opcion',
    opcionId: c.opciones.find(o => o.valor.principal === signo * (c.id === 'CA-009' ? -1 : 2)).id,
  }));
  const registro = {meta: {...casos.meta, tipo: 'registro'}, idioma: 'es', bancoVersion: casos.meta.version,
    situaciones: [], importancias: {}, respuestas};
  const entrada = {ejes, casos, registro};
  const resultado = calcular(entrada);
  const informe = redactarInforme({...entrada, resultado, textos, versionDatos: casos.meta.version, fechaDatos: casos.meta.fecha});
  const grupos = decisionesDe(casos.casos);
  const porId = new Map(casos.casos.map(c => [c.id, c]));
  const calcularGrupo = claves => posicionPorDecisiones('D02', respuestas, porId, claves, opciones);
  const {decisiones, valor, intervalo} = calcularGrupo(grupos);
  // Control independiente del nombre. Ordenar por el primer caso que aporta en cada grupo.
  const ids = respuestas.map(r => r.casoId).sort();
  const canon = new Map(ids.map(id => [id, ids.find(x => grupos.get(x) === grupos.get(id))]));
  assert.deepEqual([...canon.values()], ['CA-007','CA-008','CA-009','CA-011','CA-011']);
  const control = calcularGrupo(canon).intervalo;
  const firme = informe.define.lineas.some(l => l.id === 'define-D02');
  console.log({signo, nombre, decisiones, valor, intervalo, control, firme});
  return {resultado, intervalo, control, firme};
}

const pruebas = [1, -1].map(signo => [null, 'D02-A', 'D02-Z'].map(nombre => ensayo(signo, nombre)));
for (const [sin, a, z] of pruebas) {
  assert.deepEqual(a, z, 'Cambiar el nombre de la misma decisión cambia el informe.');
  assert.deepEqual(sin, z, 'Marcar a dos hermanos que ya contaban una vez cambia el informe.');
}

// En estos dos borradores solo cambia la marca de herencias. Si se omite CA-010,
// las decisiones observadas son las mismas. Comparamos todos los perfiles cerrados.
if (process.argv.includes('--todos')) {
  const anterior = ArchivoCasos.parse(leer('content/casos/borrador/ola1-D02.json', 'e8cf1a4'));
  const lista = base.casos.filter(c => c.id !== 'CA-010');
  assert.equal(lista.length, 5);
  assert.ok(lista.every(c => c.opciones.length === 4));
  let firmes = 0;
  for (let i = 0; i < 4 ** lista.length; i++) {
    const respuestas = lista.map((c, j) => ({
      tipo: 'opcion', casoId: c.id, casoVersion: c.version,
      opcionId: c.opciones[Math.floor(i / 4 ** j) % 4].id,
    }));
    const [antes, ahora] = [anterior, base].map(casos => {
      const registro = {meta: {...casos.meta, tipo: 'registro'}, idioma: 'es', bancoVersion: casos.meta.version,
        situaciones: [], importancias: {}, respuestas};
      const entrada = {ejes, casos, registro};
      const resultado = calcular(entrada);
      const informe = redactarInforme({...entrada, resultado, textos, versionDatos: casos.meta.version, fechaDatos: casos.meta.fecha});
      return {resultado, informe};
    });
    assert.deepEqual(ahora, antes, respuestas.map(r => r.opcionId).join(', '));
    if (ahora.informe.define.lineas.some(l => l.id === 'define-D02')) firmes++;
  }
  console.log({perfiles: 4 ** lista.length, firmes});
}
