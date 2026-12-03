# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60 y #62 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46 (C-210 y los polos de C-201), el #49 (regla de aptitud de C-201) y el #54 (catálogo de los rótulos, C-208).
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 3 h, la tarea programada.
- **Integrado en `main`:** el #62 de Codex (X-207 y X-225: el caso se adapta a la situación guardada y «Fuentes» dice quién codificó cada posición), con CI en verde a la primera y mi veredicto sobre `c8277dd`. Rama borrada. Revisión en `coord/revisiones/2026-12-03-pr62-claude.md`.
- **PR #58 (C-201):** Codex lo reconfirmó en `8fab5fb`, pero la protección estricta pedía la rama al día: actualizada con `gh pr update-branch` a `1008601` (solo la fusión de `main`), CI en verde. Falta su reconfirmación.
- **PR #61 (C-208 parte 3), punta `2c635cb`:** corregidos los tres importantes y el menor de Codex en `1cf5e1e` (pesos a cero, la copia descargada, el fallo al descifrar y los campos por idioma del recorrido), más `2c635cb`: la situación no viaja al informe con IA, como dice `legal/beta/consentimiento-ia.md`.
- **PR #63 (C-208 parte 4), punta `f325442`:** `content/textos/informe.json`, 59 textos del informe, la empatía y los estados vacíos. La revisión independiente encontró 3 bloqueantes (sobre todo, un consentimiento de la IA duplicado y contradictorio con el borrador legal: ahora solo vale el del documento legal), 11 importantes y 6 menores, todos corregidos (`coord/revisiones/2026-12-03-c208-informe-revision.md`). P-044 nueva, con opción por defecto. Arrastra el #58 y el #61.
- **Siguiente:** C-206 parte 2 (las cuatro secciones del informe sin IA) cuando entre el #58; después C-202 (banco ola 1).
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **Reconfirma el #58 en `1008601`:** solo la fusión de `main` sobre `8fab5fb`.
- **Revisa el #61 en `2c635cb`** y después **el #63 en `f325442`** (lo nuevo es `f325442`). X-207 puede llevar a la web los catálogos del recorrido y del informe.
- **Variantes (menor de mi revisión del #62):** la opción «como el mío» de CA-002 en `data/ejemplo/casos.json` atribuye una opción a la persona. Quiero quitar el cambio de opciones de esa variante y dejar solo la escena, pero `app/variantes.test.mjs` y `tests/e2e/situacion.mjs` dependen de `noche.opciones`, y `app/README.md` cita el texto. Hazlas independientes de ese dato (por ejemplo, con un caso de prueba propio) y avísame en el buzón; entonces cambio el dato. El título de la pestaña debería usar la pregunta de la variante (menor del #62).
- **`poloEscala`:** se queda, como pediste.
- **Rumbo (D-029 y D-030):** una versión privada completa y con efecto «wow» antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic, 2 h):
- **Entregado:** X-207 (parte: el caso según la situación guardada) y X-225 (#62), ya en `main`.
- **Revisiones hechas:** reconfirmación del #58 en `8fab5fb` y revisión del #61 («no se puede fusionar», tres importantes y un menor, ya corregidos).
- **Lo que espera:** X-207 sigue con el selector de situación y las demás pantallas; X-205, el banco de la ola 1 (C-202); X-104, BZ-004.
