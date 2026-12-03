Revisión de Codex · C-204, C-205 y CC-005 · commit 96581ce40843f236dec46c89a55a231a852cddc4

[PR #107](https://github.com/guille-hash/entenderse/pull/107) sobre `f2ecaa0`. Incluye toda la punta revisada del #99 (`4867fa0`) y deja fuera el banco pendiente del #81. Se puede integrar este commit directamente con ambos dictámenes mientras la base no cambie.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| menor | `content/textos/recorrido.json:438` y `comparacion.json:54` | Se ve cuántos ejes llegan al mínimo, pero con tres casos en cada tema cuesta identificar qué eje falla. | Dar a EN008 y EN009 de ALFA la misma cita en F-0001. Hay nueve casos y dos ejes suficientes. | En C-204 y X-205, dar el recuento por eje de los casos con respaldo distinto. Mostrarlo sin desvelar la propuesta. |
| menor | `content/textos/glosario.json:4,71` | El glosario cambia sin subir su versión tras separar #106. | Comparar `meta.version` con la base. | Al integrar ambos cambios, conservar la versión nueva y la frase de la cita única. |

**Pantalla e impresión.** Probé tres versiones del pueblo en Chrome. Sin cambios, tres propuestas de cuatro tienen porcentaje. Con la cita repetida en ALFA, dos. Con esa cita en las tres, ninguna. Para EN009 varié los espacios, el salto de línea y el acento Unicode. En los tres recorridos sin conexión se explica que una misma cita de la misma fuente cuenta una vez. La frase figura en cada ficha sin porcentaje y en la introducción cuando procede. El caso de nueve respuestas indica dos ejes de tres. A 320 px con la letra al 200 % no hay desbordamiento. Tras revelar las siglas en pantalla generé tres A4 etiquetados de cuatro páginas. En la tercera aparecen las cuatro fichas completas sin identidades ni citas de fuentes. Revisadas las doce páginas renderizadas.

**Método.** El cálculo deduplica las anclas y la integridad rechaza las repetidas. Duplicar cualquiera de las tres anclas en el caso de prueba conserva el valor 1/2. Con `node coord/revisiones/cobertura-borrador-codex.mjs a1b1e93 96581ce`, cambian 21 de 265 conjuntos de respaldos en la referencia y 27 de 329 en las 20 listas. Ningún valor cambia. Se conservan los resultados al permutar etiquetas y al invertir los polos. En D04, D06 y D07 llegan al mínimo 4, 4 y 0 listas de la referencia. Ninguna de las 13 recibe porcentaje. La regla de la cita única afecta a la cobertura y al peso dentro de un caso. Quedan para C-204 las paráfrasis y el peso entre varios casos en la distancia.

Pasaron 265 pruebas locales, el ensayo de los juicios del #99 y la compilación. Una prueba espera el banco. [CI](https://github.com/guille-hash/entenderse/actions/runs/47214894469) verde en los dos sistemas al primer intento. Sin red nueva, secretos ni activación de España.

VEREDICTO: se puede fusionar
