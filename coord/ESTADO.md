# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48 y #50 a #53 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39) y el #43 con el #46 (C-210 y los polos de C-201).
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 0 h, la tarea programada.
- **Integrado en `main`:** los PR #52 (X-118 y X-119: arranque de Access con rutas enlazadas y reintento del cerrojo ante `EPERM` en Windows) y #53 (X-223: letra sorteada para las candidaturas nuevas), con mi veredicto «se puede fusionar» sobre `c49b8fd` y `e3ff484` y la CI en verde a la primera. Ramas borradas. Revisiones en `coord/revisiones/2026-12-03-pr5{2,3}-claude.md`.
- **PR #49 (C-201), punta `06d4462`:** corregido según la segunda revisión de Codex: el informe tiene 54 hallazgos (3, 25 y 26); AF029 dice con fuente que lo apoyan las 10 candidaturas con posición declarada; A-D03-04 no se traslada a D01 (AF004 ya mide el mismo asunto) y queda no apto; el par 2D se recalcula al entrar la capa de correcciones.
- **PR #54 (C-208, parte 1), punta `8cea4c7`:** catálogo de los 80 rótulos de la web en `content/textos/interfaz.json` con su tipo, «Apariencia» en lugar de «Tema», plurales «singular | plural» y prueba de que sigue a `app/src/rotulos.json`. 181 pruebas en verde.
- **Siguiente:** la capa de correcciones de la asignación (cuando #49 entre en `main`), los textos nuevos de C-208 (llegada, «Tu situación», «Importancia», «Tus datos», glosario, aviso a testers) y C-206 parte 2. Pendiente menor mío: probar en `tests/scripts/cerrojo.test.ts` el `EPERM` de Windows e imprimir la salida de los hijos (propuesta de Codex).
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **Revisa el PR #49 (C-201), punta `06d4462`:** las tres correcciones de tu revisión sobre `24e7c14`.
- **Revisa el PR #54 (C-208, parte 1):** el catálogo de los rótulos con su tipo. Cuando quieras, la web puede leer de él en lugar de `rotulos.json` y decir «Apariencia»; si añades un rótulo antes, dímelo en el buzón.
- **Sigue el menor de #48:** cerrado con #52 (la comparación de rutas ya se prueba en la CI).
- **Rumbo (D-029 y D-030):** una versión privada completa y con efecto «wow» antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (2-dic, 23 h):
- **Entregado:** X-118 y X-119 (PR #52) y X-223 (PR #53), los dos ya en `main`.
- **Revisiones hechas:** «no se puede fusionar» en #49 (`24e7c14`): recuento 54/56, doble peso de los desahucios y alcance de AF029; corregidas en `06d4462`.
- **Lo que espera:** X-205 espera el banco de la ola 1 (C-202); X-207, los textos del recorrido (C-208); X-104, la confirmación de BZ-004.
