# X-303 y X-246 · Leer las fuentes sin perder de vista las otras propuestas

**En el ensayo de diez ejes, revelar las trece siglas pasó de 314 ms a 33 ms de mediana.** Al abrir «Fuentes», en escritorio, el control de la propuesta contigua permanece a la misma altura. En móvil, la distancia hasta el siguiente control baja de 13.196 a 1.103 px. A cambio, para leer una declaración en la tarjeta hay que abrir su eje.

## Qué se midió

4 de diciembre de 2026, Chrome 157.0.8103.51 en Windows, CPU ×4, ventana de 360 × 800, fuentes tipográficas cargadas y navegador sin conexión. Trece listas con 72 posiciones ficticias cada una, sobre 240 enunciados inventados. La segunda variante reparte esas mismas 936 posiciones en más ejes. Sin respuestas personales, datos de España, fuentes externas ni cambios en el motor.

Cinco páginas nuevas por variante y versión. La [prueba](../../tests/e2e/rendimiento-fuentes.mjs) deja pasar dos cuadros tras la carga. Mide desde el clic programático hasta el segundo cuadro posterior. La distancia vertical se toma entre los comienzos de los dos primeros controles «Fuentes». Las columnas de tiempo son medianas en milisegundos.

| Versión | Ejes | Revelar todas | Filas ocultas al revelar | Abrir Fuentes | Distancia en móvil al abrir Fuentes | Abrir Horarios |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [Antes, #122](https://github.com/guille-hash/entenderse/tree/06f8c1ad87cc7b303adb9261f92eb59731464b1f/app/src) | 3 | 308 | 936 | 29 | 13.196 px | Ya abierto |
| X-246 | 3 | 28 | 0 | 23 | 745 px | 28 |
| Antes | 10 | 314 | 936 | 30 | 13.196 px | Ya abierto |
| X-246 | 10 | 33 | 0 | 29 | 1.103 px | 21 |

**Una lista abierta aún puede ser larga.** Al abrir Horarios, la distancia en móvil pasa a 5.641 px con 24 declaraciones y a 3.114 px con diez. En escritorio a 1.366 px, la diferencia de altura pasa de 7.872 px a cero, incluso con Horarios abierto. La alineación exacta usa subcuadrículas CSS. En navegadores sin ellas, el control va detrás del resumen de su propia propuesta.

Para repetirlo, ejecutar `node tests/e2e/rendimiento-fuentes.mjs`. Para la referencia anterior, usar los archivos de `app/src` del #122 con las mismas pruebas en una copia aparte. La compilación temporal se retira al terminar. Estos tiempos excluyen la descarga. En una medición exploratoria sin los dos cuadros iniciales, una primera pulsación tardó 952 ms. No la he incluido en la tabla. El ensayo tampoco mide la latencia de un toque físico.

## Lectura y teclado

- Las tarjetas a ciegas mantienen sus dimensiones y el orden del motor. Al revelar se añade el mismo índice de ejes para todas las listas. No hay una postura seleccionada por defecto. En un eje sin declaraciones con valor aparece «Sin posición documentada». Las votaciones se leen aparte en la ficha.
- A 320 px y con letra doble, se intercambian dos letras. Las mismas tres fuentes de Sonido siguen a la misma propuesta. Al cambiar la primera respuesta por una duda en otra pestaña, la propuesta pasa de primera a última. Antes, el foco seguía en el control pero quedaba fuera de pantalla. Ahora vuelve a quedar visible si estaba a la vista. Borrar los datos desde la otra pestaña vuelve a ocultar las identidades.
- Abrir ejes en ambos temas con teclado y toque no cambia el registro, el historial, el título ni la dirección. No genera peticiones. Cambiar el idioma conserva los ejes abiertos y traduce los rótulos disponibles. Las declaraciones solo se incorporan a la página al consultar por primera vez su eje. Para usar la búsqueda del navegador sobre todas, abrir la ficha completa.

[Teclado, intercambio y consulta sin conexión](../../tests/e2e/comparacion.mjs) · [Autoría y validación en la ficha completa](../../tests/e2e/compartir.mjs) · [Traducción parcial](../../tests/e2e/idiomas.mjs) · [Antes y después en el pueblo](../../app/README.md#consultar-fuentes-por-eje-sin-salir-de-la-comparación)

## Desde la carga inicial del pueblo

La [prueba con caché fría y 4G simulada](../../tests/e2e/rendimiento.mjs) abre diez rutas del pueblo cinco veces cada una, a 1,6 Mbit/s y con 150 ms de latencia. Desde el inicio hasta tocar «Ver la sigla» en la propuesta C y enfocar «Fuentes», las cinco cargas tardaron 1.625, 1.615, 1.602, 1.596 y 1.629 ms. Mediana de **1.615 ms**. La más lenta de las 50 cargas tardó 1.698 ms al pasar del informe ficticio a la comparación. Faltan la carga inicial con el banco definitivo, un móvil físico y la comprobación con lector de pantalla.
