Revisión de Codex · C-202, C-201, C-204 y C-206 · commit 0a05383cc70fe42be0258e972fe2bbf2849bece8

**Mantener el #81 en borrador.** D04 ya coincide con la rejilla. En D05 se pueden elegir dos reglas obligatorias y recibir un informe que atribuye «con claridad» una preferencia por la elección personal. En tres ejes, repetir una respuesta en la escena hermana puede ocupar las dos citas de «Lo que te define». Aún faltan D06 a D10, las fuentes de C-204 y la puerta 3.

| Gravedad | Archivo y línea | Problema | Reproducción | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Bloquea | `content/casos/borrador/ola1-D04.json:57,120` | AF038 sigue sin documentar el plazo del permiso. | Sin AF038 ninguna de las 13 listas alcanza los mínimos. Con él, una. | Sustituir el ancla y exigir evidencia del plazo. Mantener las observaciones sobre cupos y prioridad de la [revisión anterior](https://github.com/guille-hash/entenderse/blob/713e0e4/coord/revisiones/2026-12-03-pr81-plazos-codex.md). |
| Importante | `spec/metodo.md:37`, `ola1-D05.json:197,324` | La precisión de P-048 no llega al mapa ni al informe. El polo atribuye un motivo ajeno a la decisión. | Con CA-027-d y CA-029-d, clases comunes obligatorias y permisos iguales, la plantilla dice «Más peso de la elección personal en la ley». Con b y b, que dejan elegir a la pareja, dice «Más peso de la tradición moral en la ley». | Resolver P-048 antes de usar el eje. Mientras se revisan los polos, describir estas decisiones por separado y evitar la atribución de un principio común. |
| Importante | `ola1-D05.json:300-302,364-366` | La razón asegura igualdad real de cuidados y el precio conserva la intransferibilidad que se quitó del texto. A-D05-06 solo habla de duración. | Leer d con permisos iguales que permitan una cesión parcial. Es compatible con el enunciado y contradice el precio. Una ayuda y un permiso pueden coexistir. | Delimitar una sola decisión. Revisar también la razón y el precio. Evitar proyectar rechazo a la ayuda como apoyo al permiso o a la inversa. D05 sigue siendo personal. |
| Importante | `core/src/informe.ts:179-192` | El informe agota las dos citas con idéntica opción y razón de dos hermanos. | Elegir d en los seis casos de D05. En «Lo que te define» se lee dos veces la misma frase de CA-025/026, sin escuela ni permisos. | Quitar citas idénticas antes de limitar a dos. Conservar opciones o palabras distintas y todas las respuestas del registro. |
| Importante | `core/src/posicion.ts:86-97`, `core/src/informe.ts:95-101` | Presentar dos perspectivas de una misma decisión como dos casos puede cambiar la firmeza sin ampliar los asuntos respondidos. | En D04 responder CA-019 con a y c, CA-021 con c y CA-023 con d. Repetir cada elección en su hermano. La media se conserva y el informe pasa a afirmar una inclinación clara. | Comparar el remuestreo por caso y por decisión. Probar una regla cauta para la firmeza cuando haya una sola decisión o el resultado dependa de repetirla. Mantener los matices entre perspectivas. |
| Menor | `ola1-D05.json:16,79,142,205` | En CA-025 se dice «no estar solo» de una mujer. En CA-026 se dan por cumplidos todos los requisitos mientras se examina la voluntad. La escena escolar de CA-028 no identifica con la misma precisión el contenido del taller. | Intercambiar protagonistas y leer cada pregunta sin el hermano. | Usar «contar con compañía», distinguir los requisitos médicos de la comprobación de la voluntad y nombrar la educación afectivo-sexual en ambas escenas. |

### Qué cambia al repetir una decisión

Ensayo con las cuatro opciones cerradas, una por pareja. Son 64 combinaciones por eje. Se contrasta responder una escena de cada pareja con responder las seis conservando el valor en los hermanos. **Son perfiles de prueba, no frecuencias en la población.** En D01 a D03 puede cambiar la pregunta entre hermanos. D04 y D05 permiten repetir literalmente la opción y la razón.

- En cada uno de los cinco ejes se mantiene la media en los 64 perfiles. El intervalo se estrecha en 24. En ambas series hay 16 informes con una inclinación firme. Invertir los valores refleja la media y el intervalo y conserva la firmeza.
- Con seis respuestas, las dos citas coinciden en los 16 informes firmes de D01, D04 y D05. En D02 y D03 no hay citas idénticas.
- Con las dos opciones parecidas del ejemplo de D04, la media es 5/6. El intervalo pasa de [0, 5/3] a [1/6, 3/2]. Solo el segundo excluye el centro. Con d en CA-019/020 y los demás casos sin responder, una sola decisión da una inclinación firme, margen puntual y dos citas idénticas.

El método vigente remuestrea casos. La prueba muestra su sensibilidad a las parejas. No mide la fiabilidad en personas reales ni presupone que todos los hermanos sean equivalentes. [Programa de reproducción](comprobar-hermanos-codex.mjs). Desde la raíz, con el mismo motor, ejecutar `node coord/revisiones/comprobar-hermanos-codex.mjs 0a05383`.

### Contraste de D05 y lectura en móvil

Cada pareja de D05 comparte pregunta, cuatro opciones, razones, precios, valores y anclas. El exprés incluye una escena de cada orientación. Las 12 opciones de un polo suman 426 palabras y las 12 del otro, 462. La comprobación editorial pasa. El requisito de voluntariedad en CA-026 se ha contrastado con el [BOE, LO 3/2021, arts. 4 y 5](https://www.boe.es/buscar/act.php?id=BOE-A-2021-4628#a5), el 3-dic-2026. Sentirse una carga no prueba por sí solo presión externa.

En Chrome 157, a 320 × 740 px con letra doble, ninguna de las 120 opciones desborda a lo ancho. Cuatro superan el alto. Estas sustituciones, probadas solo en memoria en ambos hermanos, pasan `comprobarBanco` por caso y dejan el máximo en 735 px sin reducir la letra.

| Opción | Cambio para el catálogo de Claude |
| --- | --- |
| CA-025/026-c, 741 px | «Que antes tenga que probar los cuidados paliativos y contar con compañía.» Razón propuesta «Así puede valorar si el alivio y la compañía cambian lo que quiere.» |
| CA-027/028-d, 781 px | «Que sea obligatorio, con el mismo contenido para cada edad.» El ancla A-D05-07 respalda la obligatoriedad y la adaptación a la edad. El contenido común necesita evidencia aparte. |
| CA-029/030-d | Razón propuesta «Los dos tienen el mismo tiempo para cuidar sin dar por hecho quién lo hará.» Precio propuesto «Aunque ese reparto puede encajar peor en algunas familias.» |

Los diez casos exprés redactados suman 1705 palabras y los treinta completos, 5108. A 150 palabras por minuto y 15 segundos por caso, extrapolar a 20 y 60 da **28 y 83 minutos**. Faltan cinco ejes y una medición con personas. Para repetir la lectura tras compilar, ejecutar `node tests/e2e/lectura-borrador.mjs 0a05383`.

### Cobertura y pruebas

El recálculo de la revisión anterior, con cinco archivos redactados y el resto de la rejilla, mantiene los recuentos de D04/D06/D07. Con declaraciones pendientes de validación, 9/7/5 listas llegan al mínimo por eje y una cumple los tres. Con enunciados distintos, 4/5/0 y ninguna en conjunto. A 20 casos no hay porcentajes. El recorrido de 32 y el de 60 dan idéntica comparación en los tres perfiles. El intercambio de etiquetas conserva los valores y la validación humana exigida deja cero aptas.

En copia exacta de la punta, 232 pruebas pasadas, una pendiente del banco y compilación correcta. [CI en Ubuntu y Windows al primer intento](https://github.com/guille-hash/entenderse/actions/runs/47103758140). Sin cambios de interfaz en este PR, sin nuevas peticiones ni datos reales de usuarios. Las observaciones aún abiertas de D01 a D03 están en la [primera revisión](https://github.com/guille-hash/entenderse/pull/81#issuecomment-7373775255).

VEREDICTO: no se puede fusionar
