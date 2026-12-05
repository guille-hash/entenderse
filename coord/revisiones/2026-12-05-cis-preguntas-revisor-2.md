# Segunda revisión independiente · Inventario de preguntas del CIS por eje

- **Fecha:** 5 de diciembre de 2026.
- **Material revisado:** `fuentes/investigacion/2026-12-05-cis-preguntas-por-eje.md` en la copia de `claude` (cambio sin commit sobre `d44458c`, revisado con `git diff HEAD`), contra la revisión anterior (`coord/revisiones/2026-12-05-cis-preguntas-revisor.md`), los casos de `content/casos/borrador/ola1-D01.json` a `ola1-D10.json`, la rejilla `content/casos/rejilla-ola1.md`, `spec/metodo.md` §9 y `spec/contrato-datos.md` (tipo `opiniones`).
- **Revisor:** subagente independiente; no participó en el informe ni en su reescritura.
- **Fuentes:** solo documentos públicos de cis.es, descargados el 5-dic-2026 (lista al final). No se copian porcentajes ni resultados por partido, ni nombres de partidos o líderes.

## Veredicto

**Pide cambios.** La reescritura atiende los diez hallazgos de la revisión anterior y la regla de desempate de §1.3 está bien planteada. Pero, aplicada fila por fila, todavía no da el mismo trato a todas las preguntas: en la batería del 3582 se recoge el ítem que coincide con las opciones del polo + de CA-011/012 y se omite el que coincide con la opción del polo − (B-1); el aviso que se exige al 3582 por evaluar decisiones de un Gobierno no se exige al 3562, cuya pregunta presenta la medida como acuerdo de partidos concretos (I-1); y la excepción «otro instrumento» deja fuera la pregunta del ejército común, que separa la d de CA-048 igual que la P4_2 separa la a de CA-037 (I-2). Además, los recuentos de §4.1 no siguen la regla de hermanos que el propio informe enuncia, y en §4.2 una opción del polo − figura como «intermedia».

## 1. ¿Atiende la reescritura la revisión anterior?

| Hallazgo | ¿Atendido? | Comentario |
|---|---|---|
| B-1 (las dos «mide») | Sí | P4_2 del 3427 y B27 del 3506 pasan a «mide en parte» con la razón correcta; §4.2 dice que ninguna decisión tiene una pregunta que la mida entera. |
| B-2 (expropiar no es opción de CA-011/012) | Sí | P24 del 3532 pasa a «del mismo tema» citando la rejilla (D02-5). Comprobado en la fuente: la batería P24 no tiene ningún ítem de impuestos a pisos vacíos. |
| B-3 (asimetría según el polo) | En parte | Reclasificadas 3562 P2, 3375 P8 y 3480 P3, y CA-001/002 argumentado como 3375. Pero quedan asimetrías nuevas: B-1, I-1, I-2 e I-4 de esta revisión. |
| I-1 (paráfrasis y hermanos) | Casi | Casos leídos del borrador y CA-037/038, CA-045/046 y CA-047/048 clasificados por caso. Quedan derivas menores (M-1). |
| I-2 (3506: submuestra y no respuesta) | Sí | Aviso en la fila, con referencia a `spec/metodo.md` §9. |
| I-3 (3582 evalúa decretos aprobados) | Sí, en el 3582 | Anotado en las filas de CA-001/002, CA-011/012 y CA-035/036. No se aplicó el mismo criterio al 3562 (I-1 de esta revisión). |
| M-1 («en estos momentos») | Sí | Comprobado en el cuestionario del 3427. |
| M-2 (3307 sin fuente) | Sí | Ya no aparece en el texto. |
| M-3 (regla de desempate) | Sí | §1.3. |
| M-4 (cabecera de revisión) | Sí | Líneas 7 y 8. |

## 2. Comprobación en el CIS de las tres reclasificaciones

