# Entenderse · Especificación de producto v2

Versión 2.0 · 1-dic-2026 · Dirección de producto y técnica: Claude · Estado: borrador para revisión cruzada

Este documento pone al día el plan de octubre (`base/plan-criterio.md`) con el encargo de lanzamiento (`base/semilla/PROMPT-claude-code.md`) y las decisiones de la entrevista del 1-dic (`coord/DECISIONES.md`). Orden de precedencia si algo choca: DECISIONES.md, este documento, el plan de octubre. Lo legal está en `spec/legal.md` y la donación y el panel, en `spec/datos-publicos.md`.

## 1. Qué es y qué no es

Entenderse (entender.se, con entenderse.es redirigiendo) es una web pública y gratuita que ayuda a las personas en España a entender su propio pensamiento político y el de quienes piensan distinto. Se recorre de lo concreto a lo abstracto. La persona:

1. Responde casos cotidianos.
2. Ve su perfil en un mapa de ejes.
3. Lee un informe que pone palabras a su criterio.
4. Al final, se compara con las candidaturas, primero a ciegas.
5. Dedica un rato a entender, con datos y voces reales, a quien ve las cosas de otra forma.

No es un consejo de voto, ni un sondeo, ni una red social. Tampoco es un medio que opina ni una herramienta de ningún partido. No empuja a nadie hacia ningún punto del mapa: una posición radical y coherente se describe con la misma precisión que una moderada.

## 2. Principios y cómo se comprueban

| Principio | Regla operativa | Cómo se comprueba |
| --- | --- | --- |
| Acercar a las personas, no a los partidos | Los partidos solo aparecen al final y como referencia. Ningún texto los valora. Mismo molde para todos. | Intercambio de etiquetas en todas las plantillas (F9) y revisión del panel plural. |
| De lo concreto a lo abstracto | Orden fijo: casos, mapa, informe, comparación a ciegas, revelado. | Prueba e2e del recorrido. |
| Ideas, no identidad | Ningún caso ni opción lleva siglas, líderes, lemas ni palabras bandera. Ningún botón ni título usa palabras que coincidan con nombres o lemas de partidos (D-022). | Comprobación automática con una lista de términos vetados y auditoría adversarial (F4). |
| Empatía es comprensión, no persuasión | Solo datos y voces reales. Ninguna IA habla como votante. Nada de mensajes de élites políticas. Se mide si se entiende al otro, nunca si cambia la opinión. | Revisión de contenidos y reglas del redactor de IA, con pruebas. |
| Neutralidad simétrica | Mismo trato, extensión y cuidado para todas las sensibilidades. Ninguna recomendación de voto. | Perfiles espejo (F9), recuento de extensión y tono por polo y panel plural. |
| Lo calculable se calcula | Motor determinista, público y versionado. La IA redacta o explica, va marcada y nunca decide afinidades. | `npm run limites`, pruebas de control del motor (F7) y la IA sin acceso a partidos. |
| Privacidad | Resultados en el dispositivo, sin cuenta. Solo salen datos con consentimiento explícito y separado: para el informe con IA y, cuando se abra, para la donación. | Prueba e2e que vigila la red: ninguna petición con respuestas sin consentimiento. |
| Más allá del 29-N | Útil durante la legislatura que empieza y en las próximas elecciones. | Ciclo mensual de mantenimiento (§9). |

Se mantienen del plan de octubre: autonomía y no moderación, incertidumbre visible («no hay un partido tuyo» si hay empate), el disenso con el propio bando como criterio y no como incoherencia, y la regla de que el contexto personal nunca mueve la posición calculada.

## 3. Qué cambia respecto al plan de octubre

