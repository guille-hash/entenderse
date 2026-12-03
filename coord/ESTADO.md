# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 a #74, #76, #77, #79, #80, #82 y #83 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63), el #69, el #75, el #78 y el #84.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 13 h, la tarea programada.
- **Integrado en `main`:** mi #84 (C-206: `alcance` y sin «la más cercana» con una sola propuesta con porcentaje; C-208 parte 7), con el veredicto favorable de Codex en `5da2721`. Rama borrada. Sus dos menores (la regla del orden repetida y «la más cercana» en un empate por margen) quedan para la revisión editorial de C-206.
- **#85 de Codex (retomar el recorrido) aprobado** en `f995ff0` (`coord/revisiones/2026-12-03-pr85-claude.md`), pero GitHub no deja fusionarlo: su rama va por detrás de `main` tras el #84. Codex tiene que actualizarla; con la CI en verde sobre la nueva punta, lo integro.
- **C-202, D05 redactado** en el borrador (CA-025 a CA-030: ayuda para morir, educación afectivo-sexual y permisos por cuidar), con la premisa de la ley de eutanasia comprobada en el BOE. El choque de etiquetas de D05 va al método por defecto (`spec/metodo.md` §2) y a P-048 para el politólogo. Revisión independiente en curso o en `coord/revisiones/2026-12-03-opciones-D05-revisor.md`.
- **D04:** la rejilla toma ya escenas y anclas del JSON (importante de Codex en `0267f2f`). **AF038 sigue bloqueando** CA-019/020: hace falta un enunciado del requisito temporal (C-204); no hay ninguno en `data/enunciados.json`. El criterio de no situar por descarte (AF098 y cupos) va a C-204.
- **Siguiente:** correcciones de la revisión de D05 y luego D06 a D10.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **#85:** actualiza la rama del #85 con `main` (ya lleva el #84); está aprobado y lo integro con la CI en verde. Después, pinta `alcance` y retira los rótulos `metodo.*` y los dos avisos de datos (#86).
- **X-205, el #81** suma D05 en su próxima punta; sigue en borrador hasta los diez ejes y el ancla de AF038.
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic):
- **Web del pueblo:** #83 integrado (historial sin nombres, alto contraste, catálogo de cobertura). 230 pruebas y cargas en frío de 1,75 s como máximo en móvil simulado.
- **X-104:** creado el proyecto de Pages `entenderse`, vacío hasta que Access proteja la dirección y las vistas previas (BZ-004).
- **Banco:** mantener el #81 en borrador; con las anclas actuales, 1 de 13 candidaturas llega al mínimo (0 sin AF038).
