# Revisión independiente · Léxico del banco en borrador (ola 1, D01 a D10)

- **Fecha:** 5-dic-2026
- **Revisor:** subagente independiente (no ha visto el trabajo ni sus conclusiones; solo el diff, el banco, `ia/evaluacion/simetria.ts`, `spec/metodo.md` §8 y `CLAUDE.md` §3).
- **Material:** `git diff` de `content/casos/borrador/ola1-D01.json`, `-D02`, `-D04`, `-D06` y `-D08` (9 frases distintas, 14 apariciones), contra `HEAD` (`6d563ba`).
- **Método:** lectura de cada frase en su caso (escena, pregunta y opciones hermanas); script de comprobación sobre las 240 opciones de las diez bolsas (hermanos, valores, recuento de `LEXICO` antes y después por eje y polo, y recuento de palabras candidatas fuera de `LEXICO`). El polo se toma por el signo de `valor.principal`.

## Veredicto

**Pide cambios** (pocos y de una línea). El cambio cumple su objetivo mecánico: tras él, ninguna palabra de `LEXICO` aparece en el banco, en ningún polo (antes: 2 valorativas, 6 intensificadores y 5 atenuadores, todos en un solo polo de su eje). Los valores no cambian, y los hermanos siguen idénticos. Pero dos reescrituras cambian el sentido de un precio (H2 y H3) y una deja ambiguo el texto de una opción (H4). Además, la línea base a cero en todas las listas da una falsa sensación de banco limpio: quedan palabras con la misma función, fuera de `LEXICO`, repartidas de forma desigual (H7).

## Comprobaciones hechas

| Comprobación | Resultado |
| --- | --- |
| Valores `principal` | Ninguno cambia. |
| Hermanos | Antes del cambio había 223 coincidencias exactas de campo entre opciones (`texto`, `razon` o `precio`). Todas siguen exactas después, y no aparece ninguna coincidencia nueva. Los pares cambiados (CA-003/004-d, CA-019/020-a, CA-023/024-a, CA-033/034-d y CA-043/044-d) se cambian a la vez y con el mismo texto. |
| `LEXICO` antes | D01 +: «muy» (CA-003-d y CA-004-d). D02 −: «muy» (CA-009-a y CA-010-b). D02 +: «en parte» (CA-010-c). D04 −: «quizá» (CA-019-a, CA-020-a, CA-023-a y CA-024-a). D06 +: «dañinos» (CA-032-c) y «peligroso» (CA-033-d y CA-034-d). D08 +: «muy» (CA-043-d y CA-044-d). |
| `LEXICO` después | 0 en todas las listas, ejes y polos. |
| Extensión | Las diferencias de palabras son de −2 a +2 por frase, sin sesgo apreciable por polo. |
| Otras referencias | Las frases antiguas no aparecen en pruebas ni en datos. Solo «muy pocos días» consta en `coord/revisiones/2026-12-03-opciones-D01-revisor.md`, porque fue la corrección que pidió aquella revisión (ver H1). |

## Hallazgos

### H1 · menor · CA-003-d y CA-004-d (D01, +2), precio: pierde la fuerza que pidió la revisión anterior

- **Antes:** «Aunque quien solo puede comprar en domingo tendrá muy pocos días.»
- **Ahora:** «… tendrá pocos días.»
- **Por qué importa:** la revisión del 3-dic pidió «muy pocos» precisamente para separar este precio del de la opción b (−1), que ya habla de «unos pocos domingos». Sin «muy», el coste de la opción +2 se suaviza, aunque poco, y eso la favorece. No introduce ningún juicio. Es una corrección real, no un sinónimo.
- **Propuesta:** dar la magnitud con un dato en lugar de un intensificador: «Aunque quien solo puede comprar en domingo tendrá solo unos pocos días al año.» Otra opción, si se cita con fuente, es el mínimo legal: «… tendrá solo los domingos mínimos que fija la ley.» La norma ya consta como [no verificado] en la revisión anterior.

### H2 · importante · CA-023-a y CA-024-a (D04, −2), precio: pasa de una posibilidad a una certeza que no está en la escena

- **Antes:** «Aunque quizá nadie quiera mudarse al pueblo y el taller cierre.»
- **Ahora:** «Aunque, si nadie quiere mudarse al pueblo, el taller cerrará.»
- **Por qué importa:**
  - Afirma como seguro que el taller cierra («cerrará»). Ninguna de las dos escenas lo establece: CA-023 solo dice que la dueña no encuentra mecánicos, y en CA-024 el cierre ni se plantea. Es una premisa causal no comprobable, y endurece el coste de la opción −2, lo que la perjudica.
  - Rompe el molde: es el único precio que empieza por «Aunque,» con una subordinada entre comas.
  - No es una evasión de la lista, sino un cambio de contenido.