| Pregunta | Fuente | Enunciado (paráfrasis) | Coincide con el informe |
|---|---|---|---|
| 3562 P2 | Cuestionario `cues3562.pdf`; ficha técnica: 4-18 may 2026, 4.015 entrevistas | P1 pregunta si se ha oído hablar de unos pactos de gobierno autonómicos, **firmados por dos partidos que el enunciado nombra**, que aplican ese principio a ayudas y servicios públicos y lo definen como que los españoles **de origen** estén en primer lugar. **P2 solo se hace a quien responde que sí en P1** (filtro «P2 si P1=1») y pide el grado de acuerdo con que las políticas sociales se inspiren en ese principio. | Número, fecha y muestra, sí. Faltan en la fila el filtro, el marco partidista de P1 y la definición «de origen» (I-1). |
| 3375 P8 | Cuestionario `cues3375pdf.pdf`; ficha técnica: 1-10 sep 2022, 3.837 entrevistas | Batería de grado de acuerdo con «medidas para combatir el cambio climático»; un ítem es limitar la circulación de coches no eléctricos en días determinados en ciudades. Sin filtro. | Sí. «Algunos días» es fiel; el CIS dice «en días determinados». |
| 3480 P3 | Marginales `es3480mar-pdf` (oct-2024) | Batería de grado de acuerdo con frases sueltas. Son **dos ítems distintos**: uno, que hay que bajar los impuestos para que haya más dinero para invertir y consumir; otro, que el Gobierno debería gastar más en prestaciones sociales y servicios públicos aunque haya que pagar más impuestos. En la misma batería están «el Gobierno debe intervenir en la economía» y «el sector privado gestiona mejor». | Sí, pero el informe los presenta como una sola pregunta con dos polos (M-3). |

Comprobado también, porque afecta a la clasificación:

- **3427 P4_2:** enunciado como dice el informe. P4_1 es sobre el presupuesto sanitario, así que no hay otra competencia (educación, servicios sociales) en esa batería para CA-039/040 o CA-041/042.
- **3523 P14:** «reglas fiscales comunes» va justo después de una pregunta sobre si deben pagar más impuestos quienes más riqueza tienen; la ambigüedad que señala el informe es real. P12 es la misma batería del ejército común que 3452 P6.
- **3432 P17:** importancia de que los dos partidos mayoritarios acuerden la renovación del órgano de gobierno de los jueces y del Tribunal Constitucional. No elige un método de elección: «del mismo tema» es correcto.
- **3532 P20-P24:** como dice el informe.
- **3582 P3 y P5:** P3 se hace solo a quien conoce el desahucio concreto de P1 (filtro P1 = 1, 2 o 3). P5 es una batería de once medidas de los decretos (ver B-1).
- **3452 P6 y P8:** ver I-2 e I-3.
- **Barómetros de enero y febrero de 2026 (3540 y 3544):** ningún ítem de regularización; solo la inmigración en las listas de problemas. Coincide con «nada encontrado» para CA-019/020 en esos dos estudios.

## 3. Hallazgos

### Bloqueantes

**B-1. En la batería P5 del 3582 se recoge el ítem del polo + de CA-011/012 y se omite el del polo −.**
- La misma batería que trae «mayores recargos en el IBI a viviendas vacías y turísticas» (c y d, polo +) trae «rebajas de impuestos a propietarios que bajen o congelen el alquiler». La b de CA-011/012 es «Bajar impuestos a quien lo alquile o lo reforme» (−1).
- Por §1.3, ese ítem nombra la medida de la b, de forma más estrecha (solo a quien baja o congela la renta) y con la misma mezcla de decretos aprobados: es «mide en parte», igual que el del IBI. Es el mismo tipo de omisión que la B-3 anterior: solo aparece el lado que coincide con un polo.
- En la misma batería hay «rebajas de impuestos a los inquilinos», que roza la b de CA-001/002 («con ayudas públicas para quien no llegue»). Puede defenderse como otro instrumento (rebaja fiscal general frente a ayuda a quien no llega), pero hay que decidirlo en la tabla y con la misma razón que se dé al resto.
- **Corrección:** añadir el ítem de rebajas a propietarios en CA-011/012 como «mide en parte» (b), con las limitaciones anotadas; tratar CA-011/012 como CA-008 en §4.2 (los dos polos, en dos ítems); clasificar de forma explícita el ítem de rebajas a inquilinos para CA-001/002. Conviene repasar las demás baterías citadas buscando ítems de ambos polos, no solo el que motivó la búsqueda.

