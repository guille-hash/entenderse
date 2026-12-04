Revisión independiente · C-205 · commit a294c30

Subagente independiente que no escribió el cambio (4-dic, 2 h). Resumen de su informe y de cómo se atendió.

| Gravedad | Archivo y línea | Problema | Atendido |
| --- | --- | --- | --- |
| bloquea | `spec/metodo.md:32` (§2) | El commit decía que el margen de la **posición por eje** también sortea decisiones; `posiciones()` sigue sorteando casos. Con cuatro hermanos idénticos su intervalo pasa de [−1, 1,5] a [−0,625, 1,125]. | Sí: §2 vuelve a «remuestreo de casos» y §3.3 punto 5 aclara que el mapa sigue por casos y que la firmeza del informe ya reevalúa con decisiones agrupadas. Llevar el sorteo por decisión al mapa queda para P-049. |
| menor | `tests/core/motor.test.ts` | La equivalencia sin repetidas solo se probaba de forma indirecta. | Sí: prueba directa de `comparar` sin mapa y con un mapa de decisiones de un caso, con intervalo calculado. |
| menor | `tests/core/motor.test.ts` | Sin prueba de grupos marcados con `decisionId` ni del cambio de nombre de la marca. | Sí: gemelos con otra pregunta unidos solo por `decisionId`; renombrar y reordenar las marcas no cambia nada y duplicar no cambia el margen. |
| menor | `spec/metodo.md:88` | «Remuestreo de los casos» contradecía la frase siguiente. | Sí: «remuestreo de las decisiones». |

Comprobado por el revisor: la prueba nueva falla con el motor 0.5.0 (los intervalos de ALFA y GAMMA se estrechan, por ejemplo de [31,25, 57,81] a [33,04, 50,78]); el resultado no depende del orden de respuesta, de los nombres de candidatura ni de los de `decisionId`; casos límite sin problemas; 60 casos y 2.000 remuestreos en unos 35 ms.

VEREDICTO del revisor sobre `a294c30`: no se puede fusionar (por el bloqueo de documentación, ya corregido).
