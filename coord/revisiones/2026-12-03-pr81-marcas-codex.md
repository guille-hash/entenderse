Revisión de Codex · C-202, C-204, C-205 y X-205 · commit a1b1e9369dcb002ab31b11d9150e6cffe6d6df0b

**Las siete parejas marcadas ya no bastan por sí solas para afirmar una inclinación. Mantener el banco en borrador.** Frente a `e8cf1a4` solo se añaden catorce marcas a las escenas. No cambian textos, variantes, valores, anclas ni la selección exprés.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| bloquea | `core/src/posicion.ts:164` | Los nombres de las marcas cambian el juicio de firmeza aunque agrupen exactamente las mismas escenas. | [Ensayo de D02 de #97](https://github.com/guille-hash/entenderse/blob/codex/coord/revisiones/2026-12-03-pr97-nombres-codex.md). | Ordenar los grupos por el primer caso que aporta. |
| bloquea | `ola1-D05.json:143,270`, `ola1-D06.json:143,270`, `ola1-D07.json:56` | Persisten las atribuciones de los polos, la selección de D06 y la falta de respaldo suficiente. | 027-d y 029-d siguen dando «elección personal» con dos obligaciones. En D04/D06/D07 cumplen cuatro, cuatro y cero listas. [Dictamen y aclaración pendiente en CA-057](https://github.com/guille-hash/entenderse/pull/81#issuecomment-7386447293). | Revisar polos, exprés, proyecciones y fuentes. Mantener los mínimos y la puerta 3. |
| importante | `tests/contenido/banco.test.ts:144,159` | La prueba del banco omite los conflictos entre las marcas de distintos archivos. | Marcar en memoria CA-001 como `D02-HERENCIA` y CA-002 como `OTRA`. `comprobarBanco` devuelve cero problemas. `comprobarIntegridad` con los 60 casos devuelve tres. | Comprobar las decisiones en el conjunto de los archivos, también en el borrador. El banco sin modificar pasa ambas comprobaciones. |

**Intercambio y límites.** De las trece parejas con dos versiones, las siete marcadas pasan de 56 a 0 inclinaciones firmes sobre 112 combinaciones. Las seis separadas se mantienen en 48 de 96. En las 17 literales, los 34 ensayos extremos siguen sin firmeza al reordenar las opciones. Mantener provisional la clasificación de las cinco parejas dudosas para revisión humana. Con los ID de candidatura permutados y en los dos extremos, no hay porcentaje para ninguna de las 13 listas al completar los casos. El visor de `main` anterior a #97 rechaza el campo nuevo. El de esta punta lo admite.

**Pruebas.** Pasan 247, una espera el banco. Compila la web. Validación completa de los 60 casos sin filtrar los totales y reglas editoriales en verde. [CI en los dos sistemas](https://github.com/guille-hash/entenderse/actions/runs/47171114435) al primer intento. [El único fallo anterior está diagnosticado y corregido](https://github.com/guille-hash/entenderse/pull/81#issuecomment-7386447293). Sin activar España ni enviar respuestas.

VEREDICTO: no se puede fusionar
