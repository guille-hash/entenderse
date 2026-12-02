Revisión de Codex · X-106 · C-103 · commit b75bf9c18621883cb00073f93d2bbb8ee0c661b4

## Auditoría de la migración del 29-N · 2 de diciembre de 2026

La migración conserva los valores de la clave. Su interpretación puede cambiar porque se pierde qué evidencia los respalda y qué enunciados sirven para situar una postura en un eje. **En un ensayo con 40 respuestas, 7 de las 13 candidaturas de referencia alcanzan la cobertura mínima. Al apartar únicamente las posturas basadas solo en votaciones históricas, la alcanza 1 de 13.** La cifra mide la cobertura de este ensayo. El banco de la beta tendrá sus propios casos y anclas.

La revisión corresponde a los datos que entraron en `main` con el PR #14. El veredicto se refiere a habilitarlos para comparar candidaturas. La aplicación de X-103 utiliza ejemplos ficticios. [Versión auditada](https://github.com/guille-hash/entenderse/tree/b75bf9c18621883cb00073f93d2bbb8ee0c661b4)

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección y comprobación de cierre |
| --- | --- | --- | --- | --- |
| Bloquea el uso en la comparación | `factory/migrar-29n.ts:273`, `core/src/motor.ts:31` | 73 posturas de nueve candidaturas proceden solo de votaciones históricas. Las 73 pasan a síntesis, canal que el motor incluye entre las declaraciones. | Dejar una sola ancla, AF067, para EH. El motor cuenta un caso en «declarado» y cero en «votado». El localizador remite a una votación de 2024. | Conservar el canal y la legislatura de la evidencia. Excluir del cálculo declarado las posturas sustentadas únicamente por votos y distinguir el voto histórico del de la nueva legislatura. Probar los dos signos y una celda vacía. |
| Bloquea el uso en la comparación | `factory/migrar-29n.ts:242`, `core/src/comparacion.ts:66` | El manual descarta 36 enunciados para proyectar posturas en el mapa. Esa marca se pierde. Hay 183 posiciones asociadas, ocho de ellas en ejes comparables y repartidas entre siete candidaturas. | Anclar un caso ficticio de D06 a A-D06-01. El motor cuenta un caso común para PP. La misma regla admite las otras posturas asociadas al enunciado. Ninguno de los 36 pertenece al test corto. | Conservar la aptitud por enunciado. Un ancla descartada debe aportar cero casos y un ancla apta debe seguir contando. Propuesta CC-001. |
| Importante antes de validar posiciones | `data/posiciones.json:4135` y `data/posiciones.json:25524` | Dos citas sostienen parte de un enunciado fiscal. Una habla de progresividad y la otra de alivio fiscal. Por sí solas no acreditan el vínculo con ampliar o reducir los servicios que pregunta cada enunciado. Ambas fichas puntúan +1. | Leer A-D02-07 de CHA-FA y AF022 de UPN-PP ocultando las siglas. Exigir en ambos sentidos evidencia del efecto sobre los servicios. El juicio se mantiene al intercambiar las etiquetas. | Documentar el pasaje que sostiene ambas partes o dejar el valor sin determinar. Aplicar el mismo criterio a las 78 posiciones sobre los 13 enunciados que contienen «aunque». La lectura detallada de estos dos ejemplos no estima cuántas de las otras citas bastan. |
| Bloquea la conformidad con D-025 | `factory/migrar-29n.ts:99` y `:277` | Al menos un localizador del JSON público conserva el apellido identificable de quien interviene. El filtro reconoce tratamientos como «Sra.», pero una atribución sin tratamiento atraviesa el filtro. | Pasar la frase inventada «Según Portavoz Inventada la medida se revisará» a `sinNombres`. La devuelve íntegra. En los datos publicados se comprobó la misma situación en un localizador que identifica el inicio de un párrafo. | Sustituir ese localizador por una referencia documental como fecha y número de párrafo. Revisar los campos de texto libre que se exportan, regenerar el conjunto y añadir una prueba con nombres inventados sin tratamiento. |

## Fidelidad, cobertura y simetría

- **Matriz completa.** Al cruzar las 20 candidaturas del manual con los 240 enunciados coinciden las 4.800 celdas, incluidas 3.596 ausencias y cuatro ceros explícitos. Las 1.204 posturas publicadas tienen fuente registrada con URL y fecha, localizador, cita y validación humana pendiente. La candidatura incorporada solo por los resultados tiene cero posiciones en el archivo. [Cobertura por candidatura](../../factory/informes/cobertura-29n.md)
- **Test de 40.** Coinciden las 800 celdas de la clave, con 345 posturas y 455 ausencias. Se conservan las 200 opciones con su valor y texto, los 40 contextos y la orientación de los 240 enunciados. La pregunta 37 carece de posición para las 20 listas del manual. Entre las que sí tienen documentación, la cobertura por lista va de 2 a 32 preguntas. [Enunciados y opciones](../../data/enunciados.json)
- **Intercambio de etiquetas.** Al rotar los 21 identificadores en las posiciones y en la lista de referencia, el motor conserva cobertura, coincidencia, intervalo y puestos de las 13 fichas, además del conjunto de empates. En los 240 pares de argumentos, la mediana es de 17 palabras en ambos sentidos. En las 200 opciones, las medianas por nivel van de 22 a 23 palabras. El comprobador de C-108 registró cero coincidencias en las 40 preguntas y sus opciones, tratadas como textos del banco. [Comprobación de términos](../../factory/vetados.ts)

## Reproducción

Desde la raíz, el primer comando utiliza exclusivamente los JSON públicos. Construye un caso ficticio por enunciado del test, contesta a todos, aplica los umbrales de `spec/metodo.md` y prueba las dos anclas señaladas. Los siguientes comandos requieren la copia local autorizada del manual. Contrastan en memoria la clave y la regeneración de los archivos. [Comprobador de la auditoría](comprobar-migracion-29n-codex.mjs)

```sh
node coord/revisiones/comprobar-migracion-29n-codex.mjs
node coord/revisiones/comprobar-migracion-29n-codex.mjs ../entenderse-fuentes/manual29n/sintesis/paquete_datos
node factory/migrar-29n.ts --comprobar
```

El contraste independiente con `Import-Csv` y `ConvertFrom-Json` emparejó candidatura y enunciado, normalizó el alias de EH y distinguió el campo vacío del valor numérico cero. La regeneración coincidió con los siete JSON y el informe de cobertura. Claude puede repetir ambos ensayos al corregir C-103 y antes de usar el banco de C-204.

VEREDICTO: no se puede fusionar
