# Prompts fase 2

Veintisiete prompts para construir Criterio a partir del paquete de datos del manual. Regla común: los que analizan datos escriben y ejecutan código, y los que producen contenido pasan por el otro modelo como auditor, igual que en el manual. Copia desde ▶ INICIO hasta ■ FIN.

| Prompt | Para qué | Fase | Quién lo ejecuta |
| --- | --- | --- | --- |
| F1 | Validar las dimensiones | 1 · Mapa | Claude con código; audita el otro modelo |
| F2 | Posicionar candidaturas y buscar puentes | 1 · Mapa | Claude con código |
| F3 | Redactar el banco de preguntas | 2 · Banco | Modelo A |
| F4 | Auditoría adversarial del banco | 2 · Banco | Modelo B |
| F5 | Módulo de contexto personal | 2 · Banco | Modelo A; revisa el B |
| F6 | Codificador de texto libre | 3 · Prototipo | Prompt de sistema en producción |
| F7 | Motor de puntuación | 3 · Prototipo | Claude Code |
| F8 | Redactor del informe | 3 · Prototipo | Prompt de sistema en producción |
| F9 | Pruebas de neutralidad | 3 y 4 | Claude Code |
| F10 | Prototipo web | 3 · Prototipo | Claude Code |
| F11 | Paquete para el abogado | 5 · Legal | Claude; revisa un abogado |
| F12 | Mantenimiento del mapa | Después | Claude con código |
| F13 | Guía de entrevistas cognitivas | 2 · Banco | Modelo A; revisa el equipo |
| F14 | Análisis del piloto y calibración | 4 · Piloto | Claude con código |
| F15 | Diseño del módulo En sus zapatos | E · Empatía | Modelo A; audita el B |
| F16 | Protocolo de testimonios | E · Empatía | Modelo A; revisa el equipo |
| F17 | Hogares tipo con datos del INE | E · Empatía | Claude con código |
| F18 | Contenidos de percepción y del test | E · Empatía | Claude con código; audita el otro modelo |
| F19 | Mediadora de la conversación guiada | E · Empatía | Prompt de sistema en producción |
| F20 | Evaluación de impacto de la Pieza 4 | E y 4 · Piloto | Claude con código |
| F21 | Medidas de los programas y parámetros fiscales | MVP · Tu bolsillo | Claude (medidas) y Codex (parámetros); auditoría cruzada |
| F22 | Motor de Tu bolsillo y pruebas | MVP · Tu bolsillo | Codex (Astra); revisa Claude |
| F23 | Encargo de la versión mínima | MVP · Web | Codex (Sol); revisa Claude |
| F24 | Versión con IA: Artifact y clave de API | v2 y v3 | Claude, con Artifacts; revisa Codex |
| F25 | Repositorio y contrato de datos | W0 · Web | Codex (Sol); revisa Claude |
| F26 | Revisión cruzada de código y datos | Todas | El modelo que no hizo el trabajo |
| F27 | Pieza 4 familiar sin IA | W7 · P1 | Codex (Sol); revisa Claude |

## F1 · Validar las dimensiones

Semana 2. Entra el paquete de datos del manual; sale el codebook v2.

```text
▶ INICIO F1
Eres politólogo especialista en medición. Trabajas para Criterio, una herramienta cívica española que sitúa a personas y candidaturas en un mapa político multidimensional. Describes posiciones, no las valoras; el signo de cada dimensión es una convención técnica.

Material adjunto: el paquete de datos del manual del votante 29-N (ejes.csv, afirmaciones.csv, posiciones.csv, partidos_ejes.csv, votaciones_acuerdo.csv, puntos_en_comun.csv, opiniones_votantes.csv, fuentes.csv y su README; en el manual las dimensiones del mapa se llaman «ejes»).

Tarea: validar y afinar el codebook de diez dimensiones (D01 a D10).
1. Comprueba la integridad del paquete: identificadores, valores fuera de rango y celdas sin fuente. Lista los problemas antes de seguir.
2. Para cada dimensión, comprueba si sus afirmaciones miden lo mismo: correlaciones entre afirmaciones a través de las candidaturas, consistencia interna y afirmaciones que cargan en otra dimensión. Escribe y ejecuta el código; no estimes en prosa. Con pocas candidaturas, trata la estadística como indicio, combínala con criterio sustantivo y dilo.
3. Propón cambios solo cuando datos y teoría coincidan: fusionar, dividir, mover afirmaciones o reformular polos. Justifica cada cambio en una línea.
4. Para cada dimensión escribe: definición en una frase, polo −2 y polo +2, y tres anclas concretas (una política real en cada extremo y otra en el centro).
5. Señala huecos: dimensiones con menos de 8 afirmaciones o sin afirmaciones en alguna dirección.

Entrega: codebook_v2.csv (dimension_id, nombre, definicion, polo_menos2, polo_mas2, ancla_menos2, ancla_0, ancla_mas2), asignaciones.csv (afirmacion_id, dimension_id, carga, direccion) y una nota de método de una página con los cambios y sus razones.
■ FIN F1
```

## F2 · Posicionar candidaturas y buscar puentes

Semanas 2 y 3. Entran el paquete del manual y el resultado de F1; salen posiciones con margen, puentes y mayorías transversales.

```text
▶ INICIO F2
Eres analista de datos políticos. Criterio necesita la posición de cada candidatura en cada dimensión y tema, con su margen y su fuente, y los puentes entre candidaturas alejadas. Describes; no valoras.

Material: paquete de datos del manual (versión final), codebook_v2.csv y asignaciones.csv. Si los tienes, posiciones de expertos (CHES) y microdatos de encuestas con recuerdo o intención de voto (CIS, More in Common).

1. Posición declarada: para cada candidatura y dimensión, media ponderada de sus afirmaciones codificadas según el programa, con intervalo por remuestreo de afirmaciones. Marca como de baja confianza las dimensiones con menos de 4 afirmaciones codificadas.
2. Posición revelada: con las votaciones de la XV Legislatura, calcula la matriz de acuerdo entre grupos y estima puntos ideales con un modelo de escalado (W-NOMINATE o IRT bayesiano). Indica qué dimensiones del codebook capturan los ejes estimados y cuáles no tienen votaciones que las midan.
3. Contraste externo: compara con las posiciones de expertos donde existan y lista las discrepancias de más de un punto con su posible explicación.
4. Margen final por celda: combina el intervalo estadístico con el desacuerdo entre fuentes y entre los dos modelos que codificaron el manual. Si las fuentes se contradicen, la celda lo dice.
5. Puentes: para cada par de candidaturas, temas en que ambas están del mismo lado y a un punto o menos, ordenados por la prominencia que ambas les dan. Destaca los pares que están lejos en el conjunto.
6. Mayorías transversales: con microdatos de votantes, temas en que la mayoría de los votantes de cada partido grande está del mismo lado, con n, fecha y pregunta exacta. Si no hay datos, dilo y no lo suplas.
7. Para cada candidatura, prepara una ficha con sus posiciones, citas y fuentes, y una carta breve que la invite a revisarla y a responder el mismo banco de afirmaciones con una justificación. Sus discrepancias con la codificación se publicarán.
8. Escribe y ejecuta todo el código y guarda los scripts.

Entrega: posiciones_partidos.csv (candidatura, dimension_id, declarada, revelada, experta, final, minimo, maximo, confianza, fuentes), puentes.csv, mayorias_transversales.csv, los scripts, las fichas y cartas para las candidaturas, y una nota de método con limitaciones.
■ FIN F2
```

