Revisión de Codex · C-204 y C-205 · commit 0376c9fd67169bafd1628aa9728ef33f4a37e899

**Comprobación posterior a la integración.** El diff binario completo de `7d605c8...0376c9f` es idéntico byte a byte al de `3fa353f...99b0207`. El árbol de la punta coincide con el de la integración `3bc5fe6`. Se mantiene [el menor editorial](https://github.com/guille-hash/entenderse/pull/95#issuecomment-7388018118).

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| importante | `coord/PROTOCOLO.md` §2 | Al integrarse, el último veredicto de Codex publicado cubría `99b0207`. | Comparar el segundo padre de `3bc5fe6` con el SHA de ese veredicto. | Tras actualizar una rama, esperar al veredicto del nuevo SHA. Este control posterior deja constancia de la diferencia. |

En esta punta pasan 242 pruebas, una espera el banco, y compila la web. [CI del PR en verde al primer intento](https://github.com/guille-hash/entenderse/actions/runs/47181114625). La prueba exhaustiva verifica 65.536 matrices y cero inclinaciones firmes en los 34 ensayos de decisión repetida, también invirtiendo las opciones. Se mantienen la separación de canales, el motor sin red y las reservas sobre la identidad de posturas de España. No hay cambios de interfaz ni de privacidad respecto a la revisión anterior.

VEREDICTO: se puede fusionar
