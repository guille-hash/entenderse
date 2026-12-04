// X-205. Ensayo local sobre los datos públicos de un commit. No asigna posiciones nuevas.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { calcular, CANALES_DECLARADO, MINIMO_CASOS_POR_EJE, MINIMO_EJES_COMPARABLES, VERSION_MOTOR,
  redactarInforme, textosPorId } from '../../core/src/index.ts';
import * as comparacion from '../../core/src/comparacion.ts';
import * as nucleo from '../../core/src/index.ts';
const { valoresPorCaso } = comparacion;

const sha = process.argv[2] ?? '';
const motor = process.argv[3] ?? sha;
assert.match(sha, /^[a-f0-9]{7,40}$/);
assert.match(motor, /^[a-f0-9]{7,40}$/);
const git = (...args) => execFileSync('git', args, {encoding:'utf8', maxBuffer:8_000_000}).trim();
assert.equal(git('diff', '--name-only', motor, '--', 'core/src'), '', 'Usar una copia con el motor revisado.');
console.log('Motor', motor, VERSION_MOTOR);
const archivo = f => git('show', sha + ':' + f);
const dato = nombre => JSON.parse(archivo('data/' + nombre + '.json'));
const ejes = dato('ejes');
const comparables = ejes.ejes.filter(e => e.uso === 'comparable').map(e => e.id);
const referencia = dato('legislatura').referencia;
const candidaturas = {referencia, candidaturas:dato('candidaturas'), posiciones:dato('posiciones'), enunciados:dato('enunciados')};
const archivos = git('ls-tree','-r','--name-only',sha,'content/casos/borrador').split(/\r?\n/)
  .filter(f => /ola1-D\d\d\.json$/.test(f)).map(f => JSON.parse(archivo(f)));
const redactados = archivos.flatMap(f => f.casos);
const modelo = redactados[0];
const grupos = new Set(redactados.map(c => c.ejeId));
// De la rejilla solo se toman los ejes aún sin JSON. Cada fila recibe cuatro opciones ficticias.
const porRedactar = archivo('content/casos/rejilla-ola1.md').split('\n')
  .filter(f => /^\| D\d\d-\d \|/.test(f) && !grupos.has(f.slice(2,5))).map((f,i) => {
    const [,fila,temaId,anclas,,,,,expres] = f.split('|').map(s => s.trim());
    const id = 'CA-' + (101+i);
    return {id,version:1,temaId,ejeId:fila.slice(0,3),anclas:anclas.split(/,\s*/),expres:expres==='sí',
      opciones:modelo.opciones.map((o,j)=>({id:id+'-'+'abcd'[j],valor:{principal:o.valor.principal}}))};
  });
const todos = [...redactados, ...porRedactar];
console.log(sha, {redactados:redactados.length, rejilla:porRedactar.length, comparables, listas:referencia.length});
assert.equal(new Set(todos.map(c => c.id)).size, 60);
assert.equal(todos.filter(c=>c.expres).length, 20);
const meta = archivos[0].meta;
const registro = (escenas, opcion) => ({meta:{...meta,tipo:'registro'}, idioma:'es', bancoVersion:meta.version,
  importancias:{}, situaciones:[], respuestas:escenas.map(c=>({tipo:'opcion', casoId:c.id, casoVersion:c.version,
    opcionId:c.opciones[opcion].id}))});

const valores = (casos, posiciones = candidaturas.posiciones.posiciones) => valoresPorCaso(casos,
  candidaturas.enunciados.enunciados, posiciones, {canales:CANALES_DECLARADO, soloValidadas:false});
const porAncla = todos.flatMap(c=>c.anclas.map(a=>({id:c.ejeId+a,ejeId:c.ejeId,anclas:[a]})));
const posturas = valores(porAncla);
const espejo = new Map(referencia.map((id,i)=>[id,referencia.at(-1-i)]));
const permutadas = valores(porAncla, candidaturas.posiciones.posiciones.map(p=>
  ({...p,candidaturaId:espejo.get(p.candidaturaId) ?? p.candidaturaId})));
for (const id of referencia) assert.deepEqual(posturas.get(id), permutadas.get(espejo.get(id)));

