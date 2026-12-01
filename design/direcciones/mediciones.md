# Respuesta y contraste de las tres direcciones

Medición local del 1 de diciembre de 2026 con Chromium 157.0.8103.51 en Windows. Las tres maquetas llevan el foco al título «El último autobús» en las nueve pasadas. El intervalo observado desde el inicio de la navegación hasta el foco fue de 608 a 684 ms.

| Dirección | Tres tiempos hasta el foco (ms) | Mediana (ms) | Peor tiempo (ms) | Contraste mínimo de texto, claro / oscuro | Contraste mínimo del gráfico, claro / oscuro |
| --- | --- | --- | --- | --- | --- |
| Cuaderno de campo | 659 / 672 / 684 | 672 | 684 | 5,26 / 6,86 | 4,12 / 5,33 |
| Una pregunta | 647 / 649 / 676 | 649 | 676 | 5,39 / 7,04 | 4,19 / 5,47 |
| Atlas de bolsillo | 608 / 636 / 650 | 636 | 650 | 5,59 / 7,72 | 4,66 / 8,38 |

## Método

Pantalla táctil de 360 × 800 píxeles CSS, escala 1, CPU del renderizador ralentizada por un factor de cuatro y red emulada con 150 ms de latencia, 4 Mbit/s de descarga y 1 Mbit/s de subida. Cada intento abrió un contexto nuevo con la caché HTTP desactivada. El orden de las direcciones rotó entre rondas. Se sirvió cada portada por HTTP en `127.0.0.1`. El primer byte llegó en aproximadamente 151 ms con la emulación aplicada.

Playwright tocó «Probar un caso» en cuanto el enlace admitió una pulsación. El reloj monotónico del documento registró el evento `click` y el `focusin` sobre `#tit-caso`. En todos los intentos se verificaron el enlace entero dentro del primer viewport, la URL terminada en `#caso`, el título visible y el foco efectivo sobre ese título. Los tiempos se cuentan desde el inicio de la navegación, salvo la última columna.

| Dirección | Primer contenido pintado (ms) | Pulsación confirmada (ms) | Del clic al foco (ms) |
| --- | --- | --- | --- |
| Cuaderno de campo | 596 / 604 / 620 | 603 / 610 / 626 | 56 / 62 / 58 |
| Una pregunta | 596 / 584 / 604 | 592 / 590 / 611 | 55 / 59 / 65 |
| Atlas de bolsillo | 564 / 572 / 588 | 563 / 591 / 601 | 45 / 45 / 49 |

## Contraste

Medí los colores calculados por Chromium con la portada, el caso y el mapa visibles sucesivamente en los dos temas. Se incluyeron el texto principal, los secundarios, el botón de entrada, opciones normales y seleccionadas, fiabilidad y polos, el punto, las bandas, la regla y la retícula bidimensional. Para cada marca se calculó la relación de luminancias sRGB con la superficie opaca más próxima, incluido el panel de resumen. Los valores redondeados de las tablas se leen «a uno».

| Dirección y tema | Texto del resumen | Texto secundario del resumen | Punto del resumen | Contorno, banda y divisiones internas del plano |
| --- | --- | --- | --- | --- |
| Cuaderno claro | 12,29 | 5,26 | 12,29 | 4,12 |
| Cuaderno oscuro | 11,65 | 6,86 | 11,65 | 5,33 |
| Una pregunta claro | 12,65 | 5,39 | 12,65 | 4,19 |
| Una pregunta oscuro | 11,30 | 7,04 | 11,30 | 5,47 |
| Atlas claro | 13,77 | 6,32 | 13,77 | 4,66 |
| Atlas oscuro | 15,51 | 9,55 | 15,51 | 8,38 |

La retícula de portada de Atlas también mide 4,66 en tema claro y 8,38 en oscuro. En las dos apariencias, todos los textos medidos rebasan 4,5 y todas las marcas de datos medidas rebasan 3.

## Alcance

Los tiempos corresponden al primer paso de estos prototipos estáticos con un toque automatizado. Una red móvil física añade cobertura variable y el despliegue incorpora DNS, negociación TLS y una ruta de servidor distinta. La interfaz de producción y un móvil real requieren su propia medición. La comprobación de colores cubre los elementos indicados de estas tres maquetas.
