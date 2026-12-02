# Lo que piensa España: donación y datos públicos

**Entenderse** (antes «Criterio y Empatía») · `spec/datos-publicos.md` · v0.2 · 1-dic-2026

Borrador de Claude para Guille y el abogado (D-017), corregido tras la revisión independiente del 1-dic (`coord/revisiones/2026-12-01-arranque-revisor-independiente.md`: I5 a I8, I10, I11, M3 y M7 a M9). Mandan DECISIONES.md (D-002, D-012, D-015, D-019 y D-022) y, como opción por defecto, PREGUNTAS.md (P-008, P-014, P-017 y P-021).

- **Base:** `fuentes/investigacion/investigacion-datos-publicos.md` y la investigación legal recogida en `spec/legal.md`.
- **«Cálculo propio»:** los scripts de `stats/simulaciones/` (`ldp_calc.py`, `profile_attack.py`, `calc_spec.py` y `calc_modos.py`). Copiados el 1-dic-2026, sin cambios (DP-21; procedencia en `stats/simulaciones/README.md`).
- **Fuentes externas:** [FD1] a [FD44] (§13). [no verificado]: sin confirmar en fuente abierta.

## 0. Cifras propuestas

| Tema | Propuesta |
|---|---|
| Ruido | k-RR por respuesta, ε = 2 (respuesta real con p = 0,55–0,65) |
| Contexto | Núcleo exacto (edad 4, sexo, zona NUTS-1, estudios 3) y una extra sorteada con ε = 3 |
| Servidor | Relé OHTTP y fichas anónimas de otra entidad; sin registros de acceso; contadores que suben en lotes de 11 |
| Umbral | n ≥ 100 y n_eff ≥ 100; «orientativo» si n_eff < 300 |
| Publicación | Por grupo, solo repartos por caso; medias de eje, ninguna por defecto |
| Congelación | Ningún dato agregado de las 0:00 de D−5 a las 0:00 de D+1; en 2027, del 18 al 23 de mayo |
| Indicador | Aportaciones / vistas; las vistas solo se cuentan si Guille aprueba P-017 |

## 1. Propósito y límites

«Lo que piensa España» devuelve a la gente lo que responden quienes aportan sus respuestas (D-002).

**Nombre:** lo decide Guille (M9). Propongo mantenerlo con el subtítulo fijo «lo que responden quienes participan», porque el nombre solo promete una representatividad que el aviso del §8.3 niega.

**Se publica,** agregado, por particiones fijas y con intervalo (§8):
- por caso, el reparto de opciones y el % de «no lo tengo claro», en el total y por grupo;
- medias de eje: ninguna por defecto; como mucho, la del total, si el abogado lo admite. Nunca por grupo: en la misma escala que las posiciones de los partidos, permitirían calcular afinidades agregadas (I7);
- el contexto de quienes aportan frente al INE, para que se vea el sesgo.

**Nunca:** voto ni intención de voto; simpatía por partidos o sus votantes; afinidad agregada con candidaturas, rankings ni personas sobre el mapa de partidos; nada que permita estimar resultados [FD43]; microdatos, cruces libres, API ni tiempo real; IA en la donación o el panel (D-013); cesión o venta de datos.

## 2. Estado

- **Nada real** hasta el dictamen escrito del abogado (D-015): el 1-mar-2027 se lanza sin donación.
- **Nada en público hasta el dictamen** (P-014): ni panel ni pantalla de donación, tampoco en simulación. La empatía del lanzamiento usa los datos del CIS y de More in Common.
- **Antes, en privado y con datos sintéticos:** esquema, aleatorización, servidor, agregación, publicación y panel (§12). Cada gráfico e imagen lleva la marca «Datos inventados para la demostración», y los repartos son simétricos, para que una captura suelta no muestre ganadores.
- **Para abrir:** dictamen escrito; EIPD firmada (§11); relé y emisor de fichas con contrato (§6); asociación inscrita como responsable (D-004; propuesta); textos legales aprobados (D-021); reidentificación con sintéticos superada (§7); y autorización escrita de Guille.

## 3. La pantalla de donación

Al final, con el resultado ya visto, una vez por versión del banco. «No, gracias» no envía nada y no se vuelve a pedir; queda un enlace en «Tus datos». Nada de la web depende de la respuesta.

> **¿Aportas tus respuestas a «Lo que piensa España»?**
> Es opcional. Tu resultado es tuyo y no cambia, decidas lo que decidas.
> **Se envía:** la opción que elegiste en cada caso y la importancia que diste a cada bloque; tu edad, sexo, zona y estudios por tramos; y un dato más de tu situación, elegido al azar.
> **Antes de salir,** tu dispositivo cambia al azar entre un tercio y la mitad de tus respuestas. Así, ninguna respuesta suelta prueba lo que contestaste. Pero si alguien supiera cuál es tu envío, podría deducir tu perfil general; por eso nada lo vincula a ti.
> **No se envía:** ni tu IP, ni tu nombre, ni la hora, ni lo que escribiste, ni tu resultado, ni tu cercanía a ningún partido.
> **Cómo llega:** a través de un intermediario de otra entidad, para que tu IP no llegue a nuestro servidor, que tampoco anota quién se conecta.
> **Cuánto se guarda:** tu envío espera hasta 120 días a poder sumarse con los de al menos otras 10 personas, y el historial del almacén lo conserva hasta 30 días más. Después solo quedan recuentos.
> **Después:** sale en unos minutos y hasta entonces puedes cancelarlo. Si pasa más de un día sin salir, te lo volvemos a preguntar. Una vez enviado no podemos encontrarlo ni borrarlo, porque no sabemos cuál es el tuyo.
> Solo para mayores de 18 años. [Ver exactamente qué se enviaría]
> Al pulsar «Aportar mis respuestas» aceptas que tratemos estas respuestas, que reflejan opiniones políticas, solo para estadísticas públicas agregadas.
> [Aportar mis respuestas] [No, gracias]
> 12.340 personas han aportado sus respuestas · Ver el panel

