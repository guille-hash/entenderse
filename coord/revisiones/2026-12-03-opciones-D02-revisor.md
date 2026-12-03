# Revisión independiente · C-202 · opciones de D02 (`content/casos/borrador/ola1-D02.json`, commit 2bee310)

Subagente revisor de Claude que no escribió el material, 3-dic-2026. Leyó spec/producto-v2.md §6.1, la rejilla y las anclas; pasó los términos vetados (ninguno) y contó palabras. Sin consultas en red: las premisas legales van marcadas.

| Gravedad | Caso y opción | Problema | Corrección propuesta | Atendido (Claude) |
| --- | --- | --- | --- | --- |
| bloquea | CA-009/010 · anclas | AF018 y A-D02-09 piden un mínimo común de sucesiones entre comunidades (mezcla con D07); el caso pregunta si gravar y cuánto. No hay en `data/enunciados.json` un enunciado general sobre sucesiones. | Ancla nueva de programas o votaciones; hasta entonces, solo contexto y anotarlo. | Anotado en `riesgoSesgo`; el ancla nueva queda para C-204 (D02 no es eje comparable hoy) |
| importante | CA-008-c | Endeudarse mide la deuda, no los impuestos; rompe el asunto único. | «Ampliarla con una subida pequeña de impuestos repartida entre todos.» | Sí |
| importante | CA-008-a | No dice cómo se paga la rebaja. | «No ampliarla y bajar impuestos…recortando gastos.» | Sí |
| importante | CA-008 · eje | Terreno de D03; b más cerca de 0 que de −1. | Pregunta «¿Cómo debería pagarse más ayuda como esa?» y explicar b en `porQueMide`. | Sí |
| importante | CA-007-a | Dos asuntos y rebaja sin destinatario. | «…bajar el impuesto a las rentas medias y bajas» (AF026). | Sí |
| importante | CA-007 · escena | No explica los «tramos». | Una frase que los explique. | Sí |
| importante | CA-007 · anclas y valores | Correspondencia de A-D02-11 con −1/−2 sin escribir. | Anotarla en `porQueMide`. | Sí |
| importante | CA-007 · premisa | La escala de 2021 no prueba que no haya habido deflactación en 2025-2026. | Comprobar el BOE consolidado. | Marcado [no verificado] |
| importante | CA-009 · c y d | Las dos progresivas; «como otro ingreso» es jerga. | c: «poco si es modesta y bastante si es grande»; d: «como un sueldo del mismo valor». | Sí |
| importante | CA-009-b | No se distingue de a. | «…; las grandes, sí.» | Sí |
| importante | CA-010 · prefijos | «Ninguno / Pequeño / Moderado / Grande» empujan al medio. | Quitarlos. | Sí |
| importante | CA-011/012 · a frente a b | a mide el derecho del dueño (D01) y b baja más los impuestos que a. | a: «Ningún impuesto especial, ni recargo ni rebaja: cada dueño decide.» | Sí, con la nota en `porQueMide` |
| importante | CA-011/012 · c | La excepción de la reforma resuelve justo CA-012; c y d difieren en dos cosas. | Razón nueva de c; d «con pocas excepciones». | Sí |
| importante | CA-011/012 · premisa | Recargo del IBI con requisitos y topes (TRLRHL arts. 72.4 y 74). | Comprobar; «vacíos desde hace años». | Escena cambiada; marcado [no verificado] |
| importante | CA-011/012 · anclas | Una sola ancla, del polo +2. | Añadir A-D02-02 o A-D02-06. | A-D02-02 (solo contexto: `aptoProyeccion: false`) |
| menor | CA-012-a · precio | «Los jóvenes del barrio» sin antecedente. | Precio común. | Sí |
| menor | CA-007-b · razón | Segunda persona. | Impersonal. | Sí |
| menor | CA-008-b · razón | «Sin pedir más a nadie» no es cierto. | «…sin subir impuestos.» | Sí |
| menor | CA-010 · escena | «Toda la vida» dramatiza. | «…paga alquiler cada mes.» | Sí |
| menor | Longitudes | CA-009 a CA-012 al límite. | Recortar y alargar. | Sí, el comprobador pasa |
| menor | CA-007-d | Le falta el destino redistributivo. | «…a servicios y ayudas.» | Sí |

**Parejas:** CA-007↔008 no medía limpio por la deuda en +1 (corregido). CA-009↔010, bien en escenas; fallaban las anclas y los prefijos (prefijos corregidos; anclas a C-204). CA-011↔012, la excepción de la reforma neutralizaba CA-012 y la −2 medía D01 (corregido).

VEREDICTO: lista con correcciones
