# Lo que piensa España: donación y datos públicos

**Entenderse** (antes «Criterio y Empatía») · `spec/datos-publicos.md` · v0.1 · 1-dic-2026

Borrador de Claude para Guille y el abogado (D-017). Mandan DECISIONES.md (D-002, D-012, D-015, D-019, D-022). Base: investigaciones de datos públicos y legal del 1-dic-2026. «Cálculo propio»: fórmulas exactas o simulación con sus scripts. [no verificado]: sin confirmar en fuente abierta.

## 0. Cifras propuestas

| Tema | Propuesta |
|---|---|
| Ruido | k-RR por pregunta, ε = 2 (respuesta real con p = 0,55–0,60) |
| Contexto | Núcleo exacto (edad 4, sexo, zona NUTS-1, estudios 3) y una extra sorteada con ε = 3 |
| Servidor | Relé OHTTP de otra entidad; sin registros; contadores que suben en lotes de 11 |
| Umbral | n ≥ 100 y n_eff ≥ 100; «orientativo» si n_eff < 300 |
| Congelación | De D−5 a D+1; en 2027, del 18 al 23 de mayo |
| Indicador | Sí / vistas; 1.300 vistas por variante para detectar 5 pp |

## 1. Propósito y límites

«Lo que piensa España» devuelve a la gente lo que responden quienes aportan sus respuestas (D-002).

**Se publica,** agregado, por particiones fijas y con intervalo (§8): por caso, el reparto de opciones, el % de «no lo tengo claro» y la media en la escala −2…+2; por eje, la media de sus casos, sin partidos al lado; y el contexto de quienes aportan frente al INE, para que se vea el sesgo.

**Nunca:** voto ni intención de voto; simpatía por partidos o sus votantes; afinidad agregada con candidaturas, rankings ni personas sobre el mapa de partidos; nada que permita estimar resultados (JEC, acuerdos 93/2022 y 116/2026); microdatos, cruces libres, API ni tiempo real; IA en la donación o el panel (D-013); cesión o venta de datos.

## 2. Estado

- **Nada real** hasta el dictamen escrito del abogado (D-015): el 1-mar-2027 se lanza sin donación.
- **Antes, con datos sintéticos:** esquema, aleatorización, servidor, agregación, publicación y panel (§12). En el panel público (D-012), cada gráfico e imagen descargable dice «Datos inventados para la demostración», y los repartos son simétricos para que una captura suelta no muestre ganadores.
- **Para abrir:** dictamen escrito; EIPD firmada (§11); relé con contrato (§6); asociación inscrita como responsable (D-004; propuesta); textos legales aprobados (D-021); reidentificación con sintéticos superada (§7); y autorización escrita de Guille.

## 3. La pantalla de donación

Al final, con el resultado ya visto, una vez por versión del banco. Tras «No, gracias» no se vuelve a pedir; queda un enlace en «Tus datos». Nada de la web depende de la respuesta.

> **¿Aportas tus respuestas a «Lo que piensa España»?**
> Es opcional. Tu resultado es tuyo y no cambia, decidas lo que decidas.
> **Se envía:** la opción que elegiste en cada caso; tu edad, sexo, zona y estudios por tramos; y un dato más de tu situación, elegido al azar.
> **Antes de salir,** tu dispositivo cambia al azar entre 4 y 5 de cada 10 respuestas. Ninguna respuesta suelta dice lo que contestaste; el conjunto sigue siendo fiable.
> **No se envía:** ni tu IP, ni tu nombre, ni la hora, ni lo que escribiste, ni tu resultado, ni tu cercanía a ningún partido.
> **Cómo llega:** por un intermediario de otra entidad que borra tu IP. Nuestro servidor no guarda registros.
> **Después:** sale en unos minutos y hasta entonces puedes cancelarlo. Una vez enviado no podemos encontrarlo ni borrarlo, porque no sabemos cuál es el tuyo.
> Solo para mayores de 18 años. [Ver exactamente qué se enviaría]
> Al pulsar «Aportar mis respuestas» aceptas que tratemos estas respuestas, que reflejan opiniones políticas, solo para estadísticas públicas agregadas.
> [Aportar mis respuestas] [No, gracias]
> 12.340 personas han aportado sus respuestas · Ver el panel

**Obligaciones (iguales en todas las variantes):**
- **Botones (D-022):** mismo tamaño, estilo, color y contraste; ninguno preseleccionado; orden fijo. Lo comprueba una prueba e2e (DP-16). Debilitar el rechazo sube la aceptación unos 22 pp y es un patrón engañoso (Nouwens y otros, 2020; CEPD 03/2022).
- **Consentimiento explícito y separado** (art. 9.2.a RGPD; CEPD 05/2020): sin casillas premarcadas (Planet49), sin cuenta y sin mezclarlo con condiciones de uso ni con la IA.
- **Edad y contexto:** el tramo de edad es obligatorio y empieza en 18. El resto viene de «Tu situación», editable, con «Prefiero no decirlo».
- **Vista previa:** el registro ya aleatorizado, en lenguaje claro, con lo que cambió el azar marcado.
- **Contador:** envíos aceptados, redondeado a la decena, diario y congelado en veda (§9).
- Sin cuenta atrás, culpa, premios ni desbloqueos.

**Retirada.** El envío espera de 0 a 10 minutos (si se cierra la página, sale en la siguiente visita, como mucho a los 30 días) y hasta entonces se cancela en la pantalla o en «Tus datos». Ya enviado no se puede retirar ni consultar: nada lo vincula a la persona (art. 11 RGPD), y lo publicado sigue publicado.

