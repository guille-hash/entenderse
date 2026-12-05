# Revisión independiente · C-202 · H7 y H8 del léxico del banco (5-dic-2026)

**Material:** `git diff` sin commitear sobre `HEAD` (`111f00a`): 8 archivos del banco (`ola1-D01` a `D04`, `D06`, `D07`, `D09` y `D10`), `ia/evaluacion/simetria.ts` (`LEXICO`) y `spec/metodo.md` §8.2. Referencia: `coord/revisiones/2026-12-05-lexico-banco-revisor.md`, H7 y H8.

## Veredicto

**Pide cambios** (tres de una línea; el resto, menores). La parte mecánica está bien: no cambia ningún valor, los hermanos siguen idénticos donde lo eran y, con el `medirTexto` real, ninguna palabra de las cuatro listas ampliadas aparece en el banco (antes de este cambio, con las listas nuevas, salían 39: 22 intensificadores, 10 valorativas y 7 atenuadores). La ampliación de `LEXICO` es razonable y coincide con lo que dice el §8.2. Pero tres reescrituras desplazan el sentido: una cambia de quién es la pérdida (H1), otra convierte un principio en una promesa (H2) y otra mete un plazo que la escena no da (H3).

## Comprobaciones hechas

- **Valores e IDs:** script de Node que compara `HEAD` con la copia de trabajo, opción a opción. Hay 0 valores cambiados, 0 IDs distintos y ningún campo del caso (escena, pregunta, hermanoId…) tocado.
- **Hermanos:** para cada par (`hermanoId`), ningún campo `texto`, `razon` o `precio` pasa de idéntico a distinto ni al revés. Las nueve parejas tocadas (CA-001/002-c, 011/012-c y d, 015/016-d, 017/018-d, 021/022-c, 033/034-a, b y c, 037/038-a, 053/054-a y 059/060-d) siguen idénticas.
- **`LEXICO` contra el banco:** con `medirTexto` importado de `simetria.ts`, las cuatro listas dan 0 en `texto`, `razon` y `precio` de todas las opciones. En `HEAD`, las mismas listas daban 39 apariciones.
- **Pruebas:** `vitest run ia/evaluacion tests/contenido ia/informe-criterio.test.ts ia/lector-libre.test.ts ia/servidor/lector.test.ts` da 169 pruebas en verde (también pasan las de vetados). No he corrido `npm run check` completo.
- **Deónticos:** ya no queda ningún «debe», «deben» ni «debería» en las opciones. Quedan «tendrá/tendrán/habrá que» (en total, 7 en el polo − y 10 en el +), casi siempre como consecuencia en el precio. No cuentan como deónticos de juicio.
- **Censo de palabras de función fuera de `LEXICO`**, por eje y polo (signo de `valor.principal`), con el mismo límite de palabra que `medirTexto`. Abajo, en «Lo que queda desigual».
- **Lectura de cada frase nueva** frente a la opción espejo del mismo caso y frente a la escena.

## Hallazgos

### H1 · importante · CA-058-c (D10, +1), precio: cambia quién pierde

- **Ahora:** «Aunque el sector pierde a gente justo cuando mejor lo conoce.»
- **Por qué importa:** la escena trata de quién preside el organismo supervisor. El coste de esperar uno o dos años es que el organismo no puede nombrar a esa persona, no que «el sector» la pierda. Con la frase nueva, el precio describe otra cosa y se debilita.
- **Propuesta:** «Aunque el organismo pierde candidatos justo cuando mejor conocen el sector.»

### H2 · importante · CA-037-a y CA-038-a (D07, −2), razón: de principio a promesa

- **Ahora:** «Así vivir en un sitio u otro no cambia la atención que se recibe.»
- **Por qué importa:** «no debería cambiar» era un principio, y «no cambia» asegura un resultado que la opción no garantiza (la gestión central no iguala por sí sola la atención). La opción −2 sale reforzada frente a la −1 y la +1, que hablan de reglas y mínimos. Es el mismo patrón que H2 de la revisión anterior (de posibilidad a certeza).
- **Propuesta:** «Así la atención sigue las mismas reglas, se viva donde se viva.» Es verdad por construcción, porque el Estado lo decide para toda España.

### H3 · importante · CA-033-b y CA-034-b (D06, −1), texto: «tras décadas»

- **Ahora:** «Mantenerla como hoy, revisable solo tras décadas.»
- **Por qué importa:**
  - Es un hecho legal (el plazo mínimo de revisión) sin fuente en el caso [no verificado aquí; de memoria, 25 años o más]. Además, la escena dice «solo se revisa tras muchos años», así que el texto y la escena no casan.
  - «Décadas» suena más duro que «muchos años». Se suma a «décadas» en el precio de la −2: en D06, «décadas» queda 4 a 0 en el polo −. La opción −1 se describe con la palabra de su crítico.
- **Propuesta:** «Mantenerla como hoy, sin adelantar la revisión.» Es el espejo exacto de la +1 («con revisiones antes y más a menudo») y no afirma ningún plazo.

