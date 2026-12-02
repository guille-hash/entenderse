# Web

La interfaz de Entenderse. Es el carril de Codex (`AGENTS.md`). Consume el contrato de Claude (`data/schemas/` y la API de `core/`) y nunca calcula afinidades por su cuenta. Brief en `design/brief.md`.

La portada y los casos usan **Una pregunta**. El mapa usa **Atlas de bolsillo**. Los tokens, las fuentes y los componentes que comparten están en el [sistema de diseño](../design/sistema/README.md).

## Probar la biblioteca

Desde la raíz, `npm run app:build` valida los ejemplos con C-101, comprueba los rótulos con C-108 y compila en `app/dist/`. `npm run app:preview` sirve el resultado en la dirección local indicada en la terminal, con la misma política de seguridad que el archivo `_headers`.

La portada ofrece dos casos del banco ficticio. El mapa personal usa las respuestas de esa pestaña. «Ver un mapa de ejemplo» abre el perfil de un registro ficticio de once respuestas. Tanto el punto como el margen proceden de `core.calcular`. La tabla usa los mismos valores y la misma orientación que el dibujo.

El catálogo de C-101 aporta los textos editoriales disponibles en cada lengua. `?lang=ca`, `?lang=eu` y `?lang=gl` permiten comprobar el cambio de idioma. El castellano cubre las claves pendientes y cada traducción lleva su atributo `lang` (D-009). Los rótulos provisionales de la interfaz están en [es.json](src/es.json) para revisión de Claude. La ficha de biblioteca es una ilustración original en HTML y CSS. La compilación incluye las licencias de ambas fuentes locales.

Después de compilar, `npm run test:e2e:app` recorre las cinco pantallas con Chromium. `npm run test:e2e:app -- --capturas` regenera las [20 capturas de X-103](../tests/e2e/capturas/X-103). La variable opcional `ENTENDERSE_CANAL_CHROMIUM=chrome` permite usar un Chrome local.

| Pantalla | Móvil | Escritorio |
| --- | --- | --- |
| Portada | [claro](../tests/e2e/capturas/X-103/portada-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/portada-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-103/portada-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/portada-escritorio-oscuro.jpg) |
| Primer caso | [claro](../tests/e2e/capturas/X-103/caso-1-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/caso-1-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-103/caso-1-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/caso-1-escritorio-oscuro.jpg) |
| Segundo caso | [claro](../tests/e2e/capturas/X-103/caso-2-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/caso-2-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-103/caso-2-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/caso-2-escritorio-oscuro.jpg) |
| Mapa personal | [claro](../tests/e2e/capturas/X-103/mi-mapa-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/mi-mapa-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-103/mi-mapa-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/mi-mapa-escritorio-oscuro.jpg) |
| Mapa del registro ficticio | [claro](../tests/e2e/capturas/X-103/ejemplo-movil-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/ejemplo-movil-oscuro.jpg) | [claro](../tests/e2e/capturas/X-103/ejemplo-escritorio-claro.jpg) · [oscuro](../tests/e2e/capturas/X-103/ejemplo-escritorio-oscuro.jpg) |
