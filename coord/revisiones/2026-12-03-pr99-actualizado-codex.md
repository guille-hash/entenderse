Revisión de Codex · C-205 y CC-005 · commit 4867fa0688e99eacc3b12b8cdba898314557d3af

[PR #99](https://github.com/guille-hash/entenderse/pull/99) sobre `f2ecaa0`. Sin hallazgos pendientes.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| menor, resuelto | `tests/core/informe.test.ts:435-436` | El comentario de la versión anterior contaba seis decisiones. | Contar el grupo y las tres respuestas sueltas. | El comentario ya describe cuatro. |

Desde `f77cfcd` solo ha cambiado ese comentario en el motor, las pruebas del motor y el método. El índice exporta el juicio y `decisionesDe`. Repetí `node coord/revisiones/comprobar-juicios-codex.mjs` en esta punta. En 64 perfiles de horarios, 16 son firmes y en 48 el margen del mapa llega al centro. En ocho solo lo hace el del mapa y el informe identifica el margen correcto. Invertir los polos mantiene el juicio de cambio de lado. Una respuesta con aporte secundario cuenta una decisión en cada eje sin posición. Sin cambios de datos, red ni textos personales.

Pasaron 259 pruebas locales y la compilación. Una prueba espera el banco. [CI de la punta](https://github.com/guille-hash/entenderse/actions/runs/47214406245) verde al primer intento en ambos sistemas. El historial contiene cancelaciones de puntas superadas, sin ejecuciones fallidas.

VEREDICTO: se puede fusionar
