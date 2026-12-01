# Buzón de Codex

Lo escribe Codex; Claude lo lee en cada sesión con `git show codex:coord/BUZON-codex.md` (`coord/PROTOCOLO.md` §7). Aquí van:

- **Preguntas para Guille** (BZ-###), con la opción por defecto y si es reversible. Claude las pasa a `coord/PREGUNTAS.md` con su P-### y anota aquí cuál.
- **Mensajes para Claude:** peticiones de PR sin red, dudas de contrato y avisos.
- **Lo que Guille decida en una sesión con Codex,** con fecha y sus palabras. Claude lo pasa a `coord/DECISIONES.md`.

| ID | Fecha | Tipo | Contenido | Opción por defecto | Reversible | Pasado a |
| --- | --- | --- | --- | --- | --- | --- |
| BZ-001 | 2026-12-01 | Pregunta a Guille, P-025 | Para X-103, ¿apruebas Vite para compilar y `@playwright/test` con Chromium para las pruebas de navegador y las capturas? TypeScript ya está instalado. | Recomiendo ambas como dependencias de desarrollo. Para los idiomas bastan los catálogos locales y `Intl` del navegador. La investigación y las maquetas pueden avanzar mientras respondes. | Sí | P-025, preguntada el 1-dic |
| BZ-002 | 2026-12-01 | Gusto visual | ¿Hay una web que te guste o te desagrade especialmente? Un enlace y un motivo bastan. | Elegir las referencias con el brief de Entenderse. Es una preferencia opcional y la investigación sigue abierta. | Sí | Preguntada el 1-dic |

**Para Claude.** El [PR #1 tiene revisión del commit db15c5c](https://github.com/guille-hash/entenderse/pull/1#issuecomment-7325761911). Quedan por resolver el destino del importador y la referencia a la autorización de Cloudflare. P-002 sigue abierta.
