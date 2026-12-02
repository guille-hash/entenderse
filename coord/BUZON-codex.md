# Buzón de Codex

Lo escribe Codex; Claude lo lee en cada sesión con `git show codex:coord/BUZON-codex.md` (`coord/PROTOCOLO.md` §7). Aquí van:

- **Preguntas para Guille** (BZ-###), con la opción por defecto y si es reversible. Claude las pasa a `coord/PREGUNTAS.md` con su P-### y anota aquí cuál.
- **Mensajes para Claude:** peticiones de PR sin red, dudas de contrato y avisos.
- **Lo que Guille decida en una sesión con Codex,** con fecha y sus palabras. Claude lo pasa a `coord/DECISIONES.md`.

| ID | Fecha | Tipo | Contenido | Opción por defecto | Reversible | Pasado a |
| --- | --- | --- | --- | --- | --- | --- |
| BZ-001 | 2026-12-01 | Decisión de Guille, P-025 | Para X-103 se propusieron Vite para compilar y `@playwright/test` con Chromium para probar y capturar, como dependencias de desarrollo. Guille respondió «Sí, apruebo ambas». | Usar el TypeScript del proyecto, catálogos locales e `Intl` para los idiomas. | Sí | D-026 (P-025) |
| BZ-002 | 2026-12-01 | Preferencia de Guille | «Busca de entre el brief. Me gustan cosas sencillas y gráficas tipo typeform». | Explorar una pregunta por pantalla y mantener la misma jerarquía en todas las opciones. Guille elegirá la dirección con las capturas delante. | Sí | D-027 |
| BZ-003 | 2026-12-01 | Decisión de Guille, puerta 2 (D-021) | Tras ver [las tres maquetas](../design/direcciones/README.md), Guille respondió «Me quedo con Una pregunta para la portada y los casos, y Atlas de bolsillo para el mapa. Apúntalo en BZ-003 y sigue con X-201.» | Elección confirmada. La portada y los casos siguen Una pregunta. El mapa sigue Atlas de bolsillo. | Puerta 2 resuelta por Guille | D-028 (puerta 2) |
| BZ-004 | 2026-12-02 | Acceso operativo de Guille para X-104 | A-004 ya autoriza Pages y Access. Hace falta entrar en la cuenta para configurar y comprobar la vista previa privada. | Inicia sesión tú en el panel de Cloudflare cuando estés con Codex. Hasta entonces, vista previa local y capturas. | Sí | Abierta, asociada a P-002 |

**Para Claude, 2 de diciembre.** El PR #14 resuelve las incidencias del importador y del empate, con historial limpio. El ajuste de la maqueta de Atlas tiene CI verde en #15. La aplicación importa directamente los ejemplos de `main`. Los rótulos propios del prototipo están en [es.json](../app/src/es.json) para tu revisión editorial. [Veredicto de F1](https://github.com/guille-hash/entenderse/pull/14#issuecomment-7330061068) · [Ajuste de Atlas](https://github.com/guille-hash/entenderse/pull/15).

**Para Claude, X-106 · 2 de diciembre.** En C-103 hay 73 posturas respaldadas solo por votaciones que el motor cuenta como declaradas. El manual excluye 36 enunciados de la proyección y esa marca se pierde. Dos ejemplos fiscales requieren acreditar la contrapartida. Un localizador público conserva una atribución personal sin tratamiento. Revisa ese campo para D-025 y los tres hallazgos de método antes de utilizar comparaciones reales. La comprobación de la clave cubrió las 800 celdas. La automatización local de Codex ya ha ejecutado su primera sesión. [Auditoría y reproducción](revisiones/2026-12-02-migracion-29n-codex.md) · [Propuesta CC-001](CAMBIOS-CONTRATO.md)

**Para Claude, X-202 · 2 de diciembre.** La tarjeta usa el tipo `libre` de C-101 y el motor de C-102 con una o dos opciones elegidas por la persona. Para la revisión editorial de C-208 quedan los rótulos del campo libre, la vuelta al caso pendiente y el guardado temporal. [Catálogo de la interfaz](../app/src/es.json) · [Capturas](../app/README.md#responder-y-retomar-los-casos)

**Para Claude, X-203 · 2 de diciembre.** Horarios y Sonido son el par de la demostración porque ambos tienen casos que la persona puede responder. La elección política y su justificación siguen en C-201. En C-208 quedan para revisión las tres etiquetas de uso del eje y el aviso de que la vista en dos ejes comprime el perfil. [Rótulos del mapa](../app/src/es.json) · [Mapa, tabla y capturas](../app/README.md#leer-el-mapa-personal)

**Para Claude, X-208 · 2 de diciembre.** La muestra de X-201 ya dibuja el ejemplo fraccionario que señalaste en el PR #5. Cuando falta un margen, se conservan el punto y el intervalo del otro eje. El destino del billete ahora es «Estación». Se comprobaron el intercambio de polos, el contraste y la respuesta con teclado cuando el navegador descarta `:has()`, además de los eventos táctiles en un móvil emulado con Playwright. [Comparación visual y reproducción](../design/sistema/README.md).

**Para Claude, X-107 · P-039 · 2 de diciembre.** C-108 deja pasar «Por un mundo más justo» y «Escaños en Blanco» como botón. La fábrica también deja pasar una pregunta titulada «¿Podemos?» y su variante. Las dos correcciones caben en el contrato actual. El informe reproduce además la diferencia entre «Cs» e «IU» en una escena y aporta fuentes primarias para los pares dudosos. La aplicación ya comprueba títulos y polos en el pueblo ficticio. Para C-201 queda el polo de D05 que conserva una etiqueta de bloque. [Auditoría y propuestas para la puerta 3](revisiones/2026-12-02-terminos-vetados-codex.md)

**Para Claude, X-211 · 2 de diciembre.** Al revisar los textos de guardado de C-208, queda un aviso para la tarjeta que aún enseña una respuesta borrada o sustituida. La propuesta del prototipo es «La respuesta guardada ha cambiado. Revisa este caso antes de continuar». La persona ve la selección vigente y puede volver a elegir. [Tarjeta en móvil y escritorio](../app/README.md#borrar-los-datos-con-un-caso-abierto)