| Variantes que se pueden probar (mensaje) | Nunca se prueba (obligación) |
|---|---|
| Motivo: colectivo neutro (control), privacidad primero o devolución («verás tus respuestas junto a las de miles») | Peso, tamaño, color u orden de los botones |
| Vista previa abierta o plegada | Pedirlo antes del resultado o más de una vez |
| Aviso neutro al empezar («al final te preguntaremos…») o ninguno | Premarcar, presionar o premiar; ocultar información; condicionar algo |

## 4. Qué se envía

### 4.1 Respuestas cerradas

- Una por pregunta presentada, en el orden canónico del banco, con el id estable de la opción (no su posición en pantalla, que se baraja).
- **Categorías:** las 4 o 5 opciones, «no lo tengo claro» y «sin respuesta cerrada» (saltada, o texto propio sin opción confirmada). El texto nunca sale. La importancia por bloque, si existe, viaja igual.
- **No va la posición en los ejes:** se recalcula en el servidor; enviarla anularía el ruido.

**Qué preguntas vio.** Si el recorrido no depende de las respuestas, va un mapa de bits en claro (modo A). Si depende, como la exprés adaptativa del plan de octubre, el conjunto de preguntas revela respuestas sin ruido: viajan todas las del banco y «sin respuesta cerrada» entra en la aleatorización (modo B). Error típico de una opción del 20 % con 2.000 donantes y k = 7 (cálculo propio):

| Pregunta vista por | Modo A | Modo B |
|---|---|---|
| Todos | 1,8 pp | 1,8 pp |
| La mitad | 2,6 pp | 3,1 pp |
| Uno de cada seis | 4,4 pp | 8,1 pp |

**Requisito para `spec/producto-v2.md`:** recorridos que no dependan de las respuestas.

### 4.2 Contexto en tramos gruesos

| Variable | Tramos | Viaja | Por qué |
|---|---|---|---|
| Edad | 18–29, 30–44, 45–64, 65+ | Exacta, obligatoria | Ponderación; asegura 18+ |
| Sexo | Mujer, hombre, prefiero no decirlo | Exacta | «Otro» crearía celdas de una persona |
| Zona NUTS-1 | Noroeste, Noreste, Madrid, Centro, Este, Sur (con Ceuta y Melilla), Canarias; prefiero no decirlo (y quien vive fuera) | Exacta | 19 comunidades disparan la unicidad |
| Estudios | Hasta ESO; Bachillerato o FP media; superiores | Exacta | CINE 0–2, 3–4 y 5–8, como el INE |
| Una extra sorteada | Municipio (hasta 10.000, hasta 100.000, más); situación laboral (trabaja, en paro, jubilada, otra); vivienda (propiedad, alquiler, otra) | k-RR, ε = 3 | Sin ruido dejaría entre el 36 % y el 58 % de los registros en celdas de menos de 11 con 10.000 donantes |

La comunidad entra como cuarta extra desde 20.000 donantes. **Nunca:** año de nacimiento, municipio, código postal, ingresos, patrimonio, origen, pertenencia, medios ni termómetro.

### 4.3 Formato del registro

JSON de esquema cerrado, rellenado hasta 2 KiB exactos (el tamaño no delata nada) y encapsulado con OHTTP:

```json
{ "esquema": 1, "banco": 1,
  "nucleo": { "edad": 3, "sexo": 1, "zona": 5, "estudios": 3 },
  "extra": { "variable": 2, "valor": 4 },
  "vistas": "<mapa de bits, solo en modo A>",
  "respuestas": [3, 0, 6, 2, 1], "importancia": [2, 0, 3],
  "pow": 1839201, "relleno": "<hasta 2 KiB>" }
```

- **Códigos:** 0 = «prefiero no decirlo» o «sin respuesta cerrada»; 1 = «no lo tengo claro»; 2 en adelante, opciones por id. Los campos de respuestas y `extra.valor` ya llevan el ruido. `esquema` fija ε, k y tramos (cambiarlos obliga a revisar la EIPD).
- **Sin** hora, identificadores, idioma, agente de usuario ni variante del mensaje. El servidor rechaza campos desconocidos, valores fuera de rango, otro tamaño y pruebas de trabajo inválidas.

## 5. Anonimización en origen

### 5.1 Mecanismo

Respuesta aleatorizada generalizada (k-RR), por pregunta y con `crypto.getRandomValues`. La respuesta real sale con probabilidad p; cada una de las otras k − 1, con q:

`p = e^ε/(e^ε + k − 1)`, `q = 1/(e^ε + k − 1)`, `p/q = e^ε`

| Campo | ε | k | p | q |
|---|---|---|---|---|
| Caso con 4 opciones | 2 | 6 | 0,596 | 0,081 |
| Caso con 5 opciones | 2 | 7 | 0,552 | 0,075 |
| Extra con 3 o 4 tramos | 3 | 3 / 4 | 0,909 / 0,870 | 0,045 / 0,043 |
| Comunidad (desde 20.000) | 3 | 19 | 0,527 | 0,026 |

- OUE y OLH solo superan a k-RR si k > 3e^ε + 2 (unos 24 con ε = 2; Wang y otros, 2017).
- Un límite por persona como los de Apple (ε ≤ 8; Tang y otros, 2017) obligaría a enviar unas 2 preguntas por donante: 3,4 pp de error nacional con 10.000 donantes y ningún grupo publicable. Con ε = 2 por respuesta, la varianza se multiplica por 3,5 (k = 6) o 3,9 (k = 7).

### 5.2 Estimador y varianza

