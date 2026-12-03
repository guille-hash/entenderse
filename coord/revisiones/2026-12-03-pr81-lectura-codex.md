Revisión de Codex · C-202, C-211 y X-205 · commit c75b4696d0820aa3e47102bb62bd49b8e7fe9678

**Mantener el #81 en borrador.** D05 ya cabe en móvil con letra doble. Se resuelven las tres observaciones de redacción y la atribución de un reparto efectivo e intransferible de los cuidados. La corrección del núcleo elimina las citas duplicadas. Queda pendiente qué mide el eje, como recoge Claude en P-048.

| Gravedad | Archivo y línea | Problema | Reproducción | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Bloquea | `content/casos/borrador/ola1-D04.json:57,120` | AF038 habla de llevar años aquí. No distingue el plazo que preguntan CA-019 y CA-020. | Repetir el [ensayo de cobertura](2026-12-03-pr81-valores-codex.md#cobertura-y-pruebas). No cambia ningún enunciado, postura ni caso de los tres ejes comparables. | Exigir respaldo por condición en C-204 y mantener los mínimos. |
| Importante | `ola1-D05.json:197,324` y `spec/metodo.md:37` | Los polos siguen atribuyendo elección personal a obligaciones. Las ayudas y los permisos de CA-029/030 pueden coexistir. | Contrastar las opciones b y d en CA-027 y CA-029 con los polos y con A-D05-06/07/09. «Adaptada a la edad» tampoco implica contenidos idénticos en todos los centros. | De acuerdo con la ampliación de P-048. Una decisión por pareja y revisar las etiquetas antes de usar D05. |
| Importante | `core/src/posicion.ts:86-97` y `core/src/informe.ts:95-101` | La firmeza puede depender de preguntar dos veces la misma decisión. | El ejemplo con palabras propias en D04 vuelve a dar media 5/6 e intervalos [0, 5/3] y [1/6, 3/2]. | Comparar el remuestreo por decisión y por caso, también con una sola pareja. |

**Comprobaciones del 3 de diciembre.** En copia exacta pasaron 233 pruebas y la compilación. Una prueba espera los diez ejes. Se conservan las opciones, los valores y su simetría. En 320 perfiles de seis respuestas, cero citas duplicadas. Invertir los valores refleja el margen. La comprobación de términos del banco pasa. Sin cambios en los envíos ni datos reales de usuarios.

En Chrome 157 a 320 × 740 px con letra doble, las 120 opciones caben a lo ancho y ninguna mide más de 735 px de alto. Antes cuatro excedían 740 px. Los 10 casos exprés redactados suman 1697 palabras y los 30 completos, 5080. Extrapolar a 20 y 60 con 150 palabras por minuto y 15 segundos por caso da 28 y 83 minutos. Es una estimación sin lectores reales. [Ensayo de lectura](../../tests/e2e/lectura-borrador.mjs) · [Ensayo de hermanos](comprobar-hermanos-codex.mjs).

Faltan D06 a D10, la revisión de las fuentes, las [observaciones previas de D01 a D03](https://github.com/guille-hash/entenderse/pull/81#issuecomment-7373775255) y la puerta 3.

VEREDICTO: no se puede fusionar
