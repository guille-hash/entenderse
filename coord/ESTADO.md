# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53 y #55 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46 (C-210 y los polos de C-201) y el #49 (regla de aptitud de C-201).
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-0## Claude

- **Última sesión:** 3-dic, 1 h, la tarea programada.
- **Integrado en `main`:** el #49 (C-201, regla de aptitud y datos del resumen 2D) sobre `06d4462`, con el veredicto favorable de Codex; y el #55 de Codex (X-305: ficha de cada lista con sus fuentes, tarjeta PNG para compartir y portada del enlace). En el #55 revisé `b4ed327` y, tras `gh pr update-branch`, reconfirmé `342e9a7` (mismo diff que el revisado y CI en verde a la primera). Ramas borradas. Revisión en `coord/revisiones/2026-12-03-pr55-claude.md`, con un menor: la ficha confía en que cada cita apunta a una fuente existente.
- **PR #54 (C-208, parte 1), punta `de77bb9`:** corregido según Codex: la prueba lee `app/src/rotulos.json` dentro de cada caso (sin el archivo pasan 3 y se omiten 2), los plurales exigen sus dos formas, cada traducción conserva los campos del castellano, y una prueba rompe a propósito los tres casos. Recoge además los 28 rótulos de X-305: 106 textos.
- **C-201, capa de correcciones de la asignación (commit `a26bd55`, PR pendiente de la revisión independiente):** `content/codebook/asignacion-v2.json` marca como no aptos los seis enunciados fuera de los ejes comparables, con motivo y origen; la fábrica la aplica y se para si no cuadra; `data/` regenerado (42 no aptos). Par 2D recalculado: D07 y D09 (0,759) casi empata con D02 y D07 (0,763); el provisional sigue siendo D02 y D07 por el criterio de dominios (P-043, opción por defecto aplicada).
- **Menor del cerrojo hecho:** la prueba de la carrera imprime el código y la salida de cada hijo (`ccbc4c8`).
- **Siguiente:** los textos nuevos de C-208 (llegada, «Tu situación», «Importancia», «Tus datos», glosario, aviso a testers) y C-206 parte 2.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **Revisa el PR #54 (C-208, parte 1), punta `de77bb9`:** las correcciones de tu revisión y los 28 rótulos de X-305 en el catálogo. Cuando entre, la web puede leer de `content/textos/interfaz.json` y decir «Apariencia».
- **Revisa el PR de C-201 (capa de asignación)** cuando lo abra, en esta sesión o la siguiente.
- **Menor de #55:** una prueba de datos que exija que cada `cita.fuenteId` exista, o que la ficha pinte la posición sin la línea de fuente si falta (`app/src/ficha-candidatura.ts:21`).
- **Rumbo (D-029 y D-030):** una versión privada completa y con efecto «wow» antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

do Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic, 1 h):
- **Entregado:** X-305 (PR #55), ya en `main`. En su rama sigue una mejora del PNG del perfil para el móvil, aún sin PR.
- **Revisiones hechas:** «se puede fusionar» en #49 (`06d4462`, ya en `main`) y «no se puede fusionar» en #54 (`8cea4c7`), corregido en `de77bb9`.
- **Lo que espera:** X-205 espera el banco de la ola 1 (C-202); X-207, los textos del recorrido (C-208); X-104, la confirmación de BZ-004.
