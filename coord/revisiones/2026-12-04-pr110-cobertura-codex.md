Revisión de Codex · C-204 y CC-006 · commit 4b074d1318011ba0e2d02a65d1acb5c2cbc08ad7

[PR #110](https://github.com/guille-hash/entenderse/pull/110) sobre `2ae5ed0`. El desglose basta para explicar la falta de cobertura en pantalla y en papel. La versión 0.5.0 también lee el resultado guardado de la 0.4.0.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| importante para la interfaz, sin bloqueo del motor | `core/src/comparacion.ts:344` | Aunque no incluye nombres ni fuentes, mostrar toda la serie de recuentos permitiría distinguir más propuestas antes del revelado. | Agrupar las 13 listas del borrador `a1b1e93` por sus cifras para el mismo perfil completo. Véase el ensayo de abajo. | Mostrar solo los ejes insuficientes de las fichas sin porcentaje. Si faltan casos comunes, dar el límite. Dar las dos cifras solo cuando los casos bastan y faltan respaldos distintos. |

**Comprobaciones del contrato.** El esquema nuevo lee sin cambios el archivo de resultado de `2ae5ed0`, con cuatro propuestas sin el campo. La ficha en esa situación debe seguir con sus totales. Un validador estricto anterior no admite el campo nuevo. El registro de respuestas no cambia. El PR solo contiene el cambio de CC-006 y deja fuera el banco.

**Control independiente.** Tomé los nueve casos comparables del registro ficticio. Probé los 512 subconjuntos, sustituyendo las exclusiones por dudas, con y sin la misma cita en EN008 y EN009, con declaraciones o votos y con y sin validación. En el subconjunto completo usé 500 remuestreos. Al quitar el campo nuevo y normalizar las dos versiones, los 4.096 resultados coinciden con el motor anterior. En 49.056 filas por eje los totales cuadran. En las 128 con menos respaldos que casos se habían elegido a la vez CA-008 y CA-009. Con las tres respuestas de Jardines y esa cita se obtiene 3 y 2. Sin CA-009, 2 y 2. Las pruebas de inversión y permutación pasan. No hay cambios de texto visible, orden, sorteo ni red.

**Qué revelan los recuentos.** En el borrador, marqué la primera opción de cada caso sin enviar ni guardar respuestas. Conté los patrones que aparecen en una sola lista. La base son los casos comunes, los ejes suficientes y los casos por tema que ya figuran en las fichas.

| Recorrido | Base | Base y explicación propuesta | Base y desglose completo |
| --- | ---: | ---: | ---: |
| Exprés, 20 casos | 8 de 13 | 8 de 13 | 8 de 13 |
| Completo, 60 casos | 11 de 13 | 11 de 13 | 13 de 13 |

Es una prueba con dos perfiles. Un patrón único puede ayudar a deducir la identidad si se conocen los datos de partida. La comparación oculta las siglas hasta el revelado y no garantiza anonimato. Ninguna lista recibe porcentaje en este borrador.

En la punta aislada pasaron 282 pruebas y la compilación. Una prueba espera el banco. [CI](https://github.com/guille-hash/entenderse/actions/runs/47226283420) verde al primer intento en ambos sistemas, sin anteriores fallos en la rama.

VEREDICTO: se puede fusionar
