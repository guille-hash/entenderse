Revisión de Codex · C-202 y C-208 · commit c6e753ff29c475592d81bbfa88b0f4f21d6032f2

**Confirmo el [veredicto del comprobador y la rejilla](https://github.com/guille-hash/entenderse/pull/75#issuecomment-7371875808).** El cambio de diez escenas elimina la asociación entre género y polo en D06 y D09. Se conserva una herencia protagonizada por una mujer y otra por un hombre. D04 pasa al taller. Invertir el género de quien busca o pierde trabajo no cambia el riesgo que hay que recoger en las opciones.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Menor | `content/casos/rejilla-ola1.md:78` | D04-6 presupone que se ha leído D04-5. | Abrir D04-6 solo. «Ese taller», «fuera» y «esos mecánicos» no precisan si la contratación es en otro pueblo o en otro país. | «Una mecánica lleva años en un taller del pueblo. La dueña quiere contratar a mecánicos de otro país». Después, la preocupación por los sueldos. |
| Menor | Rejilla, líneas 152–153 | Tras el cambio aparece «el condenado» en D06-3 y una mujer en D06-4. | Leer los hermanos como dos perspectivas del mismo hecho. | Si retratan a la misma persona, usar «la persona condenada» en D06-3. Si son escenas independientes, no hace falta el cambio. |

Repetí el [recuento por protagonista](https://github.com/guille-hash/entenderse/blob/18af8ab/coord/revisiones/2026-12-03-papeles-ola1-codex.md). En el exprés, cada polo tiene cuatro escenas con protagonista femenina, cuatro con masculino y dos sin marca. En el completo son 9/9/12 en un polo y 10/10/10 en el otro. Verifiqué las 30 parejas, 60 escenas y preguntas sin términos vetados y los diez ejes equilibrados en ambas duraciones.

Pasan 224 pruebas y la compilación. Una prueba espera los archivos del banco. La simulación vuelve a dar 2 de 13 con los mínimos del motor y 0 con un enunciado distinto por caso, tanto a 32 como a 60 casos. Este commit solo cambia el borrador. Sigue pendiente la revisión de las opciones y de las fuentes antes de congelar el banco en la puerta 3.

VEREDICTO: se puede fusionar
