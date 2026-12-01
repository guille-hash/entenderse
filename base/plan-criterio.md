# Fase 2 · Plan de producto «Criterio»

Oct 22, 2026 · @Guille

«Criterio» (nombre de trabajo) convierte la investigación del manual en cinco piezas: un mapa político multidimensional, un cuestionario de preguntas cotidianas, un informe personal que pone palabras al pensamiento de cada usuario y lo sitúa frente a los partidos, un módulo de empatía para ponerse en los zapatos de quien piensa distinto y una calculadora de lo que cada programa supondría para su bolsillo. No pretende mover a nadie hacia ningún punto del mapa: busca que cada persona piense por sí misma y descubra terreno común con quien vota distinto.

La primera versión será una web para uso personal y familiar, con una versión mínima lista el 27-nov: arquitectura, calendario y encargo para Claude Code en Web y arquitectura.

## Tesis y principios

El problema que ataca Criterio no es que la gente tenga ideas firmes, sino que las adopte en bloque por pertenencia y deje de hablar con quien piensa distinto.

### El diagnóstico

- **Ideas por paquete.** Cuando la afiliación política se vuelve identidad, las posiciones del grupo se adoptan en bloque: el apoyo a una misma política cambia según qué partido se diga que la propone.
- **Identidades apiladas.** Cuando partido, territorio, religión, clase y estilo de vida se alinean, cada desacuerdo se vive como una amenaza a quién eres.
- **Más rechazo que desacuerdo.** La animadversión hacia el votante del otro lado crece más que la distancia real entre posiciones, y cada bloque sobrestima lo extremas que son las ideas del otro.

### La lectura de Fromm

En *El miedo a la libertad* (1941), Fromm sostiene que el individuo, liberado de los vínculos tradicionales, siente aislamiento e impotencia, y tiene dos salidas:

- **Improductiva:** huir de la libertad hacia nuevos vínculos que alivian la angustia a costa del yo: sumisión a una autoridad, destructividad o conformidad automática, en la que uno piensa y siente lo que se espera de él.
- **Productiva:** la libertad positiva, que conecta con el mundo desde la actividad espontánea de la persona entera, a través del amor y del trabajo propio.

Trasladado a la política: adoptar el ideario completo de una tribu es una forma de conformidad automática; formarse un criterio tema a tema y sostenerlo en diálogo con otros es la forma productiva. Criterio intenta facilitar lo segundo sin sermonear.

### Principios de diseño

1. **Autonomía, no moderación.** El producto no empuja hacia el centro. Describe con precisión también las posiciones radicales y coherentes: el objetivo es que cada posición sea propia y consciente, esté donde esté.
2. **Preguntas que no despiertan la tribu.** Situaciones cotidianas y dilemas con su coste; nunca lemas, siglas ni palabras bandera.
3. **Cada opción con su mejor razón y su precio.** Todas las respuestas aparecen en su versión más fuerte y dicen qué sacrifican.
4. **Lo calculable se calcula; la IA explica.** La afinidad sale de un motor determinista y auditable. El modelo de lenguaje solo interpreta el texto libre y redacta el informe con los números que recibe; en la conversación guiada, solo sugiere reformulaciones y resúmenes que las personas aprueban.
5. **Incertidumbre visible.** Si dos partidos empatan dentro del margen, se dice: no hay un «tu partido» único.
6. **Puentes antes que trincheras.** Cada informe muestra coincidencias con los partidos y votantes más alejados del usuario.
7. **El disenso con el propio bando es criterio, no incoherencia.** Los temas en que el usuario discrepa de su partido más afín se presentan como su pensamiento propio.
8. **Privacidad por defecto.** Sin cuentas ni servidor: los datos se guardan solo en el dispositivo de cada persona, y el contexto personal es siempre opcional.
9. **Transparencia total.** Cada posición atribuida a un partido enlaza a su fuente; el método y el código son públicos.
10. **Comprender no es estar de acuerdo.** La Pieza 4 ayuda a entender por qué otros piensan distinto, sin intentar cambiar lo que piensa nadie.

## Lo que dice la investigación

La evidencia respalda el enfoque, con tres advertencias: el método de cálculo cambia el resultado, los modelos de lenguaje tienen sesgo político medible y la regulación europea trata estas herramientas como de alto riesgo. Sobre la empatía, aconseja escuchar historias reales y corregir percepciones, y desaconseja confiar en la empatía emocional, en los mensajes de élites y en votantes simulados con IA.

