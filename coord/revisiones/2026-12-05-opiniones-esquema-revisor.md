# Revisión independiente · C-303 parte 1a · esquema `opiniones` (commit `009e9dd`)

Fecha: 5-dic-2026. Revisor: subagente independiente (no vio el trabajo antes). Alcance: `data/schemas/contrato.ts` (`Opinion`, `CategoriaOpinion`, `DistribucionGrupo`), `data/schemas/integridad.ts`, `data/ejemplo/opiniones.json`, `data/ejemplo/fuentes.json`, `spec/metodo.md` §9, `spec/contrato-datos.md`, `tests/datos/opiniones.test.ts`. Contexto leído: `spec/producto-v2.md` §6.5, `spec/metodo.md` §3.1, `fuentes/investigacion/2026-12-05-empatia-cobertura.md`, P-050 y P-054 de `coord/PREGUNTAS.md`.

`npx vitest run tests/datos`: 2 archivos, 32 pruebas en verde.

## Resumen

El esquema es limpio, aditivo y bien probado en lo que cubre: dos polos obligatorios, una proporción por categoría, suma ±0,02, sin repetidos, tamaño efectivo ≤ base, y en la integridad eje, fuente de tipo estudio, casos del mismo eje y candidaturas. La prueba de inversión de signos es un buen control de simetría. Pero faltan campos que las reglas de §9 necesitan para aplicarse sin rellenar a mano más adelante (base efectiva cuando se pondera, ámbito de la muestra, tipo de base, denominador con o sin «no sabe», etiqueta original del electorado), y hay una contradicción entre §9.2 y P-054 que cambia el ejercicio para los electorados pequeños.

## 1. Lo que el esquema deja pasar y no debería (o al revés)

### 1.1 Importante · Ponderada sin tamaño efectivo
`ponderada: true` admite `baseEfectiva` ausente. Escenario: se carga una pregunta del CIS ponderada sin calcular el Kish; el margen de §9.4 se calcula con `baseSinPonderar` (412 en vez de 350) y sale más estrecho de lo real, con lo que se señalan como «error de la persona» diferencias que no lo son. Al revés, `ponderada: false` admite `baseEfectiva` (p. ej. 300 con base 412), que no tiene sentido. Propuesta: en el `superRefine`, `ponderada ⇒ baseEfectiva` en todos los grupos y `!ponderada ⇒ baseEfectiva` ausente (o igual a la base). Si el estudio solo publica tablas ponderadas sin microdatos y no hay forma de obtener el Kish, que se pueda guardar con un marcador explícito que el motor lea como «no se enseña margen → no se usa», no con un hueco.

### 1.2 Importante · Bases ponderadas publicadas tomadas por casos
La investigación cuenta 24 bases del paquete del 29-N que son «base ponderada publicada», no casos. `baseSinPonderar: entero(1)` no distingue: quien importe ese CSV puede poner la base ponderada (un número entero plausible) y el grupo pasará el umbral de 100 sin tener 100 entrevistas. Propuesta: un campo `tipoBase: 'sin-ponderar' | 'ponderada-publicada'` (o `baseSinPonderar` nulable con `basePonderadaPublicada` aparte), y que el umbral de §9.2 solo lea la sin ponderar.

### 1.3 Importante · Denominador con o sin «no sabe»
Nada obliga a que haya una categoría con `sentido: null`. Escenario: el estudio A publica porcentajes sobre todos los entrevistados (con NS/NC) y el estudio B sobre quienes se pronuncian; los dos validan (suman 1). §9.5 pide el mismo resumen para todos («hacia cada polo, en medio y sin pronunciarse»): con B no hay «sin pronunciarse» y las proporciones hacia los polos salen infladas respecto a A, y `baseSinPonderar` deja de ser el tamaño del grupo para pasar a ser el de los que contestan. Propuesta: o exigir al menos una categoría `null`, o un campo `denominador: 'todos' | 'se-pronuncian'` y que el motor solo compare lo comparable (y que el umbral se aplique sobre la base que corresponde al denominador).

### 1.4 Menor · Un solo electorado por opinión
`grupos: min(1)` deja pasar una opinión con un único electorado. Es justo el escenario que §9.2 prohíbe («nunca se rellena con otro estudio para un solo electorado»): un estudio B con solo DELTA para completar el tema. Propuesta: `min(2)` en el esquema y, en la integridad o en el motor, que un caso de un ejercicio use una sola opinión `decision` por tipo de electorado (ver 2.5).

