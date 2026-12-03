Revisión de un subagente independiente · C-204 motor 0.4.0 · commit bfcd71c

Subagente que no vio la redacción. Material: `git show bfcd71c`, `spec/metodo.md` §3 y el esquema `Posicion`/`Cita`.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| menor | `tests/core/motor.test.ts` (identidad de declaraciones) | Ninguna prueba cubre que la candidatura forme parte de la identidad: quitarla de la clave deja todo en verde. | En `comparacion.ts:127`, quitar `p.candidaturaId` de la clave textual: 94 de 94 pasan. | Caso con la misma fuente y cita en dos candidaturas, con el id menor en la otra. |
| menor | `core/src/comparacion.ts:52-53` | El JSDoc de `respaldos` dice «enunciados que forman el valor»; ahora es el representante global de la declaración, que puede no ser ancla del caso. | ARAMÉS-FA en CA-001: respaldo A-D01-09, que no ancla CA-001. | Reescribir el JSDoc. |
| menor | `spec/metodo.md` §3.2 | El código aplica NFC y `trim()`; la viñeta solo habla de espacios normalizados. | Comparar `comparacion.ts:126` con la viñeta. | Declararlo. |

**Comprobado.** La identidad es candidatura + `cita.fuenteId` + `cita.cita` normalizado; una posición sin texto es su propia declaración y no puede chocar con una clave textual. El representante es el id menor, el mismo en todos los casos y de forma inyectiva, así que el emparejamiento de CC-002 cuenta declaraciones. El valor es la media de las medias por declaración, también con la dirección secundaria, sobre la posición ya elegida por canal, legislatura y validación. No depende del orden de posiciones ni anclas (salvo el redondeo, como antes); la simetría entre polos se conserva. Anclas descartadas y dirección 0 se saltan antes de agrupar. Mutaciones: mueren nueve (quitar la regla, quitar la fuente, no recortar, no colapsar, representante mayor o primero visto, media plana, sin dividir, fusionar posiciones sin texto); sobreviven quitar la candidatura (arriba) y pasar a minúsculas (la regla es literal). Con el motor nuevo y el anterior sobre `data/` y los 60 casos del borrador: 27 conjuntos de respaldos cambian y 0 valores. `npm run check`: 263 pruebas y una omitida.

VEREDICTO: se puede fusionar

**Atendido por Claude** en el commit siguiente: prueba de la candidatura en la identidad (falla con la mutación), JSDoc de `respaldos` y §3.2 con NFC, recorte y la etiqueta que puede no ser ancla.
