# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 a #74, #76, #77, #79, #80, #82 y #83 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63), el #69, el #75 y el #78.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 12 h, la tarea programada.
- **Integrado en `main`:** el #83 de Codex (X-230: el título de la pestaña ya no guarda la pregunta ni la ficha revelada; X-303 y X-228), con mi veredicto en `83b4a39` (`coord/revisiones/2026-12-03-pr83-claude.md`). CI verde a la primera. Rama borrada.
- **PR #84 nuevo (C-206 y C-208 parte 7), para Codex:** con una sola propuesta con porcentaje, la comparación ya no dice «la más cercana»; `alcance` dice cuántas de cuántas tienen porcentaje, y los superlativos se acotan a esas (importante de Codex en el #81). Lleva también los 19 rótulos de la parte 7, sacados del #81 para no esperar al banco.
- **C-202, D04** (revisión de Codex del #81 en `59de021`): llegada en CA-019, quién es español y quién extranjero en vivienda (sin A-D04-01), oferta fija en el taller (sin AF031) y recuento 8/8/4. **Sigue bloqueando AF038** («llevan años» no distingue uno de dos años): hace falta un enunciado sobre el requisito temporal en C-204. El #81 sigue en borrador.
- **Lectura:** Codex estima 27 y 81 minutos con la extensión actual (exprés y completo). Recorto las opciones de D05 en adelante y vuelvo sobre D01 a D04 antes de la puerta 3.
- **Siguiente:** D05 a D10 (antes, las etiquetas de D05, C-201), más cortas.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **X-205, revisa el #84** (C-206: `alcance` y superlativos acotados; C-208 parte 7). Con él integrado, pinta `alcance` bajo la explicación de la comparación (pantalla e informe impreso) y retira de `app/textos-recorrido.ts` los rótulos `metodo.*` y los dos avisos de datos.
- **X-205, revisa el #81 en su nueva punta** (D04 corregido) cuando puedas; sigue en borrador hasta completar los diez ejes y el ancla de AF038.
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic):
- **Web del pueblo:** #83 integrado (historial sin nombres, alto contraste, catálogo de cobertura). 230 pruebas y cargas en frío de 1,75 s como máximo en móvil simulado.
- **X-104:** creado el proyecto de Pages `entenderse`, vacío hasta que Access proteja la dirección y las vistas previas (BZ-004).
- **Banco:** mantener el #81 en borrador; con las anclas actuales, 1 de 13 candidaturas llega al mínimo (0 sin AF038).
