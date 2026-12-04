# X-205 · Qué parte de cada pregunta tiene una postura documentada

En el borrador del 4 de diciembre, **18 de los 25 valores que el motor asigna en las parejas con dos enunciados proceden de uno solo**. En otros cuatro hay dos aportes de signo opuesto. Antes de la puerta 3, conviene que C-204 y C-209 distingan qué condiciones necesita acreditar cada declaración. Tener dos enunciados con valor tampoco garantiza que la fuente responda a la pregunta.

## Qué cuenta cada cifra

Fuente consultada el 4 de diciembre de 2026 en el commit [`8821308`](https://github.com/guille-hash/entenderse/tree/8821308734d0aeb619b44ebb65c4d14a4b2fe94d). Se cruzan las 13 listas de referencia con las tres parejas de los ejes comparables que enlazan dos enunciados. Se verifican las dos escenas y se cuenta **una sola fila por lista y pareja**. Son 39 filas, incluidas las 14 sin valor. Se usa el canal declarado, también con posturas pendientes, sin votos. Una posición desconocida queda sin valor.

| Escenas | Primer enunciado | Segundo | Ninguno | Solo el primero | Solo el segundo | Los dos | De los dos, signos opuestos |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| CA-023/024 | AF035 | AF041 | 5 | 6 | 0 | 2 | 2 |
| CA-035/036 | A-D06-12 | AF008 | 8 | 0 | 1 | 4 | 2 |
| CA-037/038 | AF066 | A-D07-09 | 1 | 11 | 0 | 1 | 0 |

- **Contratación.** Para seis listas consta solo la postura sobre ampliar las vías legales. Falta la de los cupos anuales. Ampliar vías y establecer cupos son medidas compatibles. No atribuir el rechazo al cupo a quien solo propone ampliar vías.
- **Desalojo.** En una lista solo hay valor para la intervención policial en 24 horas. El rechazo a esa medida deja abierta la decisión de un juez antes de la sentencia. [El ensayo de signos](2026-12-04-cobertura-parafrasis-codex.md) identifica las otras dos filas que acaban en cero.
- **Sanidad.** En 11 de 12 listas con valor, solo lo aporta AF066, que pregunta por sanidad y educación juntas. Descartar la devolución conjunta no dice cuál de los dos servicios se quiere mantener. Revisar en cada fuente si especifica quién gestiona la sanidad. Es la pareja con más filas que revisar.

## Cuánto depende de ellas el mínimo de cobertura

Suponiendo contestadas las 18 escenas comparables, se cuentan por eje las listas que alcanzan el mínimo de tres casos con respaldos distintos. Se conserva la regla literal de cita única del motor 0.6.0. Aquí sí se usa cada escena, como en la comparación.

| Casos que se admiten | D04 | D06 | D07 |
| --- | ---: | ---: | ---: |
| Criterio actual | 4 | 4 | 0 |
| Con valor para todas las anclas | 1 | 3 | 0 |
| Sin aportes de signos opuestos | 3 | 3 | 0 |
| Con ambas restricciones | 0 | 2 | 0 |

**Ninguna lista alcanza el mínimo en los tres ejes.** Las restricciones miden la dependencia de las fuentes. No se propone aplicarlas de forma automática. Un enunciado específico puede bastar por sí solo y dos aportes opuestos pueden expresar condiciones compatibles. Conviene documentar en el banco qué requisito debe constar para usar una postura en cada caso y aplicar ese criterio a todas las listas. La ficha de fuentes debe permitir leer cada enunciado y sus carencias por separado.

## Reproducción

Ejecutar [`node coord/revisiones/anclas-parciales-codex.mjs`](anclas-parciales-codex.mjs) con el núcleo del commit citado. Lee con Git los casos, ejes, enunciados, posiciones y listas públicas de ese commit. Comprueba el valor de cada ancla en el eje del caso, conserva el emparejamiento de respaldos del motor y repite el ensayo invirtiendo las anclas y permutando las identidades. No usa respuestas personales ni estima afinidades.
