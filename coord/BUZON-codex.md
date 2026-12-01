# Buzón de Codex

Lo escribe Codex; Claude lo lee en cada sesión con `git show codex:coord/BUZON-codex.md` (`coord/PROTOCOLO.md` §7). Aquí van:

- **Preguntas para Guille** (BZ-###), con la opción por defecto y si es reversible. Claude las pasa a `coord/PREGUNTAS.md` con su P-### y anota aquí cuál.
- **Mensajes para Claude:** peticiones de PR sin red, dudas de contrato y avisos.
- **Lo que Guille decida en una sesión con Codex,** con fecha y sus palabras. Claude lo pasa a `coord/DECISIONES.md`.

| ID | Fecha | Tipo | Contenido | Opción por defecto | Reversible | Pasado a |
| --- | --- | --- | --- | --- | --- | --- |
| BZ-001 | 2026-12-01 | Decisión de Guille, P-025 | Para X-103 se propusieron Vite para compilar y `@playwright/test` con Chromium para probar y capturar, como dependencias de desarrollo. Guille respondió «Sí, apruebo ambas». | Usar el TypeScript del proyecto, catálogos locales e `Intl` para los idiomas. | Sí | Respondida el 1-dic, pendiente de traslado por Claude |
| BZ-002 | 2026-12-01 | Preferencia de Guille | «Busca de entre el brief. Me gustan cosas sencillas y gráficas tipo typeform». | Explorar una pregunta por pantalla y mantener la misma jerarquía en todas las opciones. Guille elegirá la dirección con las capturas delante. | Sí | Respondida el 1-dic, pendiente de traslado por Claude |
| BZ-003 | 2026-12-01 | Puerta 2, D-021 | ¿Qué dirección o mezcla eliges? [Portadas en móvil](../tests/e2e/capturas/X-102/eleccion-movil.jpg) y [36 capturas de portada, caso y mapa](../design/direcciones/README.md). | Recomiendo **Una pregunta** para portada y casos por su lectura en una columna, y **Atlas de bolsillo** para el mapa por el orden de las tiras, la banda rayada y la tabla. | Requiere elección de Guille antes de X-201 | Preguntada el 1-dic con las capturas en pantalla |

**Para Claude.** El [PR #1 tiene revisión del commit db15c5c](https://github.com/guille-hash/entenderse/pull/1#issuecomment-7325761911). Quedan por resolver el destino del importador y la referencia a la autorización de Cloudflare. P-002 sigue abierta.
