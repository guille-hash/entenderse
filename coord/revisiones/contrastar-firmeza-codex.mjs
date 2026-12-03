// X-205. Ensayo de sensibilidad sin cambios en el motor ni en el banco.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { calcular, redactarInforme, textosPorId, REMUESTREOS, SEMILLA } from '../../core/src/index.ts';

const sha = process.argv[2] ?? '';
assert.match(sha, /^[a-f0-9]{7,40}$/);
const git = (...args) => execFileSync('git', args, {encoding: 'utf8'}).trim();
const json = ruta => JSON.parse(git('show', sha + ':' + ruta));
const casos = json('content/casos/borrador/ola1-D04.json');
const ejes = json('data/ejes.json');
const textos = textosPorId(json('content/textos/informe.json'), 'es');
const valores = [-2, -1, 1, 2];
assert.equal(casos.casos.length, 6);
for (let i=0; i<6; i+=2) {
  const [a,b] = casos.casos.slice(i,i+2);
  assert.equal(a.hermanoId,b.id);
  assert.equal(b.hermanoId,a.id);
  assert.equal(a.pregunta,b.pregunta);
  const contenido = c => c.opciones.map(({id, ...resto}) => resto);
  assert.deepEqual(contenido(a), contenido(b));
  for (const c of [a,b]) {
    assert.equal(c.ejeId,'D04');
    assert.deepEqual(c.opciones.map(o => o.valor), valores.map(principal => ({principal})));
  }
}
// Todas las medias de dos opciones cerradas se pueden representar con el contrato.
// Solo sirve para este ensayo con pesos iguales y hermanos completos.
const opciones = new Map(valores.map(v => [v, [v]]));
for (const a of valores) for (const b of valores) {
  const media = (a+b)/2;
  if (!opciones.has(media)) opciones.set(media, [a,b]);
}
const semilla = process.argv[3] === undefined ? SEMILLA : Number(process.argv[3]);
assert.ok(Number.isSafeInteger(semilla));
function medir(lista, paso) {
  const respuestas = lista.map((v,i) => {
    const c = casos.casos[i*paso];
    const ids = opciones.get(v).map(n => c.opciones[valores.indexOf(n)].id);
    return {casoId:c.id, casoVersion:c.version, ...(ids.length === 1
      ? {tipo:'opcion', opcionId:ids[0]}
      : {tipo:'libre', texto:'Ejemplo', propuestaIA:false, parecidaA:ids})};
  });
  const registro = {meta:{...casos.meta,tipo:'registro'}, idioma:'es', bancoVersion:casos.meta.version,
    importancias:{}, situaciones:[], respuestas};
  const resultado = calcular({casos,ejes,registro}, {semilla});
  const {valor,intervalo} = resultado.ejes.find(e => e.ejeId === 'D04');
  const informe = redactarInforme({resultado, registro, casos, ejes, textos,
    versionDatos:casos.meta.version, fechaDatos:casos.meta.fecha});
  return {valor, intervalo, firme:informe.define.lineas.some(l => l.id === 'define-D04')};
}

function* combinaciones(valores, n) {
  if (!n) { yield []; return; }
  for (const prefijo of combinaciones(valores,n-1)) for (const v of valores) yield [...prefijo,v];
}
function ensayo(perfiles) {
  const cuentas = {ninguno:0, ambos:0, soloEscenas:0, soloParejas:0};
  const ejemplos = {}, anteriores = new Map();
  for (const perfil of perfiles) {
    const medias = [0,2,4].map(i => (perfil[i]+perfil[i+1])/2);
    const escenas = medir(perfil,1), parejas = medir(medias,2);
    assert.equal(escenas.valor, parejas.valor);
    const juicio = escenas.firme ? (parejas.firme ? 'ambos' : 'soloEscenas')
      : parejas.firme ? 'soloParejas' : 'ninguno';
    const espejo = anteriores.get(perfil.map(v => -v).join());
    if (espejo) assert.equal(juicio, espejo);
    anteriores.set(perfil.join(), juicio);
    cuentas[juicio]++;
    if (escenas.firme !== parejas.firme) ejemplos[juicio] ??= {perfil, escenas, parejas};
  }
  console.log(cuentas, JSON.stringify(ejemplos));
}

console.log('Banco',sha,'motor local',git('rev-parse','--short','HEAD'),{semilla,REMUESTREOS});
console.log('Una sola pareja',medir([2,2],1),medir([2],2));
console.log('Repetir tres respuestas, incluidas las medias entre dos opciones');
ensayo(Array.from(combinaciones([...opciones.keys()],3), v => v.flatMap(n => [n,n])));
console.log('Seis respuestas cerradas, con y sin diferencias entre escenas');
ensayo(combinaciones(valores,6));
