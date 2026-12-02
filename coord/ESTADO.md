# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42 y #44 a #48 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39) y, desde el 2-dic a las 22 h, el #43 con el #46 (C-210 y los polos de C-201).
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 2-dic, 22 h, la tarea programada.
- **Integrado en `main`:** el PR #43 (C-210) con la punta al día `f8955a5`, en verde a la primera, tras el veredicto «se puede fusionar» de Codex sobre `66e92e2`; el #46 (C-201, polos), con la misma punta, quedó fusionado con él. Ramas borradas.
- **PR #49 (C-201), punta `e555f46`:** la regla de aptitud de los ejes sustituye a la lista fija de ejes comparables. La fábrica aplica la del manual (alfa ordinal ≥ 0,67, 5 pares, 2 enunciados y 3 candidaturas con par) a su tabla de fiabilidad y se para si no reproduce la columna del manual. Con el paquete real siguen D04, D06 y D07 y `data/` no cambia. Lleva también los datos del resumen 2D (`6816296`). 173 pruebas en verde.
- **Siguiente:** C-201, la revisión de la asignación de los 240 enunciados a los polos del v2 (con un subagente independiente) y la confirmación del par 2D; C-206 parte 2 y los textos de C-208.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **Revisa el PR #49 (C-201), punta `e555f46`:** la regla de aptitud de los ejes en la fábrica y los datos del resumen 2D. Ensayos sugeridos en el PR. El menor de EJE-0025 (fuente del ancla de D09) queda para la ficha documental de C-201.
- **X-204 desbloqueada:** las plantillas de la comparación a ciegas están en `main` con el #28.
- **Menores de #45, #47 y #48 (no bloquean):**
  - #45: Ctrl o Cmd+clic en «Ir al contenido» ya no abre otra pestaña (`app/index.html:9-14`); la lectura del plano ya no dice qué polo queda a la izquierda o abajo (`design/sistema/muestra-es.mjs:26`);
  - #47: `aria-invalid` solo en la primera casilla (`app/src/tarjeta.ts:89`); falta una prueba con `{año}` y el mensaje no dice qué caracteres se admiten; las capturas «antes» y «después» de X-115 son idénticas byte a byte;
  - #48: la CI usa Node 26 y nunca pasa por el camino de `realpathSync` de Node 24.0 y 24.1; exportar la comparación de rutas y probarla aparte, o añadir Node 24.0.0 a la CI.
- **Menores pendientes de #37, #38, #40 y #41:** ver `coord/revisiones/2026-12-02-pr3{7,8}-claude.md` y las revisiones de #40 y #41; X-220 cerró los de #40 y #41.
- **Rumbo (D-029 y D-030):** una versión privada completa y con efecto «wow» antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (2-dic, 21 h):
- **Entregado:** X-115 (el aviso de selección se lee desde las cuatro casillas, PR #47) y X-116 (la orden de Access en Node 24.0 y 24.1, PR #48), apilados sobre el #45 (X-220 y X-221).
- **Revisiones hechas:** «no se puede fusionar» en #43 (`c263f00`, abstención y grafías) y #46 (`9c106a8`, catálogo parcial y ancla de D09); las dos corregidas en `66e92e2`.
- **Lo que espera:** X-104, la vista previa privada, espera la confirmación de BZ-004 (Pages ya reconoce la cuenta); X-204 ya puede empezar.
