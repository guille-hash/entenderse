# X-205 · Cuántos casos se apoyan en una sola postura

**En el [borrador de 60 casos](https://github.com/guille-hash/entenderse/blob/56a3943d416752d8fea47c240cb8ff13652b8e8f/content/casos/rejilla-ola1.md), el motor daría porcentaje a 5 de las 13 candidaturas. Solo 3 podrían respaldar tres casos por eje con enunciados distintos.** Comprobación del 3 de diciembre de 2026 para C-202 y C-204 sobre `56a3943`. El cálculo es provisional, con todas las preguntas respondidas, opciones simuladas y valores declarados pendientes de validación. Con los 20 casos del exprés la cifra sigue siendo cero.

## Tres casos en cada eje comparable

Cada cifra cuenta candidaturas que cumplen el mínimo, sobre las mismas trece. La última columna exige cumplirlo en los tres ejes a la vez.

| Forma de contar el recorrido completo | D04 Inmigración | D06 Seguridad y libertades | D07 Modelo territorial | Tres ejes |
| --- | ---: | ---: | ---: | ---: |
| Motor actual, con todas las anclas | 10 | 7 | 9 | 5 |
| Un enunciado distinto por caso | 9 | 5 | 9 | 3 |
| Además, sin A-D07-14 (prueba de acceso a la universidad) | 9 | 5 | 4 | 1 |
| Además, sin A-D07-02 (modelo federal) | 9 | 5 | 0 | 0 |

La primera fila reproduce el cálculo actual. Las siguientes son pruebas de sensibilidad. Para cada candidatura y eje, busco el mayor número de casos a los que podría asignarse un enunciado distinto con valor declarado. **Es una cota optimista.** Dos enunciados con identificadores distintos pueden repetir una misma declaración. El cálculo no corrige posiciones ni elige nuevas preguntas.

## Qué hermanos repiten evidencia

Estas son las parejas en que al menos una candidatura tiene solo un enunciado disponible para ambos casos.

| Casos | Candidaturas con datos en ambos | De ellas, con un único enunciado entre los dos | Enunciado compartido |
| --- | ---: | ---: | --- |
| D04-5 y 6 | 8 | 3 | AF035. Las otras cinco repiten el mismo par AF031 y AF035. |
| D06-1 y 2 | 10 | 3 | A-D06-04 |
| D06-3 y 4 | 6 | 6 | A-D06-09 |
| D06-5 y 6 | 5 | 1 | AF008 |
| D07-1 y 2 | 12 | 3 | AF066 |
| D07-5 y 6 | 5 | 5 | AF100 |

Las dos escenas de una ayuda estatal en D07 pueden mostrar cómo varía la respuesta personal al cambiar de perspectiva. Para cada una de las cinco candidaturas con valor documentado en AF100, **esa misma postura se usa dos veces**. Pasa lo mismo con A-D06-09 para las seis candidaturas de la pareja sobre penas largas. En D07 el total de la segunda fila se mantiene porque hay otras anclas disponibles. La repetición puede seguir afectando a la distancia y al margen.

## Antes de redactar opciones

- En D07-2 la nueva escena pregunta por la organización de visitas sanitarias. AF066 se refiere al reparto de competencias de sanidad y educación. A-D07-02 sigue hablando de un modelo federal general. En D07-3 persiste la asociación de una prueba universitaria con el temario de primaria. [Análisis de las citas y de los escenarios anteriores](2026-12-03-anclas-ola1-codex.md).
- En D06-1 y 2, pedir la derogación o la reforma de una ley completa no permite deducir por sí solo la postura sobre una pena por disturbios o un límite específico a la actuación policial. Revisar cada condición con el mismo criterio para quienes proponen mantenerla y para quienes proponen cambiarla. En D06-5 y 6 hay que distinguir el plazo de desalojo y la intervención judicial.
- D04-4 ya pregunta expresamente por la nacionalidad. Las dos escenas de contratación de D04-5 y 6 tienen la misma pregunta y las mismas anclas. La primera describe una necesidad actual y la otra un temor para el futuro. Conviene dar a ambas consecuencias el mismo grado de certeza al escribir las opciones.
- [Propuesta CC-002](../CAMBIOS-CONTRATO.md#cc-002--distinguir-casos-comunes-y-posturas-documentadas-distintas) para cumplir P-047. Mantener ambos casos en el perfil personal, explicitar las posturas distintas que sostienen la comparación y comprobar el cálculo con hermanos repetidos. Conservar los mínimos y la separación de votos y declaraciones.

## Reproducción

Con el mismo [motor](https://github.com/guille-hash/entenderse/blob/56a3943d416752d8fea47c240cb8ff13652b8e8f/core/src/comparacion.ts), pasa el código a `node --input-type=module`. Lee del commit público la rejilla, las [posiciones](https://github.com/guille-hash/entenderse/blob/56a3943d416752d8fea47c240cb8ff13652b8e8f/data/posiciones.json), los [enunciados](https://github.com/guille-hash/entenderse/blob/56a3943d416752d8fea47c240cb8ff13652b8e8f/data/enunciados.json), los ejes y la lista de referencia. Se contrastan los recuentos con `calcular` usando las opciones extremas del pueblo. Para las parejas se usa el orden 1 y 2, 3 y 4, 5 y 6 de esta revisión. No se publican afinidades.

```js
import {execFileSync} from 'node:child_process';
import { deepStrictEqual as iguales } from 'node:assert';
import { calcular, CANALES_DECLARADO } from './core/src/index.ts';
import { valoresPorCaso } from './core/src/comparacion.ts';

const archivo = ruta => execFileSync('git',['show','56a3943:' + ruta],
  {encoding:'utf8', maxBuffer:10_000_000});
const dato = id => JSON.parse(archivo('data/' + id + '.json'));
const ejes = dato('ejes'), banco = dato('ejemplo/casos'), registro = dato('ejemplo/registro');
const candidaturas = {enunciados:dato('enunciados'), posiciones:dato('posiciones'),
  candidaturas:dato('candidaturas'), referencia:dato('legislatura').referencia};
const modelo = banco.casos[0];
banco.casos = archivo('content/casos/rejilla-ola1.md').split('\n')
  .filter(f => /^\| D\d\d-\d \|/.test(f)).map((f,i) => {
    const [,fila,temaId,a,,,,,expr] = f.split('|').map(x => x.trim());
    const id = 'CA-' + (101+i);
    const opciones = modelo.opciones.map((o,j) => ({...o, id:id+'-'+'abcd'[j]}));
    return {...modelo, id, opciones, ejeId:fila.slice(0,3), anclas:a.split(/,\s*/), temaId, expres:expr==='sí'};
  });
const e = candidaturas.enunciados.enunciados;
const p = candidaturas.posiciones.posiciones;
const ref = candidaturas.referencia;
const ejesAptos = ejes.ejes.filter(d => d.uso === 'comparable').map(d => d.id);

// Máximo de casos a los que se puede asignar, a cada uno, un enunciado distinto.
function distintos(listas, usados=new Set()) {
  if (!listas.length) return usados.size;
  const [primera,...resto] = listas;
  return Math.max(distintos(resto,usados), ...primera.filter(id => !usados.has(id))
    .map(id => distintos(resto,new Set([...usados,id]))));
}
iguales(distintos([['a','b'],['a'],['c']]),3);
iguales(distintos([['a','b','c'],['d'],['d']]),2);

function medir(casos, medio, omitidas=[]) {
  const porAncla = casos.flatMap(c => c.anclas.filter(a => !omitidas.includes(a))
    .map(a => ({ id:c.id+a, ejeId:c.ejeId, anclas:[a] })));
  const valores = valoresPorCaso(porAncla,e,p,{canales:CANALES_DECLARADO,soloValidadas:false});
  const conteos = ref.map(k => ejesAptos.map(d => {
    const listas = casos.filter(c => c.ejeId === d)
      .map(c => c.anclas.filter(a => valores.get(k)?.has(c.id+a)));
    return medio(listas);
  }));
  return [...ejesAptos.map((d,i) => conteos.filter(c => c[i]>=3).length),
    conteos.filter(c => c.filter(x => x>=3).length>=3).length];
}
for (const casos of [banco.casos.filter(c => c.expres), banco.casos]) {
  const directo = medir(casos, listas => listas.filter(a => a.length).length);
  for (const polo of [0,3]) {
    const respuestas = casos.map(c => ({tipo:'opcion',casoId:c.id,casoVersion:c.version,opcionId:c.opciones[polo].id}));
    const r = calcular({ejes,casos:banco,candidaturas,registro:{...registro,respuestas,importancias:{}}},{remuestreos:0});
    iguales(r.comparacion.candidaturas.filter(c => c.apta).length, directo.at(-1));
  }
  console.log(casos.length, ejesAptos, 'y total', directo);
  for (const omitidas of [[], ['A-D07-14'], ['A-D07-14','A-D07-02']]) {
    console.log('Distintos, sin',omitidas, medir(casos,distintos,omitidas));
  }
}
for (const ejeId of ejesAptos) {
  const grupo = banco.casos.filter(c => c.ejeId === ejeId);
  for (let i=0; i<6; i+=2) {
    const par = grupo.slice(i,i+2);
    const ids = par.flatMap(c => c.anclas.map(a => ({id:a,ejeId,anclas:[a]})));
    const v = valoresPorCaso(ids,e,p,{canales:CANALES_DECLARADO,soloValidadas:false});
    const comunes = ref.map(k => par.map(c => c.anclas.filter(a => v.get(k)?.has(a))))
      .filter(listas => listas.every(a => a.length));
    console.log(ejeId, i+1, i+2, comunes.length, comunes.filter(a => distintos(a)===1).length);
  }
}
```
