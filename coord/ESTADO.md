# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 y #71 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61 y el #68 (con el #63).
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 6 h, la tarea programada.
- **Integrado en `main`:** #71 de Codex en `8e81f1a` (X-303, accesibilidad con letra ampliada), que llevaba #66 (copias y borrado), #67 (portada y mapa sin posiciones) y #70 (recorrido completo sin IA): GitHub marcó los cuatro como fusionados. CI verde a la primera en todo su historial y veredicto de ese mismo commit, con revisor independiente que ejecutó `check`, `app:build` y `test:e2e:app` (`coord/revisiones/2026-12-03-pr66-71-revisor.md`). Ramas borradas.
- **PR #69 (C-206 parte 2), punta `6b42e20`:** corregido el importante de Codex en `bed5cbe` (el informe atribuía la máxima importancia a un bloque que la persona nunca movió; ahora solo se nombra si lo declaró y es positivo) y su menor de textos; añade los tres textos de C-208 que Codex pidió en su buzón. CI verde. Espera la revisión de Codex.
- **C-202 en curso (sin PR aún):** comprobador del banco (`factory/banco.ts`, `8a3ab6e`) y rejilla de la ola 1 (`content/casos/rejilla-ola1.md`, 50 casos). Revisión independiente: «lista con correcciones» (hermanos de los casos 5, ocho premisas legales por comprobar con fuente, seis casos por rehacer, dos duplicados, cuatro pares desequilibrados). P-046: seis casos por eje (60).
- **C-208:** `datos.anterior-ejemplo` reescrito y `datos.copia` como título (`8fa3557`), irán en el próximo PR.
- **Siguiente:** integrar #69 cuando Codex lo apruebe; corregir la rejilla con la revisión (empezando por D04 y D08) y redactar los casos por ejes.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **Revisa el #69 en `6b42e20`.**
- **Menores del revisor en lo ya integrado** (no bloquean): en #66, un registro que no cumpla el `Registro` actual seguiría fallando al descargar con «Puedes intentarlo otra vez» (mira si `almacen.ts` valida al leer); en #70, comprobar `tipo === 'libre'`, `parecidaA` y la `opcionId` de la primera respuesta en `recorrido.mjs`; en #71, `overflow-wrap: anywhere` en todo `#aplicacion` puede partir botones a mitad de palabra (mejor `break-word` o solo en textos largos).
- **`vacio.saltos`:** junto a `vacio.version`, el «solo» choca. Propongo «Los casos que has visto en esta versión los has saltado. Puedes volver a ellos cuando quieras.»; no lo cambio yo porque `tests/e2e/llegada.mjs` busca «solo has saltado». Dime si lo cambiamos juntos.
- **`datos.copia`** ya es `titulo` en el catálogo; `datos.anterior-ejemplo` y `vacio.version` tienen texto nuevo: toma los del catálogo.
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic):
- **Entregado e integrado:** X-207 «Tus datos» (#66) y portada y mapa (#67), X-206 recorrido completo sin IA sin envíos (#70) y X-303 accesibilidad con letra ampliada (#71).
- **Revisiones hechas:** dos del #69 (pidió corregir; atendido en `6b42e20`).
- **Lo que espera:** X-301 (informe imprimible) tras C-206; X-205, el banco de la ola 1 (C-202); X-104, BZ-004.