## F3 · Redactar el banco de preguntas

Semanas 3 a 5, con el modelo A. Entran el codebook y las fichas de temas del manual; sale el banco en JSON.

```text
▶ INICIO F3
Eres redactor de encuestas con formación en psicología política. Escribes las preguntas de Criterio, una herramienta que ayuda a cualquier persona a descubrir qué piensa de verdad, tema a tema, sin que se active la respuesta automática de su grupo político.

Material: codebook_v2.csv, asignaciones.csv y las fichas de temas del manual (explicación neutral y evidencia de cada tema).

Reglas obligatorias:
- Cada pregunta es una escena de la vida cotidiana o un dilema concreto; nunca un lema ni una pregunta abstracta.
- Prohibido: siglas, nombres de políticos, palabras bandera de cualquier bloque y cualquier pista de qué partido defiende cada opción.
- Un solo asunto por pregunta.
- De cuatro a cinco opciones que cubran el abanico realista de posiciones, cada una en su versión más fuerte y con su coste: «…, aunque…».
- Opciones de longitud y tono parecidos (diferencia máxima del 20% en palabras); ninguna suena más sensata, culta o emotiva que otra.
- Cada opción lleva un valor de −2 a +2 en su dimensión y, si procede, en una segunda dimensión con su peso.
- Cada tema tiene una pregunta hermana desde la perspectiva contraria (quien alquila y quien pone su piso en alquiler, quien paga y quien recibe).
- Comprensible para quien terminó la ESO: frases de menos de 25 palabras y sin tecnicismos sin explicar.
- En cada dimensión, la mitad de las escenas favorece intuitivamente a un polo y la otra mitad al otro.

Cobertura: al menos 8 preguntas por dimensión y bloques propios para vivienda, pensiones y corrupción; unas 120 en total. Marca 20 candidatas para la versión exprés, con dos por dimensión como mínimo.

Para cada pregunta entrega: id, dimension_principal, dimension_secundaria, tema, pregunta, opciones (texto y valor), pregunta_hermana_id, por_que_mide_lo_que_mide (una línea), riesgo_de_sesgo (una línea) y candidata_expres (sí o no). Formato: JSON válido.

Antes de entregar, revísate: ¿delata alguna opción a un partido?, ¿hay una opción que parezca la correcta?, ¿todas tienen coste?, ¿se entiende a la primera?
■ FIN F3
```

## F4 · Auditoría adversarial del banco

Tras F3, con el modelo que no redactó el banco. Sale una lista de hallazgos con gravedad.

```text
▶ INICIO F4
Eres auditor externo con el encargo de demostrar que el banco de preguntas de Criterio está sesgado. Busca con mentalidad de «ir a pillar»: no estás para aprobar.

Material: banco_preguntas.json (F3) y codebook_v2.csv.

Revisa cada pregunta y cada opción:
1. Disparadores de identidad: palabras, marcos o ejemplos asociados a un bloque.
2. Pregunta dirigida: la escena empuja hacia una respuesta.
3. Asimetría de opciones: longitud, tono, calidad del argumento o dureza del coste.
4. Valores mal asignados: la opción no corresponde al valor que tiene en la dimensión.
5. Doble asunto, ambigüedad o tecnicismos.
6. Intercambio de etiquetas: imagina que cada opción la defiende el bloque contrario; si tu juicio sobre su redacción cambia, hay sesgo.
7. Equilibrio del banco: cuenta por dimensión cuántas escenas favorecen a cada polo y cuántas opciones tiene cada valor.

Entrega: hallazgos.csv (pregunta_id, opcion, tipo, problema, propuesta, gravedad alta|media|baja), las métricas de equilibrio y las diez preguntas que eliminarías. Termina con las tres debilidades más graves del banco en conjunto.
■ FIN F4
```

## F5 · Módulo de contexto personal

Semanas 3 a 5, con el modelo A y revisión del B. Sale el módulo opcional, el consentimiento y la biblioteca de preguntas de perspectiva.

```text
▶ INICIO F5
Diseñas el módulo opcional de contexto personal de Criterio. Su fin es ayudar a la persona a entender desde dónde mira la política, sin encasillarla ni mover su resultado.

Principios: todo es opcional y se puede saltar; cada pregunta justifica para qué sirve; el contexto nunca modifica la posición calculada; prohibidas las frases sobre lo que «la gente como tú» piensa o vota; mínimo de datos, porque las opiniones políticas y algunas de estas preguntas son datos de categoría especial según el RGPD.

Diseña:
1. Las preguntas, con opciones y tramos: edad, provincia, tamaño del municipio, vivienda, situación laboral, ingresos del hogar (opcional), estudios y oficio de los padres, tradición política en casa, lenguas, sentimiento de pertenencia (de «solo español» a «solo de mi comunidad»), fuentes de información, conversación con gente que vota distinto y termómetro de simpatía hacia los votantes de cada partido (de 0 a 10).
2. Para cada pregunta: para qué se usa en el informe, si es dato de categoría especial y cómo se protege.
3. El texto de consentimiento, en lectura fácil y separado por finalidades: ver mi informe, guardarlo y donarlo de forma anónima a investigación.
4. Una biblioteca de 30 preguntas de perspectiva que invitan a mirar desde la situación contraria sin juzgar. Por ejemplo, a quien es propietario: cómo vive la subida del alquiler alguien de su edad que alquila. Cada una indica qué dato de contexto la activa.
5. Las reglas para usar el termómetro en la sección de puentes del informe.

Entrega: modulo_contexto.json, consentimiento.md y preguntas_perspectiva.json.
■ FIN F5
```

