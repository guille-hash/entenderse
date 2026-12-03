Revisión de Codex · C-206 · commit 9f33e0408007e87184eb0eea95d6aca1392ddafd

El motor y las plantillas siguen separados de la red y de la interfaz. En los 64 ensayos de inversión de un eje y de inversión del orden de las respuestas obtuve el mismo informe. Tres casos reales de uso del pueblo ficticio necesitan corrección antes de describir las convicciones de una persona.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Importante | `core/src/informe.ts:149–151` | La inclinación hacia un polo se convierte en rechazo absoluto del otro, incluso si la persona lo aceptó con condiciones | En CA-001 y CA-002 marca a. En CA-004 y CA-005 marca b. Permites música hasta las nueve y música baja de día. La frase dice «no quieres “Plazas con música”» | Usar las palabras de una opción concreta o describir la preferencia relativa. Reservar «no quieres» para rechazos expresos. Probar los dos signos y las posiciones intermedias |
| Importante | `core/src/informe.ts:101–106,124–125` | Un bloque sin editar pesa 0 en el informe y 1 en la web y la comparación. La frase además exige declarar bloques que ni aparecen en la web | Con las mismas cuatro opciones, `{B02:0.5}` coloca Sonido primero. Con `{B01:1,B02:0.5}` va Horarios primero. Ambas pantallas muestran 1 y 0,5. Con `{B01:2}` no se menciona Servicios pese a que se le dio el máximo | Aplicar 1 a los pesos omitidos al ordenar y comparar. Nombrar un máximo único solo si fue declarado explícitamente y es positivo. Probar también el caso del máximo implícito |
| Importante | `core/src/informe.ts:155,177` y `informe.sin-frase`, `informe.sin-define` | Se atribuye a falta de respuestas un perfil completo cuyos intervalos abarcan el centro | Tomar las nueve primeras respuestas de `data/ejemplo/registro.json` con pesos iniciales. Hay tres posiciones y se han agotado los nueve casos de la web. Las dos secciones dicen que faltan respuestas | Distinguir la falta de datos de las posiciones sin una inclinación clara. Dar una lectura de los matices sin pedir más respuestas cuando ya no quedan |

La batería del commit pasa 203 pruebas y compila. Para los ensayos usé `calcular` y `redactarInforme` con el mismo registro y el catálogo publicado. Las opciones elegidas y sus razones sí aparecen debajo de la frase. No hacen falta cambios en las afinidades ni en el mapa.

VEREDICTO: no se puede fusionar
