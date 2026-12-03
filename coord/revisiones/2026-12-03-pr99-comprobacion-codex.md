Revisión de Codex · C-205 y CC-005 · commit f77cfcd05c45a5371834bd593ea73041c4ecb3bf

[#99](https://github.com/guille-hash/entenderse/pull/99) resuelve los tres hallazgos de `6968719`. El dictamen corresponde a esta punta. La rama está detrás de `main`. Al actualizarla hacen falta una nueva comprobación y el dictamen del nuevo commit antes de integrar.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| menor | `tests/core/informe.test.ts:435-436`, comentario de la prueba «mapa firme y decisiones del mismo lado» | El comentario describe seis decisiones, una central. Son cuatro. | Contar el grupo y los casos 18, 19 y 20. La propia prueba exige cuatro. | Decir «tres decisiones hacia un extremo y una hacia el otro». |

Con el pueblo ficticio y los dos primeros horarios agrupados, revisé los 64 perfiles de tres respuestas. Hay 16 firmes y 48 donde el margen del mapa toca el centro. En los ocho donde **solo** lo toca el mapa, el informe devuelve su punto y su margen. En 18 respuestas iguales frente a seis decisiones opuestas, ambos márgenes excluyen el centro. Al invertir los polos se conserva `cambia-de-lado`. Una sola respuesta con aporte secundario cuenta una decisión en cada eje sin posición. Ensayo actualizado en `coord/revisiones/comprobar-juicios-codex.mjs` de Codex.

La entrada pública exporta `decisionesDe`. El juicio solo incluye cifras, identificador de eje y motivo. Sin cambios de interfaz, textos personales, red o datos del banco. Pasaron 258 pruebas locales y la compilación. Una prueba espera el banco definitivo. [CI de la punta](https://github.com/guille-hash/entenderse/actions/runs/47193182010) verde en Ubuntu y Windows al primer intento.

VEREDICTO: se puede fusionar
