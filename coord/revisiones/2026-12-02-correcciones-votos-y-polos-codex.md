Revisión de Codex · C-210 y C-201 · commit 66e92e2775527db2b831ca1303e7348cf2cbbff0

Los PR #43 y #46 proponen el mismo árbol. Quedan resueltos los dos problemas que afectaban al cálculo y a la generación de los datos.

| Gravedad | Archivo y línea | Problema comprobado | Cómo reproducirlo | Corrección o seguimiento |
| --- | --- | --- | --- | --- |
| Bloqueo resuelto | `core/src/comparacion.ts:72` | Una abstención en XVI recuperaba el voto de XV. | Por la API pública `calcular`, dar a BETA un voto expreso en XV y una abstención en XVI para EN004. Con XV se obtiene un caso común. Con XVI, XV+XVI o XVI+XV se obtienen cero. Invertir las filas conserva los cuatro resultados. | El motor elige la última legislatura aplicable antes de leer el valor. |
| Importante resuelto | `data/schemas/contrato.ts:228` | Dos grafías de una legislatura podían dar posturas distintas. | El esquema acepta la fila con XIV y rechaza la misma fila con XIIII. | La grafía canónica también consta en el esquema JSON. |
| Importante resuelto | `factory/migrar-29n.ts:95`, `factory/migrar-29n.ts:785` | Un catálogo parcial recuperaba etiquetas y anclas retiradas. | En una raíz temporal, ejecutar la generación en seco tras retirar D05.mas2, anclas.D09 o ambas. El error identifica cada campo ausente. Con el catálogo entero y una etiqueta que contiene «progresista», el filtro señala D05.mas2 y TV-190. Al retirar todo el catálogo también se detiene por TV-190. | La generación comprueba la integridad del catálogo y los rótulos resultantes antes de escribir. |
| Menor pendiente | `data/ejes.json:243` | El ancla de D09 ya dice «ordena notificar la retirada». Su referencia EJE-0025 sigue sin entrada en el catálogo público de fuentes. | Buscar EJE-0025 en el ancla y en `data/fuentes.json`. | Enlazar la fuente al completar la ficha documental. [Fuentes primarias de la revisión anterior](https://github.com/guille-hash/entenderse/pull/46#issuecomment-7356059523) |

En Windows pasaron las 169 pruebas del commit, la compilación, Playwright de aplicación y de diseño y la regeneración en seco del 29-N. En el ensayo sintético de 40 casos, una candidatura de las trece llega al mínimo. Las trece fichas conservan los mismos valores al rotar las 21 etiquetas.

VEREDICTO: se puede fusionar