### 1.5 Menor · Casos repetidos o de decisiones distintas
`casos` admite `['CA-001', 'CA-001']` y admite dos casos del mismo eje que piden decisiones distintas (por ejemplo CA-001 y CA-003, uno sobre el horario de la biblioteca y otro sobre abrir en domingo). Con `mide: decision` eso afirma que una pregunta mide dos decisiones. Propuesta: sin repetidos en el esquema y, en la integridad, que los casos sean el mismo, hermanos (`hermanoId`) o compartan `decisionId`, como dice la propia descripción («un caso y su hermano»).

### 1.6 Menor · Datos del estudio repetidos en cada opinión
`campo`, `ponderada`, `tipoGrupo`, `licencia` y `numero` viven en cada opinión, no en el estudio. Dos opiniones de la misma `fuenteId` y `numero` pueden decir fechas de campo o licencias distintas sin que nada salte. Propuesta: comprobar en la integridad que las opiniones con la misma fuente y número coinciden en campo y licencia (o sacar el estudio a un bloque propio del archivo).

### 1.7 Menor · Fechas sin acotar
`campo.hasta` puede ser posterior a `meta.fecha` o a la `fechaConsulta` de la fuente (una encuesta del futuro). Comprobación barata en la integridad.

## 2. Lo que falta para aplicar §9 sin inventar datos después

### 2.1 Importante · Ámbito territorial y población de la muestra
No hay campo para el ámbito (nacional, una comunidad) ni la población (residentes de 18 y más, con derecho a voto…). La investigación ya ve que los electorados autonómicos quedan fuera con encuestas nacionales y que hay que decirlo con la misma frase. Escenario: para alcanzar 100 casos de una candidatura autonómica se carga un estudio autonómico; su electorado se mide solo entre residentes de esa comunidad y los demás en toda España, y la página los compara como iguales. Sin el campo, ni la integridad ni el motor pueden detectarlo ni generar la frase. Propuesta: `estudio.ambito` (código: `es` o código de comunidad) y `estudio.poblacion` (texto corto), y una regla en §9: no se mezclan ámbitos en un ejercicio.

### 2.2 Importante · Variable y etiqueta original del electorado
`candidaturaId` es una traducción ya hecha. Escenario: en recuerdo de 2023 una coalición que en 2026 concurre por separado; el estudio da un solo grupo y se asigna a una de las candidaturas de 2026, de modo que el electorado de una candidatura queda definido por una coalición más amplia y el de otra no. Para revisarlo (y para la página de método) hace falta guardar la variable usada (p. ej. el nombre de la variable de recuerdo en los microdatos) y la etiqueta o el código del grupo en el estudio. Propuesta: `tipoGrupo` acompañado de `estudio.variableGrupo` y, por grupo, `etiquetaEstudio`. Con esto también se puede comprobar que el mismo grupo del estudio no se ha asignado a dos candidaturas.

### 2.3 Importante · Contradicción entre §9.2 y P-054 sobre quién queda fuera
- §9.2: si un electorado no llega al umbral en un tema, «ese tema no se usa **para él**».
- P-054 (1): «un tema que no lo cumpla para **todos** los electorados que se enseñan no entra en el ejercicio».
- La investigación (punto 2): «ese tema no se usa para nadie o se dice para todos que falta».

Con la redacción de §9.2, un electorado pequeño (DELTA, 97 casos en los dos ejemplos) aparece en menos temas que los grandes, y su corrección se apoya en otro conjunto de temas: el ejercicio deja de ser el mismo para todos (§9.5). Hay que elegir una regla y escribirla igual en los tres sitios. La de P-054 es la simétrica.

### 2.4 Menor · Escala y orden de las respuestas
Para las preguntas de escala (0-10, 1-7) el esquema obliga a colapsar cada punto en −1/0/+1, lo cual vale para el resumen de §9.5, pero no guarda la escala ni dice que el orden del array sea el del cuestionario. Escenario: una escala 1-10 sin punto medio exacto; quien codifica decide si el 5 y el 6 son «en medio» o hacia un polo, y esa decisión (que mueve el resultado) no queda registrada. Propuesta: `pregunta.escala` opcional (tipo y extremos, p. ej. `{ tipo: 'numerica', min: 1, max: 10 }`) y que `contrato-datos.md` diga que el orden de `categorias` es el del cuestionario.

### 2.5 Menor · Varias opiniones para el mismo caso
Nada impide dos opiniones `decision` del mismo caso, mismo `tipoGrupo` y estudios distintos. Puede ser legítimo (dos barómetros), pero §9.2 y §9.3 piden que el ejercicio elija una sola fuente por caso para todos los electorados. Falta la regla de selección (la más reciente con todos los electorados que se enseñan sobre el umbral, por ejemplo) escrita en §9 antes de que la implemente el motor.