| Tema | Plan de octubre | Ahora | Decisión |
| --- | --- | --- | --- |
| Uso | Personal y familiar | Público, con dominio propio | D-001 |
| Nombre | «Criterio» | **Entenderse**: entender.se y entenderse.es | D-011 |
| IA | Tres usos acotados; el encargo pedía plantillas por defecto | Informes de criterio y de empatía redactados por una IA potente, como pieza central, con plantillas de respaldo. Nunca en la comparación. | D-013 |
| Comparación | Ranking de afinidad | Comparación a ciegas («Propuesta A, B…») con revelado de siglas, márgenes y empates | Encargo |
| Estadísticas | Donación para investigación (abierta) | «Lo que piensa España»; la donación se abre después del lanzamiento, con dictamen | D-002, D-015 |
| Forma jurídica | Abierta | A título personal en la beta; asociación antes del lanzamiento | D-004 |
| Plazo | 12 semanas | Beta el 15-ene-2027 y lanzamiento el 1-mar-2027 | D-007 |
| Mayo de 2027 | Abierto | Temas y empatía sí; candidaturas locales y autonómicas no | D-008 |
| Lenguas | Castellano primero | Multilingüe desde el día 1; traducciones después del lanzamiento | D-009 |
| Piezas en el lanzamiento | Cinco piezas | Núcleo + empatía con datos + «Lo que piensa España» sin datos reales | D-012, D-015 |
| Conversación guiada | En la pieza 4 | Fuera. Después del lanzamiento, Mesa compartida sin servidor | D-012 |
| Tu bolsillo | Pieza 5 | Después del lanzamiento | D-012 |
| Testimonios | 30–40 en la pieza 4 | Después del lanzamiento; el protocolo se prepara ya | D-012 |
| Posiciones de partidos | Del manual | Del manual, marcadas como codificación hecha por IA y validadas por un politólogo antes de publicarse | D-017 |
| Piloto | 400–600 personas con cuotas | Beta de 20–50 personas. La calibración psicométrica (F14) espera a tener datos donados o un piloto propio | D-007 |
| Alojamiento | Estática gratuita | Cloudflare: Pages, Access y Workers | D-019 |

## 4. Para quién y en qué momentos

- **Público:** personas adultas en España, de cualquier sensibilidad y con cualquier interés por la política. Lectura fácil: se entiende con la ESO terminada.
- **Edad:** el recorrido local no pide edad. El informe con IA y la donación exigen declarar 18 años o más; la edad mínima la confirma el abogado (`spec/legal.md`).
- **Momentos de uso:**
  - La legislatura que empieza tras el 29-N, con casos, mapa, empatía y posiciones que se actualizan con las votaciones.
  - Las municipales y autonómicas del 23-may-2027: sirven los temas y la empatía. La comparación sigue siendo con las candidaturas estatales, con aviso claro, y no se publica ningún dato agregado durante la congelación electoral (`spec/datos-publicos.md` §9; en 2027, del 18 al 23-may) (D-008).
  - Las próximas generales, con banco, motor y posiciones congelados desde la convocatoria (§9).

## 5. El recorrido completo

1. **Llegada.** Qué es y qué no es, quién lo hace, dónde se guardan los datos y cuánto dura (exprés unos 10 minutos; completo unos 25).
2. **Casos.** Cada tarjeta trae una escena cotidiana y 4 o 5 opciones en orden aleatorio, cada una con su mejor razón y su precio («…, aunque…»). Además:
   - «Lo diría de otra forma»: texto libre que se queda en el dispositivo. La persona indica a qué opción se parece; si ha activado la IA, esta lo propone y la persona confirma o corrige.
   - «No lo tengo claro», que cuenta como dato, y «Saltar».
   - Cada respuesta se guarda al momento y se puede seguir otro día.
3. **Tu situación (opcional, en el dispositivo).** Solo lo que sitúa los casos en tu vida: por ejemplo, si vives de alquiler, la pregunta de vivienda te llega como inquilino y después la ves desde el otro lado. Nunca mueve tu posición calculada. Las variantes de un caso comparten el mismo ID de caso y de opción, y la variante que viste nunca sale del dispositivo. Prohibidas las frases del tipo «la gente como tú suele votar X».
4. **Importancia.** Repartes el peso entre bloques de temas.
5. **Tu mapa.** Una tira por eje con tu punto y tu margen, y la marca de fiabilidad del eje. Un resumen en dos ejes con el aviso de que comprime. Aquí los partidos aún no aparecen.
6. **Tu informe de criterio.** Lo redacta la IA, marcada como tal, o las plantillas si no hay IA (§7). Incluye tu pensamiento en una frase, lo que te define, tus temas abiertos y preguntas para seguir pensando.
7. **Comparación a ciegas.** Propuestas A, B, C… sin siglas, con coincidencias y diferencias tema a tema, margen, cobertura y empates. Si hay empate, se dice: no hay un partido tuyo. Botón para revelar las siglas, una a una o todas.
8. **Empatía.** Eliges un tema o te proponemos los dos o tres en los que estás más lejos de otras posturas. Hay dos ejercicios:
   - «Lo que creemos del otro»: estimas cómo es y qué piensa quien vota distinto, y lo comparas con datos reales.
   - «Argumenta como el otro»: eliges o escribes la razón que daría alguien con la postura contraria y la comparas con las razones reales de esas personas.

   Cierra con el informe de empatía, que redacta la IA solo con datos reales (§7), y una reflexión privada.
