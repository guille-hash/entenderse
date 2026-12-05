# Revisión independiente · Inventario de preguntas del CIS por eje

- **Fecha:** 5 de diciembre de 2026.
- **Material revisado:** `fuentes/investigacion/2026-12-05-cis-preguntas-por-eje.md` (sin commit, en la copia de `claude`), contra `content/casos/borrador/ola1-D01.json` a `ola1-D10.json` y `content/casos/rejilla-ola1.md`.
- **Revisor:** subagente independiente; no participó en el informe.
- **Fuentes:** solo documentos públicos de cis.es, descargados el 5-dic-2026. No se copian porcentajes ni resultados por partido en esta revisión.

## Veredicto

**Pide cambios.** Las preguntas citadas existen con el número, la fecha y el sentido indicados, y las condiciones de reutilización están bien resumidas. Pero la clasificación «mide / mide en parte / del mismo tema» no se aplica igual en todos los casos: las dos preguntas dadas como «mide» no cumplen el criterio del propio informe, una «mide en parte» corresponde a una opción que el caso no tiene, y dos preguntas que sí miden una opción del caso quedan como «no mide». Como C-303 va a elegir referencias por electorado a partir de esta tabla, hay que corregirla antes de usarla.

## 1. Comprobación de las preguntas

| Pregunta | Existe con ese número y fecha | Sentido | Cruce por recuerdo de voto | Fuente (consultada el 5-dic-2026) |
|---|---|---|---|---|
| 3506, B27 | Sí. ESGE 2024 (II) / Familia y género (ISSP), marzo-mayo 2025, N = 1.722. B27 se hace solo a quien responde 1 u 8 en B26 (submuestra de 1.601). | Cómo debería dividirse la baja entre madre y padre, en cinco grados de «todo la madre» a «todo el padre». | La pregunta de recuerdo de voto de 2023 (C55a, recodificada) figura en las marginales. Microdatos y cruce **[no verificado]**. | <https://www.cis.es/documents/d/guest/es3506mar-pdf> |
| 3427, P4_2 | Sí. Barómetro de noviembre de 2023, campo del 31-oct al 6-nov-2023, 4.090 entrevistas (ficha técnica). | Binaria: que la gestión de la sanidad vuelva al Gobierno central o siga en las comunidades. | **Sí, comprobado:** la tabla `cru3427votog2023.html` (cruces verticales por «Recuerdo de voto en las elecciones generales de 2023») incluye P4_2. | <https://www.cis.es/documents/20117/1558411/cues3427.pdf>, <https://www.cis.es/documents/20117/1558411/es3427mar.pdf>, <https://www.cis.es/documents/20117/1558411/FT3427.pdf>, <https://www.cis.es/documents/20117/1558411/cru3427votog2023.html> |
| 3532, P24 | Sí. Barómetro de vivienda 2026, avance, 22-30 jun 2026, 6.019 entrevistas. P24 es una batería «a favor o en contra» que incluye «Congelar los precios del alquiler durante dos años» y «Expropiar las viviendas vacías». | Apoyo a medidas sueltas. | La pregunta de recuerdo (C5aa) está en las marginales. No encontré ficha del estudio (las rutas `estudios/barometro-de-vivienda-2026` dan 404), así que microdatos y cruces siguen **[no verificado]**. | <https://www.cis.es/documents/d/guest/es3532mar_a-pdf> |
| 3582, P3, P5 y P6b | Sí. Barómetro de octubre de 2026, 1-6 oct 2026, 5.024 entrevistas. P5 incluye «Mayores recargos en el IBI a viviendas vacías y viviendas turísticas» y la prórroga automática de alquileres. | Ver hallazgo I-3: P5 pregunta por «las medidas aprobadas en los decretos». | **Sí, comprobado:** `3582-multi.xlsx` contiene «Recuerdo de voto en las elecciones generales de 2023» y el ítem del IBI. | <https://www.cis.es/estudios/barometro-de-octubre-2026>, <https://www.cis.es/documents/20117/14396821/es3582mar.pdf>, <https://www.cis.es/documents/20117/14396821/FT3582.pdf>, <https://www.cis.es/documents/20117/14396821/3582-multi_enlace.html> |

