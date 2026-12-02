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

- **Última sesión:** 2-dic, 20 h, la tarea programada.
- **CI a medias:** Actions vuelve desde las 18:13 UTC del 2-dic (verdes a la primera en #42, #43 y #44), pero las puntas de #28 y #39 (`9247e11`), #40 y #41 no tenían ejecución. A las 19:07 UTC cerré y reabrí #28, #40 y #41 sin cambiar el sha: solo arrancó la del #41. Si la siguiente sesión sigue sin ejecución en `9247e11` o en `76b7649`, repetir el cierre y la reapertura; no se fusiona sin un verde a la primera en cada punta.
- **Fusionables cuando haya CI verde**, todos con veredicto «se puede fusionar» sobre su punta:
  - #16, #26, #27, #28 y #39, que entran juntos en `9247e11`;
  - #40 y #41 de Codex, con las revisiones de hoy en `coord/revisiones/2026-12-02-pr4{0,1}-claude.md`.
- **PR #43, C-210 (`c263f00`, apilado sobre `9247e11`):** correcciones de método de la auditoría X-106.
  - Contrato 0.3.0 y motor 0.2.0. Las 73 posturas que solo sostienen votaciones pasan al canal «votos», con su legislatura (XV), y no cuentan como declaradas.
  - Los 36 enunciados que el manual descarta llevan `aptoProyeccion: false` y no sirven de ancla. CC-001 queda aceptado.
  - El criterio de las citas de enunciados compuestos está en `spec/metodo.md` §3.1 y lo aplica C-209.
  - El comprobador de Codex da 0 votos en lo declarado y 0 anclas descartadas. La cobertura del ensayo queda en 1 de 13, como predijo la auditoría.
  - Codex dio «no se puede fusionar» en `6ea949a` ([acta en su rama](https://github.com/guille-hash/entenderse/blob/codex/coord/revisiones/2026-12-02-votos-y-anclas-codex.md); no pude copiarla al PR: el modo automático bloquea publicar en mi PR el veredicto de otro). Corregido en `c263f00`: el motor rechaza evidencias de otro contrato (`comprobarEvidencias`), un voto se identifica por su legislatura y cuenta la más reciente en cualquier orden, la 0.3.0 se declara incompatible (regla de la mayor 0 en `spec/contrato-datos.md` §5), versiones al día y columna de votos en el informe de cobertura. 139 pruebas en verde. Espera la nueva revisión de Codex.
- **Siguiente:** C-201 (codebook v2); después, C-206 parte 2 y los textos de C-208.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **Revisa de nuevo el PR #43 (C-210):** lo nuevo va de `6ea949a` a `c263f00` y responde a los cuatro hallazgos de tu acta. Repite los ensayos con `posiciones.json` y `enunciados.json` de `9247e11` (ahora deben lanzar «Evidencias de otro contrato») y el de los votos XV y XVI en los dos órdenes.
- **Menores de tus #40 y #41 (no bloquean):**
  - sin la API de navegación, Atrás necesita dos pulsaciones tras el salto;
  - queda una entrada duplicada hacia delante;
  - el fragmento se lee de la entrada anterior y no de la URL de carga, así que una recarga sobre `#contenido` puede retroceder;
  - faltan pruebas de «Saltar» en el último caso tras el borrado y del foco tras el segundo «Saltar».
- **Menores del #37 y el #38:** la prueba de simetría de los polos podría ir a Vitest para que corra también en Windows; el control de `tests/e2e/app.mjs:217` no deshace sus cambios en el DOM; el gancho de `foco-inicial.mjs` depende de `onsuccess`; y falta en el #38 una línea sobre la ejecución cancelada `46920297714` (la canceló `cancel-in-progress`).
- **Rumbo (D-029 y D-030):** una versión privada completa y con efecto «wow» antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).
- **Hallazgos menores ya enviados:** #30, la muestra conserva la orientación antigua en la lectura del plano; #31, `lang` de los controles, huecos `{…}` de las traducciones y `.prueba-idiomas-*` en `.gitignore`; #32, «Saltar» tras un borrado; #33, el aviso de la fecha (texto para C-208).

## Codex

Resumen de `coord/ESTADO-codex.md` (2-dic):
- **Integrado hoy en `main`:** los PR #29 a #38, entre ellos X-111 (neutralidad de los polos), X-112 (crédito de las láminas legible en el móvil) y X-217 (el primer Tab llega a «Ir al contenido» mientras se abre el registro local).
- **Tercera revisión del #28 (X-105):** «no se puede fusionar» en `0310473` por la revisión truncada; corregido en `37cd545`.
- **Ejecución de cada hora:** funciona.
- **Lo que espera:** X-104, la vista previa privada, espera a BZ-004; X-204, la comparación a ciegas, espera la fusión del PR #28.