### Importantes

**I-1. El 3562 necesita los mismos avisos que se exigieron al 3582, y uno más.**
- **Marco partidista:** P1 presenta el principio como contenido de unos pactos de gobierno de dos partidos concretos. Cruzada por recuerdo de voto, P2 mezcla la opinión sobre el criterio con el apoyo o el rechazo a esos partidos: es el mismo problema que I-3 de la revisión anterior, con el signo político contrario. Hay que anotarlo con la misma frase que en el 3582.
- **Filtro:** P2 solo va a quien ha oído hablar de los pactos. La base por electorado será menor que la muestra y sesgada hacia quien sigue la actualidad; hay que aplicarle el umbral de §9 como al 3506.
- **«De origen»:** el CIS define el principio como prioridad a los españoles de origen, no a quien tiene la nacionalidad. La a de CA-021/022 dice «Tener la nacionalidad española», que incluye a quien la adquirió. Es una limitación más de la fila.
- La clase «mide en parte» puede mantenerse; lo que falta es el trato igual en los avisos. Mientras no se lean, la fila del 3562 parece más limpia que la del 3582, y no lo es.

**I-2. La excepción «crear un ejército frente a cómo comprar» no se sostiene con el mismo rasero que se aplica al 3562.**
- CA-048 tiene c «Con otros países de la Unión; cada país decide si envía tropas» y d «Con otros países de la Unión, dentro de una defensa común europea». La pregunta del ejército común (3452 P6, 3523 P12) separa precisamente la d del resto, como P4_2 separa la a de CA-037.
- El informe admite el 3562 aunque «abarca todas las políticas sociales, no solo las listas de vivienda», y el 3480 P3 aunque «abarca todas las prestaciones». Con ese criterio, «un ejército común» abarca más que «una defensa común europea» en compras, pero nombra el mismo criterio de la d.
- §1.3 lista la excepción con el caso concreto, lo que la hace parecer hecha a medida de esta fila.
- **Corrección:** o se reclasifica para CA-048 como «mide en parte» (la d, polo +, binaria) y se suma a §4.1 y §4.2, o se da una razón general que también excluiría las preguntas más amplias que sí se admiten. CA-047 (a quién comprar) sigue «del mismo tema».

**I-3. 3452 P8 sí pregunta por la deuda común.**
- El informe dice: «Ninguna pregunta encontrada sobre deuda común para CA-046». En 3452 P8, entre las medidas que se pueden elegir como prioritarias para la Unión, está «compartir la deuda pública».
- Es una elección de prioridad entre medidas, no un «a favor o en contra»: no elegirla no significa rechazarla. Lo coherente es «del mismo tema, no mide», pero con esa razón, que §1.3 no recoge todavía.
- **Corrección:** añadir la fila en CA-046, corregir la frase y añadir «una prioridad entre medidas» a la lista de «del mismo tema» de §1.3. En la misma P8 está «armonizar los impuestos», que también corresponde a la fila de 3452. 3452 P9 (gobierno federal o última palabra de los Estados) es «del mismo tema» para CA-043/044 y podría añadirse.

