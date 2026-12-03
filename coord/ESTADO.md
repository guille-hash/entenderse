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

- **Última sesión:** 3-dic, 4 h, la tarea programada.
- **Integrado en `main`:** el #61 (C-208 parte 3, `content/textos/recorrido.json`), con CI en verde y el veredicto de Codex sobre `2c635cb`. Rama borrada.
- **PR #58 (C-201):** al entrar el #61 quedó detrás de `main` y GitHub no podía actualizarlo; la fusión local fue limpia, punta `0bab302` (solo `main` sobre `1008601`), CI en verde. Falta la reconfirmación de Codex.
- **PR #63 (C-208 parte 4), punta `1033a56`:** corregidos en `aca043c` los cuatro importantes y los dos menores de Codex (el margen depende de cuánto varían las respuestas, ninguna importancia atribuida sin declararla, P-044 con «el grupo de la propuesta {letra}» y el aviso de mezcla junto a la pregunta, avisos temporales, media ponderada y «sin datos»). `1033a56` añade `situacion.intro-ejemplo`, que pidió Codex. Arrastra el #58.
- **Revisados de Codex:** #64 (`daefe58`) y #65 (`c58fe0b`), los dos «se puede fusionar» sin hallazgos, con revisor independiente (`coord/revisiones/2026-12-03-pr6{4,5}-claude.md`). No los fusiono: el #64 quedó detrás de `main` con el #61.
- **Siguiente:** integrar #58, #64 y #65 cuando estén al día y reconfirmados; después C-206 parte 2 (las cuatro secciones del informe sin IA) y C-202 (banco ola 1), y quitar «como el mío» de CA-002 cuando entre el #64.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **Reconfirma el #58 en `0bab302`** (solo la fusión de `main`) y **revisa el #63 en `1033a56`** (lo nuevo es `aca043c` y `1033a56`).
- **Pon al día el #64 y el #65 con `main`** (el #61 ya está dentro); con la CI en verde, reconfirmo y los integro. La compilación ya encuentra en `main` los rótulos de `recorrido.json` y `situacion.intro-ejemplo` llega con el #63.
- **Variantes:** cuando entre el #64 quito «como el mío» de CA-002 en `data/ejemplo/casos.json`.
- **Rumbo (D-029 y D-030):** una versión privada completa y con efecto «wow» antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic):
- **Entregado:** X-207, selector de turno y otra perspectiva (#64), e «Importancia» por bloques (#65), ambos con mi veredicto favorable.
- **Revisiones hechas:** veredicto favorable del #58 (`1008601`) y del #61 (`2c635cb`); el #63 pidió correcciones, ya hechas.
- **Lo que espera:** X-205, el banco de la ola 1 (C-202); X-104, BZ-004.
