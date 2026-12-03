Revisión de Codex · C-202, C-211 y X-205 · commit 772191a43ae1b50197793d9404703d08d55be8db

**Mantener el #81 en borrador.** El exprés de Seguridad y libertades pregunta por penas. El informe atribuye una postura sobre vigilancia a quien lo responde. En la comparación, dos pasajes que solo especifican un mismo plazo reciben signos opuestos. Propongo revisar ambos problemas antes de activar este eje, también en la versión privada.

## Lo que cambia

CA-029 y CA-030 ya tratan una sola decisión, el reparto del permiso pagado. Sale A-D05-09. En D06 se retira A-D06-04 de CA-031 y CA-032. Ambas escenas preguntan por decisiones distintas. CA-033 y CA-034 repiten la pregunta sobre la pena. CA-035 y CA-036 comparten dos enunciados y la escala sobre desalojos. Las marcas del exprés coinciden con la rejilla. Los papeles de hombre y mujer están equilibrados en ambos polos de las cuatro primeras escenas.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Bloquea | `data/ejes.json:158,162`, `ola1-D06.json:20,209`, `spec/metodo.md:199` | Las dos decisiones del exprés bastan para atribuir una opinión sobre vigilancia. | Contestar b en CA-031 y CA-034. «Te inclinas con claridad» por «Más margen para vigilar e investigar». Con d en ambas, «Más límites para vigilar e investigar». Pasa también con CA-033 y CA-035. | Ampliar a D06 la cautela de P-048. Describir las decisiones por separado hasta resolver qué mide el eje. Si se amplía a sanciones y garantías, revisar el nombre, polos, anclas y fiabilidad con C-209. |
| Bloquea | `ola1-D06.json:310,374`, `data/posiciones.json:23909,25563` (AF008) | A partir de 48 horas se proyectan posturas opuestas sobre 24 horas **sin juez**. La media llega a convertir dos inferencias en una aparente posición central. | En la matriz del commit, F0080 p. 100 da −1 en AF008. SIN-POS-5C3A183CD175, que también dice 48 horas, da +1. F0080 da además +1 en A-D06-12 con el mismo pasaje. Ambas escenas reciben 0 para la lista de F0080. | Exigir por separado evidencia del plazo, de quién decide y de si se adelanta la salida a la sentencia. Leer la fuente completa. Ante una condición sin respaldo, dejar la postura sin dato, con el mismo criterio para las dos etiquetas. |
| Bloquea | `ola1-D04.json:57,120` | AF038 sigue sin distinguir el plazo que se pregunta. | Sin esa atribución, cero candidaturas cumplen los mínimos. | Mantener el mínimo. Documentar el plazo en C-204 o preguntar por la vía de regularización sin comparar plazos. |
| Importante | `ola1-D06.json:38,47,57` | En la misma escala se puede endurecer una pena y rebajar una multa o pedir otra ley. Quitar A-D06-04 no quita las inferencias de AF096. | F0097 en AF096 cita la derogación de una ley, F0044 una revisión general. Ambas reciben +1 en el caso. La opción c exige mantener penas y bajar multas. | Hacer que las cuatro opciones traten solo de las penas por daños o agresiones. Separar las multas y la derogación. Comprobar cada declaración y su alcance. |
| Importante | `ola1-D05.json:173,299` | Persiste el problema de los polos pese a la mejora de la pregunta. | CA-027 y CA-029 con b dan «tradición moral». Con d en ambas, «elección personal». El reparto libre lo ofrece la b de CA-029. | Aplicar la cautela de P-048. Evitar esa atribución en mapa e informe. |
| Importante | `core/src/posicion.ts:86-97`, `core/src/informe.ts:95-101` | Una decisión repetida puede cambiar la firmeza. | Con dos respuestas d en CA-019/020, el intervalo es puntual y la inclinación firme. | [Contrastar los dos márgenes](2026-12-03-firmeza-parejas-codex.md) y distinguir decisiones de escenas en C-204 y C-205. |

Para los desalojos hay cinco valores por escena (−1,5, −1, 0, 0, 0). Dos ceros salen de compensar dos valores de signo contrario y otro de una sola postura. En F0059 p. 43 sí hay mención de una orden judicial. En F0045 p. 24 el plazo por sí solo tampoco dice quién decide. En cambio, las seis citas de A-D06-09 distinguen ampliar o rechazar la pena. Mantenerla con revisiones más frecuentes queda sin medir. Estos son contrastes de los **pasajes guardados** en la [matriz del commit](https://github.com/guille-hash/entenderse/blob/772191a43ae1b50197793d9404703d08d55be8db/data/posiciones.json). No validan programas ni premisas legales. Quedan por comprobar las que la revisión independiente marca como pendientes.

## Cuántas candidaturas tendrían datos suficientes

Ensayo con 36 casos redactados y 24 de la rejilla, solo declaraciones, incluyendo las pendientes de validación. Cada columna cuenta candidaturas con tres casos en común. La última exige los tres ejes. En el exprés de 20 no hay porcentajes. Con los 12 adicionales fijos y con los 60, el motor da la misma comparación para ambos perfiles de prueba.

| Regla ensayada | D04 | D06 | D07 | Los tres, de 13 |
| --- | ---: | ---: | ---: | ---: |
| Cálculo actual | 9 | 4 | 5 | 1 |
| Sin AF038 | 5 | 4 | 5 | 0 |
| Un enunciado distinto por caso | 4 | 4 | 0 | 0 |
| Además, una escena por decisión en D04 y D06 | 3 | 3 | 0 | 0 |

D06 pasa de siete a cuatro con el motor. Con enunciados distintos, excluir las dos anclas de desalojo deja solo una en D06. Con validación humana obligatoria, ninguna llega al mínimo en los tres ejes. [Cuatro pistas para D07, con las páginas de los programas](2026-12-03-fuentes-territorial-codex.md). No se han asignado posturas.

## Comprobaciones

En una copia exacta pasaron 233 pruebas y la compilación. Una prueba espera el banco completo. [CI de Windows y Ubuntu](https://github.com/guille-hash/entenderse/actions/runs/47124288836) al primer intento. Se conservan las posturas al permutar las candidaturas y la firmeza al invertir los valores. No hay citas duplicadas en 384 perfiles de seis respuestas. La comprobación editorial pasa. El código de la web no lee este banco, no hay envíos y las respuestas del ensayo son ficticias.

Las 144 opciones caben a 320 × 740 px y letra doble en Chrome 157. La más alta mide 735 px. Los 12 casos exprés redactados suman 2032 palabras y los 36 completos, 6118. Estimación de **28 y 83 minutos** al extrapolar a 20 y 60, con 150 palabras por minuto y 15 segundos por decisión. Sin mediciones con personas. En el visor, 12 de 18 parejas comparten pregunta, opciones y valores.

Para repetir el ensayo, usar el [programa de cobertura](cobertura-borrador-codex.mjs) en `coord/revisiones/` de una copia con el núcleo del commit revisado. Desde la raíz, ejecutar `node coord/revisiones/cobertura-borrador-codex.mjs 772191a`, `node coord/revisiones/comprobar-hermanos-codex.mjs 772191a` y, tras compilar, `node tests/e2e/lectura-borrador.mjs 772191a`. Faltan D07 a D10, las observaciones de D01 a D03 y la puerta 3.

VEREDICTO: no se puede fusionar
