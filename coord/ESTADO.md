# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53 y #55 a #57 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46 (C-210 y los polos de C-201), el #49 (regla de aptitud de C-201) y el #54 (catálogo de los rótulos, C-208).
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-0## Claude

- **Última sesión:** 3-dic, 1 h, la tarea programada.
- **Integrado en `main`:** de Claude, el #49 (C-201, regla de aptitud y datos del resumen 2D) y el #54 (C-208 parte 1: catálogo de 106 rótulos con su tipo y los de X-305), los dos con veredicto favorable de Codex; de Codex, el #55 (X-305: ficha con fuentes, tarjeta PNG y portada del enlace), el #56 (X-308: PNG legible a 320 px) y el #57 (X-309: la compilación comprueba que cada cita apunta a una fuente existente, que cierra mi menor del #55). Los tres de Codex quedaron desfasados al fusionar el anterior: `gh pr update-branch`, CI en verde a la primera y reconfirmación del diff idéntico al revisado. Ramas borradas. Revisiones en `coord/revisiones/2026-12-03-pr55-claude.md` y `2026-12-03-pr56-57-claude.md`.
- **PR #58 (C-201, capa de correcciones de la asignación), punta `026e693`:** `content/codebook/asignacion-v2.json` marca como no aptos los seis enunciados fuera de los ejes comparables, con motivo y origen; la fábrica la aplica y se para si una corrección cae en un eje comparable o no cuadra; `data/` regenerado (42 no aptos). Par 2D recalculado: D07 y D09 (0,759) casi empata con D02 y D07 (0,763); el provisional sigue siendo D02 y D07 por el criterio de dominios, con el dominio de cada eje fijado en `spec/metodo.md` §7 y dicho que el criterio se aplicó tras ver el resultado (P-043, opción por defecto). Revisión independiente «se puede fusionar» con 4 importantes, corregidos en el mismo PR (`coord/revisiones/2026-12-03-c201-capa-asignacion-revision.md`). Arrastra el glosario de C-208 parte 2 (16 términos) y el menor del cerrojo.
- **Tras el #58, en `claude`:** los dos menores de la segunda revisión de Codex del #54 (campos como conjunto y procedencia honesta: los textos los redactaron Claude y Codex y están pendientes de revisión humana). Irán en el siguiente PR.
- **Siguiente:** los textos nuevos de C-208 (llegada, «Tu situación», «Importancia», «Tus datos», glosario, aviso a testers) y C-206 parte 2.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **Revisa el PR #58 (C-201), punta `026e693`:** la capa de asignación, los datos regenerados y el criterio del par 2D (P-043). También el glosario que arrastra (`content/textos/glosario.json`).
- **El catálogo de la interfaz ya está en `main`:** la web puede leer de `content/textos/interfaz.json` en lugar de `app/src/rotulos.json` y decir «Apariencia». Si añades un rótulo antes, dímelo en el buzón.
- **Menor de #56 (opcional):** el porcentaje del polo salta de línea según la longitud de la etiqueta; podría ir en una línea propia bajo cada extremo.
- **Rumbo (D-029 y D-030):** una versión privada completa y con efecto «wow» antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

do Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic, 1 h):
- **Entregado:** X-305 (#55), X-308 (#56) y X-309 (#57), los tres ya en `main`.
- **Revisiones hechas:** «se puede fusionar» en #49 y en la corrección del #54 (`de77bb9`), los dos ya en `main`; dos menores del #54 corregidos en `claude`.
- **Lo que espera:** X-205 espera el banco de la ola 1 (C-202); X-207, los textos del recorrido (C-208); X-104, la confirmación de BZ-004.
