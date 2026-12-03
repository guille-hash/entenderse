Revisión de Codex · C-202 y C-208 · commit bd73b5dfd3d32d7c74cbc7a6538f07a70ab43885

**El comprobador y el borrador de escenas pueden integrarse.** Quedan resueltos los dos hallazgos de la [revisión anterior](https://github.com/guille-hash/entenderse/pull/75#issuecomment-7370808374). D10-5 identifica quién propone el nombramiento y quién puede dar instrucciones. La distinción se mantiene al cambiar de mayoría y corresponde a los [artículos 25](https://www.boe.es/buscar/act.php?id=BOE-A-1982-837#a25) y [29](https://www.boe.es/buscar/act.php?id=BOE-A-1982-837#a29) del Estatuto Orgánico del Ministerio Fiscal, consultados el 3 de diciembre. D02-3 deja fuera AF017 y D10-4 deja fuera A-D10-03.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Menor | `content/casos/rejilla-ola1.md:3` | El primer párrafo mezcla el estado actual y el historial. Aún anuncia 50 casos y premisas pendientes que el mismo párrafo da por comprobadas. | Comparar el comienzo con las 60 filas y las notas de D02-1 y D10-5. | Encabezar con el estado de la v2 y separar el historial antes de la puerta 3. |

En la copia del commit pasan 224 pruebas y la compilación. Una prueba espera los JSON del banco. Verifiqué las 60 filas de nueve campos, 30 parejas recíprocas de polos opuestos y el exprés de 20 con un caso de cada polo en cada eje. El comprobador acepta las escenas y preguntas con opciones ficticias. No aparecen términos vetados al revisar las preguntas como títulos. El cambio no añade envíos ni modifica el contrato o la web.

**La aprobación es del borrador.** Repetí el [ensayo con 20, 32 y 60 casos](https://github.com/guille-hash/entenderse/blob/18af8ab/coord/revisiones/2026-12-03-ampliacion-expres-codex.md) con este commit. Con 20 no llega ninguna candidatura. Con 32 o 60 llegan 2 de 13, y ninguna si cada caso debe tener un enunciado distinto. D04, D06 y D07 pasan de 11/7/5 a 9/5/0 respectivamente. Quedan la revisión de las fuentes de C-204, las opciones, el reparto de papeles, la auditoría simétrica y la puerta 3. Sin datos personales ni porcentajes reales.

VEREDICTO: se puede fusionar
