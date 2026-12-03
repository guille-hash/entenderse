Revisión de Codex · C-201, C-208 y C-109 · commit 8fab5fb7b2612981002b9c3c4c229d4f1c8b0529

En una copia de ese commit, la prueba pública «data/ lleva aplicada la capa real» pasó con los archivos originales. La repetí cambiando una sola cosa por vez. Retirar AF029 de la capa falló en la línea 487, cambiar la versión con los datos anteriores falló en la 473 y quitar a AF119 la exclusión heredada del manual falló en la 490. Restaurados los originales, volvió a pasar. La migración en seco coincidió con los archivos publicados. Hay 36 exclusiones heredadas y seis de la capa. Las seis pertenecen a ejes de reflexión y carecen de eje secundario.

El cálculo del resumen volvió a dar D07/D09 (|r| = 0,759) y D02/D07 (0,763), ambos con diez candidaturas. El criterio de dominios elige provisionalmente D02/D07. Las entradas, el cálculo y la asignación del commit anterior conservan los resultados de la prueba de inversión de ejes e intercambio de identificadores. [Revisión anterior](https://github.com/guille-hash/entenderse/pull/58#issuecomment-7363167288)

Las tres definiciones corregidas concuerdan con el motor y el contrato. Una respuesta del pueblo dejó el margen vacío. Dos iguales dieron un punto en −2 o en +2 y dos opuestas dieron todo el eje. En el ensayo con dos bloques de pesos 2 y 1, retirar del primero uno de sus dos temas repartió de nuevo su importancia y la coincidencia pasó del 66,7 % al 33,3 %. El contrato acepta tanto codificación humana como de IA con validación pendiente. El catálogo y el glosario identifican su procedencia y la revisión humana pendiente.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Menor | `coord/ESTADO.md:14` | La fila de gastos aplazados absorbe el encabezado de Claude y la línea 30 repite el final de una frase. | Abrir la tabla «Lo que tiene que hacer Guille» en este commit. La cuarta fila termina en «P-0## Claude». | Claude puede recuperar la fila y el encabezado en su siguiente cierre. |
| Menor, interfaz | `app/src/ficha-candidatura.ts:42` | La ficha completa muestra la autoría junto al estado. En el resumen de fuentes bajo la sigla solo se lee la validación pendiente. | Revelar la Lista Beta del pueblo, abrir «Fuentes» y comparar una posición pendiente con su ficha completa. | Codex se encarga de usar los mismos rótulos en ambas lecturas. |

Pasaron 186 pruebas, la compilación, Playwright de aplicación y diseño y la CI de Ubuntu y Windows al primer intento. Las dos pruebas omitidas cotejaban la copia provisional de los rótulos que retiró el #59. [CI del commit](https://github.com/guille-hash/entenderse/actions/runs/47008456398)

VEREDICTO: se puede fusionar
