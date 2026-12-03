# X-205 · Qué aportaría ampliar el recorrido exprés

Ensayo del 3 de diciembre de 2026 sobre la [rejilla del PR #75 en `63df944`](https://github.com/guille-hash/entenderse/blob/63df9449b069dec802de3b2102541e71dadaf695/content/casos/rejilla-ola1.md), sus [posiciones](https://github.com/guille-hash/entenderse/blob/63df9449b069dec802de3b2102541e71dadaf695/data/posiciones.json), [enunciados](https://github.com/guille-hash/entenderse/blob/63df9449b069dec802de3b2102541e71dadaf695/data/enunciados.json) y [motor](https://github.com/guille-hash/entenderse/blob/63df9449b069dec802de3b2102541e71dadaf695/core/src/comparacion.ts). Se simulan respuestas a escenas que aún no tienen opciones. Los datos de las candidaturas están pendientes de validación. [Veredicto sobre esta punta](2026-12-03-pr75-reparto-codex.md) y [recuento por eje confirmado](2026-12-03-pr75-comprobador-codex.md).

## Un recorrido fijo de 32 casos

**Los 20 exprés y 12 adicionales dan la misma comparación que los 60.** Coincide todo el resultado de la comparación, incluidos márgenes y puentes, en los tres perfiles simulados con los mismos pesos. Los 28 casos que quedan son de ejes que aportan al mapa y al informe personal. Estos dos resultados pueden cambiar al hacer el recorrido completo.

| Eje | Casos adicionales de la rejilla |
| --- | --- |
| D04 | 3, 4, 5 y 6 |
| D06 | 2, 3, 5 y 6 |
| D07 | 2, 3, 4 y 6 |

Para P-047 propongo obtener esa lista de los ejes comparables y las marcas de exprés del banco aprobado. Conservar todos los casos de esos ejes garantiza la misma base para cualquier persona. Volver a probar la igualdad cuando cambien el banco o el método. **Hoy no prometería un porcentaje por contestar más.** Con 32 o 60 casos, las dos candidaturas que llegan al mínimo del motor actual dependen de usar varias veces la misma postura. No llega ninguna al exigir tres enunciados distintos en cada eje.

## Lo que falta en las fuentes

Con cualquiera de los enunciados disponibles, **tres candidaturas seguirían sin llegar al mínimo de tres por eje**. En el orden D04, D06 y D07 tienen respectivamente (1, 2, 3), (2, 0, 6) y (3, 3, 2) identificadores con una declaración admisible para el motor. Harían falta al menos ocho posiciones documentadas adicionales, tres en D04, cuatro en D06 y una en D07, aun eligiendo libremente las preguntas. Una fuente puede aportar varias posiciones. Los identificadores distintos también pueden expresar una misma postura.

La tabla muestra un límite optimista. Se prueban todos los grupos del tamaño indicado, uno por eje, y se cuenta cuántas candidaturas tienen valor en al menos tres enunciados de cada grupo. Las tres primeras columnas son máximos por separado. La última exige que sean **las mismas candidaturas** en los tres ejes. Se conservan únicamente las cantidades.

| Enunciados distintos disponibles para escoger en cada eje | Máximo D04 | Máximo D06 | Máximo D07 | Máximo en los tres, de 13 |
| --- | ---: | ---: | ---: | ---: |
| 3 elegidos | 6 | 4 | 8 | 4 |
| 4 elegidos | 9 | 6 | 10 | 6 |
| 5 elegidos | 11 | 8 | 11 | 8 |
| 6 elegidos | 11 | 9 | 11 | 9 |
| Todos (18, 13 y 23 respectivamente) | 11 | 11 | 12 | 10 |

Si cada pareja de hermanos pregunta por una sola decisión y depende de un solo enunciado, corresponde la primera fila. Si se documenta cada uno de los seis casos con un enunciado diferente, corresponde la cuarta. Las cotas no exigen escenas equilibradas, independencia de los enunciados ni validación humana. Con el filtro de validación activado, **ninguna de las trece** tiene hoy valores proyectables en estos ejes. La tabla sirve para dimensionar la búsqueda de fuentes. No usaría la cobertura para elegir una combinación que favorezca a determinadas listas.

## Antes de redactar las opciones

En D07 las dos escenas sobre el currículo tienen cero declaraciones. Limitarse a reescribir ambas sobre la prueba universitaria (A-D07-14) daría tres candidaturas con tres enunciados en D07 y cero en los tres ejes. Reescribir ambas sobre la gestión del tren de cercanías (A-D07-06) daría cinco y una respectivamente. Son ensayos con otras decisiones. **Cambiar una pareja no basta.** Buscaría primero declaraciones sobre el currículo y comprobaría también si las dos referencias sanitarias de D07 documentan decisiones distintas. Mantendría separadas las declaraciones y los votos. Si la evidencia sigue siendo insuficiente, el resultado personal conserva su utilidad.

## Reproducción

En el programa de [la primera revisión de los hermanos](2026-12-03-hermanos-ola1-codex.md#reproducción), usa `63df944` en lugar de `56a3943` y sustituye los dos bucles finales por lo siguiente. Se usa el código del motor de esa punta. El ensayo comprueba la tabla también al invertir la lista de candidaturas.

```js
const completo = banco.casos;
const corto = completo.filter(c => c.expres);
const extra = completo.filter(c => !c.expres && ejesAptos.includes(c.ejeId));
const ampliado = [...corto, ...extra];
iguales([corto.length, extra.length, completo.length], [20, 12, 60]);
function comparar(grupo, escoger) {
  const respuestas = grupo.map(c => ({tipo:'opcion', casoId:c.id, casoVersion:c.version,
    opcionId:c.opciones[escoger(c)].id}));
  return calcular({ejes, casos:banco, candidaturas, registro:{...registro, respuestas, importancias:{}}}).comparacion;
}
for (const elegir of [() => 0, () => 3, c => completo.indexOf(c) % 4]) {
  const resultado = comparar(ampliado, elegir);
  iguales(resultado, comparar(completo, elegir));
  iguales(resultado.candidaturas.filter(c => c.apta).length, 2);
}
iguales(medir(ampliado, distintos), [9,5,0,0]);
iguales(medir(ampliado, listas => listas.filter(l => l.length).length), [11,7,5,2]);

// Un caso ficticio por enunciado para consultar su disponibilidad en el motor.
const todos = e.filter(a => ejesAptos.includes(a.ejeId)).map(a => ({id:a.id, ejeId:a.ejeId, anclas:[a.id]}));
const disponibles = soloValidadas => valoresPorCaso(todos,e,p,{canales:CANALES_DECLARADO,soloValidadas});
const v = disponibles(false), validadas = disponibles(true);
iguales(ref.filter(k => validadas.get(k)?.size).length, 0);
const grupos = ref.map(k => ejesAptos.map(d => todos.filter(t => t.ejeId === d && v.get(k)?.has(t.id)).length));
iguales(grupos.filter(f => f.some(x => x < 3)).sort(), [[1,2,3],[2,0,6],[3,3,2]]);

// Un bit por candidatura, hasta trece. Cada columna dice para quién hay dato.
function conjuntos(orden, eje, limite) {
  const columnas = todos.filter(a => a.ejeId === eje).map(a => orden.reduce((m,k,i) =>
    v.get(k)?.has(a.id) ? m | (1 << i) : m, 0)).filter(Boolean);
  iguales(columnas.length, {D04:18,D06:13,D07:23}[eje]);
  const alcanzan = new Set();
  // uno, dos, tres contienen candidaturas con al menos ese número de datos distintos.
  function elegir(i, faltan, uno, dos, tres) {
    if (!faltan) { alcanzan.add(tres); return; }
    for (let j = i; j <= columnas.length - faltan; j++) {
      const m = columnas[j];
      elegir(j+1, faltan-1, uno|m, dos|(uno&m), tres|(dos&m));
    }
  }
  elegir(0, Math.min(limite,columnas.length), 0, 0, 0);
  // Un subconjunto nunca da una intersección mayor que el conjunto que lo contiene.
  const lista = [...alcanzan];
  return lista.filter(m => !lista.some(b => b !== m && (m & b) === m));
}
function maximos(orden, limite) {
  const n = m => m.toString(2).split('1').length - 1;
  const [a,b,c] = ejesAptos.map(d => conjuntos(orden,d,limite));
  let total = 0;
  for (const x of a) for (const y of b) for (const z of c) total = Math.max(total,n(x & y & z));
  return [a,b,c].map(ms => Math.max(...ms.map(n))).concat(total);
}
for (const limite of [3,4,5,6,Infinity]) {
  const resultado = maximos(ref,limite);
  iguales(maximos([...ref].reverse(),limite), resultado);
  console.log(limite, resultado);
}
for (const [ancla, esperado] of [['A-D07-14',[9,5,3,0]], ['A-D07-06',[9,5,5,1]]]) {
  const grupo = structuredClone(completo);
  for (const caso of grupo.filter(c => c.ejeId === 'D07').slice(2,4)) caso.anclas = [ancla];
  iguales(medir(grupo, distintos), esperado);
}
```
