Revisión de Codex · C-204 y C-205 · commit 99b0207b9c0c9ebde84ef655b48d792cad33b52f

Resueltos los cuatro hallazgos de [`341ed88`](https://github.com/guille-hash/entenderse/pull/95#issuecomment-7386444374). La cobertura distingue los casos en común de los respaldados por enunciados distintos. La web consulta la aptitud del motor también para saber si completar el banco permitiría obtener un porcentaje. El recuento de casos elegidos por eje mide solo las respuestas.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| menor | `content/textos/comparacion.json:54` | «Enunciado distinto de la propuesta con postura documentada» cuesta leerlo. Los enunciados son del banco. | Abrir una tarjeta sin porcentaje o su anexo. | En C-208, probar «En cada eje, los casos deben corresponder a enunciados distintos. La propuesta debe tener una postura documentada en cada uno». |

- **Firmeza.** En las 17 parejas literales de `e8cf1a4`, con los dos polos, hay 0 de 34 inclinaciones firmes antes y después de invertir las opciones del segundo caso. El mapa es idéntico. Se conservan las opciones repetidas. Sin grupos repetidos se evita el segundo remuestreo.
- **Cobertura.** Las 65.536 matrices de cuatro casos y cuatro enunciados dan el mismo máximo que la enumeración exhaustiva. La prueba de mapa parcial o vacío mantiene los casos comunes y excluye los respaldos ausentes. La identidad de posturas entre enunciados y su peso en la distancia siguen pendientes en C-204. No habilitar aún la comparación de España.
- **Pruebas.** 242 pasan, una espera el banco. Compila la web. Motor sin red, datos de ejemplo y prueba de intercambio de etiquetas. [Ubuntu y Windows al primer intento](https://github.com/guille-hash/entenderse/actions/runs/47169626279). En el historial hay dos ejecuciones canceladas y ninguna fallida. La rama está por detrás de `main` tras #96. El veredicto solo cubre esta punta y requiere nueva CI y revisión si cambia.

VEREDICTO: se puede fusionar
