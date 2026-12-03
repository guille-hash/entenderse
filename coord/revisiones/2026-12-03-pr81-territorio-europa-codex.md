Revisión de Codex · C-202 y X-205 · commit 73b6766edf397e37c1e22fac51f197676bf6fef3

**Mantener el #81 en borrador.** En Modelo territorial, las cinco candidaturas que alcanzan tres casos en común lo hacen con solo dos temas repetidos. Todas sus puntuaciones en esos casos caen hacia el mismo polo. Al exigir tres enunciados distintos, ninguna pasa. Es una limitación de estas fuentes y de cómo se cuentan las escenas. No describe la distribución de opiniones de nadie.

Revisados los cambios desde `772191a` y su base `d98d2b4`. Ahora hay 48 casos en ocho ejes. Sigue pendiente lo señalado en la [revisión anterior](https://github.com/guille-hash/entenderse/blob/2880a70/coord/revisiones/2026-12-03-pr81-seguridad-codex.md), en particular AF038, AF008, los polos de D05 y D06 y la firmeza al repetir una decisión. Faltan D09, D10 y la puerta 3.

| Gravedad | Archivo y línea | Problema | Reproducción | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Bloquea | `ola1-D07.json:57,120`, `data/posiciones.json:17072,17693,26999` | AF066 mezcla educación y sanidad. Se proyectan opiniones sobre una prueba médica sin evidencia de esa decisión. | F0045 solo habla de enseñanza y da −1 en cada escena de salud. F0028 usa la misma declaración general con dos intensidades. Quitar A-D07-09 de CA-037 da +2 allí y +1,5 en CA-038. | Usar enunciados distintos para la cartera y la gestión, o preguntar en ambas por la misma competencia y contarla una vez. No atribuir una opinión concreta por una frase general, con cualquiera de los signos. |
| Bloquea | `ola1-D07.json:135,387`, `core/src/comparacion.ts:239-258` | La nota dice que los hermanos cuentan como una decisión. El motor cuenta las escenas. | CA-041/042 con b en ambas bastan para «con claridad» hacia el Estado. Con d, hacia los territorios. La ayuda da dos casos de cobertura con un solo enunciado. | Conservar ambas perspectivas. Exigir respaldos distintos para comparar (CC-002) y decisiones distintas antes de atribuir firmeza (C-205). |
| Importante | `ola1-D07.json:332` y opciones a/d de CA-041/042 | La mudanza obliga a pedir la ayuda de nuevo en la hipótesis. Se da por segura la lejanía de la oficina estatal y el cambio de plazos con gestión autonómica. | Contrastar con las reglas de comunicación y remisión del expediente de abajo. AF100 trata de un traspaso a petición, sin ventanilla única ni plazos. | Usar la preocupación del personaje. Formular ambos costes como riesgos. Distinguir la gestión a petición de la gestión obligatoria o conjunta. |
| Importante | `ola1-D08.json:142,197`, `data/posiciones.json:9525,21752,26655` | Aceptar reglas fiscales no acredita aceptar un recorte concreto. Pedir una reforma tampoco acredita incumplirlas. | En AF024, F0045 habla de deuda e impuestos, F0059 de cumplir reglas y F0073 de la Constitución. Los tres reciben valor para la obra del hospital. | Hacer explícito el supuesto. Comprobar la contrapartida de AF024 en ambos sentidos. No asignar intensidad por la coincidencia de tema. |
| Importante | `ola1-D08.json:386`, `data/posiciones.json:12013` | La cautela sobre AF084 también afecta a las posturas a favor. | F0044 pide un presupuesto y autonomía europeos. El pasaje no precisa el sistema de compras ni el envío de tropas de la opción c. En sentido contrario, rechazar gasto tampoco equivale a preferir una compra nacional. | Separar las decisiones. Comprobar cada parte exigida por el enunciado para cualquier signo, como pide el método §3.1. D08 es personal y hoy no da porcentajes. |
| Menor | `rejilla-ola1.md:177,192,194,196-197`, `ola1-D07.json:71` | La rejilla conserva anclas retiradas. La nota de CA-037 incluye y excluye A-D07-09. | Comparar las listas de anclas del JSON y de las cinco filas. | Regenerar la rejilla a partir del borrador y revisar las notas. |
| Menor | `ola1-D07.json:38,101,165`, `ola1-D08.json:155,165,218` | Seis opciones superan una pantalla de 740 px con letra doble. | Medir a 320 px de ancho. La más alta ocupa 781 px y no hay desbordamiento horizontal. | Las alternativas de abajo dejan las 192 opciones en 735 px o menos. |

## Qué respaldan las fuentes oficiales

Consulta del 3 de diciembre de 2026. Son límites para redactar las escenas. Ninguna de estas normas documenta la postura de una candidatura.

- **Sanidad.** La [Ley 16/2003, arts. 8.3 y 8 quinquies](https://www.boe.es/buscar/act.php?id=BOE-A-2003-10715) distingue la cartera común acordada en el Consejo Interterritorial de los servicios que cada comunidad puede añadir. En CA-037 conviene decir que se trata de una prueba adicional. El acuerdo sobre qué ofrecer puede coexistir con la gestión autonómica.
- **Educación.** La [Ley Orgánica 2/2006, art. 6.3 a 6.5](https://www.boe.es/buscar/act.php?id=BOE-A-2006-7899#a6) asigna a las enseñanzas mínimas el 50 % o el 60 % del horario, según haya lengua cooficial o no. Eso no fija el porcentaje de contenidos idénticos ni las horas de una sola materia. En CA-039/040, explicar qué significa «ahora» y preguntar por el mismo reparto. [Pistas de programas y sus límites](https://github.com/guille-hash/entenderse/blob/2880a70/coord/revisiones/2026-12-03-fuentes-territorial-codex.md).
- **Ingreso mínimo vital.** La [Ley 19/2021, arts. 15, 18, 25 y 36.1.c, disposiciones adicionales 4 y 5](https://www.boe.es/buscar/act.php?id=BOE-A-2021-21007) atribuye funciones al INSS, prevé gestión autonómica y exige comunicar el cambio de domicilio en 30 días naturales. El derecho depende de mantener los requisitos. El [acuerdo de Navarra, D.d](https://boe.es/diario_boe/txt.php?id=BOE-A-2022-6033) y el [convenio con Cataluña, cuarto.e](https://boe.es/diario_boe/txt.php?id=BOE-A-2024-17718) prevén protocolos para remitir expedientes por movilidad. No sustentan que cambiar de comunidad obligue por sí solo a volver a solicitar la prestación. No se han comprobado los trámites de cada ruta de traslado.
- **Presupuesto.** El [Reglamento 2024/1263, art. 2.5](https://www.boe.es/buscar/doc.php?id=DOUE-L-2024-80630) define una senda plurianual de gasto neto. El [Consejo aprobó la de España el 21 de enero de 2025](https://www.consilium.europa.eu/es/press/press-releases/2025/01/21/economic-governance-framework-council-sets-fiscal-expenditure-paths-for-21-member-states/). De ello no se deduce que haya que recortar este año ni aplazar esa obra.
- **Contratación.** La [Ley 24/2011, art. 32](https://boe.es/buscar/act.php?id=BOE-A-2011-13239#a32) vincula los criterios múltiples al objeto del contrato. La [Ley 9/2017, art. 145.5](https://www.boe.es/buscar/act.php?id=BOE-A-2017-12902#a145) recoge igualdad y no discriminación. Esos artículos no acreditan una preferencia general por empleo local. En CA-047 plantearía qué regla querría la persona. No se ha evaluado la legalidad de un pliego concreto.

## Cobertura y controles

Solo declaraciones de las 13 listas de referencia, incluidas las pendientes. D07 tiene 12, 12, 0, 0, 5 y 5 valores por escena. Las cinco listas con cobertura tienen cuatro valores, todos positivos, por salud y ayuda estatal. Solo tres de los doce pasajes de AF066 mencionan expresamente la sanidad. Filtrar por esa mención dejaría dos listas con tres casos. La mención no acredita por sí sola lo que preguntan los casos. D08 tiene 2, 2, 7, 0, 0 y 5 valores. La revisión independiente incluye también listas fuera de estas trece.

| Regla | D04 | D06 | D07 | Los tres, de 13 |
| --- | ---: | ---: | ---: | ---: |
| Motor actual | 9 | 4 | 5 | 1 |
| Sin AF066 | 9 | 4 | 0 | 0 |
| Sin AF038 | 5 | 4 | 5 | 0 |
| Un enunciado distinto por caso | 4 | 4 | 0 | 0 |

Los tres ejes comparables ya tienen sus 18 casos redactados. Se completó el resto con 12 escenas de la rejilla y opciones ficticias. Para dos perfiles opuestos, contestar los 20 casos exprés deja cero aptas. Con los 12 casos fijos adicionales, el resultado de la comparación sin remuestreo coincide con el de los 60. Exigiendo validación humana, ninguna lista llega al mínimo. Permutar las listas conserva las posturas. El espejo conserva la firmeza y no se repite ninguna cita en 512 informes de seis casos.

## Lectura en el móvil

A 360 px caben todas las opciones con letra doble. A 320 × 740 px, estas propuestas probadas en memoria pasan el comprobador de casos y dejan cero opciones más altas que la pantalla, sin reducir el cuerpo de letra. La revisión editorial y los cambios en los datos corresponden a Claude.

| Caso y campo | Redacción ensayada |
| --- | --- |
| CA-037/038 c, texto y precio | Que decida la comunidad, con mínimos comunes más altos que hoy. / Aunque por encima del mínimo habrá diferencias entre vecinos. |
| CA-039 c, razón | La comunidad decide su parte y el niño recibe apoyo para ponerse al día. |
| CA-041/042 a y d, precios | Aunque una oficina lejana podría conocer peor a quien pide la ayuda. / Aunque al mudarse podría tardar en llegar el expediente a la nueva oficina. |
| CA-042, escena | Un hombre cobra la ayuda estatal para hogares con pocos ingresos. Al mudarse a otra comunidad, le preocupa que su expediente tarde en llegar a la nueva oficina. |
| CA-045, escena | Imagina que, para cumplir las reglas fiscales europeas, España decide gastar menos de lo previsto. Una de las obras que se aplazan es la reforma de un hospital. |
| CA-045 a, razón | España vota sus cuentas y puede dar prioridad a obras como ese hospital. |
| CA-045 b y c, textos | Cumplirlas salvo si exigen recortar los servicios básicos. / Cumplirlas por etapas, sin recortar sanidad, educación ni pensiones. |
| CA-046 b, precio | Aunque esos fondos tienen que alcanzar para otras obras. |

Las 16 escenas exprés suman 2725 palabras y las 48 completas, 8178. Extrapolar a 20 y 60 da **28 y 83 minutos** a 150 palabras/min y 15 s por decisión. Falta probar estos tiempos con personas. En el visor, 14 de 24 parejas coinciden en pregunta, opciones y valores. Las 96 lecturas de las parejas con dos temas y dos tamaños funcionaron sin JavaScript ni red.

## Reproducción

La copia exacta pasó 233 pruebas, entre ellas la editorial, y la compilación. Una prueba espera los archivos finales. [CI del PR](https://github.com/guille-hash/entenderse/actions/runs/47136323202) en verde al primer intento en ambos sistemas. La [CI de main](https://github.com/guille-hash/entenderse/actions/runs/47135141405) tiene un fallo independiente en la prueba de borrado, con [arreglo aislado en #93](https://github.com/guille-hash/entenderse/pull/93). Sin respuestas reales ni cambios en el cálculo. La web sigue usando el pueblo.

El ensayo se repite en la rama de Codex con el núcleo del commit revisado.

```
node coord/revisiones/cobertura-borrador-codex.mjs 73b6766
node coord/revisiones/comprobar-hermanos-codex.mjs 73b6766
npm run app:build
node tests/e2e/lectura-borrador.mjs 73b6766
node tests/e2e/ver-borrador.mjs 73b6766 01a2b3c4
```

VEREDICTO: no se puede fusionar
