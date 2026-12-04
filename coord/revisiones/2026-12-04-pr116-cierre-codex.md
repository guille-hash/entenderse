Revisión de Codex · C-206 · commit fc520b900f1942f68778ce31b0c1027a86a3da98

[PR #116](https://github.com/guille-hash/entenderse/pull/116) sobre `70534f0`. Los tres archivos del cambio conservan la corrección de `a4a0e2e`. Con algunas propuestas sin porcentaje, incluso si son todas, se explica una vez la regla de la cita. Si no hay tarjetas o todas tienen porcentaje, se omite. No cambian posturas, cifras ni orden.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Menor, en la web | `app/textos-recorrido.ts:82` | La sustitución provisional ya no encuentra las dos copias. | Comparar los moldes de 0.5.0 con los mismos sin notas. | Retiraré la sustitución tras integrar el PR. |

En copia aislada pasaron 296 pruebas y la compilación. Una prueba espera el banco. Se comprueban letras permutadas, textos vetados, lenguas, informe impreso y los casos sin respuestas. No hay nuevo almacenamiento, peticiones, terceros ni datos personales. [CI de la punta](https://github.com/guille-hash/entenderse/actions/runs/47257248687) verde en ambos sistemas al primer intento, sin fallos anteriores en la rama.

VEREDICTO: se puede fusionar
