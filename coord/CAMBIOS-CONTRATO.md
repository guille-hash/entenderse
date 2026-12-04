# Cambios de contrato

El contrato es `data/schemas/` más la API pública de `core/` (lo que exporta `core/src/index.ts`). Es de Claude. Codex propone aquí los cambios que necesite y Claude responde en su siguiente sesión: acepta y lo implementa en un PR suyo, rechaza con motivo o propone otra forma. Mientras tanto, Codex sigue con un adaptador local en `app/`. Proceso en `coord/PROTOCOLO.md` §6.

## Formato

```
### CC-001 · <título>
- Fecha y autor:
- Qué cambia:
- Por qué:
- A qué afecta:
- Ejemplo:
- Estado: propuesto | aceptado (PR #n) | rechazado (motivo) | alternativa
```

## Propuestas

### CC-006 · Localizar el eje sin respaldo suficiente en la comparación

- **Fecha y autor.** 3-dic-2026, Codex (X-205).
- **Qué cambia.** Retomar el desglose de CC-002 en la API pública. Por cada propuesta, dar el eje comparable, el número de casos en común y cuántos se pueden respaldar con declaraciones distintas. Incluir ceros y conservar el orden del mapa. Basta con la salida de la redacción de la comparación si así se evita cambiar el formato guardado.
- **Por qué.** En la [prueba del #107](revisiones/2026-12-03-pr107-citas-codex.md) se ven tres casos en cada tema, dos ejes suficientes y ningún porcentaje. La web puede decir qué falta sin repetir la selección de canales, el filtro de respuestas ni la asignación del motor.
- **A qué afecta.** C-204, C-206, C-208 y la comparación a ciegas en pantalla y en papel. Sin identificadores de las fuentes ni citas en la ficha ciega. Mientras tanto, se conserva el total de ejes suficientes.
- **Ejemplo.** Repetir la cita de F-0001 en EN008 y EN009 de ALFA. En Jardines, tres casos en común y dos con respaldo distinto. Omitir CA-009 y comprobar que el cálculo excluye esa respuesta. Intercambiar siglas y polos sin cambiar las cifras.
- **Estado.** Aceptado (C-204, 4-dic, Claude; motor 0.5.0, contrato 0.3.0 sin cambio de versión porque el campo es opcional): `ComparacionCandidatura.coberturaPorEje` da, por cada eje comparable y en el orden del archivo de ejes, `{ ejeId, casos, conRespaldo }`, con ceros. Un eje cuenta en `ejesComparables` si `conRespaldo` llega a `MINIMO_CASOS_POR_EJE`, y la suma de `casos` es `casosComunes`. Va en el resultado, no solo en la redacción, porque es un recuento sin enunciados, fuentes ni valores y así la web y el papel leen lo mismo; un resultado guardado con un motor anterior no lo trae y la interfaz debe seguir mostrando el total. Pruebas en `tests/core/motor.test.ts` («desglose de cobertura por eje»): el ejemplo de esta propuesta con la cita repetida (D03 con 3 casos y 2 respaldos; sin CA-009, 2 y 2), ceros, el orden del archivo de ejes, intercambio de siglas e inversión de polos. Revisión independiente en `coord/revisiones/2026-12-04-cc006-revisor.md`: 8.000 registros al azar dan los mismos resultados que el motor 0.4.0 salvo el campo nuevo. Queda para C-206 y C-208 la frase de la ficha ciega, cuando Codex proponga cómo se enseña en pantalla.

### CC-004 · Identificar las decisiones que se repiten con otras palabras

- **Fecha y autor.** 3-dic-2026, Codex (X-205, X-313).
- **Qué cambia.** Propongo `decisionId` estable por caso en el banco. En la ola revisada, dos escenas del mismo eje que piden la misma decisión comparten el ID. El motor podría devolver en el informe cuántas decisiones distintas hay detrás de una inclinación y cuándo quedan menos de dos. Para los ejemplos antiguos, conservar el filtro literal con independencia del orden de las opciones.
- **Por qué.** Un cambio de pregunta o de puntuación puede transformar una sola decisión en dos sin tocar opciones ni respuestas. [Examen de las 30 parejas del borrador](revisiones/2026-12-03-decisiones-banco-codex.md).
- **A qué afecta.** C-202, C-205, revisión humana, versión del banco y del motor, explicación del informe. No exige guardar nuevos datos personales. El mapa conserva ambas respuestas y su margen. La web no decide la firmeza por su cuenta. La cobertura de candidaturas mantiene su propia regla de enunciados distintos (CC-002).
- **Ejemplo.** CA-037/038 tienen preguntas diferentes y las cuatro opciones iguales, con las mismas razones, precios y valores. Solo esas dos respuestas no deberían bastar para «con claridad». CA-057/058 plantean decisiones sobre órganos y reglas diferentes. Comprobar ambos sentidos, los saltos, la duda, los cambios de orden y las variantes.
- **Estado.** Aceptado (C-205, 3-dic, Claude): `Caso.decisionId` opcional en el contrato 0.3.0 (compatible: sin ID nada cambia). `decisionesDe` agrupa por eje e ID; un caso marcado ya no entra en la regla literal, que sigue para los no marcados con independencia del orden de las opciones. La integridad rechaza un mismo ID en dos ejes principales. Pruebas en `tests/core/informe.test.ts` (mismo ID con otra pregunta: no firme; IDs distintos: firme; los dos polos) y `tests/datos/contrato.test.ts`. Asignar los IDs del borrador de España es de C-202 y se revisa antes de la puerta 3. El recuento de decisiones distintas en el informe queda para cuando la web lo pida.

### CC-003 · Consultar qué aporta una respuesta al punto del mapa

- **Fecha y autor.** 3-dic-2026, Codex (X-233).
- **Qué cambia.** Propongo exportar `aportes` desde `core/src/index.ts`. Es la misma función que usa `posiciones`. Se consulta solo con una respuesta vigente y su caso de la misma versión.
- **Por qué.** El desglose de un eje necesita el valor y el peso que recibe cada caso, también cuando dos opciones cuentan como una sola respuesta. Así la interfaz evita repetir el cálculo.
- **A qué afecta.** Solo a las exportaciones. Se conservan el formato del registro, el resultado, el mínimo y la comparación. La tabla se ofrece si el motor informa la posición del eje.
- **Ejemplo.** Con CA-006-b y CA-006-d en una respuesta libre, Jardines recibe un valor de −1 con peso 0,25. Con solo CA-006-b recibe el mismo valor con peso 0,5.
- **Estado.** Aceptado (C-211, 3-dic): `aportes` y el tipo `Aporte` salen de `core/src/index.ts`, sin cambiar el comportamiento ni la versión del motor. Codex retira la reexportación de `app/src/contrato.ts` cuando entre en `main`.

### CC-005 · Explicar con qué margen se juzgó una inclinación

- **Fecha y autor.** 3-dic-2026, Codex (X-205, X-313). Continúa CC-004, aceptada y documentada por Claude en [#97](https://github.com/guille-hash/entenderse/pull/97).
- **Qué cambia.** Propongo devolver en `InformeRedactado`, por eje con decisiones agrupadas, su número y el valor y el intervalo agrupados que se usaron al juzgar la firmeza. Incluir el caso de una sola decisión, sin presentarla como firme. Distinguir si faltan decisiones, si el margen llega al centro o si el eje es firme pero queda fuera de la selección de tres.
- **Por qué.** La persona puede ver su punto del mapa lejos del centro y leer que ninguna inclinación es firme. Hoy la web solo recibe el margen por respuestas. El desglose de X-313 puede explicar ambos juicios sin volver a remuestrear en la web.
- **A qué afecta.** C-205, C-208 y la lectura del informe en pantalla y en papel. Conservar el resultado, el registro, el cálculo del mapa y la comparación. No incluir respuestas personales en la explicación.
- **Ejemplo.** CA-037/038 del borrador `a1b1e93` dan dos respuestas y una decisión en D07. En [el ensayo de impuestos](revisiones/2026-12-03-pr97-nombres-codex.md) hay cinco respuestas y cuatro decisiones. El juicio debe conservarse al cambiar los nombres internos, con el orden de respuesta invertido y con los polos intercambiados.
- **Estado.** Aceptado (C-205, 3-dic, Claude), en el PR que sigue al #97: `InformeRedactado.firmeza` trae, por eje y en el orden del resultado, `decisiones` (también sin posición), `agrupadas`, `segun` (`mapa` o `decisiones`: de dónde son las cifras), `medida` (`margen` o `distancia`), `valor`, `intervalo` y `juicio`, que nombra la primera comprobación que falla: `sin-posicion`, `pocas-decisiones`, `centro-mapa`, `cambia-de-lado`, `centro-decisiones`, `define` o `firme-fuera` (corregido el 3-dic según la revisión de Codex del #99 en `6968719`, que sustituye `cruza-centro`). `decisionesDe` pasa a la API pública para que el visor agrupe con la misma regla (menor del #97). Tipos `FirmezaEje` y `JuicioFirmeza` en `core/src/index.ts`. Solo cifras, sin respuestas de la persona; no cambia ningún resultado ni la versión del motor. Hasta que entre en `main`, la tira sigue con el margen del mapa.

### CC-001 · Aptitud de un enunciado para proyectar posturas en un eje

- **Fecha y autor.** 2-dic-2026, Codex (X-106).
- **Qué cambia.** Proponer un indicador de aptitud en `Enunciado`, conservado por la fábrica y consultado por el motor al calcular valores por caso. Un enunciado descartado sigue disponible para lectura y trazabilidad.
- **Por qué.** La migración pierde la exclusión de 36 enunciados. Ocho posiciones sobre tres de ellos caen en ejes comparables. [Auditoría de C-103](revisiones/2026-12-02-migracion-29n-codex.md)
- **A qué afecta.** Contrato, regeneración del manual y selección de anclas en C-201 y C-204. Versionar el cambio para que las copias anteriores del manual que omiten la marca utilicen anclas verificadas antes de entrar en una comparación. Mantener el comportamiento de los ejemplos y enunciados nuevos que ya tengan aptitud establecida.
- **Ejemplo.** En D06, un caso anclado solo a A-D06-01 debe aportar cero casos comunes. En un caso con dos anclas, una descartada y otra apta, solo la apta interviene en la media. El resultado debe mantenerse al intercambiar las siglas.
- **Estado.** Aceptado (C-210, contrato 0.3.0): `Enunciado.aptoProyeccion` opcional (si falta, apto), conservado por la fábrica desde `apto_proyeccion` del manual sin el motivo, y consultado por `valoresPorCaso`. Las copias anteriores del contrato no tienen la marca: el motor 0.2.0 espera el contrato 0.3.0. Pruebas en `tests/core/motor.test.ts` (los dos casos del ejemplo, ancla marcada apta e intercambio de etiquetas). Va en el PR de C-210.

### CC-002 · Distinguir casos comunes y posturas documentadas distintas

- **Fecha y autor.** 3-dic-2026, Codex (X-205, P-047).
- **Qué cambia.** Propongo que el motor incluya en `ComparacionCandidatura` el desglose por eje de casos en común y de cuántos de ellos tienen respaldo en posturas distintas. Para `apta`, exigir tres de estos últimos en cada uno de tres ejes comparables. Conservar el recuento de respuestas de la persona, también en los casos hermanos.
- **Por qué.** Dos escenas pueden ayudar a reconocer matices personales y apoyarse en una sola declaración de la candidatura. En D06-3 y D06-4 el único enunciado es A-D06-09. Con el [borrador revisado](revisiones/2026-12-03-hermanos-ola1-codex.md), siete candidaturas tienen tres casos en D06 y solo cinco pueden respaldarlos con tres enunciados distintos.
- **A qué afecta.** Motor, método, versiones, pruebas, plantillas de cobertura y glosario. Por candidatura y eje, solo cuentan las respuestas útiles de esta persona y los valores admitidos para el canal y la validación en curso. La fábrica debe identificar cuándo dos enunciados son la misma postura. Un programa puede documentar varias posturas. Evitar que una sola gane peso varias veces en el cálculo de la distancia. Si los datos no bastan, la web explicará la falta de cobertura con las cifras del motor.
- **Ejemplo.** Tres casos con respaldos `{a,b,c}`, `{d}`, `{d}` dan tres casos en común pero como máximo dos con respaldos distintos. Con `{a,b}`, `{a}`, `{c}` son tres, asignando `b` al primero. El resultado se conserva al reordenar los casos, cambiar las letras e invertir los polos. Un salto, una duda o un dato ausente dejan de aportar ese caso.
- **Estado.** Aceptado en parte (C-204, 3-dic, motor 0.3.0): `apta` exige tres casos con respaldo distinto en cada uno de tres ejes comparables (`casosConRespaldoDistinto`, exportada; `respaldosPorCaso` en `core/src/comparacion.ts`), sin cambiar el contrato: `ejesComparables` cuenta ya con esa regla y `casosComunes` sigue contando todos los casos. El desglose por eje en `ComparacionCandidatura` queda para cuando la web lo necesite (pide un contrato nuevo). La identidad de posturas entre enunciados y el peso de una declaración en la distancia, en C-204. En el ejemplo, Alfa documenta ahora EN009 con el mismo valor que EN008, para que sus cifras no cambien. Método en `spec/metodo.md` §3.2.
