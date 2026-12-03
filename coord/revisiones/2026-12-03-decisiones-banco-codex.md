# Cuándo dos escenas preguntan la misma decisión

X-205 · 3 de diciembre de 2026. [Banco `e8cf1a4`](https://github.com/guille-hash/entenderse/tree/e8cf1a41a8fe5244e5b7b46ed9269a974602063a/content/casos/borrador) y [motor `341ed88`](https://github.com/guille-hash/entenderse/tree/341ed8875e7dad6b03377e32f6e764ecf3b4066c/core). Propuesta editorial para C-205 y CC-004. No modifica ningún valor ni autoriza el banco.

**En CA-037 y CA-038 basta cambiar la forma de preguntar quién debe gestionar la sanidad para que el informe cuente dos decisiones.** Las cuatro opciones coinciden palabra por palabra, también las razones y los precios. Con solo esos dos casos, 8 de las 16 combinaciones de opciones dan una inclinación firme. El mismo resultado se obtiene en CA-035/036, donde cambian las personas de la escena, pero se vuelven a elegir la autoridad y el plazo del desalojo.

## Lectura de las 30 parejas

En 17 parejas coinciden pregunta, opciones, razones, precios y valores. Empiezan en CA-001, 003, 005, 011, 017, 019, 021, 023, 025, 027, 029, 033, 041, 043, 053, 055 y 059. **Propondría mantener una sola decisión por pareja.** La otra perspectiva sigue aportando al mapa. El orden de las opciones y una corrección de estilo deberían dejar intacta esa clasificación.

En las otras 13, el motor da exactamente 8 inclinaciones firmes de 16 posibles por pareja. La cifra por sí sola no indica si las decisiones son distintas. La tabla recoge mi juicio sobre lo que se pide elegir en cada una. Es una propuesta para contrastar con el panel.

| Pareja | Propuesta | Motivo |
| --- | --- | --- |
| 007/008 | Separar | Actualizar tramos de un impuesto y financiar una ampliación de ayudas son dos decisiones. |
| 009/010 | Revisar | Ambas gradúan el impuesto sobre las herencias. Cambia el destino propuesto para lo recaudado. |
| 013/014 | Revisar | Una pregunta por la atención a una persona en espera y la otra por el uso del presupuesto. Ambas oponen derivación y medios propios. |
| 015/016 | Revisar | Las dos preguntan por la financiación escolar. Mantener conciertos y ampliarlos son medidas diferentes. |
| 031/032 | Separar | Una trata de sanciones y la otra del modo de intervención policial. |
| 035/036 | Agrupar | Se eligen la autoridad y el momento del desalojo en las dos. |
| 037/038 | Agrupar | Dos preguntas de gestión sanitaria con cuatro respuestas idénticas. |
| 039/040 | Revisar | Coincide el reparto entre currículo común y autonómico. La segunda pregunta por horas. |
| 045/046 | Separar | Cumplir reglas fiscales y financiar una obra con deuda común son decisiones diferentes. |
| 047/048 | Separar | Elegir un proveedor y decidir si varios países compran en común son decisiones diferentes. |
| 049/050 | Revisar | Ambas gradúan una restricción de acceso urbano. Cambian las excepciones y quién queda afectado. |
| 051/052 | Separar | Emplazamiento y plazo de autorización permiten respuestas independientes. |
| 057/058 | Separar | Una pregunta por la elección judicial y la otra por incompatibilidades tras un cargo. |

En las cinco pendientes de revisión evitaría atribuir firmeza basándose solo en la pareja. Aplicaría el mismo criterio a ambos polos. La cantidad de enunciados que documentan a una candidatura no determina cuántas decisiones ha tomado la persona.

## Reproducción

Con la copia del motor indicado, ejecutar [el ensayo](comprobar-respaldos-codex.mjs) con `node coord/revisiones/comprobar-respaldos-codex.mjs e8cf1a4`. Enumera 208 perfiles en las parejas con diferencias. En las 17 idénticas comprueba los dos extremos. Al invertir solo las opciones del segundo caso, el mapa queda igual y la prueba de firmeza falla en 34 de 34. En el ensayo con ambas listas ordenadas previamente por las tuplas de texto, razón, precio y valor, el fallo desaparece en las 34. En producción bastaría ordenar la firma sin tocar las opciones. Para las otras 13 hace falta un criterio editorial explícito.