Para una pregunta, un grupo de n donantes y una categoría v, con `λ̂_v = n_v/n` (ponderada: `Σ_c w_c·n_{v,c} / Σ_c w_c·n_c`, siendo c la celda del núcleo):

- `θ̂_v = (λ̂_v − q)/(p − q)`, insesgado.
- `Var(θ̂_v) = λ_v(1 − λ_v)/[n(p − q)²] = θ_v(1 − θ_v)/n + [q(1 − q)/(p − q)² + θ_v(1 − p − q)/(p − q)]/n`: muestreo más aleatorización (Wang y otros, 2017, teorema 2).
- Reparto entre quienes eligieron opción: `π̂_v = θ̂_v / Σ_opciones θ̂`; «no lo tengo claro»: `θ̂_1/(1 − θ̂_0)`; media: `Σ_v valor_v·π̂_v`. Varianza por el método delta o bootstrap; para mostrar, proyección al símplex (Wang y otros, 2020).
- Cruce con la extra: `(P_y⁻¹ ⊗ P_x⁻¹)·λ̂`. Inflación: `D_LDP = λ(1 − λ)/[(p − q)²·π(1 − π)]` ≈ 3,9 con k = 7.

### 5.3 Qué protege y qué no

- **Protege cada respuesta suelta:** la enviada es la real con p = 0,55–0,60, y ninguna respuesta real hace un envío más de e² ≈ 7,4 veces más probable que otra.
- **No protege el perfil:** el ε acumulado (120 con 60 preguntas) no garantiza nada. Quien vincule un registro a una persona acierta el lado de su posición en un eje (si |posición| ≥ 1) el 95 % de las veces con 12 preguntas por eje y el 81 % con 4 (simulación de la investigación, k = 6). **La protección real depende de que el registro no se pueda vincular** (§6 y §7).
- **No protege el núcleo,** que viaja exacto: lo protegen los tramos, los lotes de 11 y que no haya microdatos.
- **Depende del cliente:** uno modificado puede enviar sin ruido (solo se expone a sí mismo) o envenenar (§6.3).
- Se comunica como «ε = 2 por respuesta», nunca como «privacidad diferencial garantizada».

## 6. Transporte y servidor

### 6.1 Recorrido

Dispositivo → **relé** (otra entidad: ve la IP, no el contenido) → **pasarela** (nuestra: ve el contenido, no la IP) → **cola por celda** → **contadores** → **instantánea mensual**.

| Pieza | Regla |
|---|---|
| Cifrado | OHTTP (RFC 9458). La configuración de clave va en el código publicado de la web, igual para todos, para no rastrear con claves distintas (§7 de la RFC) |
| Relé | De otra entidad: no puede operarlo quien opera la pasarela (§6 de la RFC). Quita cabeceras. Contrato sin registros con IP o con retención mínima declarada |
| Espera | De 0 a 10 minutos al azar, en el dispositivo |
| Pasarela | Descifra y valida; no registra contenido ni IP del relé |
| Cola | Tabla `WITHOUT ROWID` con clave aleatoria, celda del núcleo y semana de llegada; nada más |
| Agregación | Diaria. Una celda se suma cuando acumula 11 envíos: se barajan, se suman en una transacción y se borran. La extra, aparte, en lotes de 11 por variable y valor. A los 90 días, lo pendiente pasa a la celda sin zona; a los 120, a edad × sexo; lo que no llegue a 11 se descarta y se cuenta |
| Contadores | n por celda; recuentos por banco, celda, pregunta y categoría, y por banco, extra, valor, pregunta y categoría. Bastan para el raking y los estimadores |
| Conservación | Cola, 120 días más el historial del almacén (D1 Time Travel: 30 días en el plan de pago, 7 en el gratuito). Contadores, lo que dure la versión del banco |

**¿Por qué no sumar cada envío al llegar?** Un contador que sube con un solo envío se aísla restando dos copias, y D1 guarda 30 días de copias. Con lotes de 11, cualquier resta mezcla al menos a 11 personas. Si el abogado exige que nadie vea filas, la alternativa es agregar entre dos entidades (Prio/DAP, como ENPA o Firefox con Divvi Up) [no verificado: acceso y precio].

### 6.2 Encaje con Cloudflare (D-019) y la otra entidad

- **Dónde:** la web en Pages; pasarela, cola y contadores en un Worker con D1, en un subdominio propio.
- **Sin registros:** Cloudflare activa por defecto los registros de los Workers nuevos, al 100 %. Hay que fijar `observability.enabled = false`, sin Logpush ni Tail, con prueba en CI.
- **Pasarela:** propia, con `@hpke/ohttp`, o el OHTTP Gateway de Cloudflare (beta cerrada y de pago, anunciado el 2-10-2026; comprarlo es puerta de Guille).
- **El relé no puede ser Cloudflare:** su Gateway no descifra lo que llega desde la propia Cloudflare, y su OHTTP Relay (solo Enterprise) guarda IP y metadatos unos 124 días.
- **Residual:** Cloudflare aloja web y pasarela y podría correlacionar por tiempo una visita y un envío. Lo reducen la espera y el contrato de encargo. Falta saber qué metadatos guarda sin registros activados [no verificado].

| Otra entidad | A favor | En contra |
|---|---|---|
| Fastly OHTTP Relay | Gestionado; lo usan Chrome y Firefox | Acceso y precio para una asociación pequeña [no verificado] |
| Universidad con convenio | Encaja con un acuerdo académico; audita | Opera un relé abierto (`payjoin/ohttp-relay`, `guardianproject/pog`) |
| Entidad sin ánimo de lucro de derechos digitales | Confianza pública | Capacidad técnica [no verificado] |

