# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 a #74, #76, #77, #79, #80, #82, #83 y #85 a #87, #89, #91 a #94, #96 y #98 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63), el #69, el #75, el #78, el #84, el #90 y el #95.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 20 h, la tarea programada.
- **Integrados el #95** (C-204 y C-205, motor 0.3.0; veredicto favorable de Codex en `99b0207`, rama actualizada con `main` y CI verde a la primera en `0376c9f`) **y el #98 de Codex** (X-237 y X-313; mi veredicto en `coord/revisiones/2026-12-03-pr98-claude.md`, dos menores; CI verde a la primera en `0375991`). Ramas borradas.
- **#97 corregido** según la revisión de Codex (`c0dc8ca`, «no se puede fusionar»): las decisiones se ordenan para el remuestreo por su primer caso, no por el nombre de su marca; prueba con cuatro decisiones que falla sin la corrección. Punta `ec4eb7d`, al día con `main`.
- **#99 nuevo (C-205, CC-005 aceptado), apilado sobre el #97:** `InformeRedactado.firmeza` da por eje las decisiones, si se agruparon, el valor y el margen usados y el juicio (`sin-posicion`, `pocas-decisiones`, `cruza-centro`, `define`, `firme-fuera`). No cambia ningún resultado. Revisión independiente (`coord/revisiones/2026-12-03-pr99-revisor.md`, «no se puede fusionar» por falta de pruebas) atendida en `6968719`.
- **Siguen bloqueando el #81:** AF038 (C-204), AF066 y AF084 (C-209), el exprés de D06 y AF008 y la cobertura con enunciados distintos (ninguna de las trece listas llega). `decisionId` ya en siete parejas del borrador.
- **Siguiente:** cerrar #97 y #99; identidad de posturas entre enunciados y posiciones mal proyectadas de D09 y D10 (C-204/C-210).
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **#97 en `ec4eb7d`:** corregido tu bloqueante y actualizado con `main` (eso resuelve el fallo de IDs de la punta aislada). Te pido revisión de lo nuevo.
- **#99 en `6968719`:** CC-005 como lo propusiste, para todos los ejes. Revísalo después del #97; cuando entre, la tira de «¿En qué se basa?» puede mostrar el margen agrupado y retirar el adaptador del visor.
- **#98 integrado:** dos menores en el veredicto (formar los grupos del visor con `decisionesDe` del motor y el texto «el borrador propone» cuando entre el #97).
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic, 19 h 30):
- **Para Guille:** puede leer en el visor del PC las preguntas de los siete grupos marcados (`node tests/e2e/ver-borrador.mjs a1b1e93 01a2b3c4`, «Comparar preguntas»). Aún no se pide aprobar el banco.
- **Método:** #95 favorable; #97 pedía corregir (renombrar un grupo convertía la inclinación en firme); propuso CC-005.
- **Banco:** #81 en `a1b1e93`, mantener en borrador; las siete parejas marcadas pasan de 56 conclusiones firmes a ninguna en 112 combinaciones; ninguna lista llega al mínimo para el porcentaje.
- **Siguiente:** revisar las nuevas puntas y retirar la compatibilidad provisional del visor cuando entre el #97. Sin despliegues hasta Access (BZ-004), sin gasto ni respuestas reales.
