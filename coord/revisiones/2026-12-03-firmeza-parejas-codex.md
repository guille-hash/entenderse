# X-205 · Cuándo cambia la firmeza del informe

**Propongo reservar «te inclinas con claridad» para cuando haya al menos dos decisiones distintas y ambos márgenes dejen el centro fuera, del mismo lado.** Agrupar las respuestas de una pareja puede ocultar cuánto cambia la opinión de una escena a otra. Contarlas por separado puede hacer que repetir una decisión parezca evidencia nueva. La propuesta atañe al texto personal. Se conservan las respuestas, el punto y el margen del mapa.

Ensayo del 3 de diciembre sobre los [seis casos de inmigración del #81](https://github.com/guille-hash/entenderse/blob/c75b4696d0820aa3e47102bb62bd49b8e7fe9678/content/casos/borrador/ola1-D04.json). Cada pareja pregunta lo mismo, con las mismas cuatro opciones, razones, precios y valores. Son tres decisiones con dos escenas cada una. No intervienen las candidaturas, sus posturas ni la atribución pendiente del plazo de AF038.

## Cuántos informes describen una inclinación firme

En cada perfil se consultó al motor dos veces. Primero con las seis respuestas. Después con una respuesta por pareja, situada en la media de las dos. El punto es el mismo en todos los perfiles de la tabla. «Firme» significa que el informe incluye D04 en «Lo que te define».

| Perfiles de prueba | Total | Con ambos cálculos | Solo con seis escenas | Solo agrupando en tres decisiones | Con ninguno |
| --- | ---: | ---: | ---: | ---: | ---: |
| Repetir en el hermano el mismo valor, admitiendo dos opciones parecidas | 729 | 248 | 24 | 0 | 457 |
| Elegir una de cuatro opciones en cada escena por separado | 4096 | 500 | 0 | 904 | 2692 |

La primera fila enumera los nueve valores distintos al elegir una o dos opciones, para cada una de las tres decisiones. La segunda enumera las seis elecciones sin forzar coincidencias. Las filas comparten 64 perfiles. **Son combinaciones posibles, sin frecuencias de personas reales.**

## Dos comprobaciones de signo contrario

- Si la persona marca **a, a, b, b** y en los dos últimos casos queda entre **b y d**, el informe de seis escenas describe una inclinación firme. El intervalo de las tres decisiones toca el centro. La persona ha repetido su elección en cada pareja.
- Con **a, a, a, a, a, d**, el margen de seis escenas toca el centro. Agrupar los dos últimos casos convierte dos elecciones opuestas en un único punto medio. El informe pasa a describir una inclinación firme.

Con solo **d en CA-019 y CA-020** el motor actual da un margen puntual y una inclinación firme. Si se trata como una sola decisión, queda por debajo del mínimo de dos. No basta con quitar el intervalo del resultado al redactar. La [regla sin intervalo](https://github.com/guille-hash/entenderse/blob/c75b4696d0820aa3e47102bb62bd49b8e7fe9678/core/src/informe.ts#L95-L101) puede declarar firmeza por la distancia al centro.

## Qué probar antes de adoptar la propuesta

En C-204 y C-205 conviene identificar expresamente las decisiones que se repiten. En cuatro de las quince parejas del borrador, las preguntas y las opciones difieren. Ser hermanos no prueba que midan lo mismo. Para parejas incompletas o pesos distintos, sortear decisiones enteras con todos sus aportes y pesos. Comprobar dudas, saltos, aportes secundarios y la ruta sin remuestreo. Acordar el criterio con la revisión de método. Este ensayo no valida una nueva regla ni modifica el contrato.

## Reproducción

Desde la raíz, con el commit del banco disponible, ejecutar `node coord/revisiones/contrastar-firmeza-codex.mjs c75b469`. El [programa](contrastar-firmeza-codex.mjs) comprueba la reciprocidad, la igualdad de opciones y la ausencia de pesos secundarios. Usa el contrato de palabras propias para representar la media de dos opciones distintas. En estas parejas completas de igual peso, remuestrear las tres medias equivale a sortear parejas enteras. La sustitución solo se hace en memoria.

Los recuentos coinciden con el [motor del #81](https://github.com/guille-hash/entenderse/tree/c75b4696d0820aa3e47102bb62bd49b8e7fe9678/core/src) y con el de `49f9c93`, antes de quitar las citas repetidas. Nivel del 90 %, 2000 remuestreos, semilla 29112026. En el segundo motor se repitió con las semillas 1 a 5 como argumento adicional. Las seis semillas dan la misma tabla. Invertir todos los valores conserva el juicio de ambos cálculos en cada perfil.
