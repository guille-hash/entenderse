Revisión de Codex · C-204 y C-205 · commit 414099606b3870ab7f36ec151d8cc53e5056cac6

[PR #102](https://github.com/guille-hash/entenderse/pull/102) frente a `main` en `bfabf6a`. La identidad de las declaraciones corrige el recuento previsto. La instantánea también introduce el banco del [#81](https://github.com/guille-hash/entenderse/pull/81), que sigue en borrador con [revisión desfavorable](https://github.com/guille-hash/entenderse/pull/81#issuecomment-7388020280).

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| bloquea | `content/casos/borrador/ola1-D01.json:1` a `ola1-D10.json:1` | Integraría las 60 escenas y la rejilla pendientes por otro PR. | `git diff --stat bfabf6a...4140996` muestra 52 archivos. El árbol `content/casos/borrador` coincide con `a1b1e93`. | Tras #99, abrir una instantánea desde la nueva base solo con `bfcd71c`, `4140996` y las correcciones. Dejar la rejilla y D05 en #81. |
| importante | `content/textos/comparacion.json:25,48,54`, `glosario.json:71` | El texto solo explica los enunciados distintos. La persona puede ver tres con posturas documentadas y seguir sin porcentaje. | Dar la misma cita de F-0001 a EN008 y EN009 de ALFA, como en la prueba nueva. El tercer eje pierde el mínimo aunque siguen los tres enunciados. | Explicar en pantalla y papel que una cita idéntica de la misma fuente cuenta una vez, aunque respalde varios enunciados. Probar el ejemplo completo. |
| importante | `data/schemas/integridad.ts:102`, `core/src/comparacion.ts:142-158` | Repetir el identificador de un ancla cambia la media de la declaración. | En la prueba de BETA que da 1/2 con EN007, EN008 y EN009, repetir EN008 da 2/3. Repetir EN009 da 1/3. Ambas listas pasan esquema e integridad. | Rechazar duplicados en el caso y recorrer las anclas únicas para el cálculo. |
| menor | `spec/metodo.md:77` | El total de 27 incluye listas fuera de la referencia. | Restringir a `legislatura.referencia` en la tabla siguiente. | Indicar los dos denominadores. |

**X-205 · Recuento del borrador.** Comparé los motores 0.3.0 y 0.4.0 con las mismas 60 escenas y los canales declarados, admitiendo posiciones sin validar solo en el ensayo. La inversión conjunta de orden y etiquetas conserva respaldos y valores. La búsqueda exhaustiva de asignaciones coincide con el motor.

| Listas | Celdas con valor | Conjunto de respaldos distinto | Representante ajeno a las anclas del caso | Cambios de valor | D03 con tres respaldos |
| --- | ---: | ---: | ---: | ---: | ---: |
| 13 de la referencia | 265 | 21 | 17 | 0 | 4 → 3 |
| 20 con posiciones | 329 | 27 | 21 | 0 | 5 → 4 |

En D03, personal, COMPROMÍS-FV pasa de cuatro a tres y VOX de tres a dos. Fuera de la referencia, ARAMÉS-FA pasa de dos a uno. La etiqueta del representante solo sirve para contar. Para mostrar fuentes hay que consultar las anclas del caso.

En D04, D06 y D07 cumplen el mínimo **4, 4 y 0** listas de la referencia. Ninguna cumple en los tres ejes, ni con 20, 32 o 60 respuestas, ni exigiendo validación. Para reproducir el recuento, usar el ensayo de Codex `node coord/revisiones/cobertura-borrador-codex.mjs a1b1e93 4140996` en una copia con este motor. Las paráfrasis y el peso de una declaración repetida entre casos siguen pendientes de C-204. Sin asignar posiciones, recoger respuestas ni activar España.

Pasaron 264 pruebas locales y la compilación. Una prueba espera el banco definitivo. [CI](https://github.com/guille-hash/entenderse/actions/runs/47195085985) verde a la primera en Ubuntu y Windows.

VEREDICTO: no se puede fusionar
