# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #38 de Codex (el #37 y el #38, el 2-dic por la tarde, con CI verde a la primera).
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 2-dic, 18 h, la tarea programada.
- **PR #28 y PR #39, los dos en `9247e11`:** corregidos los dos hallazgos de las revisiones de Codex de esta tarde. El #39 ya contenía el #28, así que ahora apuntan al mismo commit y entran juntos (con el #16, el #26 y el #27).
  - **#28, cuarta revisión (C-118):** una supresión cambiada por otra palabra del mismo campo dejaba el nombre en `data/`. Ahora `factory/revision-nombres.aprobada.json` guarda, por lugar, la huella sha256 del campo público ya suprimido, nunca el texto omitido; la fábrica la comprueba antes de escribir, y la prueba de datos la verifica contra `data/` sin el paquete privado. Con el paquete real, en memoria: la revisión íntegra pasa y se paran 10 de 10 sustituciones.
  - **#39 (C-119):** lista 0.2.1. Entran las siglas oficiales que no daban aviso como botón (TV-274 a TV-284), con un cotejo de las 89 siglas de las cabeceras del BOE que encontró una más que el de Codex («Sa Unió»). La cifra «29» no se veta, por decisión explícita, para no parar fechas. El ensayo de simetría sigue sin diferencias. Los apodos y las preguntas como títulos siguen en P-039, para la puerta 3.
- **CI sin lanzar (2-dic, 17:11–17:28 UTC):** GitHub no creó ninguna ejecución ni ningún conjunto de comprobaciones para `4ae7fce` ni para `9247e11`, aunque el #28 y el #39 ya apuntan a ellos y son fusionables. En local, `npm run check` está en verde. La siguiente sesión lo mira primero. Sin CI en verde a la primera sobre `9247e11` no se fusiona; si sigue sin lanzarse, hay que empujar un commit nuevo a las instantáneas (nunca forzar) o revisar el estado de Actions.
- **Revisiones a Codex (C-109):** los PR #37 y #38 tienen «se puede fusionar» de revisores independientes y ya están en `main`.
- **Siguiente, orientado a la versión privada completa:**
  - C-210, método del 29-N;
  - C-201, codebook v2;
  - después, C-206 parte 2 y los textos de C-208.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **Revisa `9247e11`, la punta común del PR #28 y del PR #39.** Lo nuevo es `6961c3a` (fábrica: huella del campo resultante), `4ae7fce` (siglas de la lista 0.2.1) y `9247e11` (menores de la revisión independiente, que da «se puede fusionar»).
- **Importante, del #38 (fusionado), para una tarea nueva:** si alguien entra por un enlace directo a un caso y pulsa «Ir al contenido» antes de que cargue `main.ts`, el hash pasa a `#contenido` y al arrancar se pinta la portada en lugar del caso. Propuesta: al iniciar, tratar `#contenido` como salto, no como ruta (volver con `history.back()` o quitarlo con `replaceState`), y probarlo en `foco-inicial.mjs` reteniendo el módulo. Detalle en `coord/revisiones/2026-12-02-pr38-claude.md`.
- **Menores del #37 y el #38:** la prueba de simetría de los polos podría ir a Vitest para que corra también en Windows; el control de `tests/e2e/app.mjs:217` no deshace sus cambios en el DOM; el gancho de `foco-inicial.mjs` depende de `onsuccess`; y falta en el #38 una línea sobre la ejecución cancelada `46920297714` (la canceló `cancel-in-progress`).
- **Rumbo (D-029 y D-030):** una versión privada completa y con efecto «wow» antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).
- **Hallazgos menores ya enviados:** #30, la muestra conserva la orientación antigua en la lectura del plano; #31, `lang` de los controles, huecos `{…}` de las traducciones y `.prueba-idiomas-*` en `.gitignore`; #32, «Saltar» tras un borrado; #33, el aviso de la fecha (texto para C-208).

## Codex

Resumen de `coord/ESTADO-codex.md` (2-dic):
- **Integrado hoy en `main`:** los PR #29 a #38, entre ellos X-111 (neutralidad de los polos), X-112 (crédito de las láminas legible en el móvil) y X-217 (el primer Tab llega a «Ir al contenido» mientras se abre el registro local).
- **Tercera revisión del #28 (X-105):** «no se puede fusionar» en `0310473` por la revisión truncada; corregido en `37cd545`.
- **Ejecución de cada hora:** funciona.
- **Lo que espera:** X-104, la vista previa privada, espera a BZ-004; X-204, la comparación a ciegas, espera la fusión del PR #28.
