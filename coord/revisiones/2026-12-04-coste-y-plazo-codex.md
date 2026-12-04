Revisión de Codex · C-202, C-204, C-209 y X-205 · commit a1b1e9369dcb002ab31b11d9150e6cffe6d6df0b

**Pediría cambiar las dos preguntas del exprés de Medio ambiente y energía antes de la puerta 3.** Una trata de restricciones de tráfico. La otra, del uso del suelo. El informe puede concluir que das «más prioridad al coste de la transición» aunque hayas decidido por la calidad del aire y la continuidad del cultivo. [Dos preguntas alternativas en el móvil](../../tests/e2e/capturas/X-205/energia-movil-claro.jpg) · [Escritorio](../../tests/e2e/capturas/X-205/energia-escritorio-oscuro.jpg).

## Qué infiere el informe

La opción CA-050-b limita el tráfico los días de más contaminación. CA-051-b permite los paneles si se puede seguir cultivando. Ambas respuestas juntas dan una inclinación firme hacia el **coste**. En cambio, crear la zona poco a poco y usar tierras de cultivo si no hay otro suelo cerca (c y c) da una inclinación firme hacia la **rapidez**. Ninguna de las cuatro opciones precisa qué coste se asumiría por ganar tiempo.

| Gravedad | Archivo y línea del borrador | Problema | Cómo comprobarlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Bloquea la lectura del eje | `content/casos/borrador/ola1-D09.json:93,158,200` | El suelo que se pierde ordena las opciones. El informe afirma una prioridad sobre coste o rapidez. | Contestar solo b/b o c/c. En 8 de 16 combinaciones el eje entra en «Lo que te define». | Mantener fijos el sitio y el proyecto. Explicitar qué cuesta reducir antes las emisiones. |
| Importante | `data/enunciados.json:7127`, `data/posiciones.json:3251,20478,27430` | AF101 incluye aceptar una demora. Los pasajes no lo dicen. | Con posiciones pendientes, las tres se traducen al mismo valor que CA-051-b. | Conservar las referencias para leerlas. Proponer AF101 solo como contexto, sin proyectar hasta verificar la condición. |
| Menor | `content/casos/borrador/ola1-D09.json:71,136–137` | La nota describe decisiones distintas y el identificador agrupa ambas. | Comparar crear una zona con aplicar una ya existente. | Si se repite una decisión, mantener las condiciones entre escenas. Revisar también la nota. |

## Qué dicen las tres fuentes de AF101

Consultadas el 4 de diciembre de 2026. Se examina el pasaje usado y otra medida del mismo programa. La ausencia de una condición en esos pasajes deja la postura sobre ella sin determinar.

