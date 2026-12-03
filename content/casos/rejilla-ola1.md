# Rejilla de la ola 1 del banco de casos (C-202) · borrador del 3-dic-2026, v2

Plan de 50 casos (cinco por eje, D01–D10) para revisión antes de redactar las opciones. Lo prepararon dos subagentes de Claude, uno por mitad. **Revisión independiente (3-dic): «lista con correcciones»** (`coord/revisiones/2026-12-03-rejilla-ola1-revisor.md`): bloquea la falta de hermano de los casos 5; hay que comprobar con fuente y fecha ocho premisas legales, rehacer seis casos de polo dudoso o fuera de eje, quitar dos duplicados (D04-2/D08-3 y D01-5/D07-5) y equilibrar cuatro pares. **v2 (3-dic, segunda sesión):** seis casos por eje (P-046), con hermano recíproco para todos. Ya corregidos D06 (rehecho sobre las anclas con postura declarada, por la comprobación de cobertura de Codex y P-047), D07 (prestaciones entre comunidades y gestión de una ayuda estatal; D07-6 nuevo), D08 (el par de asilo pasa a reglas fiscales y deuda común; D08-6 nuevo), D09 (D09-5 al queroseno; D09-6 nuevo) y D10 (D10-5 pasa a su contrapunto; la escena anterior queda como D10-6). También D01 (pregunta igual en el par 1↔2; D01-5 por concurso, con D01-6), D02 (el par 1↔2 equilibrado y cruzado; D02-6), D03 (preguntas de política; D03-5 a las plazas concertadas, con D03-6) y D05 (D05-2 sobre la propia ayuda para morir; D05-5 como reparto entre progenitores, con D05-6). D04 corregido (D04-2 con rostro y pregunta sobre la entrada; D04-4 mide la nacionalidad de forma explícita y sale del exprés; D04-6 nuevo). Las ocho premisas legales de la revisión están comprobadas con fuente en `fuentes/investigacion/2026-12-03-premisas-legales-rejilla-ola1.md` (3-dic): D01-4, D04-1 y D04-3 se reescriben sobre la norma vigente; D06-5 queda matizado; D07-2 y el par de asilo de D08 ya habían salido; D06-2 (abogado: la ley no permite declarar sin él) y la escena de las cámaras (prohibidas salvo excepciones que exigen una ley que no consta aprobada) pasan a la ola 2 y, si vuelven, con esa norma. Llevan aún una premisa por comprobar antes de redactar D02-1, D06-4 y D10-5. Los diez ejes quedan 3/3: 60 casos y 20 exprés. Segunda revisión independiente (3-dic, `coord/revisiones/2026-12-03-rejilla-ola1-v2-revisor.md`): «lista con correcciones». Ya corregidos el que bloqueaba (D06-3 y D06-4 sin años, porque la pena existe desde 2015), D04-2 (hermano cruzado de D04-1 sobre la misma vía), D04-4 (sin «más puntos» y con pregunta abierta), D05-2 (dentro de los requisitos de la ley), D06-6 (el dueño también es una persona) y D08-3 (en hipótesis). Revisión de Codex del #75 en `3579065` (3-dic), corregido: anclas que no respondían a la pregunta fuera de D04-2 (A-D04-10), D07-2 (A-D07-02, entra A-D07-09) y D07-3 (A-D07-14); D04-3 sin el padrón como requisito; D06-3 en el futuro y con la pregunta de D06-4; D08-3 sin «puede» en la pregunta (TV-232); nota de D04-4. Corregidos después (3-dic, tercera sesión): D10-3 con la razón fuerte de la mayoría en la escena, D10-4 y D10-5 más generales, D10-6 rehecho como hermano de D10-5 con la misma pregunta y un ancla apta, D02-3 sin afirmar cuánto paga hoy, y las premisas de D10-5 y D02-1 comprobadas con fuente (`fuentes/investigacion/2026-12-03-premisas-legales-rejilla-ola1.md`, §9 y §10). Revisión de Codex de `63df944` (3-dic), corregido: D10-5 con los sujetos explícitos, y fuera de D02-3 (AF017, patrimonio) y de D10-4 (A-D10-03, fiscal general) dos anclas de otra decisión. Papeles y escenas repetidas (3-dic, cuarta sesión), con la propuesta de Codex (`coord/revisiones/2026-12-03-papeles-ola1-codex.md` en su rama): cambian de género los protagonistas de D02-4, D05-2, D06-1, D06-4, D09-2 y D09-3, para que en D06 y D09 ningún polo vaya siempre con el mismo género; D01-1 y D02-6 dejan de ser pisos heredados y D01-1 deja la residencia; D04-5 y D04-6 pasan a un taller. D02-2 deja la espera de una ayuda, que repetía D07-5, y pasa a una ayuda que se queda corta (3-dic, quinta sesión). Pendientes de esa revisión: el choque de las etiquetas de D05 con D05-3, D05-5 y D05-6, que va al método (C-201); y las cargas cruzadas de las dudas de la mitad 2. Los recuentos y las dudas de la v1 ya están regenerados o marcados (revisión n.º 28).

Pendiente de decidir antes de redactar (P-046 en `coord/PREGUNTAS.md`):
- **[Resuelto en la v2: seis casos por eje]** **El caso 5 de cada eje queda sin hermano** para respetar el reparto 3/2 de polos. El comprobador (`factory/banco.ts`) exige hermano recíproco del mismo eje a todos. Opción por defecto: seis casos por eje en los ejes donde haga falta (hasta 60, el máximo de la ola) o un hermano cruzado de otro caso del eje que favorezca el polo contrario, sin romper el equilibrio global.
- Dudas de cada mitad al final de su apartado (anclas escasas en D02 y D10, D07 sin su núcleo de financiación y lenguas, D09-5 lejos de la definición del eje).

## Mitad 1 · Rejilla de la ola 1 · ejes D01 a D05 (propuesta para revisión)

Borrador del 3-dic-2026. Plan de 30 casos, seis por eje (v2). No hay opciones redactadas: solo escena, pregunta, anclas y diseño del reparto.

**Convenciones:**
- Polo según `data/ejes.json`. En las anclas, `direccion: 1` apunta a `mas2` y `direccion: -1` a `menos2`.
- «Polo favorecido» es la postura que la escena despierta de forma intuitiva en una primera lectura, no la respuesta correcta. Las opciones de cada caso cubrirán de −2 a +2.
- Lugares y personas genéricos. Las edades y plazos son detalles de la escena, no datos.
- Pares de hermanos: 1↔2, 3↔4 y 5↔6 en cada eje (v2; en la v1 el 5 quedaba sin pareja). Dentro de cada par, los dos casos favorecen polos opuestos, para que la perspectiva cruzada compense.
- Exprés: dos por eje, uno de cada par y de polos opuestos.