Nunca la asociación, Guille ni Cloudflare.

### 6.3 Antifraude sin identificadores

- **Prueba de trabajo no interactiva:** `SHA-256(registro ‖ nonce)` con unos 20 bits a cero (1–2 s). Sin reto del servidor, que vincularía IP y envío.
- **Marca local** «ya aporté (banco 1)».
- **Cuarentena por lote:** duplicados exactos (que dos donantes honestos coincidan en 40 respuestas tiene una probabilidad del orden de 10⁻¹⁷), picos de más de 3 veces la mediana de 7 días y desplazamientos coordinados. El lote sospechoso se retiene y se decide por escrito.
- **Sin CAPTCHA ni Turnstile** (Cloudflare vería IP y token) **ni límite por IP en el relé** (exigiría guardar la IP).
- El ruido amplifica el envenenamiento: un envío falso pesa `(1 − q)/(p − q)` ≈ 1,9, así que un 1 % de falsos mueve una opción 1,7 pp, frente a 0,8 sin ruido (Cao y otros, 2021; Cheu y otros, 2021).

## 7. Análisis de reidentificación

**Método:** la prueba del intruso motivado (ICO, 2025) y los riesgos del GT29 (WP216): singularización, vinculación e inferencia. El intruso puede saber que la persona aportó: una expareja, un empleador, un periodista, el operador o quien obtenga una filtración.

**Cuasi-identificadores:** todo el contexto, el vector de respuestas, la IP, la hora, el orden, el tamaño del envío y cualquier resultado compartido.

**Resultados de la investigación** (cálculo propio, variables independientes, márgenes de población):

| Contexto | Celdas | Únicos / en celdas < 11, con 2.000 | Ídem, con 10.000 |
|---|---|---|---|
| Amplio (edad 6, sexo, comunidad, tamaño 5, estudios 4, laboral 5, vivienda 3) | 68.400 | 81 % / 100 % | 50 % / 99 % |
| Grueso (edad 4, sexo, zona, tamaño 3, estudios 3, laboral 4, vivienda 3) | 6.048 | 43 % / 100 % | 12 % / 75 % |
| **Núcleo (edad 4, sexo, zona, estudios 3)** | 168 | 0,2 % / 27 % | 0 % / 0,2 % |
| Núcleo + tamaño 3 | 504 | 4 % / 79 % | 0 % / 10 % |

- **k mínimo, 11:** riesgo por registro ≤ 1/11 ≈ 0,09, el umbral de la EMA y Health Canada (Branson y otros, 2020; AEPD, k-anonimidad, 2019). Lo garantiza la cola.
- Con 15 atributos se reidentifica al 99,98 % (Rocher y otros, 2019); por eso el núcleo tiene 4. La autoselección crea más celdas pequeñas que estos márgenes.

**Plantilla** (una hoja por versión del esquema, en `stats/reidentificacion/`):

| Campo | Qué registrar |
|---|---|
| 1. Datos | Esquema, tramos, ε, fecha |
| 2. Entorno | Qué se publica, quién accede, conservación |
| 3. Intrusos | Quién, qué sabe (que aportó, edad, zona, un resultado compartido), qué ganaría |
| 4. Vías | Singularización; vinculación por IP, hora, orden o tamaño; perfil compartido; restas entre instantáneas |
| 5. Métricas | % en celdas < 11, unicidad, riesgo medio `Σ_c(1/f_c)/n`, descartes, acierto del ataque al perfil |
| 6. Ensayo | Un equipo ajeno busca registros plantados con fuentes abiertas |
| 7. Riesgo residual | Controles y nivel justificado (la anonimización es gradual: AEPD y SEPD, 2021) |
| 8. Decisión | Responsable, fecha, próxima revisión |

**Cuándo:** primero con sintéticos de 2.000, 10.000 y 50.000 donantes, márgenes del INE y una autoselección conocida (60 % de universitarios, 30 % de 18 a 29 años; DP-13). Después, con reales, al mes de abrir, a los tres meses, cada seis meses y con cada cambio de esquema. El resumen se publica.

## 8. Publicación

### 8.1 Umbral

- **Se publica** el dato de un grupo si `n_g ≥ 100` y `n_eff ≥ 100`; se marca **«orientativo»** si `n_eff < 300`.
- `n_eff = n_g·a/(D_LDP·D_w,g)`: a es la parte del grupo que vio la pregunta, D_LDP = 3,9 y `D_w,g` el efecto de diseño de Kish. En la extra, n_eff sale del bootstrap.
- n_eff = 100 da ±9,8 pp para un 50 %; 300 da ±5,7 pp. En donantes (k = 7, D_w = 1,5; cálculo propio): unos 620 y 1.850 por grupo si todos ven la pregunta, y el doble si la ve la mitad.
- **Justificación:** el INE no publica con menos de 100 observaciones y marca hasta 500 (Estructura Salarial); el CIS pide 100 entrevistas por comunidad (±9 a 11,5 pp); EU-SILC no publica con menos de 20; la ONS exige un CV del 20 %, y Eurostat, 10 unidades por celda. Aquí se pide más por el ruido y la autoselección.
- **Qué se verá:** con 2.000 donantes, el total y el sexo; con 10.000, también edad, estudios y las zonas grandes; con 50.000, casi todo, incluida edad × sexo.

### 8.2 Supresión y redondeo