**Obligaciones (iguales en todas las variantes):**
- **Botones (D-022):** mismo tamaño, estilo, color y contraste; ninguno preseleccionado; orden fijo; prueba e2e (DP-16). Quitar el rechazo de la primera pantalla sube la aceptación 22–23 pp y es un patrón engañoso [FD32] [FD33].
- **«No, gracias» no envía nada** (I5): ni baliza ni contador.
- **Consentimiento explícito y separado** (art. 9.2.a RGPD [FD36]; [FD33]): sin casillas premarcadas [FD34], sin cuenta y sin mezclarlo con las condiciones de uso ni con la IA.
- **Edad y contexto:** el tramo de edad es obligatorio y empieza en 18. El resto viene de «Tu situación», editable, con «Prefiero no decirlo».
- **Vista previa:** el registro ya aleatorizado, en lenguaje claro, con lo que cambió el azar marcado.
- **Contador:** envíos aceptados, redondeado a la decena. Llega en un archivo estático que la web carga para todo el mundo al abrirse, así que pedirlo no revela quién ve la pantalla. Se congela en veda (§9).
- Sin cuenta atrás, culpa, premios ni desbloqueos.

**Retirada.** El envío espera de 0 a 10 minutos. Si se cierra la página, sale en la siguiente visita; si han pasado más de 24 horas, antes se vuelve a preguntar, y a los 30 días se descarta. Hasta que sale, se cancela en la pantalla o en «Tus datos», y borrar todos los datos lo cancela. Ya enviado, no se puede retirar ni consultar: nada lo vincula a la persona (art. 11 RGPD), y lo publicado sigue publicado.

**Variantes del mensaje,** solo si hay con qué medirlas (§10); si no, el mensaje de control:

| Se puede probar (mensaje) | Nunca se prueba (obligación) |
|---|---|
| Motivo: colectivo neutro (control), privacidad primero o devolución («verás tus respuestas junto a las de miles») | Peso, tamaño, color u orden de los botones |
| Vista previa abierta o plegada | Pedirlo antes del resultado o más de una vez |
| Aviso neutro al empezar («al final te preguntaremos…») o ninguno | Premarcar, presionar o premiar; ocultar información; condicionar algo |

## 4. Qué se envía

### 4.1 Respuestas cerradas

- Una por pregunta presentada, en el orden canónico del banco, con el id estable de la opción (no su posición en pantalla, que se baraja).
- **Categorías:** las 4 o 5 opciones, «no lo tengo claro» y «sin respuesta cerrada» (saltada, o texto propio sin opción confirmada). El texto nunca sale.
- **Importancia por bloque,** si el banco la pide: viaja con el mismo ruido (k-RR, ε = 2, k = niveles + 1), porque también es una opinión.
- **Variantes de un caso según «Tu situación»** (inquilino o propietario, por ejemplo): comparten ID de caso y de opción, y la variante vista nunca viaja, porque revelaría el contexto sin ruido (M7).
- **No va la posición en los ejes:** se recalcula en el servidor; enviarla anularía el ruido.

**Qué preguntas vio.** Si el recorrido depende de las respuestas, como la exprés adaptativa del plan de octubre, saber qué preguntas vio la persona revela respuestas sin ruido. Modo A (recorrido no adaptativo): un mapa de bits en claro. Modo B (adaptativo): viajan todas las del banco y «sin respuesta cerrada» entra en el sorteo. Error típico de una opción del 20 % con 2.000 donantes y k = 7 (cálculo propio, `stats/simulaciones/calc_modos.py`):

| Pregunta vista por | Modo A | Modo B |
|---|---|---|
| Todos | 1,8 pp | 1,8 pp |
| La mitad | 2,6 pp | 3,1 pp |
| Uno de cada seis | 4,4 pp | 8,1 pp |

**Requisitos para `spec/producto-v2.md`:** recorridos que no dependan de las respuestas y variantes de caso con ID compartidos.

### 4.2 Contexto en tramos gruesos

| Variable | Tramos | Viaja | Por qué |
|---|---|---|---|
| Edad | 18–29, 30–44, 45–64, 65+ | Exacta, obligatoria | Ponderación; asegura 18+ |
| Sexo | Mujer, hombre, prefiero no decirlo | Exacta | «Otro» crearía celdas de una persona |
| Zona NUTS-1 | Noroeste, Noreste, Madrid, Centro, Este, Sur (con Ceuta y Melilla), Canarias; prefiero no decirlo (y quien vive fuera) | Exacta | 19 comunidades disparan la unicidad |
| Estudios | Hasta ESO; Bachillerato o FP media; superiores | Exacta | CINE 0–2, 3–4 y 5–8, como el INE |
| Una extra sorteada | Tamaño del municipio (hasta 10.000 habitantes, hasta 100.000, más); situación laboral (con empleo, en paro, jubilación o pensión, otra); vivienda (propiedad, alquiler, otra) | k-RR, ε = 3 | Sin ruido dejaría entre el 36 % y el 58 % de los registros en celdas de menos de 11 con 10.000 donantes (investigación, §2.1) |

La comunidad autónoma entra como cuarta extra desde 20.000 donantes. **Nunca:** año de nacimiento, el municipio (solo su tamaño), código postal, ingresos, patrimonio, origen, pertenencia, medios ni termómetro.

### 4.3 Formato del registro

JSON de esquema cerrado, rellenado hasta 2 KiB exactos (el tamaño no delata nada) y encapsulado con OHTTP:

```json
{ "esquema": 1, "banco": 1,
  "nucleo": { "edad": 3, "sexo": 1, "zona": 5, "estudios": 3 },
  "extra": { "variable": 2, "valor": 4 },
  "vistas": "<mapa de bits, solo en modo A>",
  "respuestas": [3, 0, 6, 2, 1], "importancia": [2, 0, 3],
  "ficha": "<ficha anónima del emisor>", "pow": 1839201,
  "relleno": "<hasta 2 KiB>" }
```

- **Códigos:** 0 = «prefiero no decirlo» o «sin respuesta cerrada»; 1 = «no lo tengo claro»; 2 en adelante, opciones por id. Respuestas, importancia y `extra.valor` ya llevan ruido. `esquema` fija ε, k y tramos; cambiarlos obliga a revisar la EIPD.
- **Sin** hora, identificadores, idioma, agente de usuario, variante del caso ni variante del mensaje. El servidor rechaza campos desconocidos, valores fuera de rango, otro tamaño, fichas inválidas o repetidas y pruebas de trabajo inválidas.

## 5. Anonimización en origen

### 5.1 Mecanismo

Respuesta aleatorizada generalizada (k-RR), por pregunta y con `crypto.getRandomValues`. La respuesta real sale con probabilidad p; cada una de las otras k − 1, con q (cálculo propio, `calc_spec.py`, apartado 1):

`p = e^ε/(e^ε + k − 1)`, `q = 1/(e^ε + k − 1)`, `p/q = e^ε`

