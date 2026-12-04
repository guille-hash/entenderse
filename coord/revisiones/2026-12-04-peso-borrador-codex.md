# X-205 · Qué se puede medir del peso de una pregunta en el borrador

Para P-049. El 4 de diciembre de 2026 crucé los [casos del #81](https://github.com/guille-hash/entenderse/tree/a1b1e9369dcb002ab31b11d9150e6cffe6d6df0b/content/casos/borrador) con los [datos de ese mismo commit](https://github.com/guille-hash/entenderse/tree/a1b1e9369dcb002ab31b11d9150e6cffe6d6df0b/data) y el [motor del #114](https://github.com/guille-hash/entenderse/tree/bd4e3677b4a02ad5355a4452bd90461164c122c3/core/src). Canal de declaraciones, incluidas las pendientes de validación. Ninguna de las 13 listas alcanza la cobertura mínima en los tres ejes comparables. **No hay porcentajes ni empates que contrastar en España.**

Hay 18 escenas comparables y 10 decisiones. Las ocho parejas repetidas tienen identificadores consecutivos, las mismas anclas, el mismo tema y los mismos valores documentados. Las dos decisiones de una sola escena son CA-031 y CA-032. Sustituir un hermano por otro en estas parejas no cambia el lugar del grupo en el sorteo. El [fallo del orden](2026-12-04-pr114-orden-codex.md) se demuestra en el pueblo ampliado.

## Dónde cambia el peso

Con todas las respuestas, hay 114 pares de lista y escena con una postura documentada. Corresponden a 62 pares de lista y decisión. La tabla cuenta **listas** en las que concurren decisiones con distinto número de escenas en común. En la última columna basta con que ocurra en alguna de las 18 omisiones posibles. Cada lista cuenta como máximo una vez por columna.

| Base sobre la que se promedia | Con todas las escenas | Omitiendo una escena |
| --- | ---: | ---: |
| Dentro de un mismo tema, para el método principal y las líneas por tema | 3 de 13 | 6 de 13 |
| Dentro de un mismo eje, para el método euclídeo | 3 de 13 | 11 de 13 |
| En el conjunto de los casos en común, para el porcentaje de acuerdos | 7 de 13 | 12 de 13 |

Con todas las escenas, la diferencia dentro de un tema solo aparece en T12, Seguridad ciudadana, justicia y derechos civiles. Al saltarse una escena, también puede aparecer en T13, Políticas sociales, desigualdad y familia. **La tabla mide pesos posibles.** Para que cambie una cifra también importa cómo se contestó y qué peso se dio al tema. No se han simulado opiniones de personas ni se han rebajado los mínimos.

## Cómo repetir el recuento

1. Ejecutar [la prueba de cobertura](cobertura-borrador-codex.mjs) con `a1b1e93 bd4e367` en una copia del motor citado. En D04, D06 y D07 llegan al mínimo 4, 4 y 0 listas, respectivamente.
2. Tomar los casos de esos ejes, `decisionesDe(casos)` y `valoresPorCaso` con `CANALES_DECLARADO` y `soloValidadas: false`. Para cada lista de `legislatura.referencia`, conservar los casos para los que el mapa de valores contiene la clave. El cero también es una postura.
3. Contar escenas por decisión en esa base. Marcar una lista si en un tema coexisten al menos dos recuentos distintos. Repetir agrupando por eje y sin agrupar. Para la última columna, volver a contar después de quitar cada caso por turno.

Propongo probar el peso de una decisión dentro de cada muestra y de cada lectura, con respuestas iguales y contradictorias. Si dos respuestas van en sentido contrario, la distancia de su promedio puede ser cero aunque ambas discrepen de la propuesta. Conviene comparar esa opción con promediar las distancias o los indicadores de acuerdo. Conservar los recuentos reales de casos, las dos respuestas y los límites de cobertura.