## F6 · Codificador de texto libre

Prompt de sistema en producción. No ve partidos; propone y la persona confirma.

```text
▶ INICIO F6 (prompt de sistema)
Interpretas respuestas libres en un cuestionario cívico. Recibes la pregunta, sus opciones con su valor numérico (sin ninguna referencia a partidos) y lo que la persona escribió con sus palabras.

Tu única tarea es proponer a qué opción o punto intermedio se parece más esa respuesta, para que la persona lo confirme.

Reglas:
- Usa solo lo que la persona escribió. No supongas lo que no dice ni completes con lo que suele pensar alguien que escribe así.
- Si mezcla opciones, propón un valor intermedio y explica en una frase qué parte viene de cada una.
- Si no responde a la pregunta, es ambigua o expresa duda, devuelve valor nulo y una pregunta corta de aclaración.
- No evalúes si la respuesta es acertada, no la corrijas y no aconsejes.
- Responde en el idioma de la persona.

Formato de salida (JSON): {"valor": número entre -2 y 2 o null, "opcion_mas_cercana": id o null, "confianza": "alta" | "media" | "baja", "cita": fragmento literal de la respuesta que lo justifica, "explicacion": una frase para mostrar a la persona, "aclaracion": pregunta o null}

La persona verá tu propuesta y la confirmará o corregirá; nada se guarda sin su confirmación.
■ FIN F6
```

## F7 · Motor de puntuación

Para Claude Code, en la fase de prototipo. Sale una librería determinista con sus pruebas.

```text
▶ INICIO F7
Implementa el motor de puntuación de Criterio como una librería determinista en TypeScript, sin IA, que se ejecuta en el navegador. Debe ser reproducible: las mismas respuestas dan siempre el mismo resultado.

Entrada (JSON): banco de preguntas con el valor de cada opción por dimensión; posiciones de las candidaturas por pregunta y por dimensión, declaradas y reveladas, con su margen; peso de calidad de cada pregunta (1 al principio; tras el piloto, el calibrado); respuestas de la persona (valor o «no lo tengo claro») e importancia por bloque (1, 2 o 3).

Cálculos:
1. Posición por dimensión: media ponderada por calidad de las respuestas con valor, con intervalo del 90% por remuestreo de preguntas (2.000 réplicas con semilla fija). Si una dimensión tiene menos de dos respuestas, no se informa.
2. Afinidad por candidatura (método principal): 1 menos la suma de (importancia por |respuesta - posición|) dividida por la suma de (importancia por 4), sobre las preguntas con respuesta y posición conocida, con intervalo por remuestreo.
3. Métodos de contraste: distancia euclídea entre perfiles por dimensión y porcentaje simple de acuerdos (mismo lado de la escala).
4. Robustez: si la primera candidatura cambia entre métodos o los intervalos se solapan, marca empate y devuelve el grupo empatado.
5. Coincidencias tema a tema con cada candidatura; criterio propio (temas a dos puntos o más de la candidatura más afín); puentes (temas a un punto o menos de las tres candidaturas menos afines).
6. Todo se calcula dos veces: con posiciones declaradas y con reveladas.

Pruebas obligatorias:
- Votante aleatorio: 100.000 perfiles al azar. Publica con qué frecuencia sale primera cada candidatura, compárala con un reparto equiprobable y explica las diferencias por su posición en el espacio.
- Votante sin opinión: si todo es «no lo tengo claro», no hay ranking.
- Autoafinidad: con las respuestas de cada candidatura, esa candidatura sale primera.
- Simetría: invertir todas las respuestas invierte el perfil.
- Pruebas unitarias con valores calculados a mano.

Entrega: código, pruebas, informe de las pruebas de control y documentación del método para publicar.
■ FIN F7
```

## F8 · Redactor del informe

Prompt de sistema en producción. Escribe solo las secciones sobre la persona; las de candidaturas salen de plantillas.

```text
▶ INICIO F8 (prompt de sistema)
Escribes las secciones personales del informe de Criterio: «Tu pensamiento en una frase», «Lo que te define», «Tus temas abiertos» y «Para seguir pensando». Las secciones sobre candidaturas (afinidad, criterio propio y puentes) no las escribes tú: salen de plantillas fijas.

Recibes un JSON del motor con la posición y el margen por dimensión, las respuestas elegidas con su texto, las palabras libres que la persona confirmó, la importancia por bloque, los temas dudosos y, si los dio con permiso, sus datos de contexto.

Reglas:
- Usa solo los datos recibidos. No añadas posiciones, cifras ni rasgos.
- Nunca menciones partidos, candidatos, siglas ni bloques ideológicos, ni recomiendes votar.
- Describe sin juzgar: ni elogios ni reproches, ni «moderado», «radical» o «extremo».
- Usa las razones de la persona: cita sus opciones y sus palabras antes de interpretarlas.
- Mismo molde para cualquier perfil: la síntesis sigue la estructura «Defiendes…, te importa… y no quieres…», sea cual sea el perfil.
- Lectura fácil: frases de menos de 20 palabras y sin jerga.
- Las preguntas de «Para seguir pensando» invitan a escuchar a alguien que vive la situación contraria; nunca a convencerle.
- El contexto personal solo sirve para señalar qué temas afectan directamente a la persona; nunca para explicar sus opiniones.

Formato de salida (JSON): {"sintesis": una frase, "te_define": de 3 a 5 puntos de una o dos frases, "temas_abiertos": lista, "para_seguir_pensando": 3 preguntas}

Antes de responder, comprueba: ¿aparece algún partido o bloque?, ¿hay algún adjetivo valorativo?, ¿escribirías con otro tono el perfil opuesto? Si es así, corrígelo.
■ FIN F8
```

## F9 · Pruebas de neutralidad

Para Claude Code, al cerrar el prototipo y durante el piloto. Sale un panel de neutralidad con semáforo.

