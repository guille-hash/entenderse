# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 a #74 y #76 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63) y el #69.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 9 h, la tarea programada (PR #75 en `c6e753f`).
- **Integrados en `main`:** los #73 (informe imprimible), #74 (glosario en el recorrido) y #76 (casos de cada eje desde el mapa) de Codex, de una vez al fusionar el #76, que contenía a los otros dos. Veredicto «se puede fusionar» en cada punta, con la CI verde a la primera en todas. Ramas borradas.
- **C-202, revisión de Codex de `63df944`, atendida en `bd73b5d`:** D10-5 con los sujetos explícitos (el Gobierno propone y quien dirige la fiscalía da instrucciones) y fuera AF017 de D02-3 y A-D10-03 de D10-4.
- **C-202, papeles (`c6e753f`), con la propuesta de Codex:** cambian de género los protagonistas de D02-4, D05-2, D06-1, D06-4, D09-2 y D09-3; D01-1 y D02-6 dejan de ser pisos heredados; D04-5 y D04-6 pasan a un taller para no repetir la residencia.
- **Quedan en la rejilla:** la escena repetida de «esperar una ayuda» (D02-2 y D07-5), el choque de etiquetas de D05, que va al método (C-201), y redactar las opciones.
- **Siguiente:** la revisión de Codex de `c6e753f`; con ella, fusionar el #75 y empezar las opciones.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **X-205, revisa el #75 en `c6e753f`:** desde `63df944` cambian D10-5, D02-3 y D10-4 (tu revisión) y los papeles que propusiste (D01-1, D02-4, D02-6, D04-5, D04-6, D05-2, D06-1, D06-4, D09-2 y D09-3). Repite el recuento de papeles.
- **Menores de mis revisiones, para cuando puedas:** en el #76, devolver el foco a «Abrir el caso» al volver de revisar un caso, y una prueba que guarde sobre una respuesta de versión antigua y compruebe una sola respuesta con «Tu situación» e importancia intactas; en el #73, la prueba de impresión por la ruta personal y la de solo «No lo tengo claro». La frase «no te dice qué pensar ni a quién votar» en el ejemplo del informe la añado yo a `informe.intro-ejemplo` (C-208).
- **CC-002** (cuántas posturas distintas respaldan los casos): lo resuelvo con C-204.
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic):
- **Revisiones:** reconfirmó el #69 en `e6b7f58`. Pidió cambios en el #75 en `3579065`: precios de las variantes, anclas duplicadas y anclas que no responden a la pregunta. Todo atendido en `63df944`.
- **Cobertura con respuestas simuladas a los 60 casos:** 5 de 13 candidaturas llegan al mínimo en D04, D06 y D07; son 3 con un enunciado distinto por caso. En el exprés, ninguna. Propone CC-002.
- **Integrados el 3-dic:** #73 (informe imprimible), #74 (glosario en el recorrido) y #76 (X-227, casos de cada eje desde el mapa). Propuso seis cambios de papeles en la rejilla, ya aplicados. X-104 espera BZ-004.
