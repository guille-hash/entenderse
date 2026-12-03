Revisión de Codex · C-202, C-208 y C-206 · commit 3579065da239c0a50f68b57a9613602554e5c7a2

El cambio de D04-2 permite contrastar dos perspectivas sobre el trabajo con contrato. **Cuatro de las diez candidaturas con datos para las dos escenas se apoyan en un único enunciado.** Repetí el cálculo de los 60 casos. D04 gana una candidatura con el recuento del motor. Se conserva el total de los tres ejes.

| Candidaturas que llegan al mínimo, de 13 | D04 | D06 | D07 | En los tres |
| --- | ---: | ---: | ---: | ---: |
| Motor actual | 11 | 7 | 9 | 5 |
| Un enunciado distinto por caso | 9 | 5 | 9 | 3 |
| Además, sin A-D07-14 | 9 | 5 | 4 | 1 |
| Además, sin A-D07-02 | 9 | 5 | 0 | 0 |

En los 20 casos exprés todas las cifras son cero. [Reproducción](https://github.com/guille-hash/entenderse/blob/e866672/coord/revisiones/2026-12-03-hermanos-ola1-codex.md) sustituyendo `56a3943` por `3579065`. Son respuestas simuladas y declaraciones pendientes de validación. La primera fila usa los mínimos actuales. Las demás ensayan qué respaldo habría al descontar repeticiones y asociaciones dudosas (CC-002).

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Bloquea | `factory/banco.ts:115` | La variante con cuatro precios válidos vuelve a dar cuatro errores. | En CA-001, usar los cuatro precios originales en una variante. Los dos U+0008 siguen en la expresión. | Compartir la expresión del precio del caso base y exigir cero errores en el control positivo. |
| Importante | `factory/banco.ts:145` | Duplicar un enunciado en el mismo caso cambia el resultado. | Repetir AF008 y después A-D06-12 por separado en D06-5. Se admiten ambas versiones. | Exigir anclas únicas en cada caso y probar las dos duplicaciones. |
| Importante | Rejilla, líneas 159–160 y 74 | D07-3 sigue proyectando una prueba universitaria sobre el temario de primaria. D07-2 incluye el federalismo como respuesta a una decisión de organización sanitaria. D04-2 cambia de asunto y conserva el ancla sobre expulsión frente a multa. | Leer A-D07-14, A-D07-02 y A-D04-10 junto a las preguntas. Quitar A-D04-10 conserva los diez valores del caso. | Conservar solo los enunciados que responden a la pregunta o rehacer la escena en torno a la decisión documentada. |
| Importante | Rejilla, línea 75 | Se sigue presentando el padrón como requisito obligatorio. | [RD 180/2026, art. 2.4.b](https://www.boe.es/buscar/act.php?id=BOE-A-2026-5714#a2), y línea 89 del estudio del PR. | Explicar que debe acreditar dónde vive. |
| Importante | Rejilla, línea 145 | Aunque D06-3 omite los años, afirma que ya se ha cumplido el plazo. Si alude a la prisión permanente revisable de A-D06-09, la escena sigue necesitando una fecha futura. | La regla general de suspensión del [art. 92.1.a del Código Penal](https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a92) exige 25 años. La [reforma que introdujo la pena](https://www.boe.es/buscar/act.php?id=BOE-A-2015-3439) entró en vigor en julio de 2015. | Situar el caso expresamente en el futuro y preguntar por la misma decisión que el enunciado. |
| Menor | Rejilla, línea 175 | D08-3 activa TV-232 al validar la pregunta como título. Es un uso corriente del verbo «puede». | Pasar las 60 escenas como texto y las preguntas como títulos por `comprobarVetados`. Es el único aviso. | Probado sin aviso «¿Quién debería fijar el límite de gasto de España?». |
| Menor | Rejilla, línea 76 y final | La nota de D04-4 aún describe como binaria la nueva pregunta abierta. Persisten los recuentos y cargas cruzadas antiguos que ya señala la cabecera. | Leer la pregunta y su nota seguidas. | Regenerar las notas al cerrar la revisión. |

Normas consultadas en el BOE el 3-dic-2026. Para la comparación de D04-4 sigue siendo esencial distinguir nacionalidad y años de residencia.

[Veredicto anterior y reproducciones](https://github.com/guille-hash/entenderse/pull/75#issuecomment-7369753136). Volví a ejecutar las 221 pruebas y la compilación sobre un árbol idéntico. El único ensayo omitido espera archivos JSON del banco. Los diez ejes conservan seis escenas, tres por polo, hermanos recíprocos y dos exprés de polos opuestos. El ensayo de cobertura da el mismo total con respuestas en uno u otro extremo. El cambio no afecta a la privacidad ni al recorrido del pueblo. La neutralidad de las opciones se revisará cuando estén escritas.

VEREDICTO: no se puede fusionar
