# Donación anónima de respuestas: privacidad local, umbrales y ponderación

«Criterio y Empatía» · 1 de diciembre de 2026 · Fuentes consultadas el 1-12-2026. Las cifras marcadas como «cálculo propio» salen de las fórmulas exactas de k-RR y de una simulación de 200.000 perfiles sintéticos, con márgenes de población aproximados.

## Recomendaciones

| Tema | Recomendación | Cifra clave |
|---|---|---|
| Mecanismo | k-RR por respuesta, k = 6 (−2…+2 y «no lo tengo claro») | Respuesta real con p = 0,60 |
| ε | 2 por respuesta, en todas, sin muestreo | Varianza ×3,4–3,5 |
| Perfil por ejes | No se envía; se calcula en el servidor | — |
| Contexto | Núcleo exacto (edad 4, sexo, zona NUTS-1, estudios 3) y una variable extra al azar con k-RR y ε = 3 | k ≥ 11 en el núcleo |
| Metadatos | OHTTP (relé de otra empresa), buzón cifrado, lotes barajados con fecha | Lotes de 50 o más |
| Umbral | Publicar si n ≥ 100 y n_eff ≥ 100; «orientativo» si n_eff < 300 | ≈ 525 y 1.575 donantes |
| Supresión | Fusionar o suprimir la siguiente más pequeña; % enteros, n a 50, publicación mensual | Actualizar un grupo solo con 100 altas o más |
| Ponderación | Raking por edad×sexo, zona y estudios (+ tamaño) con el INE; pesos entre 0,2 y 5 veces la media | Efecto de diseño ≈ 2 |
| Incertidumbre | Intervalo de credibilidad del 95 % por bootstrap | Var ≈ D_w·λ(1−λ)/[n(p−q)²] |
| Antifraude | Prueba de trabajo, límite efímero en el relé, control por lote | 1 % de bots ≈ 1,6 pp |
| Consentimiento | Al final, una vez, botones simétricos, vista previa | Aceptación esperable: 20–30 % |
| Medición | Contadores diarios agregados por variante | ≈ 1.300 vistas por variante |

## 1. Privacidad local

### 1.1 Mecanismo y estimador

En una pregunta con k opciones, el dispositivo envía la respuesta real con probabilidad p y cada una de las demás con probabilidad q:

`p = e^ε/(e^ε + k − 1)`, `q = 1/(e^ε + k − 1)`, y `p/q = e^ε`.

Sea `λ_v = q + π_v(p − q)` la proporción observada de la opción v. El estimador insesgado y su varianza son:

`π̂_v = (n_v/n − q)/(p − q)`

`Var(π̂_v) = λ_v(1 − λ_v)/[n(p − q)²] = π_v(1 − π_v)/n + [q(1 − q)/(p − q)² + π_v(1 − p − q)/(p − q)]/n`

El primer sumando es el muestreo y el segundo, la aleatorización (Wang y otros, 2017, teorema 2). Con el pseudovalor `z_i = (e_{y_i} − q·1)/(p − q)`, π̂ es una media, así que pesos y bootstrap se aplican igual que sin ruido.

OUE y OLH (`Var* = 4e^ε/[n(e^ε − 1)²]`) solo superan a k-RR si k > 3e^ε + 2. Con k = 6 no lo hacen para ningún ε ≥ 0,3; con las 19 comunidades, solo si ε < 1,73. RAPPOR, pensado para dominios grandes y recogidas repetidas, no aporta nada aquí.

### 1.2 Valores de ε en la práctica

- **Apple:** ε de 2 (Salud), 4 (emoji y Safari) u 8 (QuickType) por donación, con 1 o 2 donaciones al día, sin guardar la IP y con 3 meses de retención. El presupuesto se renueva cada día, hasta 16 diarios (Tang y otros, 2017).
- **Google RAPPOR:** ln 81 ≈ 4,39; hoy retirado.
- **Microsoft:** ≈ 1,67 cada 6 horas.
- **ENPA:** 8 en el dispositivo.

