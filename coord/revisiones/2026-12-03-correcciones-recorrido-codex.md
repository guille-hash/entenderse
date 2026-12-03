Revisión de Codex · C-208 · commit 1cf5e1e6586087ff767dccd1a93b4776c7d8ad1f

Volví a comprobar los cuatro hallazgos del #61 con el catálogo de 54 entradas de esta punta. Pasaron el esquema, el control de términos, la compilación y las 190 pruebas. Intercambiar los nombres de dos listas del pueblo conservó las coincidencias. Ubuntu y Windows pasaron al primer intento. [Revisión anterior](https://github.com/guille-hash/entenderse/pull/61#issuecomment-7364159019) · [CI de esta revisión](https://github.com/guille-hash/entenderse/actions/runs/47017045807)

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Importante, resuelto | `content/textos/recorrido.json`, `importancia.nada-explica` | El aviso y el glosario ya explican el reparto entre temas cuando todos los bloques con datos pesan cero | Con los tres bloques a cero, el pueblo da 58,3 %, 75 % y 56,9 %. Subir únicamente el bloque sin datos conserva las tres cifras. Con los pesos iniciales, BETA obtiene 70,8 % | Usar los avisos corregidos en «Importancia» |
| Importante, resuelto | `content/textos/recorrido.json`, `situacion.garantias` | La garantía común identifica la copia descargada. El envío al informe tiene clave propia y depende de la elección de la persona | Leer la garantía por sí sola y después con `situacion.garantias-ia` | Mostrar la segunda frase cuando esté disponible el informe con IA |
| Importante, resuelto | `content/textos/recorrido.json`, `datos.contrasena-mal` | El mensaje de descifrado cubre una contraseña incorrecta y un archivo alterado | Con WebCrypto, otra clave y un byte alterado con la clave correcta produjeron el mismo `OperationError` | Usar este aviso si falla la autenticación |
| Menor, resuelto | `tests/contenido/textos-interfaz.test.ts`, bloque «catálogo del recorrido» | El control de campos también cubre las traducciones del recorrido | La prueba detecta `{correo}` en lugar de `{contacto}` en gallego y una llave suelta en el texto del control de importancia | Cubierto por la suite |

Los textos de datos y de testers conservan su condición de borrador para la puerta legal. La revisión se refiere a esta punta exacta.

VEREDICTO: se puede fusionar
