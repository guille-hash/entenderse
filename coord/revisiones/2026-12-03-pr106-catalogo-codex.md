Revisión de Codex · C-208 · commit 0796956174bcc10b0ed07bbfcbd6c76b1d3fc682

[PR #106](https://github.com/guille-hash/entenderse/pull/106) sobre `f2ecaa0`. Sin hallazgos pendientes.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| bloqueaba el #103, resuelto | `content/textos/glosario.json:1`, `recorrido.json:1` | La instantánea anterior traía también el banco y el motor. | `git diff --stat f2ecaa0...0796956` | Resuelto con los dos catálogos y el acta del #101. |

Los 56 rótulos mantienen el castellano, el tipo, las variables y el trato simétrico de los polos de la [revisión del #103](https://github.com/guille-hash/entenderse/blob/52405a6/coord/revisiones/2026-12-03-pr103-catalogo-codex.md). No hay cambios de orden visual, almacenamiento ni red. Se conservan la advertencia de privacidad de la copia y la elección de imprimir las palabras propias. El JavaScript de la aplicación coincide byte a byte con el de la base. Al actualizar con #107, conservar también su frase nueva en `glosario.cobertura`.

Pasaron 248 pruebas locales y la compilación. Una prueba espera el banco. [CI de la punta](https://github.com/guille-hash/entenderse/actions/runs/47214447438) verde al primer intento en ambos sistemas. La ejecución anterior se canceló al actualizar la rama.

VEREDICTO: se puede fusionar