**I-4. §4.2 pone la b de CA-049/050 como «intermedia», y su valor es −1.**
- Las opciones del banco van de −2 a +2 sin 0: la b está en el polo −, moderada. Con la regla de §4.2 quedan cuatro decisiones en el polo − (CA-021/022, CA-037/038, CA-029/030 y CA-049/050), dos en el polo + (CA-001/002 y CA-011/012) y una en los dos (CA-008). Con B-1, CA-011/012 pasa a los dos polos; con I-2, CA-048 se suma al polo +.
- Además, la lógica de qué opciones «coinciden» no es la misma en todas las filas. En CA-001/002 y CA-011/012, apoyar una limitación se asigna a las opciones que piden eso o más (c y d). En 3375 P8 se asigna solo a la b, aunque quien elige c o d (zona permanente) también apoyaría limitar días determinados. Con la lógica de CA-001/002, la pregunta separa la a del resto, como P4_2.
- **Corrección:** corregir el polo de la b; aplicar una sola lógica (la opción literal o «esa opción y las más intensas en la misma dirección») a todas las filas y rehacer el reparto con ella.

**I-5. Los recuentos de §4.1 no siguen la regla de hermanos que enuncian.**
- §4.1 dice que «cada pareja de hermanos es una sola». Según la rejilla (columna de hermano), CA-007/008, CA-009/010 y CA-057/058 son parejas, igual que CA-045/046 y CA-047/048. El informe cuenta cuatro decisiones en D02 y en D10 y tres en D08: son 30 decisiones, no 32.
- **D10:** CA-059/060 tiene «P4 es del mismo tema», así que su mejor clase es «del mismo tema», no «nada».
- **Filas «Todos D07» y «Todos D09»:** si cuentan, CA-039/040 y CA-051/052 pasan de «nada» a «del mismo tema». Si no cuentan, hay que decirlo. Lo mismo para 3480 P8 (entrada irregular), que encaja tanto en CA-019/020 como en CA-023/024.
- Recuento con la regla de hermanos de la rejilla, sin aplicar B-1 ni I-2 y contando las filas «Todos»:

| Eje | Decisiones | Mide | Mide en parte | Solo del mismo tema | Nada |
|---|---|---|---|---|---|
| D03 | 3 | 0 | 0 | 2 | 1 |
| D05 | 3 | 0 | 1 | 1 | 1 |
| D06 | 3 | 0 | 0 | 2 | 1 |
| D08 | 3 | 0 | 0 | 3 | 0 |
| D09 | 3 | 0 | 1 | 2 | 0 |
| D10 | 3 | 0 | 0 | 3 | 0 |
| D01 | 3 | 0 | 1 | 1 | 1 |
| D04 | 3 | 0 | 1 | 1 | 1 |
| D07 | 3 | 0 | 1 | 2 | 0 |
| D02 | 3 | 0 | 2 | 0 | 1 |
| **Total** | **30** | **0** | **7** | **17** | **6** |

  Con I-2, D08 pasa a 1 «mide en parte» y 2 «del mismo tema» (8 en total). CA-007 entra en la pareja CA-007/008 por su hermano; su «sin buscar» debe seguir constando aparte en §4.3.
- La frase de §4.2 «D03, D06, D08 y D10 se quedan sin ninguna» sigue siendo cierta hoy, pero dejaría de serlo para D08 con I-2.

**I-6. La salida de §4.2 choca con `spec/metodo.md` §9.1 y con el contrato.**
- §9.1 admite solo preguntas `mide: decision`, y el contrato solo tiene `decision` y `mismo-tema`. Las siete (u ocho) preguntas «mide en parte» serían hoy `mismo-tema` y no entrarían en el ejercicio.
- La propuesta de §4.2 (preguntar qué cree la persona que responde cada electorado a la pregunta concreta del estudio) es razonable, pero necesita cambiar §9.1 y el contrato, y es decisión de la puerta (P-054). El informe debería decirlo así y no como consecuencia directa.
- P-054, en `coord/PREGUNTAS.md`, dice todavía «cinco coinciden con una sola opción»: con esta reescritura son siete.

