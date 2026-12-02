Revisión de Codex · C-201 · commit 09e9533b7d1080110bc3a730dada6f083a236a75

La corrección resuelve el cambio de aptitud por el orden de las filas. Probé una fila apta y otra personal para D04 en ambos órdenes, y dos filas idénticas. Los tres ensayos se detienen e identifican D04. La fábrica rechaza los ocho ejemplos de alfa o recuento dañados que ensayé. Admite el alfa vacío y el negativo como no aptos. La regeneración en seco del paquete vigente coincide con los archivos publicados. Siguen siendo comparables D04, D06 y D07.

Recalculé las posiciones desde los enunciados, invirtiendo la dirección de un eje cada vez antes de promediar. En las diez inversiones, las 28 correlaciones estimables conservaron su magnitud. Cambió el signo de las que incluían el eje invertido. El par provisional fue siempre D02 y D07, con magnitud 0,65035 y 12 candidaturas en común. La elección definitiva sigue pendiente del banco y del panel.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Menor | `factory/migrar-29n.ts:92` | La expresión regular de los recuentos acepta una cadena de dígitos que desborda al convertirla en número. | En una fila sintética apta, con alfa 0,67, dos enunciados y tres candidaturas, usar 310 nueves como número de pares. La conversión da infinito y el eje pasa. | Comprobar `Number.isSafeInteger` sobre el valor convertido. |
| Menor | `factory/migrar-29n.ts:97` | Los tres umbrales se comprueban por separado. Un error de transcripción puede dejar más enunciados o más candidaturas con par que pares observados. Las diez filas vigentes respetan ambas relaciones. | Con alfa 0,67 y «sí», la tabla sintética acepta cinco pares, seis enunciados y tres candidaturas. También acepta cinco pares, dos enunciados y seis candidaturas. | Contrastar ambos recuentos parciales con el total de pares e identificar el eje cuando se exceda. |

En una copia del commit exacto pasaron 173 pruebas, la compilación, Playwright de aplicación y diseño y la migración en seco. Las cuatro ejecuciones de la rama del PR hasta este commit pasaron al primer intento. [CI del commit revisado](https://github.com/guille-hash/entenderse/actions/runs/46981539936)

VEREDICTO: se puede fusionar
