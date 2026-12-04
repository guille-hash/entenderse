# Revisión independiente · Paráfrasis entre declaraciones (2026-12-04)

Revisor: subagente independiente. Solo ha leído `data/` y no ha cambiado datos ni código. El script que reproduce los candidatos y los recuentos es `fuentes/investigacion/2026-12-04-parafrasis-declaraciones.mjs`. Los veredictos de esta revisión están en su constante `VEREDICTOS`.

## 1. Alcance

- **Posiciones elegibles:** las que no vienen del canal `votos`, tienen `valor` no nulo y cita, su enunciado no lleva `aptoProyeccion: false`, no están en estado `rechazada` y su enunciado cuenta en un eje comparable. Hoy son D04, D06 y D07. Ningún enunciado tiene `ejeSecundario`, así que solo cuenta el eje principal. Salen 326 posiciones.
- **Pareja:** dos posiciones de la misma candidatura, en el mismo eje y en enunciados distintos, que el motor todavía no une. El motor ya une las que comparten fuente y texto normalizado (`core/src/comparacion.ts`, C-204). Salen 1.272 parejas.
- **Ejemplo conocido:** el de las Zonas de Bajas Emisiones está en D09, que es un eje personal, y queda fuera del alcance. Sirvió para calibrar: con `--todos-ejes`, la capa A lo detecta.

## 2. Método y umbrales

Cada pareja entra en la primera de estas capas que la recoja. Los umbrales son los mismos para todas las candidaturas.

| Capa | Regla | Para qué |
|---|---|---|
| A · léxica estricta | Raíces de contenido: tildes fuera, palabras de 4 letras o más sin vacías, prefijo de 6. Entra si tiene ≥3 raíces comunes con solape (comunes / la menor) ≥ 0,5 o Jaccard ≥ 0,3; o 3 raíces seguidas en común; o una cita contenida en la otra. | Paráfrasis y recortes distintos del mismo pasaje |
| B · léxica laxa | ≥2 raíces comunes con solape ≥ 0,34 o Jaccard ≥ 0,2. | Medir lo que A deja fuera |
| C · misma página | Las dos citas salen de la misma página o pasaje del programa (prefijo del localizador), sin filtro léxico. | Repeticiones con otras palabras en el mismo sitio |
| D · enunciados hermanos | Un par de enunciados que fue «paráfrasis» o «dudosa» en alguna candidatura se revisa en todas las que tengan los dos, sin filtro léxico. | Simetría entre candidaturas |

He leído todos los candidatos de las cuatro capas, con los textos de los dos enunciados. Cada uno recibió uno de estos veredictos:

- **paráfrasis:** el trozo común, o la idea que repiten las dos citas, basta por sí solo para sostener los dos enunciados. Es la misma afirmación o el mismo compromiso dicho dos veces.
- **dudosa:** es el mismo compromiso general, pero una de las citas añade una medida o un alcance que podría ser lo que sostiene su enunciado. Lo mismo cuando el parecido depende de entender una medida como la otra (por ejemplo, «recaudar todos los impuestos» frente a «concierto»).
- **distinta:** son medidas distintas, aunque compartan tema o pasaje. Por ejemplo, un pasaje que enumera «regularización y cierre de los CIE» y cuyos dos enunciados toman cada uno una medida distinta.

La columna «Aporte» es `dirección × valor` en el eje, es decir, cómo empuja cada posición.

## 3. Candidatos por candidatura

