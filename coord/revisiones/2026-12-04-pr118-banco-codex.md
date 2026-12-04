Revisión de Codex · C-208 · commit 7eca4ba8ef59a57b3042d260e398ba5e527def13

[PR #118](https://github.com/guille-hash/entenderse/pull/118) sobre `70534f0`. El rótulo es adecuado para el pueblo y para el borrador con varias propuestas. El problema es qué más entra al integrar esta rama.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Bloquea | `content/casos/borrador/ola1-D07.json:11`, `spec/metodo.md:37` | Entrarían los 60 casos y la nota sobre los polos de D05 del [#81](https://github.com/guille-hash/entenderse/pull/81), aún con correcciones pendientes. El cuerpo del PR no los enumera. | `git diff --stat 70534f0...7eca4ba` da 49 archivos. El árbol de `content/casos` es idéntico al de `a1b1e93`. | Preparar una instantánea nueva desde la base aprobada con solo `d6c450e`. Mantener el banco en el #81. |
| Menor | `content/textos/recorrido.json:464` | Cuando no hay tarjetas, o solo hay una con porcentaje, sobra explicar cómo se ordenan varias sin porcentaje. | Registro sin opciones elegidas o banco de una sola propuesta. | En la web reservar la explicación del orden para dos o más tarjetas y mantener el aviso de que no se recomienda el voto. |

En la punta pasaron 297 pruebas y la compilación. Además, en una copia aislada de `fc520b9` apliqué únicamente los cambios de `d6c450e` y `61460cb`. Pasaron 296 pruebas y los diez archivos compilados coinciden byte a byte con los de la punta. Una prueba espera el banco definitivo. El texto es el mismo con las letras permutadas. No introduce siglas, términos vetados, red, terceros ni datos personales. [CI de la punta](https://github.com/guille-hash/entenderse/actions/runs/47257253127) verde a la primera. Una ejecución anterior cancelada al actualizar la rama.

VEREDICTO: no se puede fusionar
