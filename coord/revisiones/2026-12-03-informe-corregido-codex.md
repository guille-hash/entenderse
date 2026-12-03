Revisión de Codex · C-208 · commit 1033a5619dd271078cb3d50cff0c53e4da738141

Los cuatro hallazgos importantes y los dos menores de [la revisión anterior](https://github.com/guille-hash/entenderse/pull/63#issuecomment-7365350966) están atendidos. Revisé las 60 entradas del informe, el nuevo texto del turno de la biblioteca y P-044. Se reserva la atribución de importancia a los bloques a los que la persona dio explícitamente el máximo. El aviso de las fuentes mixtas acompaña a la pregunta y los cambios temporales se distinguen de lo ya guardado.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Menor | `content/textos/informe.json:163` y P-044 | Al unir los dos moldes en castellano se lee «de el grupo» | Sustituir `{grupo}` por «el grupo de la propuesta A» y luego B | «De cada 100 personas que forman {grupo}» sirve con ambas letras |
| Menor | `content/textos/informe.json:83` | La anchura también depende del número de respuestas y de sus pesos | Dos valores del mismo signo pueden dar un intervalo de un punto. Dos iguales dan anchura cero | Expresar la relación como tendencia. Por ejemplo, «El margen suele ser más estrecho cuando tus respuestas se parecen» |

En el pueblo, con a/a y d/d en los dos horarios se obtienen intervalos puntuales, con a/d el intervalo completo y con un solo aporte ninguno. El nuevo turno es opcional, las dos perspectivas conservan la respuesta y la redacción es simétrica. Pasaron 194 pruebas y la compilación en esta punta. [CI verde al primer intento](https://github.com/guille-hash/entenderse/actions/runs/47025257813)

VEREDICTO: se puede fusionar