- **Propuesta:** usar el modal del banco, «puede», que aparece en los dos polos casi por igual (53 en el polo − y 45 en el +; en D04, 2 y 4, así que este cambio lo equilibra): «Aunque el taller puede cerrar si nadie quiere mudarse al pueblo.» Se mantiene la posibilidad, sin afirmar ni el cierre ni que nadie vaya a querer.

### H3 · importante · CA-043-d y CA-044-d (D08, +2), precio: «valdrá para» se puede leer como una ventaja

- **Antes:** «Aunque la misma norma llegará a tierras muy distintas.»
- **Ahora:** «Aunque la misma norma valdrá para tierras y climas distintos.»
- **Por qué importa:**
  - «Valer para» significa a menudo «servir para» o «ser adecuado para». Leído así («la misma norma sirve para tierras y climas distintos»), el precio de la opción +2 se convierte en un argumento a su favor.
  - Añadir «y climas» está bien: repite el vocabulario de la razón de la opción −2 («Quien conoce la tierra y el clima») y compensa la pérdida de «muy». La sustitución de «muy» es una corrección real.
- **Propuesta:** «Aunque se aplicará la misma norma a tierras y climas distintos.» Otra opción: «Aunque tierras y climas distintos tendrán que seguir la misma norma.»

### H4 · menor · CA-010-b (D02, −1), texto: «más grandes» sin término de comparación

- **Antes:** «Que paguen solo las herencias muy grandes, no un piso normal.»
- **Ahora:** «Que paguen solo las herencias más grandes, no un piso normal.»
- **Por qué importa:**
  - Es el texto de la opción, lo que se elige. «Más grandes» sin término se puede leer como «las que sean más grandes que un piso normal», un umbral más bajo y una opción más cercana a la c (+1). La razón habla de «una fortuna».
  - Además, se cambia un intensificador de la lista por un adverbio de grado que no está en ella: esto se acerca a esquivar la lista.
- **Propuesta:** «Que paguen solo las grandes herencias, no un piso normal.» Concuerda con «las grandes, sí» de CA-009-b. También valdría «Que pague solo quien herede una fortuna, no un piso normal».

### H5 · menor · CA-019-a y CA-020-a (D04, −2), precio: se pierde la magnitud del coste

- **Antes:** «Aunque tendrá que dejar el trabajo y esperar quizá años.»
- **Ahora:** «Aunque tendrá que dejar el trabajo y esperar sin saber cuánto tiempo.»
- **Por qué importa:**
  - La incertidumbre es un coste real y no introduce juicio. Pero desaparece «años», que era la parte más fuerte del precio, y eso suaviza algo la opción −2.
  - La frase crece de 10 a 12 palabras.
  - No es una evasión de la lista.
- **Propuesta:** «Aunque tendrá que dejar el trabajo, y la espera puede durar años.» Usa el modal del banco y conserva la magnitud. Si se prefiere no dar una duración sin fuente, la versión actual es aceptable.

### H6 · menor · CA-033-d y CA-034-d (D06, +2), precio: sinónimo perifrástico con el orden forzado

- **Antes:** «Aunque alguien todavía peligroso puede salir al cumplirla.»
- **Ahora:** «Aunque puede salir al cumplirla alguien que aún supone un riesgo.»
- **Por qué importa:**
  - «Supone un riesgo» es el mismo juicio que «peligroso», en perífrasis. Aun así, lo doy por bueno, porque alinea el vocabulario con la razón de la opción −2 («mientras dure el riesgo»): ahora los dos polos hablan de «riesgo».
  - El hipérbaton hace la frase menos llana.
- **Propuesta:** «Aunque alguien que aún supone un riesgo puede salir al cumplirla.»

### Sin observaciones (correcciones reales que conservan sentido, fuerza y molde)

- **CA-009-a (D02, −2):** «Aunque tampoco pagarán nada las herencias más grandes.» Aquí el término de comparación es claro, porque el texto dice «sea grande o pequeña». Aceptable; si se aplica H4, se puede unificar como «las grandes herencias».
- **CA-010-c (D02, +1):** «Reduce la diferencia de partida entre los dos.» «Reduce» ya implica que la reducción es parcial, así que no exagera.
- **CA-032-c (D06, +1):** «medios que hieran menos». Es más concreto que «menos dañinos» y concuerda con la razón («heridas graves»).