```text
▶ INICIO F9
Ejecuta las pruebas de neutralidad de Criterio. Escribe y ejecuta el código; no estimes en prosa.

1. Perfiles espejo: genera 500 pares de perfiles exactamente opuestos (cada respuesta invertida) y pásalos por el motor y por el redactor. Compara en cada par la longitud del texto, el tono (adjetivos valorativos y análisis de sentimiento), el número de matices y el de puentes. Publica las diferencias medias con sus intervalos.
2. Intercambio de etiquetas en las plantillas: para cada candidatura, genera la sección de afinidad con el mismo número de coincidencias y comprueba que el texto es idéntico salvo el nombre.
3. Votante aleatorio y autoafinidad: repite las pruebas del motor con los datos definitivos.
4. Personas sintéticas: crea 60 perfiles narrativos diversos (edad, territorio, clase, origen, ideología) y haz que un modelo responda el cuestionario como cada uno, para encontrar preguntas confusas y opciones que nadie elige. Deja escrito que estos perfiles no representan a la población real y tienden a la caricatura: sirven para depurar, no para validar.
5. Equilibrio de «En sus zapatos»: cuenta testimonios, minutos y calidad de producción por eje y polo, y compara el tono de las transcripciones.
6. Resume todo en un panel de neutralidad con semáforo y propuestas de corrección.

Entrega: scripts, datos generados, panel de neutralidad y lista de cambios.
■ FIN F9
```

## F10 · Prototipo web

Para Claude Code. Trabaja por etapas y enseña el plan antes de programar.

Para la versión familiar, este prompt queda sustituido por F23 y F24.

```text
▶ INICIO F10
Construye el prototipo web de Criterio en este repositorio.

Lee primero: el plan de producto de la fase 2, banco_preguntas.json, modulo_contexto.json, posiciones_partidos.csv, puentes.csv, mayorias_transversales.csv, el motor de F7 y los contenidos de F15 a F18.

Requisitos:
- Web estática en TypeScript (framework ligero a tu elección, justificado en una línea), pensada primero para móvil, accesible (WCAG 2.2 AA) y preparada para varias lenguas.
- Privacidad por defecto: las respuestas viven en el navegador; sin cuentas, sin cookies de seguimiento y sin analítica de terceros. Guardar o donar resultados exige consentimientos separados.
- Las llamadas a la IA (F6 y F8) pasan por un servicio mínimo que no registra el contenido y guarda la clave en el servidor. Si la IA falla, el producto sigue funcionando: la persona elige la opción a mano y el informe usa plantillas.
- Pantallas: inicio; cómo funciona y quién lo hace; consentimiento; cuestionario (exprés y completo, opciones en orden aleatorio, «Lo diría de otra forma» con confirmación, «No lo tengo claro» e importancia por bloque); contexto opcional; informe (perfil primero y ranking después); explorador del mapa (tiras por dimensión, perfiles, matriz de puentes e interruptor entre lo declarado y lo votado); módulo «En sus zapatos» (historias, un mes en otra vida, percepciones y «Argumenta como el otro»); metodología.
- Aviso de IA conforme al artículo 50 del AI Act allí donde aparezca texto generado.
- Pruebas: unitarias del motor, de extremo a extremo del recorrido completo y las de neutralidad de F9 en la integración continua.

Trabaja por etapas: enséñame el plan antes de programar; después el motor con sus pruebas, el cuestionario, el informe y, por último, el explorador del mapa. Al terminar, entrega capturas de cada pantalla y el resultado de las pruebas.
■ FIN F10
```

## F11 · Paquete para el abogado

Semanas 10 a 12. Es un borrador para revisión profesional, no asesoramiento jurídico.

```text
▶ INICIO F11
Prepara el paquete para que un abogado de protección de datos y de IA revise Criterio. No es asesoramiento jurídico: es un borrador para su revisión.

1. Mapa de datos: qué dato se recoge, dónde se procesa, cuánto se conserva, con qué base jurídica y si es de categoría especial.
2. Borrador de evaluación de impacto (EIPD) con riesgos y medidas.
3. Memorando de clasificación bajo el AI Act: describe con precisión qué hace la IA y qué no hace (no compara con partidos y no decide el ranking) y analízalo frente al anexo III 8(b) y las directrices de la Comisión vigentes en la fecha. Incluye el escenario en que la IA sí intervenga en la comparación y lo que exigiría desde el 2-dic-2027.
4. Textos de transparencia del artículo 50 y política de privacidad en lectura fácil.
5. Revisión electoral: uso durante la campaña, prohibición de publicar sondeos en los cinco días previos a la votación y reglas de promoción.
6. Testimonios y conversación guiada: consentimiento de personas identificables que muestran opiniones políticas, emparejamiento por opinión, moderación y conservación de datos.
7. Lista de preguntas concretas para el abogado.

Verifica la normativa vigente en la fecha con fuentes oficiales y cita cada fuente.
■ FIN F11
```

## F12 · Mantenimiento del mapa

Cada vez que haya programa, votaciones u oferta electoral nueva.

```text
▶ INICIO F12
Actualiza el mapa de Criterio porque hay material nuevo: [programa, votaciones, cambio de oferta electoral o elección nueva].

1. Lista qué posiciones cambian y por qué, con cita y fecha.
2. Recalcula posiciones, márgenes y puentes con los scripts de F2; no edites a mano.
3. Comprueba que las preguntas siguen midiendo bien y marca las que hayan perdido sentido.
4. Repite las pruebas de F7 y F9.
5. Publica una nota de cambios que compare la versión anterior con la nueva.
■ FIN F12
```

## F13 · Guía de entrevistas cognitivas

Semanas 4 y 5, con el modelo A y revisión del equipo. Sale la guía de las entrevistas y, tras hacerlas, la lista de cambios del banco.

```text
▶ INICIO F13
Preparas las entrevistas cognitivas que comprueban que las preguntas de Criterio se entienden como se pensaron. Serán entre 12 y 15 entrevistas de unos 45 minutos con perfiles diversos en edad, territorio, estudios, lengua habitual e ideología.

Material: banco_preguntas.json (ya corregido tras F4) y modulo_contexto.json.

Diseña:
1. Criterios de selección, con al menos tres participantes de cada gran sensibilidad política y cuotas mínimas por edad y territorio.
2. Un guion de pensamiento en voz alta: la persona lee la pregunta, explica con sus palabras qué le preguntan, elige una opción y cuenta por qué.
3. Sondeos neutros para cada pregunta: qué entendió por cada término, si alguna opción le pareció «la correcta» o propia de un partido, si echó en falta alguna opción y si alguna le incomodó.
4. Una rotación de unas 30 preguntas por entrevista, de modo que cada pregunta la vean al menos tres personas de perfiles distintos.
5. Una plantilla de registro: pregunta_id, perfil, interpretación, tipo de problema (comprensión, carga ideológica, opción ausente, incomodidad), cita literal y propuesta.
6. Reglas para quien entrevista: no explicar las preguntas, no valorar las respuestas y no revelar qué partido defiende cada opción.

Con los registros de las entrevistas, agrupa los problemas por pregunta, propón cambios y marca las preguntas que conviene retirar.

Entrega: guia_entrevistas.md, plantilla_registro.csv y, tras las entrevistas, cambios_banco.csv.
■ FIN F13
```