Un grupo suprimido se deduce restando del total. Por eso: (1) se fusiona con el vecino (65+ con 45–64; Canarias con Sur); (2) si no se puede, se suprime también el siguiente más pequeño; (3) «prefiero no decirlo» no se publica, y con redondeo a 1 pp una categoría de menos del 0,5 % queda oculta. **Redondeo:** porcentajes enteros, medias a la décima y n a la cincuentena.

### 8.3 Particiones, cadencia y avisos

- **Particiones fijas,** de una variable: total, edad, sexo, zona, estudios, municipio, situación laboral y vivienda. Edad × sexo, solo cuando sus 8 celdas pasen el umbral. Sin filtros, fechas a elegir ni API.
- **Cadencia:** una instantánea el primer lunes de cada mes; un grupo solo cambia con 100 altas o más; en veda se aplaza (§9). La primera con datos reales necesita el OK de Guille (D-021).
- **Aviso en cada gráfico:** «Describe a quienes han usado Entenderse y han querido aportar sus respuestas, no a una muestra al azar de España. La ponderación corrige edad, sexo, zona y estudios, no el interés por la política». Quienes aceptaron en WhoGetsMyVote eran mayores y más interesados en la política (46 % frente a 31 %; Germann y otros, 2026).

### 8.4 Ponderación con el INE (opcional)

1. **Raking** sobre la población de 18 años o más con tres márgenes: edad × sexo y zona, de la Estadística Continua de Población (tabla 59238), y estudios × edad en dos tramos, del Censo anual (67573) o la EPA (65289). «Prefiero no decirlo» queda como celda propia sin ajuste; se fusionan las categorías con menos del 2 % de la muestra (Battaglia y otros, 2009).
2. **Recorte** de pesos a entre 0,2 y 5 veces la media, repitiendo hasta converger. Se publican `D_w = n·Σw²/(Σw)²` y n_eff.
3. **Sin ponderar:** municipio, situación laboral y vivienda, que viajan con ruido y sin la celda del núcleo. Sirven para comparar la muestra con el INE (tablas 73029, 65292 y 9997).
4. **Vista por defecto:** ponderada, con interruptor «Sin ponderar» (decide Guille).
5. **Más adelante:** calibrar por interés por la política con el CIS, que corrige más que la demografía (Pew, 2018), o MRP; solo tras repetir el §7.

### 8.5 Incertidumbre y método

- **Intervalo de credibilidad del 95 %** por bootstrap paramétrico (500 réplicas que remuestrean recuentos por celda y rehacen raking y desaleatorización), o Dirichlet-multinomial con P conocida: `Var(π̂_w) ≈ D_w·D_LDP·π(1 − π)/(n·a)`. Las medias de eje usan una cota conservadora, porque los contadores no guardan covarianzas.
- **Texto:** «Intervalo de credibilidad del 95 %. Supone que la ponderación corrige la autoselección. No es un margen de error» (AAPOR, 2022).
- **Método publicado:** ε, k, p y q, tramos, umbrales, tablas del INE con fecha, código de `stats/`, donantes, descartes y supresiones por instantánea, resumen del §7 y registro de cambios.

## 9. Calendario de congelación

**Regla.** Ante cualquier elección en España (generales, europeas, autonómicas, municipales, también parciales, y referendos), de las 0:00 de D−5 a las 0:00 de D+1 (D, día de la votación): no sale ninguna instantánea, el panel y el contador muestran el último valor con un aviso y no se difunde ninguna cifra. El panel sigue visible [punto para el abogado].

**Por qué.** El art. 69.7 LOREG prohíbe publicar, difundir o reproducir sondeos electorales en los cinco días anteriores al de la votación (multa de 3.000 a 30.000 €, art. 153.2). Para la JEC es sondeo cualquier estudio del apoyo a candidaturas, incluidos los paneles web y los encubiertos (acuerdo 93/2022), y es lícito lo que no pregunta preferencias ni estima resultados (116/2026). Sin voto, el panel no debería ser sondeo; congelar es prudencia (D-002). Añado el día de la votación como margen.

| 2027 | Fecha |
|---|---|
| Elecciones | Municipales; autonómicas en Asturias, Baleares, Canarias, Cantabria, Castilla-La Mancha, Comunitat Valenciana, Madrid, Murcia, Navarra y La Rioja; Ceuta y Melilla [lista de autonómicas no verificada en fuente oficial] |
| Votación | 23 de mayo (cuarto domingo, art. 42.3) |
| Convocatoria | Decreto el 29 de marzo; BOE el 30 |
| Campaña | Del 7 al 21 de mayo (art. 51) |
| Veda legal | Del 18 al 22 de mayo |
| Congelación | De las 0:00 del 18 a las 0:00 del 24 de mayo |

**Procedimiento:** `data/calendario-electoral.json` con fecha, ámbito y boletín; revisión semanal de convocatorias (las ordinarias se publican 54 días antes; las anticipadas, parciales y referendos entran al convocarse); el trabajo de publicación se niega a publicar dentro de la ventana (DP-15).

**Para el abogado:** ¿es el panel un sondeo (art. 69)? ¿Basta con no actualizar o hay que retirarlo? ¿Congelar desde la convocatoria? ¿Una elección parcial o autonómica congela todo? ¿Consultar a la JEC?

## 10. Indicador clave: tasa de aceptación

