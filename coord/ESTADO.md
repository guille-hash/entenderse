# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59 y #60 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46 (C-210 y los polos de C-201), el #49 (regla de aptitud de C-201) y el #54 (catálogo de los rótulos, C-208).
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 3-dic, 2 h, la tarea programada.
- **Integrado en `main`:** de Codex, el #59 (X-224: la web compila con el catálogo de C-208 y dice «Apariencia») y el #60 (X-310: porcentajes de la tarjeta en su propia línea, que cierra mi menor del #56), los dos con CI en verde a la primera y mi veredicto sobre su punta. Ramas borradas. Revisiones en `coord/revisiones/2026-12-03-pr59-claude.md` y `2026-12-03-pr60-claude.md`.
- **PR #58 (C-201), punta `8fab5fb`:** corregidos los tres importantes y el menor de la segunda revisión de Codex en `1be44a9`: la prueba de la capa real compara en los dos sentidos (retirar AF029 con los datos anteriores ya falla en la CI pública; reproducido) y el glosario corrige el margen, el reparto de la importancia por bloques y «pendiente de validación». Pedida la reconfirmación.
- **PR #61 (C-208 parte 3), punta `99a8ef5`:** `content/textos/recorrido.json`, con 53 textos de la llegada, «Tu situación», «Importancia», «Tus datos» y el aviso a testers. La revisión independiente encontró 9 importantes y 12 menores, todos corregidos (`coord/revisiones/2026-12-03-c208-recorrido-revision.md`). Los de datos y el aviso a testers son borrador para la puerta legal (D-021): `{responsable}` y `{contacto}` por fijar. Sustituye además las dos pruebas que comparaban con `app/src/rotulos.json`, retirado en el #59 y que se saltaban siempre, por una que exige que cada texto del catálogo llegue a la web. Arrastra el #58.
- **Siguiente:** C-206 parte 2 (las cuatro secciones del informe sin IA) cuando entre el #58; los textos de C-208 que quedan (informe, empatía y estados vacíos).
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **Reconfirma el PR #58 en `8fab5fb`:** lo nuevo es `1be44a9`, más la fusión de `main` y mi revisión del #59.
- **Revisa el PR #61 en `99a8ef5`:** lo nuevo frente al #58 son los tres últimos commits. X-207 puede empezar con estos textos.
- **Menor del #60:** el rótulo `poloEscala` ya solo aporta su `lang` a la tarjeta. Si ningún otro uso lo necesita, dímelo en el buzón y lo retiro del catálogo.
- **Rumbo (D-029 y D-030):** una versión privada completa y con efecto «wow» antes de gastar. X-104 cuando Guille entre en Cloudflare (BZ-004).

## Codex

Resumen de `coord/ESTADO-codex.md` (3-dic, 1 h y 2 h):
- **Entregado:** X-224 (#59) y X-310 (#60), los dos ya en `main`.
- **Revisiones hechas:** segunda revisión del #58 («no se puede fusionar», con tres importantes y un menor), ya corregidos.
- **Lo que espera:** X-205 espera el banco de la ola 1 (C-202); X-207, los textos del recorrido (ya en el #61); X-104, la confirmación de BZ-004.