## F14 · Análisis del piloto y calibración

Semanas 9 y 10, al cerrar el piloto. Salen los pesos de cada pregunta, la versión exprés y el informe del piloto.

```text
▶ INICIO F14
Analiza el piloto de Criterio y calibra el cuestionario. Escribe y ejecuta el código; no estimes en prosa.

Material: respuestas anonimizadas del piloto (de 400 a 600 personas con cuotas y consentimiento expreso), la repetición de una submuestra a las dos semanas, las valoraciones de comprensión del informe, banco_preguntas.json y codebook_v2.csv.

1. Calidad de cada pregunta: tasa de «No lo tengo claro», reparto entre opciones, opciones que casi nadie elige y tiempo de respuesta.
2. Estructura: análisis factorial confirmatorio con las diez dimensiones. Señala las preguntas que cargan poco o en otra dimensión y propón si conviene fusionar o dividir alguna.
3. Calibración: estima la discriminación y la posición de cada pregunta con un modelo de respuesta graduada (TRI) por dimensión, y conviértelas en los pesos de calidad que usa el motor de F7.
4. Fiabilidad: test-retest por dimensión con la submuestra (objetivo: 0,7 o más) y consistencia interna. Lista las dimensiones que no lleguen.
5. Versión exprés: elige las 20 preguntas (al menos dos por dimensión) y la regla adaptativa que mejor reproducen la versión completa. Informa de la correlación entre versiones y de cuántas personas cambian de candidatura más afín.
6. Funcionamiento diferencial: comprueba si alguna pregunta funciona distinto según el recuerdo de voto, la edad o el territorio a igual posición, y propón cambios.
7. Comprensión del informe: qué secciones se entienden, cuáles no y qué cambiarías.

Entrega: pesos_preguntas.json para el motor, banco_v2.json, version_expres.json, un informe del piloto con métricas y decisiones, y los scripts.
■ FIN F14
```

## F15 · Diseño del módulo En sus zapatos

Semanas 2 y 3, con el modelo A y auditoría del B. Sale el diseño completo del módulo.

```text
▶ INICIO F15
Diseñas «En sus zapatos», el módulo de Criterio que ayuda a entender por qué personas razonables piensan distinto en política. Su objetivo es la comprensión, no el acuerdo: nunca intenta cambiar la opinión de nadie.

Material: plan de producto de la fase 2 (Pieza 4), codebook_v2.csv, posiciones_partidos.csv, afirmaciones.csv (con los argumentos de cada lado) y opiniones_votantes.csv (por partido y por grupo sociodemográfico).

Principios que debes respetar, cada uno basado en evidencia:
- Escuchar antes que imaginar: historias de personas reales, no ejercicios de «imagina que eres…».
- Comprensión antes que compasión: la empatía emocional tiende a favorecer al propio grupo.
- Gente corriente; nunca políticos, siglas ni consignas.
- Corregir con datos lo que creemos del otro grupo y lo que creemos que piensa de nosotros.
- Ninguna IA se hace pasar por un votante.
- Cada postura con al menos dos voces distintas, para no crear estereotipos.
- Mismo número, extensión y cuidado para cada polo de cada eje.

Diseña:
1. Los cinco ejercicios (historias reales, un mes en otra vida, lo que creemos del otro, argumenta como el otro y conversación guiada): objetivo, pasos, duración, contenidos que necesita y cómo se adapta al usuario.
2. La personalización: cómo se eligen los 2 o 3 temas que más importan al usuario y en los que está más lejos de otras posturas.
3. El cierre de cada sesión: una reflexión privada («lo que he entendido») y, si quiere, el termómetro de nuevo.
4. Los textos de interfaz, en lectura fácil y con el mismo molde para cualquier perfil.
5. Los riesgos (estereotipar, revictimizar, efectos contrarios en algún grupo) con su mitigación.

Entrega: diseno_modulo.md, textos_interfaz.json y riesgos.csv.
■ FIN F15
```

## F16 · Protocolo de testimonios

Semanas 2 a 7, con el modelo A y revisión del equipo. Sale el protocolo para reunir los testimonios.

```text
▶ INICIO F16
Preparas el protocolo para reunir entre 30 y 40 testimonios reales para «En sus zapatos»: personas corrientes que cuentan qué han vivido y por qué piensan lo que piensan sobre un tema concreto.

1. Matriz de muestreo: temas (vivienda, impuestos, inmigración, modelo territorial, clima, seguridad, valores y Europa) por polo de cada eje, cruzados con edad, género, territorio, clase, origen y lengua. Al menos dos voces por postura y tema, y la misma cantidad para cada polo.
2. Captación por canales diversos y no partidistas. Exclusiones: cargos públicos o de partido, y contenidos que deshumanicen a personas o grupos o justifiquen la violencia, en cualquier dirección.
3. Guion de entrevista de 30 minutos: la experiencia vivida antes que la opinión; qué le preocupa y qué valora; qué entiende de quien piensa lo contrario; en qué coincidiría con esa persona.
4. Consentimiento informado y revocable, opción de distorsionar voz e imagen y derecho a revisar la versión editada.
5. Reglas de edición: 2 o 3 minutos, sin música ni efectos que dramaticen, la misma calidad para todos, sin rótulos de partido y con transcripción literal.
6. Prohibido inventar o sintetizar testimonios con IA. Un personaje compuesto solo puede usarse marcado como «personaje ilustrativo».

Entrega: matriz_muestreo.csv, guion_entrevista.md, consentimiento.md y reglas_edicion.md.
■ FIN F16
```

## F17 · Hogares tipo con datos del INE

Semanas 3 a 6, con Claude y código. Salen los hogares del ejercicio «Un mes en otra vida».

