# Preguntas del CIS que miden las decisiones del banco

- **Fecha:** 5 de diciembre de 2026.
- **Tarea:** C-303 parte 1 («Lo que creemos del otro»: qué preguntas del CIS sirven de referencia por electorado).
- **Encargo:** buscar, para cada decisión del banco (CA-001 a CA-060), preguntas de estudios del CIS de 2022 a 2026 que midan la misma decisión. Prioridad: D03, D05, D06, D08, D09 y D10; luego D01, D04 y D07; por último D02.
- **Autoría:** subagente investigador.
- **Verificación independiente (5-dic, `coord/revisiones/2026-12-05-cis-preguntas-revisor.md`): pide cambios, y sus correcciones mandan sobre las tablas de abajo.**
  - **Ninguna pregunta mide del todo una decisión del banco.** La P4_2 del 3427 es binaria y solo separa una opción de CA-037; la B27 del 3506 pregunta cómo se reparte la baja una pareja, no cómo la diseña la ley. Las dos pasan a «mide en parte».
  - **CA-011/012 no tiene opción de expropiar:** la pregunta del 3532 sobre expropiar viviendas vacías es solo «del mismo tema».
  - **El criterio se aplicó de forma asimétrica:** preguntas del 3562 (D04, prioridad en las listas) y del 3375 (D09, limitar días) coinciden con una opción de su caso igual que las de vivienda, y quedaron como «no mide». Con el mismo criterio para todas, son «mide en parte».
  - Las descripciones de CA-045/046 y CA-047/048 no coinciden con el borrador actual; la P5 del 3582 pregunta por medidas de unos decretos concretos, lo que mezcla la opinión con el apoyo al Gobierno; para el 3532 no hay ficha comprobada [no verificado].
  - Comprobados: números, fechas y muestras de 3506, 3427, 3532 y 3582; cruce por recuerdo de voto publicado en 3427 y 3582; aviso legal y CC BY 4.0 de las fichas.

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

### D03 · Servicios públicos y elección

| Caso | Estudio | Pregunta (paráfrasis) | Clase | Voto | URL |
|---|---|---|---|---|---|
| CA-013/014 (esperas y derivación a la privada) | Barómetros sanitarios 2022-2026 (3357 … 3574) | P3: si pudiera elegir, ¿acudiría a centro público o privado para distintos servicios? | Del mismo tema, no mide (preferencia de uso personal, no política de derivación) | [no verificado] | U3519 |
| CA-013/014 | 3487 (nov-2024) y 3579 (sep-2026), estado de bienestar | P8: ¿deberían las administraciones gastar más o menos en cada servicio? | Del mismo tema, no mide | sí (microdatos) | U3487, U3579 |
| CA-015/016 (concertada y elección de centro) | 3487 y 3579 | P17c: ¿preferiría que sus hijos estudiaran en un centro privado? (solo a quien tiene hijos estudiando) | Del mismo tema, no mide (preferencia personal, no financiación pública) | sí (microdatos) | U3487, U3579 |
| CA-017/018 (residencias públicas o concertadas) | — | — | Nada encontrado | — | — |

### D05 · Moral y costumbres

| Caso | Estudio | Pregunta (paráfrasis) | Clase | Voto | URL |
|---|---|---|---|---|---|
| CA-025/026 (final de vida) | — | En 2022-2026 no hay ninguna pregunta con «eutanasia», «muerte digna» ni «suicidio asistido» en las marginales revisadas. Según prensa y búsqueda, la última está en el barómetro de enero de 2021 (estudio 3307), fuera del periodo. | Nada encontrado (3307 **[no verificado]** en la fuente del CIS) | — | — |
| CA-027/028 (sexualidad y diversidad en el colegio) | 3568 (jun-2026), diversidad sexual; 3555 (mar-2026), sexualidad | Discriminación, derechos en riesgo, valoración del Orgullo; nada sobre el currículo escolar | Del mismo tema, no mide | sí (microdatos) | <https://www.cis.es/documents/d/guest/es3568mar-pdf> |
| CA-029/030 (reparto del permiso por nacimiento) | **3506** ESGE 2024 (II) / Familia y género (ISSP), campo mar-may 2025, N = 1.722 | **B27:** con condiciones de trabajo similares y derecho a la baja ambos, ¿cómo debería dividirse la baja entre madre y padre? (de «todo la madre» a «todo el padre»). Va después de B26 (¿debería haber baja remunerada?) y B26a (duración). | **Mide.** Matiz: la pregunta plantea una pareja de madre y padre; el caso habla de progenitores. | sí (microdatos) | U3506 |

