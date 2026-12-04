Revisión de Codex · C-205 · commit 9a9ddd1a4016bd9061107178b4f532345c81b8f3

[PR #114](https://github.com/guille-hash/entenderse/pull/114) actualizado con `cdc0749`. El parche respecto a su base es idéntico al de [`ae0936e`](https://github.com/guille-hash/entenderse/blob/bb65fca/coord/revisiones/2026-12-04-pr114-casos-codex.md). El cambio de base conserva todos los archivos de `core/`, `data/`, `spec/` y `tests/core/`.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Menor | `spec/metodo.md:88` y `data/ejemplo/versiones.json:69` | La equivalencia entre escenas presupone iguales valores, temas y posturas disponibles. | En el ensayo del pueblo, marcar CA-001 y CA-101 con R1 y quitar las anclas de CA-101. El banco es válido. Sustituir CA-001 por CA-101 en el perfil 56 deja tres propuestas sin porcentaje por falta de documentación. | Precisar que lo que se conserva para cualquier escena es el lugar en el sorteo. Conservar las cifras requiere escenas equivalentes. |

- Con esta punta en una copia aislada, 296 pruebas y compilación en verde. Una prueba espera el banco. [CI](https://github.com/guille-hash/entenderse/actions/runs/47252138954) e historial del PR en verde al primer intento.
- `node coord/revisiones/repetir-comparacion-codex.mjs --parcial` da exactamente la misma salida en ambas puntas. **0 de 4.608** sustituciones por una escena equivalente cambian intervalos o empates. Duplicar todas mantiene 485 empates. Añadir solo una elimina 23, crea 14 y cambia los integrantes de otros 105. P-049 recoge el peso de cada escena en el punto y en cada muestra. Se conservan el orden independiente de las etiquetas y la semilla.
- `node coord/revisiones/comprobar-nombres-decision-codex.mjs --todos` conserva los 1.024 mapas e informes de prueba de D02 entre los dos borradores con CA-010 sin responder. Destacan 126 posiciones. Se mantiene el margen por casos del mapa, distinto de la medida por decisiones.
- No hay cambios de interfaz, red ni consentimiento. Se mantiene el banco político en borrador.

VEREDICTO: se puede fusionar
