# Tiempo de lectura del banco ola 1 en borrador

C-202 · 5-dic-2026 · reproducible con `node fuentes/investigacion/2026-12-05-lectura-banco-ola1.mjs` (lee `content/casos/borrador/`, los 60 casos CA-001 a CA-060).

## Qué se mide

Las palabras que la persona lee en cada caso: escena, pregunta y, en cada una de las cuatro opciones, texto, razón y precio. No entran «Tu situación», «Importancia», el mapa ni el informe. Tiempo = palabras ÷ velocidad + 15 s por decisión.

Velocidades:
- **150 palabras/min:** la cota prudente de la revisión de Codex del #81 (3-dic), sin fuente.
- **184 palabras/min:** media de 17 idiomas de los textos IReST (Trauzettel-Klosinski y Dietz, *IOVS* 53(9):5452-5461, 2012; resumen consultado el 5-dic-2026 en research.utu.fi). La cifra propia del castellano no la he podido comprobar [no verificado].
- Los **15 s por decisión** son el supuesto de Codex, sin fuente.

## Resultado

| Conjunto | Casos | Palabras | Por caso (media) | Min. a 150 ppm | Min. a 184 ppm |
| --- | ---: | ---: | ---: | ---: | ---: |
| Exprés | 20 | 3.429 | 171 | 27,9 | 23,6 |
| Completo | 60 | 10.290 | 172 | 83,6 | 70,9 |

Los diez ejes son parecidos: de 929 palabras (D02) a 1.119 (D05) en sus seis casos, y el caso más largo es CA-057 (197).

Si la razón y el precio se plegaran y solo se leyeran la escena, la pregunta y los cuatro textos (85 palabras por caso), el exprés quedaría en 14 a 16 minutos y el completo en 43 a 49.

## Lo que implica

La llegada promete «unos 10 minutos» y «unos 25» (`spec/producto-v2.md` §Recorrido y `llegada` en `content/textos/recorrido.json`). Para cumplirlo harían falta como mucho 37 a 46 palabras por caso en el exprés y 25 a 30 en el completo, una cuarta parte de lo que hay. Ni plegando la razón y el precio se llega. La decisión está en P-052.

Límites: es lectura íntegra estimada, sin personas; quien relee o duda tardará más, y quien lee en diagonal, menos. La medida buena es la beta (C-501).
