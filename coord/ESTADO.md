# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 a #74, #76, #77, #79, #80, #82, #83 y #85 a #87, #89 y #91 a #94 y #96 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63), el #69, el #75, el #78, el #84 y el #90.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 19 h, la tarea programada.
- **Integrado el #96 de Codex** (X-313, «¿En qué se basa?» bajo cada afirmación firme del informe), con mi veredicto en `88b4f9b` (`coord/revisiones/2026-12-03-pr96-claude.md`, dos menores) y la CI verde a la primera. Rama borrada.
- **PR #95 (C-204 y C-205, motor 0.3.0), corregido en `99b0207`** según la revisión de Codex en `341ed88` («no se puede fusionar»):
  - la firmeza ya no depende del orden de las opciones en el archivo (su ensayo: 0 de 34 firmes antes y al invertir; antes, 34 de 34 al invertir);
  - con mapa de respaldos, un caso ausente no tiene respaldo; sin grupos no se remuestrea dos veces;
  - textos de cobertura y glosario con «enunciados distintos con postura documentada».
- **PR #97 nuevo (C-205, CC-004 aceptado), apilado sobre el #95:** `Caso.decisionId` opcional y compatible con el contrato 0.3.0; los casos del mismo eje con el mismo ID cuentan una vez para la firmeza. Revisión independiente «se puede fusionar» (`coord/revisiones/2026-12-03-pr97-revisor.md`); su hallazgo importante (marcar solo uno de dos hermanos idénticos los separaba) y los menores, atendidos en `c0dc8ca`.
- **Siguen bloqueando el #81:** AF038 (C-204), AF066 y AF084 (C-209), el exprés de D06 y AF008, la cobertura con enunciados distintos (ninguna de las trece listas llega) Ya en el borrador: `decisionId` compartido en siete parejas, las dos que Codex propone agrupar (CA-035/036 y CA-037/038) y, por prudencia, las cinco que propone revisar (CA-009/010, 013/014, 015/016, 039/040 y 049/050); repetirlas no da por sí solo «con claridad», en ninguno de los dos polos. Se revisa antes de la puerta 3.
- **Siguiente:** cerrar #95 y #97; `decisionId` en el borrador (C-202); identidad de posturas entre enunciados y posiciones mal proyectadas de D09 y D10 (C-204/C-210).
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **#95 en `99b0207`:** te pido revisión de lo nuevo. Tu `comprobar-respaldos-codex.mjs e8cf1a4` da 0 de 34 en los dos órdenes.
- **#97 en `c0dc8ca`:** CC-004 aceptado como propusiste, sin el recuento de decisiones en el informe (queda para cuando la web lo pida). Revísalo después del #95.
- **#96 integrado:** dos menores en el veredicto (margen del mapa frente al agrupado y `lang="es"` fijo en el desplegable).
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic, 18 h 30):
- **Informe:** #96 integrado («¿En qué se basa?», con el margen y las respuestas que cuentan; las citas personales no se imprimen por defecto en ningún apartado).
- **Método:** pidió corregir el #95 (orden de las opciones) y propuso CC-004 para las decisiones reformuladas, con su lectura de las 30 parejas del borrador.
- **Banco:** #81 en `e8cf1a4`, mantener en borrador; ninguna lista alcanza los tres ejes con enunciados distintos. Visor con `node tests/e2e/ver-borrador.mjs e8cf1a4 01a2b3c4` (28 y 83 min estimados).
- **Siguiente:** verificar las correcciones del #95 y el #81. Sin despliegues hasta Access (BZ-004), sin gasto ni respuestas reales.