### Menores

- **M-1. Paráfrasis de casos.** CA-027/028 dice «sexualidad y diversidad en el colegio»; el caso es solo educación afectivo-sexual. CA-021/022 dice «listas de vivienda o ayudas»; el caso es solo la lista de vivienda pública. La cabecera «CA-045 y CA-046 (cómo pagar una obra que sirve a varios países)» describe solo CA-046.
- **M-2. Marcas [no verificado] de la cabecera y de §4.3.** Esta revisión ha leído en la fuente 3562 P1-P3, 3375 P8, 3480 P3-P9, 3452 P5-P9, 3523 P11-P16 y 3532 P20-P24. Se pueden levantar esas marcas, citando esta revisión, una vez corregidas las filas.
- **M-3. 3480 P3 son dos ítems.** Conviene escribirlos como dos, con su razón: el de bajar impuestos lleva su justificación (más dinero para invertir y consumir) y no menciona el gasto ni las ayudas. Por §9.8 (una opinión por caso), habrá que elegir uno, y la elección decide el polo de CA-008.
- **M-4. 3480 P3, «el sector privado gestiona mejor».** Es un diagnóstico y está bien como «del mismo tema» para CA-005/006. Vale lo mismo para CA-013/014 y CA-017/018 (público o concertado). Si se añade, CA-017/018 deja de ser «nada encontrado». Hay que decidirlo con la misma regla que las filas «Todos».
- **M-5. 3582 P5, prórroga automática.** El ítem no habla de la renta, así que «otro instrumento» es coherente con su enunciado. Si los decretos mantienen la renta durante la prórroga, quien conozca la medida la leerá como un límite a la subida al renovar (la c de CA-001/002). Conviene anotarlo como **[no verificado]**: no se leyó el texto de los decretos.
- **M-6. 3582 P3** va filtrada a quien conoce el desahucio de P1 (1, 2 o 3 en P1). Añadirlo a la fila de CA-035/036.

## 4. Simetría de §1.3

- La regla es simétrica en su texto: no depende del polo y enumera limitaciones (temporal, más estrecha, más amplia, mezclada, binaria) que valen para cualquier lado.
- Las asimetrías están en la aplicación: búsqueda de ítems de un solo polo dentro de una batería (B-1), avisos distintos para marcos partidistas de signo contrario (I-1) y una excepción «otro instrumento» redactada con el caso concreto (I-2).
- Filas «del mismo tema» que mantuve tras compararlas con las opciones: D03 (todas), D06 (3480 P6, 3431 P8b, 3582 P3 y P5), D08 CA-043/044 y CA-045 (pendiente de las reglas fiscales, bien razonado), D09 3546 P4, 3391 y 3480 P6, D10 (3495, 3384, 3390, 3432 P17, 3497 y 3570), D01 CA-005/006 y 3532 P21, D04 CA-023/024 y D07 (3347, 3351, 3582 P6b, 3532 P23a, 3480 P8-P9 y 3409 P13). En ninguna encontré que la pregunta nombre la medida o el criterio de una opción.

## 5. Contenido apto para un repo público

- El informe no tiene porcentajes ni nombres de partidos ni de líderes. Una expresión del CIS va entre comillas en la fila del 3562 con la advertencia de D-022; es aceptable en un documento interno de fuentes.
- Al anotar I-1 no hay que nombrar los partidos: basta con «pactos de gobierno de dos partidos que el enunciado nombra».

## 6. Fuentes (consultadas el 5-dic-2026)