// Mayor número de casos a los que se puede asignar un enunciado distinto. Seis por eje.
function distintos(listas, usados = new Set()) {
  if (!listas.length) return usados.size;
  const [primera, ...resto] = listas;
  return Math.max(distintos(resto,usados), ...primera.filter(id=>!usados.has(id))
    .map(id=>distintos(resto,new Set([...usados,id]))));
}
assert.equal(distintos([['a','b'],['a'],['c']]), 3);
assert.equal(distintos([['a','b','c'],['d'],['d']]), 2);
function contar(casos, hay, regla) {
  const filas = referencia.map(id => comparables.map(eje =>
    regla(casos.filter(c=>c.ejeId===eje).map(c=>c.anclas.filter(a=>hay(id,eje,a)))) >= MINIMO_CASOS_POR_EJE));
  return [...comparables.map((_,i)=>filas.filter(f=>f[i]).length),
    filas.filter(f=>f.filter(Boolean).length>=MINIMO_EJES_COMPARABLES).length];
}
const presente = (id,eje,a) => posturas.get(id)?.has(eje+a);
const escenas = listas => listas.filter(l=>l.length).length;
// CC-006. Sin porcentajes, la ficha ya da dos totales y los casos de cada tema.
// Comparar cuántas propuestas se distinguen por esos datos y por el texto de X-239.
function patronesUnicos({candidaturas}, recorrido) {
  if (candidaturas.some(c => c.apta || !c.coberturaPorEje)) return;
  const unicos = detalle => {
    const patrones = candidaturas.map(c => JSON.stringify([c.casosComunes, c.ejesComparables,
      c.porTema.map(t => [t.temaId,t.casos]), c.coberturaPorEje.map(detalle)]));
    return patrones.filter(p => patrones.indexOf(p) === patrones.lastIndexOf(p)).length;
  };
  const parcial = e => e.conRespaldo >= MINIMO_CASOS_POR_EJE ? null
    : e.casos < MINIMO_CASOS_POR_EJE ? 'pocos' : [e.casos,e.conRespaldo];
  console.log('Patrones únicos', recorrido, {base:unicos(() => null), conMotivos:unicos(parcial), completos:unicos(e => e)});
}
// Desde 0.4.0 varios enunciados pueden representar la misma declaración.
// Comparar las etiquetas del motor con las anclas originales. La asignación
// exhaustiva de arriba da un control independiente del emparejamiento del motor.
const respaldos = casos => comparacion.respaldosPorCaso(casos, candidaturas.enunciados.enunciados,
  candidaturas.posiciones.posiciones, {canales:CANALES_DECLARADO, soloValidadas:false});