### D01 · Economía y mercado

`menos2`: más peso del mercado · `mas2`: más peso del sector público

| ID | Tema | Anclas | Escena | Pregunta | Polo favorecido | Hermano | Exprés | Riesgo de sesgo |
|---|---|---|---|---|---|---|---|---|
| D01-1 | T01 | AF001, A-D01-08 | Una jubilada tiene alquilado un piso que compró hace años. Con esa renta completa su pensión. El contrato termina, y los pisos del barrio ya se alquilan por bastante más. | ¿Quién debería decidir la renta al renovar el contrato? | menos2 | D01-2 | no | Retratar a la propietaria como frágil puede inclinar; el hermano equilibra con la inquilina. |
| D01-2 | T01 | AF001, A-D01-08 | Una enfermera vive de alquiler cerca del hospital donde trabaja. Al renovar, le piden una subida que no puede pagar y tendría que irse lejos. | ¿Quién debería decidir la renta al renovar el contrato? | mas2 | D01-1 | sí | La palabra «abusiva» o similar inclinaría: describir la subida sin calificarla. |
| D01-3 | T02 | A-D01-13 | A un dependiente de supermercado le dicen que, desde ahora, la tienda abrirá todos los domingos. Él solo libra ese día con sus hijos. | ¿Quién debería decidir qué domingos abren las tiendas? | mas2 | D01-4 | no | Puede leerse como asunto de horario laboral (convenio) y no de apertura comercial; aclarar en las opciones. |
| D01-4 | T02 | A-D01-13 | Una mujer lleva una tienda de muebles de más de 300 metros cuadrados en una ciudad del interior. Sus clientes podrían venir en domingo, pero el calendario de su comunidad solo le deja abrir unos pocos. | ¿Quién debería decidir qué domingos abren las tiendas? | menos2 | D01-3 | sí | Premisa comprobada (Ley 1/2004, art. 5.2): una tienda de menos de 300 m² o en zona turística puede abrir cualquier domingo, así que la v1 (tienda pequeña de costa) era falsa. Una tienda mediana despierta simpatía que una cadena no; no mencionar grandes superficies en ninguno de los dos. |
| D01-5 | T15 | AF109, A-D01-14 | El tren que une una comarca con la capital sale con retraso a menudo y tiene pocas frecuencias. La administración estudia sacar la línea a concurso entre empresas. | ¿Quién debería llevar ese tren? | menos2 | D01-6 | no | El mal servicio de partida empuja al cambio: las opciones incluyen invertir en el operador público en su versión fuerte. |
| D01-6 | T15 | AF109, A-D01-14 | Un maquinista lleva veinte años en la empresa pública que lleva la línea de su comarca. Si sale a concurso, teme que la nueva empresa quite los trenes de primera hora, que usan sus vecinos mayores. | ¿Quién debería llevar ese tren? | mas2 | D01-5 | no | El miedo a perder el empleo empuja: la mejora del servicio con competencia va como razón fuerte. Misma pregunta que D01-5, a propósito. |

Opciones de D01 redactadas en `content/casos/borrador/ola1-D01.json` (CA-001 a CA-006) y corregidas con la revisión independiente (`coord/revisiones/2026-12-03-opciones-D01-revisor.md`): D01-1 y D01-2 con las mismas anclas (AF001 y A-D01-08) y la jubilada con algo en juego; D01-4 con más de 300 m²; D01-5 y D01-6 con un tren comarca-capital y los usuarios de primera hora en juego.

Reparto D01 (v2, regenerado de las filas): menos2 3 (D01-1, D01-4, D01-5) · mas2 3 (D01-2, D01-3, D01-6). Temas: T01 ×2, T02 ×2, T15 ×2.

### D02 · Impuestos y redistribución

`menos2`: menos impuestos y menos redistribución · `mas2`: más impuestos y más redistribución

| ID | Tema | Anclas | Escena | Pregunta | Polo favorecido | Hermano | Exprés | Riesgo de sesgo |
|---|---|---|---|---|---|---|---|---|
| D02-1 | T03 | A-D02-11, AF026 | Un carpintero autónomo cobra este año algo más, lo justo para cubrir lo que ha subido todo. El impuesto sube por tramos según lo que se gana, y esos tramos no cambian con los precios. Así que le toca pagar una parte mayor. | ¿Cómo debería tratar el impuesto una subida así? | menos2 | D02-2 | no | Premisa comprobada (Ley 35/2006, arts. 56 a 63): la escala estatal y los mínimos son cantidades fijas en euros, sin actualización automática con el IPC; la escala vigente es de 2021 (Ley 11/2020, art. 58) y solo cambia por ley. La parte autonómica depende de cada comunidad: la escena no habla de ella. La versión fuerte del otro lado: esa recaudación paga servicios que también encarecen. |
| D02-2 | T13 | A-D02-07, AF022 | Un hombre cuida en casa a su hermana adulta, que tiene una discapacidad grave. La ayuda que reciben paga unas pocas horas de apoyo a la semana; ampliarla costaría dinero público. | ¿Cómo debería pagarse más ayuda como esa? | mas2 | D02-1 | sí | La necesidad pesa: bajar otro gasto o endeudarse van como opciones con la misma fuerza que subir impuestos. Sin espera ni plazo, para no repetir la escena de D07-5. |
| D02-3 | T03 | AF018, A-D02-09 | Una mujer hereda la casa de su madre en el pueblo. Es lo único de valor que le deja. Se debate si una herencia así debe pagar impuesto. | ¿Cómo debería tratarse esa herencia? | menos2 | D02-4 | sí | La casa familiar y modesta empuja a no gravar; el hermano presenta la desigualdad de partida. Sin diferencias entre comunidades, que son de D07: la escena no afirma cuánto paga hoy, porque depende de la comunidad (revisión v2, n.º 13). |
| D02-4 | T13 | AF018, A-D02-09 | Dos amigos cobran el mismo sueldo. Uno hereda un piso y vive sin pagar alquiler; el otro paga alquiler cada mes. | ¿Qué papel debería tener el impuesto de herencias ante esa diferencia? | mas2 | D02-3 | no | La herencia de un piso puede leerse como suerte o como esfuerzo de los padres: las dos lecturas van en las opciones. |
| D02-5 | T01 | A-D02-01, A-D02-02 | En un barrio hay bastantes pisos vacíos desde hace años, mientras los jóvenes del barrio no encuentran alquiler. El ayuntamiento estudia qué hacer. | ¿Qué debería hacer el ayuntamiento con los pisos vacíos? | mas2 | D02-6 | no | Riesgo de deslizar a D01 (expropiar, obligar a alquilar); limitar las opciones a impuestos y bonificaciones. |
| D02-6 | T01 | A-D02-01, A-D02-02 | Una mujer tiene un piso viejo en un barrio céntrico. Necesita una reforma que no puede pagar, y mientras tanto sigue vacío. | ¿Qué debería hacer el ayuntamiento con los pisos vacíos? | menos2 | D02-5 | no | La dueña sin dinero despierta simpatía: los jóvenes sin alquiler van como razón fuerte del otro lado. Misma pregunta que D02-5, a propósito. |

