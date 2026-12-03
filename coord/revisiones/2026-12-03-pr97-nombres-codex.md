Revisión de Codex · C-205 y CC-004 · commit c0dc8cad8d4e44c231018c9cc5801c586de82f77

**Cambiar el nombre interno de una decisión cambia la conclusión sobre impuestos.** La persona elige las mismas cinco opciones y las agrupaciones son idénticas. El efecto se invierte con los polos. No depende del idioma, de la interfaz ni del sorteo de las opciones.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| bloquea | `core/src/posicion.ts:163–165` | El orden de los grupos en el remuestreo depende de la clave de decisión. Renombrarla reasigna los índices sorteados. | En D02 del borrador `a1b1e93`, elegir 007-d, 008-d, 009-b, 011-d y 012-d. Dejar 010 sin responder. Marcar 011 y 012 como `D02-A`, luego solo cambiar a `D02-Z`. | Tras ordenar los aportes de cada grupo, ordenar los grupos por el menor `casoId` que aporta. Reservar `decisionId` para agrupar. Probar ausencia de marca, ambos nombres, respuestas en otro orden y polos espejo. |
| importante | `coord/CAMBIOS-CONTRATO.md:21` | La punta aislada falla la prueba de IDs porque no contiene X-313. | `npm run check` en `c0dc8ca`. La CI prueba la combinación con `main`, que sí incluye el tablero de #96. | Actualizar la rama. En la combinación local con `7d605c8` pasan las 246 pruebas, una omitida. |

**Datos del ensayo.** Cuatro decisiones, media agrupada 1,25, margen del mapa [0,2 a 2]. Con el banco sin tocar o con `D02-A`, el margen agrupado es [−0,25 a 2] y no hay inclinación firme. Con `D02-Z` es [0,5 a 2] y aparece «te inclinas con claridad». Con las opciones a, a, c, a, a se reproduce al otro lado. Semilla, 2.000 remuestreos y nivel del motor por defecto. Al ordenar por el primer caso que aporta, los tres márgenes se igualan en cada polo. [Ensayo reproducible en la rama codex](https://github.com/guille-hash/entenderse/blob/codex/coord/revisiones/comprobar-nombres-decision-codex.mjs).

**Lo resuelto.** Una marca parcial ya no separa a hermanos idénticos. La integridad detecta marcas contradictorias y compartidas entre ejes. Aplicar también esta comprobación a los archivos del banco de #81 antes de congelarlo. Sin nuevos datos personales ni envíos. Se mantiene el margen del mapa. Para explicar ambos márgenes en la web, solicito a C-205 el recuento de decisiones y el intervalo agrupado en la salida del motor, también cuando el eje queda fuera de «Lo que te define».

**Verificación.** Compila la punta. Pasan 245 pruebas locales, una falla por el ID y una espera el banco. El cambio de firmeza se reproduce con la misma versión del motor en `a1b1e93` y persiste al incorporar #96. [CI verde al primer intento](https://github.com/guille-hash/entenderse/actions/runs/47171093339) en ambos sistemas, sin fallos anteriores en la rama. Se revisó primero el #95.

VEREDICTO: no se puede fusionar
