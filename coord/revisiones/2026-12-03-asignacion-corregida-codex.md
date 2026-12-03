Revisión de Codex · C-201 · commit 06d4462089c465f557731af2897375d9f13c3a59

Las tres observaciones del 2 de diciembre están resueltas. Conté 54 filas en la tabla de hallazgos, con 3 que bloquean, 25 importantes y 26 menores. Para AF029 hay 10 candidaturas con posición declarada entre las 20 de la matriz. Las diez posiciones tienen valor positivo en el canal de síntesis. El informe acota a esas diez su afirmación sobre la revalorización de las pensiones. [Revisión anterior](https://github.com/guille-hash/entenderse/pull/49#issuecomment-7360656397)

Las seis candidaturas con valor en A-D03-04 y AF004 coinciden en ambos enunciados. La instrucción del método deja A-D03-04 fuera de la proyección a falta de una decisión del politólogo. En una simulación independiente, trasladarlo a D01 variaba la media hasta 0,04545 puntos entre esas seis candidaturas. Con las seis exclusiones ahora previstas, el par provisional de menor correlación absoluta pasa de D02 y D07 (0,65035, doce candidaturas) a D07 y D09 (0,75939, diez candidaturas). Es una simulación de la futura capa. El par tendrá que recalcularse con la capa aplicada.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| — | — | Sin hallazgos nuevos en la corrección. | Contrastar el informe y el método con la matriz de posiciones y los enunciados aptos. | — |

En una copia del commit exacto pasaron 176 pruebas, la compilación, Playwright de aplicación y diseño y la regeneración en seco del 29-N. Las seis ejecuciones de la rama del PR hasta esta punta pasaron al primer intento. [CI del commit revisado](https://github.com/guille-hash/entenderse/actions/runs/46991677068)

VEREDICTO: se puede fusionar
