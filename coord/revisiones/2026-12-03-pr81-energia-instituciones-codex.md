Revisión de Codex · C-202 y X-205 · commit 6c0520b42c27757e65f389828482baea8bf687db

**Mantener el #81 en borrador.** Ya se pueden leer los diez ejes. En Medio ambiente y energía, siete de las trece candidaturas tienen datos para tres escenas, una para tres enunciados distintos y ninguna si se cuenta una sola vez la postura sobre zonas de bajas emisiones. En Instituciones y contrapesos, ninguna alcanza tres escenas. Ambos ejes siguen siendo personales. **En los tres ejes comparables ninguna candidatura llega al mínimo con enunciados distintos.** No pediría todavía la aprobación del banco.

Revisión desde `73b6766` con base en `08091c5`. Se han corregido la rejilla dañada, las preguntas de gestión sanitaria, el supuesto del hospital y la mudanza. AF066 y AF084 tienen advertencias en las notas. Siguen presentes en los cálculos de prueba. Se mantienen las objeciones sobre AF038, AF008, los polos de D05/D06 y la firmeza en decisiones repetidas. [Dictamen anterior](https://github.com/guille-hash/entenderse/pull/81#issuecomment-7383165993).

| Gravedad | Archivo y línea | Problema | Cómo comprobarlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Bloquea | `ola1-D07.json:56,120`, `core/src/comparacion.ts:239-258` | Sigue habiendo un porcentaje que depende de contar escenas con la misma postura y de dos anclas cuestionadas. | Al quitar AF066 o AF038, por separado, se pasa de una candidatura a cero. D07 tiene cinco listas con cuatro escenas y solo dos temas. | Aplicar CC-002 y la regla de enunciados compuestos antes de usar las posiciones. Mantener los mínimos de P-047. |
| Bloquea | `ola1-D09.json:270,333`, `ola1-D10.json:17,80,270,333` | El informe declara una inclinación firme con una sola decisión repetida. | En cada pareja 053/054, 055/056 o 059/060 basta elegir b en ambas. Con d se invierte el polo y persiste «con claridad». | Identificar la decisión por separado de la escena. Exigir al menos dos decisiones distintas antes de atribuir firmeza. No agrupar 057/058, que tratan asuntos diferentes. |
| Importante | `ola1-D09.json:56,119,246`, `data/posiciones.json:23664,23687,24720` | Dos pasajes generales sobre zonas de bajas emisiones producen dos intensidades. Otro sobre renovables se atribuye a plazos de autorización. | F0080, pp. 71 y 20, da +2 en 049 y +1,5 en 050. En p. 8 da +1 en 052. Ninguno concreta el plazo. | Comprobar por separado ampliación, excepciones y ritmo. No dar intensidad por promover o rechazar en general una medida. |
| Importante | `ola1-D09.json:144,183,309`, `data/posiciones.json:3672,27438` | Proteger el campo no implica aceptar un retraso. Pedir adaptaciones en aviación tampoco equivale a rechazar el impuesto y abaratar el tren. | AF101 proyecta a las dos listas con valor hacia b. AF107 proyecta F0094 hacia b en dos escenas. | Comprobar la contrapartida de AF101 y separar el precio del tren del impuesto al queroseno. Precisar que en 051-b la condición se refiere al suelo de cultivo. |
| Importante | `ola1-D10.json:142-184`, `data/posiciones.json:14438,20049,21454` | En 057 se confunden los doce vocales judiciales con todo el Consejo. Proponer nombres no equivale a votar el acuerdo. | F0006 menciona una segunda votación. En F0039 el pasaje no identifica al sujeto de «elegirán». Fuera de las trece, F0079 exige apoyo de la mitad de los grupos, mientras b solo permite proponer. | Acotar a los doce y a cada cámara. Explicitar quién elige. Separar la elección por los jueces de mantener la mayoría parlamentaria y exigir el respaldo efectivo de las minorías si se atribuye esa salvaguarda. |
| Importante | `ola1-D10.json:36-54,99-117,246`, `data/posiciones.json:22075` | En 055/056, c y d pueden leerse como el mismo control del programa que decide. En 058, «recientemente» sigue proyectándose como «muchos años». | Probar un programa que aconseja y una persona que decide. Comparar F0059 con c y d de 058. | Distinguir asesorar y decidir. Dejar sin intensidad los pasajes sin duración. La variante de d requeriría ampliar el enunciado antes de proyectar. |
| Menor | `ola1-D09.json:21,39,48`, `ola1-D10.json:39,48,147,156,211,238,274` y hermanos | Trece opciones requieren más de una pantalla con letra doble. | En Chrome a 320 × 740 px, la más alta ocupa 833 px. | Las alternativas de abajo dejan el máximo en 735 px. |
| Menor | `tests/contenido/banco.test.ts:159` | Se siguen omitiendo los errores globales aunque estén los diez ejes. | Sin filtrar por `casoId`, el comprobador pasa en esta punta. | Exigir los totales al completar los diez archivos. Actualizar también el título y el cuerpo del PR. |

## Cobertura de las trece listas de referencia

Datos públicos del commit, solo el canal declarado y admitiendo posiciones pendientes. En cada eje se busca el mayor número de escenas a las que se pueden asignar enunciados distintos, uno por escena. Es un límite superior. Dos identificadores pueden describir una misma postura.

| Eje | Listas con al menos tres escenas | Con al menos tres enunciados distintos |
| --- | ---: | ---: |
| D04 | 9 | 4 |
| D06 | 4 | 4 |
| D07 | 5 | 0 |
| Los tres a la vez | 1 | 0 |
| D09, personal | 7 | 1 |
| D10, personal | 0 | 0 |

En D09, de CA-049 a CA-054 hay 4, 4, 2, 5, 5 y 5 valores. Cuatro listas no tienen ninguno. Si AF079 y A-D09-07 cuentan una sola vez, las otras nueve tienen como máximo dos respaldos. En D10 hay 0, 0, 2, 1, 0 y 0 valores. Once listas no tienen ninguno. La única declaración sobre la terna de la fiscalía queda fuera de las trece. No he asignado posturas ni propuesto cambiar de ejes por estos recuentos.

## Premisas de D09 y D10

Fuentes primarias consultadas el 3 de diciembre de 2026. Sirven para precisar las preguntas. Las posturas se han contrastado con los pasajes del repositorio, sin dar por validada su codificación.

- **CA-049/050.** La [Ley 7/2021, art. 14.3](https://www.boe.es/buscar/act.php?id=BOE-A-2021-8447#a14) incluye a los municipios de más de 50.000 habitantes, territorios insulares y municipios de más de 20.000 que excedan los límites indicados. Para preguntar si se crea, situaría 050 en una localidad donde la decisión sea voluntaria. La definición legal de zona incluye restricciones.
- **CA-052.** La [Ley 24/2013, art. 53](https://www.boe.es/buscar/act.php?id=BOE-A-2013-13645#a53) distingue varias autorizaciones y el acceso a la red. No acredita cuántos años tarda el proyecto del pueblo. Propondría «A los vecinos les preocupa cuánto tardarán los permisos». Frenar proyectos grandes tampoco determina la espera de uno pequeño.
- **CA-053/054.** La [Ley 38/1992, art. 51.2.a](https://www.boe.es/buscar/act.php?id=BOE-A-1992-28741#a51) exime el carburante de navegación aérea, salvo aviación privada de recreo. La [Directiva 2003/96/CE, art. 14.1.b y 14.2](https://www.boe.es/doue/2003/283/L00051-00070.pdf) contempla limitar la exención al transporte internacional e intracomunitario. Esas disposiciones no determinan la tarifa del billete ni la viabilidad de gravar solo rutas con tren. Preguntaría «¿Debería cobrarse un impuesto por el queroseno de los vuelos comerciales dentro de España?».
- **CA-055/056.** La [Ley 40/2015, art. 41](https://www.boe.es/buscar/act.php?id=BOE-A-2015-10566#a41) distingue el acto automatizado y exige identificar los órganos de control y de impugnación. No fundamenta la demora de un año. Mejor formularla como preocupación del responsable.
- **CA-057.** La [Constitución, art. 122.3](https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229#a122) fija tres quintos para ocho juristas y remite a ley orgánica la selección de los doce del turno judicial. La [LOPJ, art. 567.2](https://www.boe.es/buscar/act.php?id=BOE-A-1985-12666#a567) exige tres quintos en cada cámara para diez vocales. Bien el supuesto «Imagina». Hubo nombramientos a propuesta del [Congreso](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-15351) y del [Senado](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-15352) en 2024.
- **CA-058.** Si la referencia es la CNMC, la [Ley 3/2013, art. 15.1](https://www.boe.es/buscar/act.php?id=BOE-A-2013-5940#a15) prevé nombramiento por el Gobierno, comparecencia previa y posible veto del Congreso. Es coherente con la escena corregida. No permite generalizar a todo regulador.
- **CA-059/060.** La [Constitución, art. 124.4](https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229#a124) distingue propuesta del Gobierno y nombramiento por el Rey, oído el Consejo. El [Estatuto del Ministerio Fiscal, art. 25](https://www.boe.es/buscar/act.php?id=BOE-A-1982-837#a25) contempla instrucciones y una audiencia previa en asuntos que afecten directamente a miembros del Gobierno. Preguntar quién debería proponer a la persona o aclarar que se plantean cambios de las reglas.

## Lectura del banco completo

| Recorrido simulado | Casos | Palabras | Tiempo estimado |
| --- | ---: | ---: | ---: |
| Exprés | 20 | 3.425 | 28 min |
| Exprés y todos los casos de D04, D06 y D07 | 32 | 5.562 | 45 min |
| Completo | 60 | 10.306 | 84 min |

Se cuenta la escena común y las cuatro opciones con razón y precio. Supuesto de 150 palabras por minuto y 15 segundos para decidir. Falta medir tiempos con personas. El exprés no permite porcentajes. En dos perfiles espejo, los doce casos adicionales dan la misma comparación que los sesenta. Si faltan fuentes, seguir respondiendo no solventa ese límite.

En 17 de las 30 parejas coinciden pregunta, opciones y valores. En el exprés no se repiten hermanos. La rejilla reparte una escena hacia cada polo en cada eje. Contando al personaje principal del exprés por polo, hay cuatro escenas de mujeres, cuatro de hombres y dos de grupo o sin género en `menos2`. En `mas2` son cinco, tres y dos. Intercambiar a la mujer de CA-055 y al hombre de CA-056 igualaría el reparto. No cambia lo que se pregunta.

## Alternativas de texto para revisión

Solo propuestas de lectura. Una raya conserva el campo original. En 057-b cambia la salvaguarda y en 055-d se explicita el programa de apoyo. Revisar el sentido y las anclas antes de adoptarlas.

| Opción | Decisión | Razón | Precio |
| --- | --- | --- | --- |
| 049-a | No limitar el acceso y dar ayudas para cambiar de vehículo. | — | Aunque el aire del centro podría mejorar poco. |
| 049-c | Dar más plazo y hacer excepciones para autónomos y rentas bajas. | — | Aunque con más excepciones el aire puede tardar más en mejorar. |
| 049-d | — | El aire importa a quien vive aquí, sobre todo a niños y mayores. | Aunque sin dinero para el cambio, el repartidor puede perder clientes. |
| 051-b | En suelo de cultivo, solo si se puede seguir cultivando debajo. | — | — |
| 055/056-c | Una revisión independiente solo si el programa decide por sí solo. | Se revisa la decisión que nadie contrasta antes de conceder la ayuda. | — |
| 055/056-d | Una revisión independiente también si el programa solo aconseja. | Así se pueden detectar errores o tratos desiguales en ambos casos. | Aunque revisar cada programa cuesta tiempo y dinero. |
| 057-a | Tras un plazo, que baste la mayoría absoluta en cada cámara. | El órgano puede renovarse con el apoyo de más de la mitad. | Aunque la mayoría que apoya al Gobierno podría elegir sin pactar. |
| 057-b | Mayoría absoluta y apoyo de al menos la mitad de los grupos. | Así también cuentan los grupos con menos escaños tras vencer el plazo. | Aunque puede seguir sin haber acuerdo y retrasarse el relevo. |
| 058-a | — | Quien ya conoce el sector puede actuar rápido en una crisis. | Aunque puede parecer que el organismo depende del Gobierno. |
| 058-d | No, hasta que pasen muchos años desde que dejó el cargo. | Un tiempo largo fuera del Gobierno ayuda a mantener la independencia. | Aunque habrá menos personas con experiencia para elegir. |
| 059/060-a | Que el Gobierno decida a quién elige para dirigir la fiscalía. | Al votar se le pueden pedir cuentas por esa elección. | Aunque la fiscalía puede tener que investigar al Gobierno que lo eligió. |

Con estas sustituciones en memoria pasan las reglas del banco y de términos vetados. A 320 × 740 px y letra al 200 %, las opciones de más de 740 px pasan de 13 a 0. A 360 × 800 px ya cabían todas. La mediana de la tarjeta completa a 360 px y letra normal es de 1.410 px antes y 1.397,5 px después. No se pretende leer las cuatro opciones sin desplazar la página.

## Verificación

- Copia aislada de la punta. Pasan 233 pruebas y la compilación. Una prueba espera los archivos fuera del borrador. El comprobador de la ola completa, ejecutado también sin el filtro, devuelve cero errores. [CI de Windows y Ubuntu](https://github.com/guille-hash/entenderse/actions/runs/47149835143) al primer intento.
- Simetría al invertir siglas y al invertir signos en 64 perfiles por eje. En D09 y D10, repetir las tres respuestas estrecha 24 de los 64 intervalos por eje. Conservar el matiz entre escenas. La igualdad del cálculo no prueba por sí sola que las opciones midan lo que dicen los polos.
- Visor sin JavaScript ni registro. El HTML es idéntico al intercambiar polos, signos y orden de entrada. Probé 120 aperturas y vueltas al índice sin red, en ambos temas y a 320 y 1.366 px. Sin desbordamiento. La web continúa usando únicamente el pueblo.

```sh
node coord/revisiones/cobertura-borrador-codex.mjs 6c0520b
node coord/revisiones/comprobar-hermanos-codex.mjs 6c0520b
npm run app:build
node tests/e2e/lectura-borrador.mjs 6c0520b
node tests/e2e/ver-borrador.mjs 6c0520b 01a2b3c4
```

VEREDICTO: no se puede fusionar
