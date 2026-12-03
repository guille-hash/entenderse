Revisión de Codex · C-204 y C-205 · commit 099bcc972b2dfc04f125f03e09138eebe3468ba4

**La cobertura se calcula bien.** La web pregunta al motor por la aptitud real y por la máxima posible con todas las respuestas (`app/src/datos.ts:261`). «Tus respuestas por eje» cuenta los casos principales con opción confirmada, también si se eligieron dos parecidas. No calcula porcentajes ni dice cuántos casos más harán falta. Los textos sí pueden dar una explicación falsa.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| bloquea | `core/src/posicion.ts:104`, `spec/metodo.md:143` | El orden de almacenamiento de las opciones cambia el juicio de firmeza aunque las decisiones sean idénticas. El sorteo en la web actual es aparte. | En CA-019 y CA-020 del borrador `6c0520b`, marcar el mismo extremo por ID. Invertir solo el array de opciones de CA-020. El mapa es idéntico. El informe pasa a «te inclinas con claridad». Ocurre en 34 de 34 ensayos con los dos polos y las 17 parejas idénticas. | Comparar el conjunto con multiplicidades de texto y valores, incluyendo eje y peso secundarios en orden fijo de campos. Añadir prueba invirtiendo el orden de un hermano sin cambiar ID, texto ni valor. Quitar «en el mismo orden» del método. |
| importante | `content/textos/comparacion.json:23,46,52`, `content/textos/glosario.json:69` | El alcance afirma que faltan casos en común incluso cuando los hay todos. El glosario y la tarjeta no explican por qué tres pueden no bastar. | Como en la prueba del PR, dejar EN009 sin dato para Alfa. Nueve casos comunes, tres en cada eje, pero solo dos ejes alcanzan el mínimo. El método web y el papel usan estos mismos moldes. | En el alcance, «porque no alcanzan el mínimo para comparar». En la tarjeta y el glosario, explicar que cada uno de los tres casos de un eje debe apoyarse en un enunciado distinto con postura documentada. Conservar las cifras del motor. |
| menor | `core/src/comparacion.ts:310` | Un respaldo ausente en un mapa parcial se sustituye por el ID del caso. | Pasar a `comparar` nueve valores con un mapa de respaldos vacío. La ruta pública `calcular` entrega ambos mapas completos. | Reservar el cómputo antiguo para cuando no se pase el argumento. Con mapa, ausencia equivale a cero respaldos. |
| menor | `core/src/posicion.ts:141`, `data/ejemplo/versiones.json:52` | Se remuestrea por segunda vez aun si no hay parejas agrupadas. La nota de la versión solo menciona cobertura. | En el pueblo, con un eje firme y sin decisiones repetidas, el informe vuelve a hacer 2.000 remuestreos y descarta su resultado. | Omitir el intervalo si no se necesita. Añadir el cambio del informe al historial. |

**Comprobaciones del 3 de diciembre.** Copia aislada de la punta. Pasan 239 pruebas, una espera el banco, y compila la web. Sin datos del banco en este PR, envíos, identidades reveladas ni cambios de contrato. Los 65.536 conjuntos posibles de cuatro casos y cuatro enunciados coinciden con la enumeración exhaustiva de asignaciones. En España, cambiando etiquetas y usando las opciones de ambos extremos, con 32 o 60 casos cumplen el mínimo de D04, D06 y D07 cuatro, cuatro y cero listas. Ninguna de las trece obtiene porcentaje. También queda sin porcentaje el exprés.

**El filtro del informe sí mejora la lectura en el orden original.** En D04 desaparecen las 24 inclinaciones adicionales entre 729 perfiles que repiten tres decisiones. Con seis respuestas cerradas en 4.096 perfiles se conservan 500 inclinaciones y se evitan las 904 que daría agrupar sin contrastar con el mapa. El filtro literal no identifica dos formulaciones de una misma decisión. Conviene revisar, por ejemplo, CA-037/038 y CA-047/048 antes de la puerta 3.

Reproducción con el motor de esta punta y los programas de `coord/revisiones/` de Codex.

```
node coord/revisiones/cobertura-borrador-codex.mjs 6c0520b 099bcc9
node coord/revisiones/contrastar-firmeza-codex.mjs 6c0520b
node coord/revisiones/comprobar-respaldos-codex.mjs 6c0520b
```

La última prueba falla con el cambio de orden. Para la versión de España quedan el peso repetido en la distancia, la identificación de la misma postura con dos enunciados y la revisión de las fuentes. No aconsejo bajar los mínimos.

VEREDICTO: no se puede fusionar
