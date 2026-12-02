# Tablero de Claude

Formato y reglas en `coord/PROTOCOLO.md` §8. Orden: P0 antes que P1 y respetando las dependencias. Estados: pendiente · en curso · en revisión (PR #n) · hecho · bloqueada (motivo). Los PR citados en C-002 a C-006 son del repo anterior, hoy el archivo privado `entenderse-archivo`; los demás, del repo público `guille-hash/entenderse` (D-025).

## F0 · Arranque (1–2 dic) · sale cuando Codex está trabajando

| ID | P | Tarea | Depende de | Criterio de hecho | Estado |
| --- | --- | --- | --- | --- | --- |
| C-001 | P0 | Entrevista con Guille y registro de decisiones | — | D-001 a D-022 en `coord/DECISIONES.md`, con fecha, decisión, porqué y origen | hecho |
| C-002 | P0 | Repo, CI, cerrojo, repo privado en GitHub, ramas `claude` y `codex` y worktree de Codex | C-001 | PR de arranque fusionado con la CI en verde; `codex` sincronizada con `main`; la protección de `main`, aplicada o pendiente de GitHub Pro (P-003) | hecho (1-dic): PR #1 y #2 en `main`; `codex` al día; protección de `main` activa desde el 1-dic sin GitHub Pro (C-116, D-025) |
| C-003 | P0 | `CLAUDE.md`, `AGENTS.md`, protocolo, tableros, preguntas, estado y buzón de Codex | C-001 | Revisión independiente con veredicto «se puede fusionar» | hecho (1-dic): PR #1 y #2, con veredicto de la revisión independiente |
| C-004 | P0 | `spec/producto-v2.md`, `spec/datos-publicos.md`, `spec/legal.md`, `spec/ia.md` y `design/brief.md` | C-001 | Ídem | hecho (1-dic): PR #1 |
| C-005 | P0 | Paquete de datos del 29-N con SHA-256 y procedencia; desde el 1-dic, en el repo privado `entenderse-fuentes` (D-025) | — | 310 archivos cuadran con `SHA256SUMS.txt`; `PROCEDENCIA.md` escrito | hecho |
| C-116 | P0 | **Repo público y limpio** (D-025): historial reescrito sin el paquete ni el PDF del manual, fuentes en el repo privado `entenderse-fuentes`, el repo anterior como archivo privado y `main` protegida | — | Ninguna ruta sensible en todo el historial; protección activa; CI en verde | hecho (2-dic): repo público y limpio, en main con el PR #14 |
| C-006 | P0 | Tarea programada de cada hora, hooks del cerrojo y línea `/goal` de F1 | C-003 | Tarea reactivada tras fusionar F0; con el cerrojo ocupado termina sin tocar nada; `/goal` entregada a Guille, con esta condición: C-101 a C-104 en PR con la CI en verde (o en «hecho»), las demás P0 de F1 hechas o bloqueadas por una puerta, `npm run check` en verde y un tope de 60 turnos | hecho (1-dic): tarea reactivada y `/goal` entregada; falta la prueba de extremo a extremo, que hace Guille al ponerla en modo Auto |

## F1 · Cimientos (2–11 dic) · sale cuando Guille elige la dirección de diseño (puerta 2)

Puerta 2 resuelta el 1-dic (D-028). F1 de Claude en main el 2-dic con el PR #14 (historia limpia). Siguen bloqueadas por preguntas de Guille C-105 (P-018 y P-004), C-111 (P-005) y C-112 (P-027).

| ID | P | Tarea | Depende de | Criterio de hecho | Estado |
| --- | --- | --- | --- | --- | --- |
| C-101 | P0 | **Contrato de datos v0.** Esquemas Zod, exportados a JSON Schema en `data/schemas/`, para: ejes y temas; candidaturas; enunciados y posiciones (valor, margen, fuente, confianza y validación humana); casos y opciones (valor por eje, caso hermano, anclas y variantes según «Tu situación» con los mismos ID); respuestas y registro de la persona; resultados; textos; fuentes y versiones. Datos de ejemplo inventados en `data/ejemplo/`. Validación dentro de `npm run check`. Resumen en `spec/contrato-datos.md`. | C-002 | `npm run check` valida `data/ejemplo/`; veredicto de Codex | hecho (2-dic): en main con el PR #14, con el veredicto de Codex y del revisor independiente |
| C-102 | P0 | **Motor v0** en `core/`: posición por eje con intervalo (remuestreo con semilla), comparación sobre base común, ponderación por tema e importancia, cobertura mínima, contraste con dos métodos, empates, coincidencias, criterio propio y puentes. Pruebas de control F7: votante aleatorio con 100.000 perfiles, persona sin opinión, autoafinidad, simetría y cálculos a mano. Método y umbrales en `spec/metodo.md`. | C-101 | Pruebas en verde; informe de las pruebas de control en `spec/metodo.md`; veredicto de Codex | hecho (2-dic): en main con el PR #14; pruebas F7 en verde e informe en spec/metodo.md §6 |
| C-103 | P0 | **Migración del 29-N** con `factory/migrar-29n`, que lee el paquete del repo privado `entenderse-fuentes` y no publica datos personales: test de 40, clave, opciones razonadas, ejes, temas, enunciados, posiciones y medidas a `data/*.json` v0, marcados «codificación con IA, pendiente de validación humana». | C-101 | Script reproducible con pruebas; los datos validan; informe de cobertura por candidatura; auditoría adversarial de Codex (X-106) | hecho (2-dic): en main con el PR #14; 1.204 posiciones y 6.060 medidas pendientes de validación humana; auditoría de Codex hecha en su revisión |
| C-104 | P0 | **Resultados oficiales del 29-N** y composición del Congreso de la nueva legislatura, con fuente oficial y fecha, en `data/legislatura.json`; propuesta de candidaturas de referencia (P-009) | — | Fuente oficial citada; P-009 respondida o con su opción por defecto aplicada | hecho (2-dic): en main con el PR #14; escrutinio provisional, se rehace con el resultado oficial de la JEC |
| C-105 | P0 | **Coste por informe con IA:** precios oficiales de la API y tokens medidos con los prompts reales; tope de la beta y partida de evaluación (P-004) | — | Tabla con fuente y fecha en `spec/ia.md`; rehecha al decidir P-018 | bloqueada (P-018 y P-004: vía de la IA y clave con topes); estimación preliminar en spec/ia.md; la medida con los prompts reales llega con C-304 |
| C-106 | P0 | **Revisores:** perfiles del politólogo y del panel plural y dónde buscar a los tres (abogado, politólogo y panel), en `coord/revisores.md` (P-005 y P-006). El encargo del abogado ya está en `spec/legal.md` §6 | — | Listo para que Guille contacte | hecho (2-dic): en main con el PR #14; listo para que Guille contacte (P-005 y P-006) |
| C-107 | P0 | **Dominios:** registrador europeo verificado que venda .se y .es, pasos de compra y DNS en Cloudflare (P-001) | — | Guía en `coord/dominios.md`, con fuentes y fecha | hecho (1-dic): DonDominio |
| C-108 | P0 | **Términos vetados:** lista simétrica y con fuente de nombres y lemas de partidos de todos los lados, líderes y palabras bandera, en `content/terminos-vetados.json`. Criterio: nombre o lema completo, o su palabra distintiva como palabra principal de un botón, un título o un lema. Prueba automática sobre el banco y los textos | C-101 | Prueba dentro de `npm run check`; revisión de Codex | hecho (2-dic): en main con el PR #14; 212 términos y prueba automática; dudas en P-039 |
| C-109 | P0 | **Revisar los PR de Codex** con el formato F26 | — | Veredicto en cada PR en la sesión siguiente a su apertura | en curso (2-dic): veredicto en los PR #2 a #5 y #15 (fusionados); quedan los PR #17 a #25, apilados y con la CI en verde a la primera |
| C-110 | P0 | **Estatutos de la asociación** (borrador): fines; neutralidad e independencia (sin dinero de partidos ni de organizaciones con agenda electoral, con financiadores públicos); protección de datos y órganos. Es para que los fundadores firmen el acta en diciembre y el abogado lo revise el 23-dic | — | Borrador listo antes del 15-dic | hecho (2-dic): borrador en main con el PR #14; lo firman los fundadores (P-007) y lo revisa el abogado el 23-dic (P-005) |
| C-111 | P0 | **Paquete de la beta para el abogado** (dictamen L1): condiciones de la beta, aviso a testers por capas, consentimiento de la IA, flujo de datos con Cloudflare y el proveedor de IA, registro de actividades y EIPD breve del informe con IA | — | Entregado antes del 18-dic, para el dictamen del 8-ene | bloqueada (P-005): paquete en main con el PR #14; se entrega cuando haya abogado (puerta 4) |
| C-112 | P0 | **Licencias y reutilización:** condiciones de uso de los datos y textos del CIS, More in Common, el INE y los programas (con `spec/legal.md`), y qué permisos hay que pedir, que pide Guille | — | Tabla con fuente y fecha; permisos pedidos o no necesarios antes del 8-ene | bloqueada (P-027): el permiso lo pide Guille; borrador en coord/borradores/permiso-more-in-common.md |
| C-113 | P0 | **Prueba de los IDs de tareas:** cada C-### o X-### citado en los documentos existe en un tablero | — | `npm run check` la ejecuta | hecho (1-dic) |
| C-114 | P0 | **Investigaciones al repo:** copiar byte a byte las investigaciones legal y de datos públicos a `fuentes/investigacion/` y los scripts que sostienen sus cifras a `stats/simulaciones/` (DP-21) | D-024 | Cada «cálculo propio» y cada cita de las investigaciones apunta a un archivo del repo | hecho (2-dic): en main con el PR #14 |
| C-115 | P1 | **Guarda del cerrojo ante borrados:** la guarda de copia sucia no ve un borrado reciente, porque un borrado no tiene fecha; usar la fecha del índice o del último latido | C-006 | Prueba con un borrado reciente | en revisión (PR #16): un borrado cuenta con la fecha de su carpeta; prueba con un borrado reciente |
| C-117 | P1 | **Fusionar solo sobre un verde a la primera.** La CI de `main` quedó en rojo con el PR #14, que se fusionó sobre un verde obtenido al relanzar una prueba inestable: la medición a 320 px de Codex, a veces con la fuente de sustitución. Hace falta una regla de pruebas inestables en `coord/PROTOCOLO.md` §2 y recuperar `main` con un arreglo, no relanzando | C-109 | Regla en el protocolo con el veredicto de Codex; `main` en verde a la primera | en revisión (PR #26): `main` en verde a la primera desde el PR #15 (`e6b1818`); regla en el protocolo |
| C-118 | P0 | **Ningún nombre de persona en `data/`** (D-025): la auditoría X-106 encontró atribuciones sin tratamiento en localizadores públicos, títulos de fuentes y citas. Las correcciones de método de la misma auditoría van en C-210 | C-103, X-106 | Datos regenerados sin nombres de personas, con una prueba de nombres inventados sin tratamiento | en revisión (PR #27): nombres quitados de 27 textos de `data/`, con prueba de nombres inventados y una guarda sobre todo lo publicado (P-041) |

## F2 · De los casos al mapa (9–22 dic) · sale cuando Guille revisa el banco (puerta 3)

| ID | P | Tarea | Depende de | Criterio de hecho | Estado |
| --- | --- | --- | --- | --- | --- |
| C-201 | P0 | **Codebook v2** (F1 adaptado): ejes D01–D11 con definición, polos y anclas. Polos con el mismo molde y sin palabras de bloque; la mitad de los ejes con cada orientación (o aleatoria por persona) y prueba del equilibrio de orientación; elección documentada de los ejes del resumen 2D. Asignación de los 240 enunciados y nota de método | C-103 | En `data/` y en `spec/metodo.md`; revisión independiente | pendiente |
| C-202 | P0 | **Banco de casos, ola 1** (40–60) en `content/casos/`: opciones con su mejor razón y su precio, caso hermano, valores, anclas a enunciados, «por qué mide» y «riesgo de sesgo»; versión exprés fija de unos 20 | C-201, C-108 | Valida contra el esquema; pasa C-108; al menos 4 casos por eje | pendiente |
| C-203 | P0 | **Auditoría simétrica del banco:** F4 con un subagente independiente, auditoría adversarial de Codex (X-205) y correcciones | C-202 | Hallazgos «bloquea» e «importante» cerrados; métricas de equilibrio en `coord/revisiones/` | pendiente |
| C-204 | P0 | **Posiciones de las candidaturas por caso,** a partir de enunciados y votaciones, con margen, fuente, cobertura y «pendiente de validación humana» | C-202, C-104 | Los datos validan; informe de cobertura; revisión de Codex | pendiente |
| C-205 | P0 | **Pruebas de neutralidad F9** del motor con el banco real: votante aleatorio, autoafinidad, perfiles espejo e intercambio de etiquetas en las plantillas | C-102, C-204 | Umbrales numéricos fijados en `spec/metodo.md` antes de medir; panel de neutralidad con semáforo según esos umbrales en `coord/revisiones/` | pendiente |
| C-206 | P0 | **Plantillas** del informe sin IA y de la comparación a ciegas, con el mismo molde para todas las candidaturas | C-102 | Prueba de intercambio de etiquetas en verde | en curso (2-dic): hechas las plantillas de la comparación a ciegas, el criterio propio, las coincidencias lejanas, los puentes y «Cómo leer», con prueba de intercambio de etiquetas (spec/metodo.md §4.1). Desbloquean X-204. Quedan las cuatro secciones del informe sin IA, que esperan a C-201 |
| C-207 | P0 | **Puerta 3:** Guille revisa el banco ola 1, que se congela como banco v0.9 para la beta | C-203 | Su respuesta, en `coord/DECISIONES.md` | pendiente |
| C-208 | P0 | **Textos de la interfaz** en `content/textos/`: llegada, casos, «Tu situación», «Importancia», mapa, informe, comparación y ficha, empatía, «Tus datos», glosario, estados vacíos y aviso a testers | C-108 | Lectura fácil; intercambio de etiquetas; revisión de Codex | pendiente |
| C-209 | P0 | **Validación del politólogo** de las posiciones que se enseñan en la beta; lo no validado se marca según P-022 | C-204, P-006 | Validación registrada con fecha antes del 8-ene, o P-022 aplicada | pendiente |
| C-210 | P0 | **Correcciones de método de la auditoría X-106 a C-103,** antes de comparar con datos reales:<br>- las 73 posturas que solo vienen de votaciones conservan su canal y su legislatura, y no cuentan como declaradas;<br>- los 36 enunciados que el manual excluye de la proyección no sirven de ancla (CC-001);<br>- criterio para las citas que no acreditan la contrapartida de su enunciado | C-103, X-106 | CC-001 resuelto en `coord/CAMBIOS-CONTRATO.md`; datos regenerados; pruebas de los dos signos, de una celda vacía y del intercambio de etiquetas; criterio en `spec/metodo.md` | pendiente |

## F3 · Empatía e informes con IA (21 dic–10 ene)

| ID | P | Tarea | Depende de | Criterio de hecho | Estado |
| --- | --- | --- | --- | --- | --- |
| C-301 | P0 | **Redactor del informe de criterio** (F8 adaptado) en `ia/prompts/`, con esquema de salida, marca legible por máquina (art. 50.2) y plantillas de respaldo | C-206 | La salida valida; ninguna mención a partidos ni consejo de voto en 1.000 generaciones con datos sintéticos (partida de P-004) | pendiente |
| C-302 | P0 | **Redactor del informe de empatía** (solo datos reales con fuente) y **lector de texto libre** (F6) | C-303 | Ídem | pendiente |
| C-303 | P0 | **Contenidos de empatía:** «Lo que creemos del otro» y «Argumenta como el otro» (F18), con CIS, More in Common y el paquete del 29-N | C-201, C-112 | Cada dato con fuente y fecha; intercambio de etiquetas; revisión de Codex | pendiente |
| C-304 | P0 | **Evaluación simétrica de la IA:** 500 pares espejo (extensión, tono y adjetivos valorativos), sin partidos ni consejo de voto | C-301, C-302 | Umbrales fijados en `spec/metodo.md` antes de medir; semáforo en `coord/revisiones/` | pendiente |
| C-305 | P0 | **Servidor de IA** (Cloudflare Worker en `ia/servidor/`), y su despliegue en el entorno privado: clave como secreto que pone Guille, tope diario y mensual y consentimiento. Registros desactivados (`observability.enabled = false`, sin `console.log` de contenido); fuera de Access, para no recibir el correo, con otro control para los testers; minimización. Adaptador para la API de Anthropic y para Claude en la UE vía Bedrock (P-018) | C-301 | Pruebas en verde, incluida una que compruebe que no se registra contenido; desplegado cuando haya cuenta y autorización (P-002); abierto a testers solo con el dictamen | pendiente |
| C-306 | P1 | **Protocolo de testimonios** (F16) para después del lanzamiento | — | Documento en `content/empatia/` | pendiente |
| C-307 | P1 | **Mesa compartida** sin servidor: especificación para después del lanzamiento | C-102 | Especificación en `spec/` | pendiente |

## F5 · Beta privada (15 ene–7 feb)

| ID | P | Tarea | Depende de | Criterio de hecho | Estado |
| --- | --- | --- | --- | --- | --- |
| C-501 | P0 | **Plan de beta:** criterios para elegir 20–45 testers diversos, cuestionario de comprensión (con la pregunta voluntaria «¿aportarías tus respuestas?»), texto de invitación (lo envía Guille) y aviso de privacidad para testers | C-111 | Listo antes del 8-ene | pendiente |
| C-502 | P0 | **Correcciones de la beta** y ola 2 del banco (hasta unos 120 casos) | C-501 | Bloqueantes cerrados | pendiente |

## F4 · Lo que piensa España, con datos sintéticos (8–28 feb, después de la beta)

Las tareas detalladas salen de `spec/datos-publicos.md` §12. No se recoge ningún dato real (D-015). Pasa a P1 para no competir con la beta.

| ID | P | Tarea | Depende de | Criterio de hecho | Estado |
| --- | --- | --- | --- | --- | --- |
| C-401 | P1 | **Registro donado, aleatorización en el dispositivo y estimadores** (`stats/`): DP-01, DP-02, DP-03 y DP-06 | C-101 | Los criterios de esas DP | pendiente |
| C-402 | P1 | **Agregación,** umbrales, supresión complementaria, ponderación con el INE, página de método y bloqueo por calendario electoral: DP-04, DP-05, DP-14 y DP-15 | C-401 | Los criterios de esas DP | pendiente |
| C-403 | P1 | **Servidor de donación cerrado** (pasarela, lotes de 11, sin registros, antifraude y contadores) y **reidentificación con sintéticos:** DP-07, DP-08, DP-09, DP-10 y DP-13 | C-402 | Los criterios de esas DP; hoja de reidentificación revisada por un subagente independiente | pendiente |
| C-404 | P1 | **EIPD completa** de la donación y paquete para el abogado (DP-17) | C-403 | Firmada por el responsable antes de abrir | pendiente |
| C-405 | P1 | **Modo simulación** de la donación para la beta (con DP-10 y DP-11) | P-008 | Solo si Guille lo aprueba | pendiente |
| C-406 | P1 | **Entidad del relé OHTTP** y convenio (DP-18); prueba de extremo a extremo con el relé real y datos sintéticos (DP-19) | P-020 | Contrato firmado por Guille o la asociación; el Worker no ve IP | pendiente |

## F6 · Legal y lanzamiento (desde diciembre hasta el 1 mar)

| ID | P | Tarea | Depende de | Criterio de hecho | Estado |
| --- | --- | --- | --- | --- | --- |
| C-601 | P0 | **Paquete del lanzamiento para el abogado** (dictamen L2, F11): mapa del tratamiento, EIPD del informe con IA, memorando sobre el Reglamento de IA y preguntas pendientes | C-111 | Entregado a tiempo para el dictamen del 12-feb | pendiente |
| C-603 | P0 | **Textos legales:** aviso legal, privacidad y consentimientos (puerta 4) | C-601 | Visto bueno del abogado y de Guille | pendiente |
| C-604 | P0 | **Lista de lanzamiento** y primer despliegue público (puerta 5) | Todo | OK escrito de Guille en «Autorizaciones» | pendiente |