Ninguno de estos sistemas limita un ε total por persona.

### 1.3 Reparto del presupuesto entre preguntas

`ε_persona = Σ ε_q`. Hay dos opciones: enviar todas las respuestas con ε_q, o enviar m elegidas al azar, de modo que cada pregunta recibe n·m/d informes (Wang y otros, 2019, proponen m = máx{1, mín{d, ⌊ε/2,5⌋}}).

Error típico nacional, en puntos porcentuales (pp), con π = 0,2, k = 6 y d = 120 (cálculo propio):

| Diseño | ε por persona | n = 500 | 2.000 | 10.000 | 50.000 |
|---|---|---|---|---|---|
| Sin ruido | — | 1,8 | 0,9 | 0,40 | 0,18 |
| Todas, ε = 3 | 360 | 2,3 | 1,2 | 0,52 | 0,23 |
| **Todas, ε = 2** | 240 | 3,4 | 1,7 | 0,75 | 0,34 |
| Todas, ε = 1 | 120 | 7,6 | 3,8 | 1,7 | 0,76 |
| 2 al azar, ε = 4 | 8 | 15,3 | 7,7 | 3,4 | 1,5 |
| 1 al azar, ε = 4 | 4 | 21,7 | 10,8 | 4,8 | 2,2 |

- Con π = 0,5 y ε = 2, el error es de 4,1, 2,1, 0,92 y 0,41 pp.
- Para un grupo que pesa una fracción s de la muestra, se usa n·s.
- Con d = 40, el muestreo mejora en un factor √3.

Un límite por persona como el de Apple (8 o menos) obliga a enviar unas 2 preguntas por donante: con 10.000 donantes, 3,4 pp de error nacional y ningún grupo publicable. Solo es viable un ε por respuesta. Si la beta no llega a 2.000 donantes, ε = 3 reduce la penalización a ×1,7 (80 % de respuestas reales).

**Lo que el ruido no protege** (simulación propia). Con ε = 2, quien vincule un registro a una persona acierta el lado de su posición en un eje (si |posición| ≥ 1):

- el 95 % de las veces con 12 preguntas por eje (r = 0,84);
- el 81 % con 4 preguntas por eje (r = 0,66);
- con ε = 1, el 74 % y el 60 %.

El ruido da negación plausible por respuesta (4 de cada 10 se cambian al azar), pero no oculta el perfil, que solo está a salvo si el registro no se puede vincular (apartado 2). Por eso hay que comunicarlo como «ε = 2 por respuesta». El perfil por ejes no se envía porque anularía el ruido: la media de un eje por grupo es una combinación lineal de las medias por pregunta.

### 1.4 Qué aleatorizar

- **Solo el contexto:** es lo peor. Las opiniones viajan exactas y el vector de respuestas funciona como una huella.
- **Solo las respuestas:** conserva los cruces. Para el tramo de edad del 16 % con n = 2.000, el error de π(v|grupo) pasa de 2,2 pp sin ruido a 4,2 pp.
- **Ambos:** el cruce se estima como la media de `z_y ⊗ z_g`, que equivale a `(P_y⁻¹ ⊗ P_g⁻¹)·λ̂`. Después se calcula `π̂(v|g) = θ̂(v,g)/Σ_v θ̂(v,g)`, con método delta o bootstrap y proyección al símplex (Wang y otros, 2020) o EM. El coste recae en los grupos pequeños:
  - tramo de edad del 16 % con n = 2.000: 5,1, 7,0 y 14,6 pp con ε_g = 3, 2 y 1;
  - Canarias (4,7 %) con n = 10.000: de 3,5 pp a 5,7, 10,0 y 26,7.

**Recomendación:** núcleo exacto y solo la variable extra aleatorizada con ε = 3. Por ejemplo, con 10.000 donantes, el error para «municipio de menos de 10.000 habitantes» pasa de 2,9 a 3,4 pp.

