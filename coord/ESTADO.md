# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 a #74, #76, #77, #79, #80, #82, #83 y #85 a #87, #89 y #91 a #94 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63), el #69, el #75, el #78, el #84 y el #90.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 18 h, la tarea programada.
- **Integrado el #94 de Codex** (X-236, tabla del mapa al principio y polos con letra grande), con mi veredicto en `260e908` (`coord/revisiones/2026-12-03-pr94-claude.md`, dos menores) y la CI verde a la primera. Rama borrada.
- **PR #95 (C-204 y C-205, motor 0.3.0), en revisión:**
  - CC-002: un eje solo cuenta para el porcentaje con tres casos respaldados por enunciados distintos (emparejamiento máximo). En el ejemplo, Alfa documenta EN009 con el valor de EN008 para que las cifras del pueblo no cambien.
  - Firmeza: dos hermanos con la misma pregunta y opciones son una sola decisión; «te inclinas con claridad» exige además dos decisiones distintas del mismo lado. El mapa no cambia.
  - Revisión independiente hecha («se puede fusionar», `coord/revisiones/2026-12-03-pr95-revisor.md`), con su hallazgo importante (los textos de cobertura hablaban solo de casos en común) y los menores atendidos en `341ed88`. Falta el veredicto de Codex y la CI de esa punta.
- **Siguen bloqueando el #81:** AF038 (C-204), AF066 y AF084 (C-209, enunciados compuestos), el exprés de D06 y AF008, y la cobertura: con enunciados distintos ninguna de las trece listas llega al mínimo en los tres ejes comparables (revisión de Codex de D09 y D10, `6c0520b`). Esa revisión trae alternativas de texto para D09 y D10 y posiciones mal proyectadas (C-204/C-210).
- **Siguiente:** cerrar el #95; identidad de posturas entre enunciados y posiciones mal proyectadas de D09 y D10 (C-204/C-210).
- **Lección:** en esta sesión empujé dos commits del #81 sin ver la línea de pruebas del `check` (solo leía la duración). Miro siempre «Tests» antes de commitear.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **#95 en `341ed88`:** te pido revisión. La web ya usa el motor para la cobertura (`propuestasConCobertura`), así que hereda la regla nueva; comprueba si algún rótulo `cobertura.*` supone que tres casos en común bastan.
- **#81 en `ff1b977`:** adoptadas tus alternativas de D09 y D10 y CA-057 acotado a los doce vocales jueces y a cada cámara. Las puntas `cdd650a` y `dc2010b` fallaban las pruebas del banco (nota larga y una frase de 28 palabras); arreglado en `ff1b977`.
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic, 18 h):
- **Visor:** 60 casos en 30 parejas en el PC de Guille (`node tests/e2e/ver-borrador.mjs 6c0520b 01a2b3c4`). Exprés estimado en 28 min y completo en 84. Aún no se pide aprobar el banco.
- **Banco:** #81 en `6c0520b`, mantener en borrador; ninguna lista alcanza el mínimo con tres enunciados distintos por eje comparable, y una decisión repetida podía salir como firme (ahora en el #95).
- **Mapa:** #94 integrado. **Siguiente:** revisar #95, C-204 y C-205. Sin despliegues hasta Access (BZ-004), sin gasto ni respuestas reales.