Opciones de D02 redactadas en `content/casos/borrador/ola1-D02.json` (CA-007 a CA-012) y corregidas con la revisión independiente (`coord/revisiones/2026-12-03-opciones-D02-revisor.md`). Pendiente para C-204: un ancla general sobre sucesiones para D02-3 y D02-4, porque AF018 y A-D02-09 piden un mínimo común entre comunidades.

Reparto D02 (v2, regenerado de las filas): menos2 3 (D02-1, D02-3, D02-6) · mas2 3 (D02-2, D02-4, D02-5). Temas: T03 ×2, T13 ×2, T01 ×2.

**[Histórico, v1] Alternativa a D02-1:** es ya la escena de D02-1 en la v2. en T03, con anclas A-D02-11, AF026 y A-D02-13. «Un carpintero autónomo cobra un poco más este año, pero todo ha subido igual. Al hacer la declaración, paga un porcentaje mayor que antes.» Pregunta: «¿Cómo debería tratar el impuesto una subida así?» Polo menos2. Se entiende mejor que el ahorro para la jubilación, pero sería el tercer caso de T03.

### D03 · Estado del bienestar

`menos2`: más servicios de gestión concertada · `mas2`: más servicios de gestión pública

| ID | Tema | Anclas | Escena | Pregunta | Polo favorecido | Hermano | Exprés | Riesgo de sesgo |
|---|---|---|---|---|---|---|---|---|
| D03-1 | T06 | A-D03-10 | Un hombre lleva meses esperando una operación de rodilla en el hospital público. Una clínica privada de su ciudad podría operarle la semana que viene, y lo pagaría la sanidad pública. | ¿Qué debería hacer la sanidad pública con pacientes en su situación? | menos2 | D03-2 | sí | El dolor y la espera empujan; no presentar la clínica como mejor ni peor en calidad. |
| D03-2 | T06 | A-D03-10 | Los quirófanos de un hospital público de comarca no se usan por las tardes porque no hay equipos para cubrir ese turno. Mientras, la sanidad pública paga a clínicas privadas por esas mismas operaciones. | ¿Dónde debería ir el dinero para reducir las esperas? | mas2 | D03-1 | no | «Parados» sugiere despilfarro; describir el hecho sin adjetivos y dar a las opciones concertadas su mejor razón (rapidez). |
| D03-3 | T07 | AF049, A-D03-11, AF050 | Unos padres quieren llevar a su hija a un colegio concertado cerca de casa, con un proyecto que les gusta. No le queda plaza concertada, y la plaza pública libre está a media hora en autobús. | ¿Qué papel debería tener el dinero público en la elección de colegio? | menos2 | D03-4 | no | La lejanía de la plaza pública fuerza la respuesta; no exagerar la distancia. |
| D03-4 | T07 | AF049, A-D03-11, AF050 | La escuela pública de un pueblo pierde alumnos cada curso porque muchas familias los llevan a un concertado del pueblo de al lado. Si baja más, tendrá que cerrar una de sus clases. | ¿A qué debería dedicarse el dinero público para escuelas? | mas2 | D03-3 | sí | El cierre emociona; las opciones deben recoger también la libertad de elección de las familias que se van. |
| D03-5 | T13 | A-D03-18, AF099 | En una comarca no hay residencia de mayores pública. Una privada ofrece plazas concertadas el año que viene, y una pública tardaría años en construirse. | ¿Cómo deberían crearse las plazas de residencia que se pagan con dinero público? | menos2 | D03-6 | no | La urgencia empuja a lo concertado: la calidad y el control de lo público van como razón fuerte. La paga por cuidar (v1) vuelve en la ola 2 cuando el método aclare su signo. |
| D03-6 | T13 | A-D03-18, AF099 | Un hombre visita cada día a su padre en una residencia concertada. Ve que las cuidadoras cambian a menudo y que cada una atiende a muchas personas. | ¿Cómo deberían crearse las plazas de residencia que se pagan con dinero público? | mas2 | D03-5 | no | Que la concertada parezca mala por definición: la rapidez y la cercanía van como razón fuerte del otro lado. Misma pregunta que D03-5. |

Opciones de D03 redactadas en `content/casos/borrador/ola1-D03.json` (CA-013 a CA-018) y corregidas con la revisión independiente (`coord/revisiones/2026-12-03-opciones-D03-revisor.md`). Pendiente para C-204: un ancla +1 sobre derivaciones a clínicas para D03-1 y D03-2 (AF044 trata otra decisión).

Reparto D03 (v2, regenerado de las filas): menos2 3 (D03-1, D03-3, D03-5) · mas2 3 (D03-2, D03-4, D03-6). Temas: T06 ×2, T07 ×2, T13 ×2.

### D04 · Inmigración

`menos2`: más requisitos para entrar y quedarse · `mas2`: menos requisitos para entrar y quedarse