| Candidatura | Parejas | A | B | C | D | Revisados | Paráfrasis | Dudosas |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| AA | 7 | 1 | 0 | 2 | 0 | 3 | 0 | 0 |
| ARAMÉS-FA | 20 | 1 | 0 | 8 | 0 | 9 | 0 | 0 |
| BNG | 93 | 1 | 2 | 28 | 0 | 31 | 2 | 2 |
| CC-1CAN | 15 | 0 | 0 | 4 | 0 | 4 | 0 | 0 |
| CHA-FA | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| COMPROMÍS-FV | 58 | 1 | 0 | 30 | 0 | 31 | 1 | 0 |
| COMUNS-FA | 7 | 0 | 0 | 1 | 0 | 1 | 0 | 0 |
| D21 | 56 | 0 | 0 | 17 | 0 | 17 | 0 | 0 |
| EH | 102 | 5 | 1 | 36 | 2 | 44 | 1 | 0 |
| ERC | 127 | 5 | 1 | 19 | 4 | 29 | 5 | 2 |
| FA | 123 | 3 | 1 | 32 | 3 | 39 | 1 | 2 |
| GBAI | 10 | 0 | 0 | 0 | 2 | 2 | 1 | 0 |
| JUNTS | 122 | 1 | 2 | 10 | 2 | 15 | 1 | 1 |
| PNV | 99 | 3 | 2 | 20 | 5 | 30 | 4 | 0 |
| PODEMOS | 126 | 1 | 0 | 17 | 2 | 20 | 1 | 2 |
| PP | 142 | 2 | 2 | 29 | 3 | 36 | 2 | 2 |
| PSOE | 34 | 2 | 0 | 6 | 2 | 10 | 1 | 2 |
| UPC | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| UPN-PP | 3 | 3 | 0 | 0 | 0 | 3 | 3 | 0 |
| VOX | 128 | 4 | 5 | 23 | 0 | 32 | 3 | 2 |
| **Total** | **1.272** | **33** | **16** | **282** | **25** | **356** | **26** | **15** |

Quedan **26 parejas «paráfrasis»**, **15 «dudosas»** y **315 «distintas»**. CHA-FA y UPC no tienen ninguna posición elegible en los ejes comparables.

## 4. Hallazgos (paráfrasis y dudosas)

Las citas están recortadas a 15 palabras como máximo. La fuente va como `fuenteId, localizador`.

