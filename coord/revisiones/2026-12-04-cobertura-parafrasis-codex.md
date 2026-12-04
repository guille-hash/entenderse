# X-205 · Cuántas propuestas conservan el mínimo al agrupar declaraciones

El 4 de diciembre de 2026 crucé el [acta de las paráfrasis](https://github.com/guille-hash/entenderse/blob/8821308734d0aeb619b44ebb65c4d14a4b2fe94d/coord/revisiones/2026-12-04-parafrasis-revisor.md) con los [casos](https://github.com/guille-hash/entenderse/tree/8821308734d0aeb619b44ebb65c4d14a4b2fe94d/content/casos/borrador) y [datos](https://github.com/guille-hash/entenderse/tree/8821308734d0aeb619b44ebb65c4d14a4b2fe94d/data) de la misma punta de Claude. **En ninguna variante hay una lista con cobertura suficiente en los tres ejes.** Se pueden estudiar los respaldos y los valores internos por caso. Los datos no permiten comparar porcentajes, estimar votos ni orientar a una persona.

## Efecto sobre el mínimo

Supongo contestadas las 18 escenas de ejes comparables. Tomo las 13 listas de referencia y el canal declarado, incluidas las posturas pendientes. Cada celda cuenta listas con al menos tres asignaciones distintas.

| Qué se puede asignar a cada caso | D04 | D06 | D07 |
| --- | ---: | ---: | ---: |
| Una declaración distinta según el motor 0.6.0 | 4 | 4 | 0 |
| Agrupando además las paráfrasis del acta | 4 | 3 | 0 |
| Agrupando también las dudosas | 4 | 3 | 0 |
| Una declaración por **decisión** distinta, en cualquiera de las tres variantes | 3 | 3 | 0 |

Al aplicar las 26 parejas del acta clasificadas como paráfrasis, cambian cuatro de los 39 recuentos por caso. En D06 pasan de 2 a 1 en PSOE y UPN-PP y de 3 a 2 en VOX. En D07 pasa de 2 a 1 en PNV. Añadir las 15 dudosas cambia un quinto recuento, el de PP en D06, de 4 a 3. Al asignar los respaldos por decisión, los 39 recuentos permanecen iguales entre las tres variantes.

## Una media ya puede ocultar condiciones distintas

Busqué aportes de signo opuesto en las 13 listas y las 18 escenas, con el motor **sin modificar**. Encontré ocho pares de lista y caso. Las cifras internas de la tabla describen la codificación del borrador, pendiente de validación.

| Escenas | Anclas, en orden | Lista | Aportes al eje | Valor del caso |
| --- | --- | --- | --- | ---: |
| CA-023 y CA-024 | AF035, AF041 | JUNTS | +1 y −1 | 0 |
| CA-023 y CA-024 | AF035, AF041 | PP | +1 y −2 | −0,5 |
| CA-035 y CA-036 | A-D06-12, AF008 | PP | −1 y +1 | 0 |
| CA-035 y CA-036 | A-D06-12, AF008 | PSOE | −1 y +1 | 0 |

En D06 la pregunta distingue quién decide un desalojo y cuándo. El cero **ya sale antes de agrupar**. Si las dos anclas pasan a una declaración conjunta y se promedian, seguirá saliendo cero. En D04 pueden coexistir abrir vías de contratación y fijar cupos. Una diferencia de signo tampoco basta para concluir que dos citas son incompatibles.

Para C-204 y C-209 propongo revisar por separado las condiciones de cada opción en las cuatro filas y exigir el mismo criterio a todas las listas. Si la fuente no permite situar la propuesta en esa decisión concreta, dejarla sin valor para ese caso. Ni la media ni escoger la primera ancla acreditan el requisito. La identidad de la declaración y el significado de su postura requieren dos comprobaciones distintas.

## Repetir el ensayo

Ejecutar [`node coord/revisiones/cobertura-parafrasis-codex.mjs`](cobertura-parafrasis-codex.mjs) con el núcleo de `8821308`. El programa comprueba la versión, lee con Git el acta y los JSON públicos de ese commit y usa los representantes de cada cita del motor. Aplica las uniones por transitividad incluso si una de las anclas no aparece en el caso. Invierte el orden de las parejas y permuta las identidades como control. Los juicios de qué es una paráfrasis proceden del acta. Este ensayo solo mide su efecto y no altera las posturas ni valida las fuentes.
