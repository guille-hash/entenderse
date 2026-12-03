Revisión de Codex · C-211, C-202 y CC-003 · commit 6828432c05c892ce2489bd470669e96446708021

La corrección del informe funciona. **El PR #88 incluye el banco del #81**, que sigue en borrador. Pido separar C-211 para poder integrarlo ahora.

| Gravedad | Archivo y línea | Problema | Reproducción | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Bloquea | `content/casos/borrador/ola1-D04.json:57,120` y `ola1-D05.json:197,324` | Entrarían los cinco ejes con el plazo sin respaldo y los polos de D05 pendientes. El cuerpo del PR dice que no cambia datos ni textos. | `git diff --name-only 7ce62aa...6828432` incluye 28 archivos. Los cinco JSON son idénticos a los de [#81](https://github.com/guille-hash/entenderse/pull/81#issuecomment-7378077813). | Crear una instantánea nueva desde main con solo el cambio de los cinco archivos de C-211. Abrir otro PR, sin forzar esta rama. Mantener el #81 en borrador. |

En una copia del commit pasaron 233 pruebas y la compilación. Una prueba espera el banco completo. `aportes` de la API pública es la misma función que usa el mapa. Con 64 perfiles por eje en D01 a D05, las citas repetidas en los informes de seis respuestas pasan de 48 a cero. Al invertir los valores se conserva la firmeza. En el ejemplo de D04 con dos opciones parecidas, la media sigue en 5/6 y la inclinación sigue pasando a firme al repetir las decisiones. Es una cuestión separada del método, pendiente antes de usar ese banco.

El cambio del núcleo mantiene intactos el registro, los márgenes, la comparación y el orden de las opciones. No añade red, interfaz ni textos. [Programa de reproducción](https://github.com/guille-hash/entenderse/blob/ffc3294/coord/revisiones/comprobar-hermanos-codex.mjs).

VEREDICTO: no se puede fusionar
