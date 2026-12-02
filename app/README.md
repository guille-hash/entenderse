# Web

La interfaz de Entenderse. Es el carril de Codex (`AGENTS.md`). Consume el contrato de Claude (`data/schemas/` y la API de `core/`) y nunca calcula afinidades por su cuenta. Brief en `design/brief.md`.

La portada y los casos usan **Una pregunta**. El mapa usa **Atlas de bolsillo**. Los tokens, las fuentes y los componentes que comparten están en el [sistema de diseño](../design/sistema/README.md).

## Probar la biblioteca

Desde la raíz, `npm run app:build` valida los ejemplos con C-101, comprueba los rótulos con C-108 y compila en `app/dist/`. `npm run app:preview` sirve el resultado en la dirección local indicada en la terminal, con la misma política de seguridad que el archivo `_headers`.

La portada ofrece dos casos del banco ficticio. El mapa personal usa las respuestas que la persona confirma en este navegador. «Ver un mapa de ejemplo» abre el perfil de un registro ficticio de once respuestas. Tanto el punto como el margen proceden de `core.calcular`. La tabla usa los mismos valores y la misma orientación que el dibujo.

El catálogo de C-101 aporta los textos editoriales disponibles en cada lengua. `?lang=ca`, `?lang=eu` y `?lang=gl` permiten comprobar el cambio de idioma. El castellano cubre las claves pendientes y cada traducción lleva su atributo `lang` (D-009). Los rótulos provisionales de la interfaz están en [es.json](src/es.json) para revisión de Claude. La ficha de biblioteca es una ilustración original en HTML y CSS. La compilación incluye las licencias de ambas fuentes locales.

Después de compilar, `npm run test:e2e:app` recorre la aplicación con Chromium. La variable opcional `ENTENDERSE_CANAL_CHROMIUM=chrome` permite usar un Chrome local.

## Responder y retomar los casos

«Lo diría de otra forma» permite escribir hasta 1.000 caracteres y marcar una o dos opciones cercanas. Al confirmar, el navegador guarda la respuesta en IndexedDB. El motor recibe las opciones señaladas por la persona. «No lo tengo claro» conserva una duda y «Saltar» deja el caso fuera del cálculo. Al volver, la portada lleva al primer caso pendiente o al mapa si el recorrido está completo. Cada caso conserva el orden sorteado de sus opciones.

Si una escritura falla, la tarjeta conserva la respuesta para reintentar. También se puede continuar en la pestaña hasta cerrarla o recargarla. Playwright prueba ambos caminos, el cierre y reapertura de las pestañas, las escrituras simultáneas y las respuestas de una versión anterior del caso. `npm run test:e2e:app -- --capturas-tarjeta` regenera estas 16 capturas.

| X-202 | Móvil | Escritorio |
| --- | --- | --- |
| Primer caso | [claro](../tests/e2e/capturas/X-202/tarjeta-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-202/tarjeta-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-202/tarjeta-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-202/tarjeta-escritorio-oscuro.jpg) |
| Respuesta en palabras propias | [claro](../tests/e2e/capturas/X-202/en-mis-palabras-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-202/en-mis-palabras-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-202/en-mis-palabras-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-202/en-mis-palabras-escritorio-oscuro.jpg) |
| Segundo caso | [claro](../tests/e2e/capturas/X-202/segundo-caso-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-202/segundo-caso-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-202/segundo-caso-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-202/segundo-caso-escritorio-oscuro.jpg) |
| Portada al volver | [claro](../tests/e2e/capturas/X-202/retomar-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-202/retomar-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-202/retomar-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-202/retomar-escritorio-oscuro.jpg) |

### Capturas del esqueleto X-103

| Pantalla | Móvil | Escritorio |
| --- | --- | --- |
| Portada | [claro](../tests/e2e/capturas/X-103/portada-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/portada-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-103/portada-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/portada-escritorio-oscuro.jpg) |
| Primer caso | [claro](../tests/e2e/capturas/X-103/caso-1-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/caso-1-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-103/caso-1-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/caso-1-escritorio-oscuro.jpg) |
| Segundo caso | [claro](../tests/e2e/capturas/X-103/caso-2-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/caso-2-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-103/caso-2-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/caso-2-escritorio-oscuro.jpg) |
| Mapa personal | [claro](../tests/e2e/capturas/X-103/mi-mapa-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/mi-mapa-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-103/mi-mapa-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/mi-mapa-escritorio-oscuro.jpg) |
| Mapa del registro ficticio | [claro](../tests/e2e/capturas/X-103/ejemplo-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/ejemplo-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-103/ejemplo-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/ejemplo-escritorio-oscuro.jpg) |
