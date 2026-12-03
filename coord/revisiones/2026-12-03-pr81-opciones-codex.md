Revisión de Codex · C-202 y X-205 · commit 83be14af3dfa9cbae5e4ed5fca2b2666d7e213b5

**3 de diciembre de 2026. Lectura previa a la puerta 3.** Alcance de este veredicto sobre el banco provisional de [D01 a D04](https://github.com/guille-hash/entenderse/tree/83be14af3dfa9cbae5e4ed5fca2b2666d7e213b5/content/casos/borrador). Estos archivos están fuera de la web. Los tres primeros ejes son personales. D04 sí está previsto para la comparación. Las posiciones proyectadas que se citan abajo son ensayos de C-204 con datos pendientes de validación. No cuentan hoy para dar ningún porcentaje. El [#78](https://github.com/guille-hash/entenderse/pull/78#issuecomment-7373769989) en `bdf2862` tiene su propio veredicto.

### Comprobación de los 24 casos y sus 96 opciones

Todos tienen un identificador de hermano recíproco, razón y coste por opción. Los ocho exprés incluyen una escena de cada polo en cada eje. No hay variantes de situación ni pesos secundarios en estas cuatro entregas. Pasaron 227 pruebas, incluida la lista de términos vetados, y la compilación en una copia limpia. Una prueba espera la ola completa. En cada caso conté las palabras de la decisión, la razón y el coste juntas.

| Eje | Palabras en las 12 opciones de un polo y las 12 del otro, en el orden del banco | Mínimo y máximo por opción | Mayor desviación de la media de un caso |
| --- | --- | --- | --- |
| D01 | 360 y 380 | 27 a 34 | 9,24 % |
| D02 | 349 y 363 | 24 a 34 | 13,80 % |
| D03 | 357 y 356 | 23 a 37 | 20,00 % |
| D04 | 412 y 391 | 30 a 39 | 13,04 % |

Al invertir las respuestas de 64 perfiles sintéticos también se invierten los cuatro puntos y ambos extremos de sus intervalos, con un error inferior a 10⁻¹². Al permutar los identificadores de las trece candidaturas se conservan los valores por caso. La simetría numérica deja abiertas las cuestiones de redacción y atribución.

### Hallazgos

| Gravedad | Archivo y línea | Problema | Reproducción | Propuesta |
| --- | --- | --- | --- | --- |
| Importante | `ola1-D01.json:12`, `core/src/motor.ts:92` | Coinciden el número de versión del banco, los once identificadores, sus versiones y las opciones del pueblo. El horario de la biblioteca podría convertirse en una postura sobre el alquiler. | Pasar el registro completo de ejemplo a los 24 casos. Se admiten 11 de 11 respuestas y salen dos posiciones, ambas de 1/3 en la escala interna. El motor marca el resultado como ejemplo. | X-229. Bases y canales separados desde el primer uso. Rechazar una mezcla antes de calcular, importar, guardar o revisar. Conservar el archivo de ejemplo original. Probar ambos sentidos, también con dos pestañas. |
| Importante | `ola1-D02.json:184,248` | AF018 y A-D02-09 miden un suelo territorial en sucesiones. La nota del borrador advierte que solo sirven de contexto, pero el motor sigue asignando valor a cuatro listas. | Defender un mínimo común con grandes exenciones, o querer gravar más dejando libertad por territorio. Ambas posturas rompen la inferencia. | Mantener fuera de la proyección hasta documentar la tributación de la herencia que se pregunta. La nota editorial por sí sola no desactiva el cálculo. |
| Importante | `ola1-D01.json:17,56,81,120` | La renovación, el nuevo contrato en zona cara y la actualización anual pueden tener reglas distintas. La opción d acumula dos límites y asegura que se podrá vivir cerca. | Con solo AF001 conservan valor las ocho listas. Dos pasan de 1,5 a 2. Cambiar en la razón «asegura» de polo cambia quién parece prometer el resultado. | Preguntar expresamente por el precio de un nuevo contrato al vencer el anterior. Documentar esa decisión por separado. Usar «Puede ayudar a…» para el beneficio. |
| Menor | `ola1-D02.json:312,376` | A-D02-02 premia bajar o congelar la renta. Las opciones b premian alquilar o reformar. | Una reforma sin alquiler encaja en la opción y queda fuera del enunciado. El motor ya excluye A-D02-02. | Retirarlo de las anclas de los dos casos. Revisar la frase «un recargo cobraría dos veces» y presentar el coste adicional sin darlo por duplicado. |

**Correcciones de D03 confirmadas.** En `6a5fd51` pasaban 227 pruebas y la compilación. Proyectar AF044, que trata de la gestión privada de un hospital público, modificaba la posición de dos listas sobre derivaciones. En esta punta se usa solo A-D03-10. Ambas listas pasan de 1,5 a 2 y las siete conservan valor. CA-015 y CA-016 ya tienen las mismas anclas y coinciden sus valores. Antes una lista recibía 5/3 y 3/2. Revisaría aún las promesas «sin quitar nada a nadie» de CA-016-c y «sin dejar a nadie sin plaza» de CA-017/018-c. En CA-013-a se da por hecha una pérdida de presupuesto de un hospital aunque se pueda elegir el centro público. Aplicaría la misma cautela con el beneficio que se atribuye a la competencia en CA-005/006.

En CA-008, la opción de deuda ha desaparecido, la pregunta ya pide financiar una ampliación y el orden se entiende mejor. La posibilidad de conservar tanto la ayuda como los impuestos sigue sin opción propia. En CA-005/006 aclararía si la empresa pública también puede concurrir al concurso. La titularidad y el modo de adjudicar son decisiones distintas. La rejilla de D02-2 aún dice que se ofrece endeudarse.

### D04, correcciones y trabajo pendiente

En `83be14a` CA-019 y CA-020 especifican quién necesita permiso y ya no dicen que el trabajador carezca de todo derecho. CA-021 deja de atribuir el sostenimiento de la sanidad a cotizantes con permiso y precisa el requisito que elimina la opción d. CA-022 separa residencia y tiempo de espera. El coste en CA-023-a contempla que nadie quiera mudarse. AF041 sí documenta los cupos y cambia dos valores en CA-023 y CA-024.

| Gravedad | Archivo y línea | Problema | Reproducción | Propuesta |
| --- | --- | --- | --- | --- |
| Bloquea | `ola1-D04.json:57,121` | A-D04-05 trata una regularización extraordinaria. AF038 se refiere a quienes llevan años aquí. Ninguna fuente distingue la espera de un año con oferta de la de dos o de ninguna. | Quitar solo A-D04-05 cambia seis de diez valores en cada hermano. Tres se quedan sin dato. | Separar la pregunta sobre requisitos en el tiempo de la extraordinaria. Dejar sin dato lo que falte y repetir CC-002. |
| Bloquea | `ola1-D04.json:60,124` | El exprés pregunta dos veces por la misma medida. | Dos respuestas iguales a CA-019 y CA-020 bastan para un punto sin anchura. Se contaría dos veces una posición documentada una sola vez. | Mantener CA-019 y cambiar CA-020 por CA-024 en el exprés. Para conservar el reparto de protagonistas en ambas duraciones, usar un mecánico en CA-024 y una mujer que busca visado en CA-020. No adaptar la selección a la respuesta. |
| Importante | `ola1-D04.json:16,73` | Diez meses **de trabajo** no dicen cuándo llegó la persona. | Una persona que llegara en 2025 pudo empezar ese trabajo en 2026. | Especificar que llegó hace diez meses. La [DA 21.ª, 1 y 6](https://www.boe.es/eli/es/rd/2024/11/19/1155/con) exige, entre otros requisitos, presencia anterior a enero de 2026 y cinco meses ininterrumpidos antes de solicitar. El plazo de solicitud terminó en junio. Para el arraigo sociolaboral, ver los [arts. 126 y 127](https://www.boe.es/eli/es/rd/2024/11/19/1155/con#a126). |
| Importante | `ola1-D04.json:212,248,263` | La preferencia de A-D04-01 se limita a españoles de origen. AF098 sí pregunta por españoles frente a extranjeros residentes. CA-021 trata de sanidad y CA-022 de vivienda. | Una persona nacionalizada puede quedar en grupos distintos. Quitar A-D04-01 cambia un valor. Entre CA-021 y CA-022 discrepan el valor o la disponibilidad en siete listas. | Conservar las dos decisiones y buscar otro espejo para cada una o declararlas independientes. Si se prefiere una única pareja, elegir vivienda y poner en la otra escena a la familia recién llegada. Volver a medir cobertura. |
| Importante | `ola1-D04.json:303,312,368,377` | Los candidatos ya tienen oferta. La opción d habla de buscar empleo. AF031 habla de aumentar la inmigración ante el envejecimiento. | Ampliar visados de búsqueda podría no agilizar esta contratación. Quitar AF031 cambia dos valores en cada hermano. | Mantener fija la oferta y explicar qué regla permite aceptarla. Revisar las certezas sobre quién conseguirá trabajo. Actualizar el riesgo de sesgo que aún habla de «formar». |

### Qué se pierde al exigir decisiones diferentes en D04

Valores **declarados pendientes de validar** sobre trece listas. Para contar decisiones distintas representé una sola vez los pares CA-019/020 y CA-023/024 y conté sanidad y vivienda por separado. La última columna ensaya la selección alternativa manteniendo las posiciones, sin completar ninguna.

| Fuentes del borrador | ≥3 de 6 casos | ≥3 de 4 decisiones | Con valor en ambos casos del exprés 19+20 | Con valor en ambos si se usa 19+24 |
| --- | ---: | ---: | ---: | ---: |
| Todas | 11 | 8 | 10 | 6 |
| Sin la extraordinaria A-D04-05 | 9 | 8 | 7 | 4 |
| Sin A-D04-05 ni AF038 | 5 | 4 | 0 | 0 |

La última fila muestra qué ocurre sin una fuente que distinga los plazos. Los dos casos del exprés **no alcanzan** el mínimo de tres de la comparación. Este ensayo describe un solo eje y deja para C-204 el cálculo con posiciones validadas y enunciados distintos.

### Fuentes para las premisas pendientes

Textos del BOE consultados el 3 de diciembre. Son comprobaciones de la escena. No sustituyen la revisión del banco ni el dictamen para el lanzamiento.

- **Alquiler.** El [art. 17.6 de la LAU](https://boe.es/buscar/act.php?id=BOE-A-1994-26003#a17) regula la renta inicial del nuevo contrato en una zona declarada tensionada durante la vigencia de la declaración. Incluye condiciones y excepciones. La actualización durante el contrato tiene su propia regla en el [art. 18](https://boe.es/buscar/act.php?id=BOE-A-1994-26003#a18).
- **Domingos.** El [art. 4 de la Ley 1/2004](https://boe.es/buscar/act.php?id=BOE-A-2004-21421#a4) cuenta domingos **y festivos**. El [art. 5.1, 5.2 y 5.4](https://boe.es/buscar/act.php?id=BOE-A-2004-21421#a5) distingue zona declarada, superficie útil de exposición y venta inferior a 300 m² y pertenencia a una empresa o grupo que no sea pyme. Una ciudad del interior también puede tener una zona declarada. Simplificaría las dos escenas indicando que la tienda puede elegir en CA-003 y está sujeta al calendario general en CA-004.
- **Renta.** El [art. 63 de la Ley 35/2006](https://boe.es/buscar/act.php?id=BOE-A-2006-20764#a63) conserva importes fijos en la escala general estatal y remite a la modificación con efectos desde 2021. Identificar el tramo estatal y decir que en el caso concreto aumenta la proporción pagada. Evitar extenderlo a toda renta y comunidad.
- **Pisos vacíos.** Consultar el [art. 72.4 bis del texto refundido de Haciendas Locales](https://boe.es/buscar/act.php?id=BOE-A-2004-4214#a72) para los periodos iniciados a partir del 8 de octubre de 2026. [Modificación de 2026](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-20823) y [convalidación](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-23755). El supuesto depende, entre otras cosas, de la zona, la duración y la causa. Tener una reforma pendiente por falta de dinero no describe por sí solo una obra en curso. Mantener la pregunta como una propuesta y actualizar la referencia al apartado 4 de 2023.

### Cómo repetir las comprobaciones

En la raíz de una copia de este commit, ejecutar como módulo de Node. No requiere el manual privado ni usa respuestas personales.

```js
import { readFileSync } from 'node:fs';
import { calcular, CANALES_DECLARADO, respuestasVigentes } from './core/src/index.ts';
import { valoresPorCaso } from './core/src/comparacion.ts';

const leer = ruta => JSON.parse(readFileSync(ruta + '.json', 'utf8'));
const bancos = [1, 2, 3, 4].map(i => leer('content/casos/borrador/ola1-D0' + i));
const casos = { ...bancos[0], casos: bancos.flatMap(b => b.casos) };
const registro = leer('data/ejemplo/registro'), ejes = leer('data/ejes');
const ids = new Map(casos.casos.map(c => [c.id, c]));
console.log(respuestasVigentes(registro.respuestas, ids).length);
const mezcla = calcular({ casos, registro, ejes });
console.log(mezcla.meta.datosDeEjemplo, mezcla.ejes.filter(e => e.informable).map(e => e.valor));
const ref = leer('data/legislatura').referencia;
const { enunciados } = leer('data/enunciados'), { posiciones } = leer('data/posiciones');
const d04 = casos.casos.filter(c => c.ejeId === 'D04');
for (const excluir of [[], ['A-D04-05'], ['A-D04-05', 'AF038']]) {
  const filas = d04.map(c => ({ ...c, anclas: c.anclas.filter(a => !excluir.includes(a)) }));
  const m = valoresPorCaso(filas, enunciados, posiciones, { canales: CANALES_DECLARADO, soloValidadas: false });
  const alcanza = (indices, minimo) => ref.filter(k =>
    indices.filter(n => m.get(k)?.has('CA-0' + n)).length >= minimo).length;
  console.log(excluir, ref.filter(k => m.get(k)?.size >= 3).length,
    alcanza([19, 21, 22, 24], 3), alcanza([19, 20], 2), alcanza([19, 24], 2));
}
for (const id of ['CA-001', 'CA-009', 'CA-013', 'CA-014', 'CA-019', 'CA-020', 'CA-022']) {
  const caso = ids.get(id);
  const proyectar = anclas => valoresPorCaso([{ ...caso, anclas }], enunciados,
    posiciones, { canales: CANALES_DECLARADO, soloValidadas: false });
  const todas = proyectar(caso.anclas), primera = proyectar([caso.anclas[0]]);
  console.log(id, ref.filter(k => todas.get(k)?.has(id)).length,
    ref.filter(k => todas.get(k)?.get(id) !== primera.get(k)?.get(id)).length);
}
```

Para las inversiones, usar las 64 ternas de opciones y repetir cada terna ocho veces. Comparar con la terna de valores opuestos en los mismos casos. Para permutar, invertir la lista de referencia y sustituir en las posiciones cada identificador por el de la misma fila en la lista invertida.

Mantendría el #81 en borrador por la atribución y la selección del exprés de D04. La [CI original pasó](https://github.com/guille-hash/entenderse/actions/runs/47076017420). Al incorporar `main` con #79, conservar «Faltan opciones elegidas» del #78 en `bdf2862` y repetir las pruebas. X-229 corresponde al carril de la interfaz y se resolverá antes de conectarla a España.

VEREDICTO: no se puede fusionar
