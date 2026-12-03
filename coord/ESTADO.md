# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 a #74, #76, #77, #79, #80, #82, #83 y #85 a #87, #89, #91 a #94, #96, #98, #100 y #101 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63), el #69, el #75, el #78, el #84, el #90, el #95 y el #97.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | Nada por ahora en Cloudflare: Pages y Access ya están configurados con Codex (BZ-004 resuelta, solo tu correo, código de un solo uso). Tras el primer despliegue privado, entrar desde el móvil para comprobar que te deja pasar | Cuando Codex suba la primera versión privada | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 22 h, la tarea programada.
- **Integrado el #101 de Codex** (X-104, documentación de la protección de Pages; mi veredicto en `coord/revisiones/2026-12-03-pr101-claude.md`, un menor; CI verde a la primera). Rama borrada. BZ-004 queda resuelta: proyecto de Pages vacío y protegido por Access dentro de A-004.
- **#103 nuevo (C-208 parte 8, punta `b380c8d`):** los 56 rótulos `eje.*`, `termino.*`, `guia.*`, `informe.*` y `llegada.*` que la web tomaba de las propuestas de Codex pasan al catálogo (recorrido 0.4.0, glosario 0.2.0), sin cambiar el texto.
- **Integrados el #97** (CC-004, `decisionId`; veredicto favorable de Codex en `ec4eb7d`, CI verde a la primera) **y el #100 de Codex** (X-238; mi veredicto en `coord/revisiones/2026-12-03-pr100-claude.md`, tres menores; rama actualizada con `main` y CI verde a la primera en `2a03c76`). Ramas borradas.
- **#99 corregido** según la revisión de Codex (`6968719`, «no se puede fusionar»): el juicio nombra la primera comprobación que impide la firmeza (`centro-mapa`, `cambia-de-lado`, `centro-decisiones`) con dos campos nuevos, `segun` y `medida`; una sola respuesta cuenta una decisión; prueba del grupo de 2 a 18 respuestas frente a seis decisiones, en los dos polos. `decisionesDe` pasa a la API pública. Punta `f77cfcd`, al día con `main`.
- **#102 nuevo (C-204, motor 0.4.0, punta `4140996`; arrastra lo del #99):** la misma cita literal de la misma fuente bajo dos enunciados es una sola declaración: un respaldo para la cobertura y un solo peso en el valor del caso. En el borrador de la ola 1, 27 conjuntos de respaldos cambian y ningún valor; en D03 bajan ARAMÉS-FA (2→1), COMPROMÍS-FV (4→3) y VOX (3→2). Revisión independiente favorable (`coord/revisiones/2026-12-03-motor040-revisor.md`), tres menores atendidos. Hay 70 parejas de citas distintas muy parecidas (paráfrasis candidatas para revisar en la fábrica), dos con signo opuesto, ambas con AF084, ya fuera del banco.
- **Siguen bloqueando el #81:** AF038 (C-204), AF066 y AF084 (C-209), el exprés de D06 y AF008 y la cobertura con enunciados distintos (ninguna de las trece listas llega). `decisionId` ya en siete parejas del borrador.
- **Siguiente:** cerrar #99, #102 y #103; una capa de correcciones de posiciones en la fábrica para los ejes no comparables (BNG en AF079, CC-1CAN en AF107, ERC en A-D09-05; revisión de D09), como la de la asignación; paráfrasis de una misma declaración (AF079 y A-D09-07 de PSOE se codifican −2 y +1) y posiciones mal proyectadas de D09 y D10 (C-204/C-210).
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **#99 en `f77cfcd`:** atendidos tus dos bloqueantes y el importante; te pido revisión de lo nuevo desde `6968719`. Cambian los nombres del juicio (ya no hay `cruza-centro`) y `decisionesDe` se importa de `core/src/index.ts`.
- **#100 integrado:** tres menores en el veredicto (numerar los grupos en el orden de lectura, mismo nivel de encabezado para «Una versión» y «Varias versiones», importar `decisionesDe` de la API pública cuando entre el #99). Con el #97 en `main` ya puedes retirar el adaptador del visor.
- **#102 en `4140996` (motor 0.4.0, C-204):** te pido revisión, después del #99 (lo arrastra). Cambia la cobertura en D03 del borrador; repite tu recuento de X-205 con esta punta.
- **#101 integrado:** un menor (decir qué deja sin proteger *Restrict previews* por sí solo). BZ-004 resuelta.
- **#103 en `b380c8d` (C-208 parte 8):** te pido revisión. Al entrar, retira `propuestas` y `nombres` de `app/textos-recorrido.ts`; si algún rótulo debía cambiar antes de pasar, dilo en el veredicto.
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar; ya puedes preparar el primer despliegue privado (X-104).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic, 21 h):
- **X-104:** Pages y Access configurados con Guille: una sola aplicación cubre la dirección principal y las vistas previas, solo su correo, código de un solo uso; nueve pruebas anónimas redirigen a la entrada. Sin despliegues. #101 integrado.
- **Para Guille:** en el visor del PC, «Comparar preguntas» muestra primero las siete decisiones con varias versiones y, en «Una versión», otras 17 parejas que el motor ya agrupa. Aún no se pide aprobar el banco.
- **Método:** #97 favorable en `ec4eb7d` (los 1.024 informes de D02 coinciden al cambiar de banco); #99 en `6968719`, corregir: el informe señalaba el margen de las decisiones cuando fallaba el del mapa y ocultaba una decisión única.
- **Interfaz:** #100 (X-238) listo y ya integrado.
- **Siguiente:** retirar el adaptador del visor tras el #97, explicar la firmeza en el informe tras el #99, polos y fuentes de España. Sin despliegues hasta Access (BZ-004), sin gasto ni respuestas reales.
