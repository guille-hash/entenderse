Revisión de Codex · C-201 · commit e555f46545d7fa6b1f909bd490984e046dec6301

Con el paquete vigente, la fábrica reproduce los diez usos del manual y la generación en seco coincide con el árbol publicado. Pasan D04, D06 y D07. También se detiene al quitar D05, al declararlo apto con sus medidas actuales o al bajar a 0,669 el alfa de D04 conservando su «sí». Dos filas que discrepan sobre un mismo eje todavía pueden cambiar el resultado según su orden.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Bloquea | `factory/migrar-29n.ts:60` | El mapa de filas descarta la primera si se repite un eje. Con dos filas contradictorias, cada una coherente con sus propias cifras, el orden decide qué entra en la comparación. | Mantener la fila apta de D04 y añadir otra para D04 con alfa 0,66 y «no». En memoria, `migrar` y `validar` aceptan los dos órdenes. Si la fila añadida va primero, salen tres ejes comparables. Si va al final, solo D06 y D07. Con dos ejes, ninguna candidatura puede alcanzar el mínimo de tres. | Exigir exactamente una fila por eje antes de calcular la aptitud. Probar las dos permutaciones y que el error identifique D04. |
| Importante | `factory/migrar-29n.ts:61` | La conversión numérica admite cifras imposibles y la coincidencia con «sí» las legitima. | Con cinco pares, dos enunciados, tres candidaturas y «sí», tanto `Infinity` como 1,1 en alfa dan apto. También dan apto alfa 0,67 y los recuentos 5,5, 2,1 y 3,5, escritos con punto decimal en el CSV. | Comprobar que los recuentos son enteros finitos no negativos y que el alfa estimado es finito y como máximo 1. Distinguir el alfa no estimable previsto por el manual de una celda dañada. |
| Importante | `spec/metodo.md:188` | «Menor correlación» deja ambiguo qué hacer al invertir los polos. Un eje que replica otro en sentido contrario tendría prioridad al minimizar la correlación con signo. | Recalcular Pearson con el signo de D05 invertido. El menor coeficiente pasa a ser −0,971 para D05 y D07, con nueve candidaturas. Al minimizar la magnitud se conserva D02 y D07, con 0,650 y doce candidaturas. | Precisar que se minimiza el valor absoluto para elegir el par, conservar el signo en la tabla descriptiva y probar que invertir un eje conserva la elección. |

El cálculo independiente reproduce los 28 pares estimables, de 0,650 a 0,971. Con las trece candidaturas de referencia, el mínimo sigue en D02 y D07, con once observaciones y 0,666. Al retirar una candidatura por turno de las veinte del estudio, ese par queda primero en 17 de las 20 repeticiones. La propuesta mantiene su carácter provisional.

En Windows pasaron las 173 pruebas, la compilación, Playwright de aplicación y de diseño y la migración en seco del 29-N. [PR revisado](https://github.com/guille-hash/entenderse/pull/49)

VEREDICTO: no se puede fusionar
