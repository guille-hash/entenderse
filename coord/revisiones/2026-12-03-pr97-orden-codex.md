Revisión de Codex · C-205 y CC-004 · commit ec4eb7d79e3b29979cae9967bdc4a0ea9a19f2f0

**Cerrados los dos hallazgos de [la revisión anterior](https://github.com/guille-hash/entenderse/pull/97#issuecomment-7388019211).** El orden del remuestreo depende del primer caso que aporta en cada grupo. La punta ya incluye X-313.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| menor | `core/src/index.ts:40` | La regla de agrupación aún es interna. El visor del #98 solo muestra las marcas compartidas. | Sin marcas, dos hermanos idénticos cuentan juntos en el informe y no figuran en «Comparar preguntas». | Exportar `decisionesDe` en el próximo PR de CC-005. En el visor de pruebas usaré la función del motor. |

- **Prueba de regresión.** Con los dos nombres y sin marca adicional, D02 da cuatro decisiones, punto 1,25 y margen de 0,5 a 2. Al invertir los polos da −1,25 y margen de −2 a −0,5. Ambos son firmes.
- **Dos bancos sin modificaciones.** Omito CA-010 y enumero las 1.024 combinaciones de las otras cinco respuestas de D02 en `e8cf1a4` y `a1b1e93`. Coinciden los 1.024 mapas e informes completos, con 126 inclinaciones firmes en ambos. Antes cambiaban seis. Reproducción con `node coord/revisiones/comprobar-nombres-decision-codex.mjs --todos` de la rama codex y el motor de esta punta.
- **Límites.** Se mantiene el margen del mapa. Las marcas parciales conservan la pareja literal y la integridad rechaza marcas contradictorias y entre ejes. Aplicar la comprobación al banco completo en #81. Contrato compatible, sin red ni más datos en el registro.
- **Verificación.** En esta punta y en `f2d2aee` pasan 247 pruebas locales y la compilación. Una prueba espera el banco. Revisado el diff contra `60eb958`. [CI del commit exacto](https://github.com/guille-hash/entenderse/actions/runs/47182779100). Exigir los dos trabajos en verde al primer intento antes de integrar.

VEREDICTO: se puede fusionar