9. **Guardar y salir.** Copia en archivo (con contraseña opcional), versión imprimible o PDF y borrado total que borra de verdad.
10. **Aportar mis respuestas (cuando se abra, D-015).** Una sola pantalla al final que dice exactamente qué se envía y qué no. «Aportar mis respuestas» y «No, gracias» tienen el mismo peso visual. Un contador de personas que han aportado enlaza al panel (`spec/datos-publicos.md`).

**Qué sale del dispositivo**

| Momento | Qué sale | Con qué |
| --- | --- | --- |
| Recorrido sin IA | Nada | — |
| Informe con IA | Textos de los casos, opciones elegidas, palabras libres confirmadas, posición y margen por eje e importancias. Nunca el contexto personal, salvo que la persona lo pida, ni nada de partidos. | Consentimiento explícito y separado. Nuestro servidor no guarda nada (registros desactivados). El proveedor de IA conserva los datos hasta 30 días, salvo retención cero o Claude en la UE (P-018). No se abre a testers sin dictamen (`spec/legal.md` §1) |
| Donación (después del lanzamiento) | Respuestas cerradas aleatorizadas y contexto en tramos gruesos; ni IP ni texto libre | Consentimiento explícito y separado; relé que retira la IP (`spec/datos-publicos.md`) |

## 6. Las piezas

### 6.1 Banco de casos

- **Reglas de redacción del plan (F3):**
  - escenas y no lemas;
  - un solo asunto;
  - cada opción en su versión más fuerte y con su precio;
  - opciones de longitud parecida (±20 % de palabras) y en orden aleatorio;
  - perspectivas cruzadas, con preguntas hermanas;
  - lectura fácil (frases de menos de 25 palabras);
  - en cada eje, la mitad de las escenas favorece intuitivamente a un polo y la otra mitad al otro.