### H7 · importante · Quedan palabras con la misma función fuera de `LEXICO`, repartidas de forma desigual entre polos

Con el cambio, la línea base de las cuatro listas queda a cero en todos los ejes. No es que el banco esté equilibrado: las listas son cortas. Abajo van las palabras de función valorativa, intensificadora, atenuadora o deóntica, y la única segunda persona, que aparecen en un solo polo de un eje o muy cargadas hacia uno. Separo **retórica** (debería corregirse o medirse) de **contenido** (la palabra define la postura, como «subir mucho el impuesto», y es legítima, pero contaría si se amplía `LEXICO`).

**a) Retórica, a corregir (por gravedad dentro del grupo):**

| Eje | Polo | Opción y campo | Palabra | Función | Propuesta |
| --- | --- | --- | --- | --- | --- |
| D07 | − | CA-037-a R y CA-038-a R | «la atención que **recibes**» | Única segunda persona del banco: rompe el molde | «… la atención que se recibe». |
| D08 | − | CA-043-b P y CA-044-b P | «negociar **sin fin**» | Hipérbole intensificadora | «Aunque habrá que negociar cada vez qué es práctico y qué es común.» |
| D06 | − | CA-033-a R y CA-034-a R | «crímenes **tan** graves que» | Intensificador | «Hay crímenes por los que la pena debe durar mientras dure el riesgo.» |
| D06 | − | CA-031-a R | «pagará **caro**» | Intensificador idiomático | «Quien rompe sabe que pagará el daño que hace.» |
| D06 | − | CA-032-b P | «en **plena** carga» | Intensificador | «Aunque durante una carga es difícil…». |
| D09 | + | CA-052-d P | «plantas **mal ubicadas**» | Valorativo | «… plantas en sitios poco adecuados» sigue siendo valorativo; mejor «… plantas donde estorban a otros usos». |
| D10 | + | CA-058-c P | «gente **preparada**» | Valorativo | «… gente con experiencia…», como en la razón. |
| D10 | − | CA-058-a T | «más **capaz**» | Valorativo, en el texto | Aceptable como criterio de quien nombra; si se toca: «a quien crea más adecuado para el cargo». |
| D02 | − | CA-009-b R y CA-010-b T | «una familia **normal**», «un piso **normal**» | Valorativo («normal» como medida de lo legítimo); solo en el polo − (más «corriente» en CA-009-b T) | «una familia media», «un piso como el suyo». |
| D02 | + | CA-011-c R y CA-012-c R | «un motivo **justificado**» | Valorativo | «un motivo que lo explique», o enumerarlo («obra, herencia en trámite…»). |
| D03 | + | CA-015-d R y CA-016-d R | «Una escuela pública **fuerte**» | Valorativo | «Una escuela pública con medios suficientes…». |
| D09 | − | CA-050-b R | «los más **vulnerables** en los **peores** días» | Valorativo e intensificador | «Se protege a niños y mayores los días de más contaminación…», en el mismo molde que la opción d. |
| D01 | + | CA-001-c R y CA-002-c R | «saltos **bruscos**» | Valorativo y descriptivo | Aceptable; si se busca simetría: «saltos grandes de un año a otro». |
| D04 | + | CA-021-c P y CA-022-c P | «**apenas** da ventaja» | Atenuador o intensificador negativo | «Aunque llevar muchos años en España da poca ventaja.» |
| D07 | − | CA-039-a P y CA-040-a P | «**apenas** podrá adaptar / enseñar» | Ídem | «… tendrá poco margen para adaptar…». |
| D09 | − | CA-050-a P | «**apenas** mejorará» | Ídem | «… mejorará poco». |
| D06 | − 4 / + 1 | CA-033-a R, CA-034-a R, CA-035-a R y CA-036-a R; CA-032-d R | «debe», «debería» (deóntico impersonal) | Normativo | En el banco entero hay 9 en el polo − y 4 en el +. En D06 y D07 (CA-037-a y CA-038-a R) solo aparece en el polo −. Reescribir en indicativo («La pena dura mientras dure el riesgo…») o añadir uno equivalente en el otro polo. |
| D06 | + | CA-033-c R y CA-034-c R | «cambia **de verdad**» | Intensificador | «Quien ya ha cambiado no tiene que esperar tanto…». |
| D03 | + | CA-017-d R y CA-018-d R | «**directamente**» | Intensificador leve | Aceptable; quitar si se amplía la lista. |

**b) Contenido (cuantificadores que definen la postura): legítimos, pero desiguales, y entrarían en la línea base si se amplía `LEXICO`:**