const declaradas = (casos, id, red) => distintos(casos.map(c => red.get(id)?.get(c.id) ?? []));
if (comparacion.respaldosPorCaso) {
  const red = respaldos(todos);
  // Sensibilidad del mínimo a las preguntas repetidas. No altera las posturas ni el motor.
  if (!porRedactar.length && nucleo.decisionesDe) {
    const decision = nucleo.decisionesDe(todos);
    for (const eje of comparables) {
      const casos = todos.filter(c => c.ejeId === eje);
      const n = {porCaso:0, porDecision:0, repetidasTodas:0};
      for (const id of referencia) {
        const filas = casos.map(c => red.get(id)?.get(c.id) ?? []);
        const porDecision = new Map();
        for (const [i,c] of casos.entries()) {
          const clave = decision.get(c.id);
          assert.ok(clave);
          porDecision.set(clave, [...new Set([...(porDecision.get(clave) ?? []), ...filas[i]])]);
        }
        const agrupadas = [...porDecision.values()];
        assert.equal(distintos(agrupadas), comparacion.casosConRespaldoDistinto(agrupadas));
        if (distintos(filas) >= MINIMO_CASOS_POR_EJE) n.porCaso++;
        if (distintos(agrupadas) >= MINIMO_CASOS_POR_EJE) n.porDecision++;
        if (comparacion.casosConRespaldoDistinto([...filas,...filas]) >= MINIMO_CASOS_POR_EJE) n.repetidasTodas++;
      }
      console.log('Listas que llegan al mínimo del eje', eje, n);
    }
  }
  let cruces = 0;
  for (const id of referencia) {
    const ejesDe = new Map();
    for (const c of todos.filter(c => comparables.includes(c.ejeId))) {
      for (const respaldo of red.get(id)?.get(c.id) ?? []) {
        if (!ejesDe.has(respaldo)) ejesDe.set(respaldo, new Set());
        ejesDe.get(respaldo).add(c.ejeId);
      }
    }
    cruces += [...ejesDe.values()].filter(s => s.size > 1).length;
  }
  console.log('Respaldos de la referencia que cuentan en varios ejes comparables', cruces);
  const listas = [...new Set(candidaturas.posiciones.posiciones.map(p=>p.candidaturaId))];
  for (const ids of [referencia, listas]) {
    let cambios = 0, fuera = 0, celdas = 0;
    for (const id of ids) for (const eje of grupos) {
      const casos = todos.filter(c => c.ejeId === eje);
      const antes = casos.map(c => [...new Set(c.anclas.filter(a => presente(id,eje,a)))].sort());
      const ahora = casos.map(c => red.get(id)?.get(c.id) ?? []);
      ahora.forEach((fila, i) => {
        if (fila.length) celdas++;
        if (fila.some(a => !casos[i].anclas.includes(a))) fuera++;
        if (JSON.stringify(fila) !== JSON.stringify(antes[i])) cambios++;
      });
      const n = distintos(ahora);
      assert.equal(n, comparacion.casosConRespaldoDistinto(ahora));
      if (n !== distintos(antes)) console.log(eje, id, distintos(antes), '→', n);
    }
    console.log('Efecto de agrupar declaraciones', {listas:ids.length, celdas, cambios, fuera});
  }
}
for (const omitir of [[],['AF038'],['AF008','A-D06-12'],['AF066']]) {
  const casos = {meta, casos:todos.map(c=>({...c, anclas:c.anclas.filter(a=>!omitir.includes(a))}))};
  const corto = casos.casos.filter(c=>c.expres);
  const ampliado = casos.casos.filter(c=>c.expres || comparables.includes(c.ejeId));
  const directo = contar(casos.casos,presente,escenas);
  const sinRepetir = contar(casos.casos,presente,distintos);
  assert.deepEqual(contar(ampliado,presente,distintos), sinRepetir);
  const red = comparacion.respaldosPorCaso ? respaldos(casos.casos) : null;
  const listasPorEje = red && comparables.map(eje => {
    const grupo = casos.casos.filter(c => c.ejeId === eje);
    return referencia.filter(id => declaradas(grupo,id,red) >= MINIMO_CASOS_POR_EJE);
  });
  const conCitas = listasPorEje && [...listasPorEje.map(l => l.length),
    referencia.filter(id => listasPorEje.filter(l => l.includes(id)).length >= MINIMO_EJES_COMPARABLES).length];
  for (const opcion of [0,3]) {
    const comparar = (grupo,soloValidadas=false) => calcular({ejes, casos, candidaturas, registro:registro(grupo,opcion)},
      {soloValidadas, remuestreos:0}).comparacion;
    const aptas = r => r?.candidaturas.filter(c=>c.apta).length ?? 0;
    const completa = comparar(casos.casos);
    const breve = comparar(corto);
    if (opcion === 0 && !omitir.length && completa && breve) {
      patronesUnicos(breve, 'exprés');
      patronesUnicos(completa, 'completo');
    }
    assert.equal(aptas(breve), 0);
    assert.deepEqual(comparar(ampliado), completa);
    assert.equal(aptas(completa), (conCitas ?? directo).at(-1));
    console.log({opcion,omitir,ampliado:ampliado.length, directo, distintos:sinRepetir, conCitas, validadas:aptas(comparar(casos.casos,true))});
  }
}

// Solo disponibilidad hipotética. Nunca se introduce una posición en el motor.
const medidas = dato('medidas').medidas;
const pistas = ['A-BNG-1-034-06','A-ERC-1-011-07','A-VOX-1-041-01','A-FA-1-022-07']
  .map((id,i)=>[medidas.find(m=>m.id===id).candidaturaId, i===3?'AF100':'A-D07-08']);
