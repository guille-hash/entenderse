# Web

La interfaz de Entenderse. Es el carril de Codex (`AGENTS.md`). Consume el contrato de Claude (`data/schemas/` y la API de `core/`) y nunca calcula afinidades por su cuenta. Brief en `design/brief.md`.

La portada y los casos usan **Una pregunta**. El mapa usa **Atlas de bolsillo**. Los tokens, las fuentes y los componentes que comparten están en el [sistema de diseño](../design/sistema/README.md).

## Revisar el borrador de España sin activarlo

X-234 permite leer un banco parcial antes de la puerta 3. Desde la raíz, con el commit público disponible en Git, ejecuta `node tests/e2e/ver-borrador.mjs a1b1e93 01a2b3c4`. Abre la ruta HTML que aparece en la terminal. Para otro borrador, usa su identificador de commit. El archivo lleva la fecha y la versión de los textos. Se puede abrir sin servidor, sin conexión y sin JavaScript. No se incluye en la web ni en Git. La web sigue usando el pueblo ficticio.

El índice agrupa por eje y abre cada pareja con una pregunta de la primera escena. Si la pregunta, las opciones, sus razones, precios y valores son iguales en ambas, aparecen una sola vez. Las demás parejas dicen «Dos versiones». La marca «Exprés» pertenece a cada escena. El orden de las opciones se sortea al generar el archivo y se mantiene en las dos columnas. Con «Ver los polos asignados y los enunciados» se puede comprobar qué implica cada opción y si el enunciado respalda la condición que se pregunta. No se lee la matriz de candidaturas, no se calcula ninguna afinidad y no hay controles para responder.