| ID | Tema | Anclas | Escena | Pregunta | Polo favorecido | Hermano | Exprés | Riesgo de sesgo |
|---|---|---|---|---|---|---|---|---|
| D04-1 | T05 | AF038, A-D04-05 | Un joven extranjero lleva diez meses trabajando en el campo sin permiso de residencia. Su jefe quiere hacerle contrato, pero el permiso por esa vía exige dos años aquí. | ¿Qué debería exigir la ley a quien trabaja aquí sin permiso para que pueda tener contrato? | mas2 | D04-2 | sí | Premisa comprobada (arraigo sociolaboral, RD 1155/2024): la v1 («la ley no se lo permite») era falsa. Presenta un caso favorable (trabaja, el jefe le quiere); el hermano pone la mirada de quien recibe. Evitar «ilegal» (vetado). |
| D04-2 | T05 | AF038, A-D04-05 | Un hombre lleva tres años intentando venir a trabajar desde su país por la vía de los visados. Un conocido suyo entró sin permiso y, tras dos años aquí, consiguió los papeles. | ¿Qué debería exigir la ley a quien trabaja aquí sin permiso para que pueda tener contrato? | menos2 | D04-1 | sí | Que quien entró sin permiso parezca un tramposo: su situación y su trabajo van como razón fuerte del otro lado. Misma pregunta que D04-1, a propósito. Sin A-D04-10 (expulsión frente a multa): no responde a la pregunta. Evitar «ilegal» (vetado). |
| D04-3 | T06 | A-D04-08 | Una mujer sin permiso de residencia tiene un dolor que no se le pasa. Para tener médico de cabecera debe pedirlo y acreditar dónde vive, y teme hacerlo. | ¿Qué debería pedir la sanidad pública para atenderla? | mas2 | D04-4 | no | Premisa comprobada (Ley 16/2003, art. 3 ter, y RD 180/2026): tiene derecho a la atención ordinaria con requisitos; la v1 («solo urgencias») era falsa. El padrón no es obligatorio: sirve otra prueba de residencia (RD 180/2026, art. 2.4.b). El miedo inclina: las opciones restrictivas llevan su mejor razón (coste, condiciones iguales para todos). |
| D04-4 | T13 | AF098, A-D04-01 | Dos familias con ingresos parecidos esperan una vivienda pública en la misma ciudad. Una llegó de otro país hace tres años con permiso de residencia; la otra ha vivido siempre allí. | ¿Qué debería contar para ordenar esa lista? | menos2 | D04-3 | no | El más sensible del eje y cerca de un lema vetado: no usar esa fórmula. Las opciones distinguen de forma explícita nacionalidad, tiempo de residencia y solo necesidad, para que el caso mida D04 y case con sus anclas. Sale del exprés (entra D04-2). Pregunta abierta: las anclas son binarias, así que cada opción declara qué cuenta (nacionalidad, años de residencia o solo necesidad); revisarlo con el panel. |
| D04-5 | T04 | AF035, AF041, AF031 | La dueña de un taller de reparación en un pueblo de interior no encuentra mecánicos en la zona. Ha encontrado candidatos en otro país, pero el permiso tarda mucho. | ¿Qué debería exigir la ley para que el taller contrate a mecánicos de otro país? | mas2 | D04-6 | no | El caso laboral es el más amable de la inmigración; las opciones deben incluir cupos y formar a gente de la zona con la misma fuerza. Pasa de una residencia a un taller para no repetir la escena de D03-5 y D03-6 (papeles, X-205). |
| D04-6 | T04 | AF035, AF041, AF031 | Una mecánica trabaja desde hace años en un taller de un pueblo. La dueña quiere contratar a mecánicos de otro país, y ella teme que así los sueldos del oficio no suban nunca. | ¿Qué debería exigir la ley para que el taller contrate a mecánicos de otro país? | menos2 | D04-5 | no | Que quien viene de fuera parezca una amenaza: la escena habla de sueldos, no de personas, y la falta de mecánicos va como razón fuerte del otro lado. Misma pregunta que D04-5, con el mismo taller visto por la dueña y por una mecánica. |

Opciones de D04 redactadas en `content/casos/borrador/ola1-D04.json` (CA-019 a CA-024) y corregidas en parte con la revisión independiente (`coord/revisiones/2026-12-03-opciones-D04-revisor.md`, «no lista»). Pendientes de decisión: D04-3 y D04-4 no son hermanos de verdad (sanidad y vivienda), y el exprés de D04 son los dos hermanos de la misma decisión. Ambas tocan la cobertura de D04 y el reparto del exprés que comprobó Codex.

Reparto D04 (v2, regenerado de las filas): menos2 3 (D04-2, D04-4, D04-6) · mas2 3 (D04-1, D04-3, D04-5). Temas: T05 ×2, T06 ×1, T13 ×1, T04 ×2.

### D05 · Valores sociales

`menos2`: más peso de la tradición moral en la ley · `mas2`: más peso de la elección personal en la ley

| ID | Tema | Anclas | Escena | Pregunta | Polo favorecido | Hermano | Exprés | Riesgo de sesgo |
|---|---|---|---|---|---|---|---|---|
| D05-1 | T06 | A-D05-03 | Un hombre con una enfermedad grave que avanza pide a su médica ayuda para morir. Cumple los requisitos que pide la ley. | ¿Qué debería poder decidir él? | mas2 | D05-2 | sí | Caso que pesa: la cautela va en su hermano D05-2 y como razón fuerte en las opciones. Asunto delicado para el exprés (Dudas, 6). |
| D05-2 | T06 | A-D05-03 | Un hombre con una enfermedad grave e incurable pide ayuda para morir. Vive muy solo, y su médica duda de que lo pida con libertad y no por miedo a ser una carga. | ¿Hasta dónde debería llegar la ley en casos así? | menos2 | D05-1 | no | Tema delicado: sin detalles del sufrimiento, y con el apoyo y el acompañamiento entre las opciones, no solo el sí o el no. Revisión del panel antes de redactar. |
| D05-3 | T07 | A-D05-07 | El colegio de un barrio va a dar talleres obligatorios de educación afectivo-sexual a niños de doce años. Unos padres piden ver antes el contenido y poder sacar a su hijo. | ¿Quién debería decidir si el niño va al taller? | menos2 | D05-4 | sí | Cerca de lemas vetados («pin parental», «veto parental», «adoctrinamiento»): no usarlos ni parafrasearlos como consigna. |
| D05-4 | T07 | A-D05-07 | Una alumna de trece años ve en internet contenidos que le dan una idea falsa de las relaciones de pareja. Su tutora cree que el colegio debería hablar de ello en clase. | ¿Qué papel debería tener el colegio en esto? | mas2 | D05-3 | no | Puede leerse como asunto de redes y no de valores; las opciones deben tratar quién educa en sexualidad. |
| D05-5 | T13 | A-D05-09, A-D05-06 | Una pareja acaba de tener un bebé. Ella querría quedarse en casa el primer año y él volvería a trabajar, pero sin el sueldo de ella no llegan. | ¿Cómo debería repartir la ley el permiso y la ayuda por cuidar? | menos2 | D05-6 | no | Que la elección de ella parezca impuesta: las opciones van de una prestación para quien se queda a permisos iguales e intransferibles. |
| D05-6 | T13 | A-D05-06 | Un padre quiere cuidar a su bebé tanto tiempo como la madre. En su empresa dan por hecho que será ella quien se quede en casa. | ¿Cómo debería repartir la ley el permiso y la ayuda por cuidar? | mas2 | D05-5 | no | La presión de la empresa empuja: la libertad de cada pareja para repartirse el cuidado va como razón fuerte del otro lado. |

Reparto D05 (v2, regenerado de las filas): menos2 3 (D05-2, D05-3, D05-5) · mas2 3 (D05-1, D05-4, D05-6). Temas: T06 ×2, T07 ×2, T13 ×2.

## Resumen del reparto (v2, regenerado de las filas el 3-dic)

Vale para los diez ejes. Sustituye al resumen de la v1, que contaba cinco casos por eje.

| Eje | menos2 | mas2 | Exprés (polo) |
|---|---|---|---|
| D01 | 3 | 3 | D01-2 (mas2), D01-4 (menos2) |
| D02 | 3 | 3 | D02-2 (mas2), D02-3 (menos2) |
| D03 | 3 | 3 | D03-1 (menos2), D03-4 (mas2) |
| D04 | 3 | 3 | D04-1 (mas2), D04-2 (menos2) |
| D05 | 3 | 3 | D05-1 (mas2), D05-3 (menos2) |
| D06 | 3 | 3 | D06-1 (menos2), D06-4 (mas2) |
| D07 | 3 | 3 | D07-1 (menos2), D07-5 (mas2) |
| D08 | 3 | 3 | D08-1 (menos2), D08-4 (mas2) |
| D09 | 3 | 3 | D09-2 (mas2), D09-3 (menos2) |
| D10 | 3 | 3 | D10-1 (mas2), D10-3 (menos2) |
| **Total** | **30** | **30** | 20 casos: 10 menos2 y 10 mas2 |

Hermanos: 30 pares recíprocos, siempre con polos opuestos y del mismo eje (1↔2, 3↔4 y 5↔6).

### Dudas

Las marcadas «[Resuelta en la v2]» se conservan como historial.

1. **[Resuelta en la v2: D02-1 es el carpintero, en T03]** **D02 y la regla de temas.** Casi todas las anclas útiles de D02 son de T03. D02-1 va en T04 (ahorro para la jubilación) para cumplir la regla, pero A-D02-12 es una deducción técnica que se entiende peor que el carpintero de la alternativa. Además, la pareja D02-1↔D02-2 queda menos cruzada (ahorro frente a ayuda), aunque mantiene «quien paga» frente a «quien recibe». Decidir si la regla admite la excepción en D02.
2. **D01-3/D01-4 tienen una sola ancla (A-D01-13).** Es el único enunciado de D01 sobre horarios comerciales. Si hacen falta dos anclas, se puede cambiar el par a T10 (A-D01-16 y A-D01-19, comercializadora privada frente a empresa pública de energía), con una escena más abstracta.
3. **[Resuelta en la v2: D03-5 pasa a las plazas concertadas]** **D03-5 y el signo de la «paga por cuidar».** El codebook pone la prestación monetaria como menos2 (elección frente a servicio). Muchas personas la leerán como «más ayuda pública». Hace falta que el método aclare si D03 mide quién presta el servicio o cuánto se gasta; si es lo primero, el caso vale.
4. **D05 sin aborto.** El polo del eje se ancla en el aborto, pero ninguna escena de esta ola lo trata. Una escena individual sobre aborto es muy difícil de escribir sin que la empatía decida el juicio, y propongo hacerla con el panel en la ola 2. Lo mismo vale para el registro del sexo (A-D05-04, AF113) y la gestación subrogada (AF114, A-D05-11).
5. **[Resuelta en la v2: D05-2 trata de la propia ayuda para morir]** **D05-2 sin ancla directa.** No hay enunciado sobre la objeción de conciencia a la eutanasia. Se puede sacar uno nuevo de votaciones (§6.1, «enunciados nuevos») o cambiar D05-2 por el otro lado del taller (D05-3/D05-4 ya lo cubren).
6. **[Superada en la v2: el exprés sale del resumen regenerado]** **Eutanasia en el exprés.** Si se prefiere un exprés menos duro, cambiar D05-1 por D05-4 (mismo polo mas2), y D05-3 por D05-5 (mismo polo menos2), para no tener los dos del mismo par.
7. **Solapes de eje.** D02-3 roza D07 (diferencias entre comunidades), D02-5 roza D01 y D03-5 roza D05. En la redacción de opciones conviene un valor secundario con peso bajo o reforzar el foco.
8. **D04 y la prueba de intercambio.** D04-2 y D04-4 son los casos con más riesgo de leerse como retrato de un colectivo. Propongo que los revise primero el subagente independiente, con la prueba de intercambio aplicada a quién llega y quién vive allí.

## Mitad 2 · Rejilla de la ola 1 · ejes D06 a D10 (propuesta para revisión)

Borrador de plan, no casos redactados. 30 casos: seis por eje (v2). Las escenas son hipotéticas y no afirman hechos actuales.

Convenciones:
- **Polo**: el que la escena hace parecer razonable a primera vista (`menos2` o `mas2` según `data/ejes.json`). Las opciones, al redactarse, cubrirán de −2 a +2 en su versión más fuerte y con su precio.
- **Hermano**: pares recíprocos 1↔2, 3↔4 y 5↔6 en cada eje (v2; en la v1 el 5 quedaba sin pareja). En cada par, cada hermano favorece un polo distinto.
- **Exprés**: dos por eje, uno de cada polo y de pares distintos.
- **Anclas**: enunciados del mismo eje en `data/enunciados.json`; la dirección (+1/−1) del enunciado se respeta al codificar las opciones.

Recuento de polos (v2): D06 3/3 · D07 3/3 · D08 3/3 · D09 3/3 · D10 3/3. Exprés: 10 (5 de cada polo). En la v2, D08 lleva a la exprés D08-4 en lugar de D08-3, para que sus dos casos exprés sigan siendo de polos opuestos.

### D06 · Seguridad y libertades

Polos: `menos2` «Más margen para vigilar e investigar» · `mas2` «Más límites para vigilar e investigar». Temas usados: T12 (4), T01 (2).

**v2 (3-dic):** rehecho sobre las anclas en las que las candidaturas de referencia tienen postura declarada. Las de la v1 tenían de 0 a 1 (A-D06-08 abogado, A-D06-10 metadatos, A-D06-07 cámaras) y el eje, que es comparable, no habría llegado al mínimo con ninguna candidatura. Postura declarada por candidatura de referencia (13), con los datos del 3-dic: A-D06-04 10, A-D06-09 6, A-D06-05 5, AF096 5, AF008 5, A-D06-12 4. Los casos de vigilancia (metadatos, cámaras, abogado) y el de hurtos pasan a la ola 2, o antes si el politólogo codifica esas posturas. Duda para él: el eje se llama «vigilar e investigar», y las anclas con datos tratan de protestas, penas largas y desalojos. Con la v2, 7 de las 13 candidaturas de referencia tendrían postura declarada en tres o más casos de D06 (con la v1, ninguna); contando anclas distintas, para que dos hermanos con la misma ancla no cuenten como dos pruebas, son 7 con tres o más, no todas las mismas. Cálculo con las posiciones de síntesis no rechazadas del 3-dic, pendientes de validación humana; Codex lo repite con su comprobador (X-205) antes de la puerta 3.

| ID | Tema | Anclas | Escena | Pregunta | Polo | Hermano | Exprés | Riesgo de sesgo |
|---|---|---|---|---|---|---|---|---|
| D06-1 | T12 | AF096, A-D06-04 | Al acabar una manifestación, un grupo rompe escaparates en una calle comercial. A un hombre le destrozan la tienda que abrió hace un año. | ¿Qué debería poder hacer la ley ante los disturbios en una protesta? | menos2 | D06-2 | sí | Que la protesta entera parezca violenta: la escena separa al grupo que rompe de quienes se manifestaban, y nada dice de la causa de la protesta. |
| D06-2 | T12 | A-D06-05, A-D06-04 | Un hombre se manifiesta en silencio en una protesta autorizada. Cuando la policía despeja la calle, una pelota de goma le hiere un ojo. | ¿Qué límites debería tener la policía al despejar una protesta? | mas2 | D06-1 | no | Herida muy emotiva: la dificultad de controlar a un grupo violento va como razón fuerte del otro lado. Tampoco aquí aparece la causa de la protesta. |
| D06-3 | T12 | A-D06-09 | Una mujer perdió a su hermano en un crimen muy grave. El condenado cumple la pena más larga que prevé la ley, que solo se revisa tras muchos años. Dentro de unos años podrá pedir esa revisión. | ¿Qué debería pasar con penas tan largas como esa? | menos2 | D06-4 | no | El dolor de la familia empuja: la reinserción como fin de la pena va en su versión fuerte. Ningún rasgo del crimen que evoque un caso real. Situado en el futuro: la pena existe desde julio de 2015 y su revisión exige al menos 25 años (CP art. 92.1.a). Misma pregunta que D06-4: la decisión de A-D06-09. |
| D06-4 | T12 | A-D06-09 | Una mujer cumple la pena más larga que prevé la ley por un crimen muy grave. Ha estudiado, trabaja en el taller y los informes de la prisión son buenos. | ¿Qué debería pasar con penas tan largas como la suya? | mas2 | D06-3 | sí | Retratarla como redimida inclina: las opciones recogen el daño causado y el riesgo de que reincida. Sin años concretos: la pena existe desde 2015 (revisión v2). |
| D06-5 | T01 | A-D06-12, AF008 | Una pareja jubilada vuelve de pasar un mes fuera y encuentra su segunda vivienda ocupada sin título. Puede denunciar y hay juicios rápidos, pero cuánto se tarde depende del juzgado. | ¿Quién debería poder sacar a los ocupantes, y cuándo? | menos2 | D06-6 | no | Premisa comprobada (CP art. 202 y LO 1/2025): una segunda residencia puede ser morada y hay juicio rápido; «tardará meses» no se puede afirmar. Asunto muy marcado: no usar la palabra bandera ni sugerir el perfil de quienes ocupan. Va en par con D06-6, centrado en las garantías. |
| D06-6 | T01 | AF008 | Una familia con dos hijos vive desde hace meses en un piso vacío cuyo dueño vive en otra ciudad. Una ley nueva permitiría a la policía sacarla en 24 horas, sin esperar a un juez. | ¿Quién debería decidir un desalojo así, y con qué garantías? | mas2 | D06-5 | no | La familia con niños empuja: el daño a quien es dueño y espera va como razón fuerte. La escena no juzga si la familia tenía otra salida. |

### D07 · Modelo territorial

Polos: `menos2` «Más decisión en el Estado central» · `mas2` «Más decisión en los territorios». Temas usados: T06 (2), T07 (2), T13 (2). Ninguna comunidad ni lengua concreta.

**v2 (3-dic):** D07-1 pasa a una diferencia de prestaciones entre comunidades vecinas (la v1 pedía coordinación, el 0 del eje). D07-2 deja la premisa dudosa de la plantilla y cruza la perspectiva de D07-1 sobre el mismo asunto. D07-5 deja el tren de cercanías, que repetía D01-5 y evocaba un traspaso real, y pasa a la gestión de una ayuda estatal (AF100), con hermano. Sigue fuera el núcleo de financiación y lenguas: las anclas con datos nombran comunidades concretas (AF067, AF068, AF075) o lenguas; queda para el politólogo si cabe una escena genérica en la ola 1. Cobertura: 9 de las 13 candidaturas de referencia con postura declarada en tres o más casos, como en la v1; pero los dos pares nuevos comparten ancla entre hermanos (AF066 y AF100), así que, contadas por anclas distintas, son menos. Lo mide Codex (X-205) con el banco redactado.

| ID | Tema | Anclas | Escena | Pregunta | Polo | Hermano | Exprés | Riesgo de sesgo |
|---|---|---|---|---|---|---|---|---|
| D07-1 | T06 | AF066, A-D07-09 | Dos vecinas viven a pocos kilómetros, pero en comunidades distintas. A una le ofrecen una prueba de detección precoz que la sanidad de la otra no hace. | ¿Quién debería decidir qué pruebas ofrece la sanidad pública? | menos2 | D07-2 | sí | Que la comunidad que no ofrece la prueba parezca descuidada: la razón de adaptar el gasto a cada población va en su versión fuerte. Ninguna enfermedad que evoque una campaña real. |
| D07-2 | T06 | AF066, A-D07-09 | Una gerente de salud de una comarca muy envejecida organizó visitas a domicilio para quienes viven solos. Con reglas iguales en toda España, tendría que ajustarse a un modelo pensado para ciudades. | ¿Quién debería decidir cómo se organizan esos servicios? | mas2 | D07-1 | no | Que lo común parezca rígido por definición: la igualdad entre comunidades va como razón fuerte del otro lado. Sin A-D07-02 (modelo federal): no responde a la pregunta; entra A-D07-09, sobre la gestión de la sanidad. |
| D07-3 | T07 | A-D07-08 | Una familia se muda de comunidad con dos hijos en primaria. En el nuevo colegio dan en otro curso lo que ellos aún no han visto. | ¿Cuánto del temario debería ser igual en toda España? | menos2 | D07-4 | no | Rozar la lengua vehicular; la escena se limita a contenidos y no menciona lenguas. Sin A-D07-14 (prueba de acceso a la universidad): no responde a la pregunta. |
| D07-4 | T07 | A-D07-08 | En un instituto, el claustro quiere dedicar más horas a la historia y la geografía de su comunidad. El temario común deja poco margen. | ¿Quién debería fijar cuántas horas se dedican a eso? | mas2 | D07-3 | no | Que «historia de la comunidad» se lea como identidad nacionalista; no citar ninguna comunidad ni lengua. |
| D07-5 | T13 | AF100 | Una mujer espera meses a que le resuelvan una ayuda estatal para personas sin ingresos. Su comunidad, que ya gestiona ayudas parecidas, pide encargarse de esta. | ¿Quién debería gestionar esa ayuda? | mas2 | D07-6 | sí | Supone que la gestión cercana es más rápida: una opción recoge el riesgo de requisitos distintos según dónde vivas. |
| D07-6 | T13 | AF100 | Un hombre se muda de comunidad por trabajo. Tiene que volver a pedir desde cero la ayuda que cobraba, con otros requisitos y otro plazo. | ¿Quién debería gestionar esa ayuda? | menos2 | D07-5 | no | La mudanza por trabajo empuja a lo común: la cercanía de quien conoce cada caso va como razón fuerte del otro lado. Misma pregunta que D07-5, a propósito. |

### D08 · Europa y mundo

Polos: `menos2` «Más decisión en España» · `mas2` «Más decisión en la Unión Europea». Temas usados: T09 (2), T03 (2), T11 (2).

**v2 (3-dic):** el par de asilo (v1 D08-3 y D08-4) duplicaba la escena de D04-2 y su reparto por mayoría contra el voto de España era dudoso; pasa a reglas fiscales y deuda común (T03). D08-5 recibe hermano.

| ID | Tema | Anclas | Escena | Pregunta | Polo | Hermano | Exprés | Riesgo de sesgo |
|---|---|---|---|---|---|---|---|---|
| D08-1 | T09 | AF106, AF088 | Un agricultor de una provincia del interior debe cambiar su forma de abonar por una norma europea. Dice que quien la escribió no conoce su tierra. | ¿Dónde deberían decidirse esas normas del campo? | menos2 | D08-2 | sí | El «agricultor contra Bruselas» es un tópico; la norma no se presenta como absurda ni como acertada. |
| D08-2 | T09 | AF106 | Una cooperativa de fruta vende en varios países de la Unión. Le ahorra papeleo que todos cultiven con las mismas normas. | ¿Dónde deberían decidirse esas normas del campo? | mas2 | D08-1 | no | Misma pregunta que D08-1 a propósito; vigilar que la cooperativa no parezca «la grande» frente al pequeño. |
| D08-3 | T03 | AF024, A-D08-07 | Para cumplir las reglas fiscales europeas, España tendría que recortar gasto este año. Una de las obras que se aplazarían es la reforma de un hospital antiguo. | ¿Quién debería fijar el límite de gasto de España? | menos2 | D08-4 | no | Que la Unión quede como culpable del recorte: el riesgo de una deuda alta para todos los socios del euro va como razón fuerte. |
| D08-4 | T03 | A-D08-04 | Dos pueblos, uno a cada lado de la frontera, quieren recuperar el tren que los unía. Ningún país lo pagaría solo, porque cada uno lo usaría poco. | ¿Cómo debería pagarse una obra que sirve a varios países de la Unión? | mas2 | D08-3 | sí | Que la deuda común parezca gratis: su precio (pagarla entre todos y decidir con otros) va en las opciones. |
| D08-5 | T11 | A-D08-09, AF084 | Una fábrica de una provincia hace vehículos militares. El ministerio puede comprarle a ella o a una empresa de otro país europeo con una oferta parecida. | ¿A quién debería comprar el ministerio? | menos2 | D08-6 | no | El empleo local tira mucho; la razón europea (compras comunes, piezas compatibles) debe ir en su versión más fuerte. |
| D08-6 | T11 | AF084, A-D08-09 | Varios países de la Unión compran juntos el mismo modelo de vehículo militar. Les sale más barato y las piezas sirven a todos. | ¿Cómo debería comprar España su material de defensa? | mas2 | D08-5 | no | Que la compra conjunta parezca solo ahorro: el empleo en la industria del país va como razón fuerte del otro lado. |

### D09 · Medio ambiente y energía

Polos: `menos2` «Más prioridad al coste de la transición» · `mas2` «Más prioridad a la rapidez de la transición». Temas usados: T15 (4), T10 (2).

**v2 (3-dic):** D09-5 (granja junto a un pueblo) medía el impacto local y no el ritmo de la transición; pasa al impuesto al queroseno de los vuelos nacionales (AF107), con hermano y la misma pregunta en los dos, como D08-1 y D08-2. La pauta de no repetir tema es blanda: no más de tres casos de un tema por eje cuando se pueda; aquí T15 tiene cuatro porque el eje solo admite T09, T10 y T15 y la única ancla de T09 no mide el eje.

| ID | Tema | Anclas | Escena | Pregunta | Polo | Hermano | Exprés | Riesgo de sesgo |
|---|---|---|---|---|---|---|---|---|
| D09-1 | T15 | AF079, A-D09-07 | Un repartidor autónomo trabaja con una furgoneta diésel vieja. La ciudad donde reparte cerrará el centro a vehículos como el suyo. | ¿Cómo debería aplicarse esa restricción? | menos2 | D09-2 | no | Que el autónomo encarne «la gente corriente»; la salud de quien vive en el centro debe pesar en las opciones. |
| D09-2 | T15 | A-D09-07, AF079 | Un padre lleva cada día a su hijo con asma al colegio por una avenida con mucho tráfico. El ayuntamiento estudia limitar allí los coches más contaminantes. | ¿Qué debería hacer el ayuntamiento? | mas2 | D09-1 | sí | Niño enfermo muy emotivo; el coste para quien no puede cambiar de coche debe aparecer como precio. |
| D09-3 | T10 | AF101, A-D09-05 | Una agricultora lleva décadas arrendando unas tierras de cereal. El dueño se las va a alquilar a una planta solar y ella se queda sin trabajo. | ¿Qué debería pesar más al decidir dónde se ponen las plantas solares? | menos2 | D09-4 | sí | Mezcla campo y energía; las opciones no deben convertirlo en «campo contra ciudad». |
| D09-4 | T10 | A-D09-05 | Un pueblo de secano paga la luz cara. Podría tener una planta solar comunitaria en un terreno municipal, pero los permisos tardan años. | ¿Cómo deberían tramitarse esos proyectos? | mas2 | D09-3 | no | Que «trámites lentos» suene a desregular en general; la pregunta se ciñe al ritmo de las renovables. |
| D09-5 | T15 | AF107 | Una estudiante viaja cada mes entre dos ciudades que también une el tren. El billete de avión le sale más barato que el de tren. | ¿Cómo deberían pagar impuestos esos vuelos? | mas2 | D09-6 | no | Que volar parezca un capricho: el precio para quien no tiene otra forma de viajar va como razón fuerte. |
| D09-6 | T15 | AF107 | Un hombre vive en una ciudad sin tren rápido y trabaja dos días por semana en la capital. Vuela cada semana, y un impuesto nuevo encarecería su billete. | ¿Cómo deberían pagar impuestos esos vuelos? | menos2 | D09-5 | no | Que el impuesto parezca un castigo al que trabaja: el coste del clima para todos va como razón fuerte del otro lado. |

### D10 · Instituciones y contrapesos

Polos: `menos2` «Más poder de la mayoría que gobierna» · `mas2` «Más poder de jueces y organismos independientes». Temas usados: T14 (2), T08 (2), T12 (2).

| ID | Tema | Anclas | Escena | Pregunta | Polo | Hermano | Exprés | Riesgo de sesgo |
|---|---|---|---|---|---|---|---|---|
| D10-1 | T14 | A-D10-06 | Una mujer recibe una carta: un programa informático le ha denegado una ayuda pública. En la oficina nadie sabe explicarle por qué. | ¿Quién debería poder revisar cómo decide ese programa? | mas2 | D10-2 | sí | La indefensión empuja a un lado; el coste y el retraso de auditar deben ir como precio. |
| D10-2 | T14 | A-D10-06 | La responsable de un servicio público quiere usar un programa que resuelve las ayudas en días y no en meses. Una auditoría externa lo retrasaría un año. | ¿Quién debería dar el visto bueno al programa? | menos2 | D10-1 | no | Encaja algo flojo en «mayoría que gobierna»; las opciones deben hablar de quién decide, no de técnica. |
| D10-3 | T08 | AF057, A-D10-09, AF060 | Un órgano lleva años con el mandato vencido porque la ley exige un acuerdo amplio que no llega. Sus miembros siguen decidiendo, aunque el Parlamento que los eligió ya no existe. | ¿Qué debería pasar cuando no hay acuerdo para renovarlo? | menos2 | D10-4 | sí | Que la escena culpe a uno: el bloqueo no se atribuye a nadie y no se nombra el órgano. Rehecha en la v2 (revisión n.º 7) para dar en la escena la razón fuerte de la mayoría; la de sacar el órgano de la política va como razón fuerte del otro lado. |
| D10-4 | T08 | AF061 | La mayoría parlamentaria nombra a quien dirigirá un organismo que vigila el gasto público. La persona elegida había trabajado para el Gobierno hasta hace poco. | ¿Cómo debería elegirse a quien dirige ese organismo? | mas2 | D10-3 | no | Pasa el intercambio de etiquetas solo si no se insinúa qué mayoría es; sin años ni cargos reales (revisión v2, n.º 8). |
| D10-5 | T12 | A-D10-03 | Una fiscal investiga una subvención que concedió el Gobierno. El Gobierno propone a la persona que dirige la fiscalía. Esa persona puede dar instrucciones a la fiscal sobre el asunto. | ¿Quién debería elegir a quien dirige la fiscalía? | mas2 | D10-6 | no | Premisa comprobada (Ley 50/1981, arts. 29.1 y 25; `fuentes/investigacion/2026-12-03-premisas-legales-rejilla-ola1.md`, §10). Que evoque un caso real o un Gobierno concreto: vale para cualquier mayoría, y la escena no dice que nadie haya frenado la investigación. Sin AF093, que trata de quién instruye y no sirve para proyectar. Sujetos explícitos (revisión de Codex de `63df944`): el Gobierno propone y quien dirige la fiscalía da las instrucciones (arts. 29 y 25). |
| D10-6 | T12 | A-D10-03 | Un Gobierno gana las elecciones con la promesa de perseguir más el fraude fiscal. Quien dirige la fiscalía ordena qué se investiga primero, y su nombramiento depende del Gobierno. | ¿Quién debería elegir a quien dirige la fiscalía? | menos2 | D10-5 | no | Rehecha en la v2 (revisión n.º 9): la anterior medía la eficacia de los juzgados. Misma pregunta que D10-5, a propósito. La razón de la mayoría (responder ante quien vota) va en la escena; la independencia frente al Gobierno, como razón fuerte del otro lado. Ningún delito que evoque una campaña real. |

### Dudas

- **D09 con temas forzados.** Solo admite T09, T10 y T15. La única ancla útil de T09 para una escena (AF105, granjas intensivas; o AF104, lobos) trata más de impacto ambiental local que del ritmo de la transición. Propongo revisar si D09-5 mide de verdad el eje. La alternativa más fiel sería AF102 (regadío y acuíferos, T10) o AF107 (queroseno, T15), pero cualquiera de las dos pondría tres casos en un mismo tema y rompería la regla de diversidad.
- **D10 con pocas anclas fuera de T08.** T12 solo tiene AF093 y T14 solo A-D10-06; por eso D10-1 y D10-2 comparten ancla. Las anclas de T08 más ricas (CGPJ, RTVE, amnistía, aforamiento) son muy reconocibles: escenas genéricas («un órgano», «un organismo») para no evocar casos reales.
- **D07 deja fuera su núcleo.** No hay escenas de financiación, consultas ni lenguas (T09), que son lo que más separa a las candidaturas y lo que hace comparable el eje. Las evité por riesgo de evocar territorios concretos; sugiero que la ola 1 incluya al menos una escena de financiación muy genérica si el panel lo ve viable.
- **Cargas cruzadas.** D08-3 y D08-4 cargan en D04; D06-5 en D01 y D03; D09-3 en el medio rural. Convendrá un valor secundario con peso al codificar.
- **D08 y defensa.** El eje se define por transferencia a la Unión; casos de OTAN o gasto en defensa (AF083, A-D08-08) no tienen sentido unívoco en esa escala y quedan fuera, como dice su definición.
- **Hermanos con la misma pregunta.** D08-1 y D08-2 repiten pregunta a propósito para medir el efecto de la perspectiva; en el resto la pregunta cambia. Decidir si se quiere ese molde en todo el banco.