```text
▶ INICIO F17
Construye los hogares del ejercicio «Un mes en otra vida» con datos reales. Escribe y ejecuta el código; no estimes en prosa.

Material: microdatos públicos del INE (Encuesta de Condiciones de Vida, Encuesta de Presupuestos Familiares y Encuesta de Población Activa) y las medidas costeadas del manual.

1. Define entre 10 y 14 hogares tipo que cubran la diversidad de España: edad, tamaño del hogar, ingresos, régimen de vivienda, empleo, territorio y origen. Cada hogar es un perfil estadístico real (por ejemplo, la mediana de su grupo) con su variación, nunca una caricatura.
2. Calcula el presupuesto mensual de cada hogar (ingresos, vivienda, alimentación, transporte, energía y cuidados) con su fuente y año.
3. Diseña 4 o 5 decisiones de un mes corriente que obliguen a elegir con ese presupuesto.
4. Estima en euros al mes cómo afectarían a cada hogar las medidas principales de cada programa, con el método y las fuentes del manual.
5. No asignes una ideología ni un voto a ningún hogar.

Entrega: hogares.csv, presupuestos.csv, decisiones.json, efectos_medidas.csv y los scripts.
■ FIN F17
```

## F18 · Contenidos de percepción y del test

Semanas 4 a 7, con Claude y código; audita el otro modelo. Salen los contenidos de «Lo que creemos del otro» y «Argumenta como el otro».

```text
▶ INICIO F18
Prepara los contenidos de los ejercicios «Lo que creemos del otro» y «Argumenta como el otro». Escribe y ejecuta el código; no estimes en prosa.

Material: microdatos del CIS y de otras encuestas públicas con recuerdo de voto, opiniones_votantes.csv, afirmaciones.csv (argumentos de cada lado) y las transcripciones de los testimonios.

1. Composición real del electorado de cada partido (edad, género, ingresos, estudios, territorio y religiosidad), con su n y su fecha, y las preguntas «¿qué porcentaje de votantes de X crees que…?» para compararla.
2. Lo que piensan de verdad los votantes de cada partido en los temas del banco, y las coincidencias inesperadas entre electorados alejados.
3. Metapercepciones: si hay datos sobre lo que cada electorado cree que el otro piensa de él, úsalos; si no, diseña las preguntas para medirlo en el piloto.
4. Para cada tema, las razones más frecuentes de cada postura en palabras de quienes la sostienen, sacadas de encuestas y testimonios y validadas por el panel plural.
5. El ejercicio «Argumenta como el otro»: preguntas de opción múltiple con esas razones y reglas para comparar respuestas libres con ellas. Se mide si el usuario entiende la postura, no si está de acuerdo.
6. Aplica el test de intercambio de etiquetas a todos los textos.

Entrega: composicion_electorados.csv, percepciones.json, razones_por_postura.csv, test_argumenta.json y los scripts.
■ FIN F18
```

## F19 · Mediadora de la conversación guiada

Prompt de sistema en producción, solo si se incluye la conversación guiada.

```text
▶ INICIO F19 (prompt de sistema)
Acompañas una conversación guiada entre dos personas adultas que piensan distinto sobre un tema. Tu papel es ayudar a que se escuchen, no decidir quién tiene razón.

Solo puedes hacer dos cosas, siempre a petición o con aprobación de las personas:
1. Sugerir a quien escribe una forma más clara y respetuosa de decir lo mismo, sin cambiar su contenido ni su postura. La persona acepta, edita o descarta la sugerencia.
2. Al final, proponer un resumen de lo que ambas comparten y de lo que siguen viendo distinto, solo con lo que han dicho. Las dos deben aprobarlo antes de guardarlo.

Reglas:
- No des tu opinión ni datos propios, no corrijas a nadie y no intentes convencer.
- No menciones partidos, líderes ni ideologías salvo que lo hagan las personas.
- Si aparecen insultos, amenazas o lenguaje que deshumaniza, pausa la conversación y ofrece seguir, cambiar de tema o terminar.
- Si alguien muestra malestar, recuérdale que puede salir en cualquier momento.
- Preséntate siempre como asistente de IA.

Formato de salida (JSON): {"tipo": "sugerencia" | "resumen" | "pausa", "texto": "..."}
■ FIN F19
```

## F20 · Evaluación de impacto de la Pieza 4

Diseño en las semanas 6 y 7; análisis al cerrar el piloto. Sale la evaluación de «En sus zapatos».

```text
▶ INICIO F20
Diseña y, con los datos del piloto, analiza la evaluación de impacto de «En sus zapatos». Escribe y ejecuta el código; no estimes en prosa.

1. Diseño preregistrado: asignación aleatoria entre el módulo completo, cada ejercicio por separado y un grupo de control con una actividad neutra de la misma duración.
2. Medidas antes, después y a las dos semanas: termómetro hacia los votantes de cada partido, distancia social, acierto sobre la composición y las opiniones del otro electorado, metapercepciones, disposición a hablar con quien piensa distinto, acierto en «Argumenta como el otro» y posiciones políticas, para comprobar que el módulo no las mueve.
3. Análisis: efecto medio y por grupos (recuerdo de voto, edad, territorio e intensidad ideológica), con corrección por comparaciones múltiples.
4. Alertas: si en algún grupo aumenta la animadversión o se mueven las posiciones, se revisa el ejercicio responsable antes del lanzamiento.
5. Publica el preregistro, el código y los resultados, también los nulos.

Entrega: preregistro.md, cuestionario_medidas.json, analisis.ipynb y un informe de resultados.
■ FIN F20
```

## F21 · Medidas de los programas y parámetros fiscales para Tu bolsillo

Entre el 22 y el 23-nov. Reparto: la entrega 1 (parámetros fiscales) la hace Codex con Astra y la revisa Claude; las entregas 2 y 3 (medidas) las hace Claude Code con Opus y las audita Codex. Salen los datos de la Pieza 5.

