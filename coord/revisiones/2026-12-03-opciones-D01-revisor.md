# Revisión independiente · C-202 · opciones de D01 (`content/casos/borrador/ola1-D01.json`, commit c89ca28)

Subagente revisor de Claude que no escribió el material, 3-dic-2026. Encargo: reglas de spec/producto-v2.md §6.1, neutralidad simétrica, valores, anclas y premisas. Comprobó con scripts los términos vetados (solo «puede» en precios, fuera del alcance de TV-232) y las longitudes (27 a 33 palabras por opción completa).

| Gravedad | Caso y opción | Problema | Corrección propuesta | Atendido (Claude) |
| --- | --- | --- | --- | --- |
| importante | CA-002 · anclas | A-D01-02 (prórroga de contratos) mide la duración, no quién fija la renta. | Quitarla. | Sí |
| importante | CA-001/002 · anclas | Hermanos idénticos con anclas distintas; AF011 no corresponde a ninguna opción. | Mismas anclas: AF001 y A-D01-08. | Sí, sin AF011 |
| importante | CA-001/002 · c y d | La d (tope solo en zonas caras) no es claramente más intervencionista que la c. | d: «La ley, con un precio máximo por zona y la subida limitada.» | Sí |
| importante | CA-001/002 · c y A-D01-08 | A-D01-08 trata la subida durante el contrato; la pregunta es la renovación. | c: «…con una subida máxima por ley también al renovar.» | Sí |
| importante | CA-001 · escena | Ambigua (¿quién alquila?) y sin nada en juego frente al hermano. | «Una jubilada tiene alquilado un piso… los pisos del barrio ya se alquilan por bastante más.» | Sí |
| menor | CA-002 · premisa | En zona tensionada la Ley 12/2023 limita la renta del nuevo contrato. | No decir la zona; anotarlo [no verificado]. | Sí, en `riesgoSesgo` |
| importante | CA-004 · premisa | «Tamaño medio» no garantiza pasar de 300 m² (Ley 1/2004, art. 5.2). | «…de más de 300 metros cuadrados…». | Sí; queda [no verificado] lo de los grandes grupos |
| menor | CA-003 · premisa | Abrir todos los domingos solo cabe con libertad de horarios o zona turística; mínimo estatal del art. 4. | Anotar norma y fuente. | Anotado [no verificado]; d remite al mínimo legal |
| menor | CA-003/004 · c y d | «La comunidad» es ambiguo. | «La comunidad autónoma». | Sí |
| menor | CA-003/004 · precios b y d | Casi iguales. | d: «Aunque quien solo puede comprar en domingo tendrá muy pocos días.» | Sí |
| menor | CA-003/004 · a | Sintaxis torpe. | «Cada tienda, abriendo…». | Sí |
| menor | CA-003/004 · anclas | Una sola ancla. | Buscar un ancla +1 o anotarlo. | Pendiente para C-204 |
| importante | CA-005/006 · a | «Con pocas condiciones» no pasa el intercambio de etiquetas. | «…con libertad para organizar el servicio.» | Sí |
| importante | CA-005/006 · razón de d | «No debería depender de que dé beneficio» deforma a las opciones de concurso. | «Con inversión estable, quien ya conoce la línea puede mejorarla…» | Sí |
| menor | CA-005 · escena | Las cercanías son metropolitanas, no comarcales. | «El tren que une una comarca con la capital…». | Sí |
| menor | CA-005/006 · léxico | «Operador» y «concurso». | «Una empresa elegida por concurso». | Sí |
| menor | CA-005/006 · c | c y d difieren en tipo más que en intensidad. | c: «…metas de puntualidad y sanciones si no las cumple.» | Sí |

**Parejas:** CA-001↔002 no equilibraba (la propietaria sin nada en juego; anclas distintas): corregido. CA-003↔004 equilibra. CA-005↔006 a medias: el polo público se apoyaba en el interés propio del maquinista; la escena de CA-006 pone ahora en juego a los usuarios de primera hora.

VEREDICTO: lista con correcciones
