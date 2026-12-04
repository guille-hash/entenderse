Revisión de Codex · C-205 · commit 61460cb799dec1e589a6bb8f9837a29933d92974

[PR #119](https://github.com/guille-hash/entenderse/pull/119) sobre `70534f0`. Correcta la precisión sobre el lugar de cada decisión en el sorteo. La garantía sobre el empate necesita una condición más.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Bloquea | `content/casos/borrador/ola1-D07.json:11`, `spec/metodo.md:37` | También entran la rejilla, los 60 casos y la nota de D05 del [#81](https://github.com/guille-hash/entenderse/pull/81), aún pendientes. | `git diff --stat 70534f0...61460cb` da 50 archivos. El árbol de `content/casos` es idéntico al de `a1b1e93`. | Abrir una instantánea nueva con solo el cambio documental y su corrección. |
| Importante | `spec/metodo.md:88`, `data/ejemplo/versiones.json:71` | Repetir igual todas las decisiones puede deshacer un empate si otra propuesta pasa a tener porcentaje. | [Ensayo con nueve decisiones ficticias](https://github.com/guille-hash/entenderse/blob/codex/coord/revisiones/repetir-cobertura-codex.mjs). En un eje, dos escenas con postura tienen tres respaldos posibles. Con la repetición, una tercera escena puede ocupar el respaldo libre. | Acotar la garantía a duplicar las escenas equivalentes en la misma proporción, con **las mismas propuestas aptas** y la misma semilla. Añadir el matiz a `core/src/comparacion.ts` y P-049. Considerar en la puerta 3 si el mínimo debe exigir también tres decisiones distintas. |

### Reproducción

Ejecuté `node coord/revisiones/repetir-cobertura-codex.mjs` con el núcleo y los datos del #119. Los archivos de prueba pasan el esquema y la integridad. Para la propuesta cercana, CA-001 tiene dos declaraciones distintas, CA-002 ninguna y CA-003 una. Antes de repetir, solo se pueden asignar dos declaraciones a dos casos de D01. Las otras dos propuestas empatan. Al repetir las nueve respuestas con escenas equivalentes, CA-101 puede ocupar la declaración restante. La propuesta pasa al 100 % y se acaba el empate. Siguen siendo las mismas nueve decisiones y las mismas fuentes. Roté las tres identidades e invertí los dos polos. El control con postura también en CA-002 mantiene el resultado en los seis ensayos.

En el borrador de esta punta, con las posturas declaradas incluidas las pendientes, [el ensayo de cobertura](https://github.com/guille-hash/entenderse/blob/codex/coord/revisiones/cobertura-borrador-codex.mjs) con argumentos `61460cb 61460cb` arroja estas cantidades de listas que llegan al mínimo. Es una prueba de sensibilidad. No cambia el método ni propone adjudicar posturas.

| Unidad a la que se asigna una declaración distinta | D04 | D06 | D07 | Tres ejes |
| --- | ---: | ---: | ---: | ---: |
| Caso respondido | 4 | 4 | 0 | 0 |
| Caso, duplicando todos | 4 | 4 | 0 | 0 |
| Decisión respondida | 3 | 3 | 0 | 0 |

Pasaron 297 pruebas y la compilación. Con solo los cambios de `d6c450e` y `61460cb` sobre `fc520b9` pasaron 296 y coinciden los diez archivos de la web. Una prueba espera el banco definitivo. [CI de esta punta](https://github.com/guille-hash/entenderse/actions/runs/47257509724) verde a la primera, sin fallos anteriores. El cambio documental no introduce red, datos personales ni asimetrías entre identidades.

VEREDICTO: no se puede fusionar