| Hallazgo | Qué implica para Criterio |
| --- | --- |
| España vive una polarización afectiva alta: el 14% rompió una amistad o relación familiar por política en el último año, y la división más percibida es la de izquierda y derecha ([More in Common, 2025](https://www.moreincommon.com/media/fiiclx3k/atlas-de-la-polarizacio-n-2025-more-in-common-espan-a.pdf)). | El problema central es el rechazo al otro, no solo la distancia de ideas: el producto debe medirlo y trabajarlo. |
| Quien tiene amistades que votan a otros partidos muestra menos polarización afectiva, y los más polarizados son los menos favorables a pactos entre bloques ([More in Common, 2025](https://www.moreincommon.com/media/fiiclx3k/atlas-de-la-polarizacio-n-2025-more-in-common-espan-a.pdf)). Es una asociación, no una causa demostrada. | Funciones de contacto y terreno común: mostrar coincidencias con votantes y partidos alejados. |
| Quien percibe a un partido más extremo de lo que es siente más antipatía, y la polarización percibida aumenta la afectiva ([Rojo-Martínez, 2025](https://papers.uab.cat/article/view/v110-n3-rojo-martinez)). | Corregir percepciones con datos reales: lo que de verdad piensan los votantes de cada partido. |
| En un megaestudio con más de 32.000 personas, 23 de 25 intervenciones breves redujeron la animadversión; destacaron la empatía, las identidades compartidas y la corrección de percepciones erróneas, con efectos que en algunos casos duraron dos semanas ([Voelkel y otros, *Science*, 2024](https://sociology.stanford.edu/scalable-interventions-reduce-polarization-support-partisan-violence-and-anti-democratic-attitudes)). | El informe incluye puentes con esos tres ingredientes, que son baratos y medibles. |
| El método de cálculo cambia el consejo: con otro modelo espacial, la mayoría de usuarios de StemWijzer habría recibido otro partido ([Louwerse y Rosema, 2014](https://www.tomlouwerse.nl/publications/2014-louwerse-rosema-actapolitica/)). | Mostrar la afinidad con incertidumbre y comprobar su robustez con varios métodos. |
| La escala de respuesta también altera el resultado; los autores recomiendan presentar una lista de preferencias, no «el mejor partido» ([Rosema y Louwerse, 2016](https://www.tomlouwerse.nl/publications/2016-rosema-louwerse-pi/)). | Ranking con márgenes y nunca un único ganador. |
| Cambiar el método de emparejamiento puede alterar hasta un 105% la frecuencia con que se recomienda un partido, y elegir las preguntas a conveniencia, más de un 261% ([Berdoz y otros, 2025](https://arxiv.org/abs/2505.13329)). | Algoritmo y banco de preguntas públicos y congelados antes del lanzamiento, con auditoría contra la manipulación. |
| Smartvote separa su recomendación del «smartspider», un perfil de 8 ejes temáticos de 0 a 100 ([Smartvote](https://backend.smartvote.ch/en/smartspider)). | El perfil multidimensional del usuario va aparte del ranking de partidos. |
| Pew agrupa a la población en tipologías a partir de preguntas de valores con dos alternativas equilibradas, y avisa de que la combinación de valores de alguien puede ser única ([Pew Research Center](https://www.pewresearch.org/politics/2017/10/24/appendix-2-about-the-political-typology-2/)). | El informe describe un perfil propio; no asigna una tribu nueva. |
| En España ya hubo herramientas académicas: Decidir23J (UOC y UPF, 2023) usó 25 preguntas codificadas por expertos, un mapa de izquierda-derecha por centralización y versiones territoriales, sin recoger datos personales ([Energías Renovables, 2023](https://www.energias-renovables.com/panorama/decidir23j-la-herramienta-que-buscara-el-partido-20230714)). | El eje territorial es imprescindible y la alianza con universidades da legitimidad. |
| La mayoría de 24 modelos conversacionales evaluados con 11 test políticos dio respuestas de centroizquierda ([Rozado, *PLOS ONE*, 2024](https://techxplore.com/news/2024-07-analysis-reveals-major-source-llms.html)). | La IA no decide posiciones ni afinidades, y sus textos pasan una auditoría simétrica. |
| Las directrices preliminares de la Comisión incluyen las aplicaciones de consejo de voto basadas en IA en el alto riesgo del anexo III 8(b) ([EPD, 2026](https://epd.eu/news-publications/intentionality-unlocked-the-european-commissions-guidelines-on-high-risk-ai-systems/)); esas obligaciones se aplican desde el 2-dic-2027 ([Reglamento (UE) 2026/1744](https://www.euaiact.com/digital-omnibus-ai)). | Separar el motor determinista de la IA y validar con un abogado antes de escalar. |
| Escuchar la historia de alguien del otro grupo reduce de forma duradera las actitudes excluyentes; las indicaciones para imaginarse en su lugar no añaden efecto ([Kalla y Broockman, *AJPS*](https://isps.yale.edu/research/publications/isps21-45)). | La Pieza 4 se basa en historias reales, no en ejercicios de imaginación. |
| Las personas con más empatía emocional muestran más polarización afectiva: esa empatía tiende a favorecer al propio grupo ([Simas, Clifford y Kirkland, *APSR*, 2020](https://www.cambridge.org/core/journals/american-political-science-review/article/how-empathic-concern-fuels-political-polarization/8115DB5BDE548FF6AB04DA661F83785E)). | El módulo entrena la comprensión, no la compasión. |
| Seguir durante un mes una cuenta con mensajes de políticos, medios y líderes de opinión del otro lado volvió más conservadores a los republicanos; en los demócratas el cambio no fue significativo ([Bail y otros, *PNAS*, 2018](https://hub.hku.hk/handle/10722/307245)). | Nada de mensajes de élites: solo gente corriente. |
| Cada bloque sobrestima cuánto le deshumaniza el otro, y esa exageración predice hostilidad ([Moore-Berg y otros, *PNAS*, 2020](https://www.psypost.org/both-democrats-and-republicans-think-the-opposite-party-has-stronger-negative-feelings-about-them-than-they-actually-do/)). También se sobrestima el peso de los grupos estereotípicos en el partido rival: se cree que el 38% de los republicanos gana más de 250.000 dólares al año, cuando es el 2%; corregirlo templa algo los sentimientos ([Ahler y Sood, 2018](https://gsood.com/research/papers/partisanComposition.pdf)). | Ejercicio «Lo que creemos del otro» con datos reales. |
| En España, las mayores percepciones erróneas se dan sobre los votantes de Vox, y cuanto mayor es el error, mayor es el rechazo hacia los partidos de derecha; con los de izquierda no ocurre ([Crespo, Mora y Rojo, *RIS*, 2024](https://portalinvestigacion.um.es/documentos/67b59c466e765f0ccc69d3a3)). | Corregir percepciones en todas las direcciones, con especial cuidado donde el error es mayor. |
| Las conversaciones cara a cara de «Deutschland spricht» con alguien que piensa distinto redujeron las creencias negativas sobre el otro grupo sin hacer converger las opiniones; conversar con alguien afín las radicalizó ([Fang, Heuser y Stötzer, *Journal of Public Economics*, 2025](https://www.inet.ox.ac.uk/publications/how-in-person-conversations-shape-political-polarization-quasi-experimental-evidence-from-a-nationwide-initiative)). El programa internacional suma unas 300.000 personas en más de 100 países ([My Country Talks](https://www.mycountrytalks.org/events/impact)). | La conversación guiada empareja siempre con alguien que discrepa. |
| Una IA que sugería reformular mensajes con más cortesía mejoró la calidad percibida de conversaciones sobre armas sin cambiar las opiniones ([Argyle y otros, *PNAS*, 2023](https://techxplore.com/news/2023-10-ai-powered-chat-elevates-online-conversation.pdf)); una IA mediadora redactó declaraciones comunes preferidas a las de mediadores humanos el 56% de las veces ([Tessler y otros, *Science*, 2024](https://www.technologyreview.com/2024/10/17/1105810/ai-could-help-people-find-common-ground-during-deliberations/)). | La IA solo ayuda a reformular y a resumir lo común, con aprobación de las personas. |
| Los «gemelos digitales» de IA difieren de las respuestas reales en 12 puntos de media y presentan como casi unánimes opiniones que solo tiene una parte del grupo ([Pew Research Center, 2026](https://www.pewresearch.org/data-labs/2026/09/30/can-ai-stand-in-for-human-survey-takers-not-really/)). | Ninguna IA se hace pasar por un votante. |

## Arquitectura

![arquitectura de Criterio · 5 piezas, 3 usos acotados de IA](img/arquitectura-criterio.png)

El manual alimenta el mapa; el cuestionario y el mapa entran en un motor determinista que calcula posiciones y afinidades. La IA aparece solo en tres puntos acotados: propone cómo leer el texto libre, que la persona confirma; redacta el informe con los números que recibe; y, en la conversación guiada de la Pieza 4, sugiere reformulaciones y un resumen común que las personas aprueban. El ranking y el mapa se pintan sin ella. La Pieza 4 se alimenta además de testimonios reales, datos del INE y los argumentos y opiniones por grupo del manual.

La separación tiene tres razones: el resultado es reproducible y auditable, el sesgo político de los modelos no entra en el cálculo y la parte que compara a la persona con los partidos no depende de la IA. Esto último puede reducir la exposición al régimen de alto riesgo, pero debe confirmarlo un abogado (ver «Ética, privacidad y regulación»).

## Pieza 1 · El mapa multidimensional

El mapa sitúa a cada candidatura en diez dimensiones y en cada tema concreto, con su margen de incertidumbre y su fuente, y busca dónde coinciden partidos que parecen opuestos. Es una pieza pública por sí misma y, a la vez, la referencia contra la que se compara a cada usuario.

### Las diez dimensiones (codebook v1)

El signo es una convención técnica: +2 no significa mejor ni más de izquierdas. En el manual se llaman «ejes», para no confundirlas con sus dimensiones temáticas (vivienda, empleo, sanidad…). Los temas transversales que más preocupan (vivienda, pensiones, corrupción) se muestran además como bloques propios.

| ID | Dimensión | Polo −2 | Polo +2 | Temas de ejemplo |
| --- | --- | --- | --- | --- |
| D01 | Economía y mercado | El mercado y la competencia como regla general | Intervención pública activa: precios, empresa pública, regulación | Alquiler, energía, empresa pública |
| D02 | Impuestos y redistribución | Menos impuestos y menos gasto | Más impuestos para redistribuir y financiar servicios | IRPF, patrimonio, sucesiones, IVA |
| D03 | Estado del bienestar | Provisión mixta, elección y colaboración privada | Provisión pública universal y gestión pública | Sanidad, concertada, pensiones, dependencia |
| D04 | Inmigración | Más control y restricción | Más apertura y regularización | Regularización, fronteras, integración |
| D05 | Valores sociales | Tradicional | Liberal-progresista | Aborto, eutanasia, familia, género, religión |
| D06 | Seguridad y libertades | Prioridad al orden y la autoridad | Prioridad a las libertades y garantías | Penas, okupación, protesta, vigilancia |
| D07 | Modelo territorial | Más centralización y nación única | Más autogobierno, plurinacionalidad o autodeterminación | Financiación autonómica, lenguas, referéndum |
| D08 | Europa y mundo | Más soberanía nacional | Más integración europea y multilateralismo | Reglas fiscales, defensa europea, comercio |
| D09 | Medio ambiente y energía | Transición gradual, prioridad al coste | Transición rápida, prioridad al clima | Nucleares, combustión, agua, renovables |
| D10 | Instituciones y contrapesos | Primacía de la mayoría electoral | Contrapesos independientes reforzados | CGPJ, Fiscalía, reguladores, decretos-ley |

La lista es teórica. Se valida con un análisis factorial sobre las posiciones codificadas y sobre el piloto: si dos dimensiones se mueven juntas se fusionan, y si una mezcla cosas distintas se divide.

### Cómo se posiciona a cada candidatura

Cada posición combina tres fuentes del manual y una opcional:

- **Lo que dicen:** el programa, con cita breve y página. Es la posición declarada.
- **Lo que hacen:** las votaciones de la XV Legislatura, resumidas en tasas de acuerdo entre grupos y en puntos ideales estimados con un modelo de escalado. Es la posición revelada.
- **Lo que dicen los expertos:** las encuestas de expertos (CHES) y los datos del Manifesto Project, como contraste externo.
- **Lo que dice el propio partido (opcional):** como hacen Wahl-O-Mat o Smartvote, se invita a cada candidatura a responder el mismo banco con una justificación, y se publican las discrepancias con la codificación.

Cada celda guarda un valor de −2 a +2, un margen que refleja el desacuerdo entre fuentes y entre los dos modelos que codificaron el manual, y su fuente. El usuario puede alternar entre lo declarado y lo votado.

### El buscador de puentes

- **Entre partidos:** para cada par de candidaturas, los temas en que están del mismo lado (diferencia de un punto o menos) aunque estén lejos en el conjunto, ordenados por la importancia que ambas les dan.
- **Entre votantes:** las mayorías transversales, temas en que la mayoría de los votantes de todos los partidos grandes coincide, calculadas con microdatos públicos (CIS, More in Common).
- **Brecha de percepción:** lo que la gente cree que piensa el votante del otro bloque frente a lo que realmente responde, cuando haya datos para medirlo.

### Cómo se ve

- **Tiras por dimensión:** una línea por dimensión con cada candidatura y su margen. Es la vista principal porque no esconde información.
- **Perfil de diez ejes:** un radar por candidatura, separado de cualquier ranking.
- **Resumen en dos ejes:** una proyección estadística para la vista de conjunto, con el aviso de que comprime información.
- **Matriz de puentes:** pares de candidaturas y número de temas compartidos; al pulsar una celda aparecen los temas.

## Pieza 2 · El cuestionario

Está diseñado para que la persona piense, no para que reaccione: situaciones de su vida, opciones que muestran su precio y un hueco para decirlo con sus palabras.

### Reglas de redacción

1. **Escenas, no lemas.** «Tu casero te sube el alquiler un 20% al renovar» en lugar de «¿Debe el Estado intervenir el mercado del alquiler?».
2. **Sin siglas, líderes ni palabras bandera** de ningún bloque. Ninguna pregunta revela qué partido defiende cada opción.
3. **Un solo asunto por pregunta.**
4. **Cada opción con su mejor razón y su coste,** con la fórmula «…, aunque…».
5. **Opciones de longitud y tono parecidos, en orden aleatorio,** para que nadie pueda localizar «la opción de centro» y refugiarse en ella.
6. **Perspectivas cruzadas:** cada tema se pregunta desde los dos lados (inquilino y propietario, quien paga y quien recibe).
7. **Lectura fácil:** comprensible para cualquier persona que haya terminado la ESO, comprobado con entrevistas.
8. **Test de intercambio de etiquetas y panel plural:** como en el manual, cada pregunta se lee cambiando el bando que la defiende y la revisan personas de sensibilidades distintas.

### Formato de respuesta

El modelo es el de las preguntas de opciones de Claude: varias respuestas razonadas y bien sintetizadas, más una salida libre.

- **Cuatro o cinco opciones razonadas,** cada una con un valor publicado en su dimensión.
- **«Lo diría de otra forma»:** texto libre. La IA propone a qué opción o punto intermedio se parece y la persona lo confirma o lo corrige.
- **«No lo tengo claro»:** cuenta como dato; no se fuerza una posición y el informe lo usa.
- **Importancia:** al final de cada bloque, cuánto pesa ese tema en la vida de la persona.
- **«¿Qué te haría cambiar de opinión?»,** opcional en las preguntas clave. Distingue convicciones firmes de posiciones abiertas.

### Ejemplo

**Tu casero te avisa de que al renovar el contrato el alquiler sube un 20%. ¿Qué crees que debería pasar?**

- Debería existir un tope legal a las subidas en las zonas más caras, aunque algunos propietarios retiren su piso del alquiler.
- El Estado debería ayudar a quien no pueda pagar con ayudas directas, sin fijar precios, aunque cueste dinero público.
- La salida es que se construya mucho más, liberando suelo y agilizando licencias, aunque los precios tarden años en bajar.
- Es un acuerdo entre dos partes y el Estado no debería intervenir, aunque algunos inquilinos tengan que mudarse.
- Lo diría de otra forma…
- No lo tengo claro.

Internamente, las cuatro primeras valen +2, +1, −1 y −2 en D01; en pantalla se barajan. La pregunta hermana se plantea desde quien hereda un piso y quiere alquilarlo.

### Banco y versiones

- **Banco:** unas 120 preguntas cotidianas, con al menos ocho por dimensión y bloques propios para vivienda, pensiones y corrupción.
- **Versión exprés:** unas 20 preguntas elegidas de forma adaptativa (cada respuesta decide cuál es la siguiente pregunta más informativa), con al menos dos por dimensión; unos ocho minutos.
- **Versión completa:** unas 60 preguntas e importancia por bloque; unos 25 minutos.

### Tu situación, siempre opcional

Se pide con consentimiento explícito, se puede saltar entero o por partes y se guarda solo en el dispositivo de la persona. Por defecto se responde por tramos; las cifras exactas son opcionales y solo afinan Tu bolsillo.

- **Persona:** año de nacimiento, sexo (opcional), estado civil o pareja, comunidad autónoma y tamaño del municipio.
- **Hogar:** adultos que conviven, hijos y sus edades, personas a cargo con dependencia o discapacidad reconocida (sin pedir diagnósticos), familia numerosa o monoparental.
- **Trabajo e ingresos:** situación laboral (asalariado del sector privado o público, autónomo, empresario, en paro, jubilado, estudiante), ingresos brutos anuales propios y del hogar por tramos, y de dónde vienen (trabajo, pensión, alquileres, capital).
- **Vivienda y patrimonio:** vivienda habitual (propiedad con o sin hipoteca, alquiler, cedida), otros inmuebles y si se alquilan, patrimonio neto por tramos, participaciones en empresas y herencias o donaciones previstas.
- **Consumo y servicios:** coche y tipo de motor, sanidad y educación (pública, concertada o privada) y gasto mensual aproximado del hogar.
- **Origen familiar:** estudios y oficio de los padres, tradición política en casa si la hubo, lenguas y sentimiento de pertenencia (de «solo español» a «solo de mi comunidad»).
- **Información y entorno:** dónde se informa y si habla de política con gente que vota distinto.
- **Termómetro:** cuánta simpatía siente por los votantes de cada partido, de 0 a 10.

Cómo se usa y cómo no:

- **Alimenta Tu bolsillo** (Pieza 5): el cálculo de lo que cada programa supondría para su hogar.
- **Sitúa las preguntas en su vida:** quien vive de alquiler ve la pregunta de vivienda como inquilino, y quien alquila pisos, como casero. El valor de cada opción no cambia, y más adelante aparece la misma situación vista desde el otro lado.
- **Nunca mueve la posición calculada,** que sale solo de las respuestas.
- **Señala qué políticas afectan directamente a la persona,** por ejemplo, a quien alquila.
- **Invita a mirar desde la situación contraria** con preguntas de perspectiva, nunca con diagnósticos sobre sus sesgos.
- **Prohibidas las frases del tipo «la gente como tú suele votar X»:** describen a un grupo, no a la persona, y refuerzan justo la identidad de tribu que el producto quiere aflojar.
- **El termómetro alimenta la sección de puentes:** contrasta la simpatía declarada con las coincidencias reales.

### Motor de puntuación

1. **Valores fijos:** cada opción tiene un valor de −2 a +2 en su dimensión, decidido por el panel y publicado.
2. **Posición por dimensión:** media ponderada de sus preguntas, con pesos por calidad de cada pregunta estimados en el piloto. El margen se calcula remuestreando las preguntas.
3. **Afinidad:** distancia tema a tema entre la persona y cada candidatura, ponderada por la importancia que la persona da a cada bloque, expresada como porcentaje de coincidencia con su intervalo.
4. **Robustez:** el cálculo se repite con distancia por dimensiones y con porcentaje simple de acuerdos. Si el orden cambia entre métodos, el informe lo dice y muestra el empate.
5. **Declarado y votado:** dos rankings, uno con los programas y otro con las votaciones.
6. **Pruebas de control:** el votante aleatorio no debe favorecer de forma sistemática a ninguna candidatura; el votante que no tiene nada claro no recibe ranking; y, si las candidaturas responden el banco, cada una debe salir afín a sí misma.

## Pieza 3 · El informe personal

Dos páginas que ponen palabras a lo que la persona piensa, la comparan con las candidaturas sin decirle qué votar y le enseñan con quién comparte más de lo que cree.

### Estructura

1. **Tu pensamiento en una frase.** Una síntesis propia, no una etiqueta de grupo: por ejemplo, «defiendes servicios públicos fuertes, eres exigente con el gasto y no quieres que el Estado se meta en tu vida privada».
2. **Tus diez ejes.** Una tira por dimensión con tu punto, tu margen y dónde está cada candidatura.
3. **Lo que te define.** Tus posiciones más firmes y más importantes, con tus razones: las opciones que elegiste o tus propias palabras.
4. **Tu criterio propio.** Los temas en que te separas de la candidatura que más se te parece, presentados como pensamiento propio y no como incoherencias. Es la traducción directa de la libertad positiva de Fromm.
5. **Tu afinidad con las candidaturas.** Lista ordenada con intervalos y empates, coincidencias y diferencias tema a tema, interruptor entre lo declarado y lo votado, y aviso si el orden cambia según el método.
6. **Más cerca de lo que crees.** Coincidencias con las candidaturas y los votantes más alejados de ti, contraste con tu termómetro y mayorías transversales. Desde aquí se entra en «En sus zapatos» (Pieza 4).
7. **Tus temas abiertos.** Lo que marcaste como dudoso o abierto a cambiar, con enlace a la ficha del manual de cada tema.
8. **Para seguir pensando.** Tres preguntas para conversar con alguien que vota distinto, pensadas para escuchar su experiencia y no para ganarle una discusión.
9. **Cómo leer este informe.** Método, límites, fuentes y fecha de los datos.

### Reglas de lenguaje

- **Describe, no prescribe:** nunca «deberías votar» ni «tu partido es».
- **Números con margen:** «coincides en 23 de 30 temas (entre el 68% y el 80%)».
- **Mismo molde para todas las candidaturas:** igual estructura de frase, longitud y tono, sin adjetivos valorativos.
- **Sin etiquetas de radicalidad:** no se dice «moderado» ni «extremo»; si una posición está lejos de la media, se dice con el dato.
- **Perfiles de referencia, no pertenencias:** si el piloto revela grupos estables, como las tipologías de Pew, se muestran como parecidos («te pareces a este perfil en…»), nunca como el grupo al que se pertenece.
- **Lectura fácil:** frases cortas y glosario de términos.

### Ejemplo de la sección de puentes (ilustrativo)

> **Más cerca de lo que crees.** Valoraste a los votantes de la candidatura F con un \[2\] sobre 10, pero coincides con su programa en \[9\] de \[30\] temas, entre ellos \[la financiación de la dependencia\] y \[la gestión del agua\]. Entre sus votantes, \[la mayoría\] comparte tu posición sobre \[tema\], según \[estudio y fecha\].

### Formatos

- **Web,** legible en tres minutos, y **PDF** descargable.
- **Tarjeta para compartir:** muestra el perfil de ejes y los puentes, pero no el ranking de partidos, para que compartir el resultado no equivalga a declarar un voto.

## Pieza 4 · En sus zapatos (módulo de empatía)

«En sus zapatos» ayuda a entender por qué personas razonables llegan a conclusiones políticas distintas: escuchando a gente real y viendo con datos las circunstancias en que vive. Busca comprensión, no acuerdo; nadie tiene que cambiar de opinión para entender la de otro.

### Reglas que marca la evidencia

Cada regla responde a un hallazgo de «Lo que dice la investigación».

1. **Escuchar antes que imaginar.** Oír la historia de alguien del otro lado reduce de forma duradera el rechazo; pedir que uno se imagine en su lugar no añade efecto.
2. **Comprender antes que compadecer.** La empatía emocional tiende a favorecer al propio grupo, así que el módulo entrena a entender qué vive, qué teme y qué valora el otro.
3. **Gente corriente, nunca élites.** Los mensajes de políticos y medios del otro bando pueden endurecer posturas: aquí no hay líderes, siglas ni consignas.
4. **Corregir con datos lo que creemos del otro.** Cada bloque exagera lo extremo que es el otro y lo mucho que le rechaza.
5. **Ninguna IA se hace pasar por votante.** Los «gemelos digitales» de IA caricaturizan a los grupos.
6. **Diversidad dentro de cada grupo.** Cada postura aparece con al menos dos voces distintas, para no fabricar estereotipos.
7. **Mismo trato para todas las sensibilidades.** La biblioteca tiene el mismo número de piezas, duración y cuidado para cada polo de cada eje.

### Los cinco ejercicios

| Ejercicio | Qué hace | Con qué datos |
| --- | --- | --- |
| Historias reales | Testimonios de 2 o 3 minutos de personas corrientes que cuentan qué han vivido y por qué piensan lo que piensan sobre un tema. El usuario escucha a quienes ven distinto los temas que más le importan. | Entre 30 y 40 testimonios grabados con consentimiento, equilibrados por eje, polo, edad, territorio, clase y origen. |
| Un mes en otra vida | El usuario vive un mes con el presupuesto, el trabajo y el lugar de otro hogar, toma decisiones corrientes y ve cómo le afectaría cada medida de los programas. | Hogares tipo construidos con microdatos del INE y efectos calculados con los costes del manual. Ningún hogar lleva asignado un voto. |
| Lo que creemos del otro | El usuario estima quiénes votan a cada partido, qué piensan y qué creen de él, y lo compara con los datos reales. | Composición de cada electorado y opiniones por grupo según el CIS y el manual; las metapercepciones se miden en el piloto si no hay datos. |
| Argumenta como el otro | El usuario elige o escribe la razón que daría alguien con la postura contraria y la compara con las razones reales de esas personas. Mide si entiende, no si está de acuerdo. | Razones más frecuentes de cada postura, sacadas de encuestas y testimonios y validadas por el panel plural. |
| Conversación guiada (opcional) | Una conversación por vídeo o escrita con una persona adulta verificada que piensa distinto sobre un tema concreto, con guion: cada una cuenta su experiencia y después buscan lo que comparten. | Emparejamiento siempre con alguien que discrepa. La IA solo sugiere cómo reformular mensajes y propone un resumen común que ambas personas deben aprobar. |

### Cómo se recorre

- **Entrada:** desde «Más cerca de lo que crees» del informe, o directamente.
- **A medida:** el motor elige los 2 o 3 temas que más importan al usuario y en los que está más lejos de otras posturas, y le ofrece historias y datos de quienes los ven de otra forma.
- **Sesiones cortas:** de 10 a 15 minutos, que terminan con una reflexión privada («lo que he entendido») y, si quiere, el termómetro de nuevo.
- **Privacidad:** las respuestas se quedan en el navegador, sin cuenta, y no se crea ningún perfil de empatía. La conversación guiada es la única parte que necesita un servidor y lleva su propio consentimiento (ver «Ética, privacidad y regulación»).

### Límites

- **Sin persuasión:** el módulo no muestra argumentos para cambiar la opinión del usuario ni mide si se modera; mide si entiende mejor.
- **Línea roja simétrica:** se excluyen los contenidos que deshumanizan a personas o grupos o justifican la violencia, en cualquier dirección. Las posturas legítimas de todo el espectro entran con el mismo cuidado.
- **Solo testimonios reales:** nada de historias inventadas por IA. Un personaje compuesto solo se usa marcado como «personaje ilustrativo».
- **Bienestar:** avisos ante contenidos duros y salida en cualquier momento.
- **Evaluación:** en el piloto, comparación con un grupo de control antes, después y a las dos semanas. Si en algún grupo aumenta la animadversión, el ejercicio responsable se revisa.

## Pieza 5 · Tu bolsillo

Responde a una pregunta legítima que casi nadie hace en voz alta: si votaras solo por tu interés, ¿qué candidatura te convendría? Estima cuánto ganaría o perdería cada año el hogar de la persona si cada candidatura aplicara su programa tal cual, y lo pone junto a su afinidad de valores sin decidir cuál de los dos criterios debe pesar más.

### Qué calcula

- **Saldo anual en euros por candidatura,** con su rango, frente a la ley vigente: impuestos (IRPF, ahorro, patrimonio, sucesiones y donaciones, IVA), cotizaciones, prestaciones y deducciones, precios regulados y ayudas de vivienda, energía, transporte, educación y cuidados.
- **Beneficios no monetarios que se pueden contar:** permisos, plazas de 0 a 3 años, plazos de acceso a servicios o vivienda.
- **Medidas que le afectan pero no se pueden cuantificar,** con su signo probable y la cita del programa.
- **Dos rankings y su cruce:** «solo por tu bolsillo» frente a la afinidad de valores, con dónde coinciden y dónde no, sin juzgar la diferencia.

### Cómo se calcula

1. **Base:** la ley vigente en 2026 en la comunidad autónoma de la persona. País Vasco y Navarra quedan fuera de la primera versión.
2. **Cada candidatura:** la base más sus medidas concretas, con los parámetros exactos del programa y su página.
3. **Tramos:** se calcula en el punto medio y en los extremos de cada tramo; con cifras exactas, el rango se estrecha.
4. **Programa tal cual:** sin efectos macroeconómicos ni de segunda ronda y sin suponer pactos.
5. **Sin IA en el cálculo:** la IA solo extrae las medidas en la fábrica (F21), con verificación cruzada; el motor es determinista (F22).

### Lo que el resultado dice siempre

- **Cuántas medidas de cada candidatura se han podido cuantificar,** para que un programa vago no parezca neutral.
- **Quién paga:** las medidas de financiación que declara cada programa y el hueco sin financiar que estima el manual.
- **Que un programa no es una ley:** depende de mayorías y pactos, con enlace a la simulación del manual.
- **Que el interés propio es un criterio legítimo entre otros,** sin corregirlo ni sermonear.

## Ética, privacidad y regulación

Criterio trata datos especialmente protegidos y, si usara IA para comparar a la persona con los partidos, entraría en una categoría regulada. Lo que sigue es un mapa de riesgos para validar con un abogado, no asesoramiento jurídico.

En uso personal y familiar, el RGPD y el Reglamento de IA no imponen obligaciones (ver Web y arquitectura). Lo que sigue rige si Criterio se abre al público.

### Normas que aplican (revisado el 22-oct-2026)

| Norma | Qué implica | Respuesta de diseño |
| --- | --- | --- |
| RGPD, artículo 9 | Las opiniones políticas son datos de categoría especial; tratarlas exige consentimiento explícito, específico por finalidad. | Cálculo en el navegador por defecto, sin cuenta ni almacenamiento. Consentimientos separados para guardar resultados y para investigación. Evaluación de impacto antes del lanzamiento. |
| AI Act, anexo III 8(b) | Las directrices preliminares de la Comisión incluyen como alto riesgo las aplicaciones de consejo de voto basadas en IA ([EPD](https://epd.eu/news-publications/intentionality-unlocked-the-european-commissions-guidelines-on-high-risk-ai-systems/)). Las obligaciones aplican desde el 2-dic-2027 ([Reglamento (UE) 2026/1744](https://www.euaiact.com/digital-omnibus-ai)) y las directrices definitivas se esperan para finales de 2026. | Motor sin IA. La IA solo propone cómo leer el texto libre, que la persona confirma, y redacta las secciones sobre su pensamiento; las secciones sobre candidaturas salen de plantillas fijas. Si en el futuro la IA entra en la comparación, se cumple el régimen de alto riesgo. |
| AI Act, artículo 50 | Obligaciones de transparencia en vigor: avisar cuando se interactúa con IA y marcar el contenido generado. | Aviso visible en el cuestionario y en el informe: «redactado con IA a partir de tus respuestas». |
| LOREG, encuestas | Prohibido publicar sondeos electorales en los cinco días previos a la votación. | Nunca se publican agregados de uso que puedan leerse como intención de voto, y menos en campaña. |
| Publicidad política (Reglamento 2024/900) | Las grandes plataformas no admiten anuncios políticos en la UE desde octubre de 2025, y la promoción pagada de contenido electoral tiene requisitos propios. | Difusión orgánica y con aliados. Ningún partido ni actor electoral financia ni promociona la herramienta. |
| RGPD, testimonios y conversación guiada | Los testimonios muestran opiniones políticas de personas identificables, y la conversación guiada empareja a desconocidos por su opinión política. | Consentimiento explícito y revocable; opción de anonimizar voz e imagen; solo mayores de edad verificados; moderación, denuncia y bloqueo; nada se guarda tras la conversación sin permiso. |

El Tribunal Constitucional anuló en 2019 la norma que permitía a los partidos recopilar datos sobre opiniones políticas ([STC 76/2019](https://www.civil-mercantil.com/node/8630)). La consecuencia de diseño es tajante: ningún dato de usuario llega nunca a un partido, ni siquiera agregado por zonas.

### Salvaguardas contra la manipulación

- **Todo público y versionado:** algoritmo, valores de cada opción y banco de preguntas, congelados antes de cada lanzamiento y con registro de cambios.
- **Auditoría externa:** un panel plural con al menos una persona experta de cada gran sensibilidad, y alianza con universidades.
- **Pruebas automáticas en cada versión:** votante aleatorio, perfiles sintéticos simétricos e intercambio de etiquetas en todos los textos generados, con métricas publicadas.
- **IA ciega a los partidos:** el codificador de texto libre no ve qué candidatura defiende cada opción.
- **Independencia:** sin dinero de partidos ni de organizaciones con agenda electoral, y con los financiadores publicados.
- **Sin empujones:** ni notificaciones de voto, ni recordatorios con un partido, ni segmentación de mensajes por perfil.
- **Empatía sin persuasión:** la Pieza 4 se evalúa por si mejora la comprensión, nunca por si mueve posiciones; si las moviera, se revisa.

### Neutralidad sin equidistancia

Criterio mide posiciones, no califica su calidad. La evaluación de coste, viabilidad y evidencia vive en el manual, enlazada desde cada tema, con su propio protocolo de neutralidad. Así la afinidad depende solo de lo que la persona piensa, y la calidad de las propuestas queda a un clic.

### Cuidado de la persona

- **Solo lo necesario:** cada dato de contexto justifica para qué se pide.
- **Mayoría de edad:** la versión con contexto personal es para mayores de edad; una versión educativa sin datos personales queda como decisión abierta.
- **Tono:** el termómetro y el origen familiar pueden tocar fibras; el lenguaje evita juicios y siempre deja saltar la pregunta.

## Plan de creación

![hoja de ruta de la fase 2 · 6 fases y un frente en paralelo, 12 semanas](img/hoja-de-ruta.png)

Son unas doce semanas desde que el manual final está cerrado. El mapa y el banco de preguntas se solapan una semana, y el piloto no empieza hasta que el prototipo pasa sus pruebas de control. La Pieza 4 avanza en paralelo desde la semana 2, porque reunir testimonios lleva tiempo, y se evalúa en el mismo piloto. Los prompts de cada fase están en Prompts fase 2.

Este plan de doce semanas es para la versión completa. La versión mínima para la familia, lista el 27-nov, tiene su propio calendario en Web y arquitectura.

| Fase | Qué se hace | Prompts | Puerta de salida |
| --- | --- | --- | --- |
| 0 · Paquete de datos (S1) | Consolidar los datos del manual final en el esquema común y revisar huecos y fuentes rotas. | El paquete del manual v1.2 | Esquema completo, fuentes abiertas y versión congelada. |
| 1 · Mapa (S2–S3) | Validar las dimensiones, posicionar las candidaturas con tres fuentes, calcular márgenes y la matriz de puentes, e invitar a las candidaturas a revisar su ficha. | F1, F2 | Acuerdo alto entre codificadores (alfa de Krippendorff de 0,8 o más por dimensión) y revisión del panel plural. |
| 2 · Banco de preguntas (S3–S5) | Redactar unas 120 preguntas, auditarlas, diseñar el módulo de contexto y hacer entre 12 y 15 entrevistas cognitivas con perfiles diversos. | F3, F4, F5, F13 | Cada pregunta supera el intercambio de etiquetas y se entiende en las entrevistas. |
| 3 · Prototipo (S5–S7) | Construir la web con el motor determinista, el codificador de texto libre y el redactor del informe. | F6, F7, F8, F10 | Votante aleatorio sin sesgo sistemático e informes simétricos en las pruebas automáticas. |
| E · Empatía (S2–S9, en paralelo) | Diseñar los ejercicios, reunir entre 30 y 40 testimonios equilibrados, construir los hogares tipo con datos del INE y preparar los contenidos de percepción; evaluarlo en el piloto con grupo de control. | F15–F20 | Biblioteca equilibrada por eje y polo y revisada por el panel; en el piloto, menos animadversión sin efectos contrarios en ningún grupo. |
| 4 · Piloto (S8–S10) | Panel en línea de 400 a 600 personas con cuotas, con una submuestra que repite a las dos semanas; calibrar preguntas y versión exprés; contraste con perfiles sintéticos. | F9, F14 | Fiabilidad test-retest de 0,7 o más por dimensión y comprensión del informe. Los perfiles sintéticos ayudan a depurar, pero nunca sustituyen al piloto. |
| 5 · Legal y lanzamiento suave (S10–S12) | Evaluación de impacto, dictamen sobre el AI Act, política de privacidad, panel de auditoría y lanzamiento con aliados. | F11 | Visto bueno legal y del panel, y métricas de neutralidad publicadas. |

Equipo mínimo: una persona de producto, un desarrollador que trabaje con Claude Code, un politólogo con formación en métodos, un abogado de protección de datos para momentos puntuales, un panel plural de cuatro a seis personas para revisar el mapa y las preguntas y, para la Pieza 4, una persona con experiencia en periodismo documental o historia oral y un psicólogo social.

## Decisiones abiertas para la fase 2

Ninguna afecta al manual; se deciden al arrancar la fase 2.

1. **Nombre y marca.** «Criterio» es nombre de trabajo.
2. **Forma jurídica y financiación:** asociación o fundación, proyecto universitario o empresa social, y quién la financia.
3. **Alcance:** solo elecciones generales o también municipales y autonómicas de mayo de 2027, que exigen mapas por territorio.
4. **Lenguas:** castellano primero; catalán, euskera, gallego y valenciano después.
5. **Socios:** universidad para el método, organizaciones cívicas para la difusión, y si se invita a los partidos a responder el banco.
6. **Plataforma:** web propia desde el inicio o prototipo como artifact de Claude para validar antes de invertir.
7. **Nivel de IA en el lanzamiento:** con IA en el texto libre y el informe, o solo plantillas hasta tener el dictamen legal.
8. **Orden del informe:** recomiendo mostrar primero el perfil propio y el ranking después, para que la persona se lea a sí misma antes de compararse; falta validarlo en el piloto.
9. **Investigación:** si se ofrece donar respuestas anónimas y con qué socio académico.
10. **Versión educativa** para institutos, sin datos personales.
11. **Conversación guiada:** en la primera versión o en una segunda, y si se hace con un socio con experiencia, como My Country Talks u organizaciones españolas de diálogo.
12. **Testimonios:** vídeo, audio o texto; si se compensa a quienes participan; y quién selecciona y edita para garantizar el equilibrio.

Decididos el 20-nov-2026: plazo, usuarios, privacidad y alcance de la web familiar (ver Web y arquitectura).

## Fuentes

Consultadas el 22-oct-2026.

- [Atlas de la polarización en España 2025, More in Common](https://www.moreincommon.com/media/fiiclx3k/atlas-de-la-polarizacio-n-2025-more-in-common-espan-a.pdf)
- [Rojo-Martínez (2025), «¿Demasiado lejos? Cómo la polarización mal percibida alimenta la polarización afectiva en España», *Papers*](https://papers.uab.cat/article/view/v110-n3-rojo-martinez)
- [Voelkel y otros (2024), megaestudio en *Science*, resumen de Stanford](https://sociology.stanford.edu/scalable-interventions-reduce-polarization-support-partisan-violence-and-anti-democratic-attitudes)
- [Louwerse y Rosema (2014), *Acta Politica*](https://www.tomlouwerse.nl/publications/2014-louwerse-rosema-actapolitica/)
- [Rosema y Louwerse (2016), *Policy & Internet*](https://www.tomlouwerse.nl/publications/2016-rosema-louwerse-pi/)
- [Berdoz y otros (2025), robustez de las aplicaciones de consejo de voto](https://arxiv.org/abs/2505.13329)
- [Smartvote, metodología del smartspider](https://backend.smartvote.ch/en/smartspider)
- [Pew Research Center, cómo se construye la tipología política](https://www.pewresearch.org/politics/2017/10/24/appendix-2-about-the-political-typology-2/)
- [Decidir23J, UOC y UPF (2023)](https://www.energias-renovables.com/panorama/decidir23j-la-herramienta-que-buscara-el-partido-20230714)
- [Rozado (2024), preferencias políticas de los LLM, *PLOS ONE*](https://techxplore.com/news/2024-07-analysis-reveals-major-source-llms.html)
- [EPD (2026), análisis de las directrices de la Comisión sobre alto riesgo](https://epd.eu/news-publications/intentionality-unlocked-the-european-commissions-guidelines-on-high-risk-ai-systems/)
- [Reglamento (UE) 2026/1744, Ómnibus digital sobre IA](https://www.euaiact.com/digital-omnibus-ai)
- [Tribunal Constitucional, STC 76/2019 sobre el artículo 58 bis.1 de la LOREG, resumen de CEF](https://www.civil-mercantil.com/node/8630)
- [Kalla y Broockman, «Which Narrative Strategies Durably Reduce Prejudice?», *American Journal of Political Science*](https://isps.yale.edu/research/publications/isps21-45)
- [Simas, Clifford y Kirkland (2020), «How Empathic Concern Fuels Political Polarization», *APSR*](https://www.cambridge.org/core/journals/american-political-science-review/article/how-empathic-concern-fuels-political-polarization/8115DB5BDE548FF6AB04DA661F83785E)
- [Bail y otros (2018), exposición a opiniones contrarias en redes sociales, *PNAS*](https://hub.hku.hk/handle/10722/307245)
- [Moore-Berg y otros (2020), metapercepciones exageradas, *PNAS*, resumen de PsyPost](https://www.psypost.org/both-democrats-and-republicans-think-the-opposite-party-has-stronger-negative-feelings-about-them-than-they-actually-do/)
- [Ahler y Sood, «The Parties in Our Heads»](https://gsood.com/research/papers/partisanComposition.pdf)
- [Crespo, Mora y Rojo (2024), «Percepciones erróneas y polarización afectiva: evidencias desde España», *RIS*](https://portalinvestigacion.um.es/documentos/67b59c466e765f0ccc69d3a3)
- [Fang, Heuser y Stötzer (2025), conversaciones de Deutschland spricht, *Journal of Public Economics*](https://www.inet.ox.ac.uk/publications/how-in-person-conversations-shape-political-polarization-quasi-experimental-evidence-from-a-nationwide-initiative)
- [My Country Talks, impacto](https://www.mycountrytalks.org/events/impact)
- [Argyle y otros (2023), IA en conversaciones políticas, *PNAS*, resumen de Tech Xplore](https://techxplore.com/news/2023-10-ai-powered-chat-elevates-online-conversation.pdf)
- [Tessler y otros (2024), la Habermas Machine, *Science*, resumen de MIT Technology Review](https://www.technologyreview.com/2024/10/17/1105810/ai-could-help-people-find-common-ground-during-deliberations/)
- [Pew Research Center (2026), «Can AI Stand In for Human Survey-Takers? Not Really»](https://www.pewresearch.org/data-labs/2026/09/30/can-ai-stand-in-for-human-survey-takers-not-really/)

Referencias clásicas: Fromm, *El miedo a la libertad* (1941); Cohen, «Party over policy», *Journal of Personality and Social Psychology* (2003); Mason, *Uncivil Agreement* (2018); Tajfel y Turner, teoría de la identidad social (1979).
