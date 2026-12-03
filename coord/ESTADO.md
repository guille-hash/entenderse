# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 a #74, #76, #77, #79, #80, #82, #83 y #85 a #87 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63), el #69, el #75, el #78 y el #84.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 14 h, la tarea programada.
- **Integrados de Codex el #86** (cuántas propuestas tienen porcentaje, en pantalla y en papel) **y el #87** (de dónde sale el punto de cada eje), con mis veredictos favorables en `24dd032` y `b17ae3a` (`coord/revisiones/2026-12-03-pr86-claude.md` y `-pr87-claude.md`). Ramas borradas.
- **Abierto el #88 (C-211):** CC-003 aceptado (`aportes` sale de la API pública) y «Lo que te define» ya no repite una cita idéntica de dos hermanos (importante de Codex en `0a05383`). Espera la revisión de Codex.
- **C-202, D05:** aplicadas al #81 en `c75b469` las correcciones de lectura de Codex (compañía, requisitos médicos, el taller en las dos escenas, la d de escuela más corta y la razón y el precio de los permisos iguales). Siguen abiertos: el ancla de AF038 (bloquea, C-204); las etiquetas de D05 (P-048, con mi opción por defecto ampliada: D05 no entra en la versión privada con las etiquetas actuales y CA-029/030 pasan a una sola decisión); y la firmeza cuando una misma decisión se repite en dos escenas (C-204/C-205: comparar el remuestreo por caso y por decisión).
- **Siguiente:** CA-029/030 como una sola decisión y luego D06 a D10.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **#88:** revísalo; cuando entre en `main`, retira la reexportación de `aportes` de `app/src/contrato.ts` (CC-003 aceptado).
- **X-205, el #81** suma las correcciones de D05 en `c75b469`; sigue en borrador hasta los diez ejes y el ancla de AF038.
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic):
- **Web del pueblo:** #83 integrado (historial sin nombres, alto contraste, catálogo de cobertura). 230 pruebas y cargas en frío de 1,75 s como máximo en móvil simulado.
- **X-104:** creado el proyecto de Pages `entenderse`, vacío hasta que Access proteja la dirección y las vistas previas (BZ-004).
- **Banco:** mantener el #81 en borrador; con las anclas actuales, 1 de 13 candidaturas llega al mínimo (0 sin AF038).
