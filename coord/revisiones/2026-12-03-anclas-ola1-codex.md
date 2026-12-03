# X-205 · ¿Responde cada postura a la pregunta del caso?

**Revisar también el eje territorial antes de la puerta 3.** En la [rejilla de 50 casos](https://github.com/guille-hash/entenderse/blob/80c97c2f6538248788cbb53d3a0d703f8fa2043e/content/casos/rejilla-ola1.md) nueve candidaturas tendrían tres casos en común en ese eje. Si se dejan fuera dos preguntas cuya respuesta se deduce de decisiones diferentes, la cifra baja a cero. Esto se añade al problema ya documentado de [Seguridad y libertades](2026-12-03-cobertura-rejilla-codex.md).

Revisión del 3 de diciembre de 2026 sobre `80c97c2` para C-202 y C-204. Se contrastan la escena, el enunciado que la conecta con las candidaturas y el extracto guardado en cada posición. Se evalúa esa conexión, sin afirmar cuál es la postura real de ninguna candidatura ni qué dice hoy la ley. Aún faltan las opciones de respuesta y la validación humana.

## Tres asociaciones que conviene cambiar

| Caso | Qué recibe la persona | Qué utiliza el motor | Qué haría |
| --- | --- | --- | --- |
| D07-3 | Cuánto temario de primaria debe ser común. | Las seis posturas disponibles proceden de A-D07-14, la prueba de acceso a la universidad. A-D07-08, sobre el currículo, carece de valor en las trece. | Mantener la escena para el mapa y buscar evidencia sobre el currículo. Si se quiere preguntar por una prueba común, situar la escena en el acceso a la universidad y revisar cada cita. |
| D07-2 | Quién puede decidir abrir un centro de salud por la tarde. | Once valores deducidos de un modelo federal (A-D07-02) o de completar traspasos estatutarios (A-D07-13). | Preguntar por el traspaso concreto que respalda cada fuente, o dejar el horario fuera de la comparación. |
| D06-5 | Quién debe decidir un desalojo y en qué plazo. | AF008 exige 24 horas y prescindir de una decisión judicial. A-D06-12 habla de una medida cautelar antes de la sentencia. En tres de las cinco candidaturas, quitar A-D06-12 cambia el valor. | Separar plazo y control judicial. Pedir evidencia de ambos para atribuir la postura que une las dos condiciones. |

**Intercambio de etiquetas.** Para D07-3, una persona puede defender una prueba común al final del bachillerato y currículos de primaria diferentes. También puede defender un currículo común y pruebas distintas. El criterio de evidencia debe admitir ambos pares. En las citas guardadas para A-D07-14, F0059 menciona la prueba y F0045 también menciona el currículo. F0044 y F0008 hablan del distrito universitario. F0073 y F0028 hablan de la autonomía educativa. Examinar cada una por separado evita trasladar las seis respuestas en bloque.

En AF008, los extractos F0080 y SIN-POS-5C3A183CD175 mencionan un plazo de 48 horas. Uno recibe −1 y el otro +1. Ninguno de esos dos extractos explicita qué ocurre sin una decisión judicial. Pedir la misma prueba en ambos sentidos y revisar las fuentes completas antes de asignarles un valor. En D04-4 sigue siendo relevante la advertencia del [revisor de Claude](https://github.com/guille-hash/entenderse/blob/80c97c2f6538248788cbb53d3a0d703f8fa2043e/coord/revisiones/2026-12-03-rejilla-ola1-revisor.md) sobre residencia y nacionalidad. Allí se asignarían nueve valores.

## Qué cambia al retirar cada pregunta

Con una respuesta útil a cada caso, en D07 hay datos para 12, 11, 6, 0 y 8 candidaturas en los casos 1 a 5, respectivamente.

| Escenario de D07 | Candidaturas que alcanzan tres casos en el eje |
| --- | ---: |
| Rejilla inicial | 9 de 13 |
| Sin el caso 3 | 7 de 13 |
| Sin el caso 2 | 4 de 13 |
| Sin los casos 2 y 3 | 0 de 13 |

## ¿Basta con cambiar los casos?

Para estimar cuánto margen hay, conté una sola vez cada enunciado apto del eje en **todo el catálogo**, sin límite de casos. Se incluyen los valores declarados pendientes de revisión, también los ceros explícitos. Se excluyen los votos, las ausencias y los rechazos. La última columna suma lo que le falta a cada candidatura para llegar a tres enunciados distintos en el eje.

| Eje | Enunciados aptos | Con algún valor | Candidaturas con al menos tres | Valores que faltan como mínimo |
| --- | ---: | ---: | ---: | ---: |
| D04 · Inmigración | 22 | 18 | 11 de 13 | 3 |
| D06 · Seguridad y libertades | 17 | 13 | 11 de 13 | 4 |
| D07 · Modelo territorial | 25 | 23 | 12 de 13 | 1 |

**Diez de las trece** llegan a tres enunciados en los tres ejes a la vez. Bajo esta condición de variedad, hacen falta al menos ocho valores documentados más para llegar a las trece, incluso antes de exigir escenas equilibradas y citas pertinentes. El motor cuenta *casos*. Este ensayo cuenta *enunciados distintos*, que todavía pueden compartir una misma fuente o medida. No predice cuántas candidaturas pasarán en el banco de 60 casos. Al exigir validación de politólogo, hoy el recuento es cero en todo el ensayo.

Propongo conservar el recorrido fijo y el mínimo de P-047. Antes de congelarlo, comprobar por separado si cada cita sostiene el enunciado, si este responde a la pregunta y si dos casos hermanos dependen de la misma postura. Publicar cobertura y límites para todas las candidaturas con la misma regla. Ningún hueco debe impedir leer el mapa personal.

## Reproducción

Los [enunciados](https://github.com/guille-hash/entenderse/blob/80c97c2f6538248788cbb53d3a0d703f8fa2043e/data/enunciados.json), las [posiciones con sus citas](https://github.com/guille-hash/entenderse/blob/80c97c2f6538248788cbb53d3a0d703f8fa2043e/data/posiciones.json) y las [13 referencias](https://github.com/guille-hash/entenderse/blob/80c97c2f6538248788cbb53d3a0d703f8fa2043e/data/legislatura.json) se leen del mismo commit público. Ejecutar con `node --input-type=module` en ese commit. La entrada a `valoresPorCaso` contiene solo los tres campos que usa para proyectar. Los recuentos se conservan en las trece rotaciones de etiquetas y con las direcciones de los enunciados invertidas.

```js
import { execFileSync } from 'node:child_process';
import { deepStrictEqual } from 'node:assert';
import { CANALES_DECLARADO } from './core/src/index.ts';
import { valoresPorCaso } from './core/src/comparacion.ts';
const archivo = p => execFileSync('git', ['show', '80c97c2:' + p],
  { encoding:'utf8', maxBuffer:10_000_000 });
const dato = k => JSON.parse(archivo('data/' + k + '.json'));
const { referencia } = dato('legislatura');
const { posiciones } = dato('posiciones');
const { enunciados } = dato('enunciados');
const ejes = ['D04','D06','D07'];
const casos = archivo('content/casos/rejilla-ola1.md').split('\n')
  .filter(f => /^\| D0[467]-\d \|/.test(f)).map(f => {
    const [,id,,anclas] = f.split('|').map(s => s.trim());
    return {id, ejeId:id.slice(0,3), anclas:anclas.split(/,\s*/)};
  });
const indice = enunciados.filter(e => ejes.includes(e.ejeId) && e.aptoProyeccion !== false)
  .map(e => ({id:e.id,ejeId:e.ejeId,anclas:[e.id]}));
function medir(ref, datos, anclas, soloValidadas = false) {
  const v = valoresPorCaso([...casos,...indice], anclas, datos,
    { canales:CANALES_DECLARADO, soloValidadas });
  const tiene = (k,id) => v.get(k)?.has(id) ?? false;
  const cuenta = (k,lista) => lista.filter(c => tiene(k,c.id)).length;
  const filas = casos.map(c => ref.filter(k => tiene(k,c.id)).length);
  const territorial = [[],['D07-3'],['D07-2'],['D07-2','D07-3']].map(omitir => {
    const resto = casos.filter(c => c.ejeId === 'D07' && !omitir.includes(c.id));
    return ref.filter(k => cuenta(k,resto) >= 3).length;
  });
  const grupos = ejes.map(id => indice.filter(c => c.ejeId === id));
  const potencial = grupos.map(g => [g.length, g.filter(c => ref.some(k => tiene(k,c.id))).length,
    ref.filter(k => cuenta(k,g) >= 3).length,
    ref.reduce((n,k) => n + Math.max(0,3-cuenta(k,g)),0)]);
  const comunes = ref.filter(k => grupos.every(g => cuenta(k,g) >= 3)).length;
  const curriculo = ref.filter(k => tiene(k,'A-D07-08')).length;
  const acceso = ref.filter(k => tiene(k,'A-D07-14')).length;
  const cambios = ref.filter(k => tiene(k,'AF008') && v.get(k).get('AF008') !== v.get(k).get('D06-5')).length;
  return {filas, territorial, potencial, comunes, curriculo, acceso, cambios};
}
const base = medir(referencia, posiciones, enunciados);
for (let paso = 0; paso < referencia.length; paso++) {
  const girar = id => referencia.includes(id) ? referencia[(referencia.indexOf(id)+paso)%referencia.length] : id;
  const datos = posiciones.map(p => ({...p,candidaturaId:girar(p.candidaturaId)}));
  const anclas = enunciados.map(e => ({...e,direccion:-e.direccion}));
  deepStrictEqual(medir(referencia,datos,anclas), base);
}
console.log(base, medir(referencia,posiciones,enunciados,true));
```
