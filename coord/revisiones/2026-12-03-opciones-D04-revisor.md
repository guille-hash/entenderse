# Revisión independiente · C-202 · opciones de D04 (`content/casos/borrador/ola1-D04.json`, commit 9ee05c7)

Subagente revisor de Claude que no escribió el material, 3-dic-2026. Longitudes, frases y términos vetados pasan (solo «puede» en precios, fuera del alcance de TV-232). Los polos ±2 apuntan bien; los problemas están en los intermedios, los referentes de las escenas, las premisas implícitas y las anclas.

| Gravedad | Caso y opción | Problema | Corrección propuesta | Atendido (Claude) |
| --- | --- | --- | --- | --- |
| bloquea | CA-019/020 · c y d | El orden no se sostiene: c (oferta, sin tiempo) puede leerse más abierta que d. | Graduar por tiempo: c «un año aquí y una oferta»; d «sin contar los años». | Sí |
| bloquea | CA-020 · pregunta | Las opciones hablan de alguien que la escena no presenta. | Pregunta común con sujeto: «…a quien trabaja aquí sin permiso para que pueda tener contrato?» | Sí |
| bloquea | CA-024 · escena y pregunta | Solo se entiende leyendo CA-023. | Escena autónoma y pregunta general para los dos. | Sí |
| importante | CA-021↔CA-022 | No son hermanos de verdad: dos decisiones distintas (médico de cabecera y lista de vivienda). | Hacer de CA-022 un hermano sanitario (vivienda a la ola 2) o rehacer CA-021 como vivienda. | **Pendiente**: afecta a la cobertura de D04 (AF098 discrimina mucho) y al reparto que auditó Codex; se decide en la próxima sesión |
| importante | CA-019/020 · b y c | «Sin contrato ni derechos» exagera (LO 4/2000, art. 36.5, a comprobar). | «…sin contrato ni cotizar». | Sí |
| importante | CA-020 · escena, a y d | Supone una cola de visados que no consta. | «…intentando venir a trabajar desde su país por la vía de los visados»; razón y precio nuevos. | Sí |
| importante | CA-019 · escena | Con un año caería en la regularización extraordinaria de la DA 21.ª (RD 316/2026). | «Diez meses». | Sí; requisitos exactos [no verificado] |
| importante | CA-021-a · razón | La sanidad se financia con impuestos, no con cotizaciones. | «Reserva la atención ordinaria a quien vive aquí con permiso.» | Sí |
| importante | CA-021-d · texto | Emotivo y falso («como a cualquier vecina»). | «…con solo pedirlo, sin probar dónde vive.» | Sí |
| importante | CA-022 · b, c y d | «Años en la ciudad» mide arraigo local, no D04. | «Años con permiso de residencia en España». | Sí |
| importante | CA-022 · anclas | Solo separan la nacionalidad del resto; no hay ancla de años ni +1. | Corregir `porQueMide` y anotar para C-204. | Sí |
| importante | CA-022-a · razón | No es la versión más fuerte. | «El Estado responde antes ante sus ciudadanos cuando no hay para todos.» | Sí |
| importante | CA-023/024 · anclas | Falta AF041 (cupos según paro y vacantes, −1). | Añadirla. | Sí |
| importante | CA-023/024-a | Mezcla la política de formación. | «Que no pueda mientras haya mecánicos en paro en el resto de España.» | Sí |
| importante | Exprés | CA-019 y CA-020 son la misma decisión; la convención pide uno de cada par. | CA-024 en lugar de CA-020. | **Pendiente**: cambia el reparto por género y polo del exprés que comprobó Codex |
| menor | CA-022-c · precio | Confunde años en la ciudad con años en la lista. | «Aunque llevar muchos años aquí apenas da ventaja.» | Sí |
| menor | CA-019/020-d · razón | «Saca de la sombra» es metáfora de campaña. | Razón nueva. | Sí |
| menor | CA-021 · escena | El lugar del trámite lo fijan el RD 180/2026 y las comunidades. | «…debe pedirlo y acreditar dónde vive». | Sí |
| menor | CA-023/024-d | El visado de búsqueda no responde a contratar a candidatos ya identificados. | Pregunta general. | Sí |

**Parejas:** CA-019↔020, bien diseñada pero CA-020 no funcionaba (corregido). CA-021↔022 no equilibra (pendiente de decisión). CA-023↔024, la mejor planteada; corregidas la escena, el −2 y las anclas.

VEREDICTO: no lista
