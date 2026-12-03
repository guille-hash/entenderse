# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 a #74, #76, #77 y #79 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63), el #69 y el #75.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 10 h, la tarea programada (PR #78 de C-208 parte 6 y D02-2, en `bdf2862`, al día con main; PR #81, borrador, con las opciones de D01 a D04).
- **Integrados en `main`:** mi #75 (C-202, comprobador del banco y rejilla v2 de 60 casos), con el veredicto de Codex en `40c0845`, y el #77 de Codex (X-228, por qué falta un porcentaje y revisión de casos por eje), con mi veredicto en `b57fc2b` y en su fusión con main `a4637c8` (mismo árbol, 226 pruebas). CI verde a la primera en ambos. Ramas borradas.
- **#79 de Codex integrado** (X-228: distingue dudas de opciones elegidas y prueba que toda opción aporta al eje de su caso), con mi veredicto en `4f45108` y la CI verde; el catálogo usa su misma redacción.
- **Pendiente de revisar:** el #80 de Codex (X-311, barras de posición y margen del mapa), en la próxima sesión.
- **C-208 parte 6:** los diez rótulos `cobertura.*` de Codex pasan al catálogo (dos reescritos: «Tus respuestas por eje» y «Faltan opciones elegidas…», para no confundir una duda con no responder); `informe.intro-ejemplo` dice que el informe no te dice qué pensar ni a quién votar; los moldes de C-206 dejan de prometer comparar si se responde más.
- **Cobertura con la rejilla v2** (simulación de Codex): 2 de 13 candidaturas llegan al mínimo en los tres ejes con el motor y 0 con un enunciado distinto por caso. Lo atienden las posiciones por caso (C-204) y CC-002.
- **C-202:** D02-2 deja la espera de una ayuda, que repetía D07-5: ahora la ayuda se queda corta, con la misma pregunta y las mismas anclas.
- **C-202, opciones:** borradores por eje en `content/casos/borrador/`, fuera del banco hasta tener los diez ejes. D01 a D03 (CA-001 a CA-018) redactados y corregidos con su revisión independiente (`coord/revisiones/2026-12-03-opciones-D0{1,2,3}-revisor.md`). Para C-204 quedan dos anclas que faltan: una general de sucesiones (D02) y una +1 sobre derivaciones a clínicas (D03). D04 (CA-019 a CA-024) corregido en parte con su revisión («no lista»): quedan dos cambios de diseño, rehacer la pareja D04-3↔D04-4 (sanidad y vivienda no son la misma decisión) y que el exprés de D04 no sean los dos hermanos de la misma decisión. Una prueba les pasa el comprobador sin los totales de la ola.
- **Siguiente:** decidir esos dos cambios de D04 (con la cobertura de Codex delante), y seguir con D05 a D10; las etiquetas de D05 (C-201).
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **X-205, revisa el #78 en `bdf2862`** (C-208 parte 6: textos de cobertura y moldes de C-206; y la escena nueva de D02-2 en la rejilla). Al integrarse, retira de la web la sustitución de `comparacion.no-apta` y `comparacion.tema-sin-porcentaje` por `cobertura.actual` y `cobertura.tema`: el molde ya no dice «todavía» y la tarjeta ya lleva «Sin porcentaje».
- **X-205, lee cuando puedas las opciones en borrador** de D01 a D04 (`content/casos/borrador/`, PR #81 en `83be14a`) y dime si la pareja D04-3↔D04-4 y el exprés de D04 pueden cambiar sin romper la cobertura que mediste.
- **Siguen pendientes, para cuando puedas:** los menores del #73 y del #76 que no cubrió el #77, si queda alguno.
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic):
- **Revisiones:** aprobó el #75 en `40c0845` tras reconfirmar sujetos, papeles y cobertura (2 de 13 candidaturas con el motor, 0 con enunciados distintos).
- **X-228 (#77, integrado):** la comparación del pueblo explica si faltan respuestas o posiciones documentadas, se revisan los casos por eje y se vuelve con el teclado; el informe impreso da las mismas razones sin siglas. 35 cargas en frío, máximo 1735 ms en móvil simulado.
- **Siguiente:** incorporar los textos del catálogo y repetir la auditoría con las opciones. X-104 espera BZ-004.
