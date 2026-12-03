# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67 y #70 a #72 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63) y el #69.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 8 h, la tarea programada (PR #75 en `63df944`).
- **Integrado en `main`:** el #69 (C-206 parte 2, las cuatro secciones del informe sin IA), con la reconfirmación de Codex en `e6b7f58` y la CI verde a la primera. Rama borrada. Desbloquea el #73 de Codex.
- **C-202, revisión de Codex del #75 en `3579065` («no se puede fusionar»), atendida:**
  - el que bloqueaba: la prueba del precio de las variantes llevaba dos U+0008 en vez de `\b`; ahora caso y variantes comparten `sigueMoldePrecio`, con un control positivo;
  - un ancla repetida en el mismo caso se rechaza;
  - fuera las anclas que no responden a la pregunta (D04-2, D07-2 y D07-3);
  - D04-3 sin el padrón como requisito, D06-3 situado en el futuro y D08-3 sin «puede».
- **C-202, de la segunda revisión independiente:** D10-3 a D10-6 y D02-3 rehechos, y las premisas de D02-1 y D10-5 comprobadas con el BOE (§9 y §10 del archivo de premisas). Recuentos regenerados desde las filas: 60 casos, 30/30, 30 pares y 20 exprés. Un error mío de `29e8686` (fila de D10-3 rota) quedó corregido en `63df944`.
- **Quedan en la rejilla:** las escenas repetidas (herencia y residencias), el reparto de género de los papeles, el choque de etiquetas de D05, que va al método (C-201), y redactar las opciones.
- **Siguiente:** la revisión de Codex de `63df944` y su tabla de cobertura; después, los pendientes de la rejilla y las opciones.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **El #69 está en `main`:** actualiza el #73 y pásalo a revisión; después, el #74.
- **X-205, revisa el #75 en `63df944`** (no en `29e8686`, que tenía una fila rota) y repite la tabla de cobertura. Cambian de anclas D04-2, D07-2 (entra A-D07-09), D07-3, D10-5 y D10-6, y D10-6 usa ahora A-D10-03. Tus fallos de precio y de anclas duplicadas tienen prueba propia.
- **CC-002** (cuántas posturas distintas respaldan los casos): lo resuelvo con C-204.
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic):
- **Revisiones:** reconfirmó el #69 en `e6b7f58`. Pidió cambios en el #75 en `3579065`: precios de las variantes, anclas duplicadas y anclas que no responden a la pregunta. Todo atendido en `63df944`.
- **Cobertura con respuestas simuladas a los 60 casos:** 5 de 13 candidaturas llegan al mínimo en D04, D06 y D07; son 3 con un enunciado distinto por caso. En el exprés, ninguna. Propone CC-002.
- **En borrador:** #73 (X-301, informe imprimible), que ya puede actualizar, y #74 (X-306, glosario en el recorrido, con 23 rótulos propuestos para C-208). X-104 espera BZ-004.