Los datos de identificación (número, fecha de campo, muestra) que da el informe coinciden en los cuatro estudios.

## 2. Condiciones de reutilización

- **Aviso legal** (<https://www.cis.es/es/aviso-legal>, consultado el 5-dic-2026): el resumen del informe es fiel. Reutilización comercial y no comercial, cesión gratuita y no exclusiva, Ley 37/2007 y RD 1495/2011; condiciones: no desnaturalizar, citar «Origen de los datos: Centro de Investigaciones Sociológicas», fecha de última actualización si consta, no sugerir que el CIS participa o patrocina, conservar metadatos. La exención sobre «tratamiento estadístico» e «interpretaciones» también está, citando el art. 7 del RD 1214/1997 (banco de datos). La prohibición de reproducir contenidos de la web sin citar origen o pedir autorización también está.
- **Licencia en metadatos:** comprobado `"license":"https://creativecommons.org/licenses/by/4.0/"` e `isAccessibleForFree: true` en las fichas de noviembre de 2023, noviembre de 2024 y octubre de 2026.
- Nada que corregir. La recomendación de aplicar el aviso legal, más exigente, es razonable.

## 3. Hallazgos

### Bloqueantes

**B-1. Las dos «mide» no cumplen el criterio del propio informe (§1.2: «opciones que corresponden a las del caso»).**
- *3427 P4_2 frente a CA-037/038.* La pregunta es binaria: centralizar o dejar como está. El caso tiene cuatro opciones, y tres de ellas (2, 3 y 4) son variantes de «que siga en las comunidades» con distintos mínimos comunes. P4_2 solo separa la opción 1 del resto. Eso es exactamente la definición de «mide en parte» del §1.2 («a favor o en contra de una sola de las opciones del caso»). Además, CA-038 no tiene la misma pregunta que CA-037 («¿Quién debería decidir cómo se organizan esos servicios?»), y el informe los trata como una sola decisión.
- *3506 B27 frente a CA-029/030.* B27 pregunta cómo debería repartirse la baja una pareja concreta, no cómo debería diseñarla la ley. Las opciones del caso distinguen diseños legales: más largo para la madre (1), permiso de la pareja que se reparte libremente (2), semanas propias más bolsa común (3) e iguales e intransferibles (4). Quien elige «mitad cada uno» en B27 puede estar en 2, 3 o 4; la opción 2 no tiene ningún correlato. Solo la opción 1 se aproxima a «la madre la mayor parte». Es «mide en parte», no «mide». Además va filtrada por B26.
- **Corrección pedida:** reclasificar ambas como «mide en parte» y rehacer §4.1 y §4.2 («ninguna decisión tiene una pregunta que la mida entera»).

**B-2. CA-011/012: «expropiar las viviendas vacías» no es una opción del caso.**
- Las cuatro opciones del caso son solo de impuestos (ninguno, bonificar, subir algo, recargo alto). La rejilla (`content/casos/rejilla-ola1.md`, D02-5) dice expresamente que se deja fuera expropiar u obligar a alquilar. La paráfrasis del informe («recargo, expropiar uso o nada») describe un caso que no existe.
- **Corrección pedida:** 3532 P24 (expropiar) pasa a «del mismo tema, no mide». Se mantiene 3582 P5 (recargo del IBI) como «mide en parte», con la nota de I-3.

**B-3. El criterio no se aplica igual a preguntas que miden una opción del caso, según hacia dónde se inclinan.**
- *CA-021/022 y 3562 P2 («prioridad nacional» en políticas sociales).* La opción 1 del caso es literalmente «Tener la nacionalidad española, por delante de quien no la tiene». La pregunta es «a favor o en contra de una sola de las opciones»: por el §1.2, «mide en parte». El informe la deja en «del mismo tema».
- *CA-049/050 y 3375 P8 (limitar algunos días la circulación).* La opción 2 del caso es «Solo los días de contaminación alta». El informe la descarta porque «restringe por días y no por zona», pero eso coincide con una opción del caso: «mide en parte».
- Con la tabla actual, las únicas preguntas con «mide en parte» son medidas de intervención en vivienda (congelar, expropiar, recargo), mientras que la que corresponde al polo opuesto en inmigración (y la intermedia en D09) se quedan fuera. No parece intencionado, pero el resultado es asimétrico y afecta a qué electorados tendrán referencia.
- *Revisar con el mismo rasero:* CA-008 y 3480 P3 («hay que bajar impuestos» frente a «gastar más aunque haya que pagar más»), que se corresponde con las opciones 1 y 4 del caso; y CA-001/002 y 3532 P24 «congelar dos años», que es una medida temporal y no la regla al renovar (si se mantiene como «mide en parte», que sea con el mismo argumento que se aplique a 3375).

### Importantes

**I-1. Paráfrasis de casos que no coinciden con el borrador.** Además de CA-011/012: «CA-047/048 (compras conjuntas de defensa)» cuando CA-047 pregunta a quién comprar (fábrica local u oferta de la Unión); «CA-045/046 (reglas fiscales y deuda común)» agrupa dos preguntas distintas (CA-045, peso de las reglas en el gasto; CA-046, cómo pagar una obra de varios países). Conviene clasificar por caso cuando los hermanos no comparten pregunta (CA-037/038, CA-045/046, CA-047/048) y leer siempre las opciones actuales.

**I-2. Tamaño de los electorados en 3506.** El recuerdo de voto de 3506 tiene una proporción grande de no respuesta y abstención, y B27 se hace a una submuestra de 1.601. Los electorados pequeños quedarán con pocas decenas de casos. El informe dice «sí (microdatos)» sin advertirlo; C-303 debe aplicar sus umbrales antes de usarlo.

**I-3. 3582 P5 evalúa decretos aprobados.** La pregunta es «¿Está Ud. a favor o en contra de las medidas aprobadas en los decretos?». Cruzada por recuerdo de voto, mezcla la opinión sobre la medida con el apoyo o rechazo al Gobierno que la aprobó. Hay que anotarlo en las filas de CA-001/002 y CA-011/012, y lo mismo vale para P3 (pregunta a raíz de un desahucio concreto mencionado en P1-P2).

### Menores

- **M-1.** P4_2 dice «en estos momentos» y «volviera»; el informe recoge «volviera», pero conviene anotar también el marco temporal.
- **M-2.** «Según prensa y búsqueda» (3307, enero de 2021) va sin URL. Si se mantiene, con fuente y fecha; si no, quitarlo.
- **M-3.** §1.2 afirma «El criterio es el mismo para todos los ejes». Tras corregir B-1 a B-3, se puede dejar, pero conviene añadir la regla de desempate (qué pasa cuando la pregunta coincide con una opción pero la formula de forma temporal, más estrecha o mezclada).
- **M-4.** El informe dice que no lo ha revisado nadie; actualizar con esta revisión.

## 4. Contenido apto para un repo público

- No hay porcentajes, nombres de partidos ni de líderes (búsqueda de siglas, apellidos y «%» sin resultados).
- No hay citas literales largas: las preguntas van parafraseadas; las citas son de pocas palabras («unas reglas fiscales comunes», «prioridad nacional»).
- «Prioridad nacional» es una expresión con carga política; aquí es la redacción del CIS entre comillas y en un documento interno de fuentes, así que es aceptable. No debe pasar a textos de la interfaz ni de método (D-022).
- Las rutas de descarga (MD3427.zip, PDF y XLSX) son públicas del CIS; no hay datos personales.

## 5. Lo que no comprobé

- Que los ficheros de microdatos (`MD*.zip`) contengan la variable de recuerdo de voto: **[no verificado]**.
- Que exista ficha, microdatos o cruce publicado para 3532: **[no verificado]** (sin ficha localizable).
- El resto de filas del inventario (3480, 3523, 3452, 3562, 3375, etc.) y la búsqueda de «nada encontrado»: no las rehíce en la fuente; las observaciones de B-3 se basan en la paráfrasis del informe frente a las opciones de los casos, **[no verificado]** en el CIS.
