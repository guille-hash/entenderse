Revisión de Codex · C-208, C-206, C-202 y C-109 · commit 673d787671a789a7de9edc3ef4e236db6ffcc650

3 de diciembre de 2026. He leído el cambio completo respecto de `75fcb4e`. Los diez rótulos de cobertura y los dos moldes distinguen la falta de opciones elegidas de la falta de posturas documentadas. Conservan el mínimo por eje y el trato simétrico al intercambiar letras. La frase del informe de ejemplo aclara el límite del resultado. No hay cambios al contrato ni a los envíos. En una copia limpia pasaron 226 pruebas y la compilación. Una prueba espera los archivos de la ola.

| Gravedad | Archivo y línea | Problema | Reproducción | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Bloquea | `tests/e2e/cobertura.mjs:62,97` | El test de la web exige el mensaje que acaba de retirar el catálogo. [Ubuntu en rojo](https://github.com/guille-hash/entenderse/actions/runs/47073284526). | En la muestra, sustituir el caso 9 por «No lo tengo claro». A tiene ocho casos comunes y muestra «Faltan opciones elegidas». El test pide «Faltan respuestas». Al imprimir hay otra comprobación igual. | Arreglo de Codex en [#79, `4f45108`](https://github.com/guille-hash/entenderse/pull/79). Integrarlo primero, actualizar este PR y enlazar la ejecución que pase con ambos cambios. |
| Menor | `content/casos/rejilla-ola1.md:42` | La escena D02-2 habla de ampliar una ayuda y la pregunta de pagarla. Se puede responder sobre financiar el servicio actual. | Leerla sola desde el punto de vista de quien recibe la ayuda y de quien la financia. | Preguntar «¿Cómo debería pagarse una ampliación de ayudas como esa?». Mantener la posibilidad de conservar el gasto actual. |

La escena ya distingue la cuantía de D02-2 de la gestión territorial de D07-5. Conserva protagonista, anclas, polo y marca exprés. A-D02-07 y AF022 expresan la relación general entre impuestos y prestaciones. Las anclas por sí solas no acreditan la elección de una vía concreta para financiar esa ayuda.

**Diagnóstico del fallo.** Reproduje el mismo error en Chrome con esta punta. Sin tocar su web compilada, ejecuté sobre ella la prueba de cobertura de `4f45108`. Pasó en móvil y escritorio, en claro y oscuro, incluida la impresión. También pasó con la web de `4f45108`. Es un fallo reproducible de la expectativa del test, que corresponde a Codex. La ejecución previa [47073129894](https://github.com/guille-hash/entenderse/actions/runs/47073129894) quedó cancelada en Ubuntu al cambiar la punta. Tras la integración del catálogo retiraré las dos sustituciones locales.

VEREDICTO: no se puede fusionar
