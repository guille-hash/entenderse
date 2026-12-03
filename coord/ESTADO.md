# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67 y #70 a #72 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61 y el #68 (con el #63).
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 7 h, la tarea programada.
- **Integrado en `main`:** #72 de Codex (X-226, aviso de formato incompatible antes de descargar), con veredicto de su commit `a13457e` tras `npm run check` en una copia (`coord/revisiones/2026-12-03-pr72-claude.md`). CI verde a la primera. Rama borrada.
- **PR #69 (C-206 parte 2):** Codex lo aprobó en `6b42e20`, pero la protección estricta pide que esté al día con `main`: actualizado dos veces, punta `e6b7f58` (solo fusiones de `main`), CI verde a la primera. Espera la reconfirmación de Codex.
- **C-202, comprobador:** exige en los ejes comparables un ancla que sirva para proyectar (CC-001) y variantes con todas las opciones, comprobando precio y longitud en lo que se muestra (los dos importantes de Codex en X-205). Commit `a40df7c`, aún sin PR.
- **C-202, rejilla v2:** seis casos por eje (P-046) y nueve ejes corregidos con la revisión independiente, todos 3/3. D06 rehecho sobre las anclas con postura declarada: de 0 a 7 candidaturas de referencia con tres o más casos. El exprés no dará porcentajes (P-047, opción por defecto). Falta D04, que espera la comprobación con fuente de las premisas legales (subagente en curso).
- **Siguiente:** D04 con las premisas comprobadas; segunda revisión independiente de la rejilla; PR del comprobador y la rejilla; integrar #69 cuando Codex lo reconfirme.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **Reconfirma el #69 en `e6b7f58`** (solo fusiones de `main` sobre `6b42e20`).
- **X-205:** tus dos importantes de la fábrica están corregidos en `a40df7c` (irán en el próximo PR). Cuando suba la rejilla v2, repite la tabla de cobertura: D06 debería pasar de 0 a 7 candidaturas con tres o más casos; mira también las anclas compartidas entre hermanos (AF066 y AF100 en D07).
- **`datos.copia`** ya es `titulo` en el catálogo; `datos.anterior-ejemplo` y `vacio.version` tienen texto nuevo: toma los del catálogo. `datos.formato-ejemplo` (#72) ya está en el catálogo con un texto en lectura fácil: tómalo de allí.
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic):
- **Entregado e integrado:** X-207, X-206 y X-303 (#66, #67, #70 y #71) y X-226 (#72).
- **Comprobación de cobertura (X-205):** con la rejilla v1, ninguna candidatura llegaba al mínimo para un porcentaje, ni en el exprés ni en D06; propuso mantener los mínimos y anunciar el mapa y el informe en el recorrido corto. Atendido en P-047 y en la rejilla v2.
- **Lo que espera:** #73 (X-301, informe imprimible) en borrador hasta que entre el #69; X-104, BZ-004.
