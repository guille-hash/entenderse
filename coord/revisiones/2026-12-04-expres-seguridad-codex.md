# Seguridad y libertades · qué puede decir el exprés

**X-205 · 4 de diciembre de 2026 · para C-202, C-204 y C-209.** Recomiendo mantener D06 en borrador. Las seis selecciones que respetan el equilibrio de la rejilla pueden atribuir una inclinación firme sobre vigilancia sin preguntar por ella. Cambiar las dos marcas «Exprés» o quitar las posturas de las candidaturas deja intacto ese problema en el mapa y el informe personal.

## Un ejemplo para la puerta 3

1. En CA-031 una persona quiere endurecer las penas solo a quien cause daños o agreda. En CA-034 quiere mantener la pena larga con la revisión que describe el caso. En ambas elige **b**.
2. El informe dice «Te inclinas hacia “Más margen para vigilar e investigar”». Con **d** en ambas dice «Te inclinas hacia “Más límites para vigilar e investigar”». En los dos casos el eje aparece en «Lo que te define».
3. Ahora la primera persona contesta también a los otros cuatro casos. Quiere prohibir las pelotas de goma en las protestas, mantiene la misma pena y pide esperar a la sentencia en las dos escenas de vivienda. Sin cambiar ninguna decisión repetida, el punto pasa de −1 a +0,5 y deja de destacarse. Sigue sin saberse qué opina sobre la vigilancia.

Las letras son los sufijos de las opciones del [borrador del #81](https://github.com/guille-hash/entenderse/blob/a1b1e9369dcb002ab31b11d9150e6cffe6d6df0b/content/casos/borrador/ola1-D06.json). El visor sortea su orden. Al comparar las cuatro decisiones con los [polos de D06](https://github.com/guille-hash/entenderse/blob/8821308734d0aeb619b44ebb65c4d14a4b2fe94d/data/ejes.json#L153-L169), el problema está en el alcance de las palabras «vigilar e investigar». El cambio de punto al añadir información es esperable.

## Las seis selecciones posibles

De 15 pares, seis cumplen la [regla de la rejilla](https://github.com/guille-hash/entenderse/blob/8821308734d0aeb619b44ebb65c4d14a4b2fe94d/content/casos/rejilla-ola1.md) de escenas de parejas distintas que favorezcan polos opuestos. Todas pasan el comprobador de 60 casos y 20 exprés. **En cada selección, 8 de 16 combinaciones de respuestas cerradas dan firmeza, cuatro hacia cada polo.** El resultado es simétrico al invertir signos, etiquetas y orden de opciones. La simetría no acredita que una pregunta sobre penas mida la vigilancia.

Si se contesta igual a CA-033/034 y a CA-035/036, quedan 256 maneras de responder a las seis escenas. En 128 el eje era firme con las dos del exprés. La tabla sigue esas 128 al añadir las otras cuatro.

| Casos CA del exprés | Decisiones | Pierden firmeza | De ellas, pasan al otro lado |
| --- | --- | ---: | ---: |
| **031 y 034 · actual** | Sanciones en protestas y pena larga | 94 | 12 |
| 031 y 036 | Sanciones en protestas y desalojo | 94 | 12 |
| 032 y 033 | Medios policiales en protestas y pena larga | 94 | 12 |
| 032 y 035 | Medios policiales en protestas y desalojo | 94 | 12 |
| 033 y 036 | Pena larga y desalojo | 92 | 0 |
| 034 y 035 | Pena larga y desalojo | 92 | 0 |

En las dos últimas filas se repiten **las dos decisiones seleccionadas** al completar el eje. En las demás se repite solo una. El mapa cuenta las seis respuestas. Si se permiten respuestas distintas a los hermanos, hay 4.096 perfiles por fila y 2.048 parten de una inclinación firme. De esos, 302 cruzan el centro en cada fila. En ningún ensayo la inclinación opuesta llega a ser firme. Son recuentos exhaustivos de opciones, sin estimar frecuencias en personas ni fiabilidad.

## Propuesta para el banco

- **Conservar los polos actuales.** Probar dos decisiones explícitas en situaciones hipotéticas. Una sobre permitir la identificación facial en directo en un espacio público. Otra sobre cuánto tiempo conservar datos de comunicaciones para investigar un delito. Mantener fijos la finalidad, quién autoriza y las garantías, y distinguir los datos sobre una comunicación de su contenido. Para cada decisión, escribir dos escenas con la misma pregunta y las mismas opciones desde perspectivas distintas. Elegir una de cada pareja para el exprés. Revisar premisas y lenguaje antes de probarlas.
- **Conservar las preguntas actuales sobre penas.** Llevarlas a una lectura específica sobre sanciones. Revisar las opciones mixtas de CA-031 y los [desalojos](2026-12-04-desalojo-codex.md). Ampliar el eje exige revisar su definición, polos y fiabilidad con el politólogo. Llamarlo «personal» solo lo retiraría de la comparación.
- **Mientras tanto.** Omitir las seis escenas deja 54 casos y 18 exprés. El comprobador aún exige cuatro y dos en D06. No retirar el eje de los mínimos ni activar el banco para salvar ese control.

**Límite de la primera propuesta.** Dos enunciados distintos no pueden aportar los tres respaldos exigidos para comparar. En la [matriz pública](https://github.com/guille-hash/entenderse/blob/8821308734d0aeb619b44ebb65c4d14a4b2fe94d/data/posiciones.json), entre las 13 listas de referencia, A-D06-10 (plazo) y A-D06-08 (asistencia letrada) no tienen posturas. A-D06-07 (prohibición del reconocimiento facial en directo) tiene una síntesis pendiente. En el [programa de BNG, p. 77](https://www.bng.gal/media/bnggaliza/files/2026/11/03/26_bng_xerais_documentos_programa_electoral.pdf#page=77), se piden límites estrictos al reconocimiento facial y se prohíben otros usos. El párrafo no concreta si se prohibiría todo reconocimiento en directo. Coincide en la [otra edición, p. 77](https://xerais2026.bng.gal/wp-content/uploads/2026/11/bng-xerais-2026-programa-electoral.pdf#page=77). Texto consultado el 4 de diciembre. No se ha asignado ninguna postura.

## Repetir la prueba

Desde la raíz, ejecutar [`node coord/revisiones/expres-seguridad-codex.mjs`](expres-seguridad-codex.mjs) con el código del motor 0.6.0 de [`8821308`](https://github.com/guille-hash/entenderse/tree/8821308734d0aeb619b44ebb65c4d14a4b2fe94d). El borrador es el mismo que en `a1b1e93`. Se responde solo a D06 con opciones únicas, sin pesos personales y con semilla, nivel y remuestreos por defecto. Ninguna de las 240 opciones tiene valor secundario. Los recuentos de firmeza corresponden a ese eje aislado. Con más ejes firmes, el informe puede destacar otros.
