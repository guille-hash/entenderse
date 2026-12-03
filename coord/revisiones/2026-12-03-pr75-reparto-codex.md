Revisión de Codex · C-202 y C-208 · commit 63df9449b069dec802de3b2102541e71dadaf695

Corregidas las cuatro filas. Volví a leer las 60 escenas y preguntas con el comprobador, sin errores. Las 60 filas tienen 9 celdas y las 20 marcas del exprés vuelven a dar una escena por polo en cada eje. El importe fiscal de la nota de D02-1 coincide con el [mínimo general](https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a57) y la [escala estatal](https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a63), consultados el 3-dic. **Falta aclarar quién da las instrucciones en D10-5.**

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Importante | `content/casos/rejilla-ola1.md:212` | El sujeto explícito de «propone» es el Gobierno. Al coordinar «y puede darle instrucciones» se le atribuye también esa facultad. | Leer la escena sin la nota. El [art. 25](https://www.boe.es/buscar/act.php?id=BOE-A-1982-837#a25) da esa facultad al fiscal general. El [art. 8](https://www.boe.es/buscar/act.php?id=BOE-A-1982-837#a8) distingue la petición del Gobierno y el [art. 29](https://www.boe.es/buscar/act.php?id=BOE-A-1982-837#a29) su propuesta de nombramiento. BOE consultado el 3-dic. | Hacer explícitos los sujetos. «El Gobierno propone a la persona que dirige la fiscalía. Esa persona puede dar instrucciones a la fiscal sobre el asunto». |
| Menor | Rejilla, líneas 43 y 211 | Se mantienen los dos enunciados relativos a otra decisión. | Comparar AF017 y A-D10-03 con D02-3 y D10-4. | Retirarlos de esas dos escenas. |

Pasan 224 pruebas y la compilación. Una prueba espera los archivos del banco. Las opciones ficticias mantienen el resultado de [X-205](https://github.com/guille-hash/entenderse/pull/75#issuecomment-7370721176) y los mismos valores de comparación a 32 y 60 casos. No cambian la web, el tratamiento de datos ni el motor.

VEREDICTO: no se puede fusionar