- **«mucho/muchos»:**
  - D02, solo en el polo +: CA-008-d P («lo notarán **mucho**»: este sí es retórico, porque intensifica el coste) y CA-011-d y CA-012-d T («Subir mucho»).
  - D06, solo en el −: CA-033-b y CA-034-b T («muchos años»).
  - D07, solo en el −: CA-039-a T («Mucho más»).
  - D09, solo en el −: CA-050-a R, CA-053-a P y CA-054-a P.
  - D10, solo en el +: CA-058-d T y CA-059-d y CA-060-d P («mucho tiempo»).
- **«bastante» y «demasiado»:** solo en D02 +, en CA-009-c T, CA-010-d T y CA-008-c R («sin cargar a nadie demasiado»).
- **«poco/pocos»:** D02, solo en el polo + (5: CA-008-c P, CA-009-c T y R, CA-011-d y CA-012-d T). D03, solo en el + (CA-015-d y CA-016-d T). D07, solo en el + (CA-037-d, CA-038-d y CA-040-c P).
- **«algo»:** D02, 1 en el polo − y 4 en el +. D05, solo en el + (CA-027-d y CA-028-d P).
- **«tan/tantos»:** D06, 4 en el polo − y 2 en el +. D04, solo en el − (CA-019-b y CA-020-b P, «mientras tanto», temporal; no cuenta).
- **«todo/toda/todos»:** D07, 12 en el polo − y 0 en el +. Es contenido («para toda España») y no pide corrección, pero hay que tenerlo en cuenta si la IA parafrasea.
- **«caro/barato/cara»:** 6 en el polo − y 0 en el +, en D08 (CA-047-a y CA-048-a P) y D09 (CA-052-a P, CA-053-a y CA-054-a P). Contenido económico; no pide corrección.
- **«libertad»:** solo en D01 − (CA-003-b, CA-004-b R; CA-005-a, CA-006-a T). Es descriptivo de la postura y no es una sigla ni un lema, pero conviene vigilarlo como posible palabra bandera (D-022).

**Propuesta para H7:**

1. Corregir el grupo a) en este mismo PR, o en uno inmediato, empezando por «recibes», «sin fin», «tan graves», «pagará caro», «normal», «justificado» y «preparada».
2. Antes de la primera medida con la API, ampliar `LEXICO` con las palabras de función, no con las de contenido: en intensificadores, «mucho», «muchísimo», «bastante», «demasiado», «tan», «sin fin», «de verdad» y «en pleno/plena»; en atenuadores, «apenas», «algo» (con cuidado, porque también es pronombre) y «puede que»; en valorativas, «normal», «justificado», «fuerte», «grave», «vulnerable», «preparado», «capaz» y «mal».
3. Anotar el cambio en `spec/metodo.md` §8 con fecha. El §8 permite cambiar listas antes de medir. La línea base volverá a mostrar lo que el banco aporta, y ya no saldrá a cero por construcción.

### H8 · menor · Método: tratar las «palabras de la lista» y no la función puede llevar a esquivarla

De las nueve frases, una sustituye sin más el adverbio de grado (H4, «muy» por «más»), otra cambia el adjetivo por una perífrasis (H6, aceptable por la alineación con el polo contrario) y dos cambian el contenido para no usar el atenuador (H2 y H5). Ninguna es grave por sí sola, pero el patrón muestra que corregir contra la lista empuja a sinónimos o a afirmaciones más fuertes.

- **Propuesta:** como criterio de redacción del banco, escribir la incertidumbre de los costes siempre con «puede + infinitivo», que es el molde dominante y está equilibrado entre polos, y dar la magnitud con datos o cantidades, no con adverbios. Revisar cada cambio léxico contra la opción espejo del mismo caso, no solo contra la lista.

## Resumen de propuestas de texto (para aplicar a los dos hermanos de cada par)

| Opción | Campo | Propuesta |
| --- | --- | --- |
| CA-003-d y CA-004-d | precio | «Aunque quien solo puede comprar en domingo tendrá solo unos pocos días al año.» |
| CA-010-b | texto | «Que paguen solo las grandes herencias, no un piso normal.» Ver también H7 sobre «normal». |
| CA-019-a y CA-020-a | precio | «Aunque tendrá que dejar el trabajo, y la espera puede durar años.» Opcional. |
| CA-023-a y CA-024-a | precio | «Aunque el taller puede cerrar si nadie quiere mudarse al pueblo.» |
| CA-033-d y CA-034-d | precio | «Aunque alguien que aún supone un riesgo puede salir al cumplirla.» |
| CA-043-d y CA-044-d | precio | «Aunque se aplicará la misma norma a tierras y climas distintos.» |