### D06 · Seguridad y libertades

| Caso | Estudio | Pregunta (paráfrasis) | Clase | Voto | URL |
|---|---|---|---|---|---|
| CA-031/032 (disturbios y actuación policial) | 3480 (oct-2024), ideología y polarización | P6: el Estado debe garantizar seguridad y orden aunque limite derechos o libertades (grado de acuerdo) | Del mismo tema, no mide (actitud general, sin escena de protesta) | sí (microdatos) | U3480 |
| CA-031/032 | 3431 (dic-2023), barómetro | P8b: si el desacuerdo con una ley concreta justifica unas manifestaciones concretas | Del mismo tema, no mide (justificación de una protesta, no límites ni actuación policial) | sí (tabla «Cruces» **[no verificado]** para 3431) | barometro-de-diciembre-2023 |
| CA-033/034 (prisión permanente revisable) | — | — | Nada encontrado | — | — |
| CA-035/036 (desalojo de viviendas ocupadas) | 3582 (1-6 oct 2026), N = 5.024 | P3: en un caso de desahucio, ¿qué debe pesar más, la ley y los contratos o la protección de personas vulnerables? P5: a favor o en contra de prohibir desahucios de hogares vulnerables hasta 2030 | Del mismo tema, no mide (desahucio por impago o fin de contrato, no ocupación sin título) | sí (tabla XLSX) | barometro-de-octubre-2026 |

### D08 · Unión Europea

| Caso | Estudio | Pregunta (paráfrasis) | Clase | Voto | URL |
|---|---|---|---|---|---|
| CA-043/044 (normas del campo: UE o España) | 3445 (1-5 mar 2024), N = 3.931 | P8: ¿quién puede hacer más por los problemas del sector agrícola y ganadero, la UE, el Gobierno o las CC. AA.? | Del mismo tema, no mide (capacidad percibida, no dónde deben decidirse las normas) | sí (microdatos) | barometro-de-marzo-2024 |
| CA-045/046 (reglas fiscales y deuda común) | 3523 (25-30 jun 2025), N = 2.427; 3380 (1-10 oct 2022), N = 3.713 | P14 y P7, respectivamente: acuerdo con que la UE adopte «unas reglas fiscales comunes» para todos los miembros | Del mismo tema, no mide. Ambigua: va justo después de una pregunta sobre impuestos y no aclara si habla de impuestos o de déficit y deuda. No pregunta por deuda común. | sí (3523: documento «vp» **[no verificado]**; microdatos) | U3523; barometro-de-octubre-2022 |
| CA-045/046 | 3452 (abr-2024), UE | P6: a favor o en contra de la armonización de los impuestos (entre otras medidas) | Del mismo tema, no mide | sí (microdatos) | U3452 |
| CA-047/048 (compras conjuntas de defensa) | 3452 P6, 3523 P12, 3502 (28 feb-7 mar 2025, N = 4.018) P3-P4, 3564 (abr-2026) P13 | A favor o en contra de un ejército común europeo; si la UE debe aumentar su capacidad de defensa o gastar más en defensa | Del mismo tema, no mide (ejército común o gasto, no adquisición conjunta) | sí (microdatos) | U3452, U3523, barometro-de-marzo-2025, U3564 |