| Campo | ε | k | p | q |
|---|---|---|---|---|
| Importancia con 4 niveles | 2 | 5 | 0,649 | 0,088 |
| Caso con 4 opciones | 2 | 6 | 0,596 | 0,081 |
| Caso con 5 opciones | 2 | 7 | 0,552 | 0,075 |
| Extra con 3 o 4 tramos | 3 | 3 / 4 | 0,909 / 0,870 | 0,045 / 0,043 |
| Comunidad (desde 20.000) | 3 | 19 | 0,527 | 0,026 |

- OUE y OLH solo superan a k-RR si k > 3e^ε + 2, unos 24 con ε = 2 [FD1].
- Un límite por persona (Apple usa ε ≤ 8 [FD3]) dejaría unas 2 preguntas por donante y ningún grupo publicable con 10.000 donantes. Con ε = 2 por respuesta, la varianza se multiplica por 3,5 (k = 6) o 3,9 (k = 7) (`ldp_calc.py`, apartados 1 y 2).

### 5.2 Estimador y varianza

Para una pregunta, un grupo de n donantes y una categoría v, con `λ̂_v = n_v/n` (ponderada: `Σ_c w_c·n_{v,c} / Σ_c w_c·n_c`, siendo c la celda del núcleo):

- `θ̂_v = (λ̂_v − q)/(p − q)`, insesgado.
- `Var(θ̂_v) = λ_v(1 − λ_v)/[n(p − q)²] = θ_v(1 − θ_v)/n + [q(1 − q)/(p − q)² + θ_v(1 − p − q)/(p − q)]/n`: muestreo más aleatorización ([FD1], teorema 2).
- Reparto entre quienes eligieron opción: `π̂_v = θ̂_v / Σ_opciones θ̂`; «no lo tengo claro»: `θ̂_1/(1 − θ̂_0)`. Varianza por el método delta o bootstrap; para mostrar, proyección al símplex [FD2]. La media `Σ_v valor_v·π̂_v` solo se usa para el total (§1).
- Cruce con la extra: `(P_y⁻¹ ⊗ P_x⁻¹)·λ̂`. Inflación: `D_LDP = λ(1 − λ)/[(p − q)²·π(1 − π)]` ≈ 3,9 con k = 7.

### 5.3 Qué protege y qué no

- **Protege cada respuesta suelta:** la enviada es la real con p = 0,55–0,65, y ninguna respuesta real hace un envío más de e² ≈ 7,4 veces más probable que otra.
- **No protege el perfil:** el ε acumulado (120 con 60 preguntas) no garantiza nada. Quien vincule un registro a una persona acierta el lado de su posición en un eje (si |posición| ≥ 1) el 95 % de las veces con 12 preguntas por eje y el 81 % con 4 (`stats/simulaciones/profile_attack.py`, k = 6). **La protección real depende de que el registro no se pueda vincular** (§6 y §7), y así lo dice la pantalla.
- **No protege el núcleo,** que viaja exacto: lo protegen los tramos, los lotes de 11 y que no haya microdatos.
- **Depende del cliente:** uno modificado puede enviar sin ruido (solo se expone a sí mismo) o envenenar (§6.3).
- Se comunica como «ε = 2 por respuesta», nunca como «privacidad diferencial garantizada».

## 6. Transporte y servidor

### 6.1 Recorrido

Dispositivo → **relé** (otra entidad: ve la IP, no el contenido) → **pasarela** (nuestra: ve el contenido, no la IP) → **cola por celda** → **contadores** → **instantánea mensual**.

| Pieza | Regla |
|---|---|
| Cifrado | OHTTP [FD11]. Configuración de clave en el código publicado, igual para todos, para no rastrear con claves distintas (§7 de la RFC) |
| Relé | De otra entidad: no puede operarlo quien opera la pasarela (§6 de la RFC). Quita cabeceras; contrato sin registros con IP o con retención mínima declarada. La misma entidad emite las fichas anónimas (§6.3) |
| Espera | De 0 a 10 minutos al azar, en el dispositivo |
| Pasarela | Descifra y valida esquema, ficha y prueba de trabajo; no registra contenido ni IP del relé |
| Cola | Tabla `WITHOUT ROWID`: clave aleatoria, celda del núcleo y semana de llegada |
| Agregación | Diaria. Una celda se suma al acumular 11 envíos: se barajan, se suman en una transacción y se borran. La extra, aparte, en lotes de 11 por variable y valor. A los 90 días, lo pendiente pasa a la celda sin zona; a los 120, a edad × sexo; si no llega a 11, se descarta y se cuenta |
| Contadores | n por celda; recuentos por celda, pregunta y categoría, y por extra, valor, pregunta y categoría. Bastan para el raking y los estimadores |
| Conservación | Cola: 120 días más el historial del almacén (D1 Time Travel: 30 días en el plan de pago, 7 en el gratuito [FD15]). Contadores: lo que dure la versión del banco. Lo dice la pantalla (§3) |

**¿Por qué no sumar cada envío al llegar?** Un contador que sube con un solo envío se aísla restando dos copias, y D1 guarda 30 días de copias; con lotes de 11, toda resta mezcla al menos a 11 personas. Si el abogado exige que nadie vea filas, cabe agregar entre dos entidades (Prio/DAP, como ENPA o Firefox con Divvi Up [FD19]) [no verificado: acceso y precio].

### 6.2 Encaje con Cloudflare (D-019) y la otra entidad

- **Dónde:** la web en Pages; pasarela, cola y contadores en un Worker con D1, en un subdominio propio.
- **Sin registros de acceso (P-021):** los Workers nuevos traen los registros (logs) activados al 100 % [FD16]. Hay que fijar `observability.enabled = false`, sin Logpush ni Tail, con prueba en CI.
- **Pasarela:** propia, con `@hpke/ohttp` [FD18], o el OHTTP Gateway de Cloudflare (anunciado el 2-10-2026; beta cerrada y de pago [FD13]; comprarlo es puerta de Guille).
- **El relé no puede ser Cloudflare:** su Gateway no descifra lo que llega desde la propia Cloudflare [FD13], y su OHTTP Relay (Enterprise) guarda IP y metadatos unos 124 días [FD14].
- **Residual:** Cloudflare aloja web y pasarela y podría correlacionar por tiempo visita y envío; lo reducen la espera y el contrato de encargo. Falta saber qué metadatos guarda sin registros activados [no verificado].

