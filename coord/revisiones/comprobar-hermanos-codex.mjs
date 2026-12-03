// X-205. Datos del commit indicado. Ninguna candidatura ni respuesta real.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { calcular, redactarInforme, textosPorId } from '../../core/src/index.ts';

const sha = process.argv[2] ?? '';
assert.match(sha, /^[0-9a-f]{7,40}$/);
const git = (...args) => execFileSync('git', args, {encoding:'utf8'}).trim();
const leer = ruta => JSON.parse(git('show', sha + ':' + ruta));
assert.equal(git('diff', '--name-only', sha, '--', 'core/src'), '', 'El motor local debe coincidir con el revisado.');
const ejes = leer('data/ejes.json');
const textos = textosPorId(leer('content/textos/informe.json'), 'es');
const archivos = git('ls-tree', '-r', '--name-only', sha, 'content/casos/borrador').split(/\r?\n/)
  .filter(nombre => /ola1-D\d\d\.json$/.test(nombre));
assert.ok(archivos.length);

for (const archivo of archivos) {
  const casos = leer(archivo);
  const eje = casos.casos[0].ejeId;
  const pares = casos.casos.filter(c => c.id < c.hermanoId)
    .map(a => [a, casos.casos.find(b => b.id === a.hermanoId && b.hermanoId === a.id)]);
  assert.equal(pares.length, 3);
  for (const par of pares) for (const c of par) {
    assert.equal(c.ejeId, eje);
    assert.deepEqual(c.opciones.map(o => o.valor.principal).sort((a,b) => a-b), [-2,-1,1,2]);
  }
  const medir = (valores, repetir) => {
    const respuestas = valores.flatMap((v, i) => pares[i].slice(0, repetir ? 2 : 1).map(c => ({
      casoId:c.id, casoVersion:c.version,
      ...(Array.isArray(v) ? {tipo:'libre', texto:'Ejemplo', propuestaIA:false,
        parecidaA:v.map(n => c.opciones.find(o => o.valor.principal === n).id)}
        : {tipo:'opcion', opcionId:c.opciones.find(o => o.valor.principal === v).id}),
    })));
    const registro = {meta:{...casos.meta, tipo:'registro'}, idioma:'es', bancoVersion:casos.meta.version,
      importancias:{}, situaciones:[], respuestas};
    const resultado = calcular({ejes, casos, registro});
    const p = resultado.ejes.find(f => f.ejeId === eje);
    const t = redactarInforme({resultado, registro, ejes, casos, textos,
      versionDatos:casos.meta.version, fechaDatos:casos.meta.fecha});
    const citas = t.define.lineas.filter(l => l.id.startsWith('opcion-')).map(l => l.texto);
    return {valor:p.valor, margen:p.intervalo, firme:t.define.lineas.some(l => l.id === 'define-' + eje),
      duplicada:new Set(citas).size !== citas.length};
  };
  const resultados = new Map();
  const opciones = [-2,-1,1,2];
  for (const a of opciones) for (const b of opciones) for (const c of opciones) {
    const valores = [a,b,c];
    const tres = medir(valores, false), seis = medir(valores, true);
    assert.equal(tres.valor, seis.valor);
    const espejo = resultados.get(valores.map(v => -v).join());
    if (espejo) for (const [p, q] of [[tres, espejo.tres], [seis, espejo.seis]]) {
      assert.ok(Math.abs(p.valor + q.valor) < 1e-10);
      assert.ok(Math.abs(p.margen[0] + q.margen[1]) < 1e-10);
      assert.ok(Math.abs(p.margen[1] + q.margen[0]) < 1e-10);
      assert.equal(p.firme, q.firme);
    }
    resultados.set(valores.join(), {valores, tres, seis});
  }
  const contar = f => [...resultados.values()].filter(f).length;
  const ancho = p => p.margen[1] - p.margen[0];
  console.log(eje, {perfiles:resultados.size, estrecha:contar(r => ancho(r.seis) < ancho(r.tres) - 1e-10),
    firmes3:contar(r => r.tres.firme), firmes6:contar(r => r.seis.firme),
    citasDuplicadas6:contar(r => r.seis.duplicada)});
  if (eje === 'D04') {
    console.log('Una sola decisión', {una:medir([2], false), dos:medir([2], true)});
    const libre = [[-2,1],1,2];
    console.log('Primera con dos opciones', {tres:medir(libre, false), seis:medir(libre, true)});
    console.log([...resultados.values()].find(r => !r.tres.firme && r.seis.firme)
      ?? [...resultados.values()].find(r => ancho(r.seis) < ancho(r.tres) - 1e-10));
  }
}
