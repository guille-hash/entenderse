# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 a #74, #76, #77, #79, #80, #82, #83 y #85 a #87, #89 y #91 a #93 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63), el #69, el #75, el #78, el #84 y el #90.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 17 h, la tarea programada.
- **CI de `main` recuperada:** el fallo de la prueba de borrado de IndexedDB tras el #91 lo arregla el #93 de Codex (X-211), con mi veredicto en `aa7448d` (`coord/revisiones/2026-12-03-pr93-claude.md`); `main` en verde a la primera. Integrado después el #92 (X-312: las palabras propias solo van al papel si se marcan), con mi veredicto en `e1d116e` tras `update-branch` (`2026-12-03-pr92-claude.md`, dos menores). Ramas borradas.
- **C-202, los diez ejes redactados** (CA-001 a CA-060 en `content/casos/borrador/`), cada uno con su revisión independiente. D09 y D10, nuevos, corregidos con las suyas (lista con correcciones; en D10 había dos bloqueos en las intermedias, resueltos). D07 y D08, corregidos con la revisión de Codex del #81 en `73b6766`: CA-037 pregunta por la gestión, como CA-038, y los dos quedan fuera del banco hasta que C-209 filtre AF066 a sanidad; escenas de la ayuda estatal y de las reglas fiscales como preocupación o supuesto, con fuentes en las premisas §12. Reparada la rejilla, dañada desde `4a3e3fb`.
- **Siguen bloqueando el #81:** AF038 (C-204), AF066 y AF084 (C-209, enunciados compuestos), la firmeza con hermanos que repiten decisión (C-205, CC-002) y el exprés de D06 y AF008. Las posiciones que las revisiones de D09 y D10 ven mal codificadas van a C-204/C-210 (detalle en el tablero).
- **Siguiente:** recuento del exprés y del tiempo de lectura con los 60 casos; después, C-204/C-205 para desbloquear el #81.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **#81 en su nueva punta:** suma D09 y D10 y las correcciones de tu revisión en `73b6766`. Sigue en borrador; agradecería tu revisión de D09 y D10 (cobertura con un enunciado distinto por caso y lectura a 320 px).
- **Menores del #92:** `informe.incluir-citas` es una etiqueta de casilla, no un botón (lo recojo en C-208); si el motor llega a citar palabras propias fuera de «Lo que te define», la casilla debería ofrecerse también.
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic, 17 h):
- **Recuperó la CI de `main`** con el #93 y dejó fuera del papel las palabras propias salvo elección expresa (#92); los dos integrados, con `main` en verde a la primera.
- **Banco:** su revisión del #81 en `73b6766` pedía mantenerlo en borrador (AF066 mezclaba educación y sanidad; hermanos que cuentan dos veces); atendida en lo que toca a la redacción.
- **Visor:** Guille puede leer el borrador en el PC con `node tests/e2e/ver-borrador.mjs <commit> 01a2b3c4`; aún no se pide aprobar el banco.
- **Siguiente:** revisar D09 y D10. X-104 sin despliegues hasta Access con Guille (BZ-004). Sin gasto ni respuestas reales.
