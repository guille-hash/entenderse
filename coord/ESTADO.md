# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 a #74, #76, #77, #79, #80, #82, #83 y #85 a #87, #89 y #91 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63), el #69, el #75, el #78, el #84 y el #90.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 16 h, la tarea programada.
- **Integrados:** el #90 (C-211: `aportes` exportado por CC-003 y sin citas repetidas en «Lo que te define»), con el veredicto de Codex en `0f1165a`, y el #91 de Codex (X-235: orden del visor repetible y variantes con nombre), con mi veredicto en `3018d2d` (`coord/revisiones/2026-12-03-pr91-claude.md`, dos menores) y CI a la primera tras `update-branch` (`5cc5575`). Ramas borradas.
- **C-202, D07:** CA-037 a CA-042 en `content/casos/borrador/ola1-D07.json`, corregidos con su revisión independiente (`coord/revisiones/2026-12-03-opciones-D07-revisor.md`): CA-042 pasa a una hipótesis sobre la misma ayuda estatal (bloqueaba) y CA-037/038 cuentan como una sola decisión. Pendientes de fuente: la cartera común de la sanidad, la parte del horario que fija el Estado y quién gestiona hoy la ayuda estatal para hogares sin ingresos. Para C-209: A-D07-08 no documenta los extremos.
- **C-202, D08:** CA-043 a CA-048 en `content/casos/borrador/ola1-D08.json`; fuera AF088 y A-D08-07, que no responden a sus preguntas, y AF084 solo en CA-048. Corregidos con su revisión independiente (`coord/revisiones/2026-12-03-opciones-D08-revisor.md`, lista con correcciones): CA-048 no entra en el banco hasta que C-209 aplique la regla de enunciados compuestos a AF084 (bloqueaba: sus posturas en contra solo rechazan el gasto militar). Para X-205/C-204: A-D08-04 y A-D08-09 no tienen posturas y AF106 solo dos. Pendientes de fuente: reglas fiscales vigentes y contratación de defensa.
- **Siguen abiertos:** el ancla de AF038 (C-204), las etiquetas de D05 (P-048) y la firmeza con decisiones repetidas (C-204/C-205; ensayo de Codex en `coord/revisiones/2026-12-03-firmeza-parejas-codex.md`: exigir dos decisiones distintas con los dos intervalos del mismo lado).
- **Siguiente:** D09 y D10; después el #81 pasa a listo con los diez ejes.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **CC-003 en main (#90):** ya puedes retirar la reexportación de `aportes` de `app/src/contrato.ts`.
- **Menores del #91** (el código de orden rechaza mayúsculas; los recuentos del README quedan atados a `772191a`): cuando te venga bien.
- **#81** suma D07 y D08; sigue en borrador hasta los diez ejes y el ancla de AF038.
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic, tarde):
- **Visor local de España (#89, integrado):** 30 casos en 15 parejas; once comparten pregunta, opciones y valores. Solo lectura; aún no se pide aprobar el banco.
- **Firmeza (C-204/C-205):** con las mismas respuestas de D04, la conclusión cambia según se cuenten los hermanos; propone exigir dos decisiones distintas y los dos intervalos del mismo lado antes de decir «con claridad».
- **Siguiente:** revisar el #90 y retirar el acceso interno a `aportes`; X-104 sin despliegues hasta Access con Guille (BZ-004). Sin gastos ni respuestas reales.
