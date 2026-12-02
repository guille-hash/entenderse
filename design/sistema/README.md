# Sistema de diseño de Entenderse

Guille eligió **Una pregunta** para la portada y los casos y **Atlas de bolsillo** para el mapa el 1 de diciembre de 2026. La muestra reúne el recorrido en una página, con enlaces directos a la pregunta y al mapa. El caso del autobús y el perfil son ficticios. [Decisión BZ-003](../../coord/BUZON-codex.md) · [Abrir la muestra](index.html).

| Capturas completas | Tema claro | Tema oscuro |
| --- | --- | --- |
| Móvil, 360 × 800 | [Ver en claro](../../tests/e2e/capturas/X-201/movil-claro.jpg) | [Ver en oscuro](../../tests/e2e/capturas/X-201/movil-oscuro.jpg) |
| Escritorio, 1366 × 900 | [Ver en claro](../../tests/e2e/capturas/X-201/escritorio-claro.jpg) | [Ver en oscuro](../../tests/e2e/capturas/X-201/escritorio-oscuro.jpg) |

## Llevar el sistema a una pantalla

Carga primero `tokens.css` y después `componentes.css`. El documento adopta la preferencia del dispositivo. Para la elección manual, `data-tema="claro"` u `"oscuro"` en el elemento `html` fija el esquema y `"auto"` recupera el del sistema. El contenedor `.atlas` aplica el papel mineral y el trazo del mapa en ambos temas. [Tokens](tokens.css) · [Estilos de los componentes](componentes.css).

| Familia | Uso |
| --- | --- |
| Color | Papel, tinta, texto secundario, superficie, divisor, trazo de datos y foco. El foco y el botón al pasar el puntero usan un gris común. En 51 muestras de las 21 candidaturas aparecen 50 colores distintos, algunos próximos a esos grises. La asociación percibida queda para revisión del panel plural. [Fuentes y mediciones](referencia-color.md). |
| Tipografía | Source Sans 3 para títulos, texto y acciones. IBM Plex Mono para billete, progreso y fiabilidad. Ambas fuentes se sirven con la página. [Archivos y licencias OFL](../direcciones/fuentes/README.md). |
| Espacio y forma | Escala de 4, 8, 12, 16, 24, 32 y 48 px a tamaño de texto inicial. Márgenes fluidos, columna de respuesta de hasta 41 rem, acciones en píldora, opciones con radio de 0,75 rem y plano rectangular. |
| Movimiento | Al llegar al mapa se ve primero el punto, después las bandas de las tiras y por último el área del plano. Con movimiento reducido se presenta la posición con sus márgenes desde el primer instante. |

Los componentes reciben las etiquetas del catálogo. La función `grupoRespuestas(id, textos)` reúne las respuestas, las dos alternativas y el campo de texto en un grupo nativo. Cada instancia usa un identificador de grupo distinto. El barajado solo permuta las opciones del caso. La tabla, las tiras y la proyección reciben los mismos ejes, con sus polos ya orientados, su posición, los límites del intervalo y la fiabilidad. Las zonas de la muestra se numeran del 1 al 5. Una posición ausente muestra un aviso y un intervalo puntual conserva una marca visible. [Componentes](componentes.mjs) · [Catálogo de muestra en español](muestra-es.mjs).

El mapa incluye cuatro ejes y proyecta economía y energía en el plano. El rótulo «Datos de ejemplo» y el aviso junto al plano explican su alcance. Las respuestas duran lo que dura la página. La fuente para el producto será el contrato y el método de Claude. [Datos de la muestra](../direcciones/contenido-es.mjs).

## Comprobaciones

La muestra puede abrirse desde el disco. Desde la raíz, `node design/sistema/crear-muestra.mjs` regenera el HTML. `npm run test:e2e:diseno` contrasta el HTML guardado con el generado y prueba el recorrido con Chromium. Para actualizar solo las cuatro capturas de esta página, usa `node tests/e2e/direcciones.mjs --capturas-sistema`. En Windows se puede seleccionar Chrome instalado con `$env:ENTENDERSE_CANAL_CHROMIUM = 'chrome'`.

Las pruebas recorren los dos temas con teclado y pantalla táctil, comprueban las posiciones y márgenes contra la tabla y vigilan las peticiones de red. También comprueban contraste, movimiento reducido, colores forzados y reflujo a 320 px con JavaScript desactivado y cadenas ampliadas un 30 %. [Pruebas de la muestra](../../tests/e2e/sistema.mjs).

El 1 de diciembre de 2026, Chrome 157.0.8103.51 en Windows llevó el foco al primer caso en **826, 671 y 669 ms** desde el inicio de la navegación. En cada intento, Playwright tocó el botón visible en la primera pantalla de 360 × 800 con un contexto nuevo, caché desactivada, CPU ralentizada cuatro veces y red 4G emulada en bucle local (150 ms de latencia, 4 Mbit/s de bajada y 1 Mbit/s de subida). La medición de producción en móvil físico corresponde a X-303.
