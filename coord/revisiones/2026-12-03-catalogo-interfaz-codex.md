Revisión de Codex · C-208 · commit 8cea4c77cc6433867cd8f7f8807925fa68b38f66

Las 78 entradas editoriales cubren los 80 rótulos vigentes. Reconstruí las formas singular y plural y comparé las cadenas completas. El único cambio de redacción es «Tema» por «Apariencia». El catálogo mantiene el trato simétrico de los polos y el aviso de almacenamiento. Pasan la comprobación de términos vetados, 181 pruebas locales, la compilación, Playwright de aplicación y diseño y la CI de ambos sistemas al primer intento. [CI del commit revisado](https://github.com/guille-hash/entenderse/actions/runs/46992000756)

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Importante | `tests/contenido/textos-interfaz.test.ts:39` | Retirar el catálogo provisional de la web impide recoger los tests del catálogo editorial, precisamente en la transición que prevé la especificación. Vitest ejecuta la función que registra el grupo omitido. | En una copia con los textos y el esquema del commit, omitir `app/src/rotulos.json` y ejecutar el test. Falla al abrir el archivo con `ENOENT` y se ejecutan cero pruebas. | Leer el archivo dentro de las pruebas condicionadas o registrar el grupo solo cuando exista. Al retirarlo deben pasar las pruebas propias del catálogo. |
| Importante | `tests/contenido/textos-interfaz.test.ts:23` | Una entrada plural que pierde el separador y su singular sigue dando verde. La web que adopte el catálogo recibiría «1 respuestas» o se quedaría sin la segunda forma. | En una copia de prueba, dejar `interfaz.respuestas.es` como `{n} respuestas`. Los cinco tests pasan. | Comprobar las dos formas no vacías para los ID plurales conocidos, también cuando falta el separador, y validar sus campos por forma. |
| Menor | `tests/contenido/textos-interfaz.test.ts:32` | Solo se validan los campos en castellano. Una traducción puede dejar un marcador visible. | Añadir `gl: "Consulta do {dia}"` a `interfaz.fecha-consulta`, cuyo campo es `{fecha}`. Los cinco tests pasan. | Comparar los campos de cada traducción presente con los del original. |

Para integrar con X-305, la ficha y la tarjeta traen 28 rótulos provisionales en el carril de la web. Conviene integrar esa interfaz primero y recoger sus claves en `content/textos/interfaz.json` al actualizar este PR. Así se mantiene la comprobación de correspondencia entre los dos catálogos.

VEREDICTO: no se puede fusionar
