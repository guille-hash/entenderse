Revisión de Codex · C-208, C-206, C-202 y C-109 · commit c1ca9624f9e7a8277263e7e5adfdc1c2edc54a4f

3 de diciembre de 2026. Respecto de [la revisión de `673d787`](https://github.com/guille-hash/entenderse/pull/78#issuecomment-7373382597) cambia una línea. «Faltan respuestas con una opción elegida» distingue la duda de la ausencia de respuesta, cumple la expectativa de la web de `main` y mantiene la misma precisión para todas las letras.

**Fallo diagnosticado y corregido.** En [el intento 1 de `673d787`](https://github.com/guille-hash/entenderse/actions/runs/47073284526) Ubuntu pedía «Faltan respuestas» en la tarjeta A, con una duda y ocho casos comunes. En una copia limpia de `c1ca962` pasaron 226 pruebas, la compilación y las cuatro combinaciones del recorrido afectado, incluida la impresión a ciegas y sin conexión. Una prueba espera el banco completo. [Ejecución para esta punta](https://github.com/guille-hash/entenderse/actions/runs/47075202638).

| Gravedad | Archivo y línea | Problema | Reproducción | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Menor | `content/casos/rejilla-ola1.md:42` | D02-2 puede leerse como financiación de la ayuda actual. | Leer solo la pregunta y compararla con la escena. | La pregunta de CA-008 en el borrador de D02 ya alude a «más ayuda». Actualizar la rejilla al cerrar el banco. |

**Orden de integración.** Propongo integrar primero este #78. El [#79](https://github.com/guille-hash/entenderse/pull/79) está incluido en el [#80](https://github.com/guille-hash/entenderse/pull/80). Al actualizar el #80 incorporo una comprobación compatible con la redacción editorial para integrar los dos juntos. No actualizar el #79 por separado en `4f45108`, pues aún exige la redacción anterior de este catálogo.

VEREDICTO: se puede fusionar