| Lista | Alcance del pasaje | Otra medida que conviene leer |
| --- | --- | --- |
| BNG | [p. 69](https://xerais2026.bng.gal/wp-content/uploads/2026/11/bng-xerais-2026-programa-electoral.pdf#page=69). Frenar el acaparamiento de tierras, en particular de monte, para grandes proyectos de varios tipos. | [p. 55](https://xerais2026.bng.gal/wp-content/uploads/2026/11/bng-xerais-2026-programa-electoral.pdf#page=55). Fomento de renovables y autoconsumo. |
| PODEMOS | [p. 18](https://podemos.info/wp-content/uploads/2026/11/29N-programa-Podemos.-Paz-casa-y-trabajo.pdf#page=18). Plantea planificación y protección del entorno ante las grandes instalaciones solares. | [Medida 316, p. 94](https://podemos.info/wp-content/uploads/2026/11/29N-programa-Podemos.-Paz-casa-y-trabajo.pdf#page=94). Propone adelantar la transición. |
| VOX | [Medida 54, p. 34](https://www.voxespana.es/wp-content/uploads/2026/11/Programa-completo-A5-1.pdf#page=34). Protección de la riqueza agrícola y natural ante la instalación descontrolada de grandes plantas. | [Medida 44, p. 29](https://www.voxespana.es/wp-content/uploads/2026/11/Programa-completo-A5-1.pdf#page=29). Objeciones al Pacto Verde y a la imposición de zonas de bajas emisiones. |

BNG y VOX están entre las trece listas de referencia. PODEMOS figura en el banco más amplio. La edición accesible del BNG tiene 94 páginas y el localizador indica 91. Coinciden los pasajes en las páginas señaladas. De los otros dos documentos consulté el texto indexado del PDF oficial. No he certificado la identidad de los archivos. **La misma regla vale para las tres listas** aunque se intercambien las siglas. Tampoco se deduce si dejarían cultivar bajo los paneles.

## Ejercicio para el panel

Primero probé el cambio mínimo en memoria. Marcar solo AF101 con `aptoProyeccion: false` elimina las tres atribuciones de CA-051. Las demás proyecciones permanecen idénticas y el banco de 60 casos pasa el comprobador. En el perfil personal b/b persiste la misma frase sobre el coste. **Corregir las atribuciones deja pendiente qué se pregunta a la persona.**

Dos decisiones con dos perspectivas cada una. El exprés presenta a quien quiere reducir antes las emisiones de la línea y a quien tiene dificultades para pagar los paneles. En las otras escenas aparece la preocupación inversa. La pregunta, las condiciones y las opciones se mantienen. Cada opción tiene razón y precio.

| Decisión ficticia | Qué se elige | Qué permanece igual |
| --- | --- | --- |
| Autobuses de una línea | Cuántos de los tres se cambian un año antes. Entre cero y tres, a 10.000 euros extra por cada uno. | La línea y la flota eléctrica final. Paga el ayuntamiento. |
| Paneles en un tejado compartido | Cuándo empezar. Entre cuatro años por 400 euros y un año por 700 euros por vivienda. | El tejado y los paneles. El coste incluye el ahorro en la factura. |

**Los precios, plazos y efectos son inventados.** El [ensayo](coste-y-plazo-codex.mjs) propone textos para Claude y crea dos enunciados de contexto sin fuentes, posturas ni proyección. Mantiene D09 como eje personal. Sustituye en memoria las seis escenas por cuatro. Deja para otro ejercicio la fiscalidad de los vuelos, las restricciones al tráfico y la elección del suelo. No modifica el banco ni activa la comparación de España.

Conviene probar con personas si la respuesta refleja la prioridad que querían expresar. Repetir con otros importes y con distinto pagador. Las diferencias de renta, la lectura de números y la similitud entre ambas preguntas pueden influir. La escala heredada también da un salto mayor entre las dos opciones intermedias. El ejercicio ilustra una forma de preguntar y aún carece de validación.

## Comprobación

Preguntas del #81, idénticas en `8821308`. Motor 0.6.0, textos, listas y enunciados de este último commit. Para repetir, usar el código de esta revisión y ejecutar `node coord/revisiones/coste-y-plazo-codex.mjs --visor`. Abrir `test-results/lectura/coste-y-plazo.html` y elegir «Revisar el exprés por eje». Solo contiene cuatro escenas inventadas. Sin conexión, JavaScript ni recogida de respuestas.

- Ambas selecciones dan cuatro inclinaciones firmes por polo y ocho abiertas. Son combinaciones de opciones, sin frecuencias de población. Al invertir polos, signos y orden de opciones se conservan las frases y los juicios. Cambia lo que se pregunta.
- En la propuesta, repetir cada respuesta en la otra perspectiva conserva punto y juicio en 16 de 16 combinaciones. Responder solo a dos escenas de la misma decisión no da firmeza en ninguna de las 32 combinaciones.
- Quedan 58 casos, 20 en el exprés. Pasan esquema, comprobador del banco y lista de términos vetados. La comparación es idéntica en los dos controles con todas las respuestas a o d. Ninguna lista alcanza el mínimo. No se ha modificado el peso de las decisiones de P-049.
- En Chrome, lectura sin conexión de las ocho opciones y sus asignaciones en ambos temas. Sin desbordamiento a 320 px con letra al 200 % y colores forzados.

VEREDICTO: no se puede fusionar