- **Prueba de intercambio de etiquetas:** cada caso se lee cambiando el bando que defiende cada opción; si cambia el juicio sobre la redacción, hay sesgo.
- **Trazabilidad:** cada caso enlaza con los enunciados documentados que lo anclan (AF### del banco de 240 del manual o enunciados nuevos sacados de votaciones) para que la posición de cada partido sea comprobable. Cada opción tiene un valor de −2 a +2 en su eje y, si procede, en otro eje con su peso.
- **Olas:**
  - Ola 1, de 40 a 60 casos, que revisa Guille antes de congelarla (puerta 3, objetivo 22-dic).
  - Versión exprés de unos 20 casos, con al menos dos por eje. Es un conjunto fijo, no adaptativo como proponía el plan de octubre: si las preguntas dependieran de las respuestas, saber qué preguntas vio alguien revelaría sus respuestas aunque lleven ruido, y la donación tendría que enviar todo el banco, con mucho más error (`spec/datos-publicos.md` §4.1).
  - Ola 2, hasta unos 120, durante la beta.
  - El banco se congela antes del lanzamiento como banco v1.0, con registro de cambios.
- **Herencia del 29-N:** los 40 enunciados del test y sus opciones razonadas sirven de anclas y de fuente de posiciones. Las escenas son nuevas. Lecciones que se aplican: un vacío no es un 0, una abstención es una postura desconocida, el voto histórico vale como mucho ±1 y un enunciado con contrapartida («aunque…») exige pruebas de que la lista la acepta (el paquete del manual está en el repo privado `entenderse-fuentes`, D-025).

### 6.2 Mapa y motor

- **Ejes:** los diez del codebook v1 (D01 Economía y mercado; D02 Impuestos y redistribución; D03 Estado del bienestar; D04 Inmigración; D05 Valores sociales; D06 Seguridad y libertades; D07 Modelo territorial; D08 Europa y mundo; D09 Medio ambiente y energía; D10 Instituciones y contrapesos) y D11 como eje en pruebas (§10). El signo es una convención y nunca se muestra. En el codebook heredado, el +2 coincide casi siempre con el polo que en España se asocia a la izquierda. Por eso:
  - en pantalla, la mitad de los ejes va con cada orientación, o se sortea por persona;
  - las etiquetas de los polos siguen el mismo molde y no usan palabras de bloque (ni «progresista» ni «conservador» como etiqueta);
  - los dos ejes del resumen 2D se eligen con un criterio documentado en `spec/metodo.md` y revisado por el panel (C-201).
- **Posición de la persona:** media ponderada de sus respuestas en cada eje, con intervalo del 90 % por remuestreo de casos (semilla fija). Con menos de dos respuestas en un eje, no se informa.
- **Fiabilidad del eje para comparar:** el mapa distingue los ejes «para conocerte» de los ejes «comparables con partidos». Al cierre del manual del 29-N solo D04, D06 y D07 eran comparables, y de forma exploratoria (α útil 0,728, 0,833 y 1,000 con pocos pares, p. 155). El banco nuevo y la validación humana deben ampliar esa lista; la regla de aptitud se publica en `spec/metodo.md` (tareas C-102 y C-201).
- **Comparación (método principal):**
  - **Base común:** solo cuentan los casos con respuesta de la persona y posición documentada de la candidatura.
  - **Distancia:** media de la distancia absoluta dentro de cada tema, ponderada por la importancia, en una escala de 0 a 4 que se presenta como porcentaje de coincidencia.
  - **Incertidumbre:** intervalo por remuestreo de casos.
  - **Cobertura mínima:** como en el manual, tres casos por eje en tres ejes comparables.
  - **Contraste y empates:** el cálculo se repite con distancia euclídea por ejes y con porcentaje simple de acuerdos. Si el primer puesto cambia entre métodos o los intervalos se solapan, se declara empate.
- **Pruebas de control obligatorias (F7):**
  - Votante aleatorio, con 100.000 perfiles: frecuencia publicada y explicada.
  - Persona que no tiene nada claro: no recibe comparación.
  - Autoafinidad: cada candidatura sale primera con sus propias respuestas.
  - Simetría: invertir las respuestas invierte el perfil.
  - Pruebas unitarias con valores calculados a mano.

### 6.3 Informe de criterio

| Sección | Quién la escribe |
| --- | --- |
| Tu pensamiento en una frase («Defiendes…, te importa… y no quieres…», mismo molde para cualquier perfil) | IA (o plantilla) |
| Lo que te define: posiciones firmes e importantes, con tus razones y tus palabras | IA (o plantilla) |
| Tus temas abiertos | IA (o plantilla) |
| Para seguir pensando: tres preguntas para escuchar, no para ganar una discusión | IA (o plantilla) |
| Tu mapa | Motor |
| Tu comparación a ciegas, tu criterio propio (dónde te separas de la propuesta más cercana) y tus coincidencias con las más lejanas | Plantillas fijas: nunca la IA |
| Cómo leer este informe: método, límites, fuentes y fechas | Plantilla |

Lenguaje: describe y no prescribe; números con margen; sin «moderado», «radical» ni «extremo»; perfiles de referencia y nunca pertenencias; lectura fácil. La tarjeta para compartir enseña el perfil de ejes y los puentes, nunca la comparación con partidos.

### 6.4 Comparación a ciegas

- **Con quién:** las candidaturas de referencia de la legislatura que empieza. La propuesta por defecto son las que obtuvieron escaño el 29-N, más las que se presentaron en la provincia de la persona si esta la indica. Hace falta el resultado oficial con fuente (tarea C-104) y la decisión de Guille (P-009).
- **A ciegas:**
  - Cada persona recibe letras asignadas al azar, que quedan fijas para ella.
  - Las tarjetas enseñan coincidencias y diferencias tema a tema, la cobertura (en cuántos casos hay posición documentada), el margen y los empates.
  - El orden por coincidencia va con su intervalo; nunca hay un «ganador».
- **Revelado:** de una en una o todas a la vez; revelar no registra nada. Tras revelar, cada sigla enlaza a la ficha con las fuentes de cada posición.
- **Declarado y votado:** cuando haya votaciones suficientes de la nueva legislatura, interruptor entre lo que dicen los programas y lo que votan (§9).
- **Calidad de los datos:**
  - Las posiciones heredadas del manual las codificaron IAs (manual A con Claude, B con Codex, síntesis con Codex). Se marcan así y no se publican sin la validación de un politólogo (D-017).
  - Cobertura desigual: en el test del 29-N, la candidatura con más cobertura tenía 32 posiciones de 40 y la que menos, 2. Una candidatura por debajo del mínimo de cobertura no recibe porcentaje: se dice por qué.
  - En la beta privada, las posiciones sin validar se enseñan marcadas como pendientes de validación (P-022).

### 6.5 Empatía con datos (lanzamiento)

- **Fuentes:** solo datos reales, con fuente y fecha: microdatos y estudios del CIS, More in Common y opiniones por grupo del paquete del 29-N (`opiniones_votantes.csv` mezcla recuerdo de voto de 2023 e intención de 2026; se usa con esa advertencia).
- **«Lo que creemos del otro»:** composición real de cada electorado y lo que piensa de verdad en los temas del banco, comparados con lo que la persona estimaba (F18). Se corrige en todas las direcciones, con cuidado especial donde el error es mayor.
- **«Argumenta como el otro»:** razones más frecuentes de cada postura en palabras de quienes la sostienen, validadas por el panel. Mide comprensión, no acuerdo.
- **Informe de empatía (IA):** explica qué vive, teme y valora quien piensa distinto en los temas elegidos, citando los datos que recibe. Nunca habla como votante, no inventa voces ni cifras y no intenta convencer.
- **Personalización:** el motor elige los dos o tres temas que más importan a la persona y en los que está más lejos de otras posturas.
- **Bienestar:** avisos ante contenidos duros y salida en cualquier momento. Línea roja simétrica: fuera los contenidos que deshumanizan o justifican la violencia, en cualquier dirección.

### 6.6 Lo que piensa España

Panel público de medias y distribuciones de las opiniones y del contexto de quienes aporten sus respuestas, agrupadas y con umbral. Nunca recoge el voto ni publica afinidades por partido, y se congela en los cinco días previos a cualquier elección. Se construye con datos sintéticos después de la beta y solo en el entorno privado: ni panel ni simulación en público hasta el dictamen (P-014). No recoge datos reales hasta el dictamen escrito del abogado (D-015). Diseño completo en `spec/datos-publicos.md`.

### 6.7 Después del lanzamiento

- **Mesa compartida:** dos personas comparan sus respuestas sin servidor. Una genera un enlace cuyo fragmento (`#…`, que el navegador no envía) lleva sus respuestas cifradas. La otra lo abre y compara en su dispositivo. Se ven coincidencias y diferencias tema a tema y tres preguntas para escucharse. Aviso claro de que el enlace contiene opiniones políticas.
- **Tu bolsillo:** el cálculo de F21 y F22 con los parámetros fiscales vigentes y las medidas de la legislatura o de los programas de las siguientes elecciones.
- **Testimonios:** entre 30 y 40 historias reales con consentimiento, equilibradas por eje, polo, edad, territorio, clase y origen (protocolo F16, que se prepara ya).
- **Traducciones** al catalán o valenciano, al euskera y al gallego (D-009).
- **Ediciones territoriales**, si se decide.

## 7. La IA en Entenderse

| Uso permitido | Qué recibe | Qué devuelve |
| --- | --- | --- |
| Redactor del informe de criterio | La salida del motor sobre la persona: casos, opciones elegidas, palabras confirmadas, posición, margen e importancias | Las cuatro secciones personales (§6.3), en JSON validado |
| Redactor del informe de empatía | Los temas elegidos, la postura de la persona y los datos reales de esos temas (cifras con fuente) | Explicación de lo que vive, teme y valora quien piensa distinto, citando los datos |
| Lector del texto libre | La pregunta del caso, sus opciones en el orden de su escala (sin valores ni ids, con el sentido sorteado) y el texto de la persona, sin ninguna referencia a partidos | Propuesta de opción o punto intermedio con su cita; la persona confirma (F6) |

- **Prohibido:** ver partidos, siglas, candidaturas, la comparación o las afinidades; aconsejar el voto (se niega de forma explícita); hablar como votante; inventar datos, voces o testimonios; intentar convencer; usar adjetivos valorativos sobre la persona.
- **Modelo:** el más capaz disponible por API (hoy, Claude Opus 5.5), con la versión fijada en cada lanzamiento. Los prompts viven versionados en `ia/prompts/`, con sus pruebas.
- **Servidor:** un Worker de Cloudflare guarda la clave y aplica un tope de gasto (diario y mensual). No guarda nada:
  - sus registros se desactivan (`observability.enabled = false`, que no viene por defecto);
  - no hay `console.log` de contenido;
  - no recibe el correo del token de Access.
  
  Si se agota el tope o falla la IA, salen las plantillas y se avisa.
- **Proveedor:** la API de Anthropic conserva entradas y salidas hasta 30 días, salvo acuerdo de retención cero; la alternativa es Claude en la UE con Amazon Bedrock. El adaptador admite las dos vías y Guille elige con el abogado (P-018).
- **Consentimiento y marca:** se pide antes del primer uso, separado de todo lo demás. Cada bloque generado lleva la marca visible «Redactado con IA a partir de tus respuestas» (art. 50.1 del Reglamento de IA), una marca legible por máquina en la página y en las exportaciones (art. 50.2) y un enlace a cómo se hace. Se avisa de que la IA puede equivocarse.
- **Evaluación antes de la beta (F9 adaptado):**
  - 500 pares de perfiles espejo, comparando extensión, tono, adjetivos valorativos y matices en cada par;
  - intercambio de etiquetas;
  - comprobación automática de que no aparece ningún partido ni consejo de voto;
  - lectura del panel plural sobre una muestra.
- **Usos de Guille:** sus pruebas personales con su propia cuenta de Claude. A terceros, la IA solo llega por API con tope (D-013 y D-016). El coste por informe y el tope de la beta los estima la tarea C-105 (`spec/ia.md`).
- **Encaje legal:**
  - **Reglamento de IA:** la IA queda fuera de la comparación para no convertir la web en una aplicación de consejo de voto con IA (anexo III 8(b), desde el 2-dic-2027). Aun así, la Comisión podría evaluar la web como un todo (borrador de directrices, ap. 75).
  - **LOPDGDD, el riesgo mayor:** si el abogado entiende que el informe sirve para «identificar la ideología» (art. 9.1), el consentimiento no basta. Quedarían los planes B de `spec/legal.md` §3.2: solo plantillas, IA en el dispositivo o «llévatelo a tu asistente».
  - **Hasta el dictamen,** ninguna respuesta real de otra persona sale hacia una API de IA.

## 8. Datos, fuentes y método

- **Capas:**
  - `fuentes/`: originales con su SHA-256 y su procedencia.
  - `data/`: JSON versionado y validado contra `data/schemas/`.
  - `factory/`: scripts reproducibles que pasan de unas a otras.
  - Ningún dato se edita a mano en `data/`.
- **Hechos actuales:** siempre con fuente abierta y fecha de consulta, nunca de memoria.
- **Del paquete del 29-N se usan:** posiciones, enunciados, ejes, fiabilidad, coincidencias, votaciones de la XV Legislatura, opiniones de votantes, indicadores, retos 2027–2031 y medidas con coste.
- **No se usan en la web:**
  - sondeos, simulaciones de escaños y probabilidades de mayoría o de escaño por persona;
  - notas de calidad de programas, retos o personas;
  - verificación de campaña con denominadores desiguales;
  - rankings de medios;
  - expedientes judiciales y datos personales de candidatos.
  
  Se conservan como archivo en el repo privado `entenderse-fuentes` (D-025), nunca en el público.
- **Codificación con IA y validación humana:** cualquier posición o texto que produzca una IA en la fábrica queda marcado hasta que lo valida una persona: el politólogo para las posiciones y el panel plural para los casos y los textos. La procedencia se publica.
- **Método publicado:** `spec/metodo.md` (C-102 y C-201) recoge el motor, la regla de aptitud de los ejes y los resultados de las pruebas de control. Todo cambio del motor o del banco sube de versión y entra en el registro de cambios público.

## 9. Mantenimiento tras el 29-N

- **Ciclo mensual:**
  1. Votaciones nuevas del Congreso (datos abiertos) y cambios de oferta política.
  2. Posiciones reveladas recalculadas con los scripts (F12), sin edición a mano.
  3. Pruebas de F7 y F9.
  4. Nota pública de cambios.
- **Declarado frente a votado:** las posiciones declaradas vienen de los programas del 29-N; las reveladas, de las votaciones de la nueva legislatura. Se presentan por separado y se puede alternar entre ellas.
- **Congelación preelectoral:** desde la publicación de cualquier convocatoria electoral que afecte a la comparación, el banco, el motor y las posiciones quedan congelados hasta el día de la votación. Solo se corrigen errores, con nota pública. Desde las 0:00 de cinco días antes hasta las 0:00 del día siguiente a la votación no se publica ni se actualiza ningún dato agregado (`spec/datos-publicos.md` §9).
- **Si se repiten las generales:** con las Cortes constituidas el 23-dic, no sería antes de abril o mayo de 2027. Se aplica la congelación y lo que diga el abogado sobre la comparación durante la campaña (`spec/legal.md`).
- **Próximas generales:** se invita a las candidaturas a revisar su ficha y a responder el banco con una justificación, y se publican las discrepancias, como en Wahl-O-Mat o Smartvote.

## 10. ¿Un eje de Tecnología, IA y trabajo?

**Decisión por defecto (revisable en la puerta 3): sí, como D11 en pruebas.** Entra en el mapa personal y en la empatía, pero queda fuera de la comparación con partidos hasta tener posiciones documentadas con fiabilidad suficiente.

- **A favor:**
  - Es un tema saliente y de futuro, y activa poco la identidad partidista.
  - Sirve durante toda la legislatura.
  - El manual ya trata la digitalización y la IA como tema propio (T14).
- **En contra:**
  - Los programas apenas toman posición. En el test del 29-N, ninguna de las 20 listas tenía postura sobre la auditoría de algoritmos (pregunta 37), así que hoy no se puede comparar.
  - Puede solaparse con D01 (mercado e intervención).
- **Polos provisionales:**
  - −2: proteger primero, regulando antes de adoptar, aunque se frene la innovación.
  - +2: adoptar primero e ir adaptando, aunque haya costes de transición.
- **Validación:** con las respuestas de la beta y, después, con los datos donados. Si se mueve junto a D01, se fusiona.

## 11. Privacidad y seguridad

- **Datos en el dispositivo:** IndexedDB, sin cuenta ni cookies de seguimiento. Guardar las propias respuestas en el dispositivo está exento de consentimiento de cookies, pero se informa igual.
- **Sin terceros en el navegador:** ni scripts, ni fuentes, ni analítica de terceros, y política de seguridad de contenidos estricta. Todo se sirve desde el propio dominio.
- **Copia y borrado:** copia en archivo cifrada con WebCrypto si la persona pone contraseña, y borrado total verificable.
- **Contadores agregados sin identificadores** en el servidor, solo si Guille los aprueba (P-017), conforme a la guía de medición de audiencia de la AEPD.
- **Secretos:** nunca en el repo. Viven en Cloudflare (secretos del Worker) y en el equipo de Guille.

## 12. Accesibilidad, lenguas y tono

- WCAG 2.2 AA, móvil primero e interactiva en menos de 2 s en un móvil medio con 4G.
- Lectura fácil y glosario. Castellano de España; arquitectura multilingüe desde el día 1 (D-009).
- Tono: calma, curiosidad y respeto. Dirección visual en `design/brief.md`.

## 13. Fases y calendario

| Fase | Fechas objetivo | Qué sale | Puerta de salida |
| --- | --- | --- | --- |
| F0 Arranque | 1–2 dic | Entrevista, repo, protocolo, tableros, especificaciones y brief | Codex trabajando |
| F1 Cimientos | 2–11 dic | Contrato de datos, motor con pruebas, migración del 29-N, resultados del 29-N, esqueleto de la web en entorno privado | Guille elige la dirección de diseño (puerta 2) |
| F2 De los casos al mapa | 9–22 dic | Banco ola 1 (40–60), auditoría simétrica (F4, F9), posiciones por caso y recorrido completo sin IA | Guille revisa el banco (puerta 3) |
| F3 Empatía e informes | 21 dic–10 ene | «Lo que creemos del otro», «Argumenta como el otro», informes con IA y su evaluación, servidor con tope y protocolo de testimonios | Evaluación simétrica de la IA en verde |
| F4 Lo que piensa España | 8–28 feb (P1, después de la beta) | Donación, agregación y panel con datos sintéticos, solo en el entorno privado (sin datos reales, D-015) | Pruebas de umbrales y de reidentificación en verde |
| F5 Beta privada | 15 ene–7 feb | 20–50 personas diversas con acceso privado (Access: 50 usuarios en el plan gratuito), correcciones y ola 2 del banco. La IA para testers, solo con el dictamen de la beta (antes del 8-ene); si no llega, beta con plantillas (P-019) | Correcciones bloqueantes cerradas |
| F6 Legal y lanzamiento | Desde diciembre hasta el 1 mar | Acta de la asociación en diciembre (su inscripción puede tardar tres meses); dictamen del lanzamiento antes del 12-feb; textos legales (puerta 4) y despliegue público (puerta 5) | Visto bueno escrito del abogado y de Guille |
| Después | Desde el 1 mar | Apertura de la donación con dictamen, Mesa compartida, Tu bolsillo, testimonios, traducciones y mantenimiento mensual; congelación del 18 al 23-may | — |

Es un calendario apretado y con Navidad en medio. La ruta crítica es el banco ola 1, el dictamen legal y la asociación. Si la puerta 3 se retrasa más allá del 23-dic, se recorta el alcance (solo la ola 1 en la beta) antes de mover la fecha de la beta. Cualquier cambio de fecha lo decide Guille.

## 14. Indicadores, sin rastrear a nadie

- **Tasa de aceptación de la donación:** el indicador clave en cuanto se abra. En la beta, se estima con la pregunta voluntaria del cuestionario; con la simulación, solo si Guille aprueba P-008 (`spec/datos-publicos.md` §10).
- **Recorridos terminados e informes con IA frente a plantillas,** solo si Guille aprueba P-017 (contadores agregados en el servidor, sin identificadores y en lotes diferidos).
- **Comprensión del informe y de la empatía:** cuestionario voluntario de la beta.
- **Neutralidad:** métricas de F9 publicadas en cada versión.
- **Coste de IA por informe** y gasto frente al tope.

## 15. Riesgos

| Riesgo | Mitigación |
| --- | --- |
| Posiciones de partidos codificadas por IA y con fiabilidad baja | Validación por un politólogo, ejes comparables limitados, cobertura visible y empates declarados |
| Sesgo de la IA en los informes | La IA no ve partidos; perfiles espejo e intercambio de etiquetas antes de la beta; panel plural; plantillas de respaldo |
| Informe con IA contrario al art. 9.1 LOPDGDD | Dictamen antes de la beta; plantillas siempre disponibles; planes B de `spec/legal.md` §3.2 |
| Donación de opiniones contraria al art. 9.1 LOPDGDD | No se abre sin dictamen (D-015); anonimización en origen y relé que retira la IP |
| Algo agregado que se lea como sondeo (LOREG) | Nunca voto ni afinidades por partido; veda de cinco días; consulta al abogado |
| Calendario | Recorte de alcance antes que de calidad; puertas con fechas claras |
| Percepción de sesgo por nombre, colores o textos | Brief visual neutral, lista de términos vetados y auditoría adversarial de Codex |
| Coste de la IA si hay mucho uso | Tope duro en el servidor, plantillas al agotarse y donaciones a la asociación |

## 16. Decisiones abiertas

Están en `coord/PREGUNTAS.md`, cada una con la opción por defecto: candidaturas de referencia, D11, modo simulación de la donación en la beta, contadores agregados, tope de la API en la beta y las demás.
