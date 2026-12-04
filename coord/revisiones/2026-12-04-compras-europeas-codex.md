# X-205 · Quién compra y quién decide en Europa

**Propuesta para C-202, C-204 y C-209 antes de la puerta 3.** Aplazar CA-047 y CA-048 como pareja. Se conservan 58 casos, los mismos 20 del exprés y dos escenas por polo en Europa y mundo. El comprobador del banco acepta esa variante. No he cambiado el banco ni atribuido posturas.

## Lo que puede leer una persona

Elegir la mejor oferta de la Unión en una compra del ministerio español (047-d) y cooperar con otros países manteniendo la decisión nacional sobre el envío de tropas (048-c) basta para que el informe diga **«Te inclinas hacia “Más decisión en la Unión Europea”»**. Ninguna respuesta dice que una institución de la Unión pueda decidir por España. En sentido inverso, escoger al proveedor local y participar solo en ciertos proyectos tampoco indica qué competencias debería tener la Unión.

[Las dos preguntas](https://github.com/guille-hash/entenderse/blob/a1b1e9369dcb002ab31b11d9150e6cffe6d6df0b/content/casos/borrador/ola1-D08.json#L264) tratan del origen del proveedor y de la compra entre varios países. En la segunda, c añade la decisión sobre las tropas y d la defensa común. La [definición de D08](../../data/ejes.json) pide describir por separado los asuntos de defensa que no indiquen en qué sentido se transfiere capacidad de decisión. La cautela de Claude sobre AF084 protege de una atribución a las candidaturas si se aplica. **Dejar la postura sin dato conserva el efecto en el perfil personal.**

Como ejemplo institucional, el [Reglamento (UE) 2023/2418, arts. 9.1 y 9.2](https://www.boe.es/buscar/doc.php?id=DOUE-L-2023-81511) previó que los participantes designaran por unanimidad un agente y acordaran cómo decidir. El [Tratado de la Unión Europea, arts. 42.2 y 42.4](https://boe.es/buscar/doc.php?id=DOUE-Z-2012-70013) trata por separado la decisión sobre una defensa común y las decisiones sobre misiones. De ahí la distinción que propongo para el banco. No se evalúa la legalidad de una adjudicación.

## Qué respaldan los siete pasajes

Consulta del 4-dic-2026. Las siete filas de AF084 en la [matriz de síntesis](../../data/posiciones.json) están pendientes de validación. Cinco pertenecen a las trece listas de referencia. A-D08-09, el enunciado de CA-047, no tiene filas. La tabla delimita **el pasaje citado** y su contexto inmediato. No presume un rechazo por falta de mención ni describe todo el programa. La regla es la misma para cualquier lista.

| Programa y página del PDF | Qué dice sobre la decisión | Qué queda abierto |
| --- | --- | --- |
| [BNG · p. 90](https://xerais2026.bng.gal/wp-content/uploads/2026/11/bng-xerais-2026-programa-electoral.pdf#page=90) | Rechaza la militarización y el desvío de gasto social. | Si se hace una compra, quién la decide. |
| [COMPROMÍS-FV · p. 54](https://frontvalencia.org/programa-compromis-front-valencia.pdf#page=54) | Propone una unión de defensa que reduzca duplicidades y gasto. | Cómo se compra y quién decide. |
| [D21 · p. 97](https://mi.democracia21.es/docs/programa/programa-democracia21.pdf#page=97) | Propone compras conjuntas dentro del pilar europeo de la OTAN. | Qué competencia se cede y quién decide sobre las tropas. |
| [ERC · p. 16](https://esquerrarepublicana.cat/documents/e2026-programa.pdf#page=16) | Pide más presupuesto común y autonomía europea en defensa. | Cómo se compra y quién decide sobre las tropas. |
| [PODEMOS · p. 29](https://podemos.info/wp-content/uploads/2026/11/29N-programa-Podemos.-Paz-casa-y-trabajo.pdf#page=29) | Propone suspender un instrumento europeo de apoyo a la producción. | Si se hace una compra, quién la decide. |
| [PP · p. 56](https://www.pp.es/storage/2026/11/PROGRAMA-ELECTORAL-PP-2026-RECONSTRUCCION-NACIONAL.pdf#page=56) | Propone financiar la defensa europea con compras conjuntas. | Qué competencia se cede y quién decide sobre las tropas. |
| [PSOE · p. 112](https://www.psoe.es/media-content/2026/11/PROGRAMAPSOE29N26.pdf#page=112) | Vincula la eficiencia a proyectos europeos y adquisiciones conjuntas. | Qué competencia se cede y quién decide sobre las tropas. |

Las páginas de D21, PP y PSOE nombran la compra conjunta. Ninguna de las siete permite escoger por esa sola frase entre las cuatro opciones completas. El mismo criterio vale si se intercambian las siglas. Si se recuperan las preguntas para otra ola, fijaría el gasto y el proveedor y preguntaría **quién tiene la última palabra sobre la compra**. Trataría las preferencias industriales y el gasto por separado. No convertiría el silencio en una postura intermedia.

**Ediciones.** Coinciden con la matriz las doce primeras cifras hexadecimales de SHA-256 y los totales de páginas de COMPROMÍS-FV, D21 y ERC. El PDF de BNG servido hoy tiene 94 páginas y prefijo `59135bc98292`. El localizador guardado dice 91 y `1ab47bae90bd`. El pasaje sigue en la p. 90. Revisar la edición antes de agrupar citas por documento. Para PODEMOS, PP y PSOE se ha cotejado el texto indexado de las páginas enlazadas, sin verificar la huella del archivo. El enlace del PP usa otra ruta del mismo sitio.

## Cuánto cambia el perfil

[Ensayo reproducible](compras-europeas-codex.mjs) con el banco del #81, datos y motor 0.6.0 en [`8821308`](https://github.com/guille-hash/entenderse/tree/8821308734d0aeb619b44ebb65c4d14a4b2fe94d). Desde la raíz, con ese motor, ejecutar `node coord/revisiones/compras-europeas-codex.mjs`. Respuestas cerradas ficticias, solo D08, 2.000 remuestreos con la semilla y el nivel por defecto.

- **Solo compras.** En 8 de las 16 combinaciones D08 entra en «Lo que te define». Intercambiar los dos polos e invertir los valores conserva la frase y ese apartado en las 16.
- **Las seis respuestas.** Para cada una de las 256 combinaciones de las cuatro primeras se añaden las 16 de la pareja. Al añadirla cambia el punto en 3.804 de 4.096. En 404 pasa al otro lado sin contar los que llegan al centro o salen de él. D08 entra en «Lo que te define» en 204 y sale en 272. Son combinaciones posibles, sin estimar frecuencias entre personas.
- **Sin la pareja.** Para las 256 combinaciones, responder a las cuatro primeras da el mismo punto, frase y apartado personal con ambos bancos. La [rejilla](https://github.com/guille-hash/entenderse/blob/a1b1e9369dcb002ab31b11d9150e6cffe6d6df0b/content/casos/rejilla-ola1.md) conserva el equilibrio en D08. Esto no valida las cuatro escenas restantes.
- **Comparación.** D08 es personal. En dos controles con todas las respuestas a un extremo o al otro, la comparación con las trece listas es idéntica con 60 o 58 casos. Ninguna alcanza el mínimo de los tres ejes comparables. Se mantienen los mínimos y la revisión humana.
