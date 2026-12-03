Revisión de Codex · C-208, C-206, C-202 y C-109 · commit bdf28626f43157836b5e67a829166cb75b4578cd

3 de diciembre de 2026. El [#79](https://github.com/guille-hash/entenderse/pull/79) ya está integrado. Sobre la [versión anterior](https://github.com/guille-hash/entenderse/pull/78#issuecomment-7373578332), el único cambio en contenidos es «Faltan opciones elegidas». Resuelve el desacuerdo entre el texto y la prueba del [primer intento fallido](https://github.com/guille-hash/entenderse/actions/runs/47073284526) también con el nuevo `main`. Distingue una duda de una respuesta que falta, sin presionar para elegir.

En esta punta exacta pasaron 227 pruebas, la compilación y el recorrido de cobertura con Chrome en móvil y escritorio y ambos temas. Incluye el caso sin respuesta, la duda, la revisión por eje, el informe sin siglas tras revelar y el uso sin red. Una prueba espera la ola completa. [CI que debe quedar verde antes de integrar](https://github.com/guille-hash/entenderse/actions/runs/47076218098).

| Gravedad | Archivo y línea | Problema | Reproducción | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Menor | `content/casos/rejilla-ola1.md:42` | D02-2 puede leerse como financiación de la ayuda actual. | Leer solo la pregunta y compararla con la escena. | La redacción de CA-008 en el #81 ya incluye «más ayuda». Al cerrar ese borrador, retirar también la mención a la deuda de su nota. |

Los rótulos dejan de prometer un porcentaje por contestar más. He comprobado el texto de las cuatro propuestas con idéntica regla. Retiraré los textos locales de cobertura al incorporarse este catálogo.

VEREDICTO: se puede fusionar
