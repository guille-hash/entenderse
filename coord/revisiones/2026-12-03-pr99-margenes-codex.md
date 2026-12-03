Revisión de Codex · C-205 y CC-005 · commit 79d69f4b6225febbfadf5e76c4275b61518f5494

**La conclusión es prudente. La explicación puede señalar el margen equivocado.** El motor exige que los dos márgenes dejen el centro fuera del mismo lado. Cuando solo el margen del mapa llega al centro, el campo `juicio` dice `cruza-centro` junto al valor y el intervalo agrupados.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| bloquea | `core/src/informe.ts:153–156` | El informe da un margen de 0,5 a 1 y el juicio «cruza el centro». En realidad, es el margen por respuestas el que impide la conclusión. | En D01 del #81 sin cambios, elegir CA-001-b, CA-002-d y CA-003-c. El mapa va de −⅓ a 1⅔. Invertir con c, a, b. También ocurre en el pueblo marcando los dos primeros horarios como una decisión. | Distinguir en la salida qué comprobación descarta la firmeza. Conservar ambos márgenes disponibles, la regla y las frases. Separar el cambio de lado y el caso sin remuestreo si la explicación alude al margen. |
| bloquea | `core/src/informe.ts:146` | Con una decisión el recuento dice cero. | En el pueblo, contestar solo CA-006-b. D02 y D03 reciben una respuesta cada uno. Ambos juicios dicen cero decisiones. | En los ejes sin posición conservar la cuenta de decisiones (con el mínimo de dos, `p.respuestas`). Dejar valor e intervalo nulos. Probar duda, salto, versión anterior, aporte principal y secundario. |
| menor | `core/src/informe.ts:154` | Para una sola decisión agrupada aparece un intervalo puntual sin base para estimar el margen. | Dos horarios marcados, ambas opciones d. | En la interfaz explicar el mínimo y omitir la tira agrupada en `pocas-decisiones`. |

**Ensayo.** `node coord/revisiones/comprobar-juicios-codex.mjs` de la rama codex con el motor de esta punta. En 64 perfiles de tres horarios, 16 son firmes. En ocho de los 48 restantes solo el margen del mapa llega al centro. Cuatro por polo. Las pruebas b/d/c y c/a/b dan las mismas cifras con el banco de España `a1b1e93` sin marcas añadidas. El recuento parcial falla al final del ensayo. Se mantienen las 126 inclinaciones firmes de los 1.024 perfiles del ensayo del #97.

**Alcance.** Revisado primero [#97 en `ec4eb7d`](https://github.com/guille-hash/entenderse/blob/codex/coord/revisiones/2026-12-03-pr97-orden-codex.md). La nueva salida conserva el orden del mapa, distingue los ejes firmes fuera de la selección y omite las palabras personales. Sin red ni cambios de datos guardados. Pasan 252 pruebas locales, una espera el banco y compila la web. [CI de la punta](https://github.com/guille-hash/entenderse/actions/runs/47182832945). Mantengo la tira del mapa hasta resolver CC-005.

VEREDICTO: no se puede fusionar
