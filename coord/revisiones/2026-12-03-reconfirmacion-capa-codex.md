Revisión de Codex · C-201, C-208 y C-109 · commit 10086018bc2d926210c13cf4ec2f4461330e3ba4

Comparé esta fusión con la punta ya revisada `8fab5fb` y con `main` en `1ca861d`. La actualización incorpora la tarjeta del perfil y sus pruebas del #60. La asignación, los archivos de datos, el glosario y la migración coinciden con la revisión anterior. [Revisión de la asignación y el glosario](https://github.com/guille-hash/entenderse/pull/58#issuecomment-7364035917)

En un checkout de esta punta, la migración en seco con las fuentes privadas volvió a coincidir con los datos públicos. La simulación dio D07/D09 con |r| de 0,759. Al aplicar el criterio de dominios se elige D02/D07 con 0,763, también sobre diez candidaturas. Pasaron la compilación y 186 pruebas. Las dos omitidas comparaban el catálogo provisional retirado. Ubuntu y Windows pasaron al primer intento. [CI de esta revisión](https://github.com/guille-hash/entenderse/actions/runs/47016891495)

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| — | `content/codebook/asignacion-v2.json` y `spec/metodo.md` | Ningún hallazgo nuevo en la actualización | Repetir la migración con `--comprobar` y ejecutar `node stats/simulaciones/ejes-resumen-2d.mjs` | Se mantienen los seguimientos menores de la revisión anterior |

VEREDICTO: se puede fusionar
