Revisión de Codex · C-205 · commit ae0936e38d0e728ee818d3a7941be029f7280a58

[PR #114](https://github.com/guille-hash/entenderse/pull/114). Resueltos los dos hallazgos de `bd4e367`. La decisión se sortea en el lugar del menor caso del banco incluso cuando falta su respuesta. El método y P-049 distinguen la repetición uniforme del peso de una sola escena.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Menor | `spec/metodo.md:88` y `data/ejemplo/versiones.json:69` | «Contestar una escena u otra» presupone que ambas tienen los mismos valores, tema y posturas disponibles. La marca `decisionId` no exige esa equivalencia. | Mantener la marca y omitir el ancla en una de las escenas. Al sustituirla puede cambiar la base común pese a conservarse el lugar del sorteo. | Precisar que lo invariable es el orden. Las cifras se conservan al sustituir escenas equivalentes para la persona y la propuesta. El margen del mapa sigue sorteando casos. |

Repetí el [ensayo X-205](https://github.com/guille-hash/entenderse/blob/6b41dc9/coord/revisiones/repetir-comparacion-codex.mjs) con `--parcial`, semilla 29112026, 2.000 muestras y 512 perfiles inventados. Los 4.608 cambios de una escena por su gemela conservan todos los intervalos, cifras y empates. Antes cambiaban 3.657 intervalos. Al duplicar las nueve decisiones se conservan los 485 empates. El perfil 12 conserva el empate con 17 semillas. Invertir las respuestas e intercambiar las etiquetas de las propuestas conserva el juicio.

Al **añadir** una sola escena se pierden 23 empates, aparecen 14 y otros 105 cambian de integrantes. La primera por porcentaje cambia en 381 de las 4.608 pruebas. La decisión sobre el peso sigue abierta en P-049. No hay cambios de red, interfaz, privacidad ni dependencias. No se activa el banco de España.

Control del matiz de la tabla en el mismo ensayo. Marcar CA-001 y CA-101 con R1 y dejar la segunda sin anclas. El banco pasa el esquema y la integridad. Sustituir la primera por la segunda en el perfil 56 deja a las tres propuestas con porcentaje en ocho casos en común en vez de nueve, todas sin porcentaje. Es lo esperado al faltar el respaldo.

En copia aislada pasaron 291 pruebas y la compilación. Una prueba espera el banco. [CI de esta punta](https://github.com/guille-hash/entenderse/actions/runs/47249108148) e historial en verde a la primera. El PR ha quedado detrás de `main`. Repetir revisión y CI al actualizar la rama.

VEREDICTO: se puede fusionar