| # | Cand. | Eje | Enunciados | Fuente cita 1 | Fuente cita 2 | Cita 1 | Cita 2 | Aporte | Capa | Veredicto | Por qué |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | BNG | D04 | A-D04-05 / AF038 | SIN-POS-EC1034960211, PDF p. 23 | SIN-POS-EC1034960211, PDF p. 22 | «así como favorecer e facilitar os procesos de regularización administrativa» | «Promover a regularización administrativa como vía para eliminar a irregularidade como ferramenta de explotación.» | 1 / 2 | B | paráfrasis | El mismo compromiso (impulsar la regularización administrativa) en dos páginas seguidas |
| 2 | BNG | D07 | A-D07-05 / AF067 | F0060, PDF p. 8 | SIN-POS-EC1034960211, PDF p. 8 | «co Estado. Trátase de que Galiza recade todos os impostos e teña capacidade para decidir» | «Trátase de que Galiza recade todos os impostos e teña capacidade para decidir como os …» | 1 / 1 | A | paráfrasis | La misma frase, citada desde dos fuenteId del mismo programa |
| 3 | BNG | D07 | A-D07-05 / AF075 | F0060, PDF p. 8 | SIN-POS-EC1034960211, PDF p. 8 | «co Estado. Trátase de que Galiza recade todos os impostos e teña capacidade para decidir» | «Un novo modelo de financiamento baseado no concerto económico e na bilateralidade co Estado.» | 1 / 2 | C | dudosa | Parece la misma propuesta de financiación, descrita como «concierto» y como «recaudar todo» |
| 4 | BNG | D07 | AF067 / AF075 | SIN-POS-EC1034960211, PDF p. 8 | SIN-POS-EC1034960211, PDF p. 8 | «Trátase de que Galiza recade todos os impostos e teña capacidade para decidir como os …» | «Un novo modelo de financiamento baseado no concerto económico e na bilateralidade co Estado.» | 1 / 2 | C | dudosa | Igual que la 3 |
| 5 | COMPROMÍS-FV | D04 | A-D04-05 / AF038 | F0097, PDF p. 56 | F0097, PDF p. 56 | «Regularitzarem i donarem drets per als qui viuen ací.» | «Regularitzarem i donarem drets per als qui viuen ací. Impulsarem vies de regularització i reformes …» | 1 / 2 | A | paráfrasis | Una cita contiene a la otra, y lo que añade sigue siendo regularización |
| 6 | EH | D04 | A-D04-05 / AF038 | F0073, PDF p. 20 | F0073, PDF p. 20 | «Regularización y nueva Ley de Extranjería: Garantizar una regularización efectiva, accesible y estable.» | «Regularización y nueva Ley de Extranjería: Garantizar una regularización efectiva, accesible y estable. Facilitar las …» | 1 / 2 | A | paráfrasis | Una cita contiene a la otra, y el núcleo común sostiene los dos enunciados |
| 7 | ERC | D04 | A-D04-03 / AF031 | F0044, PDF p. 17 | F0044, PDF p. 17 | «l’externalització de les fronteres i garantir vies legals i segures per migrar. Desenvolupar una política …» | «Obrir i ampliar vies legals i segures de migració» | 2 / 1 | A | paráfrasis | El mismo compromiso de «vías legales y seguras», dicho dos veces en la misma página |
| 8 | ERC | D04 | A-D04-03 / AF035 | F0044, PDF p. 17 | F0044, PDF p. 17 | «l’externalització de les fronteres i garantir vies legals i segures per migrar. Desenvolupar una política …» | «Obrir i ampliar vies legals i segures de migració i protecció internacional, amb mecanismes i …» | 2 / 1 | A | paráfrasis | Igual que la 7 |
| 9 | ERC | D04 | AF031 / AF035 | F0044, PDF p. 17 | F0044, PDF p. 17 | «Obrir i ampliar vies legals i segures de migració» | «Obrir i ampliar vies legals i segures de migració i protecció internacional, amb mecanismes i …» | 1 / 1 | A | paráfrasis | Una cita contiene a la otra |
| 10 | ERC | D07 | A-D07-03 / AF069 | F0044, PDF p. 8 | F0044, PDF p. 8 | «electoral ESQUERRA REPUBLICANA 1. Dret d’ autodeterminació. Negociar la convocatòria d’un referèndum d’autodeterminació a Catalunya …» | «Negociar la convocatòria d’un referèndum d’autodeterminació a Catalunya amb acompanyament internacional» | 2 / 2 | A | paráfrasis | La misma frase con otro recorte |
| 11 | ERC | D07 | A-D07-05 / AF067 | F0044, PDF p. 12 | F0044, PDF p. 12 | «en els ingressos, pel qual Catalunya recaptés tots els impostos generats a Catalunya i l’Estat» | «impulsar un sistema de finançament singular basat en els ingressos, pel qual Catalunya recaptés tots …» | 1 / 2 | A | paráfrasis | La misma frase con otro recorte |
| 12 | ERC | D07 | A-D07-05 / AF075 | F0044, PDF p. 12 | F0044, PDF p. 11 | «en els ingressos, pel qual Catalunya recaptés tots els impostos generats a Catalunya i l’Estat» | «Esquerra Republicana proposa un model de finançament que avanci en la línia d’un concert econòmic …» | 1 / 2 | D | dudosa | Parece el mismo modelo, como «concierto» en p. 11 y como «recaudar todo» en p. 12 |
| 13 | ERC | D07 | AF067 / AF075 | F0044, PDF p. 12 | F0044, PDF p. 11 | «impulsar un sistema de finançament singular basat en els ingressos, pel qual Catalunya recaptés tots …» | «Esquerra Republicana proposa un model de finançament que avanci en la línia d’un concert econòmic …» | 2 / 2 | D | dudosa | Igual que la 12 |
| 14 | FA | D04 | AF031 / AF035 | F0006, PDF p. 144 | F0006, PDF p. 133 | «Propondremos una regulación comunitaria de vías legales y seguras para personas trabajadoras y estudiantes» | «vías legales y seguras para la migración y el asilo» | 1 / 1 | A | dudosa | El mismo lema; la p. 144 es una propuesta concreta en el ámbito europeo y la p. 133 es general |
| 15 | FA | D07 | A-D07-02 / AF070 | F0006, PDF p. 147 | F0006, PDF p. 8 | «impulsar el cambio de modelo territorial establecido en la Constitución, en un sentido federal y …» | «proponemos avanzar hacia una República Federal y Plurinacional que reconozca la diversidad de nuestros pueblos» | 2 / 2 | D | dudosa | Repite el modelo «federal y plurinacional», pero cada enunciado toma un adjetivo |
| 16 | FA | D07 | A-D07-04 / AF072 | F0006, PDF p. 148 | F0006, PDF p. 148 | «relacionarse en las lenguas cooficiales y estatutarias con las instituciones del Estado» | «para que la ciudadanía pueda relacionarse en las lenguas cooficiales y estatutarias con las instituciones …» | 2 / 1 | A | paráfrasis | La misma afirmación sostiene los dos enunciados y una cita contiene a la otra |
| 17 | GBAI | D07 | A-D07-11 / AF068 | F0137, PDF p. 9 | F0290, Web de campaña, pasaje «…sitúa la defensa de la vigencia…» | «la permanencia del Convenio Económico como herramienta básica del autogobierno» | «Geroa Bai sitúa la defensa de la vigencia del Convenio Económico como una de sus …» | 2 / 1 | D | paráfrasis | El mismo compromiso (mantener el Convenio) en el programa y en la web |
| 18 | JUNTS | D04 | A-D04-03 / AF035 | F0008, PDF p. 9 | F0008, PDF p. 48 | «integrar bé,amb prioritat per a les vies legals. Governar la immigració des de Catalunya, amb …» | «Prioritzar les vies legals i la contractació en origen» | 1 / 1 | A | paráfrasis | El mismo compromiso (dar prioridad a las vías legales) en dos páginas |
| 19 | JUNTS | D07 | AF067 / AF075 | F0008, PDF p. 67 | F0008, PDF p. 67 | «Volem una Agència Tributària de Catalunya que reculli tots els impostos» | «Si el País Basc té concert econòmic, Catalunya també l’ha de poder tenir» | 2 / 2 | C | dudosa | El mismo patrón que las 3 y 12: concierto frente a recaudar todo |
| 20 | PNV | D04 | A-D04-03 / AF035 | F0028, PDF p. 25 | F0028, PDF p. 25 | «y sociales del país. 07 Promover vías legales, seguras y ordenadas de migración , mediante …» | «Promover vías legales, seguras y ordenadas de migración, mediante una gestión planificada y respetuosa con …» | 2 / 2 | A | paráfrasis | La misma frase con otro recorte |
| 21 | PNV | D07 | A-D07-09 / AF066 | F0028, PDF p. 38 | F0028, PDF p. 38 | «Rechazar cualquier intento de recentralización, invasión o vaciamiento de las competencias vascas» | «Rechazar cualquier intento de recentralización, invasión o vaciamiento de las competencias vascas, tanto mediante reformas …» | 1 / 2 | A | paráfrasis | Una cita contiene a la otra. A-D07-09 y A-D07-10 ya son una sola declaración en el motor |
| 22 | PNV | D07 | A-D07-10 / AF066 | F0028, PDF p. 38 | F0028, PDF p. 38 | «Rechazar cualquier intento de recentralización, invasión o vaciamiento de las competencias vascas» | «Rechazar cualquier intento de recentralización, invasión o vaciamiento de las competencias vascas, tanto mediante reformas …» | 1 / 2 | A | paráfrasis | Igual que la 21 |
| 23 | PNV | D07 | A-D07-11 / AF068 | F0028, PDF p. 2 | F0028, PDF p. 38 | «capacidad para decidir aquí 38 5.2 Defender el Concierto Económico . Avanzar hacia un nuevo» | «El Concierto Económico nos permite gestionar nuestros recursos y desarrollar políticas propias. Lo defenderemos frente …» | 2 / 1 | B | paráfrasis | El mismo compromiso; la cita de p. 2 viene del índice, que remite a p. 38 |
| 24 | PODEMOS | D04 | A-D04-01 / AF098 | F0106, PDF p. 69 | F0079, PDF p. 68 | «personas que viven en España, incluidas las personas migrantes en situación administrativa irregular y las …» | «Universalidad de la sanidad y de los servicios sociales.» | 1 / 2 | D | dudosa | Posible mismo principio (acceso universal) en páginas contiguas, con distinta redacción |
| 25 | PODEMOS | D04 | A-D04-03 / AF031 | F0106, PDF p. 32 | F0079, PDF p. 32 | «seguras para garantizar la vida. Articularemos vías legales y seguras de entrada en España, y …» | «Articularemos vías legales y seguras de entrada en España» | 2 / 1 | A | paráfrasis | Una cita contiene a la otra. Hay dos fuenteId con la misma huella SHA |
| 26 | PODEMOS | D04 | A-D04-05 / AF038 | F0079, PDF p. 67 | F0079, PDF p. 67 | «Establecimiento de un procedimiento permanente de regularización de las personas migrantes.» | «el sistema de regularización reconocerá el arraigo social, familiar y comunitario» | 2 / 2 | C | dudosa | El mismo sistema de regularización, pero se citan dos rasgos distintos |
| 27 | PP | D04 | A-D04-03 / AF035 | F0039, PDF p. 54 | F0059, PDF p. 19 | «cupos de inmigración laboral, facilitando la contratación en origen» | «llegar con un contrato firmado en origen o con un visado temporal para buscar empleo, …» | 1 / 1 | D | dudosa | Repite la contratación en origen; la p. 19 añade el visado de búsqueda de empleo |
| 28 | PP | D04 | A-D04-05 / AF038 | F0059, PDF p. 19 | F0059, PDF p. 19 | «PROHIBIREMOS POR LEY LAS REGULARIZACIONES MASIVAS E INDISCRIMINADAS Y EL ARRAIGO SERÁ EXCEPCIONAL.» | «el arraigo sea un reconocimiento individual excepcional, no una vía generalizada de regularización.» | -1 / -1 | A | paráfrasis | El titular y el cuerpo del mismo compromiso (arraigo excepcional) |
| 29 | PP | D06 | A-D06-12 / AF008 | F0039, PDF p. 19 | F0059, PDF p. 43 | «contra la ocupación y para el desalojo inmediato y la eliminación de los» | «EL OCUPA SALDRÁ EN 48 HORAS POR ORDEN JUDICIAL.» | -1 / 1 | D | dudosa | Posible mismo compromiso (desalojo rápido): genérico en un documento, concreto en otro. Los aportes tienen signo opuesto |
| 30 | PP | D07 | AF067 / AF075 | F0059, PDF p. 33 | F0059, PDF p. 33 | «Ninguna de las Comunidades que actualmente integran el régimen común saldrá de él ni habrá …» | «NINGUNA COMUNIDAD SALDRÁ DEL SISTEMA COMÚN.» | -2 / -2 | A | paráfrasis | El titular y el cuerpo de la misma frase |
| 31 | PSOE | D04 | A-D04-03 / AF031 | F0080, PDF p. 110 | F0080, PDF p. 92 | «del asilo, las fronteras y las vías legales y seguras de migración . 480. Impulsar …» | «España necesita una migración ordenada, legal y segura, que responda a sus necesidades demográficas y …» | 2 / 1 | D | dudosa | La misma fórmula («legal y segura») en contextos distintos (europeo y nacional) |
| 32 | PSOE | D06 | A-D06-12 / AF008 | F0080, PDF p. 100 | F0080, PDF p. 100 | «en un máximo de tres meses, desalojo de viviendas ocupadas en 48 horas y más …» | «una Justicia que llegue a tiempo: juicios por despido y desahucio en un máximo de …» | -1 / 1 | A | paráfrasis | La misma frase con otro recorte. Los aportes tienen signo opuesto (ver §6) |
| 33 | PSOE | D07 | A-D07-04 / AF072 | F0080, PDF p. 91 | F0080, PDF p. 91 | «el uso de las lenguas cooficiales en las Cortes Generales» | «Consolidaremos el uso de las lenguas cooficiales en las Cortes Generales y lo extenderemos a …» | 1 / 1 | A | dudosa | La cita 2 añade la atención en la Administración, que puede ser lo que sostiene AF072 |
| 34 | UPN-PP | D06 | A-D06-12 / AF008 | F0040, Compromisos, apartado 9 | SIN-POS-5C3A183CD175, Web de campaña, pasaje | «Okupas fuera en 48 horas» | «Okupas fuera en 48 horas.» | -1 / -1 | A | paráfrasis | El mismo texto; solo cambian el punto final y el fuenteId |
| 35 | UPN-PP | D07 | A-D07-11 / AF066 | F0040, Compromisos, apartado 2 | SIN-POS-5C3A183CD175, Web de campaña, pasaje | «seguir siendo una Comunidad Foral. • Defensa del Fuero y del Convenio Económico . • …» | «Defensa del Fuero y del Convenio Económico.» | 2 / 1 | A | paráfrasis | La misma frase en dos capturas de la web. AF066 y AF068 ya son una sola declaración |
| 36 | UPN-PP | D07 | A-D07-11 / AF068 | F0040, Compromisos, apartado 2 | SIN-POS-5C3A183CD175, Web de campaña, pasaje | «seguir siendo una Comunidad Foral. • Defensa del Fuero y del Convenio Económico . • …» | «Defensa del Fuero y del Convenio Económico.» | 2 / 1 | A | paráfrasis | Igual que la 35 |
| 37 | VOX | D04 | A-D04-01 / AF098 | F0045, PDF p. 19 | F0045, PDF p. 19 | «19 ES SENTIDO COMÚN PRIORIDAD NACIONAL 18. En España, los españoles» | «los españoles primero. Acceso preferente de los españoles a vivienda pública, plazas de guardería, bonos …» | -1 / -2 | C | paráfrasis | Dos recortes contiguos del mismo punto 18; el filtro léxico no los detecta |
| 38 | VOX | D04 | A-D04-10 / AF034 | F0045, PDF p. 15 | F0045, PDF p. 15 | «para adquirir la nacionalidad española. 12. Repatriación de quienes permanezcan en situación ilegal en nuestra …» | «Repatriación de quienes permanezcan en situación ilegal en nuestra nación.» | -2 / -2 | A | paráfrasis | Una cita contiene a la otra, y el núcleo común sostiene los dos enunciados |
| 39 | VOX | D06 | A-D06-12 / AF008 | F0045, PDF p. 24 | F0045, PDF p. 24 | «contra la okupación y la inquiocupación. Desalojo de la vivienda okupada en menos de 24 …» | «Desalojo de la vivienda okupada en menos de 24 horas y recuperación inmediata de la …» | -1 / -2 | A | paráfrasis | La misma frase con otro recorte |
| 40 | VOX | D07 | A-D07-02 / AF070 | F0045, PDF p. 28 | F0045, PDF p. 28 | «España es un solo mercado y una sola Nación. Ley de Unidad de Mercado.» | «España es un solo mercado y una sola Nación.» | -1 / -2 | A | dudosa | La cita 1 añade la ley de mercado, que puede ser lo que sostiene A-D07-02 (mismo criterio que la 33) |
| 41 | VOX | D07 | A-D07-14 / AF066 | F0045, PDF p. 41 | F0045, PDF p. 41 | «unificar currículo, evaluaciones nacionales e inspección. Reválidas y EVAU única.» | «Igualar las oportunidades para todos los alumnos españoles: unificar currículo, evaluaciones nacionales e inspección.» | -2 / -1 | A | dudosa | A-D07-14 puede apoyarse en la parte «EVAU única», que no comparten |