### D09 · Medio ambiente y energía

| Caso | Estudio | Pregunta (paráfrasis) | Clase | Voto | URL |
|---|---|---|---|---|---|
| CA-049/050 (zonas de bajas emisiones) | 3375 (1-10 sep 2022), N = 3.837 | P8: acuerdo con medidas contra el cambio climático, entre ellas limitar algunos días la circulación de coches no eléctricos en las ciudades | Del mismo tema, no mide. Es lo más próximo, pero restringe por días y no por zona y etiqueta. | sí (microdatos) | barometro-de-septiembre-2022 |
| CA-049/050 | 3546 (2-6 mar 2026), N = 4.016 | P4: acuerdo con que la Comisión permita vender coches de combustión después de 2035 | Del mismo tema, no mide | sí (tabla XLSX **[no verificado]**; microdatos) | barometro-de-marzo-2026 |
| CA-051/052 (dónde y a qué ritmo autorizar renovables) | — | Las renovables solo aparecen en listas de problemas o de avances tecnológicos | Nada encontrado | — | — |
| CA-053/054 (impuestos a vuelos nacionales) | 3391 ESGE 2023 / Medioambiente (ISSP), mar-may 2023 | Hasta qué punto pagaría muchos más impuestos para proteger el medio ambiente | Del mismo tema, no mide | sí (microdatos) | U3391 |
| Todos D09 | 3480 (oct-2024) | P6: prioridad del medio ambiente aunque cueste crecimiento y empleo | Del mismo tema, no mide | sí (microdatos) | U3480 |

### D10 · Instituciones y contrapoderes

| Caso | Estudio | Pregunta (paráfrasis) | Clase | Voto | URL |
|---|---|---|---|---|---|
| CA-055/056 (supervisión independiente de algoritmos públicos) | 3495 (feb-2025), inteligencia artificial | P17: acuerdo con que se regulen el entrenamiento y el uso de la IA y con normas éticas más estrictas; P6: preocupación por el uso de datos personales por instituciones públicas | Del mismo tema, no mide (regulación general, no un supervisor independiente de algoritmos públicos) | sí (microdatos) | U3495 |
| CA-057 (elección de los vocales jueces del órgano de gobierno de los jueces) | 3384 (nov-2022) P22; 3390 (ene-2023) P23, P26, P27; 3432 (dic-2023) P17 | A quién se atribuye el bloqueo de la renovación; si se conoce la reforma; si el Tribunal Constitucional puede impedir al Parlamento debatir leyes; importancia de un acuerdo entre los dos partidos mayoritarios para renovar el órgano | Del mismo tema, no mide (ninguna pregunta por el método de elección) | sí (microdatos) | barometro-de-noviembre-2022, barometro-de-enero-2023, U3432 |
| CA-058 (puertas giratorias) | — | — | Nada encontrado | — | — |
| CA-059/060 (quién elige a quien dirige la fiscalía) | — | 3497 (abr-2025) y 3570 (jun-2026), calidad de la democracia, P4: si la justicia trata igual a todos e imparcialidad en procesos con partidos | Nada encontrado que mida; P4 es del mismo tema | sí (microdatos) | U3570 |

### D01 · Estado y mercado

| Caso | Estudio | Pregunta (paráfrasis) | Clase | Voto | URL |
|---|---|---|---|---|---|
| CA-001/002 (renta al renovar: mercado o tope) | **3532** Barómetro de vivienda 2026 (22-30 jun 2026), N = 6.019, avance | P24: a favor o en contra de congelar los precios del alquiler durante dos años (entre otras medidas) | **Mide en parte** (una opción, la congelación; no la regla al renovar) | sí (microdatos **[no verificado]** que estén publicados para el avance) | U3532 |
| CA-001/002 | 3532 | P21: el Estado debe intervenir lo necesario para garantizar la vivienda o no interferir en la oferta y la demanda | Del mismo tema, no mide (general) | ídem | U3532 |
| CA-001/002 | 3582 (oct-2026) | P5: prórroga automática de contratos de alquiler; alquileres indefinidos | Del mismo tema, no mide (duración, no renta) | sí (tabla XLSX) | barometro-de-octubre-2026 |
| CA-003/004 (domingos de apertura) | — | Solo aparece en la pregunta de frecuencia de asistencia a oficios religiosos («domingos y festivos») | Nada encontrado | — | — |
| CA-005/006 (línea de tren pública o privada) | 3480 (oct-2024) | P3: el sector privado gestiona mejor que el público; el Gobierno debe intervenir en la economía | Del mismo tema, no mide | sí (microdatos) | U3480 |

