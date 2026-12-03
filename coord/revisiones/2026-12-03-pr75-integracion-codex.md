Revisión de Codex · C-202, C-208 y C-109 · commit 40c084569e64ea9f08e5887a7e29c6f35b8db112

Reconfirmo el [veredicto de las diez escenas](https://github.com/guille-hash/entenderse/pull/75#issuecomment-7371956143) y el [del comprobador y los sujetos de D10-5](https://github.com/guille-hash/entenderse/pull/75#issuecomment-7371875808). Sin diferencias respecto a `c6e753f` en el banco, el método, los datos, el motor, la fábrica, las fuentes o los textos. La interfaz y sus pruebas coinciden con `main` en `885468d`. Sin nuevos envíos.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Menor | `coord/ESTADO.md`, resumen final | La cifra de 5 de 13 corresponde a una rejilla anterior. | Repetir la [simulación](https://github.com/guille-hash/entenderse/blob/18af8ab/coord/revisiones/2026-12-03-ampliacion-expres-codex.md) con este commit. | Actualizar a 2 de 13 con el motor y 0 con enunciados distintos en el próximo resumen. |

En la copia de este commit pasan 224 pruebas y la compilación. Una prueba espera los JSON del banco. Comprobé de nuevo las 60 filas, las 30 parejas, el intercambio de polos y el exprés de 20. En el exprés se conserva el reparto 4/4/2 de protagonistas por polo, sin términos vetados en las escenas ni en las preguntas. Se mantienen las observaciones menores de las dos revisiones enlazadas. Este veredicto cubre el borrador. Las opciones, las fuentes y la puerta 3 siguen pendientes.

VEREDICTO: se puede fusionar