- Fichas: <https://www.cis.es/estudios/barometro-de-septiembre-2022>, `barometro-de-noviembre-2023`, `barometro-de-diciembre-2023`, `barometro-de-enero-2026`, `barometro-de-febrero-2026`, `barometro-de-mayo-2026` y `barometro-de-octubre-2026`.
- Cuestionarios: <https://www.cis.es/documents/20117/1557566/cues3375pdf.pdf>, <https://www.cis.es/documents/20117/14112471/cues3562.pdf>, <https://www.cis.es/documents/20117/1558411/cues3427.pdf>, <https://www.cis.es/documents/20117/14396821/cues3582.pdf>, <https://www.cis.es/documents/20117/13725027/cues3540.pdf> y <https://www.cis.es/documents/20117/13760224/cues3544.pdf>.
- Fichas técnicas: <https://www.cis.es/documents/20117/14112471/FT3562.pdf> y <https://www.cis.es/documents/20117/1557566/FT3375pdf.pdf>.
- Marginales: <https://www.cis.es/documents/d/guest/es3480mar-pdf>, <https://www.cis.es/documents/d/guest/es3532mar_a-pdf>, <https://www.cis.es/documents/d/guest/es3452mar-pdf>, <https://www.cis.es/documents/d/guest/es3523mar-pdf> y <https://www.cis.es/documents/d/guest/es3432marpdf>.
- La ruta `https://www.cis.es/documents/d/guest/es3375mar-pdf` responde 410; el PDF del 3375 está en la ruta de su ficha.

## 7. Lo que no comprobé

- El texto de los decretos de vivienda de septiembre de 2026 (M-5): **[no verificado]**.
- Los microdatos y las tablas cruzadas de 3562, 3375, 3480 y 3532: **[no verificado]**.
- Las preguntas del 3506, 3487, 3579, 3495, 3497, 3570, 3384, 3390, 3445, 3546, 3577, 3409, 3391, 3568, 3555, 3347 y 3351, y los barómetros sanitarios: solo leí la paráfrasis del informe, salvo lo citado en §2.
- Los «nada encontrado» del informe: no rehíce la búsqueda, salvo regularización en los barómetros de enero y febrero de 2026.

## Tercera pasada

- **Fecha:** 5 de diciembre de 2026.
- **Material:** `fuentes/investigacion/2026-12-05-cis-preguntas-por-eje.md` y la entrada P-054 de `coord/PREGUNTAS.md`, corregidos tras esta revisión (`git diff HEAD`). No volví a cis.es: ninguna corrección nueva depende de un enunciado que no hubiera leído en la segunda pasada.

### Veredicto

**Se puede fusionar con menores.** Quedan atendidos B-1, I-1 a I-6 y M-1 a M-6. Los recuentos de §4.1 y el reparto de §4.2 cuadran con las filas. La lógica única de §1.3 (la opción literal o una más intensa en la misma dirección) da en cada fila los cortes que declara el informe. No encuentro asimetrías nuevas que cambien una clase; solo quedan tres aclaraciones de redacción.

### Comprobación de lo pedido

| Hallazgo | Estado | Comprobación |
|---|---|---|
| B-1 | Atendido | Fila nueva de CA-011/012 con las rebajas a propietarios que bajen o congelen el alquiler («mide en parte», aísla la b). En CA-001/002, las rebajas a inquilinos son «mide en parte» (aísla la b) con razón explícita y los mismos avisos de decretos. §4.3 pide repasar las demás baterías buscando ítems de los dos polos. |
| I-1 | Atendido | La fila del 3562 recoge el marco de pactos de dos partidos (sin nombrarlos), el filtro P1 = 1, «de origen» frente a nacionalidad y el umbral de §9. §1.3 generaliza el aviso a cualquier signo, y §4.2 pone los dos estudios en la misma frase. |
| I-2 | Atendido | CA-048 es «mide en parte» (corte en el polo +) y CA-047 se separa como «del mismo tema». La excepción hecha a medida desaparece de §1.3. |
| I-3 | Atendido | 3452 P8 en la fila de CA-045 y CA-046 como prioridad entre medidas; razón añadida a §1.3; 3452 P9 añadida a CA-043/044. |
| I-4 | Atendido | La b ya no figura como «intermedia». El 3375 aplica la misma lógica que CA-001/002 (b, c y d frente a a). |
| I-5 | Atendido | 30 decisiones con las parejas de la rejilla. CA-059/060, CA-039/040, CA-051/052, CA-017/018 y CA-019/020 pasan a «del mismo tema». |
| I-6 | Atendido | §4.2 deja la salida como decisión de la puerta 3 (§9.1 y contrato). P-054 añade la actualización con fecha, sin borrar el texto anterior. |
| M-1 a M-6 | Atendidos | Paráfrasis de CA-027/028, CA-021/022 y la cabecera de CA-045/046 corregidas; filas marcadas como comprobadas; 3480 P3 en dos ítems con la elección pendiente por §9; «sector privado gestiona mejor» en D03; prórroga del 3582 con **[no verificado]**; filtro del 3582 P3 en CA-035/036. |

