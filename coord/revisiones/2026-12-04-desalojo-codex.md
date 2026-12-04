# X-205 · Quién decide un desalojo y qué significa el plazo

**Antes de la puerta 3, dejaría CA-035 y CA-036 fuera de la comparación.** En las dos, **b y c permiten que un juez adelante la salida**, pero puntúan hacia polos opuestos. La b lo plantea como regla y la c lo deja a criterio del juez. A-D06-12 pregunta si se debe permitir el desalojo cautelar. El acuerdo con ese enunciado y el desacuerdo con la actuación policial sin juez de AF008 son compatibles tanto con b como con c. Esa combinación produce un cero para dos listas. Ninguna de las dos opciones vale cero.

## Las escenas cambian una condición relevante

CA-035 presenta una segunda vivienda y no indica cuándo entraron los ocupantes. CA-036 presenta un piso vacío en el que la familia lleva meses. Si una persona exige garantías distintas según el uso de la vivienda, puede contestar distinto por razones coherentes. Ambas respuestas se agrupan como una sola decisión en la comparación y en el informe.

Sobre la duda pendiente en la nota de CA-035, [Interior, 17 de septiembre de 2020](https://www.interior.gob.es/opencms/es/detalle/articulo/Interior-dota-a-las-Fuerzas-de-Seguridad-del-Estado-de-un-protocolo-de-actuacion-que-mejora-su-respuesta-ante-las-ocupaciones/), describe la intervención sin medida judicial previa en caso de delito flagrante, también en una segunda residencia. La [Instrucción 1/2020 de la Fiscalía, §2](https://www.boe.es/buscar/doc.php?id=BOE-A-2020-11243), atiende al uso del inmueble para la vida privada. **Volver después de un mes no fecha la entrada.** Ninguna de las escenas establece que se detectara al producirse. Los documentos aclaran el supuesto que falta en la pregunta. La vigencia y la aplicación a cada escena quedan para revisión jurídica.

## Las cinco listas con valor en las dos escenas

Consulta del 4 de diciembre de 2026. Se contrastan los pasajes usados en la matriz con los programas del 29-N. De las 13 listas de referencia, las otras ocho carecen de valor declarado en ambas anclas. No se les atribuye ninguna postura. Las cifras que siguen son plazos propuestos.

| Lista y pasaje | Qué distingue el texto | Qué no deducir |
| --- | --- | --- |
| [JUNTS, p. 17, medidas 1.1–1.2](https://www.tualcentre.cat/app/uploads/2026/11/PROGRAMA-ELECTORAL_JUNTS_29N.pdf#page=17) | Juicio inmediato con plazo máximo de 48 horas y, en el párrafo siguiente, actuación policial inmediata si se detecta la entrada al producirse. | La cita de F0008 termina en la primera medida. Dos supuestos diferentes no justifican el punto medio de AF008 en ambas escenas. |
| [PP, medida 157](https://www.pp.es/wp-content/uploads/2026/11/LA-RECONSTRUCCION-NACIONAL-1.pdf#page=55) | Recuperación en 48 horas por orden judicial. | La mención de un juez no precisa por sí sola si decide antes de sentencia ni cuándo es obligatorio que lo haga. |
| [PSOE, pp. 100–101, medida 438](https://www.psoe.es/media-content/2026/11/PROGRAMAPSOE29N26-1.pdf#page=100) | Plazo de 48 horas y, en la página siguiente, recursos para los juzgados de guardia. | El pasaje sobre el plazo de F0080 no concreta la medida cautelar ni excluye expresamente toda excepción policial. |
| [UPN-PP, compromisos de vivienda](https://upn-pp.es/#compromisos) | Plazo de 48 horas. F0040 y SIN-POS-5C3A183CD175 remiten al mismo compromiso. | El plazo no identifica a quien decide. Tampoco procede importar la medida de otra lista. |
| [VOX, p. 24, medida 31](https://www.voxespana.es/wp-content/uploads/2026/11/Programa-completo-A5-1.pdf#page=24) | Plazo inferior a 24 horas. | La medida no especifica quién autoriza la salida ni si precede a la sentencia. |

**Una pista más precisa para C-204.** La [proposición del Grupo Popular 122/000254, 13 de febrero de 2026, art. 5, p. 9](https://www.congreso.es/public_oficiales/L15/CONG/BOCG/B/BOCG-15-B-304-1.PDF#page=9) propone una medida cautelar judicial para la usurpación. Da 24 horas desde el requerimiento para salir voluntariamente o acreditar el título. Prevé después una orden del juez y menciona a menores y personas vulnerables. Ilustra por qué hay que anotar **desde cuándo se cuenta el plazo, para hacer qué y quién decide**. Conservarla como iniciativa de su grupo y fecha, separada del programa y de cualquier voto. No extrapolarla a la segunda residencia ni presentarla como ley vigente.

## Sensibilidad al retirar enunciados

Sobre [el borrador](https://github.com/guille-hash/entenderse/blob/8821308734d0aeb619b44ebb65c4d14a4b2fe94d/content/casos/borrador/ola1-D06.json), los [enunciados](https://github.com/guille-hash/entenderse/blob/8821308734d0aeb619b44ebb65c4d14a4b2fe94d/data/enunciados.json) y las [posiciones](https://github.com/guille-hash/entenderse/blob/8821308734d0aeb619b44ebb65c4d14a4b2fe94d/data/posiciones.json) de `8821308`. Motor 0.6.0, solo declaraciones, también las pendientes. Cada celda cuenta listas. Los valores de ambas escenas coinciden lista a lista.

| Enunciados usados para el desalojo | Con valor por escena | De ellas, valor cero | Alcanzan el mínimo en D06 si se contestan los seis casos |
| --- | ---: | ---: | ---: |
| Ambos | 5 | 3 | 4 |
| Solo A-D06-12 | 4 | 0 | 2 |
| Solo AF008 | 5 | 1 | 3 |
| Ninguno | 0 | 0 | 1 |

En las cuatro variantes ninguna lista alcanza el mínimo en los tres ejes, porque [D07 sigue sin cobertura suficiente](2026-12-04-anclas-parciales-codex.md). Para repetir la tabla, ejecutar [`node coord/revisiones/anclas-parciales-codex.mjs`](anclas-parciales-codex.mjs). El control permuta las listas e invierte el orden de los enunciados. Al intercambiar las dos citas de 48 horas de F0080 y SIN-POS-5C3A183CD175, sigue faltando la condición de AF008 en ambas. En la matriz ese enunciado tiene signos opuestos.

## Propuesta para C-202 y C-209

Fijar el mismo uso de la vivienda, tiempo transcurrido, situación familiar y documentación en las dos escenas. Cambiar solo el punto de vista. Si la decisión es **cuándo puede ordenar el juez la salida**, mantener al juez en todas las opciones y pedir fuentes que distingan una regla obligatoria de una facultad. Preguntar aparte por la intervención sin juez. Si las fuentes solo acreditan el plazo, dejar ausente el valor sobre quién decide, en los dos sentidos.

La huella SHA-256 del PDF de JUNTS empieza por `cde2c5f3f30b` y coincide con F0008. Para PP, PSOE, VOX y el Congreso pude leer el texto indexado de los PDF oficiales, sin verificar sus huellas. La numeración del PP varía entre ediciones. UPN-PP es una página web. La revisión se limita a esos pasajes. No cambia las posiciones ni valida la matriz.