**Candidatos de la capa A juzgados «distintos»** (por simetría con las paráfrasis de recorte):

- AA, A-D04-05 / A-D04-11, p. 28: la misma frase, pero uno toma la regularización y el otro el cierre de los CIE.
- ARAMÉS-FA, AF069 / AF070, p. 13: autodeterminación frente a plurinacionalidad.
- EH:
  - AF034 / AF037 y AF034 / AF040, p. 20: devoluciones frente a externalización y frente al Pacto.
  - A-D07-06 / AF100 y AF073 / AF100: traspasos de materias distintas.
- FA, A-D07-02 / AF069, p. 147: modelo federal frente a referéndum.

Los 14 candidatos «distintos» de la capa B y todos los de C y D (salvo los de la tabla) son medidas diferentes del mismo tema o del mismo bloque.

## 5. Declaraciones por eje si se unieran las paráfrasis

Se cuentan las declaraciones distintas por candidatura y eje con la clave del motor (fuente y texto normalizado). Es una aproximación por eje; el motor cuenta los respaldos por caso. Solo aparecen las filas que cambian.

| Candidatura | Eje | Hoy (motor) | Uniendo paráfrasis | Baja | Uniendo también dudosas |
|---|---|---:|---:|---:|---:|
| BNG | D04 | 7 | 6 | −1 | 6 |
| BNG | D07 | 10 | 9 | −1 | 8 |
| COMPROMÍS-FV | D04 | 8 | 7 | −1 | 7 |
| EH | D04 | 7 | 6 | −1 | 6 |
| ERC | D04 | 7 | 5 | −2 | 5 |
| ERC | D07 | 14 | 12 | −2 | 11 |
| FA | D04 | 13 | 13 | 0 | 12 |
| FA | D07 | 9 | 8 | −1 | 7 |
| GBAI | D07 | 5 | 4 | −1 | 4 |
| JUNTS | D04 | 5 | 4 | −1 | 4 |
| JUNTS | D07 | 14 | 14 | 0 | 13 |
| PNV | D04 | 8 | 7 | −1 | 7 |
| PNV | D07 | 11 | 9 | −2 | 9 |
| PODEMOS | D04 | 15 | 14 | −1 | 12 |
| PP | D04 | 13 | 12 | −1 | 11 |
| PP | D06 | 8 | 8 | 0 | 7 |
| PP | D07 | 9 | 8 | −1 | 8 |
| PSOE | D04 | 8 | 8 | 0 | 7 |
| PSOE | D06 | 3 | 2 | −1 | 2 |
| PSOE | D07 | 3 | 3 | 0 | 2 |
| UPN-PP | D06 | 2 | 1 | −1 | 1 |
| UPN-PP | D07 | 2 | 1 | −1 | 1 |
| VOX | D04 | 12 | 10 | −2 | 10 |
| VOX | D06 | 6 | 5 | −1 | 5 |
| VOX | D07 | 9 | 9 | 0 | 7 |

