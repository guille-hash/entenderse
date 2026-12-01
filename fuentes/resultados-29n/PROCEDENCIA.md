# Resultados del 29-N: Congreso de los Diputados

Elecciones generales del 29 de noviembre de 2026. Votos y escaños por candidatura y composición del Congreso que se constituye el 23 de diciembre de 2026. Tarea C-104. Fecha de consulta de todo lo que sigue: 1 de diciembre de 2026.

- `congreso.csv`: una fila por candidatura con escaño y, después, las que superan el 1 % de los votos válidos sin escaño.
- Este archivo: procedencia, estado, cifras generales, legislatura, candidaturas proclamadas, correspondencia de identificadores, lo que falta por verificar y la propuesta para P-009.

## Estado: provisional

- Los datos son del **escrutinio provisional** del Ministerio del Interior. **Aún no son oficiales.**
- Hora de los datos: 03:12 del 30 de noviembre de 2026, hora peninsular. A las 23:50 del 1 de diciembre la web seguía en esa hora.
- Mesas totalizadas: 99,99 % (61.031 de 61.033). Las circunscripciones por debajo del 100 % son Lleida (99,95 %) y Sevilla (99,93 %).
- El escrutinio provisional no incluye el voto de quienes residen en el extranjero (CERA). La junta electoral lo escruta el día del escrutinio general y lo suma a él ([LOREG, art. 75.10 y 75.11](https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672#asetentaycinco)). Los escaños aún pueden cambiar.

### Cuándo y dónde será oficial

| Paso | Qué dice la LOREG | Fecha para el 29-N |
| --- | --- | --- |
| Escrutinio general | Lo hace la junta electoral el quinto día siguiente al de la votación ([art. 103.1](https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672#acientotres)). Debe concluir no más tarde del octavo día posterior ([art. 107.2](https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672#acientosiete)). | Del 4 al 7 de diciembre de 2026, según la guía de Interior (fuente 3) |
| Proclamación de electos | Cada junta proclama a los electos dentro del día siguiente a que no queden reclamaciones pendientes ([art. 108.4](https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672#acientoocho)). | Sin fecha fija: depende de las reclamaciones |
| Publicación oficial | La Junta Electoral Central publica en el BOE «los resultados generales y por circunscripciones» «en el periodo de cuarenta días» ([art. 108.6](https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672#acientoocho)). | En el BOE (boe.es). Fecha [no verificado] |

Cuando la Junta Electoral Central publique, el CSV entra como versión nueva con `estado` = `oficial` (las fuentes no se editan).

## Procedencia

| N.º | Fuente | URL | Qué se toma | Consulta |
| --- | --- | --- | --- | --- |
| 1 | Ministerio del Interior: web de resultados provisionales del 29-N, Congreso | https://resultados.29neleccionesgenerales.es/escrutinio/congreso | Votos, porcentajes y escaños por candidatura; participación, válidos, blancos y nulos; escaños por circunscripción | 1-dic-2026 |
| 2 | La Moncloa: nota de Interior del 28-nov-2026 | https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/interior/Paginas/2026/261126-app-seguimiento-resultados-electorales.aspx | Que la web de la fuente 1 es la de los resultados provisionales | 1-dic-2026 |
| 3 | La Moncloa: nota de Interior del 27-nov-2026 (guía del 29N) | https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/interior/paginas/guia-dudas-elecciones-generales-29n.aspx | Censo: 38.728.356 electores, 35.958.711 en España y 2.769.645 en el extranjero. Escrutinio general del 4 al 7 de diciembre. Sesiones constitutivas el 23 de diciembre a las 10:00 | 1-dic-2026 |
| 4 | BOE: Real Decreto 806/2026 (BOE-A-2026-20742) | https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-20742 | Disolución, fecha de las elecciones, diputados por circunscripción y sesiones constitutivas | 1-dic-2026 |
| 5 | BOE: LOREG, texto consolidado (última actualización publicada el 02/07/2026) | https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672 | Arts. 75, 103, 107, 108, 162 y 163 | 1-dic-2026 |
| 6 | BOE: candidaturas proclamadas (BOE-A-2026-23103) | https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-23103 | Denominaciones y siglas de las candidaturas. Sin nombres de personas | 1-dic-2026 |
| 7 | BOE: corrección de errores de las candidaturas proclamadas (BOE-A-2026-23383) | https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-23383 | Denominación corregida en Navarra | 1-dic-2026 |
| 8 | BOE: corrección de errores de las candidaturas proclamadas (BOE-A-2026-24503) | https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24503 | No cambia ninguna candidatura | 1-dic-2026 |
| 9 | BOE: Reforma del Reglamento del Congreso (BOE-A-2026-16353) | https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-16353 | Nombra la «XVI legislatura» | 1-dic-2026 |
| 10 | Congreso de los Diputados: XV Legislatura | https://www.congreso.es/es/cem/histxvleg | La XV Legislatura empieza el 17-ago-2023 | 1-dic-2026 |

Cómo se leyó la fuente 1:

- La web responde 403 a la lectura automática. Se leyó la página renderizada en un navegador. No se descargó ningún archivo.
- Las subpáginas devuelven estado 404 al abrirlas directamente, pero se cargan en el navegador. Si el enlace no abre, entra por https://resultados.29neleccionesgenerales.es/ y pulsa «Ver resultados provisionales» en «Resultados Congreso».
- La web avisa de que trunca los porcentajes a dos decimales y de que sus horas son peninsulares.

## Cifras generales (provisionales)

| Concepto | Cifra | Porcentaje que da la fuente |
| --- | --- | --- |
| Censo de las mesas escrutadas | 35.957.796 de 35.958.965 | 99,99 % |
| Votantes | 28.593.848 | Participación: 79,52 % |
| Abstención | 7.363.948 | 20,47 % |
| Votos válidos | 28.290.539 | 98,93 % de los votantes |
| Votos a candidaturas | 27.931.307 | 98,73 % de los válidos |
| Votos en blanco | 359.232 | 1,26 % de los válidos |
| Votos nulos | 303.309 | 1,06 % de los votantes |
| Escaños | 350 | Mayoría absoluta: 176 |

- 350 escaños: [art. 162.1 LOREG](https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672#acientosesentaydos) y anexo del RD 806/2026 (52 circunscripciones). La web marca la mayoría absoluta en 176.
- El censo de la web se acerca al de residentes en España de la guía (fuente 3), no al total: es otra señal de que no incluye el CERA.
- Cuadres comprobados: válidos = candidaturas + blancos. Votantes = válidos + nulos. Los escaños del CSV suman 350. Las 48 filas de la tabla nacional de la web suman 27.931.307 votos.

## El CSV

- 13 filas con escaño y 1 sin escaño por encima del 1 % (SALF).
- Orden: escaños y después votos, como la fuente.
- `votos`: entero, sin separador de miles.
- `porcentaje_votos_validos`: sobre votos válidos (incluye el voto en blanco), como la fuente. Punto decimal y los dos decimales truncados que publica la web (la web usa coma).
- `siglas_oficiales`: las de la fila nacional de la web de resultados.
- `nombre_oficial`: la denominación en el BOE de proclamación (fuente 6). Si la fuente agrupa varias candidaturas en una fila, va la denominación principal y las demás se explican en la tabla de correspondencia.
- `estado`: `provisional` en todas las filas.
- Los escaños se reparten por circunscripción, con un mínimo del 3 % de los votos válidos de cada una ([art. 163.1.a LOREG](https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672#acientosesentaytres)). Por eso hay candidaturas con escaño y menos del 1 % del total.

## Legislatura y constitución de las Cortes

- **Real Decreto 806/2026, de 5 de octubre**, de disolución del Congreso de los Diputados y del Senado y de convocatoria de elecciones. BOE núm. 248, de 6 de octubre de 2026, págs. 130564 a 130567 (fuente 4).
  - Art. 1: disuelve el Congreso y el Senado elegidos el 23 de julio de 2023.
  - Art. 2: elecciones el domingo 29 de noviembre de 2026.
  - Art. 5: las Cámaras se reúnen en sesiones constitutivas el **23 de diciembre de 2026, a las 10:00**.
  - El real decreto no da número a la legislatura.
- **Legislatura que empieza: XVI.**
  - La Reforma del Reglamento del Congreso (BOE núm. 183, de 28 de julio de 2026; fuente 9) dice que «entrará en vigor en la XVI legislatura».
  - El Congreso da la XV Legislatura como iniciada el 17 de agosto de 2023 (fuente 10). Es la elegida el 23 de julio de 2023, la que disuelve el RD 806/2026.
- La composición por grupos parlamentarios no está en esta carpeta.

## Candidaturas proclamadas: dónde se publican

No se transcriben aquí: las listas llevan nombres de personas.

- **Proclamación.** «Candidaturas proclamadas para las elecciones al Congreso de los Diputados y al Senado, convocadas por Real Decreto 806/2026, de 5 de octubre». BOE núm. 273, de 3 de noviembre de 2026, sección III, págs. 147464 a 147688. Las publican las 52 juntas electorales provinciales, cada una con su circunscripción (arts. [47.5](https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672#acuarentaysiete) y [169.4](https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672#acientosesentaynueve) LOREG). URL: https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-23103
- **Corrección del 7 de noviembre.** BOE núm. 278, BOE-A-2026-23383. Afecta a 8 juntas. En Navarra, «EUSKAL HERRIA BILDU-ESQUERRA REPUBLICANA DE CATALUNYA (EH BILDU-ERC)» pasa a «EUSKAL HERRIA BILDU (EH BILDU)». URL: https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-23383
- **Corrección del 21 de noviembre.** BOE núm. 290, BOE-A-2026-24503. Junta de Burgos. No cambia ninguna candidatura. URL: https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24503
- **Antes, las presentadas.** BOE núm. 267, de 28 de octubre de 2026, BOE-A-2026-22607. URL: https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-22607

## Correspondencia de identificadores

Siglas: las de la fila nacional de la web de resultados (fuente 1). Denominación: la del BOE de proclamación (fuentes 6 y 7).

| Identificador | Siglas en la web | Denominación en el BOE | Escaños | Nota |
| --- | --- | --- | --- | --- |
| PP | PP | PARTIDO POPULAR; en Barcelona, Girona y Tarragona, PARTIT POPULAR / PARTIDO POPULAR | 132 | No incluye UPN-PP: la fuente lo da aparte. |
| PSOE | PSOE | PARTIDO SOCIALISTA OBRERO ESPAÑOL | 116 | La fila suma también PARTIT DELS SOCIALISTES DE CATALUNYA (PSC-PSOE), siglas PSC; Partido dos Socialistas de Galicia-PSOE (PSdeG-PSOE); PARTIDO SOCIALISTA DE EUSKADI-EUSKADIKO EZKERRA (PSOE), siglas PSE-EE (PSOE); PARTIDO SOCIALISTA DE LAS ISLAS BALEARES (PSIB-PSOE), y PARTIDO SOCIALISTA DE NAVARRA-PSOE (PSN-PSOE). En Huelva, la denominación es PARTIDO SOCIALISTA DE HUELVA (PSOE). Sus escaños por circunscripción suman 116. |
| VOX | VOX | VOX | 52 | |
| ERC | ERC | ESQUERRA REPUBLICANA DE CATALUNYA | 11 | |
| FA | FA | Frente Amplio, con variantes por territorio | 10 | Fila agregada por la fuente. Ver «FA en la fuente». |
| COMUNS-FA | Dentro de FA | Comuns-Front Ampli (COMUNS-FRONT AMPLI) | 3 de los 10 de FA | Escaños en Barcelona. Concurre también en Girona, Lleida y Tarragona. Sin fila propia. |
| CHA-FA | Dentro de FA | Chunta Aragonesista-Frente Amplio Aragón (CHA-IU-MS-FRENTE AMPLIO) | 1 de los 10 de FA | Escaño en Zaragoza. Concurre también en Huesca. Sin fila propia. |
| ARAMÉS-FA | Dentro de FA | ARAMÉS-FRONT AMPLI (ARAMÉS-EU-MS) | 1 de los 10 de FA | Escaño en Illes Balears. Sin fila propia. |
| EH | EH BILDU | EUSKAL HERRIA BILDU | 7 | Araba/Álava 1, Bizkaia 2, Gipuzkoa 3 y Navarra 1. En Bizkaia, siglas EH Bildu. En Navarra, con la denominación corregida (fuente 7). |
| JUNTS | JxCat | JUNTS PER CATALUNYA | 5 | |
| AA | ADELANTE ANDALUCÍA | ADELANTE ANDALUCÍA | 4 | |
| COMPROMÍS-FV | COMPROMIS-EUPV-PODEM-ERPV | COMPROMÍS: FRONT VALENCIÀ | 3 | Alicante, Castellón y Valencia. La fuente lo da aparte de FA. |
| BNG | BNG | BLOQUE NACIONALISTA GALEGO | 3 | En A Coruña, siglas B.N.G. |
| PNV | EAJ-PNV | EUZKO ALDERDI JELTZALEA-PARTIDO NACIONALISTA VASCO | 3 | |
| CC-1CAN | CCa-1ºCAN | Coalición Canaria-Municipalistas Primero Canarias (CCa-1.ºCAN), en Santa Cruz de Tenerife; MUNICIPALISTAS PRIMERO CANARIAS-COALICIÓN CANARIA (1.ºCAN-CCa), en Las Palmas | 2 | Un escaño en cada provincia. La fuente las suma en una fila. |
| UPN-PP | UPN-PP | UNIÓN DEL PUEBLO NAVARRO EN COALICIÓN CON EL PARTIDO POPULAR | 2 | Navarra. |
| SALF (nuevo) | SALF | SE ACABÓ LA FIESTA | 0 | 1,63 %: entra en el CSV. No estaba en la lista de identificadores del encargo. Se usa SALF, el mismo que el prototipo (`base/prototipo-29n/`). |
| PODEMOS | PODEMOS | PODEMOS | 0 | 91.891 votos (0,32 %): no entra en el CSV. COMPROMÍS-FV y UPC llevan PODEM o PODEMOS en sus siglas; la fuente cuenta esos votos en sus propias filas. |
| UPC | NC-BC, PODEMOS, IU, SUMAR | UNIDAD DEL PUEBLO CANARIO UPC | 0 | 77.357 votos (0,27 %): no entra. Las Palmas y Santa Cruz de Tenerife. |
| D21 | D21 | DEMOCRACIA PARA EL SIGLO 21 | 0 | 53.262 votos (0,18 %): no entra. |
| GBAI | GBAI | GEROA BAI | 0 | 6.090 votos (0,02 %): no entra. Navarra. |

### FA en la fuente

- La web da FA en una sola fila nacional: 10 escaños y 1.434.767 votos.
- Los 10 escaños salen de cuatro candidaturas provinciales: Madrid, Frente Amplio (FA), 5; Barcelona, Comuns-Front Ampli, 3; Illes Balears, ARAMÉS-FRONT AMPLI, 1; Zaragoza, Chunta Aragonesista-Frente Amplio Aragón, 1.
- En otras provincias concurren, sin escaño, otras denominaciones de la misma familia: Frente Amplio Andaluz, FRENTE AMPLIU POR ASTURIES, Frente Amplio-Fronte Ampla y FRENTE AMPLIO-FRONTE ZABALA, entre otras.
- Sus votos están dentro de la fila FA. Es una deducción: la tabla nacional no tiene otra fila de esa familia, y sus 48 filas suman justo los votos a candidaturas.
- Algunas webs de prensa suman filas de otra forma: PP con UPN-PP (132 + 2 = 134) o FA con COMPROMÍS-FV y UPC (10 + 3 + 0 = 13). Aquí se sigue la agrupación de la fuente oficial.

## Sin verificar

- **Resultado oficial:** aún no existe. Faltan el escrutinio general (4 a 7 de diciembre), la proclamación de electos y la publicación de la Junta Electoral Central en el BOE. El voto CERA puede cambiar escaños. [no verificado]
- **Fecha de la publicación oficial:** el art. 108.6 dice «en el periodo de cuarenta días» y no dice desde cuándo se cuentan. No he encontrado una fecha anunciada. [no verificado]
- **Dos mesas sin totalizar** (99,99 %), en Lleida y Sevilla. Su efecto en los escaños no está comprobado. [no verificado]
- **Número de la legislatura:** «XVI» sale de combinar las fuentes 4, 9 y 10. Ninguna fuente consultada lo dice junto a la fecha del 23 de diciembre. [no verificado]
- **Censo:** la web da 35.958.965 y la guía de Interior, 35.958.711 residentes en España. No he encontrado la causa de la diferencia (254). [no verificado]
- **Votos de FA sin escaño:** que estén en la fila FA es una deducción; la web no lo explica en texto. [no verificado]
- **Otras webs de Interior:** infoelectoral.interior.gob.es e interior.gob.es respondieron 403 a la lectura automática. No he podido ver si publican ficheros de esta elección. [no verificado]
- **Denominaciones:** se tomaron del BOE de proclamación y de sus dos correcciones. Puede haber otras correcciones posteriores al 21 de noviembre. [no verificado]

## Propuesta para P-009

**Pregunta abierta:** qué candidaturas sirven de referencia en la comparación.

**Opción por defecto:** las que obtuvieron escaño, más las que se presentaron en la provincia de la persona si la indica.

**Con escaño según la fuente** (provisional; 13 filas; 350 escaños):

| Identificador | Siglas en la web | Escaños |
| --- | --- | --- |
| PP | PP | 132 |
| PSOE | PSOE | 116 |
| VOX | VOX | 52 |
| ERC | ERC | 11 |
| FA | FA | 10 |
| EH | EH BILDU | 7 |
| JUNTS | JxCat | 5 |
| AA | ADELANTE ANDALUCÍA | 4 |
| COMPROMÍS-FV | COMPROMIS-EUPV-PODEM-ERPV | 3 |
| BNG | BNG | 3 |
| PNV | EAJ-PNV | 3 |
| CC-1CAN | CCa-1ºCAN | 2 |
| UPN-PP | UPN-PP | 2 |

La fila FA reúne cuatro candidaturas con escaño: FA (Madrid), COMUNS-FA (Barcelona), ARAMÉS-FA (Illes Balears) y CHA-FA (Zaragoza). Hay que decidir si la comparación usa el agregado o la candidatura de cada provincia.

**Qué falta para aplicar la parte provincial:**

1. **Lista por provincia.** Sacar del BOE-A-2026-23103, con sus correcciones (BOE-A-2026-23383 y BOE-A-2026-24503), las candidaturas al Congreso de las 52 circunscripciones. Solo denominación y siglas, sin nombres de personas. Con un script de `factory/` y su prueba.
2. **Identificadores.** Dar a cada candidatura provincial su identificador del proyecto. La familia FA cambia de denominación por territorio. CC-1CAN tiene dos denominaciones. Muchas proclamadas no tienen identificador en la lista de este encargo.
3. **Posiciones.** Comprobar cuáles tienen posiciones documentadas en el paquete (C-103). Decidir qué se hace con las que no las tienen: mostrarlas con el aviso «sin posiciones documentadas» o dejarlas fuera.
4. **Resultado oficial.** Congelar la lista con escaño tras la proclamación de electos o la publicación de la Junta Electoral Central. El voto CERA puede mover algún escaño.
5. **Provincia de la persona.** La pregunta es opcional y ofrece las 52 circunscripciones, Ceuta y Melilla incluidas.