### 2.6 Menor · Licencia sin fuente ni fecha
`licencia.referencia` es texto libre. Las reglas del proyecto piden fuente abierta y fecha de consulta para los hechos actuales. Propuesta: `licencia.fuenteId` o `url` y `fechaConsulta`, y que con `pendiente` el motor o el `check` impidan exportar cifras (hoy la regla 6 de §9 no la comprueba nada; aceptable mientras el motor no exista, pero conviene una prueba cuando exista).

### 2.7 Menor · Validación de `sentido` y `mide`
Las dos decisiones de juicio que más mueven el resultado son el `sentido` de cada respuesta y si la pregunta `mide` la decisión. La `procedencia` cubre la opinión entera; convendría decir en §9 que se validan como las citas de §3.1: leyendo la pregunta con las candidaturas ocultas y aplicando el mismo criterio en los dos sentidos.

## 3. Asimetrías

- **3.1 Importante (ya contada en 2.3):** con §9.2 tal como está, los electorados pequeños reciben otro conjunto de temas.
- **3.2 Menor · Ejemplos con el acuerdo siempre hacia +2:** en las dos opiniones de ejemplo «De acuerdo» tiene `sentido: 1`. La prueba de inversión cubre el esquema, pero un ejemplo con el acuerdo hacia −2 ejercitaría el caso que más se equivoca a mano y evitaría que se copie la costumbre «acuerdo = +».
- **3.3 Menor · El ejemplo `decision` no mide la decisión del caso:** OP-0001 se marca `mide: decision` para CA-001 y CA-002, cuyas opciones van de abrir por la mañana (−2) a abrir hasta medianoche (+2). La pregunta («¿fijar un horario común para todos los turnos?») no ordena mañana contra tarde: es exactamente una pregunta del mismo tema. Son datos inventados, pero el ejemplo enseña lo contrario de la regla 1. Cambiar el texto a algo como «¿Debería la biblioteca abrir por la tarde aunque cierre por la mañana?».
- **3.4 Menor · El mismo electorado siempre fuera:** en los dos ejemplos es DELTA quien queda bajo 100. Para las pruebas del motor futuras convendrá que el excluido cambie entre preguntas.
- **3.5 Menor · `tipoGrupo` con años fijos:** `recuerdo-2023`, `intencion-2026`, `simpatia-2026`. No es asimétrico entre candidaturas, pero tras la próxima convocatoria obliga a tocar el contrato y deja sin representar el archivo del paquete que mezcla recuerdo e intención (§6.5): quien lo importe tendrá que etiquetar como uno de los dos lo que es mixto. Valorar `tipoGrupo: { tipo: 'recuerdo'|'intencion'|'simpatia', eleccion: '2023-07-23' }`, o al menos un valor `mixto` que el ejercicio rechace.
- Sin asimetrías en el esquema entre polos: la exigencia de los dos polos, la tolerancia y la comprobación de base son simétricas, y la prueba de inversión lo confirma.

## 4. Coherencia con el contrato y calidad de las pruebas

- **Convenciones:** id `OP-####`, `strictObject`, `meta` con descripciones, `Procedencia`, registro en `TipoArchivo` y `ESQUEMA_POR_TIPO`, tipos exportados, `CLAVE` en `contrato.test.ts` y JSON Schema regenerado: coherente con el resto. El cambio de una línea en los demás `*.schema.json` es la enumeración de `TipoArchivo`.
- **Versionado (P-050):** el tipo es aditivo (ningún archivo anterior deja de validar), así que mantener 0.3.0 es coherente con P-050. Ojo: si se aceptan los cambios de 1.1-1.3 antes de que haya datos reales de opiniones, siguen siendo aditivos para el resto del contrato; conviene hacerlos ahora, cuando solo afectan a `data/ejemplo/opiniones.json`.
- **`categoria` en `proporciones`:** `z.string().max(40)` sin la regex del id; no es un agujero (se compara con los ids), pero la regex daría un error más claro.
- **Reglas sin prueba negativa** en `tests/datos/opiniones.test.ts`:
  - campo con `desde > hasta`;
  - `sentido` fuera de {−1, 0, 1, null} (p. ej. 2) y `proporcion` > 1 o < 0;
  - categoría en `proporciones` que no está en `categorias` (solo se prueban la que falta y la repetida, no la desconocida con el mismo número);
  - `casos` vacío y `grupos` vacío;
  - integridad: eje inexistente y fuente inexistente (solo se prueba la fuente que existe y no es estudio);
  - y, si se aceptan, las nuevas de 1.1, 1.3, 1.5 y 1.6.