| Otra entidad (relé y fichas) | A favor | En contra |
|---|---|---|
| Fastly OHTTP Relay [FD17] | Gestionado; lo usan Chrome y Firefox | Acceso y precio para una asociación pequeña; no consta que emita fichas [no verificado] |
| Universidad con convenio | Encaja con un acuerdo académico; audita | Opera un relé y un emisor abiertos [FD18] |
| Entidad sin ánimo de lucro de derechos digitales | Confianza pública | Capacidad técnica [no verificado] |

Nunca la asociación, Guille ni Cloudflare.

### 6.3 Antifraude sin identificadores

- **Fichas anónimas** (tipo Privacy Pass [FD12]): la entidad del relé las emite con un límite por cliente (por ejemplo, 3 al día) y no puede vincularlas al envío, que va cifrado. La pasarela solo acepta envíos con ficha válida, no sabe a quién se emitió y guarda el resguardo de cada ficha canjeada solo hasta que caduca, para que no se use dos veces. El límite exige que esa entidad lleve un recuento efímero por cliente, acotado por contrato; nosotros no vemos ninguna IP [no verificado: qué candidatas pueden emitirlas].
- **Prueba de trabajo no interactiva:** `SHA-256(registro ‖ nonce)` con unos 20 bits a cero. Solo frena lo barato: 1–2 s en un móvil, milisegundos en código nativo. Sin reto del servidor, que vincularía IP y envío.
- **Marca local** «ya aporté (banco 1)».
- **Cuarentena estricta por lote:** duplicados exactos (dos donantes honestos coinciden en 40 respuestas con probabilidad del orden de 10⁻¹⁷), picos de más de 3 veces la mediana de 7 días y desplazamientos coordinados. El lote sospechoso se retiene y se decide por escrito; si se descarta, el panel lo dice.
- **Sin CAPTCHA ni Turnstile:** Cloudflare vería IP y token antes del envío.
- **Riesgo residual: medio (R8).** El ruido amplifica el envenenamiento: un envío falso pesa `(1 − q)/(p − q)` ≈ 1,9, y un 1 % de falsos mueve una opción 1,7 pp, frente a 0,8 sin ruido ([FD4]; `calc_spec.py`, apartado 7).

## 7. Análisis de reidentificación

**Método:** intruso motivado [FD6] y riesgos del GT29 [FD7]: singularización, vinculación e inferencia. El intruso puede saber que la persona aportó: una expareja, un empleador, un periodista, el operador o quien obtenga una filtración.

**Cuasi-identificadores:** todo el contexto, el vector de respuestas, la IP, la hora, el orden, el tamaño del envío y cualquier resultado compartido.

**Resultados** (investigación, §2.1; cálculo propio con `ldp_calc.py`, apartado 5; variables independientes y márgenes de población):

| Contexto | Celdas | Únicos / en celdas < 11, con 2.000 | Ídem, con 10.000 |
|---|---|---|---|
| Amplio (edad 6, sexo, comunidad, tamaño 5, estudios 4, laboral 5, vivienda 3) | 68.400 | 81 % / 100 % | 50 % / 99 % |
| Grueso (edad 4, sexo, zona, tamaño 3, estudios 3, laboral 4, vivienda 3) | 6.048 | 43 % / 100 % | 12 % / 75 % |
| **Núcleo (edad 4, sexo, zona, estudios 3)** | 168 | 0,2 % / 27 % | 0 % / 0,2 % |
| Núcleo + tamaño 3 | 504 | 4 % / 79 % | 0 % / 10 % |

- **k mínimo, 11:** riesgo por registro ≤ 1/11 ≈ 0,09, el umbral de la EMA y Health Canada [FD10] [FD9]. Lo garantiza la cola.
- Con 15 atributos se reidentifica al 99,98 % [FD5]; por eso el núcleo tiene 4. La autoselección crea más celdas pequeñas que estos márgenes.

**Plantilla** (una hoja por versión del esquema, en `stats/reidentificacion/`):

| Campo | Qué registrar |
|---|---|
| 1. Datos | Esquema, tramos, ε, fecha |
| 2. Entorno | Qué se publica, quién accede, conservación |
| 3. Intrusos | Quién, qué sabe (que aportó, edad, zona, un resultado compartido), qué ganaría |
| 4. Vías | Singularización; vinculación por IP, hora, orden o tamaño; perfil compartido; restas entre instantáneas |
| 5. Métricas | % en celdas < 11, unicidad, riesgo medio `Σ_c(1/f_c)/n`, descartes, acierto del ataque al perfil |
| 6. Ensayo | Un equipo ajeno busca registros plantados con fuentes abiertas |
| 7. Riesgo residual | Controles y nivel justificado (la anonimización es gradual [FD8]) |
| 8. Decisión | Responsable, fecha, próxima revisión |

**Cuándo:** primero con sintéticos de 2.000, 10.000 y 50.000 donantes y autoselección conocida (60 % de universitarios, 30 % de 18 a 29 años; DP-13); después, con reales, al mes de abrir, a los tres meses, cada seis y con cada cambio de esquema. El resumen se publica.

## 8. Publicación

### 8.1 Umbral

- **Se publica** el dato de un grupo si `n_g ≥ 100` y `n_eff ≥ 100`; se marca **«orientativo»** si `n_eff < 300`. Con `n_eff = n_g·a/(D_LDP·D_w,g)`: a, la parte del grupo que vio la pregunta; D_LDP = 3,9; `D_w,g`, el efecto de diseño de Kish. En la extra, n_eff sale del bootstrap.
- n_eff = 100 da ±9,8 pp para un 50 %, y 300 da ±5,7 pp. En donantes (k = 7, D_w = 1,5; cálculo propio, `calc_modos.py`): unos 620 y 1.850 por grupo si todos ven la pregunta, el doble si la ve la mitad.
- **Justificación:** el INE no publica con menos de 100 observaciones y marca hasta 500 [FD20]; el CIS pide 100 entrevistas por comunidad (±9 a 11,5 pp) [FD23]; EU-SILC no publica con menos de 20 [FD21]; la ONS exige un CV del 20 % [FD22], y Eurostat, 10 unidades por celda [FD24]. Aquí se pide más por el ruido y la autoselección.
- **Qué se verá:** con 2.000 donantes, el total y el sexo; con 10.000, también edad, estudios y las zonas grandes; con 50.000, casi todo, incluida edad × sexo.

### 8.2 Supresión y redondeo

