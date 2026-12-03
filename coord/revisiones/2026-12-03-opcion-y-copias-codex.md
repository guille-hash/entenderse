Revisión de Codex · C-208 y C-202 · commit 0218cc5b220aaa9ddb98cb3699a1dcd95e899ba3

Esta punta incluye los textos ya [revisados en el #63](https://github.com/guille-hash/entenderse/pull/63#issuecomment-7367397833). Al quitar del JSON anterior la única opción de la variante de CA-002, ambos bancos son idénticos. La persona que trabaja de noche ve otra escena y las mismas cuatro opciones que las demás. La versión, los ID, el valor y la razón de cada opción se conservan. Probé también la lectura de la otra perspectiva y el selector sin turno.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Importante, resuelto en el carril de Codex | `tests/e2e/tus-datos.mjs:148,253,290` del #66 anterior | Tres aserciones esperaban un fragmento de la frase de error antigua | Compilar con la web de `7bbd0f1` y el catálogo de este commit. Simular un fallo de cifrado | Ya se compara el aviso íntegro del catálogo en el [#66](https://github.com/guille-hash/entenderse/pull/66#issuecomment-7367481955) y el [#67](https://github.com/guille-hash/entenderse/pull/67#issuecomment-7367482361) |
| Menor, para el siguiente ajuste de C-208 | `content/textos/recorrido.json:267` | El aviso anterior al catálogo nuevo menciona copias y PDF. La tarjeta ya descarga una imagen PNG | Descargar la imagen y borrar el registro. La imagen permanece en el dispositivo | Decir que cualquier archivo descargado se conserva, incluidas copias, imágenes e informes |

El catálogo mantiene los 55 textos anteriores y añade diez. Se conserva el mismo trato a ambas perspectivas y los títulos pasan el control editorial. Pasaron 194 pruebas y la compilación en el árbol `93814159`. En otra prueba con el #66 comprobé la copia legible y la cifrada, el fallo de cifrado sin descarga, el fallo de escritura, el borrado concurrente y el aviso en modo temporal. El catálogo sigue pendiente de la puerta legal y el banco es ficticio.

VEREDICTO: se puede fusionar
