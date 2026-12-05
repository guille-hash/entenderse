# Preguntas del CIS que miden las decisiones del banco

- **Fecha:** 5 de diciembre de 2026.
- **Tarea:** C-303 parte 1 («Lo que creemos del otro»: qué preguntas del CIS sirven de referencia por electorado).
- **Encargo:** buscar, para cada decisión del banco (CA-001 a CA-060), preguntas de estudios del CIS de 2022 a 2026 que midan la misma decisión. Prioridad: D03, D05, D06, D08, D09 y D10; luego D01, D04 y D07; por último D02.
- **Autoría:** subagente investigador.
- **Verificación independiente (5-dic, `coord/revisiones/2026-12-05-cis-preguntas-revisor.md`):** pidió cambios. Comprobó números, fechas y muestras de 3506, 3427, 3532 y 3582, el cruce por recuerdo de voto publicado en 3427 y 3582, el aviso legal y la licencia CC BY 4.0 de las fichas.
- **Reescritura con el criterio simétrico (5-dic, 14 h, Claude, C-303 parte 1b):** las tablas de abajo ya recogen todas sus correcciones.
  - **Ninguna pregunta mide del todo una decisión del banco** (B-1): la P4_2 del 3427 y la B27 del 3506 pasan a «mide en parte».
  - **CA-011/012 no tiene opción de expropiar** (B-2): la P24 del 3532 sobre expropiar pasa a «del mismo tema».
  - **El mismo rasero para todas** (B-3 y M-3): regla de desempate en §1.3, aplicada fila por fila. Pasan a «mide en parte» la P2 del 3562 (D04), la P8 del 3375 (D09) y la P3 del 3480 (D02, CA-008).
  - **Paráfrasis de los casos** leídas del borrador actual (I-1); se clasifica por caso cuando los hermanos no comparten pregunta (CA-037/038, CA-045/046 y CA-047/048).
  - **Avisos en sus filas:** submuestra y no respuesta del 3506 (I-2); el 3582 pregunta por decretos aprobados (I-3); «en estos momentos» de la P4_2 (M-1). Fuera la mención del 3307 sin fuente (M-2).
- **Segunda verificación (5-dic, `coord/revisiones/2026-12-05-cis-preguntas-revisor-2.md`):** pidió cambios, ya aplicados: los ítems de rebajas del 3582 P5 (polo −), los mismos avisos para el 3562 que para el 3582, CA-048 «mide en parte» por el ejército común, la deuda común del 3452 P8 como prioridad entre medidas, una sola lógica para las opciones que coinciden, el recuento con todas las parejas de la rejilla (30 decisiones) y la consecuencia para P-054 como decisión pendiente. Leyó en el CIS el enunciado de 3375 P8, 3480 P3 y 3562 P2, de los que dependen tres reclasificaciones; el resto de filas sigue con la paráfrasis del investigador.
- **Ampliación (5-dic, 15 h, Claude, C-303 parte 1c):** leídos los cinco estudios de la serie «Opinión pública y política fiscal» (3374, 3418, 3469, 3518 y 3572), el cuestionario del barómetro de diciembre de 2024 (3489) y los cuestionarios del 3523 y el 3380 (CA-045). La serie fiscal repite el mismo cuestionario los cinco años y no pregunta por herencias ni por ajustar los tramos a los precios. Cambios: la escala P9 de la serie entra como «mide en parte» para CA-008 (mismo rasero que el 3480 P3); CA-007 pasa de «sin buscar» a «mide en parte» con la misma P9 y el ítem «hay que bajar impuestos» del 3480 P3, con el mismo rasero que CA-008; CA-009/010 pasa de «nada» a «del mismo tema» por la pregunta general de que paguen más quienes más riqueza tienen (3380 P6 y 3523 P13); D07 suma la P5 del 3380 y la P15 del 3523 (los mismos impuestos en todas las comunidades), del mismo tema; y CA-045 deja de estar pendiente (§3, D08). El total pasa a 8 decisiones con «mide en parte», 19 solo «del mismo tema» y 3 sin nada. Las filas nuevas salen de los enunciados leídos en el CIS, no de paráfrasis de terceros. Verificación independiente (`coord/revisiones/2026-12-05-cis-fiscal-revisor.md`): pidió cambios (dos importantes: el rasero de CA-007 y el recuerdo de voto de 2019 del 3374 y el 3380; seis menores), todos atendidos.

## 1. Método y criterio

### 1.1 Cómo se buscó

1. **Inventario de estudios.**
   - Las fichas de los barómetros mensuales (`https://www.cis.es/estudios/barometro-de-<mes>-<año>`, de enero de 2022 a noviembre de 2026) llevan metadatos JSON-LD con el número de estudio y los enlaces a resultados, cuestionario, ficha técnica, microdatos y cruces.
   - Los monográficos de los números 3340 a 3595 se localizaron probando las rutas públicas de sus documentos de resultados (`https://www.cis.es/documents/d/guest/es<n>mar-pdf`, `...marpdf`, `...mar_a-pdf` y variantes). Así se encontraron 178 de 205 números no barométricos; unos 27 números no respondieron por ninguna ruta y quedan sin revisar.
2. **Lectura.**
   - Se descargaron las distribuciones marginales en PDF de 47 barómetros y de 178 estudios más, y se pasaron a texto con `pdftotext`.
   - En el texto se buscaron palabras clave de cada decisión (por ejemplo eutanasia, prisión permanente, okupa, regulariz-, concertad-, ejército, deuda común, bajas emisiones, renovables, vuelos, algoritm-, Poder Judicial o Fiscal General).
   - Además se leyeron los enunciados completos de los estudios con más probabilidades de servir: vivienda, estado de bienestar, ideología y polarización, identidades, Unión Europea, situación internacional, calidad de la democracia, inteligencia artificial, familia y género, diversidad sexual y barómetros sanitarios.
   - También se leyeron todas las preguntas de opinión («a favor», «de acuerdo», «debería»…) de los barómetros.
3. **Cruce por recuerdo de voto.**
   - Se comprobó la presencia de la pregunta de recuerdo de voto en cada estudio citado.
   - Se comprobó también si el CIS publica tablas cruzadas por esa variable.
   - Los porcentajes no se copian, por regla del encargo.

### 1.2 Cuándo una pregunta «mide» la decisión

Una pregunta mide la decisión si quien la responde toma, en lo esencial, la misma decisión que el caso: el mismo asunto, el mismo eje de elección y opciones que corresponden a las del caso. El criterio es el mismo para todos los ejes y para preguntas que se inclinen hacia cualquier lado.

| Etiqueta | Cuándo se usa |
|---|---|
| **Mide** | Cumple el criterio. |
| **Mide en parte** | Pregunta a favor o en contra de una sola de las opciones del caso, o la formula de manera más estrecha o mezclada con otra cosa. No sustituye a la decisión completa. Se señala aparte para que el equipo decida. |
| **Del mismo tema, no mide** | Trata el mismo asunto, pero pide otra decisión: una actitud general, una preferencia de uso personal, un diagnóstico, el conocimiento o la responsabilidad atribuida. |
| **Nada encontrado** | No apareció ninguna pregunta en el material revisado. |

### 1.3 Regla de desempate (añadida el 5-dic con la verificación)

Se aplica igual en todos los ejes y sea cual sea el polo de la opción que coincide.

- **Mide en parte** si la pregunta pide opinar sobre la misma medida o el mismo criterio que una opción del caso (o que dos opciones vecinas), aunque:
  - sea temporal (congelar dos años) o más estrecha (algunos días);
  - abarque más servicios del mismo tipo de política (todas las prestaciones sociales, todas las políticas sociales), siempre que nombre la medida o el criterio;
  - vaya mezclada con otra cosa (viviendas vacías y turísticas) o con unos decretos concretos;
  - sea binaria y solo separe una opción del resto.

  Cada una de esas limitaciones se anota en su fila. Cuando la pregunta va unida a una decisión de un Gobierno o a unos pactos de partidos concretos, o va filtrada, se anota igual en todas las filas, sea cual sea el signo.
- **Qué opciones coinciden (una sola lógica para todas las filas):** las que incluyen la medida o el criterio por el que se pregunta, en su forma literal o en una más intensa en la misma dirección. Por eso cada pregunta «corta» el caso en un punto: separa la a del resto (corte en el polo −), la a y la b de la c y la d (corte en el centro), la d del resto (corte en el polo +) o aísla una opción intermedia.
- **Del mismo tema, no mide** si la pregunta no nombra la medida o el criterio de ninguna opción: un dilema de valores general (seguridad o libertades, medio ambiente o empleo), una actitud general sobre el Estado o el mercado, el modelo territorial en su conjunto, una preferencia de uso personal, un diagnóstico, la capacidad percibida, el conocimiento, la responsabilidad atribuida, **una prioridad entre medidas** (elegir cuáles son las más importantes no es estar a favor o en contra: no elegir una no es rechazarla) o **otro instrumento**, es decir, otro mecanismo para el mismo fin (expropiar frente a gravar, prórroga del contrato frente a la renta, rebaja fiscal a propietarios frente a limitar la renta).
- **Hermanos:** si los dos casos de una pareja no tienen la misma pregunta, se clasifican por separado.

## 2. Condiciones de reutilización del CIS

Consultado el 5-dic-2026.

### 2.1 Aviso legal

Fuente: <https://www.cis.es/es/aviso-legal>.

- **Qué permite.** Unas condiciones generales permiten reutilizar los documentos con fines comerciales y no comerciales: copiar, difundir, modificar, adaptar, extraer, reordenar y combinar. Ceden de forma gratuita y no exclusiva los derechos de propiedad intelectual que haya. El marco es la Ley 37/2007 y el Real Decreto 1495/2011.
- **Qué piden.**
  - Citar la fuente. Forma sugerida: «Origen de los datos: Centro de Investigaciones Sociológicas».
  - Mencionar la fecha de la última actualización, si el documento la incluye.
  - No sugerir que el CIS participa, patrocina o apoya la reutilización.
  - No desnaturalizar la información.
  - Conservar los metadatos de fecha y de condiciones.
- **Responsabilidad.** El reutilizador responde frente a terceros. El CIS no responde del tratamiento estadístico ni de las interpretaciones de quien reutiliza.
- **Contenidos de la web.** Para el resto de la web, se prohíbe reproducirlos sin citar su origen o pedir autorización.

### 2.2 Licencia en los metadatos

- Las fichas de estudio declaran en su JSON-LD `"license":"https://creativecommons.org/licenses/by/4.0/"` e `"isAccessibleForFree":true`.
- Comprobado en la ficha de <https://www.cis.es/estudios/barometro-de-noviembre-2023> y en la de noviembre de 2024.
- El aviso legal no nombra esa licencia. Conviene citar las dos cosas y aplicar el aviso legal, que es más exigente: fuente, fecha y sin sugerir respaldo.

### 2.3 Microdatos

- Cada ficha enlaza un «Fichero datos» (`MD<n>.zip`).
- El de 3427 se descargó sin registro: `https://www.cis.es/documents/20117/1558411/MD3427.zip` respondió 200, `application/zip`.
- No se abrió el zip. Que la variable de recuerdo de voto esté dentro se deduce de que la pregunta figura en el cuestionario. **[no verificado]** dentro del fichero.

### 2.4 Cruces publicados por recuerdo de voto

- **Barómetros hasta 2024 aproximadamente.** Publican «Cruces» en HTML.
  - Ejemplo: <https://www.cis.es/documents/20117/1558411/cru3427_enlace.html>, con «Recuerdo de voto 2023» entre las variables políticas, en cruces verticales, horizontales y valores absolutos.
- **Barómetros de 2026.** Publican «Tabulaciones XLSX».
  - Ejemplo: `3582-multi.xlsx`, enlazado desde <https://www.cis.es/documents/20117/14396821/3582-multi_enlace.html>, cuyas cadenas incluyen «Recuerdo de voto en las elecciones generales de 2023».
- **Avances de resultados.** Algunos se acompañan de un documento «Tabulación por recuerdo de voto».
  - Ejemplo: <https://www.cis.es/documents/d/guest/es3528vp_a> (estudio 3528).
  - Con el mismo sufijo «vp» aparece `es3523vpMT_a` para el estudio 3523. **[no verificado]** su contenido.
- **Monográficos.** No se comprobó si tienen tablas cruzadas publicadas. Todos los citados abajo incluyen la pregunta de recuerdo de voto de 2023 en sus marginales, así que el cruce puede hacerse con los microdatos.

## 3. Resultados por eje

### 3.1 Notas para leer las tablas

- **Columna «Voto»:** si el estudio permite el cruce por recuerdo de voto.
  - «sí (tabla)»: hay cruce publicado y comprobado.
  - «sí (microdatos)»: la pregunta de recuerdo está en el estudio y los microdatos son descargables. Lo de dentro del fichero sigue **[no verificado]**.
- **Fechas de campo:** salen de la ficha técnica cuando se consultó. Si no, va el mes que figura en el documento de resultados.
- **Muestras:** son las realizadas.

### 3.2 URL de las fuentes

Todas consultadas el 5-dic-2026.

- **Barómetros:** la ficha `https://www.cis.es/estudios/barometro-de-<mes>-<año>`.
- **Monográficos:** el PDF de resultados.

| Clave | Estudio | URL |
|---|---|---|
| U3532 | 3532 | <https://www.cis.es/documents/d/guest/es3532mar_a-pdf> (avance de resultados) |
| U3506 | 3506 | <https://www.cis.es/documents/d/guest/es3506mar-pdf> |
| U3480 | 3480 | <https://www.cis.es/documents/d/guest/es3480mar-pdf> |
| U3409 | 3409 | <https://www.cis.es/documents/d/guest/es3409marpdf> |
| U3452 | 3452 | <https://www.cis.es/documents/d/guest/es3452mar-pdf> |
| U3523 | 3523 | <https://www.cis.es/documents/d/guest/es3523mar-pdf> |
| U3564 | 3564 | <https://www.cis.es/documents/d/guest/es3564mar-pdf> |
| U3487 | 3487 | <https://www.cis.es/documents/d/guest/es3487marpdf> |
| U3579 | 3579 | <https://www.cis.es/documents/d/guest/es3579mar-pdf> |
| U3495 | 3495 | <https://www.cis.es/documents/d/guest/es3495mar-pdf> |
| U3391 | 3391 | <https://www.cis.es/documents/d/guest/es3391mar-pdf> |
| U3432 | 3432 | <https://www.cis.es/documents/d/guest/es3432marpdf> |
| U3570 | 3570 | <https://www.cis.es/documents/d/guest/es3570mar-pdf> |
| U3519 | 3519 | <https://www.cis.es/documents/d/guest/es3519mar-pdf> |
| U3374 | 3374 (julio de 2022) | <https://www.cis.es/documents/d/guest/es3374marpdf> |
| U3418 | 3418 (julio de 2023) | <https://www.cis.es/documents/d/guest/es3418marpdf> |
| U3469 | 3469 (julio de 2024) | <https://www.cis.es/documents/d/guest/es3469mar-pdf> |
| U3518 | 3518 (julio de 2025) | <https://www.cis.es/documents/d/guest/es3518mar> |
| U3572 | 3572 (julio de 2026) | <https://www.cis.es/documents/d/guest/es3572mar-pdf> |
| C3523 | 3523, cuestionario | <https://www.cis.es/documents/d/guest/cues3523> |
| C3380 | 3380, cuestionario | <https://www.cis.es/documents/d/guest/cues3380pdf> |
| C3489 | 3489, cuestionario | <https://www.cis.es/documents/20117/13447156/cues3489.pdf> |

### D03 · Servicios públicos y elección

| Caso | Estudio | Pregunta (paráfrasis) | Clase | Voto | URL |
|---|---|---|---|---|---|
| CA-013/014 (esperas y derivación a la privada) | Barómetros sanitarios 2022-2026 (3357 … 3574) | P3: si pudiera elegir, ¿acudiría a centro público o privado para distintos servicios? | Del mismo tema, no mide (preferencia de uso personal, no política de derivación) | [no verificado] | U3519 |
| CA-013/014 | 3487 (nov-2024) y 3579 (sep-2026), estado de bienestar | P8: ¿deberían las administraciones gastar más o menos en cada servicio? | Del mismo tema, no mide | sí (microdatos) | U3487, U3579 |
| CA-015/016 (concertada y elección de centro) | 3487 y 3579 | P17c: ¿preferiría que sus hijos estudiaran en un centro privado? (solo a quien tiene hijos estudiando) | Del mismo tema, no mide (preferencia personal, no financiación pública) | sí (microdatos) | U3487, U3579 |
| CA-017/018 (residencias públicas o concertadas) | 3480 (oct-2024) | P3, ítem «el sector privado gestiona mejor que el público» | Del mismo tema, no mide (diagnóstico general; vale igual para CA-013/014 y CA-005/006) | sí (microdatos) | U3480 |

### D05 · Moral y costumbres

| Caso | Estudio | Pregunta (paráfrasis) | Clase | Voto | URL |
|---|---|---|---|---|---|
| CA-025/026 (final de vida) | — | En 2022-2026 no hay ninguna pregunta con «eutanasia», «muerte digna» ni «suicidio asistido» en las marginales revisadas. | Nada encontrado | — | — |
| CA-027/028 (educación afectivo-sexual en el colegio) | 3568 (jun-2026), diversidad sexual; 3555 (mar-2026), sexualidad | Discriminación, derechos en riesgo, valoración del Orgullo; nada sobre el currículo escolar | Del mismo tema, no mide | sí (microdatos) | <https://www.cis.es/documents/d/guest/es3568mar-pdf> |
| CA-029/030 (reparto del permiso por nacimiento) | **3506** ESGE 2024 (II) / Familia y género (ISSP), campo mar-may 2025, N = 1.722 | **B27:** con condiciones de trabajo similares y derecho a la baja ambos, ¿cómo debería dividirse la baja entre madre y padre? (de «todo la madre» a «todo el padre»). Va después de B26 (¿debería haber baja remunerada?) y B26a (duración). | **Mide en parte.** Pregunta cómo debería repartirse la baja una pareja, no cómo debería diseñarla la ley. «Mitad cada uno» puede ser la b, la c o la d; la b (permiso de la pareja que se reparte libremente) no tiene correlato; solo «la madre la mayor parte» se acerca a la a. Plantea una pareja de madre y padre. | sí (microdatos). **Aviso:** B27 va solo a una submuestra de 1.601 (filtro de B26) y el recuerdo de voto tiene mucha no respuesta y abstención; los electorados pequeños quedarán con pocas decenas de casos, así que hay que aplicar el umbral de `spec/metodo.md` §9 antes de usarla | U3506 |

### D06 · Seguridad y libertades

| Caso | Estudio | Pregunta (paráfrasis) | Clase | Voto | URL |
|---|---|---|---|---|---|
| CA-031/032 (disturbios y actuación policial) | 3480 (oct-2024), ideología y polarización | P6: el Estado debe garantizar seguridad y orden aunque limite derechos o libertades (grado de acuerdo) | Del mismo tema, no mide (actitud general, sin escena de protesta) | sí (microdatos) | U3480 |
| CA-031/032 | 3431 (dic-2023), barómetro | P8b: si el desacuerdo con una ley concreta justifica unas manifestaciones concretas | Del mismo tema, no mide (justificación de una protesta, no límites ni actuación policial) | sí (tabla «Cruces» **[no verificado]** para 3431) | barometro-de-diciembre-2023 |
| CA-033/034 (prisión permanente revisable) | — | — | Nada encontrado | — | — |
| CA-035/036 (desalojo de viviendas ocupadas) | 3582 (1-6 oct 2026), N = 5.024 | P3: en un caso de desahucio, ¿qué debe pesar más, la ley y los contratos o la protección de personas vulnerables? P5: a favor o en contra de prohibir desahucios de hogares vulnerables hasta 2030 | Del mismo tema, no mide (desahucio por impago o fin de contrato, no ocupación sin título). Además, P3 va a raíz de un desahucio concreto citado en P1-P2 y solo se hace a quien lo conoce (filtro P1 = 1, 2 o 3) y P5 pregunta por medidas de unos decretos aprobados. | sí (tabla XLSX) | barometro-de-octubre-2026 |

### D08 · Unión Europea

| Caso | Estudio | Pregunta (paráfrasis) | Clase | Voto | URL |
|---|---|---|---|---|---|
| CA-043/044 (normas del campo: UE o España) | 3445 (1-5 mar 2024), N = 3.931; 3452 (abr-2024) | 3445 P8: ¿quién puede hacer más por los problemas del sector agrícola y ganadero, la UE, el Gobierno o las CC. AA.? 3452 P9: un gobierno federal europeo o la última palabra para los Estados | Del mismo tema, no mide (capacidad percibida; P9 es el modelo de la Unión en su conjunto, no dónde se deciden las normas del campo) | sí (microdatos) | barometro-de-marzo-2024; U3452 |
| CA-045 (cuánto deberían pesar las reglas europeas en el gasto de España) | 3523 (25-30 jun 2025), N = 2.427; 3380 (1-10 oct 2022), N = 3.713 | P14 y P7, respectivamente: acuerdo con que la UE adopte «unas reglas fiscales comunes» para todos los miembros | Del mismo tema, no mide: pregunta si adoptar reglas comunes, no cuánto deben pesar en el gasto. Los cuestionarios (C3523 y C3380, leídos el 5-dic) no definen «reglas fiscales» ni llevan instrucción al entrevistador; en los dos estudios la pregunta va justo después de otras sobre impuestos (en el 3380, P5, los mismos impuestos en todas las comunidades, y P6, que paguen más quienes más riqueza tienen; en el 3523 va entre la P13, sobre la riqueza, y la P15, sobre los mismos impuestos en todas las comunidades), así que la lectura más natural es la armonización de impuestos, no los límites de déficit y deuda. Con cualquiera de las dos lecturas no pide cuánto deben pesar en el gasto: se queda en «del mismo tema». Cómo la entendieron quienes respondieron sigue **[no verificado]**. | sí (3523: documento «vp» **[no verificado]**; microdatos; aviso: el 3380 pregunta el recuerdo de voto de noviembre de 2019, no de 2023) | U3523, C3523; barometro-de-octubre-2022, C3380 |
| CA-045 y CA-046 | 3452 (abr-2024), UE | P6: a favor o en contra de la armonización de los impuestos (entre otras medidas). P8: qué medidas deberían ser prioritarias para la Unión, entre ellas «compartir la deuda pública» y armonizar los impuestos | Del mismo tema, no mide. P6 es otro instrumento (ni el peso de las reglas en el gasto ni la deuda común). P8 nombra la deuda común de CA-046, pero es una prioridad entre medidas, no un a favor o en contra (§1.3). | sí (microdatos) | U3452 |
| CA-047 (a quién compra Defensa: fábrica de aquí u oferta de la Unión) | 3452 P6, 3523 P12, 3502 (28 feb-7 mar 2025, N = 4.018) P3-P4, 3564 (abr-2026) P13 | A favor o en contra de un ejército común europeo; si la UE debe aumentar su capacidad de defensa o gastar más en defensa | Del mismo tema, no mide: ninguna pregunta trata a quién se compra | sí (microdatos) | U3452, U3523, barometro-de-marzo-2025, U3564 |
| CA-048 (comprar por su cuenta o con otros países de la Unión) | 3452 P6, 3523 P12 | A favor o en contra de un ejército común europeo | **Mide en parte** (§1.3): el criterio de la d («dentro de una defensa común europea») frente a la c, que deja a cada país decidir si envía tropas, y a la a y la b. Corte en el polo +. Limitaciones: un ejército común abarca más que comprar dentro de una defensa común, y no distingue entre la a, la b y la c. El gasto en defensa (3502, 3564) es del mismo tema. | sí (microdatos) | U3452, U3523 |

### D09 · Medio ambiente y energía

| Caso | Estudio | Pregunta (paráfrasis) | Clase | Voto | URL |
|---|---|---|---|---|---|
| CA-049/050 (zonas de bajas emisiones) | 3375 (1-10 sep 2022), N = 3.837 | P8: acuerdo con medidas contra el cambio climático, entre ellas limitar algunos días la circulación de coches no eléctricos en las ciudades (enunciado comprobado en la segunda verificación) | **Mide en parte** (§1.3): limitar la circulación algunos días es la b de los dos casos, y la c y la d lo incluyen en forma más intensa (zona permanente); solo la a no limita. Corte en el polo − (separa la a). Limitaciones: es una medida contra el cambio climático, no por episodios de contaminación; afecta a los coches no eléctricos, no solo a los antiguos, y va en una batería de medidas. | sí (microdatos) | barometro-de-septiembre-2022 |
| CA-049/050 | 3546 (2-6 mar 2026), N = 4.016 | P4: acuerdo con que la Comisión permita vender coches de combustión después de 2035 | Del mismo tema, no mide | sí (tabla XLSX **[no verificado]**; microdatos) | barometro-de-marzo-2026 |
| CA-051/052 (dónde y a qué ritmo autorizar renovables) | — | Las renovables solo aparecen en listas de problemas o de avances tecnológicos | Nada encontrado | — | — |
| CA-053/054 (impuestos a vuelos nacionales) | 3391 ESGE 2023 / Medioambiente (ISSP), mar-may 2023 | Hasta qué punto pagaría muchos más impuestos para proteger el medio ambiente | Del mismo tema, no mide | sí (microdatos) | U3391 |
| Todos D09 (también CA-051/052) | 3480 (oct-2024) | P6: prioridad del medio ambiente aunque cueste crecimiento y empleo | Del mismo tema, no mide | sí (microdatos) | U3480 |

### D10 · Instituciones y contrapoderes

| Caso | Estudio | Pregunta (paráfrasis) | Clase | Voto | URL |
|---|---|---|---|---|---|
| CA-055/056 (supervisión independiente de algoritmos públicos) | 3495 (feb-2025), inteligencia artificial | P17: acuerdo con que se regulen el entrenamiento y el uso de la IA y con normas éticas más estrictas; P6: preocupación por el uso de datos personales por instituciones públicas | Del mismo tema, no mide (regulación general, no un supervisor independiente de algoritmos públicos) | sí (microdatos) | U3495 |
| CA-057/058 (CA-057: elección de los vocales jueces del órgano de gobierno de los jueces) | 3384 (nov-2022) P22; 3390 (ene-2023) P23, P26, P27; 3432 (dic-2023) P17 | A quién se atribuye el bloqueo de la renovación; si se conoce la reforma; si el Tribunal Constitucional puede impedir al Parlamento debatir leyes; importancia de un acuerdo entre los dos partidos mayoritarios para renovar el órgano | Del mismo tema, no mide (ninguna pregunta por el método de elección) | sí (microdatos) | barometro-de-noviembre-2022, barometro-de-enero-2023, U3432 |
| CA-058 (puertas giratorias, hermano de CA-057) | — | — | Nada encontrado para este caso; la pareja cuenta como «del mismo tema» por CA-057 | — | — |
| CA-059/060 (quién elige a quien dirige la fiscalía) | — | 3497 (abr-2025) y 3570 (jun-2026), calidad de la democracia, P4: si la justicia trata igual a todos e imparcialidad en procesos con partidos | Del mismo tema, no mide (P4) | sí (microdatos) | U3570 |

### D01 · Estado y mercado

| Caso | Estudio | Pregunta (paráfrasis) | Clase | Voto | URL |
|---|---|---|---|---|---|
| CA-001/002 (renta al renovar: mercado o tope) | **3532** Barómetro de vivienda 2026 (22-30 jun 2026), N = 6.019, avance | P24: a favor o en contra de congelar los precios del alquiler durante dos años (entre otras medidas) | **Mide en parte** (§1.3): un límite legal a la renta está en la c y, más intenso, en la d. Corte en el centro (la a y la b frente a la c y la d). Limitaciones: temporal (dos años) y sin distinguir entre la c y la d; no pregunta por la regla al renovar. | sí (microdatos **[no verificado]** que estén publicados para el avance) | U3532 |
| CA-001/002 | 3532 | P21: el Estado debe intervenir lo necesario para garantizar la vivienda o no interferir en la oferta y la demanda | Del mismo tema, no mide (general) | ídem | U3532 |
| CA-001/002 | 3582 (oct-2026) | P5: prórroga automática de contratos de alquiler; alquileres indefinidos | Del mismo tema, no mide (otro instrumento: duración, no renta). Si los decretos mantienen la renta durante la prórroga, quien conozca la medida puede leerla como un límite a la subida al renovar **[no verificado]**: no se leyeron los decretos. Además pregunta por medidas de unos decretos aprobados. | sí (tabla XLSX) | barometro-de-octubre-2026 |
| CA-001/002 | 3582 (oct-2026) | P5: rebajas de impuestos a los inquilinos (la rebaja a propietarios que bajen o congelen el alquiler, de la misma batería, es otro instrumento para este caso: no fija la renta por ley ni es una ayuda a quien no llega; va en CA-011/012) | **Mide en parte** (§1.3), con el mismo rasero que la P2 del 3562 y la P3 del 3480: una ayuda pública a quien alquila, sin limitar la renta, es la b. Aísla la b. Limitaciones: es una rebaja fiscal para todos los inquilinos, no una ayuda a quien no llega; es una medida de unos decretos aprobados, así que, cruzada por recuerdo de voto, mezcla la opinión sobre la medida con el apoyo o el rechazo a quienes la impulsaron. | sí (tabla XLSX) | barometro-de-octubre-2026 |
| CA-003/004 (domingos de apertura) | — | Solo aparece en la pregunta de frecuencia de asistencia a oficios religiosos («domingos y festivos») | Nada encontrado | — | — |
| CA-005/006 (línea de tren pública o privada) | 3480 (oct-2024) | P3: el sector privado gestiona mejor que el público; el Gobierno debe intervenir en la economía | Del mismo tema, no mide | sí (microdatos) | U3480 |

### D04 · Inmigración

| Caso | Estudio | Pregunta (paráfrasis) | Clase | Voto | URL |
|---|---|---|---|---|---|
| CA-019/020 (regularización de quien trabaja sin permiso) | 3480 (oct-2024) | P8: medidas más contundentes contra la entrada irregular | Del mismo tema, no mide (entrada, no la situación de quien ya trabaja aquí) | sí (microdatos) | U3480 |
| CA-021/022 (qué cuenta para ordenar la lista de vivienda pública) | 3562 (4-18 may 2026), N = 4.015 | P2: grado de acuerdo con que las políticas sociales se inspiren en la «prioridad nacional». P1 la presenta como contenido de unos pactos de gobierno autonómicos de dos partidos que el enunciado nombra, y la define como que los españoles «de origen» estén en primer lugar en ayudas y servicios. P2 solo se hace a quien ha oído hablar de los pactos (filtro P1 = 1). | **Mide en parte** (§1.3): el criterio de nacionalidad es la a de los dos casos («tener la nacionalidad española, por delante de quien no la tiene»). Corte en el polo − (separa la a). Limitaciones: abarca todas las políticas sociales, no solo la lista de vivienda; «de origen» es más estrecho que la nacionalidad, que incluye a quien la adquirió; no distingue entre la b, la c y la d; cruzada por recuerdo de voto, mezcla la opinión sobre la medida con el apoyo o el rechazo a quienes la impulsaron (los mismos avisos que el 3582), y el filtro reduce la base por electorado, así que hay que aplicar el umbral de `spec/metodo.md` §9 como en el 3506. La expresión es del CIS y no pasa a textos de la interfaz ni de método (D-022). | sí (tabla XLSX **[no verificado]**; microdatos) | barometro-de-mayo-2026 |
| CA-023/024 (contratación en origen) | — | 3480 P8 (medidas más contundentes contra la entrada irregular) y 3577 (1-4 sep 2026) P2 (reforzar fronteras en Ceuta y Melilla) | Del mismo tema, no mide | sí (microdatos) | U3480; barometro-de-septiembre-2026 |

### D07 · Centralización y autonomías

| Caso | Estudio | Pregunta (paráfrasis) | Clase | Voto | URL |
|---|---|---|---|---|---|
| CA-037/038 (quién gestiona la sanidad pública) | **3427** Barómetro de noviembre de 2023 (31 oct-6 nov 2023), N = 4.090 | **P4_2:** la asistencia sanitaria la gestionan las CC. AA.; ¿preferiría que volviera al Gobierno central o que siguiera en las comunidades? | **Mide en parte**, en los dos casos (corte en el polo −): es binaria y solo separa la a («que el Estado vuelva a gestionar la sanidad») de la b, la c y la d, que mantienen la gestión en la comunidad con distintos mínimos comunes. CA-038 pregunta quién decide cómo se organizan los servicios, no quién los gestiona, con las mismas opciones. Matiz: «en estos momentos» y «volviera» parten del estado actual. | **sí (tabla «Cruces» con «Recuerdo de voto 2023», comprobada)** | <https://www.cis.es/estudios/barometro-de-noviembre-2023>; cruces en <https://www.cis.es/documents/20117/1558411/cru3427_enlace.html> |
| CA-037/038 | 3347 (ene-2022) P9 y 3351 (feb-2022) P7 | Quién debería encargarse de la lucha contra la pandemia: Gobierno, CC. AA. o ambos | Del mismo tema, no mide (pandemia, no la gestión ordinaria) | sí (microdatos) | barometro-de-enero-2022, barometro-de-febrero-2022 |
| CA-039/040 (temario escolar común) | — | — | Nada encontrado para este caso; la fila «Todos D07» lo deja en «del mismo tema» | — | — |
| CA-041/042 (quién gestiona una ayuda social) | 3582 P6b (oct-2026); 3532 (jun-2026) | Qué administración debería tener más competencias en vivienda | Del mismo tema, no mide (vivienda, no ayuda social) | sí (tabla XLSX) | barometro-de-octubre-2026; U3532 |
| Todos D07 | 3380 P5 (oct-2022, barómetro) y 3523 P15 (jun-2025), enunciados leídos en C3380 y C3523 | Acuerdo con que los impuestos sean los mismos en todo el territorio, sea cual sea la comunidad de residencia | Del mismo tema, no mide: trata de impuestos, no de ninguna de las tres competencias del banco (sanidad, temario y ayuda social) | sí (microdatos; aviso: el 3380 pregunta el recuerdo de voto de noviembre de 2019) | barometro-de-octubre-2022, C3380; U3523, C3523 |
| Todos D07 | 3480 P8-P9 (oct-2024); 3409 P13 (may-2023) | Preferencia de organización territorial (de Estado sin autonomías a más autonomía); acuerdo con que la transferencia de competencias ha ido demasiado lejos | Del mismo tema, no mide (general, no por competencia) | sí (microdatos) | U3480, U3409 |

### D02 · Impuestos y redistribución

| Caso | Estudio | Pregunta (paráfrasis) | Clase | Voto | URL |
|---|---|---|---|---|---|
| CA-007 (subida de renta en el impuesto; hermano de CA-008) | Serie «Opinión pública y política fiscal»: 3374 (jul-2022), N = 2.543; 3418 (jul-2023), N = 3.011; 3469 (jul-2024), N = 4.005; 3518 (jul-2025), N = 4.002; 3572 (jul-2026), N = 6.000 | P9 (escala de 0 a 10 entre «mejorar los servicios públicos y prestaciones sociales aunque haya que pagar más impuestos» y «pagar menos impuestos aunque haya que reducir los servicios públicos y prestaciones sociales»), P12 (si se paga mucho, regular o poco), P14 (impuestos directos o indirectos) y P15 (si se cobran con justicia). Ninguna pregunta por ajustar los tramos a los precios. También el 3480 P3 (oct-2024), ítem «hay que bajar impuestos» | **Mide en parte** (§1.3), con el mismo rasero que CA-008: el `porQueMide` del caso enfrenta pagar menos impuestos con mantener la recaudación que paga servicios y ayudas, y P9 nombra ese mismo criterio. El extremo 10 de P9 y el ítem del 3480 corresponden a la a («bajar el impuesto», con menos dinero para los servicios); el extremo 0, a la d (dedicar lo recaudado a servicios y ayudas). El ítem del 3480 corta en el polo −; el corte de la escala se fija antes de ver cifras. Limitaciones: no nombra los tramos ni la subida de precios, y la b y la c no tienen correlato. P12 y P15 son diagnósticos y P14 es otro instrumento: del mismo tema | sí (microdatos; aviso: el 3374 y el 3380 preguntan el recuerdo de voto de noviembre de 2019, no de 2023; solo el 3418, el 3469, el 3518 y el 3572 se comparan por electorado de 2023) | U3374, U3418, U3469, U3518, U3572; U3480 |
| CA-008 | Misma serie, P9 (en los cinco estudios) | La misma escala de 0 a 10 | **Mide en parte** (§1.3), con el mismo rasero que el 3480 P3: nombra mejorar las prestaciones aunque haya que pagar más impuestos. El extremo 0 corresponde a la c y la d y el 10 a la a. Al ser una escala, el punto de corte hay que fijarlo antes de ver las cifras (`spec/metodo.md` §9) y decide de qué lado corta. Mismas limitaciones que el 3480: abarca todos los servicios y prestaciones, no separa la c de la d y la b no tiene correlato. A favor: se repite igual cinco años con muestras grandes. La P8 de la serie (si se dedican demasiados recursos, los necesarios o muy pocos a cada servicio, entre ellos la ayuda a personas dependientes) es del mismo tema: un diagnóstico del gasto que no nombra cómo pagarlo | sí (microdatos; aviso: el 3374 y el 3380 preguntan el recuerdo de voto de noviembre de 2019, no de 2023; solo el 3418, el 3469, el 3518 y el 3572 se comparan por electorado de 2023) | U3374, U3418, U3469, U3518, U3572 |
| CA-008 (cómo pagar más ayuda a quien cuida de un familiar con discapacidad) | 3480 (oct-2024) | P3, dos ítems de acuerdo por separado (enunciados comprobados en la segunda verificación): «el Gobierno debería gastar más en prestaciones y servicios aunque haya que pagar más impuestos» y «hay que bajar impuestos» | **Mide en parte** (§1.3), con el mismo rasero que la P2 del 3562. El primer ítem corresponde a la c y la d (corte en el centro); el segundo, a la a (corte en el polo −). Son dos ítems: por `spec/metodo.md` §9 habrá que elegir uno, y esa elección decide de qué lado corta. Limitaciones: abarca todas las prestaciones y servicios, no una ayuda concreta; no separa la c de la d (quién paga la subida) y la b (ampliar recortando otros gastos) no tiene correlato. | sí (microdatos) | U3480 |
| CA-009/010 (sucesiones o herencias, una pareja) | 3380 P6 (oct-2022, barómetro) y 3523 P13 (jun-2025); enunciados leídos en C3380 y C3523 | Acuerdo con el criterio de que paguen más impuestos quienes más riqueza tienen. No aparece «sucesiones» ni impuesto sobre herencias en lo revisado, tampoco en la serie fiscal | Del mismo tema, no mide: un criterio general de progresividad que no nombra las herencias. La cláusula de §1.3 sobre un alcance mayor no se aplica porque exige que la pregunta nombre la medida o el criterio de una opción, y aquí la medida es gravar la herencia, que no aparece; «más riqueza» no dice si se grava al heredar ni cuánto. Es una actitud general. La P31 de la serie fiscal (si la posición económica depende del esfuerzo o del origen familiar y la suerte) toca el argumento de CA-010, pero es un diagnóstico y no trata de impuestos: no cuenta | sí (microdatos; aviso: el 3380 pregunta el recuerdo de voto de noviembre de 2019) | barometro-de-octubre-2022, C3380; U3523, C3523 |
| CA-011/012 (pisos vacíos: ningún impuesto especial, rebaja a quien alquila, subir algo o recargo alto) | 3532 (jun-2026) | P24: a favor o en contra de expropiar las viviendas vacías | Del mismo tema, no mide: otro instrumento. Las cuatro opciones del caso son de impuestos y la rejilla (D02-5) deja fuera expropiar u obligar a alquilar. | sí (microdatos **[no verificado]**) | U3532 |
| CA-011/012 | 3582 (oct-2026) | P5: a favor o en contra de mayores recargos del IBI a viviendas vacías y turísticas | **Mide en parte** (§1.3): el recargo está en la c y, más alto, en la d. Corte en el centro. Limitaciones: va mezclado con las viviendas turísticas y es una medida de unos decretos aprobados, así que, cruzada por recuerdo de voto, mezcla la opinión sobre la medida con el apoyo o el rechazo a quienes la impulsaron. | sí (tabla XLSX) | barometro-de-octubre-2026 |
| CA-011/012 | 3582 (oct-2026) | P5: rebajas de impuestos a propietarios que bajen o congelen el alquiler | **Mide en parte** (§1.3): es la b («bajar impuestos a quien lo alquile o lo reforme»), más estrecha (solo a quien baja o congela la renta). Aísla la b. Mismas limitaciones de decretos que el ítem anterior. | sí (tabla XLSX) | barometro-de-octubre-2026 |

## 4. Resumen

### 4.1 Decisiones cubiertas por eje

Se cuentan las decisiones: cada pareja de hermanos de la rejilla es una sola (CA-007/008, CA-009/010, CA-045/046, CA-047/048 y CA-057/058 también), aunque se clasifiquen por separado. Cada decisión cuenta en su mejor clase, y las filas «Todos» y las que valen para varios casos cuentan en cada uno.

| Eje | Decisiones | Mide | Mide en parte | Solo del mismo tema | Nada |
|---|---|---|---|---|---|
| D03 | 3 | 0 | 0 | 3 | 0 |
| D05 | 3 | 0 | 1 (CA-029/030, 3506 B27) | 1 | 1 |
| D06 | 3 | 0 | 0 | 2 | 1 |
| D08 | 3 | 0 | 1 (CA-047/048, 3452 P6 y 3523 P12, por CA-048) | 2 | 0 |
| D09 | 3 | 0 | 1 (CA-049/050, 3375 P8) | 2 | 0 |
| D10 | 3 | 0 | 0 | 3 | 0 |
| D01 | 3 | 0 | 1 (CA-001/002, 3532 P24 y 3582 P5) | 1 | 1 |
| D04 | 3 | 0 | 1 (CA-021/022, 3562 P2) | 2 | 0 |
| D07 | 3 | 0 | 1 (CA-037/038, 3427 P4_2) | 2 | 0 |
| D02 | 3 | 0 | 2 (CA-007/008, 3480 P3 y P9 de la serie fiscal; CA-011/012, 3582 P5) | 1 | 0 |
| **Total** | **30** | **0** | **8** | **19** | **3** |

**Ojo, casos sueltos:** la clase de una pareja no es la de cada caso. CA-047 es solo «del mismo tema» (cuenta por CA-048) y CA-058 no tiene nada (cuenta por CA-057). C-303 tiene que mirar la fila de cada caso.

### 4.2 Conclusión

- **Ninguna decisión del banco tiene una pregunta del CIS de 2022-2026 que la mida entera.**
- **Ocho decisiones tienen al menos una pregunta que mide en parte,** en siete ejes: D01, D02 (dos), D04, D05, D07, D08 y D09. Ninguna distingue las cuatro opciones de su caso.
- **Dónde corta cada pregunta** (lógica única de §1.3; valores de −2 a +2, sin 0). El corte dice dónde separa la pregunta las opciones, no hacia qué lado se inclina quien está de acuerdo: en el 3375, por ejemplo, quien está de acuerdo está en la b, la c o la d.
  - en el polo −, separando la a del resto: CA-021/022, CA-037/038, CA-049/050, CA-029/030 (aproximado), CA-008 y CA-007 (los dos con el ítem «hay que bajar impuestos» del 3480);
  - en el centro, la a y la b frente a la c y la d: CA-001/002 (congelar), CA-011/012 (recargo) y CA-008 (ítem «gastar más aunque haya que pagar más impuestos»);
  - aislando la b (−1): CA-001/002 (rebaja a inquilinos) y CA-011/012 (rebaja a propietarios que bajen o congelen el alquiler);
  - en el polo +, separando la d del resto: CA-048 (ejército común);
  - sin corte fijado: la escala P9 de la serie fiscal para CA-007 y CA-008, con la a en un extremo y la d (CA-007) o la c y la d (CA-008) en el otro; el corte se fija antes de ver cifras y decide el lado.

  Hay seis cortes en el polo − y uno en el polo +, más la escala P9, cuyo lado depende del corte que se fije. El reparto no lo decide el criterio, sino lo que el CIS preguntó; por eso los temas del ejercicio no pueden elegirse solo por la pregunta disponible sin mirar este equilibrio (`spec/metodo.md` §9).
- **Avisos que pesan en el cruce por voto:** las preguntas del 3582 (decretos aprobados) y del 3562 (pactos de dos partidos) mezclan la opinión sobre la medida con la postura ante quienes la impulsaron; las del 3506 y el 3562 van filtradas y dejan bases pequeñas.
- **Cruce por recuerdo de voto:** publicado y comprobado en 3427 y 3582; por microdatos, sin abrir, en 3506, 3480, 3375, 3452, 3523, 3380 y la serie fiscal (3374, 3418, 3469, 3518 y 3572; el 3374 y el 3380 preguntan el recuerdo de 2019, no de 2023); en tabla XLSX sin comprobar en 3562; sin ficha localizada para 3532 **[no verificado]**.
- **Lo que no resuelve este informe (P-054, puerta 3):** hoy `spec/metodo.md` §9.1 y el contrato (`mide`: `decision` o `mismo-tema`) solo admiten preguntas que midan la decisión, así que ninguna de estas ocho entraría en el ejercicio. Una salida sería que «Lo que creemos del otro» preguntara qué cree la persona que responde cada electorado a la pregunta concreta del estudio, enlazada al caso, y no qué elige en el caso entero. Eso exige cambiar §9.1 y el contrato, y lo decide Guille. D03, D06 y D10 se quedarían sin ninguna.

### 4.3 Lo que no se buscó o queda pendiente

- Unos 27 números de estudio entre 3340 y 3595 cuyos documentos no respondieron por ninguna ruta probada. La ruta `es<n>mar` (sin sufijo), que no estaba entre las probadas, respondió el 5-dic para el 3518: conviene repetir con ella la búsqueda de los que faltan. El barómetro de diciembre de 2024 (3489) ya está leído en su cuestionario: trata de la DANA y el clima y no mide ninguna decisión.
- Estudios anteriores a 2022.
- Las demás baterías citadas, ítem por ítem, buscando opciones de los dos polos (la segunda verificación encontró así los ítems de rebajas del 3582).
- Los decretos de vivienda que evalúa el 3582 P5.
- Los cuestionarios completos. Solo se leyeron las marginales, y la búsqueda por palabras clave puede perder ítems partidos por la maquetación de las tablas.
- Los barómetros sanitarios, revisados solo por palabras clave.
- El contenido de los ficheros de microdatos y de los documentos «vp» de cada estudio, salvo 3427 (cruces HTML) y 3582 (XLSX).
- Los ítems de 3536 (diciembre de 2025, inmigración), leídos solo por palabras clave.
