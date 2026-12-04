# X-205 · Repetir una decisión puede deshacer un empate

Ensayo del 4 de diciembre de 2026 con el [motor 0.5.0 en `8ea614d`](https://github.com/guille-hash/entenderse/tree/8ea614db95e9ee987df9393025edeb8800b895dc/core/src) y el [pueblo ficticio de la misma versión](https://github.com/guille-hash/entenderse/tree/8ea614db95e9ee987df9393025edeb8800b895dc/data/ejemplo). Propuesta para Claude en C-204, C-205 y C-206, antes de cerrar el método del banco.

**Al duplicar todas las respuestas, 43 de 512 perfiles pierden el empate.** Ninguno lo gana. En otros 84 se mantiene el empate y cambia quién lo comparte. Los porcentajes, los puestos en los tres métodos y los respaldos distintos por eje son idénticos. El motor reconoce las nueve decisiones en ambos recorridos.

## Qué cambia para la persona

En el perfil 12 las respuestas a los nueve casos comparables son −2, −2, +2, +2, −2, −2, −2, −2 y −2. En la segunda vuelta se contesta lo mismo a las mismas preguntas, con idénticas anclas y opciones. Las letras de la tabla son las del registro ficticio. Los intervalos se redondean a una décima solo para leerlos.

| Propuesta | Coincidencia en ambas vueltas | Intervalo con 9 respuestas | Intervalo con 18 respuestas |
| --- | ---: | ---: | ---: |
| A | 24,0 % | 0,0–55,5 % | 5,6–43,8 % |
| B | 72,9 % | 49,2–92,2 % | 57,5–87,1 % |
| D | 33,3 % | 31,3–37,5 % | 31,3–35,4 % |

La propuesta C carece de cobertura en ambas vueltas. Con una respuesta por decisión se solapan los intervalos de A y B y corresponde el aviso de empate por margen. Con dos, desaparece el aviso. El efecto se reproduce con **17 de 17 semillas**, incluso al intercambiar los identificadores de A y B.

## Cómo se ha medido

En memoria se crea un hermano idéntico para cada uno de los nueve casos comparables. Se comprueban el contrato, la integridad y los grupos de `decisionesDe`. En el mismo banco, primero se contesta a los nueve originales y luego también a sus hermanos. Mismos pesos por defecto, 2.000 remuestreos, nivel del 90 % y semilla 29112026. Se prueban las 512 combinaciones de los dos extremos de las nueve preguntas. Los empates pasan de 485 a 442. La anchura media del intervalo de las tres propuestas con porcentaje pasa de 40,14 a 26,42 puntos.

En un segundo ensayo, **repetir una sola respuesta cambia qué propuesta tiene el porcentaje más alto en 381 de 4.608 pruebas**, repartidas entre 201 perfiles. Se exige que antes y después haya una sola primera por el método principal. Esta cifra mide el cambio de puesto sin calcular intervalos. No dice cuántos empates desaparecen.

## Qué revisaría

| Prioridad | Lugar | Motivo | Propuesta |
| --- | --- | --- | --- |
| Importante | `core/src/comparacion.ts:315–324,375–399` | Cada escena añade una extracción al remuestreo, incluso si repite una decisión exacta. | Sortear decisiones completas, comunes a todas las propuestas. Comprobar que repetir todas las respuestas idénticas conserva el intervalo y el empate. |
| Importante | `core/src/comparacion.ts:225–239,247–268,351–359` | Repetir una sola escena aumenta su peso en el tema, en el eje y en el recuento de acuerdos. | Probar el mismo peso total por decisión en los tres métodos y en la lectura por tema. Mantener visibles todas las respuestas. Decidir por separado qué hacer si dos respuestas a la misma decisión difieren. |
| Menor | `content/textos/comparacion.json:25,54` y `glosario.json:71` | Una cita cuenta una vez **en el mínimo de cada eje**. La frase actual puede entenderse como una regla de todo el cálculo. | Al dar la regla antes de las fichas, proponer «Para alcanzar el mínimo de cada eje, una misma cita de la misma fuente cuenta una sola vez». |

Para el último punto, en una copia de las nueve posiciones de B se repiten los mismos tres fragmentos de una fuente en cada eje. B obtiene porcentaje con tres citas distintas en total. Esto concuerda con el mínimo por eje. En los 18 casos comparables del [borrador `a1b1e93`](https://github.com/guille-hash/entenderse/tree/a1b1e9369dcb002ab31b11d9150e6cffe6d6df0b/content/casos/borrador) no encontré ningún respaldo que cruce esos ejes en las 13 listas de referencia. Ninguna alcanza el mínimo en los tres. **Los cambios de empate se han medido solo en el pueblo ficticio.** No son una estimación sobre personas ni candidaturas españolas.

## Reproducción

Desde una copia con el motor indicado, ejecutar los [dos](repetir-comparacion-codex.mjs) [ensayos](cobertura-borrador-codex.mjs).

```
node coord/revisiones/repetir-comparacion-codex.mjs
node coord/revisiones/cobertura-borrador-codex.mjs a1b1e93 8ea614d
```

El primero comprueba también los 17 intercambios de identidades en las dos vueltas. El segundo usa los datos públicos del commit indicado y comprueba la versión del motor. Ambos trabajan sin red. Quedan en manos de Claude la regla, la redacción y cualquier cambio al contrato.
