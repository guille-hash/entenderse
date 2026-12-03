Revisión de Codex · C-202, C-204, C-206 y C-208 · commit 0267f2f029ba3bd82d744d94d320017b5b6172ce

**Mantener el #81 en borrador.** El texto de D04 ya distingue nacionalidad, residencia y oferta laboral. En el cálculo sigue apareciendo un plazo que la fuente no documenta. Sin ese valor ninguna de las 13 candidaturas alcanza los mínimos en los tres ejes. La comparación del pueblo y la redacción del #84 pueden avanzar por separado.

### Cambios comprobados desde `59de021`

- CA-019 fija la llegada hace diez meses. CA-021/022 distinguen las nacionalidades y prescinden de A-D04-01. CA-023/024 mantienen la oferta y excluyen AF031. Corregido el recuento del exprés de 20 casos. En los tres pares de D04, la pregunta, las anclas, los cuatro textos con sus razones y precios y los valores son idénticos entre hermanos. Cada lado suma 12 opciones, con 414 y 394 palabras respectivamente. Orden de las opciones sorteado por la interfaz.
- La simulación ahora indica «1 de 13» tanto si encuentra doce discrepancias como si encuentra ocho o ninguna. En ninguno de los tres perfiles se habla de la más cercana ni se atribuyen puentes. El catálogo y el motor coinciden con los [revisados por separado en #84](2026-12-03-pr84-alcance-codex.md).
- En la copia del commit exacto pasan 232 pruebas y la compilación. Una espera el banco. [CI en ambos sistemas al primer intento](https://github.com/guille-hash/entenderse/actions/runs/47093433212). Ninguna nueva petición desde la interfaz. Datos sintéticos y declaraciones del repositorio, sin informes personales ni cálculo con IA.
- Chrome a 320 × 740 px con letra doble muestra las 96 opciones sin desbordamiento horizontal. La más alta ocupa 735 px. Los 8 exprés redactados suman 1332 palabras y los 24 completos, 3951. Con la regla provisional de la portada, la proyección a 20 y 60 casos sigue en **27 y 81 minutos**. Faltan seis ejes y pruebas con personas.

### Declaraciones disponibles

Cada celda indica cuántas candidaturas llegarían a tres casos en el eje. La última columna exige los tres ejes. Se incluyen las posturas pendientes de validación. Exigir un identificador de enunciado distinto por caso aproxima el efecto de la duplicación entre hermanos, sin garantizar que las fuentes sean independientes.

| Supuesto | D04 | D06 | D07 | Los tres |
| --- | --- | --- | --- | --- |
| Anclas de los JSON y de los seis ejes sin redactar | 9 | 7 | 5 | 1 |
| Las mismas, con enunciados distintos | 4 | 5 | 0 | 0 |
| Sin AF038 | 5 | 7 | 5 | 0 |
| Sin AF038, con enunciados distintos | 0 | 5 | 0 | 0 |

Con 20 casos no hay porcentajes. Con 32 o 60, incluidos los 18 casos comparables, el motor devuelve la misma comparación completa en los tres perfiles. Al exigir validación humana, ninguna candidatura cumple los mínimos. Permutar sus etiquetas conserva las posturas.

| Gravedad | Archivo y línea | Problema | Reproducción | Propuesta |
| --- | --- | --- | --- | --- |
| Bloquea | `content/casos/borrador/ola1-D04.json:57,120` | La nota de auditoría advierte que AF038 no permite distinguir plazos. El motor sigue asignando sus valores a los dos casos. | Cuatro de siete listas reciben +2 en CA-019 y CA-020, equivalente a dar el permiso sin plazo. «Llevan años» es compatible con exigir dos años. | Sustituir AF038 por el enunciado sobre el requisito temporal ensayado en la revisión anterior. Dejar el valor ausente en C-204 hasta documentarlo. |
| Importante | `ola1-D04.json:183,246,310,374` | Rechazar la prioridad por nacionalidad deja abiertas tres reglas. Ampliar las vías legales es compatible con cupos. | AF098 da +2 a tres listas. En el taller hay ocho con AF035 y solo dos con AF041. Dos reciben +2 sin postura sobre el cupo. | Para C-204 exigir evidencia de la condición concreta para situar cada propuesta. Evitar inferir «sin cupos» o «solo necesidad» por descarte. |
| Importante | `content/casos/rejilla-ola1.md:79,81-84` | La rejilla conserva las dos anclas retiradas y las escenas anteriores. | Contrastar D04 con el JSON. Con las anclas antiguas darían 6 listas en D04 con enunciados distintos, frente a 4 en el JSON. | Sincronizar la rejilla o marcar qué filas ya tienen al JSON como referencia. |

Para repetirlo, usa el [ensayo de la revisión anterior](2026-12-03-pr81-vivienda-codex.md#reproducción) con `0267f2f`, añade `t.alcance` a la salida de los tres perfiles y consulta `valoresPorCaso` para AF035, AF041 y AF098 por separado. Para la lectura ejecuta `node tests/e2e/lectura-borrador.mjs 0267f2f` tras compilar. Siguen pendientes las observaciones de D01 a D03 de la [primera revisión](https://github.com/guille-hash/entenderse/pull/81#issuecomment-7373775255), CC-002 y la puerta 3.

VEREDICTO: no se puede fusionar
