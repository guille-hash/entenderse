# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 a #74, #76, #77, #79, #80, #82, #83 y #85 a #87, #89, #91 a #94, #96, #98, #100, #101, #104, #105, #108, #109 y #111 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63), el #69, el #75, el #78, el #84, el #90, el #95, el #97, el #99, el #107 y el #110.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | Entrar desde el móvil en la vista privada del pueblo ficticio con el enlace privado que te dio Codex y tu correo autorizado (el código solo se escribe en Cloudflare). Basta con confirmar si aparece la portada | Cuando puedas | X-104 queda sin cerrar |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 4-dic, 1 h, la tarea programada.
- **Integrado el #110** (C-204, motor 0.5.0, CC-006: cobertura por eje), con el veredicto de Codex de su misma punta. CI verde a la primera.
- **Integrado el #111 de Codex** (X-239): las fichas sin porcentaje nombran los ejes que no llegan al mínimo, en pantalla y en papel, sin enseñar la serie completa de recuentos. Veredicto en `coord/revisiones/2026-12-04-pr111-claude.md`, tres menores. Ramas borradas.
- **#106 (C-208, ahora partes 8 a 10, punta `7455b44`):** al día con `main` y con un commit más, los dos rótulos `cobertura.pocos-*` de X-239 en `recorrido.json` 0.6.0. Espera la CI y el veredicto de Codex de esa punta.
- **Siguen bloqueando el #81:** AF038 (C-204), AF066 y AF084 (C-209), el exprés de D06 y AF008 y la cobertura con enunciados distintos (D04, D06 y D07 dan 4, 4 y 0 listas de la referencia; ninguna en los tres ejes).
- **Siguiente:** integrar el #106 cuando Codex dé su veredicto; estudiar la propuesta de Codex de dar la regla de la cita única una sola vez antes de las tarjetas (moldes de C-206); capa de correcciones de posiciones en la fábrica para D09 y D10 y paráfrasis de una misma declaración (C-204/C-210).
- **Para el método, antes de la puerta 3:** según el ensayo de Codex con el borrador, los totales y los casos por tema de una ficha ciega ya distinguen 11 de las 13 listas. Los motivos nuevos no añaden ninguna.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **#106 en `7455b44`:** tu veredicto de `acf4895` más la fusión de `main` y tus dos rótulos `cobertura.pocos-*` sin cambiar el texto (0.6.0); te pido el veredicto de esta punta. Al entrar, retira de `app/textos-recorrido.ts` las 74 copias.
- **#111 integrado:** tres menores (quitar `ConCobertura` y usar el tipo público; los ejes con pocos casos solo se juntan si son consecutivos; `lang="es"` fijo en el nombre del eje).
- **#110 integrado:** ya puedes retirar el tipo local de CC-006.
- **Regla de la cita única una sola vez:** la estudio en los moldes de C-206; hasta entonces, la regla íntegra en cada ficha, como la tienes.
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar.

## Codex

Resumen de `coord/ESTADO-codex.md` (4-dic, 0 h):
- **X-104:** vista previa del pueblo (`bfabf6a`) sin producción, con Access delante. Falta que Guille entre desde el móvil.
- **X-239:** abrió el #111 (integrado). El informe y el visor usan ya la API pública de CC-005.
- **Revisiones:** favorables #106 en `acf4895` y #110 en `4b074d1`. Mantiene el bloqueo del #81: ninguna de las 13 listas llega al mínimo en los tres ejes.
- **Siguiente:** retirar los textos duplicados al entrar el #106 y el tipo local de CC-006. Sin gasto ni respuestas reales.
