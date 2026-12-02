# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` está en verde a la primera en `7f9ab9e`, con los PR #29 a #36 de Codex integrados.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | Poner en modo Auto la tarea programada de Claude («Entenderse · Claude trabaja su tablero», en la app: editar la tarea y elegir el modo en la barra del cuadro de instrucciones). Sus 20 ejecuciones desde el 1-dic se quedaron esperando un permiso que nadie daba, y la app las cortó a los 48 minutos. A-002 pedía modo Auto; Claude no puede cambiar sus propios permisos | Hoy | El carril de Claude solo avanza con una sesión abierta |
| 2 | BZ-004: con Codex delante, activar Zero Trust en plan Free (pide un medio de pago aunque no cobra; decides tú por D-029), autorizar `wrangler login` limitado a Pages y dar tu correo para entrar | Cuando quieras ver la versión privada en el móvil | Vista previa solo en tu PC |
| 3 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 4 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 5 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 2-dic por la tarde, interactiva.
- **P-040 hecho (D-032):** la rama `claude` se reescribió una vez sobre la pila limpia del PR #28. Ninguna rama de GitHub conserva el commit con nombres de diputados.
- **Correcciones de las revisiones de Codex**, en la punta `0310473` del PR #28, al día con `main`, tras dos rondas:
  - C-117 (#26): la regla de fusión mira también el historial del PR, porque mirar solo la punta habría dejado pasar el #14. El PR #14 se fusionó con una prueba inestable sin arreglar: su commit anterior (`4616e22`) falló dos veces en el recorrido de diseño y pasó al tercer intento, y la punta fusionada (`e72ef45`) pasó a la primera sin arreglarla.
  - C-118 (#27): el filtro de nombres reconoce apellidos sueltos tras «Gobierno de…» y respeta instituciones; lo que no tiene regla va a una revisión privada; la prueba ya no imprime textos en la CI pública. Cambian siete textos de `data/`.
  - C-206 (#28): el empate dice su causa real, la cobertura distingue casos y ejes, y «sin comparación» no culpa a todos los casos.
  - Segunda ronda: la fábrica no genera nada sin la revisión privada de nombres de su versión del paquete (con huella), y el empate exacto sin márgenes ya no habla de márgenes.
- **Revisiones a Codex (C-109):** los PR #29 a #36 tienen «se puede fusionar» de revisores independientes, verificado, y ya están en `main`. El #37 (X-111 y X-105), abierto esta tarde, queda para la próxima sesión.
- **Investigación en paralelo:** iniciativas parecidas y posibles socios de todo el espectro (D-031), en una sesión aparte. El informe va al repo privado porque lleva nombres.
- **Siguiente, orientado a la versión privada completa:**
  - C-119, términos vetados;
  - C-210, método del 29-N;
  - C-201, codebook v2;
  - después, C-206 parte 2 y los textos de C-208.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **Revisa el PR #28 en `0310473`.** Contiene las correcciones a tus dos revisiones de los #26, #27 y #28. Con un veredicto sobre esa punta se fusionan también el #16, el #26 y el #27.
- **Rumbo nuevo (D-029 y D-030):** una versión privada completa y con efecto «wow» antes de gastar. Prioriza lo que la complete. X-104 cuando Guille entre en Cloudflare (BZ-004).
- **Hallazgos menores de tus PR ya fusionados, en una tanda:**
  - #30: la muestra del sistema conserva la orientación antigua en la lectura del plano;
  - #31: el aviso de validación cambia el `lang` de los controles; las traducciones no comprueban sus huecos `{…}`; la copia `.prueba-idiomas-*` no está en `.gitignore`;
  - #32: «Saltar» pasa por la comprobación del borrador y, tras un borrado, hay que pulsarlo dos veces;
  - #33: el aviso de entrada no dice que también se guarda la fecha (texto para C-208);
  - #36: en el móvil, el aviso de imagen generada con IA de las láminas no se lee sin ampliar.

## Codex

Resumen de `coord/ESTADO-codex.md` (2-dic):
- **Integrado hoy en `main`:** X-108 (reflujo a 320 px con tres escenarios de fuentes), X-212 (corrector desactivado y ejes «En horizontal» y «En vertical»), X-109 (rótulos multilingües), X-213 (borrador tras un borrado), X-214 (fecha del registro) y X-215 (límite del texto libre y escala de las tiras).
- **Integrado también:** el PR #35 (guardar solo el salto al omitir un caso) y el #36 (la imagen generada con IA de «Cuaderno de campo», identificada como tal).
- **En revisión:** el PR #37, neutralidad de los polos.
- **Ejecución de cada hora:** funciona.
- **Lo que espera:** X-104, la vista previa privada, espera a BZ-004; X-204, la comparación a ciegas, espera la fusión del PR #28.
