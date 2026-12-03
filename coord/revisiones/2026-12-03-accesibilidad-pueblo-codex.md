# X-303 · Leer y responder en una ventana estrecha

3 de diciembre de 2026. Auditoría parcial del pueblo ficticio en Chrome 157.0.8103.51 para Windows. El cambio permite entrar con el teclado y leer el caso desde el principio, incluso cuando la cabecera ocupa casi toda la pantalla. El selector de idioma, el de apariencia y las cifras del mapa se mantienen dentro de la ventana al ampliar el texto.

## Qué fallaba en `79eb6a7`

| Cómo reproducirlo | Antes | Después |
| --- | --- | --- |
| Mapa de ejemplo con catalán seleccionado, ventana de 577 px y letra raíz al 200 % | El documento ocupaba 1061 px. Se perdía de vista el selector de apariencia. | Ocupa 577 px. Los controles pasan a otra línea. [Antes](../../tests/e2e/capturas/X-303/antes-cabecera-escritorio-oscuro.jpg) · [Después](../../tests/e2e/capturas/X-303/despues-cabecera-escritorio-oscuro.jpg) |
| Abrir la tabla a 360 px, con la misma letra | La primera columna partía «Horarios» y «temprano». El margen llegaba al borde. | Cada eje reúne sus polos, posición y margen. Se conservan los tres encabezados accesibles. [Antes](../../tests/e2e/capturas/X-303/antes-tabla-movil-claro.jpg) · [Después](../../tests/e2e/capturas/X-303/despues-tabla-movil-claro.jpg) |
| Portada en catalán, 320 × 256 px, letra normal, Intro en el recorrido largo | El foco iba a la pregunta, que empezaba a 350 px del borde superior. La descripción accesible estaba vacía. | La pregunta empieza a 128 px. La señal de foco abarca el paso, la escena y la pregunta. El paso y la escena describen el título. Tab lleva a la primera opción. [Antes](../../tests/e2e/capturas/X-303/antes-caso-movil-claro.jpg) · [Después](../../tests/e2e/capturas/X-303/despues-caso-movil-claro.jpg) |

Si el caso completo supera la altura disponible, se muestra primero el contexto. El nombre accesible de la pregunta permanece igual. Se conservan las respuestas, su orden y los polos. El selector muestra «Català/Valencià» sin espacios alrededor de la barra para dejar sitio a ambos nombres.

## Qué se comprobó

La prueba de [reflujo](../../tests/e2e/reflujo.mjs) falla en la versión anterior con 690 px de contenido en 577 px de ventana al ampliar solo los espacios. En la nueva comprueba el ancho, el espacio disponible para las opciones de ambos selectores, los solapamientos y los encabezados de tabla. Combina ocho anchos entre 320 y 1366 px, dos temas y cuatro ajustes de texto. Prueba también el salto al contenido y el foco en dos ventanas bajas. [Las 16 capturas](../../tests/e2e/capturas/X-303/)

En una comprobación local adicional se abrieron los desplegables de diez pantallas. Ninguna de las 640 combinaciones de pantalla, ancho y ajuste de letra necesitó desplazamiento horizontal. La prueba de [lectura ampliada](../../tests/e2e/lectura-ampliada.mjs) cambia por separado la letra predeterminada del navegador, que también desplaza los puntos de corte de las consultas de medios.

Los criterios de referencia del W3C, consultados el 3 de diciembre, son [ampliación del texto](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html), [reflujo](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html), [espaciado](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html) y [foco visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html). Las pruebas combinadas de letra al 200 % y espaciado sirven para detectar recortes adicionales.

## Tiempo hasta completar una acción

Cinco cargas por ruta, en sesiones nuevas de Chrome con caché desactivada. El navegador simula un móvil de 360 × 800 px, 150 ms de latencia, 1,6 Mbit/s de descarga y CPU cuatro veces más lenta. Se mide desde el inicio de la navegación hasta comprobar el resultado del toque, incluida la espera de Playwright. El servidor es local.

