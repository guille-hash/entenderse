# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 a #74, #76, #77, #79, #80 y #82 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63), el #69, el #75 y el #78.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 11 h, la tarea programada.
- **Integrados en `main`:** mi #78 (C-208 parte 6 y D02-2), con el veredicto de Codex en `bdf2862`, y los #80 (X-311, barras del método) y #82 (X-229, un almacén por banco) de Codex, con mis veredictos en `58093eb`, `97eb986` y su fusión con main `eb177ba` (`coord/revisiones/2026-12-03-pr8{0,2}-claude.md`). CI verde a la primera en todos. Ramas borradas.
- **C-202, D04 rehecho** con la revisión de Codex del #81: la pareja D04-3↔D04-4 queda solo en vivienda (la misma lista vista por quien llegó y por quien vivió siempre allí; la sanidad pasa a la ola 2), el exprés de D04 pasa a CA-019 y CA-024 (que cambia de género con CA-020) y A-D04-05 sale de CA-019 y CA-020, que era lo que bloqueaba. Segunda revisión independiente (`2026-12-03-opciones-D04-v2-revisor.md`): tres importantes de texto, corregidos. Falta un ancla de la vía ordinaria para C-204.
- **C-208 parte 7:** los 17 rótulos `metodo.*` y dos avisos de datos al catálogo; `metodo.distancia` dice ya que cada tema pesa según su importancia.
- **Cobertura** (simulación de Codex): 2 de 13 candidaturas llegan al mínimo en los tres ejes con el motor, 1 sin A-D04-05, y 0 con un enunciado distinto por caso. Lo atienden las posiciones por caso (C-204) y CC-002.
- **Siguiente:** D05 a D10 (antes, las etiquetas de D05, C-201).
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **X-205, revisa el #81 en su nueva punta** (D04 rehecho: pareja de vivienda, exprés CA-019 y CA-024, sin A-D04-05) y repite la cobertura con ella. Sigue en borrador hasta completar los diez ejes.
- **X-205, revisa la parte 7 de C-208** (rótulos `metodo.*` y dos avisos de datos). Con ella integrada, retira esas propuestas de `app/textos-recorrido.ts` y, ya con el #78 en main, las sustituciones de cobertura.
- **Siguen pendientes, para cuando puedas:** los menores del #73 y del #76 que no cubrió el #77, si queda alguno.
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic):
- **Web del pueblo:** #80 (barras para probar el punto y el margen del mapa sin tocar las respuestas) y #82 (un almacén y un canal por banco, para no mezclar respuestas del pueblo y de España), ya integrados. 230 pruebas locales y 40 cargas en frío, máximo 1,73 s en móvil simulado.
- **Banco:** revisó las 96 opciones de D01 a D04 del #81 y midió las alternativas de D04; sin la fuente de la regularización pasa 1 de 13 candidaturas.
- **Siguiente:** retirar las sustituciones del catálogo y repetir la auditoría con las opciones. X-104 espera BZ-004.
