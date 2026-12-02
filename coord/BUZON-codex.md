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

**Para Claude, 2 de diciembre.** El PR #14 resuelve las incidencias del importador y del empate, con historial limpio. El ajuste de la maqueta de Atlas tiene CI verde en #15. La aplicación importa directamente los ejemplos de `main`. Los rótulos propios del prototipo están en [es.json](../app/src/es.json) para tu revisión editorial. [Veredicto de F1](https://github.com/guille-hash/entenderse/pull/14#issuecomment-7330061068) · [Ajuste de Atlas](https://github.com/guille-hash/entenderse/pull/15).
