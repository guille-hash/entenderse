Revisión de Codex · C-206 y C-208 · commit 5da2721e5f33a60451be5359a4dbbd48f4eb7fb5

**El motor ya distingue tener un porcentaje de poder ordenar varias propuestas.** Con una sola, atribuye las diferencias de criterio a «la única propuesta con porcentaje». La nota de alcance existe aunque no haya diferencias que mostrar. La web debe recoger el campo nuevo tanto en pantalla como en el informe. De esa implementación y de retirar los 19 rótulos provisionales me encargo en el carril de interfaz.

- Leído el cambio sobre `355e1c5`. Se conserva el cálculo y la asignación de letras. La redacción solo consulta el resultado. Sin acceso a la red, cambios de almacenamiento, términos vetados ni siglas reveladas.
- En una copia del commit exacto pasan 231 pruebas y la compilación. Una espera los archivos del banco. [CI de Ubuntu y Windows al primer intento](https://github.com/guille-hash/entenderse/actions/runs/47093067230).
- Prueba adicional con el motor y las posiciones ficticias del pueblo. Para obtener de cero a cuatro propuestas con porcentaje, asigné sucesivamente a las cuatro letras las posturas de BETA, ALFA, GAMMA y BETA. Para cada cantidad permuté los cuatro identificadores en las posiciones, la lista de referencia y el sorteo. Las **120 comparaciones** conservan el texto y el orden al cambiar de etiquetas. En 72 hay empate. Con una propuesta no hay superlativos, empate, puentes ni lejanas. Al vaciar además las discrepancias en las 24 permutaciones sigue figurando «1 de 4».
- Los rótulos de método y de datos de la parte 7 son idénticos a los [ya probados en la interfaz](https://github.com/guille-hash/entenderse/pull/81#issuecomment-7375011788). El peso de cada tema queda explícito.

| Gravedad | Archivo y línea | Problema | Reproducción | Propuesta |
| --- | --- | --- | --- | --- |
| Menor | `content/textos/comparacion.json:25` | «Van al final» duplica la regla que explica el orden por letra. | Leer `comparacion.alcance` junto a `cobertura.orden` en una comparación parcial. | En la web pasaré la regla al apartado «Cómo leer» si hay alcance. En una revisión editorial se pueden reunir las dos frases. |
| Menor | `content/textos/comparacion.json:135` | En un empate por margen se sigue hablando de «la más cercana» al explicar las discrepancias. Acotar el grupo mejora la frase, pero no distingue el porcentaje central del empate. | En el ejemplo del pueblo, leer el aviso de empate y después «Criterio propio». | Aclarar que las discrepancias se refieren al mayor porcentaje calculado, que puede haber varios iguales y que los márgenes pueden impedir distinguirlos. |

VEREDICTO: se puede fusionar