### H4 · menor · Otros deónticos pasados a indicativo que se leen como hechos

- **CA-032-d (D06, +2), razón:** «Así nadie pierde un ojo por estar en una protesta.» Es una promesa más amplia que la medida, que solo prohíbe un arma. Propuesta: «Así nadie pierde un ojo por una pelota de goma en una protesta.»
- **CA-013-d (D03, +2), razón:** «Lo que paga todo el mundo se gestiona sin buscar beneficio.» Sin «Así», se lee como una descripción general falsa. Propuesta: «Así lo que paga todo el mundo se gestiona sin buscar beneficio.»
- **CA-033-a y CA-034-a (D06, −2), razón:** «En los crímenes más graves, la pena dura mientras dure el riesgo.» Se puede leer como la ley actual. Propuesta: «Así, en los crímenes más graves, la pena dura mientras dure el riesgo.»
- **Nota:** el arreglo con «Así» ha dejado ese conector con 10 apariciones en el polo − y 6 en el +. No está en ninguna lista y no pide corrección, pero conviene no seguir resolviendo los deónticos solo con él.

### H5 · menor · CA-001-c y CA-002-c (D01, +1), razón: «de un año a otro»

- **Por qué importa:** la escena y el texto hablan de la subida al renovar el contrato, no de la anual.
- **Propuesta:** «Evita saltos grandes al renovar sin fijar el precio entero desde fuera.»

### H6 · menor · Precios que pierden o ganan peso frente al original

- **CA-008-d (D02, +2):** «… sobre todo en las rentas altas» repite el texto y quita la magnitud del coste. Propuesta: «Aunque se pagarán más impuestos, y en las rentas altas la subida será grande.»
- **CA-053-a y CA-054-a (D09, −2):** «en varias rutas» rebaja el coste de la −2 («muchas» era contenido, no retórica), y ninguna de las dos cifras se puede comprobar. Propuesta, anclada en la escena: «Aunque el avión seguirá saliendo más barato que el tren en rutas como la suya.»
- **CA-059-d y CA-060-d (D10, +2):** «bloqueado sin fecha» endurece el coste de la +2 (sería indefinido). Propuesta: «Aunque sin acuerdo el puesto puede quedar bloqueado durante años.»
- **CA-050-a (D09, −2), razón:** «Hay familias que…» rebaja «Muchas familias…». Propuesta: «Una parte de las familias no puede cambiar de coche y necesita moverse igual.»

### H7 · menor · D02: precisión y razón vacía

- **CA-011-d y CA-012-d (+2):** «Doblar el impuesto» da una cifra concreta en la +2 frente a un «Subir algo» vago en la +1. No es un hecho, pero la precisión es desigual y una cifra puede hacer que la opción parezca más radical o más moderada según lo que sepa quien lee. Propuesta: «Subir con un recargo alto el impuesto a los pisos vacíos, con pocas excepciones.»
- **CA-010-b (−1), razón:** «Lo que deja una familia de clase media queda libre; solo tributa lo grande.» Repite el texto sin dar el porqué, usa «clase media» donde CA-009-b dice «familia media» y añade «libre», que solo aparece en el polo − (D01 y D02). Propuesta: «Lo que ahorra en su vida una familia media no tributa; una fortuna, sí.»
- **Sin observación:** CA-007-b y d («en términos reales») son simétricas entre polos y correctas, aunque algo técnicas. Si se busca un registro más llano: «más de lo que suben los precios».

### H8 · menor · `LEXICO`: antónimos que faltan y claridad del §8.2

- **Antónimos que faltan:** la ampliación añade «fuerte», «mal», «capaz», «preparado» y «justificado» con algunos antónimos («incapaz», «injustificado»), pero no todos. Faltan «débil(es)», «buen[oa]s?» y «mal[oa]s?» (y, con cuidado por «bien común», «bien»). En el banco solo aparecen «buena» (1, D08 −). Añadirlos hace la lista simétrica de verdad y apenas mueve la línea base.
- **Intensificadores y atenuadores evidentes que faltan:**
  - intensificadores: «realmente», «verdaderamente», «enormemente», «extremadamente», «sumamente», «del todo», «en absoluto», «por supuesto», «evidentemente», «obviamente»;
  - atenuadores: «un poco», «más bien», «hasta cierto punto», «relativamente», «en principio», «al parecer», «aparentemente», «de alguna manera».
  
  En el banco solo aparecen «del todo» (D05, +2 dos veces) y «un poco» (D04, +2 dos veces, CA-021/022-c), así que la línea base dejaría de ser cero en esos dos ejes. Eso es justo lo que pedía H7: que la línea base muestre lo que aporta el banco.
- **Exclusiones:** son razonables. «Grave» se usa como contenido («delitos graves») y el verbo gravar la complica; «algo» es también pronombre; «tanto» en singular aparece en «mientras tanto» y «por tanto». Falsos positivos que vigilar en el texto de la IA: «preparado» como participio («se ha preparado») y «tan» en «tan solo».
- **§8.2:** no nombra «injustificado» ni «incapaz», que sí entran en el código. Basta con añadir «y sus antónimos».

