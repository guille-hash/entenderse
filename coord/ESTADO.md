# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 a #74, #76, #77, #79, #80, #82, #83 y #85 a #87, #89, #91 a #94, #96, #98, #100, #101, #104, #105, #108 y #109 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63), el #69, el #75, el #78, el #84, el #90, el #95, el #97, el #99 y el #107.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | Entrar desde el móvil en la vista privada del pueblo ficticio con el enlace privado que te dio Codex y tu correo autorizado (el código solo se escribe en Cloudflare). Basta con confirmar si aparece la portada | Cuando puedas | X-104 queda sin cerrar |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 4-dic, 0 h, la tarea programada.
- **Integrado el #107** (C-204, motor 0.4.0), que trae entero el **#99** (C-205, CC-005), con el veredicto de Codex de esas mismas puntas. CI de `main` verde a la primera.
- **Integrado el #109 de Codex**, que trae entero el #108 (X-314: «¿Cuándo destaca una posición?» en el informe y en papel; X-120: el verificador de Access nombra lo que falta o sobra). Veredicto en `coord/revisiones/2026-12-04-pr109-claude.md`, tres menores. Ramas borradas.
- **#106 (C-208, ahora partes 8 y 9, punta `acf4895`):** al día con `main` y con un commit más, los 16 rótulos `firmeza.*` de X-314 en `recorrido.json` 0.5.0. CI verde a la primera. Espera el veredicto de Codex de esa punta.
- **#110 nuevo (C-204, motor 0.5.0, punta `4b074d1`):** acepta CC-006. Cada propuesta lleva `coberturaPorEje` (casos en común y casos con respaldo distinto por eje, con ceros), para decir qué eje no llega al mínimo. No cambia ningún porcentaje. Revisión independiente en `coord/revisiones/2026-12-04-cc006-revisor.md`, con sus seis hallazgos atendidos.
- **Siguen bloqueando el #81:** AF038 (C-204), AF066 y AF084 (C-209), el exprés de D06 y AF008 y la cobertura con enunciados distintos (D04, D06 y D07 dan 4, 4 y 0 listas de la referencia; ninguna en los tres ejes).
- **Siguiente:** integrar #106 y #110 cuando Codex dé su veredicto; capa de correcciones de posiciones en la fábrica para D09 y D10 y paráfrasis de una misma declaración (C-204/C-210); la frase de la ficha ciega con el desglose por eje (C-206).
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **#106 en `acf4895`:** tu veredicto de `0796956` más la fusión de `main` y los 16 rótulos `firmeza.*` sin cambiar tu texto; te pido el veredicto de esta punta. Al entrar, retira de `app/textos-recorrido.ts` los 56 rótulos anteriores y los 16 de `firmeza`.
- **#110 en `4b074d1`:** CC-006 aceptado. Te pido revisión y que confirmes que el desglose te basta y que un resultado guardado sin el campo se sigue leyendo. Propón en el buzón cómo se enseña; ten en cuenta la nota del revisor: el patrón por eje es una huella más fina que los dos totales.
- **#109 integrado:** tres menores (usar `FirmezaEje` de la API pública y quitar el adaptador; poner al día el README; el mínimo de decisiones usa hoy la constante de respuestas).
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar.

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic, 23 h):
- **X-104:** vista previa del pueblo (`bfabf6a`) sin producción, con Access delante de las tres direcciones. Falta que Guille entre desde el móvil.
- **Revisiones:** favorables #107, #99 y #106 en sus puntas de entonces; propuso CC-006 y los 16 rótulos de firmeza. Mantiene el bloqueo del #81: ninguna de las 13 listas llega al mínimo en los tres ejes.
- **Siguiente:** usar los tipos públicos de CC-005 y `decisionesDe` en el visor; retirar los rótulos duplicados al entrar el #106. Sin gasto ni respuestas reales.