## 2. Reidentificación y metadatos

### 2.1 Unicidad y diseño del contexto

Todo el contexto es cuasi-identificador: lo conocen vecinos, compañeros y familiares. Rocher y otros (2019) estiman que el 99,98 % de los estadounidenses se reidentificaría con 15 atributos demográficos y que publicar solo una muestra no lo evita. Sweeney (2000) halló que el 87 % era único por código postal, sexo y fecha de nacimiento. Aquí el intruso puede saber que la persona donó, así que cuenta la unicidad dentro de la muestra.

Cálculo propio, con variables independientes:

| Contexto del registro | Celdas | Únicos (n = 2.000) | En celdas < 11 (n = 2.000) | Únicos (n = 10.000) | En celdas < 11 (n = 10.000) |
|---|---|---|---|---|---|
| Amplio: edad 6, sexo, comunidad, tamaño 5, estudios 4, laboral 5, vivienda 3 | 68.400 | 81 % | 100 % | 50 % | 99 % |
| Grueso: edad 4, sexo, zona 7, tamaño 3, estudios 3, laboral 4, vivienda 3 | 6.048 | 43 % | 100 % | 12 % | 75 % |
| **Núcleo: edad 4, sexo, zona 7, estudios 3** | 168 | 0,2 % | 27 % | 0 % | 0,2 % |
| Núcleo + tamaño 3 | 504 | 4 % | 79 % | 0 % | 10 % |

La autoselección crea más celdas pequeñas en los grupos con poca presencia. Una variable extra sin ruido dejaría entre el 36 % y el 58 % de los registros en celdas de menos de 11 con N = 10.000, y entre el 3 % y el 8 % con N = 50.000.

**Diseño:**

1. **Núcleo exacto:** edad (18–29, 30–44, 45–64, 65 o más), sexo (mujer, hombre, prefiero no decir), zona NUTS-1 y estudios (hasta ESO; Bachillerato o FP media; superiores).
2. **Una variable extra por donante,** elegida al azar en el dispositivo y aleatorizada con k-RR y ε = 3: tamaño de municipio (3 tramos), situación laboral (4) o vivienda (3); la comunidad, solo a partir de 20.000 donantes. La respuesta real se envía con p = 0,91 si hay 3 categorías y con p = 0,87 si hay 4.
3. **Buzón cifrado:** el servidor solo guarda envíos cifrados y la clave privada está fuera de línea. Cada mes, fuera de línea, se descifran, se exige k ≥ 11 en el núcleo (riesgo ≤ 0,09, el umbral de la EMA y de Health Canada; véase la nota de la AEPD sobre k-anonimidad, 2019) y se suprime la zona en las celdas pequeñas, documentando cuántas: un 27 % de los registros con N = 2.000 y un 0,2 % con N = 10.000. Nunca se publican microdatos.

### 2.2 Prueba del intruso motivado (ICO)

La ICO (guía del 28-3-2025, en revisión) supone un intruso competente, con internet, documentos públicos e IA, que pregunta a conocidos: una expareja, un empleador, un periodista, el operador o quien obtenga una filtración. Hay que considerar si sabe que la persona está en los datos, y documentar y revisar el análisis.

Plantilla, una hoja por versión del esquema:

| Campo | Qué registrar |
|---|---|
| 1. Datos | Esquema, tramos, ε y fecha |
| 2. Entorno | Qué se publica, quién accede, retención |
| 3. Intrusos | Quién, qué sabe (que donó, edad, zona, un resultado compartido) y qué ganaría |
| 4. Vías | Singularización, vinculación por IP, hora u orden, perfil compartido, diferencias entre publicaciones (Dictamen 05/2014 del GT29) |
| 5. Métricas | % de registros con k < 11, unicidad, riesgo medio Σ(1/f_c)/n, ε, acierto del ataque al perfil |
| 6. Ensayo | Voluntarios internos donan; un equipo ajeno intenta encontrarlos con fuentes abiertas y la base |
| 7. Riesgo residual | Controles aplicados y nivel de riesgo justificado (la anonimización es gradual, según la AEPD y el SEPD) |
| 8. Decisión | Responsable, fecha y revisión semestral o cuando cambie el esquema |

