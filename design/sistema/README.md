# Sistema de diseño de Entenderse

Guille eligió **Una pregunta** para la portada y los casos y **Atlas de bolsillo** para el mapa el 1 de diciembre de 2026. La muestra reúne el recorrido en una página, con enlaces directos a la pregunta y al mapa. El caso del autobús y el perfil son ficticios. [Decisión BZ-003](../../coord/BUZON-codex.md) · [Abrir la muestra](index.html).

| Muestra con la tabla abierta | Antes de X-208 | Mapa continuo |
| --- | --- | --- |
| Móvil, 360 × 800 | [Claro](../../tests/e2e/capturas/X-208/antes-movil-claro.jpg) · [Oscuro](../../tests/e2e/capturas/X-208/antes-movil-oscuro.jpg) | [Claro](../../tests/e2e/capturas/X-208/mapa-movil-claro.jpg) · [Oscuro](../../tests/e2e/capturas/X-208/mapa-movil-oscuro.jpg) |
| Escritorio, 1366 × 900 | [Claro](../../tests/e2e/capturas/X-208/antes-escritorio-claro.jpg) · [Oscuro](../../tests/e2e/capturas/X-208/antes-escritorio-oscuro.jpg) | [Claro](../../tests/e2e/capturas/X-208/mapa-escritorio-claro.jpg) · [Oscuro](../../tests/e2e/capturas/X-208/mapa-escritorio-oscuro.jpg) |

## Llevar el sistema a una pantalla

Carga primero `tokens.css` y después `componentes.css`. El documento adopta la preferencia del dispositivo. Para la elección manual, `data-tema="claro"` u `"oscuro"` en el elemento `html` fija el esquema y `"auto"` recupera el del sistema. El contenedor `.atlas` aplica el papel mineral y el trazo del mapa en ambos temas. [Tokens](tokens.css) · [Estilos de los componentes](componentes.css).

| Familia | Uso |
| --- | --- |
| Color | Papel, tinta, texto secundario, superficie, divisor, trazo de datos y foco. El foco y el botón al pasar el puntero usan un gris común. En 51 muestras de las 21 candidaturas aparecen 50 colores distintos, algunos próximos a esos grises. La asociación percibida queda para revisión del panel plural. [Fuentes y mediciones](referencia-color.md). |
| Tipografía | Source Sans 3 para títulos, texto y acciones. IBM Plex Mono para billete, progreso y fiabilidad. Ambas fuentes se sirven con la página. [Archivos y licencias OFL](../direcciones/fuentes/README.md). |
| Espacio y forma | Escala de 4, 8, 12, 16, 24, 32 y 48 px a tamaño de texto inicial. Márgenes fluidos, columna de respuesta de hasta 41 rem, acciones en píldora, opciones con radio de 0,75 rem y plano rectangular. |
| Movimiento | Al llegar al mapa se ve primero el punto, después las bandas de las tiras y por último los márgenes de los dos ejes del plano. Con movimiento reducido se presenta la posición con sus márgenes desde el primer instante. |

Los componentes reciben las etiquetas del catálogo. La función `grupoRespuestas(id, textos)` reúne las respuestas, las dos alternativas y el campo de texto en un grupo nativo. Cada instancia usa un identificador de grupo distinto. El barajado solo permuta las opciones del caso.

La muestra y la aplicación comparten los componentes que dibujan las tiras y el plano. Reciben la distancia desde el primer polo visible, entre 0 y 1, y los límites de cada margen. En la tabla y en la lectura accesible se expresan como porcentajes. Un intervalo puntual conserva una marca. Si falta el intervalo, el punto sigue visible. [Componentes](componentes.mjs) · [Mapa de la aplicación](../../app/src/mapa.ts).

El mapa de la muestra proyecta economía y energía para una persona ficticia. Economía se lee en horizontal, de izquierda a derecha, y energía en vertical, de abajo arriba. La muestra toma ambos rótulos del catálogo de la web. En economía se lee un 37,5 % del recorrido entre «Más competencia» y «Más regulación», con un margen del 10 % al 50 %. Playwright comprueba también la lectura al intercambiar los polos de ambos ejes. Las respuestas del caso del autobús duran lo que dura la página. [Datos y textos de la muestra](muestra-es.mjs)

En las cuatro vistas de X-221, la captura del plano fue idéntica antes y después de corregir la descripción accesible. [Lectura anterior a X-221](../../tests/e2e/capturas/X-221/antes.aria.yml) · [Lectura de X-221](../../tests/e2e/capturas/X-221/despues.aria.yml) · [Cuatro capturas del plano](../../tests/e2e/capturas/X-221/)

## Comprobaciones

La muestra puede abrirse desde el disco. Desde la raíz, `node design/sistema/crear-muestra.mjs` regenera el HTML. `npm run test:e2e:diseno` contrasta el HTML guardado con el generado y prueba el recorrido con Chromium. Para actualizar las cuatro capturas del mapa continuo con la tabla abierta, usa `node tests/e2e/direcciones.mjs --capturas-mapa-sistema`. En Windows se puede seleccionar Chrome instalado con `$env:ENTENDERSE_CANAL_CHROMIUM = 'chrome'`.

Las pruebas recorren los dos temas con teclado y eventos táctiles, miden en pantalla la posición y los límites de cada margen y los contrastan con la tabla. Cubren también los extremos, la ausencia de posición o de margen, los colores forzados, el movimiento reducido y el reflujo a 320 px. Una visita con JavaScript desactivado comprueba que se puede responder con teclado si el navegador descarta `:has()` y `light-dark()`. [Pruebas de la muestra](../../tests/e2e/sistema.mjs).

El 1 de diciembre de 2026, Chrome 157.0.8103.51 en Windows llevó el foco al primer caso en **826, 671 y 669 ms** desde el inicio de la navegación. En cada intento, Playwright tocó el botón visible en la primera pantalla de 360 × 800 con un contexto nuevo, caché desactivada, CPU ralentizada cuatro veces y red 4G emulada en bucle local (150 ms de latencia, 4 Mbit/s de bajada y 1 Mbit/s de subida). La medición de producción en móvil físico corresponde a X-303.