const hipotetico = (id,eje,a) => presente(id,eje,a) || eje==='D07' && pistas.some(([k,e])=>k===id && a===e);
console.log('Si se acreditaran las cuatro pistas de D07', contar(todos,hipotetico,escenas), contar(todos,hipotetico,distintos));
// En este borrador los hermanos de contratación y desalojo pueden usar dos anclas distintas
// para una misma decisión. Comprobamos la sensibilidad a conservar una sola escena por decisión.
const duplicadas = ['CA-020','CA-022','CA-024','CA-034','CA-036'];
if (duplicadas.every(id=>redactados.some(c=>c.id===id))) {
  for (const c of redactados.filter(c=>duplicadas.includes(c.id))) {
    const otro = redactados.find(p=>p.id===c.hermanoId);
    assert.deepEqual(otro.anclas,c.anclas);
  }
  const unaVez = todos.filter(c=>!duplicadas.includes(c.id));
  console.log('Una escena por decisión en D04 y D06, con enunciados distintos', contar(unaVez,presente,distintos));
}

const v = valores(redactados);
for (const c of redactados.filter(c=>['D06','D07','D08','D09','D10'].includes(c.ejeId))) {
  const n = referencia.map(id=>v.get(id)?.get(c.id)).filter(x=>x!==undefined).sort((a,b)=>a-b);
  console.log(c.id, c.anclas, n);
}
// También en ejes personales: mide la disponibilidad de fuentes, sin declarar apto ningún eje.
for (const eje of grupos) {
  const grupo = redactados.filter(c => c.ejeId === eje);
  const reparto = regla => {
    const frecuencias = Array(grupo.length + 1).fill(0);
    for (const id of referencia) {
      const anclas = grupo.map(c => c.anclas.filter(a => presente(id, eje, a)));
      assert.equal(escenas(anclas), grupo.filter(c => v.get(id)?.has(c.id)).length);
      frecuencias[regla(anclas)]++;
    }
    return frecuencias.join('/');
  };
  console.log(eje, 'Listas con 0, 1, …, ' + grupo.length + ' respaldos',
    {escenas: reparto(escenas), distintos: reparto(distintos)});
  if (eje === 'D09') {
    console.log('D09 si los dos enunciados sobre la zona responden a una misma postura',
      reparto(anclas => distintos(anclas.map(fila => fila.map(a => a === 'A-D09-07' ? 'AF079' : a)))));
  }
}
if (grupos.has('D07')) {
  const eje = redactados.filter(c => c.ejeId === 'D07');
  const cubiertas = referencia.map(id => eje.filter(c => v.get(id)?.has(c.id))
    .map(c => ({tema:c.temaId, valor:v.get(id).get(c.id)}))).filter(f => f.length >= MINIMO_CASOS_POR_EJE);
  console.log('D07 con tres casos', {total:cubiertas.length,
    soloPositivas:cubiertas.filter(f => f.every(c => c.valor > 0)).length,
    soloNegativas:cubiertas.filter(f => f.every(c => c.valor < 0)).length,
    temas:cubiertas.map(f => new Set(f.map(c => c.tema)).size)});
  // Prueba de sensibilidad del borrador del 3 de diciembre, sin asignar puntuaciones.
  // Mencionar la sanidad es un filtro incompleto. No implica aceptar las condiciones del caso.
  const mencion = new Set(candidaturas.posiciones.posiciones
    .filter(p => p.enunciadoId === 'AF066' && CANALES_DECLARADO.includes(p.canal)
      && p.procedencia.validacion.estado !== 'rechazada' && /sanitari|sanidad|salud|salut|saúde/i.test(p.cita.cita))
    .map(p => p.candidaturaId));
  const filtro = (id, eje, a) => presente(id, eje, a) && (a !== 'AF066' || mencion.has(id));
  console.log('Mención sanitaria en AF066', referencia.filter(id => mencion.has(id)).length,
    contar(todos, filtro, escenas), contar(todos, filtro, distintos));
}
const textos = textosPorId(JSON.parse(archivo('content/textos/informe.json')), 'es');
for (const ids of [['CA-027','CA-029'],['CA-031','CA-034'],['CA-033','CA-035'],['CA-037','CA-038'],['CA-041','CA-042'],
  ['CA-053','CA-054'],['CA-055','CA-056'],['CA-059','CA-060']]) {
  const grupo = redactados.filter(c=>ids.includes(c.id));
  if (grupo.length!==ids.length) continue;
  for (const opcion of [1,3]) {
    const entrada = {ejes, casos:{meta,casos:redactados}, registro:registro(grupo,opcion)};
    const resultado = calcular(entrada);
    const texto = redactarInforme({...entrada, resultado, textos, versionDatos:meta.version,fechaDatos:meta.fecha});
    console.log(ids, 'abcd'[opcion], texto.define.lineas[0].texto);
  }
}
