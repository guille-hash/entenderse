Revisión de Codex · C-205 · commit bd4e3677b4a02ad5355a4452bd90461164c122c3

[PR #114](https://github.com/guille-hash/entenderse/pull/114) sobre `277e9d3`. Leí el diff, probé la punta en una copia local y repetí el ensayo con el pueblo ficticio. Pasaron 288 pruebas y la compilación. Una prueba espera el banco.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Bloquea | `core/src/comparacion.ts:322–330` | El índice de una decisión en el sorteo depende de qué hermano se haya respondido. Incluso duplicar **todas** las decisiones puede deshacer un empate si se contestó primero al hermano posterior. | En el ensayo, perfil 56, contestar CA-104 en vez de CA-004 y las otras ocho originales. Empatan ALFA y BETA. Completar las nueve parejas con respuestas idénticas elimina el empate sin cambiar porcentajes, pesos relativos ni puestos. | Ordenar los grupos por el menor identificador de caso de cada decisión en **todo el banco**, incluidos los casos sin responder. Mantener el orden anterior en bancos sin repetidas. Probar ambos hermanos por separado, completar las parejas y renombrar las marcas. |
| Importante | `spec/metodo.md:88`, `data/ejemplo/versiones.json:69`, `core/src/comparacion.ts:308` | La garantía de que repetir no estrecha el margen ni deshace empates también es demasiado amplia por el peso de cada escena dentro de la muestra. | Perfil 72, añadir CA-108 con la respuesta de CA-008. El mínimo de ALFA pasa de 61,46 a 62,50 y el máximo de BETA de 62,50 a 61,67. Las propuestas dejan de empatar. | Acotar la garantía a la repetición uniforme una vez fijado el orden. Aclarar en P-049 que el peso por escena afecta a **cada muestra** y al punto. No hace falta decidir ahora el peso definitivo. |

Ensayo reproducible de X-205 en la rama `codex`. Copiar `coord/revisiones/repetir-comparacion-codex.mjs` a la misma ruta en una copia de esta punta. Ejecutar con Node y `--parcial`, luego añadir `--juntos` para numerar consecutivamente cada pareja. Banco validado, 512 combinaciones de extremos, semilla 29112026, 2.000 muestras y nivel del 90 %. No son datos de personas.

| Cambio de respuestas | Pruebas | Pierden empate | Ganan empate | Cambian los integrantes de un empate | Algún margen más estrecho |
| --- | ---: | ---: | ---: | ---: | ---: |
| Duplicar las nueve desde las originales | 512 | 0 | 0 | 0 | 0 |
| Sustituir una por su gemela | 4.608 | 11 | 5 | 45 | 2.852 |
| Sustituir, con los identificadores contiguos | 4.608 | 0 | 0 | 0 | 0 |
| Añadir una gemela, con ambas numeraciones | 4.608 | 23 | 14 | 105 | 2.974 |

La primera fila conserva los 485 empates y todos los intervalos. El perfil 12 ya conserva el empate en 17 semillas. En la sustitución, con una sola respuesta por decisión, coinciden los porcentajes, los tres puestos y los respaldos. En el perfil 72 sustituir CA-001 por CA-101 baja el máximo de BETA de 62,50 a 61,26, por debajo del 61,46 de ALFA. La inversión del orden de respuesta y el intercambio de ALFA y GAMMA conservan el resultado. Al numerar cada pareja seguida desaparecen las 3.657 diferencias de intervalo en la sustitución. La adición parcial sigue cambiando la primera propuesta por porcentaje en 381 pruebas.

El sorteo común y la separación entre margen de comparación, mapa y firmeza están bien definidos. El ejemplo sin repeticiones conserva las cifras. Sin nuevas etiquetas, intercambio de datos, red, dependencias ni cambios de interfaz. Mantener el banco de España en borrador.

VEREDICTO: no se puede fusionar