### 2.3 Metadatos

- **IP:** con OHTTP (RFC 9458), el relé ve la IP pero no el contenido y la pasarela ve el contenido pero no la IP. Deben gestionarlos entidades distintas; Fastly ya hace de relé para Google Safe Browsing. Sin OHTTP: servidor sin registros de acceso ni de cuerpos ni APM, contrato que excluya los registros del proveedor y un dominio propio para la donación.
- **Hora y orden:** espera aleatoria de 0 a 10 minutos en el dispositivo. El buzón no guarda la hora. La base recibe lotes barajados de 50 o más registros, solo con la fecha del lote y sin identificadores autoincrementales.
- **Huella del navegador:** la carga útil tiene un esquema cerrado, sin agente de usuario, idioma, zona horaria ni tamaño de pantalla. La pasarela elimina las cabeceras y la página no carga scripts de terceros.
- **Referentes:** Prochlo (codificar, barajar, analizar). Con informes no vinculables, barajar convertiría ε₀ = 2 en un ε central ≈ 0,5 con n = 10.000 (Feldman y otros, 2021), pero se perderían los cruces.

## 3. Umbral de publicación

| Fuente | Regla |
|---|---|
| INE, Encuesta Anual de Estructura Salarial 2023 (28-5-2025) | Menos de 100 observaciones: no se publica; de 100 a 500: con asterisco |
| Eurostat, EU-SILC (Reglamento 1982/2003) | Menos de 20: no se publica; de 20 a 49: con marca; 50 o más: normal |
| ONS, encuestas LFS y APS (2020) | Menos de 3: no se publica; de 3 a 25: sombreado; n_min = deff/CV² con CV = 20 % |
| CIS, barómetro de febrero de 2026 | Mínimo de 100 entrevistas por comunidad (±9 a 11,5 pp) |
| Eurostat, guía de revisión de resultados (2015) | 10 unidades por celda o más; ninguna celda con más del 90 % de su fila; vigilar las diferencias |
| INE, política de confidencialidad (junio de 2026) | Control de divulgación antes de difundir; perturbación sin revelar cómo revertirla |

**Propuesta:** `n_eff,g = n_g/(D_LDP·D_w,g)`, con `D_LDP = λ(1 − λ)/[(p − q)²π(1 − π)] ≈ 3,5` para ε = 2 y D_w,g el efecto de diseño de Kish del grupo.

- **Suprimir** si n_g < 100 o n_eff,g < 100, una precisión comparable a la del CIS por comunidad.
- **«Orientativo»** si n_eff,g está entre 100 y 300; publicación normal a partir de 300 (±5,7 pp).
- Con D_w = 1,5, eso equivale a unos 525 y 1.575 donantes: con 2.000 donantes se publica el total, y el sexo como orientativo; con 10.000, también edad, estudios y las zonas grandes; con 50.000, casi todo, incluido edad × sexo.

**Supresión complementaria:** el total es `Σ_g s_g·π_g`, así que un único grupo suprimido se deduce por resta. Por eso:

1. Se fusiona con la categoría vecina (65 o más con 45–64; Canarias con Sur).
2. Si no se puede, se suprime también la siguiente categoría más pequeña.
3. Las categorías residuales («prefiero no decir») no se publican. Con redondeo a 1 pp, la resta tiene un error de ±0,5/s pp, así que una categoría que pese menos del 0,5 % queda oculta.

**Panel:**

- Solo particiones predefinidas, sin solapes y por una sola variable; un cruce de dos variables solo si todas sus celdas superan el umbral.
- Sin filtros libres, rangos de fechas ni API.
- Instantáneas mensuales: un grupo solo cambia si ha sumado 100 donantes o más.
- Porcentajes enteros y n redondeado a 50.