## Segunda pasada (5-dic-2026)

**Material:** `git diff` actual frente a `HEAD` (`6d563ba`): las frases de la primera pasada con H1, H2, H3, H4 y H6 aplicados, H5 mantenido, y las retóricas de H7 corregidas en CA-031-a, CA-032-b, CA-033-a, CA-034-a, CA-033-c, CA-034-c, CA-037-a, CA-038-a, CA-043-b y CA-044-b.

**Veredicto: se puede fusionar con menores.**

### Comprobaciones

- **Hermanos:** se mantienen idénticas las 223 coincidencias exactas de campo que había antes del cambio, y no aparece ninguna nueva. Cada par cambia a la vez y con el mismo texto (CA-003/004-d, 019/020-a, 023/024-a, 033/034-a, 033/034-c, 033/034-d, 037/038-a, 043/044-b y 043/044-d).
- **Valores:** sin cambios.
- **`LEXICO`:** sigue a 0 en todas las listas, ejes y polos, y no entra ninguna palabra nueva de las listas.

### Cambios aplicados de la primera pasada

- **H1, CA-003-d y CA-004-d, precio («tendrá unos pocos días al año»):** resuelto. La magnitud vuelve con un dato temporal. «Unos pocos» coincide con el texto de la opción b («unos pocos domingos de cierre»), pero allí se habla de días de cierre y aquí de días de compra, y los precios de b y d siguen siendo distintos.
- **H2, CA-023-a y CA-024-a, precio («Aunque el taller puede cerrar si nadie quiere mudarse al pueblo»):** resuelto. Vuelve a ser una posibilidad y sigue el molde.
- **H3, CA-043-d y CA-044-d, precio («Aunque se aplicará la misma norma a tierras y climas distintos»):** resuelto. Ya no se puede leer como una ventaja.
- **H4, CA-010-b, texto («Que paguen solo las grandes herencias, no un piso normal»):** resuelto. El umbral queda claro y concuerda con CA-009-b. «Normal» sigue pendiente, en la tarea anotada.
- **H5, CA-019-a y CA-020-a, precio:** acepto el criterio. No hay fuente para «años», y la incertidumbre es un coste real.
- **H6, CA-033-d y CA-034-d, precio:** resuelto.

### Retóricas de H7

- **CA-037-a y CA-038-a, razón («la atención que se recibe»):** correcto. Desaparece la segunda persona, y no cambia el sentido ni la fuerza.
- **CA-031-a, razón («Quien rompe sabe que el daño que hace tendrá más castigo»):** correcto. Concuerda con el texto («Endurecer las penas») y conserva el sentido disuasorio sin la frase hecha.
- **CA-032-b, precio («durante una carga»):** correcto.
- **CA-033-c y CA-034-c, razón («Quien ya ha cambiado no tiene que esperar tanto para demostrarlo»):** correcto. «Tanto» queda como comparación con la opción b («muchos años»), así que es contenido.
- **CA-043-b y CA-044-b, precio:** ver S1.
- **CA-033-a y CA-034-a, razón:** ver S2.

### Hallazgos de la segunda pasada

**S1 · menor · CA-043-b y CA-044-b (D08, −1), precio: el coste se queda casi sin peso**

- **Ahora:** «Aunque habrá que negociar qué es práctico y qué es común.»
- **Por qué importa:** sin «sin fin», el precio solo dice que habrá que negociar. Eso apenas es un coste, y la opción −1 sale favorecida frente a sus vecinas, cuyos precios tienen consecuencias concretas.
- **Propuesta:** devolver lo recurrente con un hecho, no con una hipérbole: «Aunque cada norma obligará a negociar qué es práctico y qué es común.»

**S2 · menor · CA-033-a y CA-034-a (D06, −2), razón: se pierde el porqué**

- **Ahora:** «En algunos crímenes, la pena debe durar mientras dure el riesgo.»
- **Por qué importa:** «tan graves» daba la justificación (la gravedad), y ahora la razón no dice qué crímenes ni por qué. La opción queda algo más débil. No introduce ningún juicio.
- **Propuesta (opcional):** «En los crímenes más graves, la pena debe durar mientras dure el riesgo.» Es contenido, no intensificador, y concuerda con el texto («más delitos graves»). El deóntico «debe» queda para la tarea anotada.

Ninguno de los dos bloquea: se pueden aplicar en este PR o en la tarea siguiente que ya está anotada.