- **Uniendo las paráfrasis,** el total baja en 23 declaraciones: ERC 4; PNV 3; VOX 3; BNG 2; PP 2; UPN-PP 2; y 1 cada una COMPROMÍS-FV, EH, FA, GBAI, JUNTS, PODEMOS y PSOE.
- **Uniendo también las dudosas,** bajan 13 más.
- **En proporción,** la mayor baja es la de UPN-PP: de 5 a 3 declaraciones en sus ejes comparables.

## 6. Observaciones para el método (sin valorar el contenido)

1. **Repetición literal con otro fuenteId.** La clave del motor (`fuenteId` y texto) no une la misma frase cuando el mismo programa está registrado con dos identificadores:
   - PODEMOS: F0106 y F0079 tienen la misma huella SHA.
   - BNG: F0060 y SIN-POS-EC1034960211 son la misma edición de 91 pp. con otra huella.
   - UPN-PP: F0040 y SIN-POS-5C3A183CD175 son dos capturas de la web.

   Tampoco une textos que solo difieren en la puntuación final (hallazgo 34). Las candidaturas cuyas citas comparten un único fuenteId se benefician más de la unión literal. Propuesta: usar como clave el documento (huella o edición) en vez del `fuenteId`, y normalizar la puntuación del final.
2. **La regla literal ya une medidas distintas.** CC-1CAN (A-D07-02 / AF070), COMPROMÍS-FV (AF067 / AF075) y VOX (AF031 / AF035) usan una misma frase para dos enunciados de medidas distintas, y el motor ya las une. Al revés, los recortes distintos del mismo pasaje con medidas distintas (AA, ARAMÉS-FA, EH, FA en §4) siguen contando doble. La regla literal y un criterio de «mismo compromiso» no coinciden en ninguno de los dos sentidos.
3. **Aportes de signo opuesto.** En PSOE (hallazgo 32, paráfrasis) y PP (hallazgo 29, dudosa), la misma idea empuja en sentidos opuestos en dos enunciados, que se distinguen por la intervención judicial. Unirlas por media daría 0 en los casos que usen las dos anclas. Antes de unir paráfrasis hay que decidir si se promedian o si una sola ancla representa a la declaración.
4. **Límites de cobertura.** Las paráfrasis entre páginas distintas con poco léxico común solo se detectan si el par de enunciados es «hermano» (capa D). Pueden quedar otras sin detectar, con la misma probabilidad para todas las candidaturas. Tampoco se han buscado paráfrasis entre lenguas dentro de una misma candidatura.

## 7. Simetría

- **Mismos umbrales y capas para todas las candidaturas,** sin listas por candidatura. La capa D obliga a revisar en todas los pares de enunciados que salieron en una.
- **Cobertura desigual.** El número de parejas va de 0 (CHA-FA, UPC) a 142 (PP). Quien tiene más posiciones por eje tiene más ocasiones de repetirse; eso no es un sesgo del filtro, pero el resultado no es uniforme.
- **Palabras vacías solo en castellano.** En los textos en catalán y gallego quedan algunas palabras funcionales de 4 letras o más. Eso añade falsos candidatos, no quita: más lectura, no menos cobertura.
- **Criterio de «dudosa» aplicado igual en casos paralelos:**
  - 33 (PSOE) y 40 (VOX): la cita larga añade una medida.
  - 3, 4, 12, 13 y 19 (BNG, ERC, JUNTS): concierto frente a recaudar todos los impuestos.
  - 1 (BNG), 18 (JUNTS), 17 (GBAI) y 23 (PNV): el mismo compromiso en dos páginas o fuentes, juzgado paráfrasis en todos.