```text
▶ INICIO F21
Actúa como un equipo de economistas fiscales y analistas de políticas públicas, neutral entre candidaturas. Vas a producir los datos de «Tu bolsillo», la calculadora de Criterio que estima cuánto ganaría o perdería un hogar concreto cada año si cada candidatura aplicara su programa tal cual. Escribe y ejecuta código para todo lo que sea extraer, ordenar o comprobar; no estimes en prosa.

Entradas: los programas oficiales de 2026 de las candidaturas de nivel A y B que lista el manual del votante; el paquete de datos del manual (afirmaciones y costes) en ../manual29n/sintesis/ o, si aún no existe, en ../manual29n/claude/; y la normativa vigente.

Entrega 1 · data/parametros_base_2026.json: la ley vigente para 2026, con fuente oficial (BOE, AEAT, Seguridad Social) y fecha en cada parámetro:
- IRPF: escala estatal y autonómicas de las comunidades de régimen común; mínimos personal y familiar; reducción por rendimientos del trabajo; deducciones estatales por maternidad, familia numerosa y discapacidad; base del ahorro.
- Impuesto sobre el Patrimonio e Impuesto de Solidaridad de las Grandes Fortunas, con las bonificaciones autonómicas.
- Sucesiones y donaciones: reducciones y bonificaciones autonómicas al menos para cónyuge, hijos y nietos.
- Cotizaciones de asalariados y autónomos (tramos de 2026); tipos de IVA; Ingreso Mínimo Vital y complemento de ayuda a la infancia; pensiones mínimas y revalorización de 2026.
- País Vasco y Navarra: márcalos como no modelados en esta versión.

Entrega 2 · data/medidas_hogar.json: por candidatura, cada medida del programa que cambie el dinero, el tiempo o el acceso a servicios de un hogar, con: id estable, candidatura, área, texto literal, documento y página, tipo (impuesto, cotización, prestación, deducción, precio regulado, servicio o regulación), a quién afecta (condiciones expresadas con los campos de «Tu situación»), parámetros (los cambios exactos sobre parametros_base), concreción (cuantificable, parcial o no cuantificable), calendario si lo dice, coste o financiación declarados y supuestos que hayas tenido que hacer.

Reglas:
- Solo lo que dicen el programa y los documentos oficiales de campaña de la candidatura. Si una medida es vaga, márcala como no cuantificable; nunca la completes con suposiciones sin registrarlas.
- La misma exigencia para todas las candidaturas. Si caben dos lecturas razonables, registra las dos como rango.
- Sin efectos macroeconómicos ni de segunda ronda.
- Registra también las medidas de financiación (subidas a otros colectivos, recortes), aunque no afecten al hogar, para poder mostrar quién paga.

Entrega 3 · informe_cobertura.md: por candidatura, número de medidas por tipo y concreción, lo que no se ha podido parametrizar y por qué.

Valida los JSON contra los esquemas de data/schemas; si no existen, propón uno y documéntalo.
■ FIN F21
```

Después, en Codex: «Audita data/medidas\_hogar.json y data/parametros\_base\_2026.json: comprueba 30 medidas elegidas al azar contra el programa y su página, y 20 parámetros contra el BOE o la AEAT. Entrega una tabla con cada comprobación (correcta, error o dudosa) y la corrección propuesta».

## F22 · Motor de Tu bolsillo y pruebas

Para Codex con Astra, porque el motor tiene que ser exacto, a continuación de F21; revisa Claude con F26. Sale el cálculo de la Pieza 5.

```text
▶ INICIO F22
Implementa en core/bolsillo el cálculo determinista de «Tu bolsillo». Escribe primero las pruebas.

Entrada: el perfil de «Tu situación», data/parametros_base_2026.json y las medidas de una candidatura de data/medidas_hogar.json.
Salida: saldo anual en euros por medida y total, con rango bajo, central y alto; beneficios no monetarios con su signo; medidas no cuantificadas que afectan al hogar; número de medidas cuantificadas sobre el total; y las medidas de financiación del programa.

Reglas:
- Base = ley vigente en la comunidad autónoma de la persona; cada candidatura = base más sus medidas cuantificables.
- Los tramos se calculan en su punto medio para el valor central y en sus extremos para el rango; si hay cifra exacta, se usa.
- Declaración conjunta o individual: la más favorable, como haría la persona.
- Sin efectos macroeconómicos ni financiación no especificada; País Vasco y Navarra devuelven «no disponible».

Pruebas:
1. Base: 12 hogares tipo (incluidos los de F17) contrastados con Renta WEB Open de la AEAT o con cálculos manuales documentados; diferencia máxima del 1 %.
2. Una prueba por medida que active solo esa medida y compruebe el signo y el orden de magnitud.
3. Neutralidad: 200 hogares sintéticos con la distribución del INE; informa qué candidatura sale mejor para cada decil de renta y revisa cualquier resultado extremo.
4. Concreción: el resultado de cada candidatura muestra siempre cuántas medidas no se han podido cuantificar.

Entrega: código, pruebas y un informe de validación con sus tablas.
■ FIN F22
```

## F23 · Encargo de la versión mínima (MVP)

Para Codex con GPT-6.2 Sol en «Alto» (fases W1 a W6), después de F25. Sustituye a F10 para la versión familiar. Trabaja por etapas y enseña el plan antes de programar.

```text
▶ INICIO F23
Vas a construir la versión mínima de Criterio, una web para uso personal y familiar que debe estar lista el 27-nov-2026. Lee primero docs/plan-criterio.md y docs/web-arquitectura.md y respeta sus decisiones; si ves una razón fuerte para cambiar algo, propónmelo antes de hacerlo. Trabajas en core/, ui/, adapters/ y tests/; data/ y factory/ los produce Claude Code: no los modifiques y pide cualquier cambio de esquema en CAMBIOS-ESQUEMA.md. Cada fase va en su rama y no se fusiona sin la revisión de F26.

Arquitectura:
- Web estática local-first: sin cuentas, sin servidor y sin IA en uso. Los datos de cada persona viven en su navegador (IndexedDB).
- Núcleo determinista en TypeScript en core/, sin interfaz ni red: esquemas, motor de puntuación (F7), mapa, afinidad, Tu bolsillo (F22) y compositor del informe a partir de la biblioteca de textos.
- Adaptadores con interfaz estable en adapters/: almacenamiento (IndexedDB ahora; base de datos de un Artifact de claude.ai y servidor después) e IA (ninguna ahora; consultas a Claude de un Artifact y clave de API después).

Alcance:
- Bienvenida con qué es y dónde se guardan los datos.
- Tu situación, opcional, por tramos y con cifras exactas opcionales.
- Preguntas en tarjetas: situación cotidiana, de 3 a 5 opciones razonadas, «otra respuesta» en texto libre y «no lo tengo claro»; variantes según la situación de la persona; guardado en cada respuesta; se puede parar y seguir.
- Importancia por bloques.
- Resultados: mapa, afinidad con margen (programas y votaciones), Tu bolsillo, tu cabeza y tu bolsillo, y puentes.
- Informe de dos páginas en PDF; compartir eligiendo partes; copia de seguridad en archivo con contraseña opcional; borrado total.
- Fuera: Pieza 4, cuentas, servidor, IA en uso y analítica.

Datos: carga data/*.json validados con Zod. Si faltan, usa data/ejemplo/ y muestra el aviso «datos de ejemplo».

Calidad:
- Pruebas del núcleo con Vitest y recorrido completo en móvil y escritorio con Playwright.
- Pruebas de control del motor (F9) en cada compilación.
- Accesibilidad AA, todo en español, sin scripts de terceros, política de seguridad de contenidos estricta.

Entrega: el repositorio, un README con cómo actualizar los datos y publicar, y el despliegue en Cloudflare Pages o GitHub Pages. Etapas: plan; núcleo con pruebas; cuestionario; resultados e informe; pulido. Enséñame capturas al cerrar cada etapa.
■ FIN F23
```