El ruido local, además, protege cada respuesta que una resta pudiera aislar.

## 4. Ponderación con datos del INE

| Margen | Operación | Tabla |
|---|---|---|
| Edad × sexo × comunidad | Estadística Continua de Población | https://www.ine.es/jaxiT3/Tabla.htm?t=59238 |
| Tamaño de municipio × comunidad | Censo anual de población | https://www.ine.es/jaxiT3/Tabla.htm?t=73029 |
| Estudios × sexo × edad × comunidad | Censo o EPA | https://www.ine.es/jaxiT3/Tabla.htm?t=67573 · https://www.ine.es/jaxiT3/Tabla.htm?t=65289 |
| Relación con la actividad × sexo × edad × comunidad | EPA | https://www.ine.es/jaxiT3/Tabla.htm?t=65292 |
| Régimen de tenencia de la vivienda × comunidad (hogares) | Encuesta de Condiciones de Vida | https://www.ine.es/jaxiT3/Tabla.htm?t=9997 |

El Padrón continuo ya no se publica y lo sustituye el Censo anual. El CIS lo usa como referencia desde marzo de 2025 y pondera por sexo, edad, NUTS-2, estudios y tamaño de hábitat. El INE respondía con error 503, así que los identificadores se comprobaron en datos.gob.es.

1. **Raking** sobre la población de 18 años o más, con estos márgenes: edad × sexo (8), zona (7), estudios × edad en 2 tramos (6) y tamaño de municipio (3). Se fusionan las categorías con menos del 2 % de la muestra (Battaglia y otros, 2009).
2. **Recorte de pesos** a entre 0,2 y 5 veces la media, repitiendo el raking hasta que converja. Se informa de `D_w = n·Σw²/(Σw)² = 1 + CV_w²` y de `n_eff = n/D_w`. Ejemplo: una muestra con un 60 % de universitarios y un 30 % de jóvenes de 18 a 29 años, frente al 34 % y el 16 % de la población, da D_w ≈ 2,0 y un peso máximo de 6,7 veces la media antes de recortar.
3. **Variables actitudinales:** la demografía corrige poco. En Pew (2018), las variables políticas redujeron el sesgo 1,4 puntos más que la demografía, y el sesgo en implicación política bajó de 22,3 a 10,6 puntos. Sin preguntar el voto, cabe calibrar por «interés por la política» con la marginal del barómetro del CIS, propagando su error. Para grupos pequeños existe MRP (Wang y otros, 2015).

**Incertidumbre:** la AAPOR advierte de que el margen de error no se aplica a muestras en línea autoseleccionadas y de que el intervalo de credibilidad depende de los supuestos del modelo. La varianza combinada es:

`Var(π̂_w) ≈ D_w·λ(1 − λ)/[n(p − q)²] = D_w·D_LDP·π(1 − π)/n`

Se calcula con un bootstrap de 500 réplicas, rehaciendo en cada una el raking y la desaleatorización, o con un modelo bayesiano Dirichlet-multinomial con P conocida. Texto que acompaña a cada cifra: «Intervalo de credibilidad del 95 %; supone que la ponderación corrige la autoselección; no es un margen de error».

## 5. Antifraude sin identificadores

| Medida | Qué frena | Coste para la privacidad |
|---|---|---|
| Contador efímero en memoria, en el relé: HMAC(IP, sal diaria), 24 h, máximo 3 envíos, nada en disco | Avalanchas desde una misma IP | Trata la IP un instante (seguridad, considerando 49 del RGPD); con IP compartidas (CGNAT), marcar en vez de bloquear |
| Prueba de trabajo de 1 a 2 s, alojada en el propio servidor | Envíos masivos baratos | Ninguno; frena poco a las botnets |
| Privacy Pass (RFC 9576 a 9578) | Bots, con tokens no vinculables | El atestador ve el dispositivo o la IP; soporte desigual |
| Control estadístico de cada lote | Picos, duplicados, combinaciones imposibles | Ninguno: con ε = 2, que dos donantes honestos coincidan en 40 respuestas tiene una probabilidad de 10⁻¹⁷ |
| Marca local «ya doné» | Repeticiones por error | Mínimo |

