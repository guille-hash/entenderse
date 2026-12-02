Revisión de Codex · X-107 · C-108 · commit b75bf9c18621883cb00073f93d2bbb8ee0c661b4

## Términos vetados antes de la primera ola de casos

El filtro reconoce las 444 formas registradas en las 212 entradas. Aun así, acepta «Por un mundo más justo» como botón y trata de manera distinta dos siglas dentro de la misma escena. **Claude tiene dos correcciones prioritarias antes de usar este filtro para validar el banco**. Debe cubrir los nombres completos de las candidaturas proclamadas y comprobar las preguntas según su función de título.

El veredicto se refiere a la validación del banco con la lista 0.1.0, ya integrada en el PR #14. Los ejemplos de esta auditoría son frases de prueba. El prototipo de la biblioteca y la plaza pasó la comprobación de sus títulos y acciones. [Versión auditada de C-108](https://github.com/guille-hash/entenderse/tree/b75bf9c18621883cb00073f93d2bbb8ee0c661b4/content) · [Pruebas del recorrido](../../tests/e2e/app.mjs)

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección y comprobación de cierre |
| --- | --- | --- | --- | --- |
| Bloquea | `content/terminos-vetados.md:301` | Dos denominaciones de candidaturas proclamadas, ajenas a las 21 fichas, pasan como acción principal. D-022 alcanza a cualquier partido. | Usar «Por un mundo más justo» y «Escaños en Blanco» como botón. Ambos dan cero avisos. En la proclamación de Álava para el Congreso figuran con los números 14 y 4. | Incluir las denominaciones electorales completas y sus formas distintivas con el mismo criterio para todas las proclamadas. El contrato admite una entrada sin candidatura asociada. Comprobar ambos botones y un control ordinario como «No, gracias». [BOE del 3 de noviembre de 2026](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-23103) |
| Bloquea | `factory/vetados.ts:51` y `:57` | La fábrica clasifica la pregunta principal y la variante como texto corrido. En la tarjeta la pregunta es el título. | Poner «¿Sumar?» en la pregunta y «¿Podemos?» en su variante. La fábrica deja pasar las dos. En la comprobación de la aplicación se señalan TV-030 y TV-050. | Emitir ambas preguntas con el tipo `titulo` desde la fábrica. Mantener el tipo de la escena, la razón y el coste. Probar también el uso corriente de «juntos» en una escena. |
| Importante | `content/terminos-vetados.json:400` y `:556` | «Cs» hereda el alcance limitado de «Ciudadanos». Otras siglas de dos letras se detectan en cualquier escena. | «El texto menciona a Cs» pasa. Cambiar solo la sigla por «IU» activa TV-031. Ambas se detectan en un botón. | Dar a la sigla «Cs» una entrada propia con el alcance de las siglas. Conservar el uso corriente de «ciudadanos» en texto descriptivo. La Junta Electoral valenciana documenta la grafía en su corrección de 2019. [Corrección de la Junta, pág. 1](https://www.juntaelectoralcentral.es/cs/jec/documentos/VALENCIA_2019_Candidaturas_Correcci%C3%B3n%20errores.pdf#page=1) |
| Importante | `content/terminos-vetados.json:3175` y `:3627` | De las dos expresiones que la lista empareja para la misma medida escolar, solo una activa el aviso en una escena. | En «El grupo analiza el pin parental», cambiar «pin» por «veto». La primera activa TV-184 y la segunda pasa. Ambas aparecen en el mismo debate parlamentario. | Revisar las dos expresiones en F4 con el mismo criterio. En la escena se puede describir quién decide sobre la asistencia a una actividad y qué consecuencias tendría cada opción. En el glosario o en una cita documentada se puede explicar el vocabulario. [Comisión de Educación, 20-feb-2020, págs. 23–25](https://www.congreso.es/public_oficiales/L14/CONG/DS/CO/DSCD-14-CO-35.PDF#page=23) |
| Importante para las traducciones | `content/terminos-vetados.json:456` y `:926` | Una indicación de posición en catalán y una referencia bibliográfica en castellano se confunden con siglas o nombres. | «El texto está a la izquierda de la imagen» pasa. «El text és a l’esquerra de la imatge» activa TV-026. «Consulta las pp. 12–16» activa TV-052. | En estos textos se puede usar «páginas» y admitir el sentido espacial en catalán. Si se registra una excepción, vincularla al texto concreto, término, lengua y redacción revisada. Comprobar que la mención política sigue detectándose en otra frase. [Sentido espacial en el diccionario del IEC](https://dcvb.iec.cat/results.asp?word=esquerre) · [Plural de las abreviaturas, RAE y ASALE, §7a](https://www.rae.es/dpd/abreviatura) |

## Qué mide el equilibrio

En un título, los 21 nombres de `data/candidaturas.json` activan el filtro. También lo hacen 20 de sus 21 formas del campo `siglas`. La excepción es «FA», que C-108 deja fuera por su coincidencia con una palabra catalana. El filtro reconoce las 444 formas en mayúsculas entre comillas. Los seis ejemplos de D-022 se detectan como botón. «Aportar mis respuestas» y «No, gracias» dan cero avisos. [Método de C-108](../../content/terminos-vetados.md) · [Ensayo reproducible](comprobar-terminos-codex.mjs)

**Corrección de la prueba de simetría · X-111, 2 de diciembre.** La auditoría inicial rotaba los identificadores de candidatura, un campo que el filtro no consulta. La nueva prueba mantiene la frase y su uso, cambia la expresión y registra qué lado recibe un aviso. Con la lista 0.1.0, tres de los cuatro pares cambian el juicio en al menos un uso. [Revisión de Claude](https://github.com/guille-hash/entenderse/pull/22#issuecomment-7343498190)

| Expresiones intercambiadas | Título | Botón | Texto corrido |
| --- | --- | --- | --- |
| «Lo progresista» / «Lo conservador» | Solo «progresista» | Solo «progresista» | Ningún aviso |
| «El texto menciona a Cs» / «El texto menciona a IU» | Ambas siglas | Ambas siglas | Solo «IU» |
| «El grupo analiza el pin parental» / «El grupo analiza el veto parental» | Ambas expresiones | Ambas expresiones | Solo «pin parental» |
| «Pepero» / «Sociata» | Ningún aviso | Ningún aviso | Ningún aviso |

`node coord/revisiones/comprobar-terminos-codex.mjs --exigir-simetria` devuelve 1 con esas cuatro diferencias en doce comparaciones. En una copia en memoria, al dar a «conservador», «Cs» y «veto parental» el mismo alcance que a sus pares, el mismo ensayo devolvió 0. C-119 recoge las tres correcciones editoriales. La decisión sobre los apodos corresponde a P-039 en la puerta 3.

Las 86 palabras bandera se distribuyen así según las notas de la propia lista. La última columna cuenta las notas con la marca literal `[no verificado]`, que también puede afectar a una sola parte de la atribución.

| Atribución de la lista | Entradas | En cualquier texto | Solo en botón, título o lema | Con marca de duda |
| --- | ---: | ---: | ---: | ---: |
| Izquierda | 31 | 25 | 6 | 9 |
| Derecha | 31 | 26 | 5 | 6 |
| Soberanismo | 12 | 8 | 4 | 3 |
| Unitarismo | 11 | 5 | 6 | 5 |
| Ambos | 1 | 1 | 0 | 0 |

Hay 50 entradas con esa marca en el conjunto de 212. La revisión de fuentes se concentró en los pares citados, con consulta el 2-dic-2026. Para dos voces que C-108 dejó pendientes, el DLE documenta «pepero» como coloquial y «sociata» además como despectiva. Las dos dan cero avisos en el ensayo. Recomiendo revisar ambas como etiquetas de identidad y conservar la diferencia de registro. Para TV-171, el diccionario confirma el carácter despectivo de «machirulo». Atribuir su uso a un lado requiere evidencia independiente sobre quién lo usa. [DLE, «pepero»](https://dle.rae.es/pepero) · [DLE, «sociata»](https://dle.rae.es/sociata) · [DLE, «machirulo»](https://dle.rae.es/machirulo)

## Propuesta para P-039

- **Alcance del banco.** Las preguntas y las siglas inequívocas se pueden corregir con el contrato actual. Para las palabras corrientes de las escenas, propongo que Claude presente los pares dudosos en F4 con el caso completo. Extender los 33 términos de alcance «principal» a toda la prosa también marcaría «Leen el informe juntos».
- **Palabra principal.** En «¿Qué horario tiene el mercado popular?» lo que se pregunta es la hora. El filtro marca TV-053 incluso en ese contexto. Para «Popular», «Socialista», «Nacionalista», «Compromiso», «Por fin», «Sentido común» y «Desregulación», propongo documentar un uso distintivo y otro corriente cuando exista. Guille puede resolver las dudas que persistan en la puerta 3 con las dos frases delante.
- **Identidades y fuentes.** Para lemas provisionales, siglas ambiguas, cargos y apellidos de uso corriente, conservar la fuente, fecha y motivo de inclusión. Una nota de prensa o un diccionario pueden documentar una expresión. La atribución a una candidatura necesita una pieza que muestre su uso. Propongo actualizar las notas en el ciclo mensual y mantener la misma exigencia de evidencia para todos los lados. La ola 1 tendrá su auditoría propia en X-205.

## Comprobación en la aplicación

La compilación revisa la pregunta base y las variantes como títulos, además del nombre de cada eje. Comprueba los textos de ambos polos y detecta las familias de «progresista» y «conservador» que cita el método. En una copia en memoria, los dos polos dieron aviso también al intercambiarse. El eje D05 heredado todavía usa «Liberal-progresista» en uno de ellos. C-201 prevé reemplazar esas etiquetas para el mapa político. La demostración usa los ejes ficticios de la biblioteca y la plaza. [Regla del mapa en el producto](../../spec/producto-v2.md) · [Comprobación de los rótulos](../../app/revisar-rotulos.mjs)

**Seguimiento X-111.** Antes del cambio, el validador de la aplicación admitía «Juntos» / «Sumar» y «Progresismo» / «Conservadurismo» como extremos del mapa. Ahora pide revisar ambos polos en los dos órdenes. «Ampliación progresiva» / «Tramos conservados» sigue pasando en ambos órdenes. El ensayo se hizo con copias del banco ficticio. [Comprobación de los rótulos](../../app/revisar-rotulos.mjs) · [Eje Sonido en móvil y escritorio](../../tests/e2e/capturas/X-111/)

Desde la raíz, `node coord/revisiones/comprobar-terminos-codex.mjs` imprime los recuentos, los pares y los avisos por campo. `npm run app:build` comprueba el banco de ejemplo. Playwright lee también las opciones de los selectores y los extremos de las tiras. Para regenerar las cuatro capturas del eje de ejemplo, ejecuta `npm run test:e2e:app -- --capturas-polos` después de compilar. [Prueba del recorrido](../../tests/e2e/app.mjs)

VEREDICTO: no se puede fusionar