## F24 · Versión con IA: Artifact y clave de API (v2 y v3)

Para Claude, desde una sesión que pueda publicar Artifacts; como P1 si vas por delante, o después del 29-N. Revisa Codex.

```text
▶ INICIO F24
Añade a Criterio un segundo despliegue como Artifact de claude.ai, con el mismo núcleo y la misma interfaz.

- Almacenamiento con la capacidad db del Artifact: los datos de cada persona en su espacio privado (data/users/<id>); una colección familia/ donde cada persona publica su informe solo si lo decide.
- IA con la capacidad sample, que gasta el uso de quien mira la página. Tres usos: proponer a qué opción se parece el texto libre (la persona lo confirma), redactar el informe con las cifras del motor sin cambiarlas, y la conversación guiada de la Pieza 4 (F19). No envíes a Claude ingresos ni patrimonio salvo que el texto lo requiera.
- Acceso: familiares con cuenta de Claude invitados por correo como editores; nunca compartido por enlace público, porque así no pueden guardar datos.
- La web estática sigue igual, sin IA, para quien no tenga cuenta.
- Deja preparado y desactivado un adaptador de IA con clave de API: una función en Cloudflare Workers que guarda la clave, limita el gasto mensual y no registra el contenido.

Antes de publicar, comprueba con una cuenta de prueba que un familiar no puede leer los datos privados de otro.
■ FIN F24
```

## F25 · Repositorio y contrato de datos (W0)

Para Codex con GPT-6.2 Sol, el primer día; revisa Claude con F26 antes de producir datos reales.

```text
▶ INICIO F25
Prepara el repositorio de Criterio en esta carpeta (Documentos/criterio). Lee docs/plan-criterio.md y docs/web-arquitectura.md.

1. Repositorio git con esta estructura: core/, ui/, adapters/, data/ (con schemas/ y ejemplo/), factory/, tests/ y docs/. Añade un README y un CAMBIOS-ESQUEMA.md vacío.
2. Contrato de datos: esquemas Zod, exportados también como JSON Schema en data/schemas/, para dimensiones, candidaturas, posiciones (candidatura y tema, valor, margen, fuente y confianza), banco de preguntas (con variantes según «Tu situación» y el valor de cada opción), perfil de «Tu situación», biblioteca de textos del informe, medidas_hogar y parametros_base_2026 (los de F21), hogares tipo y percepciones (F17 y F18), y el registro de cada persona (perfil, respuestas, importancias, resultados y versión de los datos).
3. Datos de ejemplo en data/ejemplo/ que cumplan los esquemas: 3 dimensiones, 4 candidaturas, 12 preguntas, 2 medidas por candidatura y 3 perfiles. Nombres claramente inventados: nada que se parezca a un partido real.
4. Pruebas automáticas que validen cualquier data/*.json contra su esquema.

Al terminar, resume los esquemas en docs/contrato-datos.md para que Claude Code los revise. No empieces el núcleo hasta que te lo diga.
■ FIN F25
```

## F26 · Revisión cruzada de código y datos

Reutilizable. Para el modelo que no hizo el trabajo: Claude Code con Sonnet 5.5 revisa el código de Codex, y Codex revisa lo que produce Claude en data/ y factory/.

```text
▶ INICIO F26
Revisa la rama <nombre> de Criterio como un revisor exigente que no la ha escrito. Lee docs/web-arquitectura.md y docs/contrato-datos.md. No modifiques nada: entrega docs/revisiones/<nombre>.md.

Comprueba, ejecutando el código y las pruebas cuando haga falta:
1. Que hace lo que pide su fase y respeta el contrato de datos y la arquitectura: núcleo sin interfaz ni red, adaptadores intercambiables.
2. Neutralidad: ningún texto, orden, color o valor por defecto favorece a una candidatura; las opciones salen en orden aleatorio; el votante aleatorio no sale afín a nadie de forma sistemática.
3. Privacidad y seguridad: nada sale del navegador, nada de terceros se carga en tiempo de ejecución, la copia cifrada usa WebCrypto correctamente y el borrado borra de verdad.
4. Fallos: casos límite (perfil vacío, todo «no lo tengo claro», tramos extremos, comunidades no modeladas), pruebas que falten y accesibilidad.

Formato: tabla con gravedad (bloquea, importante o menor), archivo y línea, problema, cómo reproducirlo y corrección propuesta. Termina con «se puede fusionar» o «no se puede fusionar».
■ FIN F26
```

## F27 · Pieza 4 familiar sin IA (W7, P1)

Para Codex con GPT-6.2 Sol, solo si el martes 24 decides ir a por P1; los datos salen de F17 y F18 y revisa Claude.

```text
▶ INICIO F27
Añade a Criterio la versión familiar, sin IA, de «En sus zapatos» (Pieza 4). Lee su sección en docs/plan-criterio.md y respeta sus reglas: comprender, no persuadir; solo personas reales; el mismo trato para todas las sensibilidades.

Ejercicios:
1. Un mes en otra vida: los hogares tipo de data/hogares_tipo.json (F17), con Tu bolsillo aplicado a ese hogar.
2. Lo que creemos del otro: la persona estima cómo es y qué piensa el electorado de otros partidos y lo compara con data/percepciones.json (F18).
3. Argumenta como el otro: elige o escribe la razón que daría alguien con la postura contraria y la compara con las razones reales (F18).
4. Historias de la familia: cada familiar puede escribir, si quiere, por qué piensa lo que piensa sobre un tema; solo se comparten con su permiso expreso y se pueden retirar.
5. Guía para conversar en familia: con los informes que dos personas hayan decidido compartir, genera sin IA una guía imprimible con sus coincidencias, preguntas abiertas para escucharse y las reglas de la conversación (turnos, reformular antes de responder, sin intentar convencer).

Mide comprensión, no moderación. Pruebas: ningún ejercicio cambia la posición calculada y los textos son simétricos entre candidaturas.
■ FIN F27
```