El ruido amplifica el envenenamiento: un informe falso pesa `(1 − q)/(p − q) ≈ 1,78`, de modo que un 1 % de donantes falsos mueve una opción unos 1,6 pp, frente a 0,8 pp sin ruido (Cao y otros, 2021; Cheu y otros, 2021). Por eso cada lote pasa una cuarentena antes de entrar en la base.

## 6. Ejemplos reales

- **ENPA** (Apple y Google, 2021), las métricas de las apps de notificación de exposición al COVID: ruido local más agregación segura (Prio). Las compartió en torno al 20 % de los usuarios de WA Notify (Segal y otros, 2021).
- **WhoGetsMyVote** (orientador de voto, elecciones británicas de 2024): unos 125.000 usos, y entre el 28 % y el 30 % aceptó la encuesta posterior. Quienes aceptaron eran mayores (32 % frente a 18 % de 55 años o más) y más interesados en la política (46 % frente a 31 %) (Germann y otros, 2026).
- **Vote Compass** (metodología 2026.1): publica los resultados por grupos con muestras piloto calibradas y oculta los subgrupos pequeños.
- **Academia:** Evans, King, Smith y Thakurta (AJPS) aplican privacidad diferencial a encuestas a costa de errores mayores; Blair, Imai y Zhou (2015) usaron respuesta aleatorizada sobre grupos armados en Nigeria.
- Apple no publica su tasa de aceptación, y no he encontrado ninguna herramienta cívica con privacidad diferencial local que publique la suya.

## 7. Consentimiento y medición

**Evidencia:**

- **Keusch y otros (2024)**, con 913 usuarios de Facebook: el 79 % dijo estar dispuesto a donar, pero solo lo hizo el 48 % de ellos (en Ohme y otros, 2021, citado por Keusch, fueron el 76 % y el 15 %). Plantear la petición como ganancia o como pérdida no cambió nada (p = 0,876). Lo que más pesó fue la confianza en los investigadores; quienes se negaron alegaron privacidad (24 %) o miedo a un mal uso (20 %).
- **Sakshaug y otros (2019):** el momento en que se pide pesa más que la redacción.
- **Boeschoten y otros (2022) y Araujo y otros (2022):** procesar los datos en el dispositivo y dejar que la persona vea lo que se envía antes de donarlo.
- **Wildemann y Ambach (2026):** ni más transparencia ni más control cambiaron la disposición a donar, que ya rozaba el techo (91,7 %).
- **Nouwens y otros (2020):** quitar el botón de rechazo de la primera pantalla sube la aceptación entre 22 y 23 pp, y es un patrón engañoso.
- **Requisitos legales:** el consentimiento debe ser explícito (art. 9.2.a del RGPD; directrices 05/2020 del CEPD), sin casillas premarcadas (sentencia Planet49) y sin patrones engañosos (directrices 03/2022 del CEPD).

**Diseño:**

- Pedirlo una sola vez, después de mostrar los resultados, que no dependen de donar.
- Dos botones de igual peso visual («Donar» y «No, gracias») y un enlace para hacerlo más tarde.
- Explicar el ruido: «en 4 de cada 10 respuestas tu móvil envía otra opción al azar».
- Un botón «ver qué se envía» que muestre los datos ya con ruido.
- Avisar de que no se puede retirar porque no queda vinculado a la persona (art. 11 del RGPD).
- Dar un motivo colectivo sin culpabilizar a quien no done.
- Hacer una evaluación de impacto en protección de datos (EIPD).

**Medición:**