- **Definición:** «sí» / vistas de la pantalla; secundaria, «sí» / («sí» + «no»); intervalo de Wilson.
- **Sin rastrear:** balizas sin cookies ni identificadores, solo con variante y evento (vista, sí, no). El servidor suma por día y variante, sin IP, hora ni sesión, y conserva 25 meses como máximo (AEPD, medición de audiencia, 2024). La variante se sortea en el dispositivo y no viaja en el registro.
- **Tamaño** (α = 0,05, potencia del 80 %, tasa del 30 %; cálculo propio): de 1.250 a 1.380 vistas por variante para detectar 5 pp; de 3.550 a 3.760 para 3 pp. Una comparación cada vez, con el tamaño registrado antes en `coord/` y sin mirar a mitad.
- **Referencias:** el 28–30 % aceptó la encuesta posterior de WhoGetsMyVote (Germann y otros, 2026); en torno al 20 % compartió en ENPA (Segal y otros, 2021).

**Beta (desde el 15-ene-2027, de 20 a 50 personas): «modo simulación», propuesta que decide Guille.**
- Misma pantalla y botones, con un aviso: «Estamos en pruebas: no se envía ninguna respuesta. Solo contamos cuántas personas dirían que sí y cuántas que no».
- Sin contador. Las balizas van a un punto sin Cloudflare Access ni cookies, para que no lleven la identidad del probador, y el recuento se lee solo como total de la beta: con pocas personas conocidas, un recuento diario señala a alguien.
- **Mide** si se entiende la pantalla («¿qué crees que se enviaba?», en la entrevista), no la tasa: con 50 personas y un 30 %, el intervalo va del 19 % al 44 %.
- **Sesgo al alza:** decir que sí no cuesta nada. El 79 % se declaró dispuesto a donar y lo hizo el 48 % de ellos (Keusch y otros, 2024); en Ohme y otros (2021), el 76 % frente al 15 %. Los probadores, además, confían en Guille.
- **Del 1-mar al dictamen,** el mismo modo en la web pública daría miles de vistas para comparar variantes, con contador honesto («X personas han dicho que aportarían»). La tasa real se vuelve a medir al abrir.
- **Alternativa:** no mostrar la pantalla ni medir nada hasta el dictamen.

## 11. Borrador de EIPD (art. 35 RGPD)

**Obligatoria:** gran escala de categorías especiales (art. 35.3.b) y criterios 4, 7 y 10 de la lista de la AEPD (quizá el 11: tras el envío no se pueden ejercer derechos). **Se completa y firma antes de abrir la donación;** se revisa si cambian esquema, ε, relé o proveedor. Método: guía de la AEPD de gestión del riesgo y EIPD (junio de 2021).

**Descripción.** Finalidad: estadística pública agregada de opiniones sobre casos cotidianos y del contexto de quien las da (art. 89 RGPD). Responsable: la asociación (D-004); encargados: Cloudflare y la entidad del relé. Interesados: mayores de 18 que aceptan (escenarios de 2.000, 10.000 y 50.000 al año). Datos: respuestas cerradas aleatorizadas (opiniones políticas, art. 9), núcleo exacto, una extra aleatorizada y versión del banco. Ciclo: dispositivo → relé → pasarela → cola (≤ 120 días) → contadores → instantáneas. Transferencias: Cloudflare (EE. UU., Marco de Privacidad UE-EE. UU.); el relé, según contrato.

**Necesidad y proporcionalidad.**
- **Idoneidad:** sin respuestas no hay panel, y el CIS no pregunta estos casos.
- **Necesidad:** solo respuestas cerradas, cuatro variables y una extra con ruido; nada de texto, voto, ejes, IP ni hora. Alternativas valoradas: un panel de encuestas externo (caro y con otra finalidad) o no publicar.
- **Proporcionalidad:** beneficio colectivo frente a un riesgo residual medio.
- **Base jurídica:** consentimiento explícito (art. 9.2.a), limitado por el art. 9.1 LOPDGDD y el caso «Gigaencuesta». Es la pregunta central.
- **Derechos:** información del art. 13 en la pantalla; art. 11 (sin identificación); retirada antes del envío.

**Riesgos** (probabilidad e impacto antes de las medidas; residual con la escala de la AEPD):

| Riesgo | Prob. | Impacto | Medidas | Residual |
|---|---|---|---|---|
| R1. Reidentificar a un donante y deducir su perfil | Media | Alto | Relé, sin hora, lotes de 11, ruido, sin microdatos | Medio-bajo |
| R2. Vincular IP y envío (colusión, registros, configuración) | Media | Alto | Entidades distintas, contratos, registros apagados con prueba, clave común | Bajo |
| R3. Brecha en la cola o los contadores | Baja | Medio | Cola corta, lotes de 11, acceso mínimo | Bajo |
| R4. Lectura como sondeo o uso electoral | Media | Alto | Sin voto ni partidos, congelación, avisos | Medio |
| R5. Estigmatizar a un colectivo | Media | Medio | Particiones fijas, umbral, avisos, lenguaje neutro | Bajo |
| R6. Consentimiento viciado | Media | Alto | Pantalla única, botones simétricos, nada condicionado | Bajo |
| R7. No poder retirar ni acceder tras el envío | Alta | Medio | Aviso previo, cancelación antes del envío | Medio |
| R8. Envenenamiento organizado | Media | Medio | Prueba de trabajo, cuarentena | Medio-bajo |
| R9. Donaciones de menores | Media | Medio | Solo 18+, tramo obligatorio | Medio-bajo |
| R10. Transferencias a EE. UU. | Media | Medio | Marco de Privacidad, encargo, datos aleatorizados sin IP | Bajo |
| R11. Desvío de finalidad (cesión a partidos, venta) | Baja | Alto | Estatutos, compromiso público, código abierto, solo contadores | Bajo |

**Riesgo residual global: medio** (R4, R7 y la base jurídica). Si el abogado lo ve alto, consulta previa a la AEPD (art. 36).