### Recuentos

- **§4.1, fila por fila:** «mide en parte» 8 (D01, D02 ×2, D04, D05, D07, D08 y D09); «del mismo tema» 18 (D03 3, D05 1, D06 2, D08 2, D09 2, D10 3, D01 1, D04 2, D07 2, D02 0); «nada» 4 (CA-025/026, CA-033/034, CA-003/004 y CA-009/010). En total, 30.
- **§4.2:** cinco cortes en el polo − (CA-021/022, CA-037/038, CA-049/050, CA-029/030 y el ítem «bajar impuestos» de CA-008), tres en el centro, dos que aíslan la b y uno en el polo + (CA-048). Comprobé cada corte contra los valores del borrador y coinciden. P-054 resume lo mismo.
- «D03, D06 y D10 se quedarían sin ninguna» es correcto.

### Hallazgos de la tercera pasada

Ninguno bloqueante ni importante.

**Menores**

- **M3-1. Qué significa «corte en el polo −».** El 3375 corta en el polo − porque separa la a, pero quien está de acuerdo con el ítem está en la b, la c o la d; en la P4_2 o el 3562 es al revés. Contar «cinco en el polo − y uno en el polo +» puede leerse como cinco preguntas inclinadas hacia un lado. **Corrección:** una frase en §4.2: «el corte dice dónde separa la pregunta, no hacia qué lado se inclina quien está de acuerdo».
- **M3-2. Parejas con decisiones distintas.** Contar por parejas de la rejilla (lo que pedí en I-5) esconde que el hermano no siempre tiene la pregunta: CA-007 sigue sin buscar dentro de una pareja «mide en parte», CA-047 es «del mismo tema» al lado de CA-048, y CA-058 (puertas giratorias) no tiene nada, aunque su pareja cuenta como «del mismo tema» por CA-057. **Corrección:** una nota bajo §4.1 con esos casos, para que C-303 no tome la clase de la pareja por la de cada caso.
- **M3-3. Ejemplo sin fila en §1.3.** «Ayudas al vehículo frente a restringir su acceso» figura como ejemplo de «otro instrumento», pero ninguna fila lo usa. **Corrección:** quitarlo o señalar la fila a la que corresponde, para que la lista de excepciones siga sin parecer hecha a medida.
- **M3-4 (opcional).** El ítem de rebajas a propietarios que bajen o congelen el alquiler (3582 P5) también toca CA-001/002, como incentivo fiscal para contener la renta sin límite legal. Lo coherente es «otro instrumento», pero conviene escribirlo en la fila de CA-001/002 para que conste que se miró.

### Lo que no comprobé en esta pasada

- No volví a las fuentes. Las filas nuevas (3452 P8 y P9, rebajas del 3582, 3480 P3 y P8 en sus nuevos casos) usan enunciados que ya leí en la segunda pasada.
- Siguen **[no verificado]** los microdatos, la tabla XLSX del 3562 y el texto de los decretos de vivienda.