En el [borrador `a1b1e93` del 3 de diciembre](https://github.com/guille-hash/entenderse/tree/a1b1e9369dcb002ab31b11d9150e6cffe6d6df0b/content/casos/borrador) hay 60 casos y 30 parejas. En 17 coinciden las preguntas y opciones con sus valores. Otras siete llevan una marca de decisión compartida. El [banco sigue en revisión](https://github.com/guille-hash/entenderse/pull/81).

Abre **Comparar preguntas** en el índice. X-238 muestra los 24 grupos de este borrador en el orden de lectura. **Varias versiones** reúne las siete parejas que requieren comparar redacciones, empezando por dos preguntas sobre herencias. El enlace **Ir a «Una versión»** lleva al desplegable de las otras 17 parejas, numeradas del 8 al 24. Para abrirlo con el teclado, pulsa Espacio. **Volver al grupo** devuelve el foco al enlace de la pareja. Las seis parejas restantes se leen en el índice completo.

Desde [CC-004 en #97](https://github.com/guille-hash/entenderse/pull/97), el visor usa directamente el contrato y los grupos de `decisionesDe`. La función y los tipos de firmeza proceden de la [API pública del motor](../core/src/index.ts). Una marca parcial conserva juntos a los hermanos idénticos. El visor rechaza las marcas contradictorias y el uso de una misma marca en distintos ejes. Vuelve a generar el archivo para aplicar una actualización del motor. Los grupos del borrador siguen sujetos a revisión.

Para repetir las [16 capturas del ejemplo](../tests/e2e/capturas/X-238/), ejecuta `npm run test:e2e:app -- --capturas-grupos` tras compilar. El recorrido comprueba la numeración, los dos encabezados de nivel 2 y el foco en el desplegable. En el banco de arriba se probaron los 24 enlaces de los grupos y los 30 del índice en ambos temas, a 320 px con letra al 200 % y a 1.366 px, con el navegador desconectado y JavaScript desactivado.

Desde X-235, la cabecera y el nombre del archivo indican la versión y el orden. Para reproducir una lectura, escribe ambos códigos, por ejemplo `node tests/e2e/ver-borrador.mjs 772191a43ae1 01a2b3c4`. Puedes mantener el orden al cambiar de borrador si se conservan los identificadores de las parejas y las opciones. En el código de orden puedes usar mayúsculas o minúsculas. Si omites el segundo código, se hace un nuevo sorteo. Las variantes llevan el nombre de la situación cuando existe en el catálogo del mismo commit. Si falta, se indica el caso y, si hay varias, su número.

El ensayo de Playwright usa la biblioteca del ejemplo y una pareja ficticia creada a partir del caso de la plaza. Se prueba el foco al volver al índice, el cambio de tema, las variantes con y sin nombre, la inversión del eje y una diferencia de valor con el mismo texto. Para repetir las [12 capturas](../tests/e2e/capturas/X-235/), ejecuta `npm run test:e2e:app -- --capturas-parejas` tras compilar. Se conservan las [capturas anteriores](../tests/e2e/capturas/X-234/).

### Leer el exprés por eje

En el visor local, abre **Revisar el exprés por eje** y elige un eje. Verás su definición, las dos etiquetas del mapa y las preguntas del recorrido corto. Puedes abrir las preguntas juntas, con sus opciones, variantes y enunciados. **Volver al exprés** devuelve el foco a ese eje. También puedes ir directamente a uno añadiendo, por ejemplo, `#expres-D06` a la dirección del archivo. [Qué revela esta lectura de Seguridad y libertades](../coord/revisiones/2026-12-04-expres-seguridad-codex.md).

X-248 incluye cada caso marcado como exprés solo en su eje principal. El recuento usa las decisiones del banco completo, igual que el informe. Una misma decisión puede tener varias escenas. La cifra describe las preguntas disponibles y no garantiza ni firmeza ni respaldo para la comparación. Se conserva el sorteo de opciones de la vista por parejas. El código de orden y el eje determinan cómo se colocan los dos polos, sin consultar los signos. No hay un punto personal.

El 4 de diciembre, con `a1b1e93` y orden `01a2b3c4`, se cotejaron los diez ejes, las 20 preguntas y las 80 opciones en ambos temas a 360 y 1.366 px y a 320 px con colores forzados y letra doble. Cada eje tiene dos decisiones distintas. El HTML completo ocupa 307.166 bytes, frente a los 240.058 de la vista anterior. La web no carga ese archivo. El navegador estaba sin conexión y con JavaScript desactivado. Con cuatro códigos de orden, invertir los polos, los signos y el orden de las opciones conservó todo el HTML.

Las [capturas de X-248](../tests/e2e/capturas/X-248/) usan solo el pueblo ficticio. Para repetir las doce vistas nuevas, ejecutar `npm run test:e2e:app -- --capturas-expres` tras compilar. Las cuatro vistas anteriores del índice corresponden a `4f19272`.

## Probar la biblioteca

Desde la raíz, `npm run app:build` valida los ejemplos con C-101, comprueba los rótulos con C-108 y compila en `app/dist/`. `npm run app:preview` sirve el resultado en la dirección local indicada en la terminal, con la misma política de seguridad que el archivo `_headers`.

La portada ofrece dos casos de la biblioteca o los nueve comparables del pueblo ficticio. El mapa personal usa las respuestas que la persona confirma en este navegador. «Ver un mapa de ejemplo» abre el perfil de un registro ficticio de once respuestas. Tanto el punto como el margen proceden de `core.calcular`. La tabla usa los mismos valores y la misma orientación que el dibujo.

El mapa también da acceso a la [comparación a ciegas](#comparar-las-respuestas-del-pueblo).

### Qué guarda el historial

Al abrir una ficha, el navegador recibe el título **Fuentes · Entenderse**. En una pregunta recibe el número de caso y en el detalle de un eje, **Casos y mapa · Entenderse**. La página mantiene el nombre revelado, la pregunta adaptada y el tema en sus respectivos encabezados.

«Borrar todo» borra el registro de la web. El historial del navegador puede conservar las direcciones, incluidos el número del caso, el identificador del eje o la letra de la propuesta. También puede conservar títulos anteriores a este cambio.

El [recorrido de prueba](../tests/e2e/recorrido.mjs) lee los títulos de navegación de Chrome tras borrar. La [prueba en dos pestañas](../tests/e2e/idiomas.mjs) cambia la pregunta y el idioma sin incluir la variante en el título. En estas fotos de la Lista Beta, la prueba transcribe el título encima de la página. Esa primera línea solo aparece en la captura. Para regenerar la versión actual, ejecuta `npm run test:e2e:app -- --capturas-titulos` tras compilar.

| Pantalla | Antes | Después |
| --- | --- | --- |
| Móvil · claro | [Ficha de Lista Beta](../tests/e2e/capturas/X-230/antes-movil-claro.jpg) | [Fuentes](../tests/e2e/capturas/X-230/despues-movil-claro.jpg) |
| Móvil · oscuro | [Ficha de Lista Beta](../tests/e2e/capturas/X-230/antes-movil-oscuro.jpg) | [Fuentes](../tests/e2e/capturas/X-230/despues-movil-oscuro.jpg) |
| Escritorio · claro | [Ficha de Lista Beta](../tests/e2e/capturas/X-230/antes-escritorio-claro.jpg) | [Fuentes](../tests/e2e/capturas/X-230/despues-escritorio-claro.jpg) |
| Escritorio · oscuro | [Ficha de Lista Beta](../tests/e2e/capturas/X-230/antes-escritorio-oscuro.jpg) | [Fuentes](../tests/e2e/capturas/X-230/despues-escritorio-oscuro.jpg) |

### Probar cómo se calcula el mapa

Abre **Cómo se calcula** junto a **Perfil por ejes** o al pie de un caso. Mueve las dos barras con un toque o con las flechas. El dibujo y la tabla responden al mismo cálculo. En este ejemplo los dos casos pesan igual.

| Horario de la biblioteca | Turno del equipo | Posición | Margen |
| --- | --- | --- | --- |
| 50 % | 50 % | 50 % | 50 % a 50 % |
| 25 % | 75 % | 50 % | 25 % a 75 % |
| 0 % | 100 % | 50 % | 0 % a 100 % |

Las barras representan respuestas ficticias a [los casos CA-001 y CA-002](../data/ejemplo/casos.json). El centro combina las dos opciones intermedias de cada caso. **¿De dónde sale la banda?** muestra las medias posibles al repetir una respuesta o tomar ambas. El margen depende de las respuestas disponibles. Con dos iguales puede quedar en un punto sin que eso garantice lo que responderías a otras preguntas.

La ayuda usa un registro aparte en memoria, sin candidaturas ni acceso a las respuestas personales. El enlace `#metodo` también se puede abrir en una pestaña propia. [Método del motor](../spec/metodo.md) · [Comprobación independiente de los 25 pares](../tests/e2e/metodo.mjs). Para repetir las capturas tras compilar, usa `npm run test:e2e:app -- --capturas-metodo`. Los textos `metodo.*` proceden del [catálogo del recorrido](../content/textos/recorrido.json).

[Mapa antes](../tests/e2e/capturas/X-311/antes-mapa-movil-claro.jpg) · [Mapa ahora](../tests/e2e/capturas/X-311/despues-mapa-movil-claro.jpg) · [Dos respuestas distintas](../tests/e2e/capturas/X-311/despues-consulta-movil-claro.jpg) · [Dos iguales](../tests/e2e/capturas/X-311/despues-iguales-movil-oscuro.jpg) · [Los dos extremos](../tests/e2e/capturas/X-311/despues-extremos-escritorio-claro.jpg)

### Consultar los casos de cada eje

En **Tu mapa**, pulsa **Ver casos** bajo Jardines y **Abrir el caso** en la pregunta sobre qué árboles plantar. Así llegas al noveno caso sin pasar por los ocho anteriores. **Guardar y volver** actualiza la respuesta y abre el eje. **Volver sin guardar** descarta lo que acabas de editar. **Saltar** guarda el salto. Si hay una respuesta de una versión antigua, la tarjeta avisa antes de sustituirla.

El detalle usa el punto, el margen y los recuentos del mapa. Recupera de cada respuesta libre solo las opciones que la persona marcó. La escena se lee con el turno actual. En el ejemplo del festival, la opción del polideportivo también cuenta en Jardines con menos peso. Se muestra al final con un enlace a Sonido, su eje de origen. Los casos de Fiestas quedan fuera de los nueve del recorrido. El mapa de la persona ficticia es de solo lectura.

Los enlaces identifican el eje o el número del caso. El orden del recorrido y el sorteo de opciones se conservan. Abrir un eje no guarda respuestas. El detalle se actualiza al confirmar o borrar en otra pestaña. El informe impreso y la tarjeta para compartir mantienen su contenido.

[Mapa antes](../tests/e2e/capturas/X-227/antes-mapa-movil-claro.jpg) · [Mapa ahora](../tests/e2e/capturas/X-227/despues-mapa-movil-claro.jpg) · [Horarios en el móvil](../tests/e2e/capturas/X-227/despues-ejemplo-movil-oscuro.jpg) · [Jardines en escritorio](../tests/e2e/capturas/X-227/despues-personal-escritorio-claro.jpg) · [Revisar el noveno caso](../tests/e2e/capturas/X-227/despues-editar-movil-claro.jpg).

Para repetir la prueba tras compilar, ejecuta `npm run test:e2e:app -- --capturas-eje`. Sin la opción de capturas se prueban las dos orientaciones de Jardines. [Datos ficticios](../data/ejemplo/casos.json) y [prueba de X-227](../tests/e2e/casos-eje.mjs). Los rótulos `eje.*` vienen del [catálogo del recorrido](../content/textos/recorrido.json).

### De dónde sale el punto

Abre **Ver un mapa de ejemplo → Horarios → Ver casos → ¿De dónde sale el 50 %?**. La raya sitúa cada respuesta en la escala del eje. El punto marca su media. En el ejemplo son 25 %, 50 % y 75 %. La segunda fila reúne dos opciones de un mismo caso y cuenta una sola vez.

En el otro ejemplo, con Jardines orientado hacia Prado silvestre, la respuesta propia vale 100 % y pesa 1. La del festival vale 25 % y pesa 0,25. Solo una de sus dos opciones cuenta en Jardines, con la mitad del peso que tendría sola. La media del motor es `(100 + 25 × 0,25) / 1,25 = 85 %`. Al invertir los polos se lee 15 %. El margen sigue en la tira principal.

La tabla se abre solo si hay punto. Si coinciden los textos de las opciones, identifica cada respuesta por su escena. Omite las palabras libres, las dudas, los saltos y las respuestas de otra versión. Consultarla funciona sin conexión y conserva el registro. Al cambiar otra pestaña las respuestas, la tabla se actualiza. Si desaparece el punto, desaparecen también los valores de la tabla.

[Antes en móvil](../tests/e2e/capturas/X-233/antes-iguales-movil-claro.jpg) · [Horarios en móvil](../tests/e2e/capturas/X-233/despues-iguales-movil-claro.jpg) · [Jardines en móvil](../tests/e2e/capturas/X-233/despues-pesos-movil-claro.jpg) · [Jardines invertido en escritorio](../tests/e2e/capturas/X-233/despues-pesos-escritorio-oscuro.jpg) · [Todas las capturas](../tests/e2e/capturas/X-233/)

Después de compilar, `npm run test:e2e:app -- --capturas-desglose` repite las [pruebas](../tests/e2e/casos-eje.mjs) y genera las imágenes actuales. [CC-003](../coord/CAMBIOS-CONTRATO.md#cc-003--consultar-qué-aporta-una-respuesta-al-punto-del-mapa) incorpora `aportes` a la API pública del motor. La tabla la consulta a través del contrato.

### Consultar el glosario sin interrumpir el recorrido

En el mapa, toca **Posición** o **Margen de incertidumbre**. En la comparación, abre **¿Cuándo se muestra un porcentaje?** y en la ficha, **¿Qué significa «pendiente de validación»?**. La explicación aparece en primer lugar. Puedes abrir otras a la vez. Con **Cerrar** o Escape vuelves al enlace desde el que preguntaste. El pie del recorrido da acceso a las 16 palabras, también mientras escribes una respuesta.

La dirección `#glosario` abre la página completa. Al copiar un enlace como `#glosario-margen`, la dirección solo identifica el término. Las [definiciones de Claude](../content/textos/glosario.json) se incluyen en la compilación y se pueden consultar sin conexión una vez cargada la web. La [compilación](textos-recorrido.ts) exige los títulos, las definiciones y los controles del catálogo editorial. Omite las notas para traducir el recorrido y la comparación. El glosario está pendiente de revisión humana.

| Pantalla | Móvil | Escritorio |
| --- | --- | --- |
| Leyenda del mapa | [Antes](../tests/e2e/capturas/X-306/antes-leyenda-movil-claro.jpg) · [Ahora](../tests/e2e/capturas/X-306/despues-leyenda-movil-claro.jpg) | [Antes](../tests/e2e/capturas/X-306/antes-leyenda-escritorio-oscuro.jpg) · [Ahora](../tests/e2e/capturas/X-306/despues-leyenda-escritorio-oscuro.jpg) |
| Consulta | [Margen](../tests/e2e/capturas/X-306/despues-margen-movil-claro.jpg) | [Cobertura](../tests/e2e/capturas/X-306/despues-cobertura-escritorio-oscuro.jpg) |
| Página completa | [Oscuro](../tests/e2e/capturas/X-306/despues-glosario-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-306/despues-glosario-escritorio-claro.jpg) |

Después de compilar, `npm run test:e2e:app -- --capturas-glosario` repite la [prueba del glosario](../tests/e2e/glosario.mjs) y guarda las vistas actuales. Comprueba el catálogo completo, el acceso con teclado y tacto, el contraste, la lectura a 320 px con letra doble, la ausencia de peticiones durante la consulta y la conservación del borrador, el sorteo y las siglas que se han revelado.

### Elegir recorrido y leer un mapa sin posiciones

Los tiempos de la portada son estimaciones para responder a los casos del pueblo. Se calculan al contar las palabras de escenas, preguntas, opciones, razones y costes. Se redondean a 2 y 8 minutos a partir de unas 213 y 828 palabras, a razón de 150 palabras por minuto y 15 segundos para decidir en cada caso. La estimación excluye la lectura del resultado y está pendiente de contraste con personas. Al retomar se indica cuántos casos se han visto. El recorrido largo incluye los de la biblioteca y la plaza. Si ya se vieron el primero, el segundo, el cuarto y el quinto, se pasa del tercero al sexto. Si se llega al final con algún hueco anterior, se vuelve al primero. Al revisar una respuesta guardada se avanza de caso en caso.

Con cero respuestas, solo saltos, dudas o respuestas de una versión antigua, la introducción del mapa explica la situación. Con una opción elegida, el mapa indica que hacen falta al menos dos aportes al eje. Hasta entonces se conservan los recuentos y no se pinta ningún punto. Con nueve dudas la portada ofrece revisar los casos. El aviso de conexión se actualiza con la señal del navegador, sin peticiones de prueba. Si el guardado falla, distingue los cambios temporales de los ya guardados.

| Pantalla | Antes en móvil | Ahora en móvil | Ahora en escritorio |
| --- | --- | --- | --- |
| Portada | [Claro](../tests/e2e/capturas/X-207/antes-portada-movil-claro.jpg) | [Claro](../tests/e2e/capturas/X-207/despues-portada-movil-claro.jpg) | [Oscuro](../tests/e2e/capturas/X-207/despues-portada-escritorio-oscuro.jpg) |
| Sin respuestas | [Claro](../tests/e2e/capturas/X-207/antes-sin-respuestas-movil-claro.jpg) | [Claro](../tests/e2e/capturas/X-207/despues-sin-respuestas-movil-claro.jpg) | [Oscuro](../tests/e2e/capturas/X-207/despues-sin-respuestas-escritorio-oscuro.jpg) |
| Dos dudas | [Oscuro](../tests/e2e/capturas/X-207/antes-dudas-movil-oscuro.jpg) | [Oscuro](../tests/e2e/capturas/X-207/despues-dudas-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-207/despues-dudas-escritorio-claro.jpg) |

Tras compilar, `npm run test:e2e:app -- --capturas-llegada` repite la [prueba de las dos pestañas](../tests/e2e/llegada.mjs) y guarda dieciséis capturas, incluido el [aviso de versión junto al mapa](../tests/e2e/capturas/X-207/despues-version-movil-claro.jpg). En cinco cargas locales de Chrome a 360 px, sin caché, con 150 ms de latencia, 1,6 Mbit/s y CPU ×4, abrir «Recorrer el pueblo» y marcar una opción llevó entre 1153 y 1202 ms (mediana 1163 ms).

### Cuánto queda al retomar

La portada estima el tiempo de los casos pendientes con la [misma regla](src/duracion.ts) que al empezar. Usa los textos comunes del banco. Para una misma lista de casos pendientes, el tiempo es igual cualquiera que sea la opción, el turno o la fecha guardada. No hay cronómetro. Tras los dos casos de la biblioteca quedan unos 6 minutos para los siete del pueblo. Cuando se han visto todos, desaparece la estimación.

Una duda o un salto confirmado cuenta como caso visto. Una respuesta antigua queda pendiente. En la biblioteca y la plaza, si la segunda respuesta ya está guardada, completar la primera lleva al mapa y conserva la segunda, incluida su fecha. Si se revisa una respuesta vigente, sigue siendo posible pasar a la siguiente.

| Portada | Antes | Ahora |
| --- | --- | --- |
| Falta el primer caso de la biblioteca | [Móvil claro](../tests/e2e/capturas/X-231/antes-pausa-movil-claro.jpg) | [Móvil claro](../tests/e2e/capturas/X-231/despues-pausa-movil-claro.jpg) · [Escritorio oscuro](../tests/e2e/capturas/X-231/despues-pausa-escritorio-oscuro.jpg) |
| Biblioteca terminada | [Escritorio claro](../tests/e2e/capturas/X-231/antes-biblioteca-escritorio-claro.jpg) | [Escritorio claro](../tests/e2e/capturas/X-231/despues-biblioteca-escritorio-claro.jpg) · [Móvil oscuro](../tests/e2e/capturas/X-231/despues-biblioteca-movil-oscuro.jpg) |

Tras compilar, ejecuta `npm run test:e2e:app -- --capturas-pausa` para repetir las [pruebas](../tests/e2e/llegada.mjs) y guardar las ocho vistas actuales. Se comprueban el nombre y la descripción accesibles, la actualización desde otra pestaña sin conexión, el foco y la lectura a 320 px con letra doble. Con seis de nueve vistos, tres casos cortos dejan 2 minutos y tres largos dejan 3.

### Recorrido completo sin IA

La [prueba de X-206](../tests/e2e/recorrido.mjs) empieza con una sesión nueva. Elige un turno, abre la otra perspectiva, responde con palabras propias y dos opciones cercanas, retoma los siete casos restantes y ajusta el peso de Servicios. Comprueba tres posiciones en el mapa, cuatro propuestas a ciegas, puentes en tres temas y la ficha de una lista al revelarla. Después descarga la imagen y la copia, borra los datos y vuelve al mapa. El almacén debe seguir vacío.

La red sigue activa. Playwright permite los archivos locales de la compilación al entrar. Luego solo admite el icono fijo, que Chromium puede volver a pedir. La prueba falla si observa otra petición, un WebSocket, una infracción de la política de contenidos o un error de la web. En un contexto separado se comprueba que detecta una petición local del icono con un parámetro y una consulta bloqueada por la política.

Para repetir las [16 capturas](../tests/e2e/capturas/X-206/), compila la web y ejecuta `npm run test:e2e:app -- --capturas-recorrido`. Las letras y los polos se sortean en cada sesión. [Retomar en móvil](../tests/e2e/capturas/X-206/retomar-movil-claro.jpg) · [Mapa en oscuro](../tests/e2e/capturas/X-206/mapa-movil-oscuro.jpg) · [Comparación en escritorio](../tests/e2e/capturas/X-206/comparacion-escritorio-claro.jpg) · [Tras borrar](../tests/e2e/capturas/X-206/borrado-escritorio-oscuro.jpg)

## Guardar, recuperar y borrar los datos del pueblo

«Tus datos», al pie de cada pantalla, permite guardar en un archivo las respuestas confirmadas, el texto libre, el turno, los pesos, las letras, el idioma y el orden de las opciones. Al introducir una contraseña, el botón pasa de «Descargar sin contraseña» a «Descargar con contraseña». Hay que repetirla. En una pestaña temporal se puede descargar lo que hay en ella. Para abrir o borrar hace falta acceso al almacén del navegador.

El formato `entenderse-pueblo-v1` admite el banco ficticio actual y archivos de hasta 1 MiB. La copia sin cifrar es JSON legible. En el archivo cifrado, la cabecera de formato termina en LF. Le siguen 16 bytes de sal, 12 de vector de inicialización y el JSON cifrado con su etiqueta de autenticación de 16 bytes. WebCrypto genera la sal y el vector de nuevo en cada descarga, deriva una clave no extraíble de 256 bits con PBKDF2-HMAC-SHA-256 (600 000 iteraciones) y usa AES-GCM con la cabecera como datos autenticados. Un fallo al cifrar detiene la descarga. La contraseña y la marca interna de sustitución del registro quedan fuera del archivo. Referencias consultadas el 3 de diciembre de 2026 para [el coste de la derivación](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html#pbkdf2) y [los parámetros de AES-GCM](https://developer.mozilla.org/en-US/docs/Web/API/AesGcmParams).

Antes de abrir una copia se valida el registro con el esquema del contrato, las versiones de los casos, sus opciones y el sorteo. El diálogo avisa de la sustitución. La transacción comprueba que el registro sigue siendo el que había al abrir el diálogo. Al borrar se vacía todo el almacén, incluidos los sorteos. El nuevo orden vive en memoria hasta la siguiente confirmación. Las pestañas con comunicación local descartan sus borradores. Si la transacción detecta un cambio de registro, se descarta la escritura pendiente incluso sin ese canal. Los archivos que hayas guardado fuera del navegador permanecen en tu dispositivo.

La [prueba de Chrome](../tests/e2e/tus-datos.mjs) abre ambas copias sin red. Comprueba un byte alterado, otra contraseña, un fallo del cifrado, quince archivos inválidos, escrituras interrumpidas y cero registros tras borrar, consultar el mapa y recargar. Las pruebas incluyen una escritura concurrente, cancelación con el teclado y letra doble a 320 px. En cinco cargas en frío a 360 px con 150 ms de latencia, 1,6 Mbit/s y CPU ×4, abrir el diálogo de borrado llevó de 1054 a 1090 ms (mediana 1072 ms). Para repetir las capturas de la pantalla y los diálogos tras compilar, ejecuta `npm run test:e2e:app -- --capturas-datos`.

Se pueden descargar también versiones anteriores del banco y de los casos, tanto legibles como cifradas. Antes de descargar se avisa si esta versión de la web no puede restaurar el archivo. Al importar se comprueban además los turnos, los bloques, las orientaciones de sorteo y los ID del banco actual. Una copia ajena o antigua deja intacto el registro que ya había. En el diálogo de una copia cifrada, el campo de la clave recibe el foco y permite confirmar con Intro. Al borrar, el foco inicial está en «No, volver». Si hay que desplazarse para leer el aviso completo, empieza en el título y Tab lleva a «No, volver».

Playwright prueba el banco 0.0.9 y una versión distinta de una respuesta. Comprueba que el archivo legible conserva el registro y el orden. Node descifra por separado el archivo antiguo y compara sus bytes con el legible. Tras compilar, `npm run test:e2e:app -- --capturas-antiguas` guarda ocho vistas. [Aviso al descargar](../tests/e2e/capturas/X-207/copia-antigua-movil-oscuro.jpg) · [Foco al importar](../tests/e2e/capturas/X-207/clave-con-foco-escritorio-claro.jpg)

| Pantalla | Móvil claro | Móvil oscuro | Escritorio claro | Escritorio oscuro |
| --- | --- | --- | --- | --- |
| Pie anterior | [Ver](../tests/e2e/capturas/X-207/antes-abrir-datos-movil-claro.jpg) | [Ver](../tests/e2e/capturas/X-207/antes-abrir-datos-movil-oscuro.jpg) | [Ver](../tests/e2e/capturas/X-207/antes-abrir-datos-escritorio-claro.jpg) | [Ver](../tests/e2e/capturas/X-207/antes-abrir-datos-escritorio-oscuro.jpg) |
| Nuevo acceso | [Ver](../tests/e2e/capturas/X-207/despues-abrir-datos-movil-claro.jpg) | [Ver](../tests/e2e/capturas/X-207/despues-abrir-datos-movil-oscuro.jpg) | [Ver](../tests/e2e/capturas/X-207/despues-abrir-datos-escritorio-claro.jpg) | [Ver](../tests/e2e/capturas/X-207/despues-abrir-datos-escritorio-oscuro.jpg) |
| Tus datos | [Ver](../tests/e2e/capturas/X-207/datos-movil-claro.jpg) | [Ver](../tests/e2e/capturas/X-207/datos-movil-oscuro.jpg) | [Ver](../tests/e2e/capturas/X-207/datos-escritorio-claro.jpg) | [Ver](../tests/e2e/capturas/X-207/datos-escritorio-oscuro.jpg) |
| Abrir una copia cifrada | [Ver](../tests/e2e/capturas/X-207/confirmar-copia-movil-claro.jpg) | [Ver](../tests/e2e/capturas/X-207/confirmar-copia-movil-oscuro.jpg) | [Ver](../tests/e2e/capturas/X-207/confirmar-copia-escritorio-claro.jpg) | [Ver](../tests/e2e/capturas/X-207/confirmar-copia-escritorio-oscuro.jpg) |
| Borrar todo | [Ver](../tests/e2e/capturas/X-207/confirmar-borrado-movil-claro.jpg) | [Ver](../tests/e2e/capturas/X-207/confirmar-borrado-movil-oscuro.jpg) | [Ver](../tests/e2e/capturas/X-207/confirmar-borrado-escritorio-claro.jpg) | [Ver](../tests/e2e/capturas/X-207/confirmar-borrado-escritorio-oscuro.jpg) |

### Repetir el borrado con otras pestañas abiertas

**Si tienes abiertas más pestañas de Entenderse, ciérralas antes de borrar.** Cuando llega el aviso local de «Borrar todo», la pestaña descarta borradores, claves y siglas reveladas aunque falle la lectura del almacén. El aviso recibe el foco. Si el almacén ya estaba vacío, la sesión anterior también caduca. La web lo recuerda solo en memoria, sin añadir ninguna marca al almacén, al historial ni a las copias. Solo se anuncia un borrado confirmado.

**Límite.** Una pestaña sin comunicación local o que reciba el aviso tarde podría guardar una respuesta pendiente. Tras dos borrados seguidos sin escribir nada, una lectura solo ve el almacén vacío. No permite distinguir los dos momentos. La recomendación del diálogo sirve también para las pestañas suspendidas.

**X-247 · 4 de diciembre.** En [la prueba](../tests/e2e/tus-datos.mjs), tres pestañas sin conexión repiten el borrado con dos sorteos idénticos. En la versión anterior, liberar un guardado pendiente volvía a grabar el texto libre. Ahora quedan cero registros, se retira la contraseña de la tercera pestaña y se puede confirmar una respuesta nueva. En la otra prueba, la escritura terminó antes del borrado y se demora su confirmación. El texto tampoco reaparece en pantalla, incluso con la lectura local bloqueada. A 320 px y con letra doble se comprueban el título, el primer Tab, Escape y la ausencia de desplazamiento horizontal.

Tras compilar, `npm run test:e2e:app -- --capturas-segundo-borrado` guarda el diálogo y el estado de la pregunta tras recibir el aviso. La frase de la prueba es inventada.

| Vista | Móvil claro | Móvil oscuro | Escritorio claro | Escritorio oscuro |
| --- | --- | --- | --- | --- |
| Antes, texto pendiente | [Ver](../tests/e2e/capturas/X-247/antes-movil-claro.jpg) | [Ver](../tests/e2e/capturas/X-247/antes-movil-oscuro.jpg) | [Ver](../tests/e2e/capturas/X-247/antes-escritorio-claro.jpg) | [Ver](../tests/e2e/capturas/X-247/antes-escritorio-oscuro.jpg) |
| Al confirmar | [Ver](../tests/e2e/capturas/X-247/confirmar-movil-claro.jpg) | [Ver](../tests/e2e/capturas/X-247/confirmar-movil-oscuro.jpg) | [Ver](../tests/e2e/capturas/X-247/confirmar-escritorio-claro.jpg) | [Ver](../tests/e2e/capturas/X-247/confirmar-escritorio-oscuro.jpg) |
| Tras el aviso | [Ver](../tests/e2e/capturas/X-247/despues-movil-claro.jpg) | [Ver](../tests/e2e/capturas/X-247/despues-movil-oscuro.jpg) | [Ver](../tests/e2e/capturas/X-247/despues-escritorio-claro.jpg) | [Ver](../tests/e2e/capturas/X-247/despues-escritorio-oscuro.jpg) |

### Si aparece un registro de otro banco

El banco del pueblo y el borrador de España pueden compartir números de caso, opción y versión. La web comprueba `meta.datosDeEjemplo` antes de actualizar un registro antiguo, revisar respuestas o calcular un perfil. También comprueba la procedencia de las fuentes de la comparación. Dentro de cada transacción verifica de nuevo el registro que hay y el que se va a escribir. Si falta la marca, tiene otro tipo o no coincide, deja intacto el original.

La base de datos y el canal entre pestañas conservan el nombre `entenderse-ejemplo`. Queda reservado `entenderse-espana` para la futura conexión al banco político. Hoy la web solo abre el primero. La copia `entenderse-pueblo-v1` es exclusiva del pueblo. La marca distingue ambos bancos, pero no acredita el origen de un archivo editado a mano. Tampoco distingue dos bancos futuros con la misma marca.

Si esto ocurre al entrar, puedes seguir en la pestaña y descargar sus respuestas antes de cerrarla. No puedes borrar ni sustituir el registro que no se ha podido identificar. Si ocurre al confirmar una respuesta, la web te permite decidir si sigues solo en la pestaña.

La [prueba de dos pestañas](../tests/e2e/banco-local.mjs) cambia solo la marca del registro de muestra y deja intactas las once respuestas. En `58093eb` la migración de la cabecera antigua cambiaba la marca a la del pueblo y aparecían tres puntos en el mapa. La versión actual deja el mapa vacío y el original intacto. La [prueba del banco](banco-local.test.mjs) invierte también el sentido del cambio. Para repetir las capturas actuales tras compilar, usa `npm run test:e2e:app -- --capturas-banco`.

| Tus datos | Móvil claro | Móvil oscuro | Escritorio claro | Escritorio oscuro |
| --- | --- | --- | --- | --- |
| Antes | [Ver](../tests/e2e/capturas/X-229/antes-movil-claro.jpg) | [Ver](../tests/e2e/capturas/X-229/antes-movil-oscuro.jpg) | [Ver](../tests/e2e/capturas/X-229/antes-escritorio-claro.jpg) | [Ver](../tests/e2e/capturas/X-229/antes-escritorio-oscuro.jpg) |
| Con X-229 | [Ver](../tests/e2e/capturas/X-229/registro-movil-claro.jpg) | [Ver](../tests/e2e/capturas/X-229/registro-movil-oscuro.jpg) | [Ver](../tests/e2e/capturas/X-229/registro-escritorio-claro.jpg) | [Ver](../tests/e2e/capturas/X-229/registro-escritorio-oscuro.jpg) |

## Dar importancia a los bloques

Tras los nueve casos del pueblo se abre «Lo que más te importa». También se puede entrar desde el mapa y la comparación personales. Los recorridos de dos casos llevan directamente al mapa. El ejemplo resuelto mantiene sus pesos originales.

La escala va de 0 a 2 en pasos de 0,5 y empieza en 1, el valor que usa el motor cuando no hay una preferencia. «Dejar todos iguales» devuelve cada control a 1. «Ver mi mapa» confirma los cambios. Cada barra nombra los temas de su bloque. Solo aparecen los bloques con casos en este recorrido. Si un registro previo trae valores mayores, la escala se amplía por igual en todas las barras. Los pesos que no se editan se conservan.

En la [prueba de Chrome](../tests/e2e/importancia.mjs), con las [respuestas ficticias](../data/ejemplo/registro.json), la propuesta D coincide un 71 % con bloques iguales y un 83 % al poner Servicios en «Nada». Si ambos bloques están en «Nada», los tres temas pesan igual y la coincidencia es del 75 %. El motor hace todo el cálculo. Se coteja el HTML del mapa en cada paso y se comprueba el cambio de lengua, una escritura interrumpida y la edición simultánea del mismo bloque y de bloques distintos. Cinco cargas en frío a 360 px con 150 ms de latencia, 1,6 Mbit/s y CPU ×4 dieron entre 766 y 871 ms hasta cambiar la primera barra (mediana 839 ms).

Para repetir las capturas de las barras tras compilar, ejecuta `npm run test:e2e:app -- --capturas-importancia`.

| Pantalla | Móvil claro | Móvil oscuro | Escritorio claro | Escritorio oscuro |
| --- | --- | --- | --- | --- |
| Mapa anterior | [Ver](../tests/e2e/capturas/X-207/antes-abrir-pesos-movil-claro.jpg) | [Ver](../tests/e2e/capturas/X-207/antes-abrir-pesos-movil-oscuro.jpg) | [Ver](../tests/e2e/capturas/X-207/antes-abrir-pesos-escritorio-claro.jpg) | [Ver](../tests/e2e/capturas/X-207/antes-abrir-pesos-escritorio-oscuro.jpg) |
| Acceso desde el mapa | [Ver](../tests/e2e/capturas/X-207/despues-abrir-pesos-movil-claro.jpg) | [Ver](../tests/e2e/capturas/X-207/despues-abrir-pesos-movil-oscuro.jpg) | [Ver](../tests/e2e/capturas/X-207/despues-abrir-pesos-escritorio-claro.jpg) | [Ver](../tests/e2e/capturas/X-207/despues-abrir-pesos-escritorio-oscuro.jpg) |
| Al llegar | [Ver](../tests/e2e/capturas/X-207/pesos-iniciales-movil-claro.jpg) | [Ver](../tests/e2e/capturas/X-207/pesos-iniciales-movil-oscuro.jpg) | [Ver](../tests/e2e/capturas/X-207/pesos-iniciales-escritorio-claro.jpg) | [Ver](../tests/e2e/capturas/X-207/pesos-iniciales-escritorio-oscuro.jpg) |
| Al mover dos barras | [Ver](../tests/e2e/capturas/X-207/pesos-elegidos-movil-claro.jpg) | [Ver](../tests/e2e/capturas/X-207/pesos-elegidos-movil-oscuro.jpg) | [Ver](../tests/e2e/capturas/X-207/pesos-elegidos-escritorio-claro.jpg) | [Ver](../tests/e2e/capturas/X-207/pesos-elegidos-escritorio-oscuro.jpg) |

La compilación cruza las citas de la ficha con el catálogo de fuentes del pueblo. Si falta una fuente, indica la candidatura, el enunciado, el canal y el identificador que falta. En una votación también indica la legislatura. [Pruebas con las dos citas ficticias](validar-ejemplo.test.mjs)

El banco de ejemplo aporta los textos de los casos y el catálogo de C-208 aporta los rótulos de la interfaz. Cada entrada tiene texto en castellano y admite traducciones al catalán, euskera y gallego. Se pueden probar con `?lang=ca`, `?lang=eu` y `?lang=gl`. La ficha de biblioteca es una ilustración original en HTML y CSS. La compilación incluye las licencias de ambas fuentes locales. [Catálogo editorial](../content/textos/interfaz.json)

Después de compilar, `npm run test:e2e:app` recorre la aplicación con Chromium. La variable opcional `ENTENDERSE_CANAL_CHROMIUM=chrome` permite usar un Chrome local.

## Comprobar la vista privada de Pages

A-004 autoriza una vista por invitación. **Antes de subir la web**, abre *Settings → Preview access → Manage* en el proyecto de Pages. Revisa en Access los dos destinos y la lista de correos permitidos. El botón *Restrict previews* por sí solo protege las vistas previas y deja abierta la dirección principal del proyecto. [Alcance de la opción de Pages](https://developers.cloudflare.com/pages/platform/known-issues/#enable-access-on-your-pagesdev-domain)

En Entenderse se guardaron ambos destinos en **una sola aplicación** el 3 de diciembre de 2026. Se conservó el comodín y se añadió el dominio principal con *Add public hostname*. Para que la misma regla abarque todas las rutas, los campos deben quedar así.

| Destino | Subdominio | Dominio | Ruta |
| --- | --- | --- | --- |
| Vistas previas | `*` | `PROYECTO.pages.dev` | Vacía |
| Principal | Vacío | `PROYECTO.pages.dev` | Vacía |

La única política permite entrar a las direcciones de correo enumeradas expresamente. El único método de entrada es el código de un solo uso. Revisa los dos destinos si cambias la política y mantén los correos fuera del repositorio. [Destinos de las aplicaciones de Access](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/self-hosted-public-app/)

Con el proyecto vacío se puede probar el comodín con dos etiquetas ficticias. Tras el primer despliegue privado, repite la prueba con sus direcciones reales desde la raíz del repositorio.

```sh
node app/comprobar-access.mjs EQUIPO PROYECTO ALIAS HASH
```

`EQUIPO` es la etiqueta que precede a `.cloudflareaccess.com`. `PROYECTO` es la que precede a `.pages.dev` en la dirección principal asignada. `ALIAS` y `HASH` se copian de las dos direcciones del despliegue de prueba. Si solo existe el dominio principal, se pueden omitir las dos últimas etiquetas para comprobarlo por separado. [Direcciones de un despliegue de prueba](https://developers.cloudflare.com/pages/configuration/preview-deployments/)

La orden pide la portada, el icono y la imagen del enlace en cada dirección sin cookies y se detiene en la primera respuesta HTTP. Comprueba el 302 a la entrada de Access del equipo y del dominio consultado. Un 200, un 404 o un fallo de red dejan esa ruta sin verificar. La salida contiene el resultado por ruta y omite las cabeceras y los parámetros de autenticación. La prueba de incógnito se completa revisando la lista de invitados y abriendo la web con una cuenta invitada. [Ejemplo del 302 en Cloudflare](https://developers.cloudflare.com/pages/configuration/debugging-pages/#blocked-http-validation) · [Pruebas con respuestas simuladas](comprobar-access.test.mjs)

**Con la compilación desplegada en `app/dist`**, usa X-120 para comprobar también el HTML, el JavaScript, los estilos, las fuentes y sus licencias. Conserva la carpeta exacta que se subió. El alias y el identificador del despliegue deben ser distintos.

```sh
node app/comprobar-access.mjs --compilacion EQUIPO PROYECTO ALIAS HASH
```

La orden comprueba primero los nombres de los archivos. Si cambia la estructura de la web, revisa la lista en [el verificador](comprobar-access.mjs) antes de repetirla. `_headers` configura la respuesta de Pages y queda fuera de las peticiones. Se consulta tanto `/` como `/index.html`. Una redirección confirma que se pide acceso en esa ruta. Por sí sola no demuestra que el archivo exista detrás de Access, que se aplique la política de cabeceras o que un correo concreto pueda entrar.

El 3 de diciembre de 2026 se subió el ejemplo del pueblo del [commit aprobado](https://github.com/guille-hash/entenderse/commit/bfabf6a782c5a05cd8ade43a13d6e02ce2464e31) por [carga directa a una rama de vista previa](https://developers.cloudflare.com/pages/get-started/direct-upload/). Pages mostró un despliegue de tipo *Preview* y ninguno de producción. Las 30 peticiones sin sesión a las tres direcciones reales devolvieron la entrada de Access esperada. La confirmación desde el móvil de Guille queda en [el tablero](../coord/TABLERO-codex.md).

El código de salida indica qué se llegó a comprobar.

| Código | Resultado |
| --- | --- |
| 0 | Todas las rutas consultadas respondieron con la entrada de Access esperada. |
| 1 | Quedó alguna ruta sin verificar. La salida identifica cuál. |
| 2 | Hay que revisar los argumentos o los archivos locales antes de consultar las direcciones. |

Las pruebas ejecutan la orden de Node con respuestas simuladas para los tres resultados, incluido un icono abierto entre nueve rutas. También se comprueba que detecta una imagen del enlace accesible con la portada protegida. Se comprobó el arranque en Windows con Node 24.0.0 y 24.1.0. En cada CI se prueba qué sucede cuando Node omite `import.meta.main`, como en esas dos versiones. Un enlace de directorio temporal permite comprobar que la ruta de entrada y la del módulo identifican el mismo archivo aunque una de ellas pase por el enlace. [Pruebas de arranque y de proceso](comprobar-access.test.mjs)

## Ir al contenido mientras se abre el registro local

«Ir al contenido» está disponible con la primera pulsación de Tab, incluso mientras el navegador abre IndexedDB. Si ya tiene el foco al terminar la carga, lo conserva. Si la persona ha pulsado Intro, el foco pasa del título provisional al del caso solicitado. Con JavaScript desactivado, el enlace lleva al contenido del documento inicial.

Playwright detiene la primera apertura de IndexedDB hasta después de pulsar Tab. Comprueba los dos órdenes posibles de Intro y vuelve a comprobar la dirección del caso. Las imágenes muestran el foco en ese instante de espera. `npm run test:e2e:app -- --capturas-foco` regenera las cuatro capturas posteriores. [Fallo de CI reproducido](https://github.com/guille-hash/entenderse/actions/runs/46920487209)

| Vista | Antes | Después |
| --- | --- | --- |
| Móvil | [Claro](../tests/e2e/capturas/X-217/antes-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-217/antes-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-217/despues-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-217/despues-movil-oscuro.jpg) |
| Escritorio | [Claro](../tests/e2e/capturas/X-217/antes-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-217/antes-escritorio-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-217/despues-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-217/despues-escritorio-oscuro.jpg) |

### Abrir un enlace directo con el teclado

Las capturas muestran qué ocurre al abrir el enlace al primer caso con euskera seleccionado y activar «Ir al contenido» mientras el módulo de la aplicación sigue descargándose. Antes aparecía la portada. Ahora el foco queda en «¿Qué horario propondrías?» y la dirección conserva el caso y el idioma. La misma pulsación sobre el enlace de un mapa abre ese mapa.

| Vista | Antes | Después |
| --- | --- | --- |
| Móvil | [Claro](../tests/e2e/capturas/X-218/antes-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-218/antes-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-218/despues-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-218/despues-movil-oscuro.jpg) |
| Escritorio | [Claro](../tests/e2e/capturas/X-218/antes-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-218/antes-escritorio-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-218/despues-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-218/despues-escritorio-oscuro.jpg) |

Playwright retiene el módulo mientras la persona pulsa Tab e Intro. Comprueba el foco en el título provisional y en la pregunta al terminar la carga. El enlace funciona desde el HTML inicial. La política de seguridad permite ese código por su huella SHA-256, que la prueba calcula a partir del HTML compilado. Tras compilar, `npm run test:e2e:app -- --capturas-enlace` regenera las cuatro capturas posteriores.

### Volver con Atrás después de usar el teclado

«Ir al contenido» mueve el foco dentro de la pantalla. Un solo Atrás vuelve a la página de procedencia y Adelante recupera el caso o el mapa. Playwright comprueba también la longitud del historial al pulsar Intro y el recorrido con la API de navegación desactivada.

Con Ctrl+clic o Cmd+clic puedes abrir el caso en otra pestaña. El enlace conserva la pantalla y el idioma al navegar entre casos. La prueba abre otra pestaña desde el primer caso en gallego y comprueba el historial y el foco de la pestaña de origen. [Prueba del salto](../tests/e2e/foco-inicial.mjs)

Las imágenes muestran una recarga de `?lang=gl#contenido` después de visitar el segundo caso. Antes reaparecía la pregunta sobre los turnos de la biblioteca. Ahora se abre la portada con «Galego» seleccionado, el texto de respaldo en castellano y el foco en el título. Atrás permite volver a la pregunta. `npm run test:e2e:app -- --capturas-historial` regenera las imágenes posteriores.

| Vista | Antes de corregir la recarga | Después |
| --- | --- | --- |
| Móvil | [Claro](../tests/e2e/capturas/X-220/antes-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-220/antes-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-220/despues-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-220/despues-movil-oscuro.jpg) |
| Escritorio | [Claro](../tests/e2e/capturas/X-220/antes-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-220/antes-escritorio-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-220/despues-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-220/despues-escritorio-oscuro.jpg) |

## Responder y retomar los casos

«Lo diría de otra forma» permite escribir hasta 1.000 caracteres y marcar una o dos opciones cercanas. Al confirmar, el navegador guarda la respuesta en IndexedDB. El motor recibe las opciones señaladas por la persona. «No lo tengo claro» conserva una duda y «Saltar» deja el caso fuera del cálculo. Al volver, la portada lleva al primer caso pendiente o al mapa si el recorrido está completo. Cada caso conserva el orden sorteado de sus opciones.

Si una escritura falla, la tarjeta conserva la respuesta para reintentar. También se puede continuar en la pestaña hasta cerrarla o recargarla. Playwright prueba ambos caminos, el cierre y reapertura de las pestañas, las escrituras simultáneas y las respuestas de una versión anterior del caso. `npm run test:e2e:app -- --capturas-tarjeta` regenera estas 16 capturas.

| X-202 | Móvil | Escritorio |
| --- | --- | --- |
| Primer caso | [claro](../tests/e2e/capturas/X-202/tarjeta-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-202/tarjeta-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-202/tarjeta-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-202/tarjeta-escritorio-oscuro.jpg) |
| Respuesta en palabras propias | [claro](../tests/e2e/capturas/X-202/en-mis-palabras-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-202/en-mis-palabras-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-202/en-mis-palabras-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-202/en-mis-palabras-escritorio-oscuro.jpg) |
| Segundo caso | [claro](../tests/e2e/capturas/X-202/segundo-caso-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-202/segundo-caso-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-202/segundo-caso-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-202/segundo-caso-escritorio-oscuro.jpg) |
| Portada al volver | [claro](../tests/e2e/capturas/X-202/retomar-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-202/retomar-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-202/retomar-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-202/retomar-escritorio-oscuro.jpg) |

### El caso según la situación guardada

Desde la portada, «Tu situación» permite elegir «Trabajo de día», «Trabajo de noche» o «Prefiero no decirlo». Se puede empezar directamente por los casos. En una primera visita el formulario se abre sin ninguna opción marcada. «Saltar este paso» continúa con lo que ya estaba guardado. Confirmar «Prefiero no decirlo» retira el turno de ese registro. [Selector en el móvil](../tests/e2e/capturas/X-207/despues-selector-turno-movil-claro.jpg)

El segundo caso de la biblioteca adapta la escena al turno guardado. Si coinciden varias variantes, se lee la escena común. «Ver el caso desde el otro lado» abre otra redacción de la pregunta y las opciones en el mismo orden. Se puede cerrar y volver al borrador. El motor y el registro siguen usando los mismos identificadores del banco. [Las dos perspectivas](../tests/e2e/capturas/X-207/despues-otra-perspectiva-movil-oscuro.jpg)

El guardado conserva las respuestas y las situaciones de otros grupos. Si otra pestaña cambia o borra el turno durante la edición, el formulario conserva la propuesta y pide revisarla antes de escribir. Tras compilar, `npm run test:e2e:app -- --capturas-turno` regenera la portada, el selector y la lectura alternativa en móvil y escritorio, en claro y oscuro. La prueba incluye un recorrido sin conexión, una escritura interrumpida y tres pestañas abiertas. La opción `--capturas-situacion` regenera las cuatro vistas de la variante del caso. [Capturas de X-207](../tests/e2e/capturas/X-207/)

## Fecha y procedencia del registro personal

Al entrar, el navegador guarda el orden de las opciones, la orientación del mapa y las letras de las propuestas. Cada respuesta se incorpora al confirmarla. La fecha del registro es el día local de la última confirmación, o el de creación mientras está vacío. Abrir la web otro día conserva esa fecha. El registro identifica a Entenderse como autora y toma del banco la marca de datos de ejemplo.

En una sesión antigua, la web recupera la fecha del último instante de respuesta disponible en la zona horaria del dispositivo. Si las respuestas carecen de hora, conserva la fecha que había. También conserva los textos, las opciones, el idioma y el orden del recorrido.

Playwright simula las 23:05 UTC del 31 de diciembre de 2026. A ese mismo instante le corresponde el 1 de enero en Madrid y el 31 de diciembre en Canarias. La versión anterior, `39c6b70`, guardaba el 31 en Madrid y atribuía el registro a quien escribió el ejemplo. La prueba cubre también ambos husos en verano. Para regenerar las vistas del aviso actual, compila la aplicación y ejecuta `npm run test:e2e:app -- --capturas-registro`. [Prueba del registro](../tests/e2e/registro.mjs)

| Portada | Aviso anterior | Aviso actual |
| --- | --- | --- |
| Móvil | [Claro](../tests/e2e/capturas/X-214/antes-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-214/antes-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-214/despues-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-214/despues-movil-oscuro.jpg) |
| Escritorio | [Claro](../tests/e2e/capturas/X-214/antes-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-214/antes-escritorio-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-214/despues-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-214/despues-escritorio-oscuro.jpg) |

## Consultar el mapa en otra pestaña

Puedes dejar el mapa abierto mientras revisas un caso en otra pestaña del mismo navegador. Al confirmar una respuesta, la tira, la tabla y el plano recogen el nuevo cálculo. La portada también actualiza el enlace al siguiente caso. La tabla abierta conserva el foco y una tarjeta en la que ya escribes conserva el texto y la selección.

El aviso entre pestañas lleva un valor nulo. Cada una lee las respuestas de IndexedDB. Si el navegador bloquea ese aviso, la aplicación relee el registro al volver a la pestaña o al cambiar de pantalla. La opción «Continuar solo en esta pestaña» mantiene las respuestas temporales en ella.

En el pueblo de ejemplo, elegir los dos horarios más tempranos sitúa el punto en el 0 %. Al cambiar la primera respuesta al horario más tardío, la posición pasa al 50 % y el margen abarca del 0 % al 100 %. Las capturas muestran la pestaña que ya tenía el mapa abierto. La versión anterior, `3e0eb8d`, seguía en el 0 % hasta recargar. Para regenerar las vistas actuales, ejecuta `npm run test:e2e:app -- --capturas-pestanas` después de compilar.

| Vista | Antes | Después |
| --- | --- | --- |
| Móvil | [Claro](../tests/e2e/capturas/X-210/antes-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-210/antes-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-210/despues-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-210/despues-movil-oscuro.jpg) |
| Escritorio | [Claro](../tests/e2e/capturas/X-210/antes-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-210/antes-escritorio-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-210/despues-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-210/despues-escritorio-oscuro.jpg) |

## Borrar los datos con un caso abierto

Si borras los datos del sitio en el navegador mientras respondes el segundo caso, puedes terminarlo en esa pestaña. Al confirmar, el mapa cuenta una respuesta. En la versión anterior (`af6cc4d`), la pestaña volvía a guardar el texto libre del primer caso y el mapa calculaba una posición con las dos respuestas.

Si vuelves a un caso que ya habías respondido y la selección sigue marcada en pantalla cuando borras los datos, «Continuar» te devuelve al caso vacío. El foco pasa al aviso y el tabulador lleva a las opciones. Si otra pestaña ha cambiado esa misma respuesta, puedes revisar la selección más reciente antes de continuar.

Playwright elimina la base IndexedDB de un perfil de prueba, comprueba el guardado sin conexión y vuelve a leer las respuestas al recargar. Para regenerar las ocho vistas actuales, ejecuta `npm run test:e2e:app -- --capturas-borrado` después de compilar.

| Vista | Mapa anterior | Mapa tras el arreglo | Tarjeta al revisar |
| --- | --- | --- | --- |
| Móvil | [Claro](../tests/e2e/capturas/X-211/antes-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-211/antes-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-211/despues-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-211/despues-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-211/aviso-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-211/aviso-movil-oscuro.jpg) |
| Escritorio | [Claro](../tests/e2e/capturas/X-211/antes-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-211/antes-escritorio-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-211/despues-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-211/despues-escritorio-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-211/aviso-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-211/aviso-escritorio-oscuro.jpg) |

## Revisar un borrador después de borrar los datos

Si retocas una respuesta y después borras los datos del navegador, la tarjeta conserva el borrador en pantalla. Al pulsar «Continuar», el foco pasa al aviso y el mapa sigue con cero respuestas. Puedes salir del caso para descartar el borrador o volver a confirmar para guardarlo. La misma revisión aparece si otra pestaña ha cambiado ese caso mientras escribías. Si cambia un caso distinto, puedes continuar directamente.

Playwright abre la tarjeta, el mapa y una segunda copia de la tarjeta. Borra IndexedDB desde las herramientas del navegador y comprueba el contenido del registro después de cada confirmación, también sin conexión. Las imágenes anteriores son de `2db6c2e`, donde el primer clic recuperaba el texto borrado y abría el segundo caso. Para regenerar las vistas actuales, compila la aplicación y ejecuta `npm run test:e2e:app -- --capturas-borrador`.

| Vista | Antes | Borrador al revisar |
| --- | --- | --- |
| Móvil | [Claro](../tests/e2e/capturas/X-213/antes-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-213/antes-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-213/despues-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-213/despues-movil-oscuro.jpg) |
| Escritorio | [Claro](../tests/e2e/capturas/X-213/antes-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-213/antes-escritorio-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-213/despues-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-213/despues-escritorio-oscuro.jpg) |

## Leer el mapa personal

Las tiras muestran los polos y el uso de cada eje, también cuando faltan respuestas. Una posición necesita al menos dos respuestas válidas en el eje. La banda representa el intervalo del motor. El texto «Comparable con candidaturas», «Solo para conocerte» o «Eje en pruebas, solo para conocerte» procede del campo `uso` del contrato. La tabla recoge los polos en el orden de lectura, la posición, el margen, el uso y los recuentos.

El resumen del pueblo ficticio cruza **Horarios** (de izquierda a derecha) y **Sonido** (de abajo arriba). Son los temas de los casos de la biblioteca y la plaza. Después de los dos casos de la biblioteca se pueden responder los dos de la plaza para ver el punto propio. Si falta una de las dos posiciones, la pantalla indica cuál. Las líneas que cruzan el punto representan los intervalos de cada eje por separado. El resto del perfil se conserva en las tiras. Para el banco político, C-201 documentará qué dos ejes se muestran y por qué. [Método](../spec/metodo.md)

Playwright comprueba posiciones fraccionarias, intervalos de anchura cero, perfiles espejo, dudas y recuperación de sesiones anteriores. `npm run test:e2e:app -- --capturas-mapa` regenera las 28 capturas actuales. Las cuatro imágenes del mapa anterior se tomaron en `303332a`.

| X-203 | Móvil | Escritorio |
| --- | --- | --- |
| Mapa anterior al cambio | [claro](../tests/e2e/capturas/X-203/antes-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-203/antes-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-203/antes-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-203/antes-escritorio-oscuro.jpg) |
| Mapa personal con un eje | [claro](../tests/e2e/capturas/X-203/parcial-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-203/parcial-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-203/parcial-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-203/parcial-escritorio-oscuro.jpg) |
| Mapa personal en dos ejes | [claro](../tests/e2e/capturas/X-203/personal-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-203/personal-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-203/personal-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-203/personal-escritorio-oscuro.jpg) |
| Perfil con una duda y casos saltados | [claro](../tests/e2e/capturas/X-203/vacio-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-203/vacio-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-203/vacio-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-203/vacio-escritorio-oscuro.jpg) |
| Perfil ficticio de once respuestas | [claro](../tests/e2e/capturas/X-203/ejemplo-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-203/ejemplo-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-203/ejemplo-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-203/ejemplo-escritorio-oscuro.jpg) |
| Tabla del perfil ficticio | [claro](../tests/e2e/capturas/X-203/tabla-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-203/tabla-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-203/tabla-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-203/tabla-escritorio-oscuro.jpg) |
| Primer caso de la plaza | [claro](../tests/e2e/capturas/X-203/plaza-1-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-203/plaza-1-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-203/plaza-1-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-203/plaza-1-escritorio-oscuro.jpg) |
| Segundo caso de la plaza | [claro](../tests/e2e/capturas/X-203/plaza-2-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-203/plaza-2-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-203/plaza-2-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-203/plaza-2-escritorio-oscuro.jpg) |

## Leer con letra ampliada

En una ventana de 320 px con la letra del navegador al 200 %, la portada ocupaba 431 px, la primera pregunta de la plaza 523 px y la tabla abierta del ejemplo 366 px en `f9fd325`. Ahora las tres caben en 320 px. Cuando hay poco ancho para el tamaño de letra elegido, la tabla agrupa la posición y el margen debajo del nombre de cada eje. Sus encabezados siguen disponibles para navegar por filas y columnas.

Playwright recorre la portada, los cuatro casos, una respuesta en palabras propias y los dos mapas. Comprueba el ancho del documento y de las líneas de texto, abre la tabla con Intro y lee los encabezados y porcentajes en el árbol de accesibilidad de Chromium. Prueba la letra al 100 %, 150 % y 200 % y el espaciado personalizado de líneas, párrafos, letras y palabras. Referencias consultadas el 2-dic-2026. [Ampliación del texto](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) · [Espaciado](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html) · [Reflujo](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)

`npm run test:e2e:app -- --capturas-lectura` regenera las doce vistas actuales, con letra de 32 px en móvil y escritorio. Las doce vistas anteriores corresponden a `f9fd325`. [Las 24 capturas](../tests/e2e/capturas/X-209/)

| Móvil a 320 px | Antes | Después |
| --- | --- | --- |
| Ficha de biblioteca | [claro](../tests/e2e/capturas/X-209/antes-portada-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-209/antes-portada-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-209/despues-portada-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-209/despues-portada-movil-oscuro.jpg) |
| Pregunta de la plaza | [claro](../tests/e2e/capturas/X-209/antes-caso-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-209/antes-caso-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-209/despues-caso-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-209/despues-caso-movil-oscuro.jpg) |
| Tabla del mapa | [claro](../tests/e2e/capturas/X-209/antes-tabla-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-209/antes-tabla-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-209/despues-tabla-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-209/despues-tabla-movil-oscuro.jpg) |

## Texto libre y lectura del plano

El campo «Tu respuesta, en tus palabras» desactiva el corrector ortográfico del navegador. La tarjeta, la muestra del sistema y las tres maquetas llevan el mismo atributo. Playwright comprueba la propiedad efectiva del campo al elegir «Lo diría de otra forma». [Revisión del texto libre](https://github.com/guille-hash/entenderse/pull/19#issuecomment-7343463728)

El resumen del mapa identifica Horarios «En horizontal» y Sonido «En vertical». La descripción accesible nombra los dos polos de cada eje, la posición y el margen. `npm run check` y `npm run app:build` ejecutan la misma validación de los cuatro ejemplos, los rótulos y los tipos de la web. [Revisión del mapa](https://github.com/guille-hash/entenderse/pull/20#issuecomment-7343464507) · [Revisión de la compilación](https://github.com/guille-hash/entenderse/pull/17#issuecomment-7343348536)

El resumen precisa que Horarios se lee de izquierda a derecha y Sonido de abajo arriba. Así se puede situar «Plazas con música» en la parte inferior y «Plazas tranquilas» en la superior también al escuchar el gráfico. [Lectura de la figura](../tests/e2e/capturas/X-222/despues-plano.aria.yml) · [Antes y después en móvil y escritorio](../tests/e2e/capturas/X-222/)

| Resumen del pueblo ficticio | Antes | Con los rótulos nuevos |
| --- | --- | --- |
| Móvil | [Claro](../tests/e2e/capturas/X-212/antes-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-212/antes-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-212/despues-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-212/despues-movil-oscuro.jpg) |
| Escritorio | [Claro](../tests/e2e/capturas/X-212/antes-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-212/antes-escritorio-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-212/despues-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-212/despues-escritorio-oscuro.jpg) |

## Leer cada rótulo en su idioma

Al elegir euskera en la portada del pueblo ficticio, «Hasi» se anuncia en euskera. Las preguntas disponibles en castellano se anuncian en castellano. La tabla del mapa aplica la misma regla a las cifras de cada columna. En el Chrome local, la posición de Sonido pasó de «41.7%» a «41,7 %» y su margen se lee «25 % – 58,3 %». La tira, la tabla y la descripción del plano conservan los mismos valores del motor.

Para traducir un rótulo se añade `ca`, `eu` o `gl` a su entrada de C-208. La compilación comprueba las claves de las vistas, las dos formas de cada plural y los campos de cada traducción. El título de la pestaña, la descripción y los avisos de validación reciben la lengua del texto que se muestra. El documento inicial se sirve en castellano. [Catálogo editorial](../content/textos/interfaz.json) · [Pruebas del catálogo](revisar-rotulos.test.mjs)

El selector «Apariencia» cambia entre sistema, claro y oscuro. El documento inicial, la web y la muestra de diseño leen del mismo catálogo. Las formas de «respuestas» y «dudas» se eligen con las reglas de plural de la lengua disponible. Tras compilar, `npm run test:e2e:app -- --capturas-apariencia` reproduce la portada en los dos tamaños y temas. [Anterior en móvil](../tests/e2e/capturas/X-224/antes-movil-claro.jpg) · [Actual en móvil](../tests/e2e/capturas/X-224/despues-movil-claro.jpg) · [Ocho capturas](../tests/e2e/capturas/X-224/)

Playwright compila una copia temporal con rótulos alargados al menos un 30 %. A 320 px recorre la portada, los cuatro casos, el mapa personal y el de ejemplo con la tabla abierta. Comprueba el cambio de idioma con una respuesta a medio escribir, dos columnas con distinta cobertura de traducción y los metadatos con comillas y los signos «&» y «<». Las capturas muestran el catálogo real del prototipo. Para regenerar las 28 vistas actuales, compila la aplicación y ejecuta `npm run test:e2e:app -- --capturas-idiomas`. Las cuatro anteriores proceden de `3419291`. [Prueba de idiomas](../tests/e2e/idiomas.mjs) · [Galería del recorrido](../tests/e2e/capturas/X-109/)

| Tabla del mapa | Antes | Con el formato del rótulo |
| --- | --- | --- |
| Móvil a 320 px | [Claro](../tests/e2e/capturas/X-109/antes-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-109/antes-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-109/despues-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-109/despues-movil-oscuro.jpg) |
| Escritorio | [Claro](../tests/e2e/capturas/X-109/antes-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-109/antes-escritorio-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-109/despues-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-109/despues-escritorio-oscuro.jpg) |

### Avisos en una tarjeta con traducciones parciales

Si pulsas «Continuar» con una respuesta libre incompleta, la tarjeta indica qué falta junto a las palabras que escribes o las opciones que puedes marcar. El foco vuelve al primer campo pendiente. Al corregirlo, el aviso desaparece y el límite de caracteres sigue disponible. El aviso lleva la lengua de su traducción y las opciones conservan la del banco.

La compilación contrasta los campos de cada traducción con el castellano. Los identificadores entre llaves admiten letras ASCII, dígitos y guion bajo. Por ejemplo, una traducción de «Caso {actual} de {total}» puede invertir los campos o repetir uno. Si se pierde `{total}` o se escribe `{actuala}`, el diagnóstico identifica la clave, la lengua y el campo que hay que revisar. Vitest comprueba también el alcance editorial en las cuatro lenguas y el intercambio de polos. [Pruebas del catálogo](revisar-rotulos.test.mjs)

Las capturas muestran la respuesta libre tras el primer intento de continuar. Las anteriores proceden de `d80d157`. Para regenerar las actuales, compila la aplicación y ejecuta `npm run test:e2e:app -- --capturas-validacion`. [Prueba con catálogo parcial y teclado](../tests/e2e/idiomas.mjs)

| Vista | Antes | Con avisos junto a cada campo |
| --- | --- | --- |
| Móvil a 320 px | [Claro](../tests/e2e/capturas/X-113/antes-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-113/antes-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-113/despues-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-113/despues-movil-oscuro.jpg) |
| Escritorio | [Claro](../tests/e2e/capturas/X-113/antes-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-113/antes-escritorio-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-113/despues-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-113/despues-escritorio-oscuro.jpg) |

### Leer el aviso desde cualquier casilla

Si intentas continuar sin marcar una opción parecida, cada casilla expone «Elige al menos una opción parecida» al recorrerla con Tab. Al marcar una con Espacio o elegir otro tipo de respuesta, el aviso se retira de las cuatro. En el árbol de accesibilidad de Chrome, la versión anterior identificaba el aviso solo en la primera casilla. [Lectura anterior](../tests/e2e/capturas/X-115/antes-descripciones.json) · [Lectura actual](../tests/e2e/capturas/X-115/despues-descripciones.json)

Con el aviso visible, Chrome identifica las cuatro casillas como inválidas. Tras marcar una, las cuatro recuperan su estado normal. Las lecturas del árbol muestran el cambio. Las imágenes de las dos versiones coincidían píxel a píxel y se conserva un solo juego con el foco en la segunda casilla. `npm run test:e2e:app -- --capturas-casillas` regenera las cuatro vistas de la web compilada. [Árbol anterior](../tests/e2e/capturas/X-117/antes-casillas.json) · [Árbol corregido](../tests/e2e/capturas/X-117/despues-casillas.json) · [Capturas del formulario](../tests/e2e/capturas/X-115/)

## Límite de la respuesta y escala de los ejes

Al elegir «Lo diría de otra forma», el campo muestra el límite antes de escribir. Al enfocarlo, su descripción accesible da la misma cifra. En cada tira con posición, el primer polo visible lleva el 0 % y el segundo el 100 %. Por ejemplo, en Sonido el 41,7 % se lee desde «Plazas con música» hacia «Plazas tranquilas». La escala se puede consultar con la tabla cerrada. Si faltan respuestas, la tira muestra los nombres de los polos y el aviso.

Playwright inserta 1.200 letras de una vez y comprueba que las primeras 1.000 llegan intactas al registro. Lee la escala, la posición y el margen en el árbol de accesibilidad de Chromium. También prueba los dos órdenes del eje Jardines, el cambio de idioma y el reflujo a 320 px con la letra al 200 %. Las capturas anteriores proceden de `6ab352a`. Tras compilar, `npm run test:e2e:app -- --capturas-ayudas` regenera las ocho actuales. [Prueba del campo y del mapa](../tests/e2e/ayudas.mjs) · [Las 16 capturas](../tests/e2e/capturas/X-215/)

| Vista | Antes | Con la ayuda |
| --- | --- | --- |
| Respuesta en móvil | [Claro](../tests/e2e/capturas/X-215/antes-tarjeta-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-215/antes-tarjeta-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-215/despues-tarjeta-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-215/despues-tarjeta-movil-oscuro.jpg) |
| Respuesta en escritorio | [Claro](../tests/e2e/capturas/X-215/antes-tarjeta-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-215/antes-tarjeta-escritorio-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-215/despues-tarjeta-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-215/despues-tarjeta-escritorio-oscuro.jpg) |
| Mapa en móvil | [Claro](../tests/e2e/capturas/X-215/antes-mapa-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-215/antes-mapa-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-215/despues-mapa-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-215/despues-mapa-movil-oscuro.jpg) |
| Mapa en escritorio | [Claro](../tests/e2e/capturas/X-215/antes-mapa-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-215/antes-mapa-escritorio-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-215/despues-mapa-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-215/despues-mapa-escritorio-oscuro.jpg) |

## Saltar un caso con un borrador

«Saltar» registra el salto aunque la persona haya escrito y elegido una opción cercana, o aún le falte completar la tarjeta. «Continuar» valida y guarda la respuesta elegida. Si el guardado falla, el foco vuelve al botón que se pulsó y se puede reintentar con Intro.

En `b886763`, al omitir el navegador el dato del botón que envió el formulario, «Saltar» guardaba el texto libre. Con otra respuesta en el siguiente caso, Horarios contaba dos respuestas y mostraba un punto en el 50 %. En el mismo recorrido corregido queda una respuesta y el mapa indica que aún falta otra para situar el punto.

Playwright reproduce en Chrome el dato ausente y el valor nulo. Prueba «Saltar» por tacto y por teclado, lee el registro en IndexedDB, vuelve a la tarjeta y aborta una escritura para probar el reintento con un borrador incompleto. Tras compilar, `npm run test:e2e:app -- --capturas-salto` regenera las cuatro vistas actuales. [Prueba del salto](../tests/e2e/tarjeta.mjs) · [Ocho capturas](../tests/e2e/capturas/X-216/)

| Mapa al confirmar el segundo caso | Antes | Con el salto registrado |
| --- | --- | --- |
| Móvil a 320 px | [Claro](../tests/e2e/capturas/X-216/antes-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-216/antes-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-216/despues-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-216/despues-movil-oscuro.jpg) |
| Escritorio | [Claro](../tests/e2e/capturas/X-216/antes-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-216/antes-escritorio-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-216/despues-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-216/despues-escritorio-oscuro.jpg) |

### Saltar después de borrar los datos

Si borras los datos del navegador con una tarjeta abierta y pulsas «Saltar», pasas al caso siguiente en un solo toque. En el registro queda la indicación de que has saltado ese caso. El texto que estaba en pantalla se descarta.

Si otra pestaña ha guardado una respuesta distinta mientras editabas, la tarjeta enseña la respuesta vigente y lleva el foco al aviso de cambio. Puedes leerla y decidir si la conservas o vuelves a pulsar «Saltar» para sustituirla.

| Vista | Antes, se pide revisar la respuesta borrada | Después, se abre el segundo caso |
| --- | --- | --- |
| Móvil | [Claro](../tests/e2e/capturas/X-219/antes-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-219/antes-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-219/despues-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-219/despues-movil-oscuro.jpg) |
| Escritorio | [Claro](../tests/e2e/capturas/X-219/antes-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-219/antes-escritorio-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-219/despues-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-219/despues-escritorio-oscuro.jpg) |

Playwright prueba la tarjeta intacta y la editada. Salta sin conexión, con el teclado o por tacto, y lee el registro persistido. Otra prueba comprueba que la respuesta nueva de una segunda pestaña se conserva hasta que la persona decide sustituirla. Tras compilar, `npm run test:e2e:app -- --capturas-salto-borrado` regenera las cuatro vistas posteriores.

Después de confirmar el segundo «Saltar», el foco pasa al título del caso siguiente. Si borras la base con la última tarjeta abierta y activas «Saltar» con Intro, se abre el mapa con el título enfocado. La prueba lee IndexedDB y comprueba que solo queda el salto del último caso.

## Capturas del esqueleto X-103

| Pantalla | Móvil | Escritorio |
| --- | --- | --- |
| Portada | [claro](../tests/e2e/capturas/X-103/portada-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/portada-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-103/portada-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/portada-escritorio-oscuro.jpg) |
| Primer caso | [claro](../tests/e2e/capturas/X-103/caso-1-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/caso-1-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-103/caso-1-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/caso-1-escritorio-oscuro.jpg) |
| Segundo caso | [claro](../tests/e2e/capturas/X-103/caso-2-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/caso-2-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-103/caso-2-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/caso-2-escritorio-oscuro.jpg) |
| Mapa personal | [claro](../tests/e2e/capturas/X-103/mi-mapa-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/mi-mapa-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-103/mi-mapa-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/mi-mapa-escritorio-oscuro.jpg) |
| Mapa del registro ficticio | [claro](../tests/e2e/capturas/X-103/ejemplo-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/ejemplo-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-103/ejemplo-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/ejemplo-escritorio-oscuro.jpg) |

## Comparar las respuestas del pueblo

Desde el mapa personal, «Comparar mis respuestas» abre la lectura de las posiciones declaradas por las cuatro listas ficticias. Para completarla se pueden responder los nueve casos de la biblioteca, la plaza y los parques. Cada caso recupera la respuesta y el orden de opciones que ya tuviera. Desde el mapa ficticio, «Ver la comparación de ejemplo» muestra directamente un empate con margen, una lista con cobertura insuficiente y tres temas en los que hay puentes. [Capturas de X-204](../tests/e2e/capturas/X-204/)

| Vista | Antes de revelar | Después de revelar una lista | Puentes |
| --- | --- | --- | --- |
| Móvil | [Claro](../tests/e2e/capturas/X-204/tarjeta-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-204/tarjeta-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-204/una-sigla-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-204/una-sigla-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-204/puentes-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-204/puentes-movil-oscuro.jpg) |
| Escritorio | [Claro](../tests/e2e/capturas/X-204/a-ciegas-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-204/a-ciegas-escritorio-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-204/una-sigla-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-204/una-sigla-escritorio-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-204/puentes-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-204/puentes-escritorio-oscuro.jpg) |

El motor calcula las coincidencias, los márgenes y la cobertura. Las plantillas fijas de C-206 explican el empate, las discrepancias con la propuesta más cercana y los casos compartidos con la más lejana. Las letras quedan en el registro local. Abrir una sigla permite consultar, en la propia tarjeta, el enunciado, la posición, la fuente ficticia, su fecha y las validaciones pendientes. Al salir de la comparación o recargarla, las siglas vuelven a quedar ocultas. [Fuentes en móvil](../tests/e2e/capturas/X-204/fuentes-movil-claro.jpg)

Las cuatro listas reveladas conservan el orden y los márgenes que tenían a ciegas. [Las cuatro en móvil](../tests/e2e/capturas/X-204/todas-las-siglas-movil-claro.jpg) · [Las cuatro en escritorio](../tests/e2e/capturas/X-204/todas-las-siglas-escritorio-oscuro.jpg)

`npm run test:e2e:app -- --capturas-comparacion` reproduce las capturas. Playwright recorre los casos por sus controles, lee el registro antes y después del revelado y abre las siglas por separado y en conjunto sin conexión. Comprueba los textos del árbol de accesibilidad y del DOM, el intercambio de letras, los tres motivos de comparación insuficiente y el cambio de respuestas desde otra pestaña. [Prueba del recorrido](../tests/e2e/comparacion.mjs)

### Por qué falta un porcentaje

Responde los ocho primeros casos del pueblo y marca **No lo tengo claro** en el noveno. En la comparación, **Tus respuestas por eje** permite abrir Jardines y encontrar esa duda. Al guardar, saltar o volver sin guardar, el foco vuelve al caso. La duda se puede conservar.

Con ocho opciones elegidas no aparece ningún porcentaje. Si eliges una en los nueve casos, tres de las cuatro propuestas del pueblo llegan al mínimo. A la cuarta le faltan posiciones documentadas. Si ninguna pudiese llegar, la web ofrecería volver al mapa. El anexo del informe da las mismas razones sin revelar siglas.

| Vista | Antes | Después |
| --- | --- | --- |
| Comparación | [Promesa de porcentaje](../tests/e2e/capturas/X-228/antes-aviso-escritorio-oscuro.jpg) | [Límite y revisión por eje](../tests/e2e/capturas/X-228/despues-por-eje-escritorio-oscuro.jpg) |
| Propuesta sin porcentaje | [Dos casos en común](../tests/e2e/capturas/X-228/antes-sin-fuentes-movil-claro.jpg) | [Faltan posiciones](../tests/e2e/capturas/X-228/catalogo-sin-fuentes-movil-claro.jpg) · [Faltan opciones elegidas](../tests/e2e/capturas/X-228/catalogo-sin-respuestas-movil-claro.jpg) |
| Vuelta con teclado | [Título del eje](../tests/e2e/capturas/X-228/antes-regreso-foco-movil-claro.jpg) | [Caso revisado](../tests/e2e/capturas/X-228/despues-foco-movil-claro.jpg) |
| Informe de ejemplo | [Entradilla](../tests/e2e/capturas/X-228/antes-regreso-informe-movil-oscuro.jpg) | [Alcance del informe](../tests/e2e/capturas/X-228/despues-informe-movil-oscuro.jpg) |

La web consulta el máximo una vez a `calcular`, con las mismas fuentes que la comparación y una opción ficticia por caso del recorrido. La cobertura depende de la existencia de la respuesta. De ese ensayo se conservan en memoria solo los identificadores de las propuestas aptas. No se guarda ni se muestra ninguna coincidencia simulada. La comparación personal se calcula aparte, con el registro vigente. El desglose cuenta casos propios de cada eje. Una aportación secundaria puede aparecer en el mapa sin contar como otro caso en la comparación.

Estos límites corresponden al [pueblo inventado](../data/ejemplo/posiciones.json) con el método actual. Al incorporar otro banco, una regla sobre posturas distintas o un filtro de validación, el ensayo deberá usar el mismo recorrido y las mismas reglas que la comparación personal. [Revisión de la cobertura en España](../coord/revisiones/2026-12-03-ampliacion-expres-codex.md)

La pantalla y el anexo usan los [moldes de comparación](../content/textos/comparacion.json). La compilación exige los diez rótulos de cobertura y la introducción del informe de ejemplo del [catálogo editorial](../content/textos/recorrido.json). Tras compilar, `npm run test:e2e:app -- --capturas-catalogo` reproduce las [ocho tarjetas con los textos de C-208](../tests/e2e/capturas/X-228/). Las [pruebas con fuentes incompletas](cobertura.test.mjs) intercambian etiquetas, invierten los signos y apartan votos y posiciones rechazadas. [Prueba de teclado e impresión](../tests/e2e/cobertura.mjs).

### Localizar el eje que no llega al mínimo

Con el desglose de [CC-006](https://github.com/guille-hash/entenderse/pull/110), X-239 indica qué ejes quedan por debajo del mínimo en las fichas **sin porcentaje**. Los casos en común son los que tienen una opción elegida y una posición documentada. Si hay pocos, se dice «Menos de 3 casos en común por eje». Si los casos bastan y faltan declaraciones distintas que los respalden, aparecen las dos cifras. El informe imprime la misma explicación. Si el resultado carece de desglose, conserva los totales y la lectura por temas.

Para probarlo, abre `#comparacion-ejemplo`. La propuesta C tiene pocos casos en común en Horarios, Sonido y Jardines. Para probar la otra causa, ejecuta `npm run test:e2e:app -- --capturas-limites` tras compilar. [La prueba](../tests/e2e/limites-ejes.mjs) repite una cita del pueblo solo en una compilación temporal. En la propuesta B, Jardines tiene tres casos y solo dos respaldos distintos. Al saltarse el noveno caso, faltan casos en común. Las imágenes de antes usan el motor 0.4.0. Las de después usan el 0.5.0. [Antes](../tests/e2e/capturas/X-239/antes-movil-claro.jpg) · [Faltan respaldos distintos](../tests/e2e/capturas/X-239/respaldos-movil-claro.jpg) · [Faltan casos en común](../tests/e2e/capturas/X-239/casos-escritorio-oscuro.jpg) · [12 capturas](../tests/e2e/capturas/X-239/).

En esa compilación, la propuesta C combina ambos motivos. X-240 agrupa Horarios y Jardines en el lugar del primer eje con pocos casos y conserva el orden de sus nombres. Sonido mantiene sus dos cifras. La misma prueba comprueba el anexo después de revelar todas las siglas en pantalla. Los nombres se leen en la lengua del banco del pueblo (castellano), igual que en el plano del mapa. [Antes en móvil](../tests/e2e/capturas/X-240/antes-movil-claro.jpg) · [Después en móvil](../tests/e2e/capturas/X-240/despues-movil-claro.jpg) · [Capturas](../tests/e2e/capturas/X-240/).

En los dos ejemplos de la prueba, las cuatro fichas tienen el mismo tamaño y caben en la tercera página del informe A4. La prueba mide el anexo en la superficie útil de la hoja (178 × 266 mm). [Antes, página 3](../tests/e2e/capturas/X-240/antes-a4-3.png) y [página 4](../tests/e2e/capturas/X-240/antes-a4-4.png) · [Después, las cuatro juntas](../tests/e2e/capturas/X-240/despues-a4-3.png). Con más propuestas o textos distintos, la paginación puede cambiar.

Con los moldes del [#113](https://github.com/guille-hash/entenderse/pull/113), X-241 explica una sola vez, antes de las fichas, cómo se cuentan las citas en cada eje. El motor omite la explicación si todas tienen porcentaje o si no hay fichas. La compilación aparta las dos copias literales en castellano mientras sigan en el catálogo. Tras compilar, `npm run test:e2e:app -- --capturas-cita` guarda ocho vistas con el catálogo instalado. [Antes](../tests/e2e/capturas/X-241/antes-ficha-movil-claro.jpg) · [Regla común](../tests/e2e/capturas/X-241/despues-inicio-movil-oscuro.jpg) · [Ficha](../tests/e2e/capturas/X-241/despues-ficha-movil-claro.jpg) · [Dos versiones, pantalla y papel](../tests/e2e/capturas/X-241/).

Si hay más de cuatro fichas y ninguna tiene porcentaje, el anexo coloca «Cómo leer esta comparación» junto al aviso inicial. La prueba añade nueve propuestas ficticias a una compilación temporal y tres motivos de prueba a la ficha G para medir la altura. Las trece fichas siguen enteras y del mismo tamaño. En Chrome, con las mismas letras y márgenes, el informe A4 pasa de siete a seis páginas. [Antes](../tests/e2e/capturas/X-241/antes-trece-a4-3.png) · [Después](../tests/e2e/capturas/X-241/despues-trece-a4-3.png). Repetir con el banco definitivo.

La ficha omite los recuentos exactos por eje si no hacen falta para explicar la diferencia. Los totales y los temas ya pueden ayudar a deducir una sigla a quien conozca las fuentes. [Ensayo del borrador y límites](../coord/revisiones/2026-12-04-pr110-cobertura-codex.md). Para repetirlo con el motor del #110, ejecuta `node coord/revisiones/cobertura-borrador-codex.mjs a1b1e93 4b074d1`.

### Cuántas propuestas entran en la comparación

En el ejemplo, **3 de 4** propuestas tienen porcentaje. El texto que explica a cuáles se refieren el orden, las diferencias y los puentes sale de `redactarComparacion`. Se lee antes de las tarjetas, también al imprimir. Si solo hay una propuesta con porcentaje, se pueden mostrar las diferencias con ella. No se la presenta como la más cercana. Si ninguna llega al mínimo, siguen apareciendo los motivos y el acceso a los casos. Con todas las propuestas comparables se omite el aviso de cobertura parcial.

| Ejemplo | Antes | Ahora | Impresión |
| --- | --- | --- | --- |
| Tres de cuatro con empate | [Móvil](../tests/e2e/capturas/X-232/antes-varias-movil-oscuro.jpg) | [Móvil](../tests/e2e/capturas/X-232/despues-varias-movil-oscuro.jpg) · [Escritorio](../tests/e2e/capturas/X-232/despues-varias-escritorio-claro.jpg) | [Tarjetas](../tests/e2e/capturas/X-232/papel-3-3.png) · [Lecturas](../tests/e2e/capturas/X-232/papel-3-4.png) |
| Una de cuatro | [Criterio propio](../tests/e2e/capturas/X-232/antes-criterio-movil-claro.jpg) | [Criterio propio](../tests/e2e/capturas/X-232/despues-criterio-movil-claro.jpg) · [Escritorio](../tests/e2e/capturas/X-232/despues-una-escritorio-oscuro.jpg) | [Tarjetas](../tests/e2e/capturas/X-232/papel-1-3.png) · [Lecturas](../tests/e2e/capturas/X-232/papel-1-4.png) |

Tras compilar, ejecuta `npm run test:e2e:app -- --capturas-alcance`. Para probar cero, uno y cuatro porcentajes, [Playwright](../tests/e2e/alcance.mjs) compila tres variantes temporales con posiciones ficticias. Comprueba un catálogo con solo el texto singular traducido, la impresión tras revelar las siglas y el registro antes y después. La [comparación personal](../tests/e2e/cobertura.mjs) pasa de cero a tres porcentajes sin recargar. El catálogo de C-208 aporta también los 17 textos del método y los dos avisos sobre la copia temporal y el banco. Si falta cualquiera, la compilación se detiene.

### Ver el empate o lo que falta en la primera pantalla

En X-243 el aviso aparece bajo el título. Se puede continuar desde ahí o consultar «Cómo leer esta comparación» antes de cualquier sigla. Sin fichas o con una sola, la explicación de pantalla y papel conserva el aviso sobre el voto y omite las referencias al orden y al sorteo. La web usa el texto de la portada del catálogo. Con dos o más fichas rige X-242.

En Chrome a 360 × 800, letra estándar, ambos temas y desde el inicio de la página, medimos el borde inferior del aviso, incluidos los enlaces y controles. En los tres ejemplos el aviso completo queda a la vista.

| Estado del pueblo | Antes | Ahora |
| --- | ---: | ---: |
| Empate en el ejemplo resuelto | [1.057 px](../tests/e2e/capturas/X-243/antes-empate-movil-oscuro.jpg) | [479 px](../tests/e2e/capturas/X-243/despues-empate-movil-oscuro.jpg) |
| Una duda | [817 px](../tests/e2e/capturas/X-243/antes-duda-movil-claro.jpg) | [530 px](../tests/e2e/capturas/X-243/despues-duda-movil-claro.jpg) |
| Una opción y una duda | [962 px](../tests/e2e/capturas/X-243/antes-limite-movil-claro.jpg) | [555 px](../tests/e2e/capturas/X-243/despues-limite-movil-claro.jpg) |

Tras compilar, `npm run test:e2e:app -- --capturas-apertura` reproduce las 12 vistas posteriores del [conjunto de 24](../tests/e2e/capturas/X-243/). Se comprueban el orden de lectura accesible, la vuelta a las respuestas y la actualización con el método abierto y el foco en su título. Con letra doble a 320 px se comprueba el reflujo. En ese tamaño puede hacer falta desplazarse para leer todo el aviso.

### Qué significa el orden de las propuestas

X-242 explica desde el principio que **con menos de dos porcentajes el orden no indica cercanía**. La letra sigue siendo la del sorteo personal. Las propuestas sin porcentaje siguen en orden de letra. Si todas tienen porcentaje desaparece la frase sobre las que no lo tienen. El motor conserva el orden, el margen y la decisión sobre el empate.

| Pueblo ficticio | Antes | Ahora | Papel |
| --- | --- | --- | --- |
| Ninguna propuesta con porcentaje | [Móvil](../tests/e2e/capturas/X-242/antes-0-movil-claro.jpg) | [Móvil](../tests/e2e/capturas/X-242/despues-0-movil-claro.jpg) | [Antes](../tests/e2e/capturas/X-242/antes-0-a4-3.png) · [Ahora](../tests/e2e/capturas/X-242/despues-0-a4-3.png) |
| Una sola con porcentaje | [Escritorio](../tests/e2e/capturas/X-242/antes-1-escritorio-oscuro.jpg) | [Escritorio](../tests/e2e/capturas/X-242/despues-1-escritorio-oscuro.jpg) | [Antes](../tests/e2e/capturas/X-242/antes-1-a4-3.png) · [Ahora](../tests/e2e/capturas/X-242/despues-1-a4-3.png) |

Tras compilar, `npm run test:e2e:app -- --capturas-orden` guarda las ocho vistas actuales. La prueba retira una postura ficticia en las compilaciones temporales. Comprueba el texto antes de revelar, en el anexo tras revelar y al volver a la comparación sin conexión. [X-239](../tests/e2e/limites-ejes.mjs) prueba dos porcentajes. El [rótulo propuesto](../coord/BUZON-codex.md) se toma del catálogo de C-208 cuando exista.

**Medición de las alturas en A4 · 4 de diciembre.** Ensayo de maquetación con las [13 listas y el borrador de casos del #81](https://github.com/guille-hash/entenderse/tree/a1b1e9369dcb002ab31b11d9150e6cffe6d6df0b), motor 0.5.0. Primera opción de cada caso, letras sorteadas con la semilla 911. Ni con las 20 respuestas del exprés ni con las 60 del completo hay porcentajes. Sin activar el banco, se pasó el resultado a `comparacionImpresa` con los nombres de los ejes y temas del borrador y ninguna propuesta con cobertura posible. Se sustituyó solo el anexo del pueblo en una pestaña sin conexión.

| Alturas en Chrome a 178 mm de ancho útil | Exprés | Completo |
| --- | ---: | ---: |
| Iguales para todas las fichas | 403 px | 467 px |
| Automáticas por fila | 301–403 px | 325–467 px |
| Páginas de anexo en cualquiera de los dos diseños | 4 | 4 |

En ambos diseños caben 2, 4, 4 y 3 fichas enteras por página. Se mantiene la misma altura para todas, como pide el brief. En el diseño anterior la última cifra del recuento de ejes saltaba a otra línea en las 26 fichas. Con `text-wrap: balance` solo para los párrafos impresos, las 26 conservan las cifras juntas. Repetir la medición con otras fuentes, traducciones y el banco definitivo. Las capturas publicadas son solo del pueblo.

### Letra de una propuesta nueva

Al recuperar una comparación, las candidaturas que siguen en ella conservan su letra. Cada incorporación recibe por sorteo una de las letras que quedan libres de la A a la Z. El navegador guarda ese reparto para la siguiente visita.

Playwright abre un registro ficticio con A, B y C ya asignadas. Antes, dos sorteos de control daban D a la cuarta propuesta. Con el cambio dan D y Z. La prueba comprueba las cuatro tarjetas, la persistencia tras recargar y la ocultación de las siglas. Las imágenes muestran el segundo sorteo. Para regenerar las cuatro capturas posteriores al cambio, ejecuta `npm run test:e2e:app -- --capturas-letra` con la aplicación compilada. [Antes y después en móvil y escritorio](../tests/e2e/capturas/X-223/)

### Fuentes y tarjeta para compartir

En «Fuentes», al abrir un eje, cada posición declarada muestra quién la codificó y el estado de su revisión. La ficha completa usa los mismos rótulos. En la Lista Beta del pueblo aparecen tres posiciones validadas y seis pendientes. Playwright comprueba también una posición de codificación humana corregida en una copia de prueba. Tras compilar, `npm run test:e2e:app -- --capturas-procedencia` regenera las cuatro capturas del desplegable. [Antes y después](../tests/e2e/capturas/X-225/)

Al revelar una sigla, «Fuentes» permite abrir su ficha completa. Cada enunciado muestra la posición declarada, el margen, la fuente con su localizador y fecha, y el estado de validación. En la Lista Delta se leen dos posiciones y siete huecos de documentación. La ficha de la Lista Beta incluye, en el historial de votaciones, el acta ficticia del pleno de la legislatura XVI. Al volver se recupera el foco en el enlace de esa lista. Una visita nueva a la dirección de la ficha empieza a ciegas. [Ficha en móvil](../tests/e2e/capturas/X-305/ficha-movil-claro.jpg) · [Votación en escritorio](../tests/e2e/capturas/X-305/votacion-escritorio-oscuro.jpg)

Desde el mapa o la comparación se puede guardar una imagen PNG de 1080 píxeles de ancho. Incluye los ejes con sus polos orientados, posiciones y márgenes, los temas con puentes y la fecha de los datos ficticios. El navegador la dibuja a partir de los campos de la tarjeta y la descarga en el dispositivo. En el recorrido de prueba, intercambiar las letras de dos candidaturas y cambiar las palabras libres de la persona conservan el PNG byte por byte. [PNG de ejemplo en claro](../tests/e2e/capturas/X-310/despues-escritorio-claro.png) · [PNG en oscuro](../tests/e2e/capturas/X-310/despues-escritorio-oscuro.png)

Al copiar un enlace, los metadatos del HTML inicial identifican el pueblo de ejemplo y su portada genérica de 1200 × 630 píxeles. La compilación de Pages usa el origen de `CF_PAGES_URL`. Para generar una copia con la dirección de un despliegue privado ya asignado, se puede indicar `ENTENDERSE_URL_VISTA_PREVIA` al compilar. La compilación local ordinaria resuelve la imagen junto al documento. [Imagen genérica del enlace](public/vista-previa.png)

Tras compilar, `npm run test:e2e:app -- --capturas-postal` regenera las vistas de móvil y escritorio en claro y oscuro y los dos PNG de ejemplo. La opción `--portada-social` regenera la imagen genérica desde la portada local. [Capturas de X-305](../tests/e2e/capturas/X-305/) · [Pruebas de archivos, fuentes y privacidad](../tests/e2e/compartir.mjs)

### Guardar la tarjeta en texto

Desde el mapa o la comparación, abre **Ver la tarjeta para compartir** y pulsa **Guardar texto TXT**. El [ejemplo en texto](../tests/e2e/capturas/X-315/ejemplo.txt) se puede leer con un lector de pantalla o ampliar en un editor. Cada polo lleva al lado su extremo de la escala. Los ejes que aún no tienen posición lo indican sin dar cifras. Al final aparecen los puentes y la fecha.

X-315 usa los mismos campos de la tarjeta visible para guardar la imagen y el texto. La descarga no incluye las palabras libres de la persona, la comparación ni las siglas. **Ambos archivos se guardan sin contraseña y permanecen en tu dispositivo aunque borres las respuestas de la web.** Para poder recuperar las respuestas usa la copia de «Tus datos».

| Vista | Antes | Con los dos formatos |
| --- | --- | --- |
| Móvil | [Claro](../tests/e2e/capturas/X-315/antes-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-315/antes-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-315/despues-movil-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-315/despues-movil-oscuro.jpg) |
| Escritorio | [Claro](../tests/e2e/capturas/X-315/antes-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-315/antes-escritorio-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-315/despues-escritorio-claro.jpg) · [Oscuro](../tests/e2e/capturas/X-315/despues-escritorio-oscuro.jpg) |

Tras compilar, `npm run test:e2e:app -- --capturas-tarjeta-texto` actualiza las cuatro vistas y el TXT del pueblo. Las anteriores corresponden a `6f30fdd`. La [prueba](../tests/e2e/compartir.mjs) compara la descarga completa en UTF-8 con los campos visibles, también con el perfil incompleto y al cambiar los datos. Prueba tacto y teclado, el aviso de un fallo y el reintento sin Canvas. La [prueba de idiomas](../tests/e2e/idiomas.mjs) contrasta los porcentajes de un catálogo ampliado de prueba. El TXT carece de marcas de idioma y de encabezados navegables. La versión web conserva ambas.

### Consultar fuentes por eje sin salir de la comparación

En el ejemplo resuelto, revela la propuesta D y abre «Fuentes de BETA». Con X-246 puedes ir directamente a Horarios, Sonido o Jardines. El índice es el mismo para todas las listas, incluso si falta una postura. En la C, abre Jardines para ver ese aviso. Al actualizar las respuestas en otra pestaña, si el control enfocado estaba a la vista, sigue visible aunque cambie el orden de las propuestas.

Los enunciados se agrupan por su **eje principal**. Cada eje se abre por separado y conserva las fuentes, fechas y marcas de revisión. Para buscar en todos los textos a la vez o consultar las votaciones, abre la ficha completa. La elección de ejes vive solo en la página.

| Vista | Antes | Índice | Primer eje abierto |
| --- | --- | --- | --- |
| Móvil | [Claro](../tests/e2e/capturas/X-246/antes-movil-claro.jpg) | [Claro](../tests/e2e/capturas/X-246/indice-movil-claro.jpg) | [Oscuro](../tests/e2e/capturas/X-246/horarios-movil-oscuro.jpg) |
| Escritorio | [Oscuro](../tests/e2e/capturas/X-246/antes-escritorio-oscuro.jpg) | [Oscuro](../tests/e2e/capturas/X-246/indice-escritorio-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-246/horarios-escritorio-claro.jpg) |

Tras compilar, `npm run test:e2e:app -- --capturas-indice-fuentes` regenera ocho de las [doce vistas](../tests/e2e/capturas/X-246/). Las anteriores corresponden a `06f8c1a`. [Mediciones con 13 propuestas y 936 declaraciones inventadas](../coord/revisiones/2026-12-04-fuentes-por-eje-codex.md).

### Qué queda fuera del cálculo

Al abrir un eje en las fuentes de una propuesta revelada, cada cifra de acuerdo aparece con su margen. Si el método excluye un enunciado, se lee el aviso antes de la cifra, tanto aquí como en la ficha completa y al consultar una pregunta. La votación conserva su apartado. Si el eje es personal o está en pruebas, el resumen aclara que sus preguntas quedan fuera del porcentaje. Este aviso se refiere al eje abierto. Un enunciado puede estar vinculado a otro eje.

El pueblo habitual tiene nueve enunciados y ninguno excluido. La [prueba de X-249](../tests/e2e/fuentes-excluidas.mjs) excluye uno sobre el silencio en las plazas y añade una declaración sobre Fiestas en una copia temporal. Al contrastar dos listas, el aviso es común y se conserva el margen propio de cada declaración. La pregunta mantiene la otra fuente que sí puede usarse. En los datos españoles de `8821308`, [el recuento](../coord/revisiones/coste-y-plazo-codex.mjs) da 156 declaraciones con valor sobre 36 enunciados excluidos entre las trece listas de referencia. Incluye las pendientes de validación. La web sigue sin cargar esos datos.

| Vista del ejemplo | Antes | Con aviso y margen | Eje personal |
| --- | --- | --- | --- |
| Móvil | [Oscuro](../tests/e2e/capturas/X-249/antes-movil-oscuro.jpg) | [Oscuro](../tests/e2e/capturas/X-249/despues-movil-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-249/personal-movil-claro.jpg) |
| Escritorio | [Claro](../tests/e2e/capturas/X-249/antes-escritorio-claro.jpg) | [Claro](../tests/e2e/capturas/X-249/despues-escritorio-claro.jpg) | [Oscuro](../tests/e2e/capturas/X-249/personal-escritorio-oscuro.jpg) |

Tras compilar, `npm run test:e2e:app -- --capturas-excluidas` regenera las ocho vistas nuevas. Las cuatro anteriores se tomaron en `beb655e` con la misma copia ficticia. La prueba usa teclado y toque sin conexión y comprueba el reflujo con colores forzados y letra doble a 320 px.

### Consultar las fuentes de una pregunta

Tras revelar una propuesta y abrir su ficha, «Consultar por pregunta» permite elegir un eje y una escena. X-244 presenta las nueve preguntas comparables del pueblo en el mismo orden para todas las listas. Se muestran las escenas originales, sin los datos de situación ni las respuestas personales. Al cambiar de idioma se conserva la pregunta. Al salir de la ficha se olvida. Ni la dirección, ni el título ni el registro guardan la elección.

Se leen **todos los enunciados vinculados**. En cada declaración con valor se indica el sentido del acuerdo en el eje de la pregunta, incluso si es secundario. Se conservan el valor, el margen, la fuente, la fecha y el estado de validación. La ficha no calcula una coincidencia ni atribuye una opción a la lista. Los votos se consultan aparte. Un enunciado excluido conserva su fuente y avisa de la exclusión. Una postura desconocida queda sin polo.

- En el ejemplo resuelto, abre la propuesta D y elige Sonido y la escena de los viernes. La Lista Beta tiene dos acuerdos de +1 que apuntan a polos distintos. La votación que figura debajo se refiere al silencio en las plazas. Con Chrome sin conexión y a 360 × 800, el historial empieza a 1.498 px del inicio de la página. Antes había que recorrer las nueve declaraciones hasta los 2.850 px.
- En la propuesta C, elige Horarios y la primera escena de la biblioteca. La Lista Delta tiene una fuente sobre abrir temprano, pero falta una postura sobre abrir de noche. «Ver la ficha completa» recupera también los enunciados ajenos a la pregunta.

| Pantalla | Antes | Ficha completa | Por pregunta |
| --- | --- | --- | --- |
| Móvil | [Claro](../tests/e2e/capturas/X-244/antes-movil-claro.jpg) | [Claro](../tests/e2e/capturas/X-244/despues-movil-claro.jpg) | [Elegir](../tests/e2e/capturas/X-244/preguntas-movil-claro.jpg) · [Dos polos](../tests/e2e/capturas/X-244/dos-polos-movil-oscuro.jpg) · [Una fuente](../tests/e2e/capturas/X-244/una-fuente-movil-claro.jpg) |
| Escritorio | [Oscuro](../tests/e2e/capturas/X-244/antes-escritorio-oscuro.jpg) | [Oscuro](../tests/e2e/capturas/X-244/despues-escritorio-oscuro.jpg) | [Elegir](../tests/e2e/capturas/X-244/preguntas-escritorio-oscuro.jpg) · [Dos polos](../tests/e2e/capturas/X-244/dos-polos-escritorio-claro.jpg) · [Una fuente](../tests/e2e/capturas/X-244/una-fuente-escritorio-oscuro.jpg) |

Tras compilar, `npm run test:e2e:app -- --capturas-consulta` reproduce 16 de las [20 vistas](../tests/e2e/capturas/X-244/). Las cuatro anteriores corresponden a `73f1ca7`. [El ensayo de X-205](../coord/revisiones/2026-12-04-anclas-parciales-codex.md) mide cuántas posturas del borrador se apoyan en un solo enunciado. La aplicación sigue usando únicamente el pueblo inventado.

### Contrastar dos fichas reveladas

En la comparación de ejemplo, revela C y D. Abre la ficha de C, elige Horarios y la primera pregunta de la biblioteca. En **Contrastar con otra ficha revelada** elige las fuentes de BETA. Sobre abrir antes de las ocho hay dos posturas distintas. Sobre abrir de noche solo hay una. Cambia a Sonido y elige la plaza los viernes para consultar una votación por separado.

X-245 agrupa las fuentes por enunciado y canal. Muestra las dos propuestas que elijas, incluso sin porcentaje. Conserva los márgenes, las fechas y el estado de validación. Una postura o una votación que falta queda identificada en su propia ficha. No se asigna ninguna opción a la lista ni se estima una afinidad entre las dos.

- El selector solo aparece al consultar una pregunta con enunciados y al haber revelado otra propuesta. Las alternativas siguen el orden de las letras sorteadas. Ninguna se preselecciona. Se lee primero la ficha de origen.
- El contraste se conserva al elegir otra pregunta o idioma. Puedes volver a la ficha individual en la misma pregunta. Al salir se olvida la selección. La dirección conserva solo la letra de entrada y el título de la pestaña sigue siendo «Fuentes». Ni el registro ni la tarjeta para compartir reciben la consulta.
- El foco vuelve a la pregunta, cuya descripción accesible incluye las dos siglas y la escena. El ancho disponible determina si las fichas se leen en dos columnas iguales o una debajo de otra.

| Pantalla | Antes, una sola lista | Elegir la segunda | Contraste |
| --- | --- | --- | --- |
| Móvil | [Biblioteca](../tests/e2e/capturas/X-244/una-fuente-movil-claro.jpg) | [Oscuro](../tests/e2e/capturas/X-245/elegir-movil-oscuro.jpg) | [Biblioteca](../tests/e2e/capturas/X-245/horarios-movil-claro.jpg) · [Plaza](../tests/e2e/capturas/X-245/sonido-movil-oscuro.jpg) |
| Escritorio | [Biblioteca](../tests/e2e/capturas/X-244/una-fuente-escritorio-oscuro.jpg) | [Claro](../tests/e2e/capturas/X-245/elegir-escritorio-claro.jpg) | [Biblioteca](../tests/e2e/capturas/X-245/horarios-escritorio-oscuro.jpg) · [Plaza](../tests/e2e/capturas/X-245/sonido-escritorio-claro.jpg) |

Tras compilar, `npm run test:e2e:app -- --capturas-contraste` reproduce las [12 vistas](../tests/e2e/capturas/X-245/). Playwright comprueba el orden, las dimensiones, el foco, la ausencia de envíos y el borrado desde otra pestaña. `npm test -- app/ficha-candidatura.test.mjs` comprueba las 108 combinaciones de pregunta y pareja ordenada al intercambiar identidades y polos. Solo se usan los datos ficticios del pueblo.

### Leer la imagen en el móvil

Al ajustar la imagen a 320 px de ancho, la fecha pasa de 8 a 16 px y la posición y el margen pasan de 8,9 a 16 px. Cada polo se lee junto a su extremo de la tira. La altura del PNG se adapta al texto. [Antes en móvil](../tests/e2e/capturas/X-308/antes-movil-claro.png) · [Ahora en claro](../tests/e2e/capturas/X-308/despues-movil-claro.png) · [Ahora en oscuro](../tests/e2e/capturas/X-308/despues-movil-oscuro.png)

El 0 % y el 100 % comparten una fila debajo de los dos nombres. En la tarjeta web cada nombre queda asociado a su cifra como término y definición. En el PNG a 320 px, «Prado silvestre» y «Jardín cuidado» empiezan a la altura de 413 px y las dos cifras a 433 px, en las dos orientaciones del eje. [Antes en móvil](../tests/e2e/capturas/X-310/antes-movil-claro.png) · [Ahora en claro](../tests/e2e/capturas/X-310/despues-movil-claro.png) · [Ahora en oscuro](../tests/e2e/capturas/X-310/despues-movil-oscuro.png)

Playwright compara las palabras de la descarga con las de la tarjeta y comprueba la altura y el tamaño de las cifras en ambas columnas. La copia de prueba incluye nombres de varias líneas en cada lado, un catálogo parcial y una palabra más ancha que la imagen. Tras compilar, `npm run test:e2e:app -- --capturas-lectura-png` guarda la descarga original y su lectura a 320 px en los dos temas. [Ocho capturas](../tests/e2e/capturas/X-310/)

## Leer e imprimir el informe del pueblo

En el mapa, pulsa «Leer el informe». La pantalla muestra una frase, las posiciones firmes con ejemplos de respuestas, los temas en los que marcaste dudas y tres preguntas. Desde ahí puedes pasar a la comparación. También conservamos el acceso directo a la comparación desde el mapa. El informe del ejemplo resuelto usa el registro ficticio. Las rutas son `#informe` e `#informe-ejemplo`.

**¿En qué se basa?** En «Lo que te define», cada inclinación que destaca el motor muestra cuántas respuestas han contado y cuántas dudas hay. Al desplegarla ves los dos polos, tu posición, su margen y la contribución de cada respuesta al mapa, incluidos los pesos parciales. «Ver casos» abre las escenas del eje. Con Atrás vuelves al enlace y al desglose abierto. El mapa del papel ya recoge la posición y el margen, por lo que el desplegable queda fuera de la impresión. El número de respuestas no mide cuántas decisiones diferentes se han tomado.

Para probar X-313, en la biblioteca elige abrir a las siete en el primer caso y el turno de mañana con una tarde a la semana en el segundo. En el informe, Horarios cae al 12,5 % desde «Abrir temprano» con un margen del 0 % al 25 %. Las [pruebas](../tests/e2e/respaldo.mjs) añaden una duda, palabras propias y dos ejes más. Para repetir las capturas, ejecuta `npm run test:e2e:app -- --capturas-respaldo` después de compilar. [Antes](../tests/e2e/capturas/X-313/antes-movil-claro.jpg) · [Informe](../tests/e2e/capturas/X-313/despues-movil-claro.jpg) · [Desglose](../tests/e2e/capturas/X-313/abierto-movil-claro.jpg) · [12 capturas](../tests/e2e/capturas/X-313/).

En «Lo que te define», abre **¿Cuándo destaca una posición?** (X-314). La regla también sale encima del mapa en papel. Cada eje con alguna decisión muestra el motivo que da el motor, incluso si la posición queda fuera del resumen. La primera tira es la del mapa. Aparece una segunda cuando el motor usa la medida que cuenta cada decisión una vez y hay al menos dos decisiones distintas. Los números se leen desde el mismo polo en las dos tiras. El centro está en el 50 %. El mapa impreso lleva el motivo y, si corresponde, la segunda medida en cifras.

La [prueba de X-314](../tests/e2e/firmeza.mjs) agrupa los dos primeros horarios **solo en una copia de prueba**. Con dos respuestas iguales y una decisión, el mapa muestra un extremo y el informe pide otra decisión. Con tres respuestas y dos decisiones, el punto puede quedar en el 91,7 % en el mapa y el 87,5 % al agrupar. Repite las capturas con `npm run test:e2e:app -- --capturas-firmeza`. [Antes](../tests/e2e/capturas/X-314/antes-movil-claro.jpg) · [Una decisión](../tests/e2e/capturas/X-314/una-movil-claro.jpg) · [Dos medidas](../tests/e2e/capturas/X-314/dos-movil-oscuro.jpg) · [Todas las capturas](../tests/e2e/capturas/X-314/).

X-301 usa `redactarInforme`, las plantillas de C-206 y los textos de C-208. Las secciones personales se leen en castellano si la traducción de sus plantillas está incompleta. No se ofrece IA ni se inicia ningún envío. Un cambio confirmado en otra pestaña actualiza el informe. Si todas las respuestas son dudas, se presentan los temas abiertos. Si aún no hay posición ni dudas, se ofrece continuar el recorrido.

«Imprimir o guardar en PDF» abre el diálogo del navegador. Añade el mapa con los márgenes, la comparación con las letras del sorteo, el criterio propio y los puentes que haya. El anexo se construye sin acceso al estado del revelado. **El informe personal omite las citas de texto libre al imprimir.** Si aparecen en pantalla, puedes incluirlas marcando la casilla junto al botón. La misma elección se aplica al imprimir desde el navegador. Se descarta cuando este avisa del cierre del diálogo, cuando sales de la página o cuando se sustituye el informe. Las citas ficticias del ejemplo se imprimen siempre. La web no cifra el PDF ni puede borrarlo una vez guardado. La copia con contraseña se descarga por separado en «Tus datos». El número de página y el pie dependen de que el navegador admita los márgenes de página CSS.

Tras `npm run app:build`, ejecuta `npm run test:e2e:app -- --capturas-informe`. El ejemplo de Chromium incluye etiquetas de estructura y cuatro páginas A4. La prueba comprueba que los nombres siguen ocultos al imprimir aunque antes se hayan revelado, que el texto propio se lee literalmente y que no se cita al cambiar la versión de su caso.

[Ejemplo imprimible](../tests/e2e/capturas/X-301/ejemplo.pdf) · [Informe en el móvil](../tests/e2e/capturas/X-301/despues-personal-movil-claro.jpg) · [Todas las capturas](../tests/e2e/capturas/X-301/)

X-312 se prueba con `npm run test:e2e:app -- --capturas-citas`. Con dos respuestas que forman un punto y una duda, se comparan el texto en pantalla y el de impresión sin conexión. La selección se descarta al cambiar el texto confirmado, también si el cambio procede de otra pestaña. El registro conserva la respuesta. [Antes](../tests/e2e/capturas/X-312/antes-movil-claro.jpg) · [Por defecto](../tests/e2e/capturas/X-312/despues-movil-claro.jpg) · [Con citas](../tests/e2e/capturas/X-312/incluir-escritorio-oscuro.jpg) · [12 capturas](../tests/e2e/capturas/X-312/).
