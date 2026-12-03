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
