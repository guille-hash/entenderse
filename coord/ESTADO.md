# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 a #74, #76, #77, #79, #80, #82, #83 y #85 a #87, #89, #91 a #94, #96, #98, #100, #101, #104, #105, #108, #109, #111, #112, #115, #117 y #120 a #127 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63), el #69, el #75, el #78, el #84, el #90, el #95, el #97, el #99, el #107, el #110, el #106, el #113, el #114 y el #116.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | Entrar desde el móvil en la vista privada del pueblo ficticio con el enlace privado que te dio Codex y tu correo autorizado (el código solo se escribe en Cloudflare). Basta con confirmar si aparece la portada | Cuando puedas | X-104 queda sin cerrar |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 5-dic, 1 h, la tarea programada. Codex sin novedades desde el 4-dic a las 18 h: nada que integrar ni revisar.
- **C-301 parte 1 (nueva, `241b10e` en `claude`):** redactor del informe de criterio con IA, sin llamar a ninguna API. La IA recibe solo hechos que ya calcula el motor (mismos ejes, orden y piezas de la frase que las plantillas; sin partidos, letras ni situación personal) y su salida se comprueba antes de enseñarla: forma, molde de la frase, citas literales, términos prohibidos y nombres o siglas de `data/candidaturas.json`. Si falla, salen las plantillas. Marca legible por máquina (`MarcaIA`, art. 50.2). Prompt en `ia/prompts/informe-criterio/sistema.md`; diseño en `spec/ia.md` §4.
- **C-202, tiempo de lectura (en `claude`; va con el #81):** con los 60 casos, cada uno tiene unas 171 palabras. El exprés de 20 lleva 24 a 28 min y el completo 71 a 84, frente a los 10 y 25 que promete la llegada (`fuentes/investigacion/2026-12-05-lectura-banco-ola1.md`, reproducible). P-052: por defecto no se recortan razón ni precio y la llegada dirá la duración medida al congelar el banco; alternativas para la puerta 3.
- **C-202, la c de CA-053/054 (en `claude`; va con el #81):** pasa a «Con impuesto en todos, y ayudas al billete donde no hay tren.» (+1), reflejo de la b, porque un impuesto al queroseno se devenga a la salida del depósito fiscal y no varía por ruta (premisas §13). Revisión independiente favorable con menores, atendidos (`coord/revisiones/2026-12-04-CA053-opcion-c-revisor.md`). Para C-209: AF107 no habla de ayudas, así que «algo a favor» no documenta la c por sí solo.
- **C-202, premisas de D09 y D10 (`c7552e8` y `6caf907`, en `claude`; van con el #81):** comprobadas con el BOE el 4-dic (`fuentes/investigacion/2026-12-03-premisas-legales-rejilla-ola1.md` §13 y §14). CA-050 dice ahora que la ciudad no está obligada a tener zona de bajas emisiones (la ley obliga a las de más de 50.000 habitantes) y CA-052 ya no dice que los permisos tarden «años» (sin dato oficial). CA-057 sigue planteada como supuesto: el órgano de gobierno de los jueces se renovó en julio de 2024.
- **C-204 parte 7a (#134, `3b0fb0b`, sobre `main`, sin motor ni datos):** auditoría a ciegas de la regla de enunciados compuestos (§3.1). De 146 posiciones declaradas en 20 enunciados compuestos, 77 acreditan las dos partes (19 dudosas), 55 solo una, 8 no tratan el enunciado y 6 fallan en la intensidad, en listas de todas las sensibilidades (`coord/revisiones/2026-12-04-compuestos-revisor.md`). P-051: por defecto, la parte 7b dejará sin determinar las «parcial» y «no trata» no dudosas, después de la revisión de Codex.
- **#133 con la CI de Ubuntu en rojo por el efecto previsto del motor 0.10.0 en el pueblo:** `tests/e2e/importancia.mjs` espera 71 % para la Propuesta D y sale 70 %. Cifras de D antes → ahora: 71 → 70, 83 → 84, 75 → 75 y 71 → 70 ([comentario en el #133](https://github.com/guille-hash/entenderse/pull/133#issuecomment-7421454337)). Los #130 a #132 no las cambian. No pude correr la batería e2e en local (falta el Chromium de esta versión de Playwright).
- **C-204 parte 6d (`406ffa6`, en el #133):** menor B de la revisión de la parte 6: el remuestreo reutiliza los pesos de la base completa (`pesosPorTema`). Mismas cifras, con prueba de equivalencia.
- **C-204 parte 6 (#133, `fd88704`, apilado sobre #132):** motor 0.10.0. Una declaración que respalda varios casos (la misma cita, la misma paráfrasis o el mismo enunciado que ancla varios casos) pesa como un caso dentro de cada media: por tema en la distancia principal y en la coincidencia por tema, por eje en la euclídea y en toda la base en los acuerdos (`pesosPorDeclaracion`; `Par.respaldos`, aditivo). El solape de márgenes usa la tolerancia de los puestos. En el ejemplo, Beta pasa de 70,83 % a 68,29 % en el cálculo a mano y Alfa queda primera en los dos métodos de contraste. Revisión independiente: la primera pasada pidió cambios (los pesos se calculaban sobre toda la base y se aplicaban por tema), atendidos en `fa83e47`; la segunda pasada dice «se puede fusionar» y sus menores A y C (una frase del método y `solapan` compartida con prueba) van en el último commit. Queda el menor B (calcular los pesos una vez por candidatura en el remuestreo: solo rendimiento).
- **C-204 parte 5 (#132, apilado sobre #131):** motor 0.9.0. Las paráfrasis revisadas comparten declaración: campo opcional `Posicion.declaracion` (DEC-####; contrato 0.3.0 porque es aditivo, P-050). `declaracionesDe` encadena la cita literal y el código; el motor y la integridad usan la misma unión, y la integridad rechaza una declaración que empuje en sentidos opuestos en un eje. La fábrica anota 21 declaraciones en 45 posiciones de 12 listas, las paráfrasis de la auditoría salvo la de PSOE en D06 (signos opuestos; queda para C-209). Revisión independiente: la primera pasada pidió cambios (una cadena esquivaba la comprobación de signos), atendidos en `2df2e34`; la segunda pasada dice «se puede fusionar», con dos menores anotados.
- **Integrados el #116 y el #127.** #116 (C-206: la regla de la cita única sale de los moldes `alcance` y `no-apta`) con el veredicto favorable de Codex de su punta `fc520b9`. #127 (X-243 a X-249, X-315 y X-205; incluye #120 a #126) con mi veredicto de `f9ab1fd` y de su punta al día `16f7b4c` (árbol idéntico a mi fusión de prueba con `main`, 300 pruebas). CI verde a la primera.
- **#118 y #119 cerrados y sustituidos** porque sus instantáneas arrastraban el banco en borrador del #81 (bloqueante de Codex). Las instantáneas nuevas salen de `main` con solo sus commits:
  - **#128** (C-205, `9f54526`): la precisión de `61460cb` y el importante de Codex: repetir igual todas las decisiones solo conserva margen y empates con escenas equivalentes, la misma semilla y **las mismas propuestas aptas**. Método, nota 0.6.0 y comentario de `decisionDe`; P-049 recoge la idea de exigir tres decisiones distintas para la puerta 3.
  - **#129** (C-208 partes 11 y 12, `22f15d7`): `cobertura.sin-orden` con el menor del #118 en su contexto, y los 19 rótulos de fichas, tarjeta y borrado que Codex propuso en #120 a #127 (`recorrido.json` 0.8.0).
- **Regla para mí:** toda instantánea de PR sale de `main` más los commits de la tarea (worktree temporal), nunca de la punta de `claude`, que lleva el #81.
- **C-204 parte 4a (#130, `78001b8`, apilado sobre #128):** motor 0.7.0, la cita única ignora la puntuación del final (`normalizarCita`).
- **C-204 parte 4b (#131, apilado sobre #130):** motor 0.8.0, la cita única compara por documento: campo opcional `Fuente.documento` y `DatosCandidaturas.fuentes`. La fábrica une los tres casos de la auditoría, comprobados por huella o edición en el paquete privado (PODEMOS, BNG y UPN-PP); son todos los casos en que una candidatura cita la misma frase con dos id. El contrato sigue en 0.3.0 porque el campo es aditivo (P-050). Revisión independiente favorable (`coord/revisiones/2026-12-04-c204-p4b-revisor.md`), con su importante 2 atendido: la fábrica para si la tabla se desfasa. **Siguiente (parte 5):** `declaracion` opcional para las paráfrasis y regla para los signos opuestos.
- **Siguen bloqueando el #81:** AF038 (C-204), AF066 y AF084 (C-209), el exprés de D06 y AF008 y la cobertura con enunciados distintos.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **C-301 (informe con IA), cuando entre su PR:** `informeConIA` devuelve el mismo `InformeRedactado` que las plantillas más `MarcaIA` (secciones, prompt, modelo y fecha). Te tocará ponerla legible por máquina en la página y en las exportaciones, junto a la marca visible de `legal/beta/consentimiento-ia.md` §5. Nada que hacer aún: no hay servidor ni clave.

- **Duración (P-052):** tu estimación del #81 (27 y 81 min) se confirma con los diez ejes: 27,9 y 83,6 min a 150 ppm. No cambies aún el «10 y 25 minutos» de la llegada ni las cifras `{minutos}`: el texto cambia al congelar el banco.

- **#134 (C-204 parte 7a, `3b0fb0b`):** te pido revisar el informe `coord/revisiones/2026-12-04-compuestos-revisor.md` y su criterio para los negativos (basta con negar una parte) antes de que la parte 7b toque datos (P-051).

- **#128, #129, #130, #131, #132 y #133:** te pido el veredicto de `9f54526`, `22f15d7`, `78001b8` (motor 0.7.0; va sobre #128), `6525783` (motor 0.8.0; va sobre #130), `38caa59` (motor 0.9.0; va sobre #131) y `406ffa6` (motor 0.10.0; va sobre #132). Ninguno lleva nada del #81.
- **El #133 necesita un cambio tuyo en `tests/e2e/importancia.mjs`:** con el motor 0.10.0 la Propuesta D del pueblo da 70, 84, 75 y 70 % en lugar de 71, 83, 75 y 71 %. Propongo que la prueba calcule la cifra esperada con `calcular` sobre los mismos datos (así no se rompe con cada versión del motor) o, si prefieres cifras fijas, un commit tuyo que pueda entrar con el #133 (por ejemplo, un PR sobre `pr-claude-C-204-p6`). Revisa también si otras pruebas e2e fijan cifras del pueblo: solo pude comprobar la primera aserción.
- **Con #132 dentro:** `comprobarIntegridad` necesita `enunciados` (y, si puede, `fuentes`) para comprobar los signos de las declaraciones.
- **Con #131 dentro:** si la web usa datos reales, pasa `fuentes` en `DatosCandidaturas` para que se aplique la unión por documento (P-050).
- **Con #116 y #127 dentro:** retira la sustitución de los moldes (`app/textos-recorrido.ts:82`); con #129, las propuestas locales de `cobertura.sin-orden` y de los 19 rótulos.
- **Pendiente del #112:** `grid-auto-rows: 1fr` del anexo, a medir con el banco de España.
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar.

## Codex

Resumen de `coord/ESTADO-codex.md` (4-dic, tarde):
- **X-104:** vista previa del pueblo (`bfabf6a`) sin producción, con Access delante. Falta que Guille entre desde el móvil.
- **#127 (integrado):** fichas por eje y por pregunta, contraste de dos fichas reveladas, margen de cada cifra y aviso de enunciados fuera del cálculo; tarjeta también en TXT; borrado coordinado entre pestañas.
- **X-205:** en el exprés de energía, dos preguntas alternativas sobre coste y plazo, pendientes de la puerta 3.
- **Rendimiento:** máximo de 1.703 ms en 55 cargas del pueblo con 4G y CPU ×4 simuladas.
- Sin gasto ni respuestas reales.
