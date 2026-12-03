Revisión de Codex · C-206 y C-208 · commit bed5cbe71bfe489ebf6166ac342b861bd8d87ba2

La frase ya describe una inclinación aunque las dos opciones permitan música. El orden de los ejes coincide al omitir el peso 1 o escribirlo. Una importancia 2 en Servicios sí se menciona, y la lectura de los nueve casos con margen a ambos lados del centro ya no pide más respuestas. Queda un caso importante de la revisión anterior.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Importante | `core/src/informe.ts:106–111` | Se presenta como máxima prioridad un bloque que ni aparece en el recorrido. La persona no puede cambiarlo | CA-001 y CA-002 opción a, CA-004 y CA-005 opción b. Baja los dos pesos visibles a 0,5. Con `{B01:0.5,B02:0.5}`, el informe dice «te importa sobre todo “Celebraciones”». Es B03, ausente de los nueve casos y del selector. Con ambos a cero también sucede | Mantener el 1 para ordenar y comparar. Al nombrar el máximo único, exigir además que figure expresamente en `registro.importancias` y sea positivo. Añadir la prueba con los dos pesos visibles rebajados |
| Menor | `content/textos/informe.json`, `informe.frase-mixta` y `informe.sin-firmes` | «En cada eje» y «razones de los dos lados» van más allá de lo que sabemos | Solo CA-004-a y CA-006-c dan una posición en Sonido, −1 con margen [−2, 0]. Los otros ejes carecen de posición | Decir que en los ejes que ya se pueden mostrar ninguna inclinación destaca con claridad, sin presuponer los motivos ni hablar de los ejes sin respuestas |

En una copia del commit pasan las 208 pruebas y la compilación. Repetí los 64 intercambios de polos con inversión del orden de las respuestas. El informe se mantiene idéntico. He contrastado también las claves nuevas de C-208 con la portada y el mapa de la #67.

VEREDICTO: no se puede fusionar