**Lo que valida el abogado:**
1. Si la finalidad principal es identificar la ideología (art. 9.1 LOPDGDD) y si cambia al enviar solo respuestas aleatorizadas.
2. Si lo recibido es anónimo para el responsable (considerando 26; SRB, ap. 77–86 y 111; Lindenapotheke, ap. 90).
3. Si el clic basta como consentimiento explícito o hace falta casilla o doble confirmación.
4. Cómo se cumple el art. 7.3 sin registros individuales.
5. La edad mínima de 18 años y la cola de 120 días.
6. Los contratos con Cloudflare y el relé.
7. Si el panel es un sondeo y cómo congelarlo; si conviene consultar a la JEC o a la AEPD.

## 12. Tareas de implementación

ID provisionales. P0: antes del 1-mar-2027. P1: antes de abrir la donación.

| ID | Tarea | Quién | P | Depende de | Hecha cuando |
|---|---|---|---|---|---|
| DP-01 | Esquema `donacion-1` (zod) y códigos por versión del banco | Claude | P0 | Banco v1 | Rechaza campos, valores y tamaños indebidos |
| DP-02 | `stats/aleatorizar`: k-RR en el dispositivo | Claude | P0 | DP-01 | Frecuencias = p y q (χ², 10⁶ sorteos); sin `Math.random` |
| DP-03 | `stats/estimar`: estimador, varianza, condicionales, símplex, cruces | Claude | P0 | DP-02 | Insesgado; cobertura del 95 % en simulación |
| DP-04 | `stats/ponderar`: raking, recorte, D_w, n_eff; tablas en `fuentes/ine/` | Claude | P0 | DP-03 | Reproduce los márgenes del INE |
| DP-05 | `stats/publicar`: umbral, supresión, redondeo, particiones, 100 altas | Claude | P0 | DP-04 | Ningún suprimido se deduce por resta |
| DP-06 | Donantes sintéticos simétricos y con autoselección conocida | Claude | P0 | DP-01 | Recupera los parámetros |
| DP-07 | Worker: pasarela OHTTP, validación, cola, lotes de 11, contadores | Claude | P0 | DP-01 | Ningún contador sube con menos de 11 |
| DP-08 | Sin registros: observabilidad, Logpush y Tail apagados | Claude | P0 | DP-07 | La CI falla si se activan |
| DP-09 | Antifraude: prueba de trabajo, cuarentena, marca local | Claude | P0 | DP-07 | Retiene un lote con duplicados |
| DP-10 | Balizas, contadores de la tasa y contador público | Claude | P0 | DP-07 | Solo filas por día y variante |
| DP-11 | Pantalla, vista previa y modo simulación (si se aprueba) | Codex | P0 | DP-02, DP-10 | Texto del §3; AA |
| DP-12 | Panel con sintéticos marcados, intervalos y avisos | Codex | P0 | DP-05, DP-06 | Marca en cada gráfico e imagen |
| DP-13 | Reidentificación con sintéticos (plantilla del §7) | Claude + revisor independiente | P0 | DP-06, DP-07 | Hoja firmada |
| DP-14 | Página de método | Claude | P0 | DP-05 | Cubre el §8.5 |
| DP-15 | Calendario electoral y bloqueo de publicación | Claude | P0 | DP-05 | No publica del 18 al 23-5-2027 |
| DP-16 | e2e: igualdad visual de los botones | Codex | P0 | DP-11 | Estilos iguales en móvil y escritorio |
| DP-17 | EIPD completa y paquete para el abogado (con `spec/legal.md`) | Claude | P1 | DP-13 | Firmada por el responsable |
| DP-18 | Buscar la entidad del relé y preparar el convenio | Claude; firma Guille | P1 | — | Contrato firmado |
| DP-19 | Prueba de extremo a extremo con relé real y sintéticos | Claude + Codex | P1 | DP-18 | El Worker no ve IP de clientes |

## 13. Fuentes (consultadas el 1-12-2026)

Además de `investigacion-datos-publicos.md` e `investigacion-legal.md` (1-12-2026):

**Método y privacidad**
1. Wang, Blocki, Li y Jha, USENIX Security, 2017. https://www.usenix.org/system/files/conference/usenixsecurity17/sec17-wang-tianhao.pdf
2. Wang, Lopuhaä-Zwakenberg y otros, NDSS, 2020. https://arxiv.org/abs/1905.08320
3. Tang y otros (Apple), 2017. https://arxiv.org/abs/1709.02753
4. Cao, Jia y Gong, 2021. https://arxiv.org/abs/1911.02046 · Cheu, Smith y Ullman, 2021. https://arxiv.org/abs/1909.09630
5. Rocher, Hendrickx y de Montjoye, Nature Communications, 23-7-2019. https://doi.org/10.1038/s41467-019-10933-3
6. ICO, guía de anonimización, 28-3-2025. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/anonymisation/how-do-we-ensure-anonymisation-is-effective
7. GT29, Dictamen 05/2014 (WP216). https://www.aepd.es/documento/wp216-es.pdf
8. AEPD y SEPD, «10 malentendidos relacionados con la anonimización», 27-4-2021. https://www.aepd.es/guias/10-malentendidos-anonimizacion.pdf
9. AEPD, nota técnica sobre k-anonimidad, 2019. https://www.aepd.es/guias/nota-tecnica-kanonimidad.pdf
10. Branson y otros, Trials, 2020. https://pmc.ncbi.nlm.nih.gov/articles/PMC7029478/

