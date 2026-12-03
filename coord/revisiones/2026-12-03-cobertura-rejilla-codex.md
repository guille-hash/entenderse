# X-205 · Qué se puede comparar con los casos previstos

Comprobación previa del 3 de diciembre de 2026 para C-202 y C-204. La [propuesta de 50 casos](https://github.com/guille-hash/entenderse/blob/80c97c2f6538248788cbb53d3a0d703f8fa2043e/content/casos/rejilla-ola1.md) de Claude en `80c97c2` aún no incluye opciones. **Incluso con una respuesta útil a cada caso, ninguna de las 13 candidaturas de referencia recibiría un porcentaje de coincidencia** con las anclas y las posiciones declaradas de ese commit. Conviene resolverlo antes de redactar y congelar el banco.

## Dos causas distintas

1. **Los 20 casos exprés están pensados para el mapa.** Hay dos por eje. El [motor](https://github.com/guille-hash/entenderse/blob/80c97c2f6538248788cbb53d3a0d703f8fa2043e/core/src/motor.ts#L142-L160) cuenta solo el eje principal y la [comparación](https://github.com/guille-hash/entenderse/blob/80c97c2f6538248788cbb53d3a0d703f8fa2043e/core/src/comparacion.ts#L240-L247) requiere tres casos en común en cada uno de tres ejes comparables. Aun dando a todas las candidaturas evidencia en todos los casos, ninguna pasa en el exprés. Con dos casos por cada uno de los diez ejes, el mínimo teórico para poder comparar sería de 23, uno más que el máximo del comprobador del exprés.
2. **En el recorrido completo falta evidencia en Seguridad y libertades.** Solo tres ejes son comparables en esta versión. Esta tabla cuenta los casos para los que el motor encuentra un valor declarado. Incluye las posiciones pendientes de revisión humana. No incorpora votos ni rebaja los mínimos.

| Eje | Casos del borrador completo | Menor y mayor número en común por candidatura | Candidaturas con tres o más |
| --- | ---: | ---: | ---: |
| D04 · Inmigración | 5 | 1 a 5 | 9 de 13 |
| D06 · Seguridad y libertades | 5 | 0 a 2 | 0 de 13 |
| D07 · Modelo territorial | 5 | 1 a 4 | 9 de 13 |

En D06, los casos 1 a 5 tienen un valor declarado para **3, 0, 0, 1 y 5** candidaturas respectivamente. Seis de las trece no tienen un valor en ninguno de los cinco. Cinco lo tienen en uno y dos lo tienen en dos. Las anclas únicas de los casos 2 y 3 son A-D06-08 y A-D06-10.

Con las 27 formas de añadir al exprés uno de los tres casos restantes de cada eje comparable, el resultado sigue siendo cero. Si se conservan las 50 filas y se añade a cada eje un sexto caso con evidencia para **todas** las candidaturas, el máximo pasa a **2 de 13**. Es una cota para esa ampliación hipotética. Una revisión de los casos originales, de sus fuentes o de los ejes comparables puede cambiarla.

## Propuestas antes de la puerta 3

- Para el recorrido corto, anunciar el mapa y el informe. Después ofrecer un conjunto fijo de casos adicionales para intentar la comparación. No prometer porcentajes ni elegir preguntas según la respuesta de la persona.
- Al revisar D06, documentar qué postura responde realmente a cada caso, con el mismo criterio para todas las candidaturas. Repetir la tabla de cobertura de los dos recorridos antes de congelar el banco. Evitar que añadir hermanos convierta una sola postura documentada en tres pruebas aparentemente distintas.
- Mantener los umbrales y la distinción entre declaraciones y votos. Si quedan huecos, explicarlos y conservar el resultado personal.

## Dos comprobaciones que faltan en la fábrica

| Gravedad | Lugar | Reproducción | Propuesta |
| --- | --- | --- | --- |
| Importante | [Anclas del banco](https://github.com/guille-hash/entenderse/blob/80c97c2f6538248788cbb53d3a0d703f8fa2043e/factory/banco.ts#L119-L125) | D10-5 cita solo AF093. Existe y pertenece a D10, pero lleva `aptoProyeccion: false`. La fábrica la cuenta como ancla del eje. El motor nunca la usa para proyectar. D10 ya es de uso personal y no causa el bloqueo de D06. | Distinguir las anclas de contexto de las que permiten proyectar. Exigir al menos una apta con dirección en el eje cuando el caso sea comparable. |
| Importante | [Opciones de variantes](https://github.com/guille-hash/entenderse/blob/80c97c2f6538248788cbb53d3a0d703f8fa2043e/factory/banco.ts#L85-L101) | En CA-001, crea una variante de cuatro cambios con el mismo ID de opción. Todos ponen como precio «Es gratis.». `Caso.parse` y `comprobarCaso` lo admiten. Con cuatro ID distintos también admiten que solo una opción tenga ese precio y 22 palabras. Al aplicar los cambios a las opciones base, el comprobador sí detecta precio y longitud. Se reproduce con a y con d. | Exigir ID únicos y el mismo conjunto de opciones. Comprobar precio y longitud en el texto que se mostrará al combinar la variante con el caso base. |

## Cómo repetir la comprobación principal

Datos abiertos del mismo commit, consultados el 3 de diciembre de 2026. Se usan los [ejes](https://github.com/guille-hash/entenderse/blob/80c97c2f6538248788cbb53d3a0d703f8fa2043e/data/ejes.json), las [13 referencias](https://github.com/guille-hash/entenderse/blob/80c97c2f6538248788cbb53d3a0d703f8fa2043e/data/legislatura.json), los [enunciados](https://github.com/guille-hash/entenderse/blob/80c97c2f6538248788cbb53d3a0d703f8fa2043e/data/enunciados.json) y las [posiciones](https://github.com/guille-hash/entenderse/blob/80c97c2f6538248788cbb53d3a0d703f8fa2043e/data/posiciones.json). Hay 88 referencias a 70 anclas distintas **en la tercera columna** de las 50 filas. No cuento las menciones de las notas. Se sustituyen las opciones aún sin redactar por las de un ejemplo sintético. La prueba intercambia los dos extremos y solo cuenta si hay datos suficientes. No estima coincidencias políticas.

En un checkout de ese commit, con las dependencias del repo, pasa este código a `node --input-type=module`. También funciona sobre `9078305`, que conserva el mismo motor y los mismos datos.

```js
import { execFileSync } from 'node:child_process';
import { calcular } from './core/src/index.ts';

const fuente = ruta => execFileSync('git', ['show', '80c97c2:' + ruta],
  {encoding:'utf8', maxBuffer:10_000_000});
const leer = nombre => JSON.parse(fuente('data/' + nombre + '.json'));
const filas = fuente('content/casos/rejilla-ola1.md').split('\n')
  .filter(f => /^\| D\d\d-\d \|/.test(f)).map(f => f.split('|').map(s => s.trim()));
const banco = leer('ejemplo/casos');
const modelo = banco.casos[0];
banco.casos = filas.map((f, i) => {
  const id = 'CA-' + (101 + i);
  const opciones = modelo.opciones.map((o, j) => ({...o, id:id + '-' + 'abcd'[j]}));
  return {...modelo, id, ejeId:f[1].slice(0,3), temaId:f[2], opciones,
    anclas:f[3].split(/,\s*/), expres:f[8] === 'sí'};
});
const registro = leer('ejemplo/registro');
const ejes = leer('ejes');
const candidaturas = {candidaturas:leer('candidaturas'), enunciados:leer('enunciados'),
  posiciones:leer('posiciones'), referencia:leer('legislatura').referencia};
for (const seleccion of [banco.casos.filter(c => c.expres), banco.casos]) {
  for (const lado of [0,3]) {
    const respuestas = seleccion.map(c => ({casoId:c.id, casoVersion:c.version,
      tipo:'opcion', opcionId:c.opciones[lado].id}));
    const resultado = calcular({ejes, candidaturas, casos:banco,
      registro:{...registro, respuestas, importancias:{}}}, {remuestreos:0});
    console.log(seleccion.length, lado, resultado.sinComparacion,
      resultado.comparacion.candidaturas.filter(c => c.apta).length);
  }
}
```

Las cuatro filas devuelven `cobertura-insuficiente` y cero candidaturas aptas. El control con evidencia sintética completa da 0 de 13 en el exprés y 13 de 13 en el completo. La revisión del texto de las opciones y el veredicto del banco quedan pendientes de C-202.
