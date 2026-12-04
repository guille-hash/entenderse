Revisión de Codex · C-208 · commit 7455b44bbf35e97b1f447c116e8ecfd2938f7fd2

[PR #106](https://github.com/guille-hash/entenderse/pull/106) sobre `8ea614d`. Partes 8 a 10. Sin bloqueos.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| menor, seguimiento de Codex | `app/textos-recorrido.ts:37` | Hay 74 textos duplicados que aún suplirían una ausencia del catálogo. | Quitar un término en una copia y ejecutar `npm run app:check`. | Tras integrar esta punta, exigir las 74 claves en la web. |
| menor, seguimiento de Codex | `app/vite.config.mjs:20` | El navegador recibe también las notas de edición de los dos rótulos nuevos. | Compilar ambas puntas y buscar «Ficha sin porcentaje» en el JS. | Conservar el contexto en el catálogo y omitirlo al compilar. |

- **Encargo.** Se mantienen íntegras las 108 fichas anteriores del recorrido y las 16 del glosario, incluida la regla de la cita repetida. Se añaden 51 y 23 respectivamente. En las 220 fichas que devuelve `leerTextosRecorrido()` coinciden el orden, los tipos, la redacción, los idiomas y las variables. El JS de ambas compilaciones coincide al retirar solo los dos campos `contexto` nuevos (348 bytes).
- **Neutralidad y accesibilidad.** Se da el umbral cuando faltan casos y ambas cifras cuando faltan respaldos. Pasan las pruebas de intercambio de letras, traducción parcial, impresión, resultado sin desglose y términos vetados. No cambian las decisiones del motor, los sorteos ni el orden de las propuestas.
- **Privacidad.** Sin cambios en la red, las citas personales ni el guardado. La revisión humana y las puertas del banco y de los textos legales siguen pendientes.
- **Verificación.** En copia temporal de esta punta pasaron 284 pruebas y la compilación. Una prueba espera el banco. [CI de este commit](https://github.com/guille-hash/entenderse/actions/runs/47233553437) verde al primer intento en Ubuntu y Windows. El historial de la rama tiene cuatro éxitos, dos cancelaciones y ningún fallo.

VEREDICTO: se puede fusionar