- La prueba de integridad junta cinco errores en una sola aserción con `toEqual` en orden: está bien como inventario, pero si falla una comprobación el mensaje no dice cuál; aceptable.

## Clasificación

| # | Hallazgo | Gravedad |
| --- | --- | --- |
| 1.1 | Ponderada sin `baseEfectiva` (y no ponderada con ella) | Importante |
| 1.2 | Base ponderada publicada indistinguible de casos | Importante |
| 1.3 | Denominador con o sin NS/NC sin marcar | Importante |
| 2.1 | Falta ámbito y población de la muestra | Importante |
| 2.2 | Falta variable y etiqueta original del electorado | Importante |
| 2.3 / 3.1 | §9.2 contradice P-054 (exclusión por electorado o por tema) | Importante |
| 1.4-1.7, 2.4-2.7, 3.2-3.5, §4 | Resto | Menor |

Ninguno es bloqueante: el esquema no lo usa aún ningún dato real ni el motor, y todo es aditivo. Pero 1.1, 1.2 y 2.3 producen cifras o ejercicios asimétricos en cuanto entren datos reales, y los campos de 1.3, 2.1 y 2.2 son baratos ahora y caros de reconstruir después desde las fuentes.

## Veredicto

**Pide cambios.** Mínimo para fusionar: 1.1 (regla `ponderada ⇔ baseEfectiva` con su prueba), 1.2 (tipo de base), 1.3 (denominador o categoría `null` obligatoria), 2.1 y 2.2 (ámbito, población, variable y etiqueta del grupo, al menos opcionales y documentados) y 2.3 (una sola regla de exclusión en §9.2, P-054 y la investigación). Los menores pueden ir en este PR o en el siguiente.

## Segunda pasada (commit `7b2509d`)

Fecha: 5-dic-2026. `npx vitest run tests/datos`: 36 pruebas en verde.

### Importantes

| # | Estado | Comentario |
| --- | --- | --- |
| 1.1 Ponderada ⇔ `baseEfectiva` | **Cerrado** | Las dos direcciones están en el `superRefine` y tienen su prueba. |
| 1.2 Base ponderada publicada | **Cerrado por documentación** | La descripción del campo y `contrato-datos.md` dicen que solo valen entrevistas reales y que, si el estudio solo publica la base ponderada, la opinión no se registra. No hay marca estructural, pero tampoco hay forma mecánica de comprobarlo: lo debe revisar la validación humana. |
| 1.3 Denominador con o sin NS/NC | **Abierto, con un problema nuevo** | Ahora la categoría `null` es obligatoria, pero el mensaje y la documentación indican ponerla «con proporción 0 si el estudio no la publica». Escenario: el estudio B da los porcentajes sobre quienes se pronuncian (50/20/30) y no publica NS/NC; se registra NS/NC = 0 y el archivo afirma que el 100 % del grupo se pronunció. Entonces las proporciones hacia los polos quedan infladas respecto a un estudio A que sí incluye NS/NC, y se incumple §9.6 («sobre el total de entrevistados del grupo») sin que nada lo detecte. Es un dato inventado y contradice la regla de no inventar cifras. Arreglo de una línea, el mismo criterio que en 1.2: si el estudio no publica NS/NC sobre el total, la opinión no se registra salvo que se recalcule con microdatos. Hay que cambiar el mensaje, la descripción y `contrato-datos.md` (o añadir `denominador` y que el ejercicio rechace `se-pronuncian`). |
| 2.1 Ámbito y población | **Cerrado** | Están `estudio.muestra` (ámbito, territorio y población) y la regla 3 nueva de §9. Queda un menor nuevo: `territorio` es opcional aunque el ámbito sea autonómico o local (debería ser obligatorio en ese caso), y la integridad no comprueba que no se mezclen ámbitos (es regla del ejercicio, aceptable). |
| 2.2 Variable y etiqueta del electorado | **Cerrado** | Están `variableGrupo` y `etiquetaEstudio`. Menor: nada impide que la misma `etiquetaEstudio` se asigne a dos candidaturas en una opinión, que es justo el caso de las coaliciones. |
| 2.3 / 3.1 Exclusión por electorado o por tema | **Cerrado** | §9.2 queda alineado con P-054 y la investigación: hay un solo conjunto de electorados y un tema entra solo si llegan todos. |

### Menores

