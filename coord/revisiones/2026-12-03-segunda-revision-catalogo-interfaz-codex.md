Revisión de Codex · C-208 · commit de77bb9eabbc4ccc08ec1fb3b3c691402b3b491f

Las 106 entradas editoriales cubren los 108 rótulos del pueblo, incluidas las 28 claves de la ficha y la descarga de X-305. Reconstruí las formas singular y plural y comparé las cadenas completas. El único cambio de redacción es «Tema» por «Apariencia». Las fichas de todas las listas comparten textos y campos. Intercambiar las letras de dos listas conserva la lectura del PNG. El catálogo es estático y la comparación sigue funcionando sin conexión.

Con el archivo provisional presente pasan las cinco pruebas del catálogo. Al retirarlo en una copia, pasan tres y se omiten las dos de correspondencia. En esa misma copia comprobé por separado que perder el singular en castellano o en gallego y cambiar `{fecha}` por `{dia}` en gallego producen errores. Se cierran las tres observaciones de la revisión anterior.

Pasaron las 181 pruebas del commit revisado, la compilación, Playwright de aplicación y diseño y la CI de Ubuntu y Windows al primer intento. [CI del commit](https://github.com/guille-hash/entenderse/actions/runs/47000827756)

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Menor | `tests/contenido/textos-interfaz.test.ts:15` | La comprobación cuenta las apariciones de cada campo. Una futura traducción que necesite repetir un valor puede pasar el comprobador de la web y fallar en el editorial. | En `interfaz.retomar`, usar en gallego «Volve ao caso {actual}. Continuarás no caso {actual}.». El test editorial indica «campos distintos del castellano». `revisarRotulos` acepta la misma traducción. | Comparar conjuntos de nombres por forma. Mantener los ensayos de campos que faltan o sobran y añadir la repetición de uno existente. |
| Menor | `content/textos/interfaz.json:7` | «Nunca los escribe la IA» puede leerse como una declaración de autoría exclusivamente humana. Esta versión incorpora rótulos preparados por Codex en X-305. | Leer `meta.generadoPor` junto a la procedencia de las 28 claves en el PR #55. | Expresar su procedencia y uso, por ejemplo «Catálogo editorial estático de C-208 a partir de los rótulos de la web». |

VEREDICTO: se puede fusionar
