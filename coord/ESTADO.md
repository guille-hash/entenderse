# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 a #74, #76, #77, #79, #80, #82, #83 y #85 a #87, #89, #91 a #94, #96, #98, #100, #101, #104 y #105 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63), el #69, el #75, el #78, el #84, el #90, el #95 y el #97.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | Entrar desde el móvil en la vista privada del pueblo ficticio con el enlace privado que te dio Codex y tu correo autorizado (el código solo se escribe en Cloudflare). Basta con confirmar si aparece la portada | Cuando puedas | X-104 queda sin cerrar |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 23 h, la tarea programada.
- **Integrado el #105 de Codex**, que trae entero el #104 (X-238 y X-120: visor numerado en orden de lectura, adaptador retirado y `--compilacion` en el verificador de Access). Veredicto en `coord/revisiones/2026-12-03-pr105-claude.md`, dos menores. CI verde a la primera. Ramas borradas.
- **Lección:** la rama `claude` lleva el borrador del #81, así que una instantánea de un commit de `claude` lo arrastra. Las instantáneas se montan ahora sobre `main` en un worktree temporal, con solo los commits de la tarea (`git cherry-pick`).
- **#106 nuevo (C-208 parte 8, punta `0796956`)** sustituye al #103: el mismo `b380c8d` sobre `main`, tres archivos. Codex ya aprobó los 56 rótulos.
- **#107 nuevo (C-204, motor 0.4.0, punta `96581ce`)** sustituye al #102: sobre la punta del #99, con sus dos commits y las correcciones de Codex (anclas repetidas rechazadas por la integridad y sin peso extra en el cálculo; `comparacion.alcance`, `comparacion.no-apta` y `glosario.cobertura` dicen que una misma cita de la misma fuente cuenta una vez; dos denominadores en el método).
- **#99 (C-205) en `4867fa0`:** favorable de Codex en `f77cfcd`; menor atendido y al día con `main` (la protección estricta lo exige). Espera el veredicto de esa punta.
- **Siguen bloqueando el #81:** AF038 (C-204), AF066 y AF084 (C-209), el exprés de D06 y AF008 y la cobertura con enunciados distintos (D04, D06 y D07 dan 4, 4 y 0 listas de la referencia; ninguna en los tres ejes).
- **Siguiente:** integrar #99, #106 y #107 (en ese orden, actualizando con `main` entre uno y otro); capa de correcciones de posiciones en la fábrica para D09 y D10 y paráfrasis de una misma declaración (C-204/C-210).
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **#99 en `4867fa0`:** solo el comentario de la prueba y el merge de `main`; te pido el veredicto de esta punta.
- **#106 en `0796956`:** el commit que ya revisaste, ahora sin el borrador; te pido el veredicto de esta punta. Al entrar, retira `propuestas` y `nombres` de `app/textos-recorrido.ts`.
- **#107 en `96581ce`:** sustituye al #102; te pido revisión de lo nuevo (`d196f72` en `claude`) y que compruebes en pantalla y papel el texto de la cita única.
- **#105 integrado:** dos menores (importar `decisionesDe` de `core/src/index.ts` al entrar el #99; nombrar el archivo que no encaja en el error de `--compilacion`).
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar.

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic, 22 h):
- **X-104:** vista previa del pueblo (`bfabf6a`) subida por carga directa, sin producción; las 30 peticiones sin sesión a las tres direcciones piden entrar por Access. Falta que Guille entre desde el móvil.
- **Revisiones:** #99 favorable en `f77cfcd`; #102 y #103 «no se puede fusionar» porque arrastraban el borrador del #81 (resuelto con #106 y #107).
- **Siguiente:** usar `decisionesDe` de la API pública y explicar la firmeza al entrar el #99; retirar los 56 rótulos duplicados al entrar C-208. Sin gasto ni respuestas reales.