## Lo que queda desigual (fuera de `LEXICO`, tras el cambio)

Recuento por eje en el polo − frente al +; solo las palabras de función, no las de contenido.

| Palabra | Desigualdades | Lectura |
| --- | --- | --- |
| «algo» | D02 0/4, D05 0/2, D08 0/1, D07 1/0 | Atenuador que se queda fuera a propósito; está cargado al polo + |
| «poco/poca/pocos/pocas» | D02 0/5, D03 0/4, D06 3/0, D07 2/3, D01 2/0, D04 0/2 | Contenido, sobre todo; algunos («tendrá poco margen») vienen de quitar «apenas» |
| «solo» | D10 0/13, D03 0/6, D05 4/0, D06 5/2 | Restrictivo; contenido de las opciones («solo tras…») |
| «mejor» | D08 0/6, D01 4/0 | Comparativo; vigilar |
| «graves/grave» | D06 5/1 | Excluido y razonado |
| «décadas» | D06 4/0 | Nuevo (H3) |
| «sin fecha» | D10 0/2 | Nuevo (H6) |
| «así» | 10 en el polo − y 6 en el + | Nuevo (H4) |
| «del todo» y «un poco» | D05 0/2 y D04 0/2 | Entrarían con H8 |

Ninguna de estas desigualdades es retórica grave. Las que introduce el propio cambio («décadas», «sin fecha» y «así») se corrigen con H3, H4 y H6.

## Segunda pasada (5-dic-2026)

**Material:** `git diff` actual sobre `HEAD`, con H1 a H8 atendidos según la nota del coordinador.

### Veredicto

**Se puede fusionar con menores.** Las tres importantes (H1, H2 y H3) están resueltas con el texto propuesto, y las variantes de H4 y H7 conservan el sentido. Quedan dos menores de `LEXICO`, que no bloquean.

### Comprobaciones

- **Valores, IDs y hermanos:** el mismo script de la primera pasada, sin cambios (0 valores cambiados, 0 IDs distintos y ningún hermano que deje de ser idéntico o pase a serlo).
- **`LEXICO` contra el banco:** con el `medirTexto` real y las listas nuevas, 0 apariciones en el banco actual, frente a 44 en `HEAD`.
- **«Así»:** quedan 7 apariciones en cada polo, en total. Por eje sigue habiendo pequeñas diferencias (D02 2/0, D04 2/0 y D07 2/0), propias del contenido de cada caso. Basta con que el total esté equilibrado.
- **Frases nuevas, leídas una a una:**
  - **CA-035-a** («deja de depender»), **CA-036-a** («recupera lo suyo sin esperar a un juzgado») y **CA-049-a** («conserva su trabajo»): son ciertas por construcción de la opción, así que no prometen más que ella.
  - **CA-011/012-d** («Poner un recargo alto…»): el recargo alto queda en espejo de «Subir algo» de la +1, sin cifra.
  - **CA-021/022-c** («en menor medida») y **CA-048-b** («gran parte»): mismo sentido y misma fuerza.
  - **CA-025/026-d** («sin estar seguro de quererlo»): pasa de querer a medias a tener dudas, que es un matiz equivalente. El coste no gana ni pierde peso.
  - **CA-033/034-a** («Para los crímenes más graves…»): se lee como criterio y no como la ley vigente. Vale.
- **§8.2:** coincide con el código, con antónimos y exclusiones («bien» incluida).

### Hallazgos de la segunda pasada

**S1 · menor · `buen[oa]s?` no cuenta el apócope «buen»**

- **Por qué importa:** la expresión no cuenta «buen» («un buen sistema»), que es la forma más frecuente ante un sustantivo. «mal(?:[oa]s?)?» sí cubre su apócope, así que la pareja queda asimétrica.
- **Propuesta:** `'buen(?:[oa]s?)?'`. El banco sigue a 0, porque no hay ningún «buen».

**S2 · menor · faltan seis palabras de la lista de H8**

- **Faltan:** en intensificadores, «extremadamente», «sumamente» y «evidentemente»; en atenuadores, «en principio», «aparentemente» y «de alguna manera».
- **Por qué importa:** ninguna aparece en el banco, así que la línea base no cambia. Pero la IA sí puede usarlas, y «de alguna manera» es la variante habitual de «de algún modo», que ya está.
- **Propuesta:** añadirlas, o anotar en el §8.2 por qué quedan fuera. «En principio» se puede excluir con motivo, porque también es contenido («en principio, sí»).

**Respuesta de Claude (5-dic, 11 h):** S1 y S2 atendidos: `buen(?:[oa]s?)?`, y añadidas «extremadamente», «sumamente», «evidentemente», «aparentemente» y «de alguna manera»; «en principio» queda excluida con su motivo en el §8.2. `npm run check` en verde.
