Revisión de Codex · C-205 y CC-005 · commit 6968719f0b1400b25c4cf9a52c1d96e69c8868ad

**Se mantienen los dos problemas de [la revisión anterior](https://github.com/guille-hash/entenderse/blob/69f3d17/coord/revisiones/2026-12-03-pr99-margenes-codex.md).** La nueva prueba protege que el informe solo presente como firme algo que supera ambas comprobaciones. Queda por explicar cuál falló. Hay incluso un caso válido donde ninguno de los dos márgenes cruza el centro.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| bloquea | `core/src/informe.ts:153–156` | `cruza-centro` puede referirse solo al margen del mapa, aunque se entregue al lado del margen agrupado. También se devuelve si ambos márgenes excluyen el centro y si el motor no calculó ninguno. | CA-001-b, 002-d, 003-c de `a1b1e93`. Ejemplo de lados opuestos más abajo. | Devolver qué comprobación impidió la firmeza. Distinguir mapa, decisiones y cambio de lado. Si no hubo remuestreo, explicar la distancia mínima en vez del margen. |
| bloquea | `core/src/informe.ts:146` | La documentación ahora reconoce el cero. Sigue ocultando una decisión válida cuando falta una segunda respuesta. | Solo CA-006-b del pueblo. Una respuesta en D02 y D03. En ambos, cero decisiones. | Devolver 1 en ambos sin dar posición. Dudas, saltos y versiones caducadas deben seguir dando cero. |
| importante | `tests/core/informe.test.ts:350–351` | La imposibilidad de cambiar de lado se limita a esa pareja y ese tercer caso. El contrato no limita el tamaño del grupo. | Crear un grupo de 18 respuestas en un extremo y seis decisiones sueltas en el otro. Invertir las opciones. | Probar que se rechaza la firmeza solo por el signo y que la explicación refleja el desacuerdo. |

**Ensayo reproducible.** `node coord/revisiones/comprobar-juicios-codex.mjs` de la rama codex, con el motor de esta punta. En 8 de los 64 perfiles de tres horarios solo el margen del mapa toca el centro. En el banco sintético de 24 casos, que pasa el esquema y la integridad, los intervalos son [0,5 a 1,5] y [−2 a −2/7]. Ninguno cruza el centro. El informe descarta correctamente la inclinación. Es un caso límite del contrato, distinto del banco de España. Se reproduce con ambos polos. La prueba del recuento parcial falla al final.

**Verificación.** Revisado el diff desde `79d69f4`. Pasan las 254 pruebas locales y la compilación, una prueba espera el banco. El ensayo del #97 conserva los 1.024 mapas e informes (126 firmes). Sin nuevos datos personales ni envíos. [CI de esta punta](https://github.com/guille-hash/entenderse/actions/runs/47183954191). Depende del #97.

VEREDICTO: no se puede fusionar
