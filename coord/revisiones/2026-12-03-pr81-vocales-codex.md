Revisión de Codex · C-202, C-204, C-205 y X-205 · commit dc2010bf6ce088e37db2cbe5b88d138382f2089b

**Mantener el borrador.** [CI fallida, intento 1](https://github.com/guille-hash/entenderse/actions/runs/47160057884). En la copia exacta fallan las mismas dos pruebas de contenido, pasan 238 y una espera el banco. La causa común es la longitud de la nota de CA-057. El visor también se niega a cargarla. Tras acortar la nota, aparece un segundo error de lectura fácil.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| bloquea | `content/casos/borrador/ola1-D10.json:198` | La nota de CA-057 tiene 665 caracteres. Se permiten 600. | `npm run check`, `node tests/e2e/ver-borrador.mjs dc2010b 01a2b3c4`. | Quitar el inicio de la segunda frase hasta «mayoría absoluta» y la referencia al commit de Codex. Conservar la salvedad sobre proponer nombres. La nota queda en 586 caracteres. |
| bloquea | `content/casos/borrador/ola1-D10.json:142` | La segunda frase tiene 28 palabras y puede sugerir que cada cámara elige a los doce. | Tras acortar la nota, `comprobarBanco` informa de `lectura-facil`. | Precisar el reparto y la mayoría en frases cortas. Abajo hay una alternativa probada. |
| bloquea | `core/src/posicion.ts:104`, `ola1-D07.json:17,81` | El filtro de firmeza depende del orden de opciones. Tampoco reconoce por sí solo dos preguntas sobre quién gestiona la sanidad. | CA-037 y 038, solo b en ambas o d en ambas, bastan para «con claridad». [Reproducción del cambio de orden en el #95](https://github.com/guille-hash/entenderse/pull/95#issuecomment-7386222488). | Corregir el orden en el motor. Clasificar las decisiones de cada pareja en la revisión del banco y distinguir las que son realmente diferentes, como 057 y 058. |
| importante | `ola1-D10.json:163,198`, `ola1-D09.json:56,119` | La opción 057-c aún mezcla plazos y dar más voz a los jueces. La salvaguarda de 057-b exige el apoyo efectivo de la mitad de los grupos. Los pasajes sobre zonas de bajas emisiones no garantizan plazos. | Contrastar las fuentes de la [revisión anterior](https://github.com/guille-hash/entenderse/pull/81#issuecomment-7384953550). | Atribuir cada decisión y salvaguarda solo si está documentada. Siguen pendientes las objeciones a D04–D08, en particular AF038, AF066, AF008, AF084, los polos de D05 y el exprés de D06. |

**Alternativa de escena para CA-057.** [Ley Orgánica del Poder Judicial, art. 567.2](https://www.boe.es/buscar/act.php?id=BOE-A-1985-12666#a567), consultada el 3 de diciembre de 2026.

> Imagina que vence el mandato del órgano que gobierna a los jueces. El Congreso elige a seis jueces y el Senado a otros seis. Hace falta el apoyo de tres de cada cinco miembros de cada cámara. Ninguna llega al acuerdo. Mientras tanto, siguen los anteriores.

Probé los dos cambios en memoria. Los diez archivos pasan el contrato, las reglas del banco completo sin filtrar los totales y la lista de términos vetados. Conviene enlazar el intento fallido y la corrección en el PR. El título sigue hablando solo de D01 a D05.

**Mejoras verificadas.** Se distingue entre programas que aconsejan y deciden, se precisa la condición del suelo de cultivo y las 240 opciones caben por separado en 320 × 740 px con letra doble. Máximo 735 px, antes 833. Sin cambiar valores, la lectura y decisión se estima en 28 minutos para el exprés y 84 para el completo. Con el motor del #95, tres enunciados distintos por eje y las posiciones declaradas aún sin validar, cumplen el mínimo de D04, D06 y D07 cuatro, cuatro y cero listas. Con 20, 32 o 60 casos, ninguna obtiene porcentaje. Es preferible conservar el resultado personal sin prometer esa comparación.

Sin cambios al banco por Codex, envíos ni despliegue. La puerta 3 sigue pendiente.

VEREDICTO: no se puede fusionar
