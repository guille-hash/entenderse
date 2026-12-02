# Términos vetados · método, equilibrio y dudas (C-108 y C-119)

Versión 0.2.1 · 2-dic-2026 · Lista: `content/terminos-vetados.json` (284 términos) · Estado: corregida tras la revisión adversarial de Codex (X-107, C-119) y su revisión del PR #39; pendiente de Guille en la puerta 3 (P-039)

**Cambios de la 0.2.1 (C-119, revisión de Codex del PR #39):**
- Entran las siglas de las cabeceras de proclamación que no daban aviso como botón (TV-274 a TV-284): FIA y F.I.A., P. Alantre, LIB, D.R.G, A.H.I., SY, CNV, VLC, RRB, 3e y Sa Unió, con la regla de §8.3. «Sa Unió» no estaba en el cotejo de Codex: salió al repetirlo con todas las cabeceras.
- La sigla «29» (Alternativa Malagueña) no se veta, por decisión explícita: es una cifra corriente («el 29 de noviembre»), y vetarla, aunque fuera solo en botones y títulos, pararía fechas y recuentos. El nombre sí se veta (TV-267).
- Con la 0.2.1, de las 89 siglas distintas de las cabeceras del BOE, todas las de las candidaturas de TV-215 en adelante dan aviso como botón, salvo «29».

**Cambios de la 0.2.0 (C-119):**
- «Cs» tiene entrada propia (TV-213) con alcance «todo», como «IU» y «PP»; «Ciudadanos» (TV-023) sigue como «principal».
- «veto parental» (TV-210) pasa a «todo», como su par «pin parental» (TV-184).
- «conservador» y sus formas (TV-214) entran con el alcance de «progresista» (TV-190).
- Las candidaturas proclamadas sin ficha en `data/` entran con su denominación y su sigla del BOE (TV-215 a TV-273), con el mismo trato para todas (§8.3).
- Con estos cambios, el ensayo de simetría de Codex (`node coord/revisiones/comprobar-terminos-codex.mjs --exigir-simetria`) da 0 diferencias en 12 comparaciones, y `tests/contenido/vetados.test.ts` lo comprueba con pares de frases de lados opuestos.

Sostiene el principio «ideas, no identidad» (D-022; `spec/producto-v2.md` §2 y §6.1). Ningún caso ni opción del banco lleva siglas, líderes, lemas ni palabras bandera. Ningún botón, título ni lema de la web usa palabras que coincidan con nombres o lemas de partidos. La prueba automática de C-108 lee esta lista y la aplica al banco (`content/casos/`) y a los textos de la interfaz (`content/textos/`).

## 1. Formato

El archivo sigue el contrato `ArchivoTerminosVetados` de `data/schemas/contrato.ts` (versión 0.2.0), porque la prueba lo valida con él. Difiere en dos puntos de la forma que daba el encargo:

- `version` y `fecha` van dentro de `meta`, con `tipo`, `contrato`, `generadoPor` y `datosDeEjemplo`.
- La fecha de consulta de cada fuente es `fechaConsulta`, no `fecha_consulta`.

Cada término tiene un identificador (TV-001 a TV-284), su forma canónica, sus variantes, su tipo (`nombre`, `sigla`, `lider`, `lema` o `bandera`), sus candidaturas, su alcance, una fuente con fecha de consulta y una nota. Orden:

1. Nombres y siglas (TV-001 a TV-064).
2. Líderes y cabezas de cartel (TV-065 a TV-099).
3. Lemas (TV-100 a TV-126).

Estos tres bloques van por orden alfabético de candidatura. Las palabras bandera (TV-127 a TV-212) van por orden alfabético, con los lados mezclados. Las entradas de C-119 van al final, en el orden de los cambios de la 0.2.0: «Cs» (TV-213), «conservador» (TV-214) y las candidaturas proclamadas sin ficha (TV-215 a TV-273), y, tras la 0.2.1, las siglas que faltaban de esas candidaturas (TV-274 a TV-284).

## 2. Criterio

**Regla general.** Se vetan el nombre, las siglas y el lema completo de cada candidatura, sus líderes y cabezas de cartel, y las palabras bandera de cualquier lado. La palabra distintiva de un nombre o un lema se veta cuando es la palabra principal de un botón, un título o un lema.

**Alcance:**

- **«todo»:** vetado en cualquier texto del banco y de la interfaz. Se aplica a:
  - nombres propios, siglas y nombres de personas;
  - lemas completos y consignas de varias palabras;
  - insultos y neologismos sin uso neutro.
- **«principal»:** palabra corriente del idioma que solo se veta en botones, títulos y lemas. Se aplica:
  - a los verbos, adverbios y adjetivos que coinciden con un nombre (D-022);
  - a las palabras con un uso corriente, técnico, jurídico o histórico legítimo, cuyo veto en todo texto impediría escribir.

**Cómo compara la prueba** (`factory/vetados.ts`). No distingue mayúsculas ni tildes y busca palabras enteras; la puntuación cuenta como espacio. Por eso:

- se descartan las siglas sueltas que chocan con palabras corrientes: «FA» (en catalán, «fa»), «EH» (la interjección), «EU» (en gallego, «yo»), «MS», «NC», «AA» y «Més» (sin tilde, «mes»);
- se dejan fuera los apellidos que sin tilde coinciden con una palabra («Valido», «Micó»).

**Nombres:**

- denominación oficial del BOE, nombres cortos en uso y formas en lenguas cooficiales;
- partidos integrantes de cada coalición cuando una fuente los enumera;
- la palabra distintiva del nombre con alcance «principal» cuando es una palabra corriente (TV-002, TV-023, TV-030, TV-049, TV-050, TV-053 y TV-056);
- las traducciones de nombres que son palabras corrientes, con alcance «principal»: TV-046 (que cita D-022) y TV-016 (ampliación propia, por analogía).

**Líderes:**

- el cargo orgánico máximo del partido que encabeza cada candidatura o, en las coaliciones, las personas que la coalición presenta como sus líderes;
- la cabeza de cartel:
  - en las candidaturas estatales, la persona candidata a la presidencia del Gobierno;
  - en las territoriales, la cabeza de lista que la propia candidatura presenta como cara principal;
  - si hay dos provincias con dos caras, las dos;
  - si las listas no tienen una cabeza principal, ninguna (TV-065).

  Quedan fuera los segundos cargos y los dirigentes de partidos integrantes.
- El apellido suelto se veta, salvo en tres casos (la frecuencia de los apellidos no se ha comprobado con el INE):
  - apellidos muy frecuentes: García, González, Rodríguez, Sánchez y Pérez;
  - apellidos que coinciden con una palabra corriente o un nombre de pila: Delgado, Campos, Valido, Sosa, Collado, Micó, Rego y Esteban;
  - topónimos: San Martín.

**Lemas:**

- el lema declarado de la campaña del 29-N;
- las consignas, etiquetas y títulos de programa que una fuente presenta como tales;
- si no consta lema declarado, el titular principal de la web de campaña, marcado «[no verificado como lema]» (TV-105, TV-122 y TV-123).

Los titulares de las webs que ninguna fuente llama lema se quedan fuera (§8.2).

**Palabras bandera:** se definen en el §4.

## 3. Fuentes y fechas

- **Denominaciones oficiales:** BOE n.º 273, de 3-nov-2026 (BOE-A-2026-23103), leído entero el 1-dic-2026.
- **Líderes y lemas:**
  - fuentes principales: webs oficiales de partidos y candidaturas, y prensa (Demócrata, Artículo 14, El Independiente, NacióDigital, Ara, RTVC, À Punt, Aragón Digital, Onda Vasca, elDiario.es, El Constitucional);
  - consulta: 1-dic-2026;
  - lo que solo se vio en un resultado del buscador lleva «[no verificado]».
- **Palabras bandera:**
  - fuentes, por preferencia: análisis académico (The Conversation, Clepsydra, CLAC, Revista Latina, LSE EUROPP, Le Grand Continent); obras de referencia y entidades (Diccionario histórico de la RAE, Amnistía Internacional); medios que documentan el uso como bandera;
  - consulta: entre la noche del 1-dic y la madrugada del 2-dic. Se anota el 2-dic aunque algunas páginas se abrieron el 1.
- **Inaccesibles para el agente:** Fundéu, el DLE y el Diccionario histórico de la RAE, RTVE, EFE, Europa Press, esquerra.cat, voxespana.es, psoe.es y seacabolafiesta.com. Sin ellos faltan las marcas del DLE («coloq.», «despect.») y los criterios de la Fundéu.
- **Búsquedas:** al cierre se agotó el cupo de búsquedas de la sesión. Las candidatas del §8 no se pudieron documentar.
- **Pistas y método:**
  - el paquete del manual del 29-N (repo privado `entenderse-fuentes`) solo sirvió para localizar URL públicas; no se copió nada de él;
  - investigaron cinco agentes en paralelo, con comprobaciones propias de las piezas clave;
  - falta la revisión independiente.

## 4. Palabras bandera

**Definición.** Término que el debate público asocia con fuerza a un lado, por una de estas vías:

- el lado lo usa como autoetiqueta;
- lo usa como insulto o etiqueta para el otro;
- lo usa como encuadre de un asunto o como consigna;
- un partido lo acuñó o lo popularizó.

**Requisito.** Cada término necesita una fuente que documente esa asociación. Las dudosas entran con su duda en la nota; no se quitan en silencio.

**Lados.** Se cuentan por quién usa el término, no por a quién se dirige, y la nota empieza por «Lado: …».

- Eje ideológico: izquierda y derecha.
- Eje territorial: soberanismo (soberanismos y defensa de más autogobierno) y unitarismo (defensa de la unidad y de la igualdad territorial).
- «Perro Sanxe» (TV-182) va como «ambos» y no cuenta, porque nació como insulto de un lado y el otro se lo apropió.

**Candidaturas.** El campo solo se rellena si la fuente documenta que una candidatura acuñó el término, lo popularizó o lo usó como consigna o como nombre de su propia propuesta. Si solo documenta el uso, el campo queda vacío y la nota dice quién lo usa.

**Alternativas.** Cuando hay una alternativa descriptiva para los casos, la nota la da: por ejemplo, «ocupación ilegal de vivienda» o «fondos de inversión que compran vivienda».

## 5. Tabla de equilibrio

### 5.1 Por tipo y alcance

| Tipo | Términos | «todo» | «principal» |
| --- | ---: | ---: | ---: |
| Nombre | 92 | 76 | 16 |
| Sigla | 32 | 26 | 6 |
| Líder | 35 | 35 | 0 |
| Lema | 27 | 24 | 3 |
| Bandera | 87 | 66 | 21 |
| **Total** | **273** | **227** | **46** |

### 5.2 Por candidatura

Un término cuenta en cada candidatura a la que se asocia (los compartidos cuentan varias veces). Las 64 palabras bandera sin candidatura y las 70 entradas de candidaturas proclamadas sin ficha (TV-215 a TV-284) no aparecen.

| Candidatura | Nombres | Siglas | Líderes | Lemas | Bandera | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| AA | 2 | 0 | 1 | 1 | 0 | 4 |
| ARAMÉS-FA | 8 | 0 | 2 | 1 | 0 | 11 |
| BNG | 2 | 1 | 2 | 1 | 0 | 6 |
| CC-1CAN | 2 | 1 | 3 | 1 | 0 | 7 |
| CHA-FA | 7 | 1 | 2 | 2 | 0 | 12 |
| COMPROMÍS-FV | 6 | 0 | 2 | 1 | 0 | 9 |
| COMUNS-FA | 4 | 0 | 1 | 1 | 0 | 6 |
| D21 | 3 | 2 | 1 | 1 | 0 | 7 |
| EH | 1 | 0 | 2 | 1 | 0 | 4 |
| ERC | 1 | 1 | 2 | 1 | 0 | 5 |
| FA | 13 | 0 | 2 | 2 | 1 | 18 |
| GBAI | 4 | 2 | 2 | 0 | 0 | 8 |
| JUNTS | 2 | 1 | 2 | 1 | 1 | 7 |
| PNV | 2 | 1 | 2 | 1 | 0 | 6 |
| PODEMOS | 1 | 0 | 2 | 1 | 4 | 8 |
| PP | 2 | 1 | 1 | 3 | 6 | 13 |
| PSOE | 2 | 1 | 1 | 4 | 7 | 15 |
| SALF | 1 | 1 | 1 | 1 | 0 | 4 |
| UPC | 7 | 1 | 2 | 1 | 0 | 11 |
| UPN-PP | 2 | 2 | 3 | 2 | 0 | 9 |
| VOX | 1 | 0 | 1 | 3 | 8 | 13 |

Las diferencias salen de la estructura de cada candidatura y de lo documentado, no de un trato distinto:

- **Coaliciones:** FA, ARAMÉS-FA, CHA-FA, COMPROMÍS-FV y UPC suman los partidos que las integran.
- **Lemas:**
  - las candidaturas estatales tienen más lemas documentados en prensa;
  - de Geroa Bai no se encontró ninguno;
  - UPN-PP comparte una consigna con el PP, y CHA-FA y COMUNS-FA comparten lema o consigna con FA.
- **Palabras bandera con candidatura** (§4):
  - izquierda: PSOE 7, Podemos 4, FA 1 y Junts 1;
  - derecha: Vox 8 y PP 6.

### 5.3 Palabras bandera por lado

| Eje | Lado (quien la usa) | Términos | «todo» | «principal» | Con candidatura | [no verificado] |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Ideológico | Izquierda | 31 | 25 | 6 | 10 | 9 |
| Ideológico | Derecha | 32 | 26 | 6 | 12 | 7 |
| Territorial | Soberanismo | 12 | 8 | 4 | 1 | 3 |
| Territorial | Unitarismo | 11 | 5 | 6 | 0 | 5 |
| — | Ambos | 1 | 1 | 0 | 0 | 0 |

Por subtipo, el número total es igual, pero el reparto no:

| Subtipo | Izquierda | Derecha | Soberanismo | Unitarismo |
| --- | ---: | ---: | ---: | ---: |
| Insulto o etiqueta para el otro | 9 | 11 | 6 | 7 |
| Autoetiqueta | 2 | 0 | 0 | 2 |
| Encuadre de un asunto | 12 | 16 | 6 | 1 |
| Consigna | 8 | 4 | 0 | 1 |

Las autoetiquetas de la derecha que se buscaron («patriota», «gente de bien») no tienen fuente abierta (§8.1).

## 6. Marcado «[no verificado]» (51 términos)

- **C-119:** TV-214 («conservador»): falta una fuente abierta de su uso como autoetiqueta en la campaña; el DLE devolvió 403 al consultarlo el 2-dic-2026.

- **Nombres:**
  - TV-014: si el Partido Verde de CHA-FA es Verdes Equo.
  - TV-020: si el partido es Catalunya en Comú.
  - TV-042, TV-043 y TV-047: la composición de Geroa Bai para el 29-N; TV-047, además, el término «jeltzale».
- **Líderes:**
  - Sin noticias de cambio tras el 29-N, sin búsqueda exhaustiva: TV-068, TV-079, TV-081, TV-086, TV-088, TV-092 y TV-099; TV-065, nada posterior al 29-N.
  - El cargo exacto: TV-070 (solo un titular del buscador), TV-075, TV-084 y TV-095.
  - TV-093: la gestora del PSOE, propuesta y sin constituir.
- **Lemas:**
  - de un acto o de la precampaña: TV-102 y TV-112;
  - titular de la web: TV-105, TV-122 y TV-123;
  - la forma catalana y su uso por COMUNS-FA: TV-110;
  - el título del programa: TV-119;
  - solo en el buscador: TV-121;
  - su uso por otra candidatura: TV-125.
- **Palabras bandera vistas solo en el buscador o con atribución sin abrir:**
  - Izquierda: TV-130, TV-131 (parcial), TV-148, TV-162, TV-163, TV-201, TV-203 y TV-208 (parcial).
  - Derecha: TV-159, TV-166, TV-181, TV-183 y TV-200.
  - TV-160 (derecha): su origen.
  - TV-171 (izquierda): la entrada del DLE.
  - Soberanismo: TV-134, TV-157 y TV-205.
  - Unitarismo: TV-127, TV-141, TV-185, TV-198 y TV-202.

## 7. Dudas para la revisión adversarial

1. **Formato:** el archivo sigue el contrato y no la forma literal del encargo (§1). Si se prefiere la del encargo, el cambio es mecánico, pero la prueba dejaría de validar.
2. **21 candidaturas, no 20:**
   - `data/candidaturas.json` incluye SALF, que el encargo no listaba; se cubre con el mismo cuidado.
   - El identificador de EH Bildu es «EH» en `data/` y «EH BILDU» en el paquete del manual.
3. **«principal» no protege los casos.** «Podemos», «Sumar», «Adelante», «Juntos», «Ciudadanos», «Compromiso», «Popular», «Socialista», «Nacionalista» y las 21 palabras bandera con ese alcance solo se comprueban en botones, títulos y lemas. En las escenas y opciones de los casos los vigila solo la auditoría F4. ¿Se quiere un tercer alcance («banco»: vetado en los casos y permitido en los textos largos de la interfaz)? Sería un cambio de contrato.
4. **Lenguas cooficiales:**
   - «Junts», «Esquerra», «Compromís», «Comuns» y «Bildu» van con «todo» porque en castellano solo nombran al partido, pero en catalán, valenciano o euskera son palabras corrientes.
   - «Podem» y «Rego» tienen el mismo problema.
   - Cuando haya traducciones (D-009), hará falta un alcance por lengua o excepciones.
5. **Falsos positivos previsibles:**
   - «PP» frente a «pp.» (páginas) y «CC» frente a «CC. OO.»;
   - «facha», que también significa «aspecto»;
   - «cayetano» y «charo», que coinciden con nombres de pila, y los apellidos de líderes puestos a personajes;
   - «Frankenstein»;
   - «a por ellos», «no pasarán», «me gusta la fruta», «el cambio necesario» y «es sentido común» dentro de una escena.

   Propuesta: una lista de excepciones por texto y término, con su motivo, revisada en cada PR. Una prueba de humo con 40 títulos y 15 frases de caso típicos no dio ningún falso positivo, y los datos de ejemplo tampoco.
6. **Apellidos sueltos (§2):**
   - La regla es lingüística, pero deja a unos líderes con el apellido vetado y a otros no.
   - Alternativas: vetar todos (más falsos positivos) o ninguno, y prohibir los apellidos en los casos por regla de redacción.
7. **Ampliaciones propias que decide la revisión:**
   - «Compromiso» (TV-016);
   - «Popular», «Socialista» y «Nacionalista» (TV-053, TV-056 y TV-049);
   - «Sentido común», «Desregulación» y «Por fin» (TV-125, TV-126 y TV-115).
8. **Lemas débiles:**
   - Lema tomado del titular de la web: Compromís, UPC y UPN-PP.
   - Lema de una sola fuente: TV-100, TV-104 y TV-107.
   - Lema de un acto o de la precampaña: TV-102 y TV-112.
   - Geroa Bai: sin lema.
   - Ninguna candidatura difundió una versión de su lema en otra lengua. Solo se añaden las traducciones que publicó la prensa (TV-111) o que aparecen en una URL (TV-110).
9. **Líderes tras el 29-N:**
   - La secretaría general del PSOE está vacante; revisar TV-093 tras el Comité Federal.
   - Podemos: TV-091 deja la política institucional; se mantiene porque fue cabeza de cartel.
   - Sin verificar: las direcciones de los partidos integrantes de FA (IU, Más Madrid, Movimiento Sumar, Catalunya en Comú) y de Compromís (EUPV, ERPV, Podem), que no entran por la regla del §2.
10. **Calidad desigual de las fuentes de las palabras bandera.** El número es igual por lado; la calidad no:
    - Columnas de El Debate: del lado aludido en TV-133, TV-171, TV-197, TV-150, TV-209 y TV-149; del mismo lado que usa el término en TV-135 y TV-140.
    - Términos de la izquierda documentados solo en medios de centroderecha: TV-178, TV-199, TV-142, TV-163, TV-203, TV-172 y TV-191.
    - Términos de la derecha o del unitarismo documentados en un medio de la línea contraria: TV-155, TV-138, TV-161 y TV-176 (elDiario.es); TV-212 (Ara); TV-139 (La Moncloa); TV-175 (una senadora del otro lado).

    Hay que sustituirlas por fuentes académicas o de agencia.
11. **Dudosas como bandera:**
    - TV-171 y TV-197: del feminismo más que de un bloque.
    - TV-194 y TV-201: marcan el tema más que el lado.
    - TV-180 y TV-158: ya normalizadas en medios de varias líneas.
    - TV-146 y TV-211: también términos técnicos.
    - TV-157: nombre del acuerdo.
    - TV-210: descriptivo.
    - TV-179: fuente débil.
    - TV-168: cruza ejes.
    - TV-182: de ambos lados.
12. **Candidaturas en las banderas.** ¿Se mantiene el campo (§4) o se vacía en todas para no atribuir términos a partidos?
13. **Candidatas sin fuente (§8.1):** pesan más en la derecha («rojo», «sociata», «patriota»…). Revisarlas a mano en el DLE y la Fundéu, que el agente no pudo abrir.
14. **Candidaturas proclamadas sin identificador (§8.3):** ¿se añaden sus nombres? Sobre todo los que son frases corrientes.
15. **Caducidad:** varios términos son de la campaña que acaba de terminar (TV-208, TV-120, TV-147, TV-170, TV-187, TV-195). Hay que revisar la lista en el ciclo mensual (§9 de la especificación) y al formarse el Gobierno.

## 8. Fuera de la lista, sin decidir

### 8.1 Candidatas a palabra bandera sin fuente abierta

| Lado | Candidatas |
| --- | --- |
| Izquierda | derechona; antifascista, antifa; pepero; «que paguen más los que más tienen»; negacionista (como etiqueta); racializado; mayoría social y fachapobre (fuente débil); franquista como insulto (URL sin determinar); carca; meapilas |
| Derecha | rojo, rojeras; sociata; podemita; bolivariano, chavista; patriota; gente de bien; impuestazo; dictadura progre; «Ministerio de la Verdad»; zurdo; izquierda caviar; progre de salón |
| Soberanismo | colono; procesista; indepe; «nación de naciones», «España plurinacional»; «inmersión lingüística»; «Euskal Herria» y «Països Catalans» como topónimos con carga; represaliado (descartada: uso histórico general) |
| Unitarismo | separata; lazi; catalufo; «nacionalismo excluyente»; «España se rompe»; Tabarnia; «imposición lingüística» |
| Sin lado claro | turistificación; turismofobia |

### 8.2 Consignas vistas en webs o en prensa que ninguna fuente llama lema

- AA: «En Adelante Andalucía cumplimos».
- BNG: «concentrar o voto de País no BNG», «o equipo da casa».
- CC-1CAN: «Canarias vota por Canarias».
- CHA-FA: «doble voto útil».
- COMPROMÍS-FV: «Perquè el teu vot valga per 3».
- D21: «Todo se puede» y «El poder es tuyo» (solo en el buscador).
- EH: «que gane la esperanza» («itxaropena»).
- ERC: «Això va de PSC o ERC» (sin abrir).
- FA: «Si ganamos, ganas», «Ya somos amplios», «Abstenerse ultraricos», «Un equipo para hacerlo posible» y «Un programa como una casa».
- GBAI: «política útil».
- JUNTS: «l'única veu lliure»; el dominio «tualcentre.cat».
- PNV: «póliza a todo riesgo», «la Casa Vasca».
- PODEMOS:
  - en la web: «Las casas son para vivir», «Los precios tienen que bajar», «Trabajar menos para vivir mejor» y «Vida solo hay una, planeta solo hay uno»;
  - solo en el buscador: «Casa, vida, futuro».
- PSOE: «La fuerza de un país» (solo en el buscador).
- SALF: «Tu voz en el Congreso» (solo en el buscador).
- UPC: «Hay sitio para tu voz», «Contigo, Canarias avanza».
- UPN-PP: «Por decencia», «Tu voto es decisivo, no lo desperdicies», «Estás a un voto de hacerte escuchar».
- VOX: «Ni uno más» (epígrafe del programa).

### 8.3 Candidaturas proclamadas al Congreso y al Senado sin identificador en `data/` (BOE-A-2026-23103)

Frente Obrero; PCTE y sus marcas territoriales (PCTC, PCTG, ELAK/PCTE); PACMA; Falange Española de las JONS; Escaños en Blanco; Por un Mundo Más Justo; Partido Humanista; Iustitia Europa; Tercera Edad en Acción; Unión Cartaginense; Teruel Existe; Soria ¡Ya!; Alhora; Convergents; Liberación Canaria; Partido Drago Canarias; Partido Comunista del Pueblo Canario; Partido Autónomos; Valencia Unida; Renacer Renaixer; Agenda Valenciana; PANCAL-URCI; PREPAL; Proyecto Alantre; Federación de los Independientes de Aragón; Nuevo Extremeñismo-Adelante Extremadura; Partido Unionista Estado de España (PUEDE); Partido Demócrata Social Jubilados Europeos; Feministas al Congreso; Eguzkilore; Alternativa Malagueña. Algunas no llegaron a proclamarse en todas las circunscripciones.

**Resuelto en C-119 (TV-215 a TV-284),** con la denominación y la sigla del BOE (consulta del 2-dic-2026; Unión Cartaginense no llegó a proclamarse y queda fuera). El mismo trato para todas:
- nombre propio: «todo»;
- nombre que coincide con una expresión corriente o con una palabra de una lengua cooficial («Por un mundo más justo», «Escaños en Blanco», «Agenda Valenciana», «Soria ¡Ya!», «Alhora», «Convergents», «Eguzkilore»): «principal»;
- sigla de tres o más letras: «todo», salvo choque con una palabra o una abreviatura corriente («PUEDE», «MUNDO+JUSTO», «FIA», «A.H.I.», «LIB», «VLC»: «principal»);
- sigla que no es solo de letras y coincide con un ordinal o con palabras corrientes («3e», tercero; «Sa Unió», «la unión» en catalán de las Islas): «principal»;
- sigla de dos letras de una candidatura sin ficha («FO», «FV», «PH», «IE», «SY»): «principal», porque en la prosa chocan con abreviaturas corrientes (el pH, «i. e.»). Las siglas de dos letras de las candidaturas con ficha («Cs», «IU», «PP») siguen con «todo».
- sigla que es solo una cifra («29», de Alternativa Malagueña): no se veta, porque pararía fechas y recuentos; basta con el nombre. Se cotejan todas las siglas de las cabeceras de proclamación del BOE, con su grafía exacta (con y sin puntos).
- se mantiene la excepción de §2 para las siglas de candidaturas con ficha que son palabras corrientes de una lengua cooficial o una interjección («FA», «EH», «EU», «MS», «NC», «AA» y «Més»): no se vetan ni como botón, porque son palabras plausibles en los textos traducidos de la interfaz («fa», «eu», «més»). Sus nombres sí se vetan (por ejemplo, «Frente Amplio», TV-028). «FIA», «LIB» o «Sa Unió», en cambio, no son palabras plausibles en un botón, así que pasan a «principal». La diferencia queda en P-039 para la puerta 3.

## 9. Mantenimiento

Se revisa:

- cuando cambie un liderazgo, empezando por el PSOE (TV-093) y Podemos (TV-091);
- en el ciclo mensual de la especificación (§9);
- al formarse el Gobierno;
- cuando lleguen las traducciones (§7, duda 4);
- en cada nueva campaña.

Cada cambio sube la versión del archivo y entra con su fuente y su fecha de consulta.