### D04 · Inmigración

| Caso | Estudio | Pregunta (paráfrasis) | Clase | Voto | URL |
|---|---|---|---|---|---|
| CA-019/020 (regularización de quien trabaja sin permiso) | — | — | Nada encontrado | — | — |
| CA-021/022 (qué cuenta para ordenar listas de vivienda o ayudas) | 3562 (4-18 may 2026), N = 4.015 | P2: acuerdo con que las políticas sociales se inspiren en la «prioridad nacional» | Del mismo tema, no mide (criterio de nacionalidad; el caso enfrenta años de residencia y necesidad). Es lo más próximo. | sí (tabla XLSX **[no verificado]**; microdatos) | barometro-de-mayo-2026 |
| CA-023/024 (contratación en origen) | — | 3480 P8 (medidas más contundentes contra la entrada irregular) y 3577 (1-4 sep 2026) P2 (reforzar fronteras en Ceuta y Melilla) | Del mismo tema, no mide | sí (microdatos) | U3480; barometro-de-septiembre-2026 |

### D07 · Centralización y autonomías

| Caso | Estudio | Pregunta (paráfrasis) | Clase | Voto | URL |
|---|---|---|---|---|---|
| CA-037/038 (quién gestiona la sanidad pública) | **3427** Barómetro de noviembre de 2023 (31 oct-6 nov 2023), N = 4.090 | **P4_2:** la asistencia sanitaria la gestionan las CC. AA.; ¿preferiría que volviera al Gobierno central o que siguiera en las comunidades? | **Mide.** Matiz: el verbo «volviera» parte del estado actual. | **sí (tabla «Cruces» con «Recuerdo de voto 2023», comprobada)** | <https://www.cis.es/estudios/barometro-de-noviembre-2023>; cruces en <https://www.cis.es/documents/20117/1558411/cru3427_enlace.html> |
| CA-037/038 | 3347 (ene-2022) P9 y 3351 (feb-2022) P7 | Quién debería encargarse de la lucha contra la pandemia: Gobierno, CC. AA. o ambos | Del mismo tema, no mide (pandemia, no la gestión ordinaria) | sí (microdatos) | barometro-de-enero-2022, barometro-de-febrero-2022 |
| CA-039/040 (temario escolar común) | — | — | Nada encontrado | — | — |
| CA-041/042 (quién gestiona una ayuda social) | 3582 P6b (oct-2026); 3532 (jun-2026) | Qué administración debería tener más competencias en vivienda | Del mismo tema, no mide (vivienda, no ayuda social) | sí (tabla XLSX) | barometro-de-octubre-2026; U3532 |
| Todos D07 | 3480 P8-P9 (oct-2024); 3409 P13 (may-2023) | Preferencia de organización territorial (de Estado sin autonomías a más autonomía); acuerdo con que la transferencia de competencias ha ido demasiado lejos | Del mismo tema, no mide (general, no por competencia) | sí (microdatos) | U3480, U3409 |

### D02 · Impuestos y redistribución

| Caso | Estudio | Pregunta (paráfrasis) | Clase | Voto | URL |
|---|---|---|---|---|---|
| CA-007 (subida de renta en el impuesto) | — | No buscado a fondo (serie «Opinión pública y política fiscal», estudios 3374, 3418, 3469, 3518 y 3572, no leída) | Sin buscar | — | — |
| CA-008 (más ayudas: más impuestos o menos gasto) | 3480 (oct-2024) | P3: el Gobierno debería gastar más en prestaciones y servicios aunque haya que pagar más impuestos; hay que bajar impuestos | Del mismo tema, no mide (si gastar más, no cómo financiarlo) | sí (microdatos) | U3480 |
| CA-009/010 (sucesiones o herencias) | — | No aparece «sucesiones» ni impuesto sobre herencias en lo revisado (sin leer la serie fiscal) | Nada encontrado (búsqueda parcial) | — | — |
| CA-011/012 (pisos vacíos: recargo, expropiar uso o nada) | 3532 (jun-2026) | P24: a favor o en contra de expropiar las viviendas vacías | **Mide en parte** (una opción; expropiar la propiedad, no el uso) | sí (microdatos **[no verificado]**) | U3532 |
| CA-011/012 | 3582 (oct-2026) | P5: a favor o en contra de mayores recargos del IBI a viviendas vacías y turísticas | **Mide en parte** (una opción, mezclada con las viviendas turísticas) | sí (tabla XLSX) | barometro-de-octubre-2026 |

## 4. Resumen

### 4.1 Decisiones cubiertas por eje

Se cuentan las decisiones: cada pareja de hermanos es una sola.

| Eje | Decisiones | Mide | Mide en parte | Solo del mismo tema | Nada |
|---|---|---|---|---|---|
| D03 | 3 | 0 | 0 | 2 | 1 |
| D05 | 3 | **1** (CA-029/030, 3506 B27) | 0 | 1 | 1 |
| D06 | 3 | 0 | 0 | 2 | 1 |
| D08 | 3 | 0 | 0 | 3 | 0 |
| D09 | 3 | 0 | 0 | 2 | 1 |
| D10 | 4 | 0 | 0 | 2 | 2 |
| D01 | 3 | 0 | 1 (CA-001/002, 3532) | 1 | 1 |
| D04 | 3 | 0 | 0 | 2 | 1 |
| D07 | 3 | **1** (CA-037/038, 3427 P4_2) | 0 | 1 | 1 |
| D02 | 4 | 0 | 1 (CA-011/012, 3532 y 3582) | 1 | 1 (CA-007 sin buscar) |

### 4.2 Conclusión

- Solo dos decisiones de todo el banco tienen una pregunta del CIS de 2022-2026 que las mide de verdad:
  - el reparto del permiso por nacimiento (D05);
  - quién gestiona la sanidad (D07).
- Las dos permiten el cruce por recuerdo de voto. En 3427 está publicado y comprobado; en 3506, por microdatos.
- Otras dos decisiones tienen preguntas que miden una sola opción (alquiler y pisos vacíos). D03, D06, D08, D09 y D10 quedan sin ninguna pregunta que mida.

### 4.3 Lo que no se buscó o queda pendiente

- Unos 27 números de estudio entre 3340 y 3595 cuyos documentos no respondieron por ninguna ruta probada, y el barómetro de diciembre de 2024 (3489), cuyo PDF no se pudo extraer.
- Estudios anteriores a 2022, como el 3307 de enero de 2021 sobre eutanasia, que solo consta por prensa: **[no verificado]**.
- La serie «Opinión pública y política fiscal» (D02, CA-007 a CA-010), sin leer a fondo.
- Los cuestionarios completos. Solo se leyeron las marginales, y la búsqueda por palabras clave puede perder ítems partidos por la maquetación de las tablas.
- Los barómetros sanitarios, revisados solo por palabras clave.
- El contenido de los ficheros de microdatos y de los documentos «vp» de cada estudio, salvo 3427 (cruces HTML) y 3582 (XLSX).
- Los ítems de 3536 (diciembre de 2025, inmigración), leídos solo por palabras clave.