- **Atendidos:** 1.4 (al menos dos grupos), 1.5 (como mucho dos casos, sin repetir y hermanos en la integridad), 2.4 (`escala`, como texto libre), 2.6 (licencia con `fechaConsulta` y `url` opcional), 3.2 («de acuerdo» hacia −1 en OP-0002) y las pruebas negativas de §4 (campo invertido, sentido 2, proporción 1,2, categoría desconocida, eje y fuente inexistentes, casos que no son hermanos).
- **No atendidos:**
  - 1.6: coherencia del campo y la licencia entre opiniones del mismo estudio;
  - 1.7: campo posterior a `meta.fecha` o a la consulta;
  - 2.5: regla para elegir entre varias opiniones `decision` del mismo caso;
  - 2.7: validación de `sentido` y `mide` con las candidaturas ocultas;
  - 3.4: DELTA sigue siendo siempre el electorado que no llega;
  - 3.5: `tipoGrupo` sigue con los años fijos y sin un valor `mixto`;
  - que el orden de `categorias` sea el del cuestionario sigue sin escribirse en `contrato-datos.md`.
- **3.3 sigue sin resolverse:** OP-0001 cambió de pregunta («horario común para todos o que elija cada persona»), pero sigue marcada `mide: decision` para CA-001 y CA-002, cuyas opciones van de mañana (−2) a tarde y noche (+2). Elegir un horario común o uno individual no ordena mañana contra tarde, y el `sentido` +1 de «común» no corresponde a ningún polo de esos casos. El ejemplo sigue enseñando una pregunta del mismo tema como si midiera la decisión.
- **Menores nuevos:**
  - la comprobación de hermanos solo mira `hermanoId` del primer caso, no los dos sentidos;
  - las pruebas de «un solo grupo», «tres casos», «sentido 2» y «proporción 1,2» solo comprueban que haya algún error, no cuál.

### Veredicto de la segunda pasada

**Pide cambios**, solo por 1.3: la indicación de registrar NS/NC = 0 cuando el estudio no lo publica obliga a inventar un dato y rompe en silencio la simetría del denominador. Corregido eso (el mensaje, la descripción y `contrato-datos.md`; la prueba sigue valiendo), y a ser posible también el ejemplo de 3.3, se puede fusionar con menores.

## Tercera pasada (commit `b773a8f`)

Fecha: 5-dic-2026. `npx vitest run tests/datos`: 37 pruebas en verde.

- **1.3 cerrado.** Si el estudio no publica «no sabe», la opinión no se registra salvo que se recalcule con microdatos. Lo dicen el mensaje, la descripción y `contrato-datos.md`, y §9.6 fija el total del grupo como denominador. Ya no se inventa ningún 0.
- **Menores de la segunda pasada, atendidos:**
  - territorio obligatorio fuera del ámbito estatal;
  - un grupo del estudio por candidatura;
  - hermanos recíprocos;
  - coherencia de campo, muestra y licencia dentro de un estudio (1.6);
  - una opinión por caso, con la regla escrita antes de mirar cifras (2.5, §9.8);
  - validación a ciegas de `mide` y `sentido` (2.7, §9.9);
  - el electorado bajo el umbral cambia entre preguntas (3.4);
  - `tipoGrupo` con tipo, elección y `mixto` (3.5);
  - orden del cuestionario en `categorias`;
  - OP-0001 mide ahora la decisión de CA-001: temprano, media mañana o tarde, con el sentido alineado con −2/+2 (3.3).

  Queda 1.7 (fechas de campo contra la consulta), que el coordinador deja a propósito para cuando haya datos reales.
- **Menores nuevos, no bloquean:**
  - `mixto` solo se excluye en el esquema y en `contrato-datos.md`; §9.4 de `spec/metodo.md` no lo nombra, y conviene añadir «`mixto` no entra nunca».
  - La comprobación de un mismo estudio usa `JSON.stringify`, que depende del orden de las claves, y agrupa por `fuenteId` más `numero ?? ''`. Dos estudios distintos de la misma fuente sin `numero` se tratarían como uno y darían un falso aviso. Basta con exigir `numero` cuando una fuente tiene varias opiniones, o comparar campo a campo.
  - §9.8 no dice qué fecha del campo cuenta como «más reciente» (`hasta`, previsiblemente).
  - La prueba de «un solo grupo» busca el texto del mensaje de Zod (`>=2|2 items`), que puede cambiar al actualizar Zod; es mejor comprobar la ruta del error (`grupos`).

### Veredicto de la tercera pasada

**Se puede fusionar con menores.** Los importantes están cerrados y los cuatro menores nuevos pueden ir en este PR o en el siguiente.