Un grupo suprimido se deduce restando del total. Por eso: (1) se fusiona con el vecino (65+ con 45–64; Canarias con Sur); (2) si no se puede, se suprime también el siguiente más pequeño; (3) «prefiero no decirlo» no se publica, y con redondeo a 1 pp una categoría de menos del 0,5 % queda oculta. **Redondeo:** porcentajes enteros, medias a la décima y n a la cincuentena.

### 8.3 Particiones, cadencia y avisos

- **Particiones fijas,** de una variable: total, edad, sexo, zona, estudios, tamaño del municipio, situación laboral y vivienda. Edad × sexo, solo cuando sus 8 celdas pasen el umbral. Sin filtros, fechas a elegir ni API.
- **Por grupo, solo repartos por caso** (I7): ni medias de caso ni medias de eje. Aun así, con los repartos y los valores publicados de cada opción se puede rehacer una media por grupo y acercarse a una afinidad agregada: es el riesgo residual de R4, que valora el abogado.
- **D07 (modelo territorial), nunca por zona NUTS-1** (M8): mezclaría territorios muy distintos. Solo por comunidad autónoma, cuando entre, y con revisión del panel plural.
- **Cadencia:** una instantánea el primer lunes de cada mes; un grupo solo cambia con 100 altas o más; en veda se aplaza (§9). La primera con datos reales necesita el OK de Guille (D-021).
- **Aviso en cada gráfico,** bajo el subtítulo del §1: «Describe a quienes han usado Entenderse y han querido aportar sus respuestas, no a una muestra al azar de España. La ponderación corrige edad, sexo, zona y estudios, no el interés por la política». En WhoGetsMyVote, quienes aceptaron estaban más interesados en la política (46 % frente a 31 %) [FD30].

### 8.4 Ponderación con el INE (opcional)

1. **Raking** sobre la población de 18 años o más: edad × sexo y zona, de la Estadística Continua de Población (tabla 59238); estudios × edad en dos tramos, del Censo anual (67573) o la EPA (65289) [FD25]. «Prefiero no decirlo» queda como celda propia sin ajuste; se fusionan las categorías con menos del 2 % de la muestra [FD26].
2. **Recorte** de pesos a entre 0,2 y 5 veces la media, repitiendo hasta converger. Se publican `D_w = n·Σw²/(Σw)²` y n_eff.
3. **Sin ponderar:** tamaño del municipio, situación laboral y vivienda, que viajan con ruido y sin la celda del núcleo; sirven para comparar la muestra con el INE (tablas 73029, 65292 y 9997).
4. **Vista por defecto:** ponderada, con interruptor «Sin ponderar» (decide Guille).
5. **Más adelante:** calibrar por interés por la política con el CIS, que corrige más que la demografía [FD27], o MRP; solo tras repetir el §7.

### 8.5 Incertidumbre y método

- **Intervalo de credibilidad del 95 %** por bootstrap paramétrico (500 réplicas que remuestrean recuentos por celda y rehacen raking y desaleatorización) o Dirichlet-multinomial con P conocida: `Var(π̂_w) ≈ D_w·D_LDP·π(1 − π)/(n·a)`. Si se publica la media de eje del total, usa una cota conservadora, porque los contadores no guardan covarianzas.
- **Texto:** «Intervalo de credibilidad del 95 %. Supone que la ponderación corrige la autoselección. No es un margen de error» [FD28].
- **Método publicado:** ε, k, p y q, tramos, umbrales, tablas del INE con fecha, código de `stats/`, donantes, descartes y supresiones por instantánea, resumen del §7 y registro de cambios.

## 9. Calendario de congelación

**Regla única** (M3; `spec/legal.md` y `spec/producto-v2.md` remiten aquí). Ante cualquier elección en España (generales, europeas, autonómicas, municipales, también parciales, y referendos), de las 0:00 de D−5 a las 0:00 de D+1, siendo D el día de la votación, no se publica, actualiza ni difunde **ningún dato agregado** de las donaciones: ni instantáneas, ni panel, ni contador, ni cifras sueltas en redes, boletín o prensa. El panel y el contador muestran el último valor con un aviso [punto para el abogado]. El resto de la web, incluida la comparación individual, sigue igual (D-008).

**Por qué.** El art. 69.7 LOREG prohíbe publicar, difundir o reproducir sondeos electorales en los cinco días anteriores al de la votación (multa de 3.000 a 30.000 €, art. 153.2) [FD42]. Para la JEC es sondeo cualquier estudio del apoyo a candidaturas, incluidos los paneles web y los encubiertos (acuerdo 93/2022); lo decisivo es preguntar por las preferencias políticas de los participantes o estimar resultados (acuerdo 116/2026) [FD43]. Sin voto ni estimaciones, el panel no debería ser un sondeo; congelar es prudencia (D-002). Añado el día de la votación como margen.

| 2027 | Fecha |
|---|---|
| Elecciones | Municipales; autonómicas en Asturias, Baleares, Canarias, Cantabria, Castilla-La Mancha, Comunitat Valenciana, Madrid, Murcia, Navarra y La Rioja; Ceuta y Melilla [FD44] [lista de autonómicas no verificada en fuente oficial] |
| Votación | 23 de mayo (cuarto domingo, art. 42.3) |
| Convocatoria | Decreto el 29 de marzo; BOE el 30 |
| Campaña | Del 7 al 21 de mayo (art. 51: día 38 desde la convocatoria publicada; el apartado 8 de `calc_spec.py` cuenta desde el decreto y da el 6) |
| Veda legal | Del 18 al 22 de mayo |
| Congelación | De las 0:00 del 18 a las 0:00 del 24 de mayo |

**Procedimiento:** `data/calendario-electoral.json` con fecha, ámbito y boletín; revisión semanal de convocatorias (las ordinarias salen 54 días antes; las anticipadas, parciales y referendos entran al convocarse); el trabajo de publicación se niega a publicar dentro de la ventana (DP-15).

**Para el abogado:** ¿es el panel un sondeo (art. 69)? ¿Basta con no actualizar o hay que retirarlo? ¿Congelar desde la convocatoria? ¿Una elección parcial o autonómica congela todo? ¿Consultar a la JEC?

## 10. Indicador clave: tasa de aceptación

- **Definición:** aportaciones / vistas de la pantalla de donación; intervalo de Wilson.
- **Qué se mide sin salidas nuevas:** el numerador, con los envíos aceptados. El denominador exige contar vistas, una salida de datos que el encargo no prevé («la única salida de datos es la donación»).
- **Por defecto (I5):** ninguna baliza. «No, gracias» no envía nada. Contadores (P-017) y modo simulación (P-008): no hasta que Guille decida.
- **Si Guille aprueba P-017:** la vista y el «sí» se cuentan por el relé, con espera aleatoria y solo con la variante del mensaje; nunca directos ni con IP. El servidor suma por día y variante, sin hora ni sesión, y conserva 25 meses como máximo [FD35]. Para comparar variantes (α = 0,05, potencia del 80 %, tasa del 30 %): de 1.250 a 1.380 vistas por variante para detectar 5 pp, y de 3.550 a 3.760 para 3 pp (`calc_spec.py`, apartado 5).
- **Referencias:** el 28–30 % aceptó la encuesta posterior de WhoGetsMyVote [FD30]; en torno al 20 % compartió sus datos en ENPA [FD31].

**Beta (desde el 15-ene-2027, de 20 a 50 personas).**
- La pantalla no está en el recorrido. El cuestionario voluntario de la beta enseña su texto (§3) y pregunta «¿Aportarías tus respuestas?» (sí, no, no sé) y «¿Qué crees que se enviaría?».
- **Sesgo al alza:** decir que sí no cuesta nada. El 79 % se declaró dispuesto a donar y lo hizo el 48 % de ellos; en Ohme y otros (2021), el 76 % frente al 15 % [FD29]. Los probadores, además, confían en Guille. Con 50 personas y un 30 %, el intervalo va del 19 % al 44 % (`calc_spec.py`, apartado 6).
- **Modo simulación (P-008), solo si Guille lo aprueba:** la misma pantalla con el aviso «Estamos en pruebas: no se envía ninguna respuesta»; los recuentos, por el relé o en lotes diferidos, fuera de Cloudflare Access (guarda 24 h el correo y la IP de cada probador, P-021) y leídos solo como total de la beta, porque con pocas personas conocidas un recuento diario señala a alguien. Nunca en la web pública antes del dictamen (P-014).
- Al abrir la donación, la tasa real se mide con P-017, si se aprueba.

## 11. Borrador de EIPD (art. 35 RGPD)

**Obligatoria:** gran escala de categorías especiales (art. 35.3.b) y criterios 4, 7 y 10 de la lista de la AEPD [FD38] (quizá el 11: tras el envío no se pueden ejercer derechos). **Se completa y firma antes de abrir la donación;** se revisa si cambian esquema, ε, relé o proveedor. Método: guía de la AEPD [FD39].

**Descripción.** Finalidad: estadística pública agregada de opiniones sobre casos cotidianos y del contexto de quien las da (art. 89 RGPD). Responsable: la asociación (D-004); encargados: Cloudflare y la entidad del relé y de las fichas. Interesados: mayores de 18 que aceptan (escenarios de 2.000, 10.000 y 50.000 al año). Datos: respuestas e importancias aleatorizadas (opiniones políticas, art. 9), núcleo exacto, una extra aleatorizada y versión del banco. Ciclo: dispositivo → relé → pasarela → cola (≤ 120 días más 30 de historial) → contadores → instantáneas. Transferencias: Cloudflare (EE. UU., Marco de Privacidad UE-EE. UU.) y la entidad del relé, según contrato.

**Necesidad y proporcionalidad.**
- **Idoneidad:** sin respuestas no hay panel, y el CIS no pregunta estos casos.
- **Necesidad:** solo respuestas cerradas, cuatro variables y una extra con ruido; nada de texto, voto, ejes, IP ni hora. Alternativas valoradas: un panel de encuestas externo (caro y con otra finalidad) o no publicar.
- **Proporcionalidad:** beneficio colectivo frente a un riesgo residual medio.
- **Base jurídica:** consentimiento explícito (art. 9.2.a), limitado por el art. 9.1 LOPDGDD [FD37] y el caso «Gigaencuesta» [FD40]. Es la pregunta central.
- **Derechos:** la información del art. 13 (con el plazo de conservación) está en la pantalla; art. 11, porque no hay identificación; retirada antes del envío, con reconfirmación a las 24 horas.

**Riesgos** (probabilidad e impacto antes de las medidas; residual con la escala de la AEPD):

| Riesgo | Prob. | Impacto | Medidas | Residual |
|---|---|---|---|---|
| R1. Reidentificar a un donante y deducir su perfil | Media | Alto | Relé, sin hora, lotes de 11, ruido, sin microdatos, aviso honesto en la pantalla | Medio-bajo |
| R2. Vincular IP y envío (colusión, registros, configuración, balizas) | Media | Alto | Entidades distintas, contratos, registros apagados con prueba, clave común, sin balizas directas | Bajo |
| R3. Brecha en la cola o los contadores | Baja | Medio | Cola corta, lotes de 11, acceso mínimo | Bajo |
| R4. Lectura como sondeo o uso electoral, incluida la afinidad agregada que se derivaría de medias por eje y grupo | Media | Alto | Sin voto ni partidos; por grupo, solo repartos por caso; sin medias de eje por grupo; congelación; avisos | Medio |
| R5. Estigmatizar a un colectivo o un territorio | Media | Medio | Particiones fijas, umbral, D07 nunca por zona, avisos, lenguaje neutro | Bajo |
| R6. Consentimiento viciado | Media | Alto | Pantalla única y completa, botones simétricos, nada condicionado | Bajo |
| R7. No poder retirar ni acceder tras el envío | Alta | Medio | Aviso previo, cancelación antes del envío, reconfirmación a las 24 h | Medio |
| R8. Envenenamiento organizado (código nativo, granjas de dispositivos) | Alta | Medio | Fichas anónimas con límite por cliente, prueba de trabajo, cuarentena estricta, aviso en el panel | Medio |
| R9. Donaciones de menores | Media | Medio | Solo 18+, tramo obligatorio | Medio-bajo |
| R10. Transferencias a EE. UU. | Media | Medio | Marco de Privacidad, encargo, datos aleatorizados sin IP | Bajo |
| R11. Desvío de finalidad (cesión a partidos, venta) | Baja | Alto | Estatutos, compromiso público, código abierto, solo contadores | Bajo |

**Riesgo residual global: medio** (R4, R7, R8 y la base jurídica). Si el abogado lo ve alto, consulta previa a la AEPD (art. 36).

**Lo que valida el abogado:**
1. Si la finalidad principal es identificar la ideología (art. 9.1 LOPDGDD) y si cambia al enviar solo respuestas aleatorizadas.
2. Si lo recibido es anónimo para el responsable (considerando 26; SRB, ap. 77–86 y 111; Lindenapotheke, ap. 90 [FD41]).
3. Si el clic basta como consentimiento explícito o hace falta casilla o doble confirmación.
4. Cómo se cumple el art. 7.3 sin registros individuales.
5. La edad mínima de 18 años y la cola de 120 días.
6. Los contratos con Cloudflare y con la entidad del relé, incluido su recuento efímero por cliente para las fichas.
7. Si los repartos por caso y grupo dejan derivar una afinidad agregada (R4; pregunta 19 de `spec/legal.md`).
8. Las preguntas electorales del §9 y si conviene consultar a la AEPD.

## 12. Tareas de implementación

ID provisionales. P0: antes del 1-mar-2027. P1: antes de abrir la donación.

| ID | Tarea | Quién | P | Depende de | Hecha cuando |
|---|---|---|---|---|---|
| DP-01 | Esquema `donacion-1` (zod) y códigos por versión del banco | Claude | P0 | Banco v1 | Rechaza campos, valores y tamaños indebidos |
| DP-02 | `stats/aleatorizar`: k-RR en el dispositivo | Claude | P0 | DP-01 | Frecuencias = p y q (χ², 10⁶ sorteos); sin `Math.random` |
| DP-03 | `stats/estimar`: estimador, varianza, condicionales, símplex, cruces | Claude | P0 | DP-02 | Insesgado; cobertura del 95 % en simulación |
| DP-04 | `stats/ponderar`: raking, recorte, D_w, n_eff; tablas en `fuentes/ine/` | Claude | P0 | DP-03 | Reproduce los márgenes del INE |
| DP-05 | `stats/publicar`: umbral, supresión, redondeo, particiones (por grupo, solo repartos), 100 altas | Claude | P0 | DP-04 | Ningún suprimido se deduce por resta; sin medias por grupo |
| DP-06 | Donantes sintéticos simétricos y con autoselección conocida | Claude | P0 | DP-01 | Recupera los parámetros |
| DP-07 | Worker: pasarela OHTTP, validación, cola, lotes de 11, contadores | Claude | P0 | DP-01 | Ningún contador sube con menos de 11 |
| DP-08 | Sin registros de acceso: observabilidad, Logpush y Tail apagados | Claude | P0 | DP-07 | La CI falla si se activan |
| DP-09 | Antifraude: fichas anónimas, prueba de trabajo, cuarentena estricta, marca local | Claude | P1 | DP-07, DP-18 | Sin ficha válida no entra nada; retiene un lote con duplicados |
| DP-10 | Contador público en archivo estático; contadores de la tasa por el relé, solo si se aprueba P-017 | Claude | P1 | DP-07 | Ninguna petición al ver la pantalla ni al pulsar «No, gracias» |
| DP-11 | Pantalla y vista previa (ocultas hasta el dictamen), reconfirmación a las 24 h y cancelación al borrar; simulación solo si se aprueba P-008 | Codex | P0 | DP-02 | Texto del §3; AA; criterio de X-301 |
| DP-12 | Panel con sintéticos marcados, solo en el entorno privado | Codex | P0 | DP-05, DP-06 | Marca en cada gráfico e imagen; nada público hasta el dictamen |
| DP-13 | Reidentificación con sintéticos (plantilla del §7) | Claude + revisor independiente | P0 | DP-06, DP-07 | Hoja firmada |
| DP-14 | Página de método | Claude | P0 | DP-05 | Cubre el §8.5 |
| DP-15 | Calendario electoral y bloqueo de publicación | Claude | P0 | DP-05 | No publica entre las 0:00 del 18-5-2027 y las 0:00 del 24-5-2027 |
| DP-16 | e2e: igualdad visual de los botones | Codex | P0 | DP-11 | Estilos iguales en móvil y escritorio |
| DP-17 | EIPD completa y paquete para el abogado (con `spec/legal.md`) | Claude | P1 | DP-13 | Firmada por el responsable |
| DP-18 | Buscar la entidad del relé y de las fichas, y preparar el convenio | Claude; firma Guille | P1 | — | Contrato firmado |
| DP-19 | Prueba de extremo a extremo con relé, fichas y datos sintéticos | Claude + Codex | P1 | DP-09, DP-18 | El Worker no ve IP de clientes |
| DP-20 | Preguntas de la donación en el cuestionario de la beta | Claude | P0 | — | Texto del §3, «¿Aportarías tus respuestas?» y «¿Qué crees que se enviaría?» |
| DP-21 | Copiar al repo, sin cambios, la investigación (`fuentes/investigacion/`) y los cuatro scripts (`stats/simulaciones/`) | Claude (director) | P0 | — | Hecho el 1-dic (C-114): copias idénticas y rutas existentes |

## 13. Fuentes (consultadas el 1-12-2026)

**Propias:** `fuentes/investigacion/investigacion-datos-publicos.md` (con sus 48 fuentes) y `stats/simulaciones/` (DP-21).

**Método y privacidad**
- [FD1] Wang, Blocki, Li y Jha, USENIX Security, 2017. https://www.usenix.org/system/files/conference/usenixsecurity17/sec17-wang-tianhao.pdf
- [FD2] Wang, Lopuhaä-Zwakenberg y otros, NDSS, 2020. https://arxiv.org/abs/1905.08320
- [FD3] Tang y otros (Apple), 2017. https://arxiv.org/abs/1709.02753
- [FD4] Cao, Jia y Gong, 2021. https://arxiv.org/abs/1911.02046 · Cheu, Smith y Ullman, 2021. https://arxiv.org/abs/1909.09630
- [FD5] Rocher, Hendrickx y de Montjoye, Nature Communications, 23-7-2019. https://doi.org/10.1038/s41467-019-10933-3
- [FD6] ICO, guía de anonimización, 28-3-2025. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/anonymisation/how-do-we-ensure-anonymisation-is-effective
- [FD7] GT29, Dictamen 05/2014 (WP216). https://www.aepd.es/documento/wp216-es.pdf
- [FD8] AEPD y SEPD, «10 malentendidos relacionados con la anonimización», 27-4-2021. https://www.aepd.es/guias/10-malentendidos-anonimizacion.pdf
- [FD9] AEPD, nota técnica sobre k-anonimidad, 2019. https://www.aepd.es/guias/nota-tecnica-kanonimidad.pdf
- [FD10] Branson y otros, Trials, 2020. https://pmc.ncbi.nlm.nih.gov/articles/PMC7029478/

**Transporte, fichas y Cloudflare**
- [FD11] RFC 9458, Oblivious HTTP, enero de 2024 (§6 y §7). https://www.rfc-editor.org/rfc/rfc9458
- [FD12] RFC 9576, 9577 y 9578, Privacy Pass, junio de 2024. https://www.rfc-editor.org/info/rfc9576
- [FD13] Cloudflare, «Announcing Cloudflare OHTTP Gateway», 2-10-2026. https://blog.cloudflare.com/announcing-cloudflare-ohttp-gateway/
- [FD14] Cloudflare, OHTTP Relay, aviso legal (act. 2-10-2026). https://developers.cloudflare.com/ohttp-relay/reference/legal/
- [FD15] Cloudflare, D1 Time Travel. https://developers.cloudflare.com/d1/reference/time-travel/
- [FD16] Cloudflare, Workers Logs. https://developers.cloudflare.com/workers/observability/logs/workers-logs/
- [FD17] Fastly, Oblivious HTTP Relay (act. mayo de 2023). https://docs.fastly.com/products/oblivious-http-relay
- [FD18] Relés y bibliotecas abiertos: https://github.com/payjoin/ohttp-relay · https://github.com/guardianproject/pog · https://jsr.io/@hpke/ohttp
- [FD19] ISRG, Divvi Up. https://divviup.org/about/

**Umbrales, ponderación e incertidumbre**
- [FD20] INE, Encuesta Anual de Estructura Salarial 2023, 28-5-2025. https://ine.es/dyngs/Prensa/EAES2023.pdf
- [FD21] Reglamento (CE) 1982/2003, EU-SILC. https://www.cso.ie/en/media/csoie/methods/surveyonincomeandlivingconditions/Reg_1982_of_2003_sampling_and_tracing.pdf
- [FD22] ONS, 1-5-2020. https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/employmentandemployeetypes/methodologies/measuringandreportingreliabilityoflabourforcesurveyandannualpopulationsurveyestimates
- [FD23] CIS, estudio 3544, febrero de 2026. https://www.cis.es/documents/d/guest/es3544marMT_a-pdf
- [FD24] Bond, Brandt y de Wolf (Eurostat), 2015. https://cros.ec.europa.eu/system/files/2024-02/Output-checking-guidelines.pdf
- [FD25] INE, tablas 59238, 67573, 65289, 73029, 65292 y 9997 (fichas en datos.gob.es, 2025–2026). https://www.ine.es/jaxiT3/Tabla.htm?t=59238
- [FD26] Battaglia, Hoaglin y Frankel, Survey Practice, 2009. https://doi.org/10.29115/SP-2009-0019
- [FD27] Pew Research Center, 26-1-2018. https://www.pewresearch.org/methods/2018/01/26/for-weighting-online-opt-in-samples-what-matters-most/
- [FD28] AAPOR, 2022. https://aapor.org/wp-content/uploads/2023/01/Margin-of-Sampling-Error-508.pdf

**Consentimiento y medición**
- [FD29] Keusch y otros, Field Methods, 2024 (cita a Ohme y otros, 2021). https://doi.org/10.1177/1525822X231225907
- [FD30] Germann y otros, European Journal of Political Research, 25-9-2026. https://doi.org/10.1017/S1475676526101753
- [FD31] Segal y otros, medRxiv, 2021. https://doi.org/10.1101/2021.06.04.21257951
- [FD32] Nouwens y otros, CHI, 2020. https://arxiv.org/abs/2001.02479
- [FD33] CEPD, directrices 05/2020, 03/2022 y 2/2023. https://edpb.europa.eu/system/files/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf
- [FD34] TJUE, Planet49, C-673/17, 1-10-2019. https://curia.europa.eu/juris/liste.jsf?num=C-673/17
- [FD35] AEPD, guía de cookies para medición de audiencia, enero de 2024. https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf

**Legal y electoral**
- [FD36] RGPD. https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807
- [FD37] LOPDGDD, consolidada a 27-12-2025. https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673
- [FD38] AEPD, lista de tratamientos que requieren EIPD. https://www.aepd.es/documento/listas-dpia-es-35-4.pdf
- [FD39] AEPD, «Gestión del riesgo y evaluación de impacto en tratamientos de datos personales», junio de 2021. https://www.aepd.es/guias/gestion-riesgo-y-evaluacion-impacto-en-tratamientos-datos-personales.pdf
- [FD40] AEPD, PS/00235/2015 y RR/00002/2016 («Gigaencuesta»). https://www.aepd.es/documento/reposicion-ps-00235-2015.pdf
- [FD41] TJUE, SRB, C-413/23 P, 4-9-2025, y Lindenapotheke, C-21/23, 4-10-2024. https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:62023CJ0413
- [FD42] LOREG, arts. 42.3, 51, 69 y 153 (act. 2-7-2026). https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672
- [FD43] JEC, acuerdos 93/2022 y 116/2026. https://www.juntaelectoralcentral.es/cs/jec/doctrina/acuerdos?anyosesion=2026&idacuerdoinstruccion=149155&idsesion=1108&template=Doctrina%2FJEC_Detalle
- [FD44] Diari de Tarragona, calendario electoral de 2027. https://www.diaridetarragona.com/espana/259024/elecciones-andaluzas-ultimo-gran-test-electoral-decisivo-2027.html

## 14. Choques con DECISIONES.md

No hay choques directos. Tensiones y añadidos que decide Guille:
1. **Indicador frente a principio:** el encargo hace de la tasa el indicador clave, pero contar vistas es una salida de datos que el principio no prevé. Sin P-017, la tasa real no tiene denominador; en la beta solo se estima con el cuestionario (§10).
2. **Encargo frente a D-015:** medir en la beta con la donación cerrada solo cabe con la pregunta voluntaria; la simulación, si Guille aprueba P-008.
3. **D-012 frente a P-014:** D-012 incluye en el lanzamiento el panel con datos sintéticos; por defecto, nada en público hasta el dictamen (I8).
4. **D-019:** el relé y el emisor de fichas son de otra entidad, no de Cloudflare: otro proveedor o un convenio, con contrato y quizá coste (puerta de Guille, D-021).
5. **D-002:** propongo congelar también el día de la votación (más estricto).
6. **D-004:** propongo no abrir sin la asociación inscrita, aunque el dictamen llegue antes.
7. **Plan de octubre:** una exprés adaptativa obliga al modo B, mucho más caro, y las variantes de caso deben compartir ID; son requisitos para `spec/producto-v2.md`.
8. **Sin decidir:** contexto, umbral y acuerdo con una universidad (P-012); las precisiones técnicas sobre registros y Access están en P-021, no en DECISIONES.md.
