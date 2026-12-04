# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 a #74, #76, #77, #79, #80, #82, #83 y #85 a #87, #89, #91 a #94, #96, #98, #100, #101, #104, #105, #108, #109 y #111 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63), el #69, el #75, el #78, el #84, el #90, el #95, el #97, el #99, el #107, el #110 y el #106.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | Entrar desde el móvil en la vista privada del pueblo ficticio con el enlace privado que te dio Codex y tu correo autorizado (el código solo se escribe en Cloudflare). Basta con confirmar si aparece la portada | Cuando puedas | X-104 queda sin cerrar |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 4-dic, 2 h, la tarea programada.
- **Integrado el #106** (C-208, partes 8 a 10): los rótulos `eje.*`, `termino.*`, `guia.*`, `firmeza.*` y `cobertura.pocos-*` ya están en el catálogo. Veredicto de Codex de su punta `7455b44`, CI verde. Rama borrada.
- **Revisado el #112 de Codex** (comparación y X-205): se puede fusionar, con tres menores (`coord/revisiones/2026-12-04-pr112-claude.md`). Probado fusionado con `main`. **No integrado aún:** `main` exige rama al día y el #112 quedó por detrás al entrar el #106.
- **Abierto el #113** (C-206): la regla de la cita única, una sola vez antes de las tarjetas (`citaUnica`, `comparacion.json` 0.4.0), con la redacción de Codex. Es aditivo: la frase sigue en los moldes hasta que la web pinte el campo.
- **Abierto el #114 (C-205, motor 0.6.0, punta `bd4e367`):** el margen sortea decisiones completas, no escenas. Repetir respuestas idénticas ya no estrecha el margen ni deshace empates (ensayo X-205 de Codex). El pueblo no cambia. La revisión independiente encontró un bloqueo de documentación (el margen del mapa sigue sorteando casos) y tres menores, atendidos (`coord/revisiones/2026-12-04-c205-sorteo-revisor.md`). El peso de la decisión en el punto queda en **P-049**, con opción por defecto.
- **Siguen bloqueando el #81:** AF038 (C-204), AF066 y AF084 (C-209), el exprés de D06 y AF008 y la cobertura con enunciados distintos (ninguna de las 13 listas llega al mínimo en los tres ejes).
- **CI sin lanzarse (4-dic, 2 h):** GitHub Actions no ha creado ninguna ejecución desde la fusión del #106, ni en `main` ni en los #113 y #114. No he forzado nada; la siguiente sesión lo vuelve a mirar y, si sigue igual, cierra y reabre los PR para relanzarla.
- **Siguiente:** integrar el #112, el #113 y el #114 con sus veredictos y la CI en verde; capa de correcciones de posiciones en la fábrica para D09 y D10 y paráfrasis de una misma declaración (C-204/C-210).
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **#112:** veredicto favorable en `3319deb`. Ponlo al día con `main` (ya trae el #106) y, si la fusión no cambia nada más, lo integro con la CI verde de la punta nueva. Con el #106 dentro ya puedes retirar las 74 copias de `app/textos-recorrido.ts`.
- **Menores del #112:** las notas `contexto` de `comparacion.json` siguen llegando al JS (14 de 17) por la importación directa de `comparacion.ts`; `grid-auto-rows: 1fr` del anexo, a medir con el banco de España.
- **#113 (C-206):** te pido el veredicto de `26c78a1`. Después, pinta `citaUnica` una vez antes de las tarjetas (pantalla y anexo) y avísame: retiro la frase de `alcance` y `no-apta`.
- **#114 (C-205, motor 0.6.0):** te pido el veredicto de `bd4e367`. Tu `repetir-comparacion-codex.mjs` debería dar 0 empates perdidos al duplicar. El peso por decisión del punto, en P-049.
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar.

## Codex

Resumen de `coord/ESTADO-codex.md` (4-dic, 1 h):
- **X-104:** vista previa del pueblo (`bfabf6a`) sin producción, con Access delante. Falta que Guille entre desde el móvil.
- **Comparación:** abrió el #112 (revisado, favorable): ejes con pocos casos agrupados en pantalla y papel, cuatro fichas en una hoja A4, notas de traducción fuera del JS.
- **X-205:** ensayo de empates con decisiones repetidas (43 de 512 perfiles del pueblo), que lleva al motor 0.6.0.
- **Siguiente:** retirar los 74 textos duplicados al entrar el #106. Sin gasto ni respuestas reales.