- El servidor suma en memoria, por día y variante, las vistas, los «sí» y los «no», y guarda solo filas agregadas, sin IP, identificador ni hora. La variante se asigna al azar en el dispositivo. Variantes a probar: aviso neutro al inicio o sin aviso, y con o sin vista previa.
- La AEPD (enero de 2024) exime de consentimiento la medición de audiencia por página y los clics agregados por día, siempre que no se reutilicen, se informe de ellos y se conserven 25 meses como máximo. El CEPD (directrices 2/2023, §33 y §53) incluye en el art. 5.3 los envíos que hace un script, así que hay que acogerse a esa exención.
- Tasa = sí/vistas, con intervalo de Wilson. Para detectar 5 pp con una tasa de 0,3 (α = 0,05, potencia del 80 %) hacen falta unas 1.300 vistas por variante, y unas 3.700 para 3 pp.

## Fuentes (consultadas el 1-12-2026)

1. Wang, Blocki, Li, Jha. USENIX Security, 2017. https://www.usenix.org/system/files/conference/usenixsecurity17/sec17-wang-tianhao.pdf
2. Wang, Xiao, Yang y otros. ICDE, 2019. https://arxiv.org/abs/1907.00782
3. Erlingsson, Pihur, Korolova. «RAPPOR». CCS, 2014. https://arxiv.org/abs/1407.6981
4. Apple. «Differential Privacy Overview» (c. 2017). https://www.apple.com/privacy/docs/Differential_Privacy_Overview.pdf
5. Tang y otros. arXiv, septiembre de 2017. https://arxiv.org/abs/1709.02753
6. Ding, Kulkarni, Yekhanin. NeurIPS, 2017. https://arxiv.org/abs/1712.01524
7. Desfontaines. Lista de despliegues reales de privacidad diferencial, 2021 (act. 18-8-2025). https://desfontain.es/blog/real-world-differential-privacy.html
8. Feldman, McMillan, Talwar. FOCS, 2021. https://arxiv.org/abs/2012.12803
9. Wang, Lopuhaä-Zwakenberg y otros. NDSS, 2020. https://arxiv.org/abs/1905.08320
10. Bittau y otros. «Prochlo». SOSP, 2017. https://arxiv.org/abs/1710.00901
11. Cao, Jia, Gong. USENIX Security, 2021. https://arxiv.org/abs/1911.02046
12. Cheu, Smith, Ullman. IEEE S&P, 2021. https://arxiv.org/abs/1909.09630
13. Rocher, Hendrickx, de Montjoye. Nature Communications, 23-7-2019. https://doi.org/10.1038/s41467-019-10933-3
14. Sweeney. Carnegie Mellon University, 2000. https://dataprivacylab.org/projects/identifiability/paper1.pdf
15. ICO. Guía de anonimización, 28-3-2025. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/anonymisation/how-do-we-ensure-anonymisation-is-effective
16. Grupo de Trabajo del Artículo 29. Dictamen 05/2014 (WP216), 10-4-2014. https://ec.europa.eu/justice/article-29/documentation/opinion-recommendation/files/2014/wp216_en.pdf
17. AEPD y SEPD. «10 malentendidos relacionados con la anonimización», 27-4-2021. https://www.aepd.es/guias/10-malentendidos-anonimizacion.pdf
18. AEPD. Nota técnica sobre k-anonimidad, junio de 2019. https://www.aepd.es/guias/nota-tecnica-kanonimidad.pdf
19. Branson y otros (umbral de 0,09 de la EMA y Health Canada). Trials, 2020. https://pmc.ncbi.nlm.nih.gov/articles/PMC7029478/
20. RFC 9458 (OHTTP), enero de 2024. https://www.rfc-editor.org/info/rfc9458
21. RFC 9576, 9577 y 9578 (Privacy Pass), junio de 2024. https://www.rfc-editor.org/info/rfc9576
22. Fastly. Relé OHTTP para Google, 6-6-2024. https://www.fastly.com/blog/fastly-and-google-partner-to-enhance-your-privacy-while-protecting-chrome
23. INE. Encuesta Anual de Estructura Salarial 2023, 28-5-2025. https://ine.es/dyngs/Prensa/EAES2023.pdf
24. INE. Política de confidencialidad, junio de 2026. https://www.ine.es/ine/codigobp/politica_confidencialidad_es.pdf
25. INE. Censo anual: variables educativas y laborales, 29-4-2026. https://www.ine.es/dyngs/Prensa/es/CensoVar2025.htm
26. datos.gob.es. Fichas de las tablas del INE 59238, 73029, 67573, 65289, 65292 y 9997 (2025–2026). https://datos.gob.es/es/catalogo
27. Reglamento (CE) 1982/2003 (EU-SILC), anexo, punto 5. https://www.cso.ie/en/media/csoie/methods/surveyonincomeandlivingconditions/Reg_1982_of_2003_sampling_and_tracing.pdf
28. ONS. Fiabilidad de las encuestas LFS y APS, 1-5-2020. https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/employmentandemployeetypes/methodologies/measuringandreportingreliabilityoflabourforcesurveyandannualpopulationsurveyestimates
29. CIS. Estudio 3544, febrero de 2026. https://www.cis.es/documents/d/guest/es3544marMT_a-pdf
30. CIS. «Muestra y ponderación». https://www.cis.es/es/estudios/metodologia/muestra-y-ponderacion
31. Bond, Brandt, de Wolf. «Guidelines for Output Checking», 2015. https://cros.ec.europa.eu/system/files/2024-02/Output-checking-guidelines.pdf
32. Battaglia, Hoaglin, Frankel. Survey Practice, 2009. https://doi.org/10.29115/SP-2009-0019
33. Pew Research Center, 26-1-2018. https://www.pewresearch.org/methods/2018/01/26/for-weighting-online-opt-in-samples-what-matters-most/
34. AAPOR. «Margin of Sampling Error/Credibility Interval», 2022. https://aapor.org/wp-content/uploads/2023/01/Margin-of-Sampling-Error-508.pdf
35. Wang, Rothschild, Goel, Gelman. International Journal of Forecasting, 2015. https://doi.org/10.1016/j.ijforecast.2014.06.001
36. Keusch y otros. Field Methods, 2024. https://doi.org/10.1177/1525822X231225907
37. Sakshaug y otros. Public Opinion Quarterly, 2019. https://doi.org/10.1093/poq/nfz018
38. Boeschoten y otros, y Araujo y otros (OSD2F). Computational Communication Research 4(2), 2022. https://arxiv.org/abs/2011.09851 · https://doi.org/10.5117/CCR2022.2.001.ARAU
39. Nouwens y otros. CHI, 2020. https://arxiv.org/abs/2001.02479
40. Wildemann, Ambach. arXiv, 23-7-2026. https://arxiv.org/abs/2607.21044
41. Germann y otros. European Journal of Political Research, 25-9-2026. https://doi.org/10.1017/S1475676526101753
42. Segal y otros. medRxiv, junio de 2021. https://doi.org/10.1101/2021.06.04.21257951
43. Vox Pop Labs. Metodología de Vote Compass 2026.1. https://files.voxpoplabs.com/votecompass/methodology.pdf
44. Evans, King, Smith, Thakurta. American Journal of Political Science, 70(1). https://gking.harvard.edu/publication/differentially-private-survey-research/
45. Blair, Imai, Zhou. Journal of the American Statistical Association, 2015. https://doi.org/10.1080/01621459.2015.1050028
46. CEPD. Directrices 05/2020, 03/2022 (v2, 14-2-2023) y 2/2023 (v2, 7-10-2024). https://edpb.europa.eu/system/files/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf
47. TJUE. Sentencia Planet49, C-673/17, 1-10-2019. https://curia.europa.eu/juris/liste.jsf?num=C-673/17
48. AEPD. Guía de cookies para herramientas de medición de audiencias, enero de 2024. https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf
