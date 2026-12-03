# Simulaciones de la donación

Scripts que sostienen las cifras marcadas como «cálculo propio» en `spec/datos-publicos.md` y en su investigación (`fuentes/investigacion/`).

- **Origen:** los escribieron el 1-dic-2026 los subagentes que hicieron la investigación y la especificación.
- **Copia:** se trajeron al repo ese mismo día, con el OK de Guille (D-024), sin cambios. Los originales tenían finales de línea LF y Git los guarda igual, así que cada SHA-256 vale para el original, para el blob de Git y para la copia de trabajo, que `.gitattributes` también deja en LF.

| Script | Qué calcula | SHA-256 del original |
| --- | --- | --- |
| `ldp_calc.py` | Respuesta aleatorizada k-RR: varianza, error típico según n y ε, comparación con OUE y OLH, y amplificación por barajado | `1ec8c832d9ca3d32a94bb66101ce42ebd1bb9c9e84a3a932951059b9ec722823` |
| `profile_attack.py` | Ataque al perfil: con qué frecuencia se acierta el lado de cada eje si alguien vincula un registro a una persona, según ε | `25d877bfbe15bd06a69ad1428394c9fc6b2e7a793c60a27df6ff207303fe4747` |
| `calc_spec.py` | Cifras de la especificación: tamaños de muestra, umbrales y calendario electoral de 2027 | `386b04daa7ff4e109d4bab2cdce430354162bc55f4f9cd3ab55eac6615c89bbc` |
| `calc_modos.py` | Donantes necesarios por grupo según el modo de envío y la ponderación | `238b2e8a9b31251bca57dacdde71e8ef3ee83a77c710f8d52b899d988bc7c14b` |

**Cómo se ejecutan:** `python stats/simulaciones/<script>.py`, con Python 3 y numpy.

**Comprobación del 1-dic-2026,** con Python 3.13 y numpy 2.5.1:
- los cuatro scripts terminan sin errores y reproducen las cifras de la especificación;
- con ε = 2 por respuesta, se acierta el lado del eje el 95 % de las veces si se vincula un registro;
- `calc_spec.py` cuenta la campaña de mayo de 2027 desde el día del decreto (6-may), mientras que la especificación usa el 7-may (art. 51 LOREG).

## Otros cálculos del método

| Script | Qué calcula | Dónde se usa |
| --- | --- | --- |
| `ejes-resumen-2d.mjs` | Posición de cada candidatura por eje con las posiciones declaradas del 29-N, cobertura por eje y correlación entre ejes (C-201) | `spec/metodo.md` §7 |

**Cómo se ejecuta:** `node stats/simulaciones/ejes-resumen-2d.mjs`, con Node 24 y sin dependencias. Lee `data/` y no usa azar ni red.
