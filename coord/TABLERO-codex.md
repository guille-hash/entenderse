# Tablero de Codex

Primera versión preparada por Claude el 1-dic; a partir de aquí lo mantiene Codex. Formato y reglas en `coord/PROTOCOLO.md` §8. Orden: P0 antes que P1 y respetando las dependencias. Estados: pendiente · en curso · en revisión (PR #n) · hecho · bloqueada (motivo).

## Continuo

| ID | P | Tarea | Depende de | Criterio de hecho | Estado |
| --- | --- | --- | --- | --- | --- |
| X-105 | P0 | **Revisión F26** de cada PR de Claude en todas las fases (contrato, motor, datos, plantillas, contenidos de empatía y evaluación de la IA) | — | Veredicto con el commit revisado en la sesión siguiente a la apertura | continuo |

## F1 · Cimientos (2–11 dic) · sale cuando Guille elige la dirección de diseño (puerta 2)

| ID | P | Tarea | Depende de | Criterio de hecho | Estado |
| --- | --- | --- | --- | --- | --- |
| X-001 | P0 | **Arranque:**<br>- leer `AGENTS.md`, el protocolo, las decisiones, `spec/producto-v2.md` y `design/brief.md`;<br>- pedir a Guille permisos y red;<br>- proponerle las dependencias de la web (P-025);<br>- comprobar que `npm run check` pasa y que puedes hacer commit y push desde tu sandbox. | — | Nota en `coord/ESTADO-codex.md`; dependencias anotadas en tu buzón | hecho ([PR #2](https://github.com/guille-hash/entenderse/pull/2)), dependencias aprobadas en BZ-001 |
| X-101 | P0 | **Investigación de diseño:** de 15 a 20 referencias de al menos tres sectores lejanos a la política, con capturas en escritorio y móvil | X-001 | `design/referencias.md` con qué tomarías de cada una y por qué | hecho ([PR #3](https://github.com/guille-hash/entenderse/pull/3)), 16 referencias con 32 capturas locales |
| X-102 | P0 | **Tres direcciones** con maquetas HTML (portada, tarjeta de caso y mapa, en móvil y escritorio) y capturas; pregunta a Guille con tu recomendación (puerta 2) | X-101 | `design/direcciones/` completo; pregunta hecha o en tu buzón | hecho ([PR #4](https://github.com/guille-hash/entenderse/pull/4)), tres maquetas y 36 capturas presentadas en BZ-003 |
| X-103 | P0 | **Esqueleto de `app/`:** multilingüe desde el día 1, CSP estricta y sin terceros. Consume `core/` y `data/ejemplo/` con el aviso «datos de ejemplo». Playwright con una prueba de humo y capturas | C-101, P-025 | CI en verde; capturas en `tests/e2e/capturas/X-103/` | hecho ([PR #17](https://github.com/guille-hash/entenderse/pull/17)), [aplicación y 20 capturas](../app/README.md) |
| X-104 | P0 | **Entorno privado de vista previa:** Cloudflare Pages con Access. Hasta que exista, vista previa local y capturas en cada PR | P-002 | La URL privada y `*.pages.dev` (también las vistas previas) solo se abren con invitación | bloqueada por acceso efectivo a la cuenta de Guille (BZ-004). A-004 ya autoriza el trabajo |
| X-106 | P0 | **Auditoría adversarial** de la migración del 29-N (C-103): simetría, cobertura y valores mal asignados | C-103 | Informe en `coord/revisiones/` | hecho ([PR #18](https://github.com/guille-hash/entenderse/pull/18)), [auditoría y correcciones para Claude](revisiones/2026-12-02-migracion-29n-codex.md) |
| X-107 | P0 | **Auditar los términos vetados** de C-108 (P-039) y comprobar los títulos, acciones y polos del prototipo | C-108, X-103 | Informe reproducible con pares de frases, fuentes primarias y comprobación de las pantallas con Playwright | hecho ([PR #22](https://github.com/guille-hash/entenderse/pull/22)), [informe y pruebas de intercambio](revisiones/2026-12-02-terminos-vetados-codex.md) |
| X-108 | P0 | **Comprobar el reflujo de las tres maquetas** con fuentes web y de sustitución (revisión de #15) | X-102, X-105 | La portada, el caso y el mapa caben a 320 px en los tres escenarios de fuentes. «Sistema» cabe en su selector | hecho ([PR #29](https://github.com/guille-hash/entenderse/pull/29)), [mediciones y ocho capturas](../design/direcciones/README.md#fuentes-a-320-px) |
| X-109 | P0 | **Rótulos multilingües del prototipo** tras la revisión de #17. Usar la lengua efectiva del texto también para las cifras, el marcado y la validación editorial | X-103 | Rótulos con traducción o respaldo en castellano, sin editar cada vista al traducir. Pruebas a 320 px con cadenas un 30 % más largas, también en metadatos | hecho ([PR #31](https://github.com/guille-hash/entenderse/pull/31)), [catálogo, pruebas y 32 capturas](../app/README.md#leer-cada-rótulo-en-su-idioma) |
| X-110 | P0 | **Identificar la imagen generada con IA en Cuaderno de campo** (revisión de #4). Acreditar la escena ficticia junto a la imagen y en el comparador | X-102 | El pie es visible y accesible en cada pantalla que muestra la foto. Las cinco láminas llevan el aviso y se pueden regenerar desde las capturas | hecho ([PR #36](https://github.com/guille-hash/entenderse/pull/36)), [seis comparaciones](../design/direcciones/README.md#procedencia-de-la-imagen-de-la-parada) |
| X-111 | P0 | **Repetir la auditoría con pares de palabras y comprobar los polos como rótulos** (revisión de #22) | X-107, X-109 | El ensayo intercambia expresiones en la misma frase y distingue los desacuerdos de la lista. La compilación detecta nombres vetados y etiquetas de bloque en cualquiera de los dos polos sin marcar descripciones ordinarias | en revisión ([PR #37](https://github.com/guille-hash/entenderse/pull/37)), [pares y resultados](revisiones/2026-12-02-terminos-vetados-codex.md#qué-mide-el-equilibrio) |
| X-112 | P0 | **Leer el crédito de las cinco láminas desde el móvil** (revisión de #36) | X-110 | El aviso de imagen generada con IA se lee en cada JPG entero a 320 y 390 px. Prueba de tamaño efectivo y cinco láminas regeneradas | en curso, [mediciones de Claude](https://github.com/guille-hash/entenderse/pull/36#issuecomment-7350651725) |

## F2 · De los casos al mapa (9–22 dic)

| ID | P | Tarea | Depende de | Criterio de hecho | Estado |
| --- | --- | --- | --- | --- | --- |
| X-201 | P0 | **Sistema de diseño** con la dirección elegida: tokens en tema claro y oscuro, componentes base y página de muestra | Puerta 2 | Página de muestra con capturas | hecho ([PR #5](https://github.com/guille-hash/entenderse/pull/5)), [muestra y cuatro capturas](../design/sistema/README.md), puerta 2 resuelta en BZ-003 |
| X-202 | P0 | **Tarjeta de caso:** opciones barajadas, «Lo diría de otra forma», «No lo tengo claro», saltar, progreso y guardado local en IndexedDB | X-201, C-101, C-108 | e2e en verde | hecho ([PR #19](https://github.com/guille-hash/entenderse/pull/19)), [tarjeta y 16 capturas](../app/README.md#responder-y-retomar-los-casos) |
| X-203 | P0 | **Tu mapa:** tiras por eje con margen y fiabilidad, perfil y resumen 2D con aviso de que comprime; colocación de los polos según `design/brief.md` | X-201, C-102 | e2e y capturas | hecho ([PR #20](https://github.com/guille-hash/entenderse/pull/20)), [mapa, tabla y 32 capturas](../app/README.md#leer-el-mapa-personal) |
| X-204 | P0 | **Comparación a ciegas** con revelado (una a una o todas), cobertura, empates y coincidencias con las propuestas más lejanas (puentes) | X-201, C-102, C-206 | e2e y capturas | pendiente de integrar C-206. Revisado el caso de igualdad exacta sin intervalos en el [PR #28](https://github.com/guille-hash/entenderse/pull/28#issuecomment-7350553988) |
| X-205 | P0 | **Auditoría adversarial del banco** ola 1 (F4) | C-202 | Informe en `coord/revisiones/` | pendiente |
| X-206 | P0 | **e2e del recorrido completo** sin IA, con capturas en móvil y escritorio y en tema claro y oscuro, vigilando la red: ninguna petición sin consentimiento | X-202, X-203, X-204, X-207 | CI en verde (e2e solo en Ubuntu) | pendiente |
| X-207 | P0 | **Resto del recorrido:**<br>- llegada y portada definitivas;<br>- «Tu situación» (variantes con los mismos ID);<br>- «Importancia»;<br>- «Tus datos»: exportar, importar con contraseña opcional y borrar todo;<br>- estados vacíos: perfil vacío y todo «no lo tengo claro». | X-201, C-208 | e2e y capturas | pendiente |
| X-208 | P0 | **Corregir la muestra del mapa** tras la revisión de X-201. Compartir con la aplicación el dibujo de posiciones y márgenes continuos y comprobar el acceso por teclado y tacto. | X-201, X-203 | Tiras, plano y tabla coinciden con decimales, extremos y márgenes ausentes. Capturas en móvil y escritorio en claro y oscuro | hecho ([PR #21](https://github.com/guille-hash/entenderse/pull/21)), [antes y después](../design/sistema/README.md) |
| X-209 | P0 | **Leer el prototipo con letra ampliada** en la portada, los casos y la tabla del mapa | X-202, X-203 | A 320 px con letra al 200 % se leen las preguntas, opciones y cifras sin desplazamiento lateral. Se conservan los encabezados de la tabla. Playwright prueba también el espaciado personalizado | hecho ([PR #23](https://github.com/guille-hash/entenderse/pull/23)), [mediciones y capturas](../app/README.md#leer-con-letra-ampliada) |
| X-210 | P0 | **Mantener el mapa al día entre pestañas** cuando se confirma una respuesta en la biblioteca o en la plaza | X-202, X-203 | El mapa y la portada reflejan la respuesta guardada sin recargar. Se conservan el borrador, el foco y la tabla abierta. Playwright comprueba también la vuelta a la pestaña sin avisos entre ventanas | hecho ([PR #24](https://github.com/guille-hash/entenderse/pull/24)), [ocho capturas](../app/README.md#consultar-el-mapa-en-otra-pestaña) |
| X-211 | P0 | **Respetar el borrado de los datos del navegador** al confirmar un caso desde una pestaña abierta | X-202, X-210 | Tras eliminar IndexedDB, confirmar una respuesta nueva guarda solo ese caso. Una respuesta marcada que ya se borró vuelve a pedir una elección. Playwright comprueba el registro tras recargar y el foco de teclado | hecho ([PR #25](https://github.com/guille-hash/entenderse/pull/25)), [doce capturas](../app/README.md#borrar-los-datos-con-un-caso-abierto) |
| X-212 | P0 | **Corregir el texto libre y las etiquetas del plano antes de la vista previa.** Incluir la validación de la aplicación en la comprobación local que pidió Claude | X-103, X-202, X-203 | Chrome confirma el corrector desactivado en los campos de texto libre. Los rótulos visibles y la lectura del plano indican horizontal y vertical. `npm run check` valida los datos de ejemplo y los tipos de la web | hecho ([PR #30](https://github.com/guille-hash/entenderse/pull/30)), [ocho capturas](../app/README.md#texto-libre-y-lectura-del-plano) |
| X-213 | P0 | **Revisar un borrador si su respuesta de partida cambió o se borró** mientras la tarjeta estaba abierta (seguimiento de #25) | X-210, X-211 | La primera confirmación muestra el aviso y conserva el borrador en pantalla. La respuesta se guarda al confirmar de nuevo. Playwright comprueba también el mapa y una tarjeta abierta tras borrar IndexedDB desde el navegador | hecho ([PR #32](https://github.com/guille-hash/entenderse/pull/32)), [ocho capturas](../app/README.md#revisar-un-borrador-después-de-borrar-los-datos) |
| X-214 | P0 | **Fechar el registro personal y explicar qué se guarda al entrar** (revisiones de #17 y #19) | X-103, X-202 | El registro identifica a la web como autora y usa el día local de la confirmación. Las sesiones antiguas conservan sus respuestas. Pruebas a medianoche en la Península y Canarias y capturas del aviso | hecho ([PR #33](https://github.com/guille-hash/entenderse/pull/33)), [ocho capturas](../app/README.md#fecha-y-procedencia-del-registro-personal) |
| X-215 | P0 | **Explicar el límite de la respuesta libre y los extremos de cada tira** (revisiones de #19 y #20) | X-202, X-203, X-109 | El campo anuncia su límite al enfocarlo. Con la tabla cerrada se leen los polos del 0 % y del 100 % en el orden mostrado. Playwright prueba el texto de 1.000 caracteres, los dos sentidos del sorteo y los ejes sin posición | hecho ([PR #34](https://github.com/guille-hash/entenderse/pull/34)), [16 capturas](../app/README.md#límite-de-la-respuesta-y-escala-de-los-ejes) |
| X-216 | P0 | **Respetar «Saltar» cuando el navegador omite el botón que envió el formulario** (revisión de #19) | X-202 | Un toque o el teclado registran el salto incluso con un borrador incompleto. Tras un fallo se puede reintentar desde el mismo botón. El mapa cuenta solo los casos confirmados con respuesta | hecho ([PR #35](https://github.com/guille-hash/entenderse/pull/35)), [ocho capturas](../app/README.md#saltar-un-caso-con-un-borrador) |

## F3 · Empatía e informes con IA (21 dic–10 ene)

| ID | P | Tarea | Depende de | Criterio de hecho | Estado |
| --- | --- | --- | --- | --- | --- |
| X-301 | P0 | **Informe** web e imprimible:<br>- los bloques de IA llevan la marca visible, la marca legible por máquina (art. 50.2) en la página y en las exportaciones y el aviso de que la IA puede equivocarse;<br>- plantillas de respaldo;<br>- copia en archivo con contraseña (WebCrypto);<br>- el borrado total cancela también cualquier envío pendiente. | C-206, C-301 | e2e y capturas | pendiente |
| X-302 | P0 | **Pantallas de empatía:** «Lo que creemos del otro» y «Argumenta como el otro» | C-303 | e2e y capturas | pendiente |
| X-303 | P0 | **Accesibilidad AA y rendimiento:** interactiva en menos de 2 s en un móvil medio con 4G; auditoría y correcciones | X-206 | Informe en `coord/revisiones/` | pendiente |
| X-304 | P0 | **Consentimiento y llamada al servidor de IA** (C-305), con estados de error, de tope agotado y de IA apagada: en la beta, la IA no se abre a testers sin dictamen | C-305 | e2e con el servidor simulado; el recorrido entero funciona con la IA apagada | pendiente |
| X-305 | P0 | **Ficha de candidatura** con las fuentes de cada posición tras el revelado, tarjeta para compartir (perfil y puentes, nunca la comparación con partidos) y metadatos para compartir | X-204 | e2e y capturas | pendiente |
| X-306 | P0 | **Páginas de método, glosario y legales del lanzamiento,** con los textos de Claude | C-208, C-603 | e2e y capturas | pendiente |
| X-307 | P0 | **Aviso a testers y condiciones de la beta** en la interfaz, con los textos de Claude, antes del 15-ene | C-111, C-501 | e2e y capturas | pendiente |

## F5 · Beta privada (15 ene–7 feb)

| ID | P | Tarea | Depende de | Criterio de hecho | Estado |
| --- | --- | --- | --- | --- | --- |
| X-501 | P0 | **Despliegue privado de la beta** con Access para 20–45 personas (el plan gratuito admite 50 usuarios, contando a Guille y a los revisores), y correcciones | X-104 | Testers dentro | pendiente |

## F4 · Lo que piensa España, con datos sintéticos (8–28 feb, después de la beta)

| ID | P | Tarea | Depende de | Criterio de hecho | Estado |
| --- | --- | --- | --- | --- | --- |
| X-401 | P1 | **Pantalla de donación y panel con datos sintéticos,** solo en el entorno privado (P-014; DP-11, DP-12 y DP-16 de `spec/datos-publicos.md` §12):<br>- el texto del §3 y variantes del mensaje;<br>- «Aportar mis respuestas» y «No, gracias» con el mismo peso visual; «No, gracias» no envía nada;<br>- contador y enlace;<br>- cada gráfico e imagen lleva la marca «Datos inventados para la demostración».<br>Sin datos reales (D-015). | C-403 | e2e de igualdad visual de los botones y capturas | pendiente |

## F6 · Lanzamiento (hasta el 1 mar)

| ID | P | Tarea | Depende de | Criterio de hecho | Estado |
| --- | --- | --- | --- | --- | --- |
| X-601 | P0 | **Despliegue público** en entender.se, con redirección desde entenderse.es y metadatos para compartir. Solo con el dominio comprado y el OK de Guille | Puerta 5 | OK en «Autorizaciones» | pendiente |