**Transporte y Cloudflare**
11. RFC 9458, Oblivious HTTP, enero de 2024 (§6 y §7). https://www.rfc-editor.org/rfc/rfc9458
12. Cloudflare, «Announcing Cloudflare OHTTP Gateway», 2-10-2026. https://blog.cloudflare.com/announcing-cloudflare-ohttp-gateway/
13. Cloudflare, OHTTP Relay, aviso legal (act. 2-10-2026). https://developers.cloudflare.com/ohttp-relay/reference/legal/
14. Cloudflare, D1 Time Travel. https://developers.cloudflare.com/d1/reference/time-travel/
15. Cloudflare, Workers Logs. https://developers.cloudflare.com/workers/observability/logs/workers-logs/
16. Fastly, Oblivious HTTP Relay (act. mayo de 2023). https://docs.fastly.com/products/oblivious-http-relay
17. Relés y bibliotecas abiertos: https://github.com/payjoin/ohttp-relay · https://github.com/guardianproject/pog · https://jsr.io/@hpke/ohttp
18. ISRG, Divvi Up. https://divviup.org/about/

**Umbrales, ponderación e incertidumbre**
19. INE, Encuesta Anual de Estructura Salarial 2023, 28-5-2025. https://ine.es/dyngs/Prensa/EAES2023.pdf
20. Reglamento (CE) 1982/2003, EU-SILC. https://www.cso.ie/en/media/csoie/methods/surveyonincomeandlivingconditions/Reg_1982_of_2003_sampling_and_tracing.pdf
21. ONS, 1-5-2020. https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/employmentandemployeetypes/methodologies/measuringandreportingreliabilityoflabourforcesurveyandannualpopulationsurveyestimates
22. CIS, estudio 3544, febrero de 2026. https://www.cis.es/documents/d/guest/es3544marMT_a-pdf
23. Bond, Brandt y de Wolf (Eurostat), 2015. https://cros.ec.europa.eu/system/files/2024-02/Output-checking-guidelines.pdf
24. INE, tablas 59238, 67573, 65289, 73029, 65292 y 9997 (fichas en datos.gob.es, 2025–2026). https://www.ine.es/jaxiT3/Tabla.htm?t=59238
25. Battaglia, Hoaglin y Frankel, Survey Practice, 2009. https://doi.org/10.29115/SP-2009-0019
26. Pew Research Center, 26-1-2018. https://www.pewresearch.org/methods/2018/01/26/for-weighting-online-opt-in-samples-what-matters-most/
27. AAPOR, 2022. https://aapor.org/wp-content/uploads/2023/01/Margin-of-Sampling-Error-508.pdf

**Consentimiento y medición**
28. Keusch y otros, Field Methods, 2024 (cita a Ohme y otros, 2021). https://doi.org/10.1177/1525822X231225907
29. Germann y otros, European Journal of Political Research, 25-9-2026. https://doi.org/10.1017/S1475676526101753
30. Segal y otros, medRxiv, 2021. https://doi.org/10.1101/2021.06.04.21257951
31. Nouwens y otros, CHI, 2020. https://arxiv.org/abs/2001.02479
32. CEPD, directrices 05/2020, 03/2022 y 2/2023. https://edpb.europa.eu/system/files/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf
33. TJUE, Planet49, C-673/17, 1-10-2019. https://curia.europa.eu/juris/liste.jsf?num=C-673/17
34. AEPD, guía de cookies para medición de audiencia, enero de 2024. https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf

**Legal y electoral**
35. RGPD. https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807
36. LOPDGDD, consolidada a 27-12-2025. https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673
37. AEPD, lista de tratamientos que requieren EIPD. https://www.aepd.es/documento/listas-dpia-es-35-4.pdf
38. AEPD, «Gestión del riesgo y evaluación de impacto en tratamientos de datos personales», junio de 2021. https://www.aepd.es/guias/gestion-riesgo-y-evaluacion-impacto-en-tratamientos-datos-personales.pdf
39. AEPD, PS/00235/2015 y RR/00002/2016 («Gigaencuesta»). https://www.aepd.es/documento/reposicion-ps-00235-2015.pdf
40. TJUE, SRB, C-413/23 P, 4-9-2025, y Lindenapotheke, C-21/23, 4-10-2024. https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:62023CJ0413
41. LOREG, arts. 42.3, 51, 69 y 153 (act. 2-7-2026). https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672
42. JEC, acuerdos 93/2022 y 116/2026. https://www.juntaelectoralcentral.es/cs/jec/doctrina/acuerdos?anyosesion=2026&idacuerdoinstruccion=149155&idsesion=1108&template=Doctrina%2FJEC_Detalle
43. Diari de Tarragona, calendario electoral de 2027. https://www.diaridetarragona.com/espana/259024/elecciones-andaluzas-ultimo-gran-test-electoral-decisivo-2027.html

## 14. Choques con DECISIONES.md

No hay choques directos. Tensiones y añadidos que decide Guille:
1. **Encargo frente a D-015:** sin donación en la beta, la tasa solo se ensaya en modo simulación (§10), con sesgo al alza.
2. **D-019:** el relé debe ser de otra entidad, no de Cloudflare: otro proveedor o un convenio, con contrato y quizá coste (puerta de Guille, D-021).
3. **D-002:** propongo congelar también el día de la votación (más estricto).
4. **D-004:** propongo no abrir sin la asociación inscrita, aunque el dictamen llegue antes.
5. **Plan de octubre:** una exprés adaptativa obliga al modo B, mucho más caro; es un requisito para `spec/producto-v2.md`.
6. **Sin decidir:** contexto, umbral y acuerdo con una universidad no constan en DECISIONES.md; estos valores son opciones por defecto para PREGUNTAS.md.
