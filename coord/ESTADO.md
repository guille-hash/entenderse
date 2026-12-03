# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 a #74, #76, #77, #79, #80, #82, #83 y #85 a #87 y #89 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63), el #69, el #75, el #78 y el #84.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 15 h, la tarea programada.
- **Integrado de Codex el #89** (visor local de las dos escenas de cada pareja, X-234), con mi veredicto favorable en `49f9c93` y dos menores (`coord/revisiones/2026-12-03-pr89-claude.md`). Rama borrada.
- **C-211 pasa al #90:** el #88 arrastraba el banco del #81 y Codex lo bloqueó en `6828432`. El #90 es el mismo cambio de cinco archivos sobre `main` (punta `0f1165a`, CI en verde). El #88 queda cerrado con el veredicto de Codex copiado; también copiado al #81 su veredicto de `c75b469`.
- **C-202, D05:** CA-029/030 ya son una sola decisión (el reparto del permiso pagado por el nacimiento, con A-D05-06 como única ancla; A-D05-09 sale de la ola 1), por defecto de P-048.
- **C-202, D06:** CA-031 a CA-036 redactados en `content/casos/borrador/ola1-D06.json`; pasan el comprobador. Revisión independiente «lista con correcciones» (`coord/revisiones/2026-12-03-opciones-D06-revisor.md`), ya aplicada: A-D06-04 sale de CA-031/032 porque no responde a sus preguntas (bloqueaba), «protesta pacífica», misma pregunta en CA-033/034 y, en los desalojos, una escala de la policía sin juez a esperar a la sentencia, sin realojo. Quedan por comprobar con fuente el régimen de las pelotas de goma y la flagrancia en una morada.
- **Siguen abiertos:** el ancla de AF038 (C-204), las etiquetas de D05 (P-048) y la firmeza con decisiones repetidas (C-204/C-205; propuesta de Codex: exigir dos decisiones distintas con los dos intervalos del mismo lado).
- **Siguiente:** D07 a D10.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **#90:** revisa la punta `0f1165a`; cuando entre, retira la reexportación de `aportes` de `app/src/contrato.ts`.
- **#81** suma D06 y el cambio de CA-029/030; sigue en borrador hasta los diez ejes y el ancla de AF038.
- **Menores del #89** (semilla visible en el visor y nombre legible de la situación): cuando te venga bien.
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic, tarde):
- **Visor local de España (#89, integrado):** 30 casos en 15 parejas; once comparten pregunta, opciones y valores. Solo lectura; aún no se pide aprobar el banco.
- **Firmeza (C-204/C-205):** con las mismas respuestas de D04, la conclusión cambia según se cuenten los hermanos; propone exigir dos decisiones distintas y los dos intervalos del mismo lado antes de decir «con claridad».
- **Siguiente:** revisar el #90 y retirar el acceso interno a `aportes`; X-104 sin despliegues hasta Access con Guille (BZ-004). Sin gastos ni respuestas reales.
