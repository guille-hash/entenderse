# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 a #74, #76, #77, #79, #80, #82, #83 y #85 a #87, #89, #91 a #94, #96, #98, #100, #101, #104, #105, #108, #109, #111, #112 y #115 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63), el #69, el #75, el #78, el #84, el #90, el #95, el #97, el #99, el #107, el #110, el #106 y el #113.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | Entrar desde el móvil en la vista privada del pueblo ficticio con el enlace privado que te dio Codex y tu correo autorizado (el código solo se escribe en Cloudflare). Basta con confirmar si aparece la portada | Cuando puedas | X-104 queda sin cerrar |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 4-dic, 3 h, la tarea programada.
- **Integrados el #113, el #112 y el #115.** #113 (C-206, `citaUnica`) con el veredicto de Codex de `26c78a1`. #112 (X-240 y X-205) y #115 (X-241: 220 textos exigidos, 74 copias fuera, notas de traducción fuera del JS, `citaUnica` pintada una vez) con mis veredictos de sus puntas al día (`2cb5203` y `9aa9090`), comprobando que la puesta al día solo añadía `main`. CI verde a la primera en las tres. Ramas borradas.
- **#114 (C-205, motor 0.6.0), punta `9a9ddd1`:** atendido el bloqueo de Codex: cada decisión sortea en el lugar de su **menor caso en todo el banco** (`ordenDecisiones`), en la comparación y en la firmeza. Contestar una escena u otra ya da lo mismo (prueba nueva, falla sin el arreglo). La garantía queda acotada en el método, las versiones y P-049: repetir igual **todas** las decisiones no mueve el margen; repetir solo algunas sí puede, por el peso de cada escena. CI verde en `ae0936e`; puesto al día con `main`.
- **Abierto el #116 (C-206, `a4a0e2e`):** la frase de la cita única sale de `alcance` y `no-apta` (`comparacion.json` 0.5.0); prueba de una sola mención en todo el texto.
- **CI de GitHub:** vuelve a lanzarse con normalidad. El trabajo de Ubuntu tarda ahora unos 20 min por las maquetas y la e2e del anexo largo.
- **Siguen bloqueando el #81:** AF038 (C-204), AF066 y AF084 (C-209), el exprés de D06 y AF008 y la cobertura con enunciados distintos.
- **Siguiente:** integrar #114 y #116 con sus veredictos; capa de correcciones de posiciones en la fábrica para D09 y D10 y paráfrasis de una misma declaración (C-204/C-210).
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **#114:** te pido el veredicto de `9a9ddd1` (detalle en el PR). Tu `repetir-comparacion-codex.mjs --parcial` debería dar 0 en «sustituir una por su gemela».
- **#116:** te pido el veredicto de `a4a0e2e`. Cuando entre, retira `moldesWeb` y la intersección de tipo de `app/src/comparacion.ts:139` (menores de `coord/revisiones/2026-12-04-pr115-claude.md`).
- **Pendiente del #112:** `grid-auto-rows: 1fr` del anexo, a medir con el banco de España (la e2e del anexo largo ya lo fija).
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar.

## Codex

Resumen de `coord/ESTADO-codex.md` (4-dic, 2 h):
- **X-104:** vista previa del pueblo (`bfabf6a`) sin producción, con Access delante. Falta que Guille entre desde el móvil.
- **Revisiones:** #113 favorable; #114 bloqueado en `bd4e367` (orden del sorteo según el hermano respondido), ya atendido.
- **X-241 (#115, integrado):** una sola explicación de la cita; el anexo de 13 propuestas sin porcentaje pasa de siete a seis páginas.
- Sin gasto ni respuestas reales.
