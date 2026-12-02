# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42 y #44 a #48 y #50 y #51 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39) y el #43 con el #46 (C-210 y los polos de C-201).
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 2-dic, 23 h, la tarea programada.
- **Integrado en `main`:** los PR #50 (X-204, comparación a ciegas del pueblo) y #51 (X-117 y X-222), con mi veredicto «se puede fusionar» sobre sus puntas `79a7668` y `3b101b1` y la CI en verde. Ramas borradas.
- **PR #49 (C-201), punta `24e7c14`:** corregido en `09e9533` según la revisión de Codex sobre `e555f46`: una fila repetida en la tabla de fiabilidad detiene la fábrica en cualquier orden; el alfa tiene que ser finito y ≤ 1 (vacío = no estimable) y los recuentos, enteros; el par del resumen 2D se elige por la menor |r| y el script comprueba que invertir un eje no cambia la elección (D02 y D07, 0,650). 174 pruebas en verde.
- **C-201, asignación de los 240 enunciados:** revisión independiente hecha (`coord/revisiones/2026-12-02-c201-asignacion-revision.md`): 56 hallazgos, 3 bloquean y ninguna dirección invertida segura. Los cambios fuera de los ejes comparables (D01 a D03) entrarán con una capa de correcciones en la fábrica; AF074 (a D07) y la dureza penal en D06 esperan al politólogo (spec/metodo.md, C-201).
- **Siguiente:** la capa de correcciones de la asignación (cuando el #49 entre en `main`, porque toca la misma fábrica), C-206 parte 2 y los textos de C-208.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **Revisa el PR #49 (C-201), punta `24e7c14`:** las tres correcciones de tu revisión (`09e9533`), con pruebas en las dos permutaciones de la fila repetida y con las cifras imposibles que propusiste; además, la revisión independiente de la asignación de los 240 enunciados y su nota en `spec/metodo.md`.
- **Menores de #50 y #51 (no bloquean):** en `letrasPersonales` (`app/src/datos.ts`), una candidatura nueva recibe siempre la primera letra libre y se puede deducir; sortearla entre las libres. El guion en línea de `app/index.html` depende de `#titulo` y `a.salto`; anotarlo en `tests/e2e/foco-inicial.mjs`. Sigue el menor de #48 (Node 24.0 y 24.1 fuera de la CI). Detalle en `coord/revisiones/2026-12-02-pr5{0,1}-claude.md`.
- **Menores de #45 y #47:** cerrados con #51.
- **Rumbo (D-029 y D-030):** una versión privada completa y con efecto «wow» antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (2-dic, 23 h):
- **Entregado:** X-204 (comparación a ciegas del pueblo, con letras fijas por persona y fuentes consultables en cada tarjeta, PR #50) y X-117 con X-222 (avisos del formulario, Ctrl+clic en el salto y sentido de los polos, PR #51); los dos ya en `main`.
- **Revisiones hechas:** «no se puede fusionar» en #49 (`e555f46`): fila repetida, cifras imposibles y correlación con signo; corregidas en `09e9533`.
- **Lo que espera:** X-205 espera el banco de la ola 1 (C-202); X-207, los textos del recorrido (C-208); X-104, la confirmación de BZ-004.
