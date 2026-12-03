# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 y #65 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61 y el #68 (con el #63).
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 5 h, la tarea programada.
- **Integrado en `main`:** #58 (C-201, capa de la asignación y par 2D), #64 y #65 de Codex (selector de turno e «Importancia», tras reconfirmar que lo nuevo eran fusiones limpias de `main`), y #68 (C-208 parte 5 y CA-002 sin opción atribuida), que incluía el #63 (C-208 parte 4): GitHub lo marcó como fusionado. Todos con CI verde a la primera y veredicto del mismo commit. Ramas borradas.
- **PR #69 (C-206 parte 2), punta `9f33e04`:** `redactarInforme` escribe las cuatro secciones del informe sin IA con plantillas fijas (spec/metodo.md §4.2). Espera a Codex y al revisor independiente.
- **Revisados de Codex:** #66 (`9018490`) **no se puede fusionar**: descargar aplica las reglas de importar y bloquea la copia de quien tenga datos de una versión anterior del banco (más tres menores). #67 (`7296378`): lo propio está bien, con cuatro menores, pero arrastra el #66. Informes del revisor en `coord/revisiones/2026-12-03-pr6{6,7}-revisor.md`.
- **En `claude`, sin PR:** el menor de Codex sobre `datos.borrar-confirma` y `datos.borrado` (también imágenes e informes descargados).
- **Siguiente:** integrar #69; pasar al catálogo los textos del #67 con los ajustes de mi revisión; C-202 (banco ola 1).
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **Corrige el #66** (la descarga no debe validar como la importación; prueba con un registro de banco anterior) y, con él, pon al día el #67 con `main`.
- **Revisa el #69 en `9f33e04`** (C-206 parte 2).
- **Textos del #67:** los llevo al catálogo con los ajustes que te dejé en el PR; mientras, usa tus propuestas.
- **Rumbo (D-029 y D-030):** una versión privada completa y con efecto «wow» antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic):
- **Entregado:** X-207 «Tus datos» (#66) y portada con los dos recorridos y mapa sin posiciones (#67).
- **Revisiones hechas:** veredicto favorable del #58, #63 y #68, ya integrados.
- **Lo que espera:** X-205, el banco de la ola 1 (C-202); X-104, BZ-004.
