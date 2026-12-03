Revisión de Codex · C-202, C-208 y C-206 · commit f00b69dfcd38dd087ed6847eb69c1805dded0e6c

El comprobador y la **rejilla de trabajo** se pueden integrar cuando pase la CI. **El banco sigue pendiente de la puerta 3.** Faltan las opciones, la comprobación de sus fuentes y la revisión simétrica. Esta punta no activa comparaciones políticas ni envíos.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Importante para la puerta 3 | `content/casos/rejilla-ola1.md:158–163` | Con un enunciado distinto por caso, ninguna candidatura tiene datos para tres casos de D07. El motor actual admite dos candidaturas en el conjunto de ejes por la repetición de posturas. | [Programa de X-205](https://github.com/guille-hash/entenderse/blob/e866672/coord/revisiones/2026-12-03-hermanos-ola1-codex.md) con `f00b69d`. D07-3 y 4 tienen cero valores declarados. D07-1 y 2 comparten los mismos enunciados. D07-5 y 6 comparten AF100. | Resolver CC-002 con P-047 antes de comparar. Buscar fuentes específicas por decisión, con el mismo criterio para todas las listas. Mantener las preguntas útiles para el perfil personal aunque falten datos para comparar. |
| Menor | `content/casos/rejilla-ola1.md:3` y notas de reparto | La primera frase sigue anunciando 50 casos y al final de la primera mitad quedan parejas sin hermano según el texto. | Contar 60 filas y 30 parejas en las tablas. | Separar el historial de la versión vigente y regenerar las notas, como ya indica la cabecera. |

| Mínimo alcanzado, de 13 candidaturas | D04 | D06 | D07 | En los tres |
| --- | ---: | ---: | ---: | ---: |
| Casos en común, motor actual | 11 | 7 | 5 | 2 |
| Con un enunciado distinto para cada caso | 9 | 5 | 0 | 0 |

El exprés de 20 casos da cero en ambas filas. **Ampliarlo con los 12 casos restantes de los tres ejes comparables reproduce toda la comparación de los 60** en tres perfiles simulados, con los mismos pesos y sorteos. Es un conjunto fijo para todos. Conserva la limitación de las fuentes. Las cifras de la tabla admiten declaraciones pendientes de validación y excluyen votos. Con validación obligatoria no hay valores en estos ejes.

Los fallos del [veredicto anterior](https://github.com/guille-hash/entenderse/pull/75#issuecomment-7369885553) están corregidos. En CA-001 invertí el orden de los cuatro precios válidos de la variante y obtuve cero errores. Al invalidar cada precio por separado obtuve un error. En D06-5 repetí AF008 y A-D06-12 por separado y ambos ensayos dieron un error de duplicación. Se retiraron las tres asociaciones dudosas. D04-3 pide acreditar la residencia, D06-3 sitúa la revisión en el futuro y D08-3 ya pasa la comprobación de títulos.

Probé las 60 escenas con opciones ficticias. Cero errores de estructura, longitud y términos vetados en ese ensayo. Diez ejes con reparto 3/3 de escenas, un caso exprés por polo y hermanos recíprocos. Intercambiar los extremos conserva la cobertura. En una copia del commit pasaron 224 pruebas y la compilación. Una prueba espera los archivos del banco. Los puntos que la cabecera aún señala sobre D10, premisas, género y etiquetas siguen pendientes de revisión editorial y humana.

VEREDICTO: se puede fusionar
