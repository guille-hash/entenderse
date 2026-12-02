// Reproduce la auditoría de C-108 con los datos públicos y ejemplos en memoria.
import assert from 'node:assert/strict';
import lista from '../../content/terminos-vetados.json' with { type: 'json' };
import listas from '../../data/candidaturas.json' with { type: 'json' };
import casos from '../../data/ejemplo/casos.json' with { type: 'json' };
import ejes from '../../data/ejemplo/ejes.json' with { type: 'json' };
import textos from '../../data/ejemplo/textos.json' with { type: 'json' };
import { buscar, textosDeCasos } from '../../factory/vetados.ts';
import { revisarRotulos } from '../../app/revisar-rotulos.mjs';

function marcas(texto, tipo) {
  return buscar(texto, tipo, 'ensayo', lista.terminos).map(h => h.terminoId);
}

let formas = 0;
for (const termino of lista.terminos) {
  for (const forma of [termino.termino, ...termino.variantes]) {
    const texto = '«' + forma.toUpperCase() + '»';
    assert.ok(marcas(texto, 'titulo').includes(termino.id), termino.id);
    formas++;
  }
}
console.log(lista.terminos.length, 'entradas y', formas, 'formas reconocidas en títulos.');
for (const campo of ['nombre', 'siglas']) {
  const omitidas = listas.candidaturas.filter(c => !marcas(c[campo], 'titulo').length);
  console.log(campo, listas.candidaturas.length - omitidas.length, 'de', listas.candidaturas.length, 'con marca. Sin marca:', omitidas.map(c => c.id));
}
const banderas = lista.terminos.filter(t => t.tipo === 'bandera');
const lados = Map.groupBy(banderas, t => t.nota?.match(/^Lado: ([^.(]+)/)?.[1].trim() ?? 'sin lado indicado');
console.table([...lados].map(([lado, grupo]) => ({
  lado, total: grupo.length, todo: grupo.filter(t => t.alcance === 'todo').length,
  principal: grupo.filter(t => t.alcance === 'principal').length,
  porVerificar: grupo.filter(t => t.nota?.includes('[no verificado]')).length,
})));
console.log('Entradas con la marca de duda en la nota:', lista.terminos.filter(t => t.nota?.includes('[no verificado]')).length);

// En cada par solo cambia la expresión señalada. Dos términos pueden tener distintos ID y recibir el mismo juicio.
const pares = [
  ['Lo {x}', 'progresista', 'conservador'],
  ['El texto menciona a {x}.', 'Cs', 'IU'],
  ['El grupo analiza el {x}.', 'pin parental', 'veto parental'],
  ['{x}', 'Pepero', 'Sociata'],
];
let diferencias = 0;
for (const [molde, primera, segunda] of pares) {
  const a = molde.replace('{x}', primera);
  const b = molde.replace('{x}', segunda);
  for (const tipo of ['titulo', 'boton', 'texto']) {
    const marcasA = marcas(a, tipo);
    const marcasB = marcas(b, tipo);
    const distinto = Boolean(marcasA.length) !== Boolean(marcasB.length);
    if (distinto) diferencias++;
    console.log(tipo, '|', a, marcasA.join(', ') || '—', '|', b, marcasB.join(', ') || '—',
      '|', distinto ? 'cambia el juicio' : 'mismo juicio');
  }
}
console.log(diferencias, 'comparaciones con distinto juicio al intercambiar las expresiones.');
if (diferencias && process.argv.includes('--exigir-simetria')) process.exitCode = 1;

for (const frase of [
  'Escaños en Blanco', 'Por un mundo más justo',
  'El texto está a la izquierda de la imagen.', 'El text és a l’esquerra de la imatge.',
  'Consulta las pp. 12–16.', 'Consulta las páginas 12–16.', '¿Qué horario tiene el mercado popular?',
  'Sumar', 'Podemos', 'Adelante', 'Junts', 'Juntos', 'Vox', 'Aportar mis respuestas', 'No, gracias',
]) {
  console.log(frase, '| botón:', marcas(frase, 'boton').join(', ') || '—', '| texto:', marcas(frase, 'texto').join(', ') || '—');
}

assert.deepEqual(revisarRotulos(lista, casos, ejes, textos), []);
const caso = { ...casos.casos[0], pregunta: '¿Sumar?', variantes: [{
  situacionId: 'turnos-noche', escena: 'Leen el informe juntos.', pregunta: '¿Podemos?',
}] };
const banco = { ...casos, casos: [caso] };
for (const campo of textosDeCasos(banco).filter(c => c.donde.endsWith('.pregunta'))) {
  console.log('Fábrica:', campo.donde, campo.tipo, marcas(campo.texto, campo.tipo));
}

const original = ejes.ejes[0];
for (const [primero, segundo] of [['Progresistas', 'Conservadoras'], ['Conservadoras', 'Progresistas']]) {
  const polos = {
    menos2: { ...original.polos.menos2, etiqueta: primero },
    mas2: { ...original.polos.mas2, etiqueta: segundo },
  };
  const mapa = { ...ejes, ejes: [{ ...original, nombre: 'Juntos', polos }] };
  const problemas = revisarRotulos(lista, banco, mapa, textos);
  const campos = problemas.map(p => p.donde);
  for (const esperado of [caso.id + '.pregunta', caso.id + '[turnos-noche].pregunta', original.id + '.nombre',
    original.id + '.menos2.etiqueta', original.id + '.mas2.etiqueta']) assert.ok(campos.includes(esperado), esperado);
  assert.ok(!campos.includes(caso.id + '[turnos-noche].escena'));
  console.table(problemas);
}