| Acción | Mínimo | Mediana | Máximo |
| --- | ---: | ---: | ---: |
| Entrar desde la portada y marcar la primera opción | 1154 ms | 1174 ms | 1242 ms |
| Abrir la tabla del mapa ficticio | 1136 ms | 1198 ms | 1550 ms |
| Abrir el diálogo de borrado sin confirmar | 1102 ms | 1122 ms | 1134 ms |

Para repetirlo, compila con `npm run app:build`. Ejecuta `npm run test:e2e:app -- --capturas-reflujo` y `node tests/e2e/rendimiento.mjs`. Para usar Chrome instalado, define `ENTENDERSE_CANAL_CHROMIUM=chrome`. La medición local devuelve un error si la mediana de alguna ruta llega a dos segundos.

Quedan por comprobar las nuevas pantallas, el banco de España, el servicio de alojamiento, los móviles físicos y la lectura con tecnologías de apoyo. Este ensayo no acredita por sí solo la conformidad WCAG 2.2 AA de la web.

## Segundo ensayo con el informe, el glosario y la revisión por eje

3 de diciembre de 2026. [X-228 en `b57fc2b`](https://github.com/guille-hash/entenderse/pull/77), mismo Chrome, condiciones simuladas y órdenes del primer ensayo. En el enlace directo a la comparación, abrir el desglose podía pedir la fuente local de las cifras después de la carga. El HTML ahora la precarga. En la prueba sin conexión, consultar el desglose, abrir el eje, volver e imprimir no originan nuevas peticiones.

| Acción desde la ruta inicial | Mínimo | Mediana | Máximo |
| --- | ---: | ---: | ---: |
| Comparación ficticia, revelar una sigla | 1618 ms | 1643 ms | 1674 ms |
| Jardines, abrir el noveno caso | 1672 ms | 1677 ms | 1695 ms |
| Glosario, abrir una definición | 1617 ms | 1641 ms | 1644 ms |
| Portada, entrar y marcar la primera opción | 1689 ms | 1702 ms | 1710 ms |
| Mapa ficticio, abrir la tabla | 1261 ms | 1649 ms | 1664 ms |
| Tus datos, abrir el diálogo de borrado | 1628 ms | 1644 ms | 1660 ms |
| Informe ficticio, abrir la comparación | 1684 ms | 1724 ms | 1735 ms |

Las 35 cargas quedan por debajo de dos segundos. Hay menos margen que en el primer ensayo. La medición incluye la espera y la activación del control por Playwright. Conviene repetirla al incorporar los datos de España. La [prueba del desglose](../../tests/e2e/cobertura.mjs) cubre también el retorno del foco, la letra doble a 320 px y el anexo a ciegas. Se comprobaron dos impresiones A4 etiquetadas de tres y cuatro páginas. Las tarjetas se mantienen enteras y ambas indican el motivo de los porcentajes ausentes.

## Dos ensayos más con la explicación interactiva del mapa

**3 de diciembre de 2026.** Misma prueba de uso con Chrome 157, pantalla de móvil simulada, 150 ms de latencia, 1,6 Mbit/s y CPU ×4. [X-311](https://github.com/guille-hash/entenderse/pull/80) añade una octava ruta. Al abrir `#metodo` se toca la barra del horario y se espera a que el punto cambie al 62,5 %. En las cinco cargas de esa ruta se tardó entre 1614 y 1665 ms, mediana de 1656 ms. Ninguna de las 40 cargas superó los 1721 ms.

**Segunda medición tras [la separación de los registros en X-229](https://github.com/guille-hash/entenderse/pull/82), `97eb986`.** Se vuelve a medir cada ruta con una base vacía.

| Acción | Mínimo | Mediana | Máximo |
| --- | ---: | ---: | ---: |
| Revelar una sigla | 1623 ms | 1632 ms | 1666 ms |
| Abrir el noveno caso desde Jardines | 1644 ms | 1660 ms | 1712 ms |
| Leer una definición | 1617 ms | 1631 ms | 1642 ms |
| Cambiar el punto con una barra | 1605 ms | 1642 ms | 1648 ms |
| Marcar la primera opción desde la portada | 1662 ms | 1686 ms | 1730 ms |
| Abrir la tabla del mapa | 1624 ms | 1631 ms | 1646 ms |
| Abrir el diálogo de borrado | 1615 ms | 1628 ms | 1655 ms |
| Abrir la comparación desde el informe | 1692 ms | 1707 ms | 1723 ms |

En [la consulta del método](../../tests/e2e/metodo.mjs) se usaron teclado y tacto, los 25 pares y sus márgenes, entrada directa y consulta sin red desde el mapa o sobre un borrador. La tabla con letra doble a 320 px ya conserva sus títulos y valores. [Capturas](../../app/README.md#probar-cómo-se-calcula-el-mapa). [La prueba entre pestañas](../../tests/e2e/banco-local.mjs) verifica el foco cuando falla un borrado, el aviso al entrar, el reflujo y la descarga limitada a la pestaña. Los tiempos son del pueblo con red simulada desde el servidor local. Faltan la versión de España, un dispositivo físico, el alojamiento y lectores de pantalla.

## Leer el paso actual con alto contraste

En Chrome con los colores forzados del sistema, las nueve marcas se veían vacías. Al simular 60 pasos en una ventana de 320 px, las marcas medían 2 px. Los bordes ocupaban toda la anchura y parecían llenas. El texto «Caso 4 de 9» seguía siendo legible.

Ahora el trazo usa el color de texto del sistema al forzar los colores. A partir de once pasos la barra tiene un solo contorno. El relleno representa el número del caso abierto, incluidos los anteriores aunque se hayan saltado. La descripción accesible de la pregunta mantiene el número de caso y la escena.

La [prueba](../../tests/e2e/progreso.mjs) comprueba 4 de 9 en el pueblo y simula únicamente el indicador para 1 de 20, 16 de 32, 30 de 60 y 59 de 60. En los dos temas, a 320 y 1366 px, con y sin colores forzados, a tamaño normal y con la letra al doble, pasan las 80 combinaciones. Contraste de al menos 3 a 1 y error inferior a medio punto porcentual en la longitud de la barra continua. Tras compilar, `npm run test:e2e:app -- --capturas-progreso` regenera las ocho capturas posteriores.

| Vista | 4 de 9 con colores forzados | 30 de 60 simulados |
| --- | --- | --- |
| Móvil · claro | [Antes](../../tests/e2e/capturas/X-303/antes-paso-9-movil-claro.png) · [Después](../../tests/e2e/capturas/X-303/despues-paso-9-movil-claro.png) | [Antes](../../tests/e2e/capturas/X-303/antes-paso-60-movil-claro.png) · [Después](../../tests/e2e/capturas/X-303/despues-paso-60-movil-claro.png) |
| Móvil · oscuro | [Antes](../../tests/e2e/capturas/X-303/antes-paso-9-movil-oscuro.png) · [Después](../../tests/e2e/capturas/X-303/despues-paso-9-movil-oscuro.png) | [Antes](../../tests/e2e/capturas/X-303/antes-paso-60-movil-oscuro.png) · [Después](../../tests/e2e/capturas/X-303/despues-paso-60-movil-oscuro.png) |
| Escritorio · claro | [Antes](../../tests/e2e/capturas/X-303/antes-paso-9-escritorio-claro.png) · [Después](../../tests/e2e/capturas/X-303/despues-paso-9-escritorio-claro.png) | [Antes](../../tests/e2e/capturas/X-303/antes-paso-60-escritorio-claro.png) · [Después](../../tests/e2e/capturas/X-303/despues-paso-60-escritorio-claro.png) |
| Escritorio · oscuro | [Antes](../../tests/e2e/capturas/X-303/antes-paso-9-escritorio-oscuro.png) · [Después](../../tests/e2e/capturas/X-303/despues-paso-9-escritorio-oscuro.png) | [Antes](../../tests/e2e/capturas/X-303/antes-paso-60-escritorio-oscuro.png) · [Después](../../tests/e2e/capturas/X-303/despues-paso-60-escritorio-oscuro.png) |

## Cuánto hay que leer en España

**Conviene revisar los 10 y 25 minutos de la [especificación](../../spec/producto-v2.md#5-el-recorrido-completo) antes de anunciarlos.** En el [borrador de D01 a D04](https://github.com/guille-hash/entenderse/tree/83be14af3dfa9cbae5e4ed5fca2b2666d7e213b5/content/casos/borrador) contamos la escena, la pregunta y las cuatro opciones completas, con razón y coste. La [portada del pueblo](../../app/src/vistas.ts) supone 150 palabras por minuto y 15 segundos por decisión.

| Recorrido | Casos redactados | Palabras contadas | Tiempo estimado de esos casos | Proyección si se mantiene la media |
| --- | ---: | ---: | ---: | ---: |
| Exprés | 8 | 1333 | 11 min | 27 min para 20 |
| Completo | 24 | 3920 | 32 min | 80 min para 60 |

Incluso a 250 palabras por minuto y sin tiempo para decidir salen 13 y 39 minutos. Son supuestos de lectura íntegra. No incluyen desplazamiento, respuestas libres, situación, mapa ni informe. Los seis ejes pendientes pueden cambiar la media. Propongo conservar el precio de cada opción a la vista, estimar en la portada el tiempo de los casos que faltan y comprobarlo con personas en la beta. Se puede consultar el mapa tras dos opciones del mismo eje y retomar otro día.

### La razón y el coste con la letra al doble

En una ventana de 320 × 740 px, 90 de las 96 opciones ocupaban más alto que la pantalla. El hueco debajo del selector quedaba vacío. Con la nueva distribución, la segunda línea y las siguientes pueden usar ese espacio. La letra mantiene su tamaño y toda la opción se puede pulsar.

| Ventana y texto | Altura máxima de una opción antes y después | Opciones más altas que la pantalla antes y después | Mediana del caso después |
| --- | --- | --- | ---: |
| 360 × 800, 100 % | 198 → 198 px | 0 → 0 | 1385 px |
| 1366 × 900, 100 % | 125 → 125 px | 0 → 0 | 994 px |
| 360 × 800, 200 % | 833 → 642 px | 3 → 0 | 4580 px |
| 320 × 740, 200 % | 978 → 735 px | 90 → 0 | 5022 px |

Sin desbordamiento horizontal. Cada caso sigue necesitando desplazamiento vertical. Se midió desde el número de paso hasta los botones finales. La tabla redondea las medianas al píxel. El resultado puede variar con la fuente, el navegador, el tamaño de pantalla y la longitud de las nuevas opciones.

**Reproducción.** El 3 de diciembre, Chrome 157 en Windows, con las fuentes locales cargadas. Tras compilar, ejecutar `node tests/e2e/lectura-borrador.mjs 83be14a` desde la raíz. Para el antes, servir la compilación de `b951ba0` y ejecutar el mismo archivo de prueba. La [simulación](../../tests/e2e/lectura-borrador.mjs) inserta los textos en una página del pueblo sin conexión, sin responder ni conectar España al motor. Para la CI se usa una [opción ficticia larga](../../tests/e2e/reflujo.mjs) y se comprueban también el nombre accesible y la selección pulsando el motivo. Tras compilar, `npm run test:e2e:app -- --capturas-opcion-larga` regenera las imágenes posteriores.

| Texto al doble | Claro | Oscuro |
| --- | --- | --- |
| Móvil de 320 px | [Antes](../../tests/e2e/capturas/X-303/antes-opcion-movil-claro.png) · [Después](../../tests/e2e/capturas/X-303/despues-opcion-movil-claro.png) | [Antes](../../tests/e2e/capturas/X-303/antes-opcion-movil-oscuro.png) · [Después](../../tests/e2e/capturas/X-303/despues-opcion-movil-oscuro.png) |
| Escritorio con ventana de 480 px | [Antes](../../tests/e2e/capturas/X-303/antes-opcion-escritorio-claro.png) · [Después](../../tests/e2e/capturas/X-303/despues-opcion-escritorio-claro.png) | [Antes](../../tests/e2e/capturas/X-303/antes-opcion-escritorio-oscuro.png) · [Después](../../tests/e2e/capturas/X-303/despues-opcion-escritorio-oscuro.png) |

### Comprobación con la pareja de vivienda corregida

La [nueva punta del #81](2026-12-03-pr81-vivienda-codex.md) tiene 1327 y 3939 palabras en los ocho casos cortos y los 24 completos. La proyección para 20 y 60 pasa a 27 y 81 minutos. Las 96 opciones siguen cabiendo a 320 × 740 px con letra doble. La mediana del caso ocupa 5075 px y la opción más alta, 735 px.

**Rendimiento de la web del pueblo.** En la punta del [#83](https://github.com/guille-hash/entenderse/pull/83), Chrome 157 en Windows, se repitió `node tests/e2e/rendimiento.mjs` con el mismo servidor local, caché fría, CPU ×4, 150 ms de latencia y 1,6 Mbit/s. Cinco cargas por ruta. En las 40 la interacción acabó entre 1605 y 1746 ms. Medianas en milisegundos, por acción.

| Revelar | Abrir el caso desde el eje | Ver una definición | Mover la barra | Marcar una opción | Abrir la tabla | Abrir el borrado | Comparar desde el informe |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1622 | 1646 | 1621 | 1629 | 1674 | 1639 | 1618 | 1697 |

### Al retomar y al comparar

Con la [reanudación de X-231](../../app/README.md#cuánto-queda-al-retomar) y el [recuento de propuestas de X-232](../../app/README.md#cuántas-propuestas-entran-en-la-comparación), se repitieron las ocho acciones en `d47d2dc`. Misma configuración. Entre 1602 y 1727 ms en las 40 cargas. Medianas en ms.

| Revelar | Abrir el caso desde el eje | Ver una definición | Mover la barra | Marcar una opción | Abrir la tabla | Abrir el borrado | Comparar desde el informe |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1619 | 1644 | 1628 | 1614 | 1680 | 1645 | 1620 | 1700 |

En los 512 subconjuntos de los nueve casos del pueblo, invertir el orden de los casos y de las opciones y cambiar el signo de sus valores conserva la estimación. Excluir un caso nunca la aumenta. Los dos enlaces de reanudación se distinguen también en la lista de enlaces del lector. Queda por comprobar la experiencia en móviles físicos y con lectores de pantalla.

Los dos PDF de prueba tienen cuatro páginas A4 etiquetadas en Chrome 157. Tras revelar todas las siglas, la inspección visual y el texto extraído muestran solo las letras en ambos anexos. Uno tiene tres propuestas con porcentaje y empate. El otro tiene una sola con porcentaje y explica el límite del criterio propio. Se conserva el tamaño de letra.

La [segunda corrección de D04](2026-12-03-pr81-plazos-codex.md) deja la proyección de España en 27 y 81 minutos. El cálculo usa los 24 casos disponibles, no mide cuánto tardará una persona. Sigue pendiente repetirlo con las opciones definitivas de los diez ejes.

### Al consultar cómo sale el punto

X-233 añade la consulta del detalle de Horarios a [la prueba de uso](../../tests/e2e/rendimiento.mjs). Desde el inicio de la navegación hasta abrir la tabla y ver el primer valor pasaron 1619, 1613, 1612, 1618 y 1636 ms. La mediana fue 1618 ms. En las nueve rutas, con la misma configuración, las 45 cargas quedaron entre 1606 y 1703 ms.

En Jardines invertido, a 320 px y con letra doble, el árbol de accesibilidad de Chrome conserva la tabla, los dos encabezados de columna y el encabezado de cada respuesta. Una celda se lee «0 % Peso 1» y otra «75 % Peso 0,25». El detalle se puede abrir con Espacio, Intro o un toque. La animación de la raya al punto se omite si se pide reducir el movimiento. [Pruebas y capturas](../../app/README.md#de-dónde-sale-el-punto).

### Al elegir qué citas se imprimen

Con la aplicación de X-312 (`0e6aff5`), se guardaron en un perfil de prueba nueve respuestas libres del pueblo, cada una con una frase inventada y la opción de valor −2. El informe cita seis. En cada pestaña nueva se abrió directamente `#informe`, se tocó la casilla y se comprobó que había quedado marcada. Chrome 157, ventana de 360 × 800 px, caché desactivada, 150 ms, 1,6 Mbit/s y CPU ×4. Desde el inicio de la navegación pasaron 1879, 1629, 1623, 1640 y 1617 ms. Mediana de **1629 ms**. Durante el ensayo se ejecutaba también Playwright en el equipo. Falta probarlo en un teléfono físico.

Con dos pestañas sin conexión se marcó la casilla en el informe y se cambió la primera respuesta en la tarjeta. El informe de la otra pestaña mostró la cita nueva y desmarcó la casilla. Al imprimir quedaron fuera las seis citas. El control tiene 44 px o más de alto contando el rótulo. Funciona con Espacio y expone el aviso sobre el PDF como descripción. El estado se descarta al recibir `afterprint` del navegador, al salir y cuando se sustituye el informe. Queda pendiente la prueba del diálogo nativo en otros navegadores. [Antes, después y prueba](../../app/README.md#leer-e-imprimir-el-informe-del-pueblo).

### Leer los diez ejes

**X-236.** La tabla del mapa se abre justo después de la leyenda. Con teclado basta un Tab desde «Margen de incertidumbre» y Espacio. El siguiente Tab, con la tabla cerrada, lleva a «Ver casos». En dos columnas se alinean los gráficos y los enlaces. Con muy poco ancho para la letra, cada polo ocupa una línea o grupo de líneas y una marca señala el extremo al que corresponde. Se mantiene el orden de lectura.

| Medida en Chrome 157 | Antes (`08091c5`) | Después |
| --- | ---: | ---: |
| Desnivel entre tiras vecinas a 768 px | 22 px | 0 px |
| Palabras de los polos partidas a 320 px y letra al 200 % | 9 | 0 |
| Tiras que hay que pasar antes de la tabla | 10 | 0 |

La prueba mide la **composición**. Repite la primera tira ficticia con los diez nombres y veinte polos de [la tabla de ejes](../../data/ejes.json). En el plano usa las etiquetas horizontales de D02. El gráfico, los recuentos y los datos guardados siguen siendo los del pueblo. Antes, las tiras ocupaban 6.803 px de alto a 320 px y letra doble. Ahora ocupan 6.924 px, con espacio para el foco de los enlaces. En las 48 combinaciones de ancho, letra y orden medidas, ningún polo cortó palabras ni salió de la ventana. Sin soporte de subcuadrículas CSS, la altura de cada tira sigue dependiendo de su título.

Para repetirlo, compila y ejecuta `npm run test:e2e:app -- --medir-rotulos`. Sin esa opción, la CI prueba rótulos ficticios, orden invertido, foco y reflujo. [Prueba](../../tests/e2e/mapa-amplio.mjs) · [Antes y después en ambos temas](../../tests/e2e/capturas/X-236/).

**Tiempo hasta abrir la tabla del pueblo.** En cinco cargas con la misma configuración de 4G y CPU ×4 simuladas, 1651, 1631, 1639, 1677 y 1736 ms. Mediana de 1651 ms. El máximo de las 45 cargas de las nueve rutas fue 1854 ms. Queda medir con los datos de España y un móvil físico.

## Al consultar una inclinación del informe

X-313 en `88b4f9b`. [Prueba de teclado, toque y reflujo](../../tests/e2e/respaldo.mjs). En el perfil sintético se comprobaron tres tablas con dos, tres y cuatro aportes. Horarios muestra un 12,5 % con margen de 0 % a 25 %, dos respuestas y una duda. Al revisar la primera opción, sin cerrar la tabla, pasa al 25 % con el mismo valor en los dos extremos del margen. Si deja de ser firme, se cierra y el foco vuelve al título. Dos PDF etiquetados de cuatro páginas, con los tres controles abiertos, tienen las mismas páginas de mapa y comparación a ciegas. Solo incluye la cita el que se pidió con palabras propias.

Se añadió el informe personal con nueve respuestas preparadas a la [prueba de rendimiento](../../tests/e2e/rendimiento.mjs). Cada carga empieza sin caché y termina cuando se ha tocado el control y se ve la tabla. En Chrome 157, Windows, 360 × 800 px, latencia de 150 ms, descarga de 1,6 Mbit/s y CPU ×4, se midieron 1644, 1615, 1634, 1628 y 1651 ms. Mediana de 1634 ms y máximo de 1716 ms en las 50 cargas de diez rutas. El ensayo cubre el pueblo, con red y dispositivo simulados.
