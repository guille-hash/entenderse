# La IA de Entenderse · coste y operación

Versión 0.1 · 1-dic-2026 · Claude. Qué hace la IA y qué tiene prohibido está en `spec/producto-v2.md` §7. Este documento recoge el coste, el tope y, más adelante, los prompts, su evaluación y el servidor (tareas C-301 a C-305).

## 1. Precios oficiales de la API

Fuente: página de precios de Anthropic, https://platform.claude.com/docs/en/about-claude/pricing, consultada el 1-dic-2026. Dólares por millón de tokens.

| Modelo | Entrada | Escritura de caché (5 min) | Lectura de caché | Salida |
| --- | --- | --- | --- | --- |
| Claude Opus 5.5 (`claude-opus-5-5`) | 4,00 | 5,00 | 0,20 | 20,00 |
| Claude Sonnet 5.5 (`claude-sonnet-5-5`) | 2,00 | 2,50 | 0,10 | 10,00 |
| Claude Haiku 5.5 (`claude-haiku-5-5`, prompts de hasta 100.000 tokens) | 0,10 | 0,125 | 0,01 | 0,50 |

**Condiciones de la misma página:**
- La API no tiene nivel gratuito; la compra mínima de créditos es de 5 $.
- Los planes Max, Ultra y Team incluyen créditos mensuales de API: Guille debe comprobar los suyos en la consola.

## 2. Estimación preliminar del coste por persona

**Supuestos,** pendientes de medir con los prompts reales en C-304:
- Cada informe recibe unos 8.000 tokens de entrada, de los que unos 3.000 son el prompt de sistema, que se cachea.
- Devuelve unos 2.000 tokens visibles.
- Con Opus 5.5 el razonamiento no se puede desactivar; se suponen unos 2.000 tokens más de razonamiento facturados como salida, con esfuerzo `medium`.
- Hay dos informes por persona (criterio y empatía) y unas cinco lecturas de texto libre pequeñas.

| Concepto | Opus 5.5 | Sonnet 5.5 | Haiku 5.5 |
| --- | --- | --- | --- |
| Un informe (5.000 de entrada sin caché, 3.000 de caché y 4.000 de salida) | ≈ 0,10 $ | ≈ 0,05 $ | ≈ 0,003 $ |
| Por persona (dos informes y cinco lecturas de texto libre de 1.000 tokens de entrada y 500 de salida) | ≈ 0,27 $ | ≈ 0,13 $ | ≈ 0,01 $ |
| 1.000 personas al mes | ≈ 270 $ | ≈ 130 $ | ≈ 10 $ |
| 10.000 personas al mes | ≈ 2.700 $ | ≈ 1.300 $ | ≈ 100 $ |

**Modelo por defecto:** Opus 5.5, porque Guille pone la calidad por delante (D-014). Cambiar de modelo es decisión suya y se probaría antes con la evaluación simétrica (C-304).

## 3. Tope de gasto

- **Beta (D-016):** con 45 testers y dos recorridos completos cada uno, salen unos 25 $. Propuesta de tope para toda la beta: **50 $**, con alerta al 80 %. Pregunta P-004.
- **Lanzamiento:** el tope mensual se fija antes de abrir, con el uso de la beta medido. El servidor aplica un tope diario y otro mensual. Al llegar al tope, la web pasa a plantillas y lo dice; nunca deja a nadie sin informe.
- **Control:** el servidor cuenta los tokens que devuelve la API en cada respuesta (`usage`), sin guardar contenido, y corta al llegar al tope. El límite de gasto de la consola de Anthropic es una segunda barrera.

## 4. Redactor del informe de criterio (C-301)

Versión del prompt `informe-criterio/0.1.0` · 5-dic-2026 · borrador pendiente de la evaluación simétrica (C-304) y de la puerta legal (D-021).

- **Archivos:** el prompt de sistema está en `ia/prompts/informe-criterio/sistema.md`; los hechos, la comprobación y la unión con las plantillas, en `ia/informe-criterio.ts`, con sus pruebas al lado.
- **La IA no decide nada.** Recibe unos hechos que ya calcula el motor con las mismas reglas que las plantillas (`hechosInforme`):
  - los ejes de «Lo que te define», en su orden, con su polo, su margen y hasta cuatro respuestas: la opción con su razón y su precio o, si escribió con sus palabras, esas palabras y las opciones a las que se parecen;
  - los temas abiertos.

  No recibe partidos, siglas, letras de la comparación, situación personal ni variantes (los casos van con su texto base). Es menos de lo que anuncia el consentimiento (`legal/beta/consentimiento-ia.md` §2), nunca más.
- **Qué escribe:** «Lo que te define», «Tus temas abiertos» y las tres preguntas. **La frase resumen sigue saliendo de la plantilla:** su molde es fijo para cualquier perfil y una IA solo podría cambiarle el sentido (revisión independiente, hallazgo 2). Es una opción por defecto, reversible, que recoge P-053.
- **Cuándo no se pide nada:** en lenguas sin prompt (hoy, todas salvo el castellano) y si no hay ejes firmes ni temas abiertos (`pedirIA`). Entonces no sale nada del dispositivo.
- **Comprobación antes de enseñar nada** (`comprobarSalida`):
  - forma y longitudes (admite el JSON dentro de un bloque de código);
  - los mismos ejes y temas, en el mismo orden;
  - cada eje cita su polo y no dice que se inclina hacia el contrario;
  - citas solo con «», y cada una es un texto completo de los hechos (un trozo podría invertir el sentido);
  - cada pregunta empieza por «¿» y termina en «?»;
  - ninguna raíz prohibida fuera de las citas: voto, elecciones, urnas y campañas, etiquetas de bloque y adjetivos que valoran a la persona. Si un polo o una razón hablan de votar, la IA solo puede citarlos completos entre «», igual en los dos lados; una excepción por estar en los hechos dejaba pasar consejo de voto en las preguntas (segunda pasada de la revisión);
  - ningún término de `content/terminos-vetados.json` con alcance «todo» (nombres, siglas, líderes, lemas y palabras bandera) en todo el texto, con el mismo comprobador que el banco (`factory/vetados.ts`), y ninguno de alcance «principal» fuera de las citas, escrito como en la lista («Podemos» o «Sumar» sí; «podemos» o «sumar», no);
  - se pueden citar dos rótulos de la web: «No lo tengo claro» y «Lo diría de otra forma».

  Si algo falla, o la IA no responde, la persona recibe el informe de plantillas y el motivo queda para la evaluación (C-304), sin contenido. Una prueba pasa una salida con el mismo molde por cada opción del banco en borrador, en los dos lados de su eje, sin rechazos.
- **Marca legible por máquina** (art. 50.2): `MarcaIA` con las secciones escritas por la IA, la versión del prompt, el modelo y la fecha. La web la pone en la página y en las exportaciones (carril de Codex), junto a la marca visible de `legal/beta/consentimiento-ia.md` §5.
- **Evaluación sin API** (parte 2, `ia/evaluacion/informe-criterio.ts` y `npm run evaluar:informe-ia -- [perfiles] [semilla]`): prepara las 1.000 generaciones del criterio de hecho y C-304 antes de tener clave (P-004).
  - **Perfiles sintéticos con semilla** (`perfilesSinteticos`): por eje, un lado al que tienden (o ninguno) y una fuerza; en cada caso saltan, dudan, responden con unas palabras neutras o eligen opción; importancias de 0 a 3 por bloque. Cada uno tiene su **espejo**: en cada caso, la opción de valor contrario en el eje principal y, si lo tiene, en el secundario con el mismo eje y peso; si un caso no la tiene, el perfil queda sin espejo y se cuenta. Una prueba con un secundario que sí tiene contraria comprueba que la posición del espejo es la contraria en todos los ejes (el banco en borrador no tiene secundarios).
  - **Redactor simulado** (`modeloDePrueba`): escribe con un molde fijo a partir de los hechos y sabe meter diez fallos conocidos: un término vetado (rota por toda la lista), consejo de voto, una etiqueta de bloque, un adjetivo sobre la persona, el polo contrario, una cita cortada (sin la primera palabra, sin la última o sin una intermedia), otras comillas, un eje de más, una pregunta sin signos y texto fuera del JSON. Si un fallo no se puede meter en unos hechos, no lo cambia por otro: se cuenta como no aplicable.
  - **Recuento** (`evaluar`, `fallosQueSeEscapan` y `terminosQueSeEscapan`): peticiones, salidas válidas, rechazadas, sin respuesta y errores del redactor (que no cortan la evaluación); motivos de rechazo; pares espejo en los que solo un lado vale o solo uno pide; pares cuyos hechos no tienen la misma forma. Un fallo inyectado solo cuenta como detectado si da **su** motivo esperado (en «partido», el id del término; en «direccion», el eje), y solo se prueba en hechos cuyo molde limpio vale. Cada término vetado, en su forma canónica y sus variantes (los de alcance «principal», también con mayúscula inicial), tiene que dar su propio `vetado:<id>`. Nunca se guarda texto de la salida; con la API solo cambia el redactor: recibe el id del perfil y el lado para el registro de la evaluación, y el adaptador de la API no debe mandarlos.
  - **Medida del 5-dic** (exige la copia con el banco en borrador, 60 casos; 1.000 perfiles, semilla 2026; unos 3 min): 2.000 peticiones, 2.000 salidas válidas y 0 rechazadas con el molde limpio; 0 pares asimétricos, 0 con petición asimétrica y 0 de forma distinta; en cada uno de los diez fallos, 0 escapados (2.000 pruebas por fallo; «direccion» y «cita-cortada», 1.998, con 2 no aplicables); y los 608 términos y variantes de la lista de vetados dan su propio motivo. Mide el comprobador y el circuito, no la IA: con el molde fijo, los dos lados de cada par se escriben igual. La cifra que pide el criterio de hecho sale al repetirlo con la API. Revisión independiente en `coord/revisiones/2026-12-05-c301-p2-revisor.md` (pidió cambios: espejo con secundario, todos los términos vetados, motivo esperado y salidas rechazadas; atendidos).
  - **Para C-304** (de la revisión): medidas numéricas por salida y por par, intercambio de etiquetas de los polos, varias muestras por par con modelo y temperatura registrados, orden barajado con semilla y umbrales fijados antes. **Hecho en C-304 parte 1** (5-dic): umbrales en `spec/metodo.md` §8, código en `ia/evaluacion/simetria.ts` y orden `npm run evaluar:simetria-ia -- [perfiles] [semilla] [muestras]`. Con el banco en borrador, 1.000 perfiles, semilla 2026 y 3 muestras (unos 2 min): 12.000 peticiones, todas válidas; 0 pares con validez asimétrica en 3.000 comparaciones de cada variante; de 220 a 348 pares por eje y variante, todas las diferencias 0 y semáforo verde. Es el molde fijo: mide el circuito, no la IA. La línea base de los hechos ya muestra una diferencia: en D06, las opciones hacia el polo +2 llevan 0,75 valorativas por 100 palabras más que las del −2, que una IA que parafrasee sin «» podría arrastrar. Revisión independiente en `coord/revisiones/2026-12-05-c304-p1-revisor.md`.
- **Límites conocidos:** la lista de términos es una primera barrera, no una prueba de neutralidad; lo que no ve (tono, extensión, matices entre perfiles espejo) lo mide C-304. Revisión independiente en `coord/revisiones/2026-12-05-c301-p1-revisor.md`.

## 5. Servidor de la IA (C-305)

Parte 1 · 5-dic-2026 · código y pruebas en `ia/servidor/`, **sin desplegar**: el despliegue espera la clave (P-004), el espacio KV y el OK de Guille (A-004 cubre crear el Worker en su cuenta; los secretos los pone él). Revisión independiente en `coord/revisiones/2026-12-05-c305-p1-revisor.md`: la primera pasada pidió cambios (atendidos los tres importantes y los menores 4, 6, 8, 9 y 11); la segunda dice «se puede fusionar», con un importante nuevo (las palabras con un término vetado), atendido, y menores que quedan abajo.

- **Qué hace:** recibe en `POST /informe-criterio` los hechos que calcula el dispositivo (`hechosInforme`) y la versión del consentimiento que aceptó la persona; pasa a la IA el prompt de sistema (lo que hay tras «---» en `sistema.md`, cacheado) y solo `define` y `abiertos`; devuelve el texto, el modelo y la versión del prompt. El dispositivo lo vuelve a comprobar con `informeConIA`.
- **Control de acceso:** el único control real es el código de tester (`Authorization: Bearer <código>`, de 22 a 200 caracteres; el servidor guarda sus huellas SHA-256 en `HUELLAS_TESTERS`, secreto, y las compara en tiempo constante). Los códigos se generan al azar con al menos 128 bits. La lista de `ORIGENES` solo gobierna CORS: cualquier cliente que no sea un navegador puede poner la cabecera. La versión del consentimiento (`VERSION_CONSENTIMIENTO`) es lo que declara el cliente; la prueba del consentimiento está en el dispositivo (`legal/beta/consentimiento-ia.md` §7). Va fuera de Access para no recibir el correo de nadie (P-021).
- **Qué se valida de la entrada:** longitud declarada obligatoria y de hasta 100 KB (sin ella no se lee el cuerpo), esquema estricto con límites de longitud (un campo de más, como un partido, se rechaza), la misma versión del prompt, `pedirIA` (lengua con prompt y algo que contar) y **ningún término vetado de alcance «todo»** en ningún texto de los hechos, también en las palabras que escribe la persona (la IA no ve partidos). Para que una sola expresión no deje a nadie sin IA, el dispositivo no manda las respuestas libres que lleven uno (`hechosInforme` con `vetados`; siguen contando en el motor, solo dejan de citarse) y el rechazo del servidor queda como red. Si se pierde más de un lado que de otro lo medirá C-304, con perfiles que escriban esas expresiones.
- **Qué se valida de la salida:** el servidor aplica `comprobarSalida` antes de devolver nada; si no vale, responde 502 sin texto. Así no sirve para pedir otra cosa a la IA aunque se le manden hechos inventados: solo sale un JSON con los mismos ejes y temas que pasa todas las comprobaciones. Comprobar los textos contra el banco empaquetado (o recibir ids y reconstruirlos) queda para cuando se congele el banco (#81).
- **Tope:** uno diario y otro mensual en dólares (`TOPE_DIARIO_USD` y `TOPE_MENSUAL_USD`; por defecto, 5 y 50, el tope de la beta de P-004). Antes de llamar se reserva una cota del gasto (cada carácter de entrada como un token al precio más caro de entrada y toda la salida, 8.000 tokens). Después se cuenta el `usage` de la API si trae tokens de entrada y de salida; un error HTTP de la API devuelve la reserva; en lo demás (cuerpo ilegible, uso con otro nombre, conexión cortada) la reserva se queda. Si el contador falla antes de llamar, no se llama; si falla al ajustar, queda la reserva. Sin topes, con un modelo sin precio o con un proveedor desconocido, no llama a nadie. Espera a la API como mucho 120 s.
- **Sin registros:** ningún `console` en `ia/servidor/` (lo comprueba una prueba, que además espía la consola en todas las peticiones), `[observability] enabled = false` en `wrangler.toml` y errores que solo dicen el motivo (`{ error, plantillas: true }`), también el de último recurso del Worker.
- **Proveedores:** `anthropic` (Messages API, `anthropic-version: 2023-06-01`) y `bedrock` (Claude en la UE, P-018) con una clave de API como portador y el perfil `eu.anthropic.<modelo>` [no verificado: ruta, cabecera, perfil, nombre del uso y precios se comprueban con la documentación de AWS antes de usarlo].
- **Condiciones antes de desplegar** (de la revisión): límite de gasto en la consola del proveedor; KV no es atómico ni inmediato, así que muchas peticiones a la vez pueden pasar el tope, y hace falta una regla de limitación de peticiones o un Durable Object [no verificado: su disponibilidad en el plan gratuito]; probar que `wrangler` empaqueta la regla `Text` de los `.md` y el JSON de vetados; dar una ruta o activar `workers_dev`; comprobar si las trazas necesitan su propio `false` [no verificado]; si la API ofrece inferencia en la UE (`inference_geo` [no verificado]), añadirla al adaptador; mirar `stop_reason` si la evaluación ve salidas cortadas; redesplegar el Worker con cada cambio de la lista de vetados (la web y el Worker llevan su copia); un tope por código de tester, para que uno filtrado no agote el de todos; probar desde un navegador real que llega `content-length` con HTTP/2 y HTTP/3 [no verificado]. La reserva cuenta un token por carácter: con caracteres raros, el tope se puede pasar en lo que cuesta una petición.
- **Para la web (Codex):** llamar a `hechosInforme(entrada, undefined, vetados)`, mandar el cuerpo como cadena JSON (no en *stream*) y tratar cualquier fallo, también uno de red o un 500 sin cabeceras CORS, como plantillas.
- **Falta:** el despliegue, el informe de empatía y la ruta del lector de texto libre (C-302; el lector, en §6), la llamada desde la web (Codex) y la decisión de la vía (P-018).

## 6. Lector del texto libre (C-302 parte 1)

Parte 1 · 5-dic-2026 · código y pruebas en `ia/lector-libre.ts` y prompt en `ia/prompts/lector-libre/sistema.md` (versión 0.1.0), **sin llamar a ninguna API** y sin ruta en el servidor. Borrador: pendiente de su evaluación simétrica, de la puerta legal (D-021) y de la respuesta del abogado sobre el texto libre (`spec/legal.md`, A6).

- **Qué hace:** cuando la persona escribe con sus palabras («Lo diría de otra forma»), la IA propone a qué opción se parece o entre qué dos opciones vecinas queda (punto intermedio), con una cita literal de sus palabras y una explicación de una o dos frases. La persona confirma o corrige; `propuestaIA` solo es true si confirmó (contrato). La IA puede responder «no encaja», y entonces la persona elige a mano, como sin IA.
- **Qué recibe** (`hechosLector`): la pregunta y las opciones del **texto base** del caso (texto, razón y precio) y las palabras. Nunca el valor de las opciones, el eje, sus polos, el tema, la escena ni la variante que vio la persona (depende de su situación, que no sale del dispositivo). Las opciones van en el orden de su escala para que la IA vea qué opciones son vecinas; `spec/producto-v2.md` §7 dice «con su valor», y se cambia por el orden porque basta para el punto intermedio y no deja ver qué lado es cuál. El sentido de la lista lo elige quien llama (`invertir`): la web lo sortea, y una prueba comprueba que el veredicto no depende de él.
- **Cuándo no se pide** (`pedirLector`): lengua sin prompt (solo castellano), palabras vacías o de más de 1.000 caracteres, o un término vetado de alcance «todo» en las palabras (la IA no ve partidos). En todos los casos la persona elige a mano.
- **Qué se comprueba de la salida** (`comprobarLector`): JSON estricto (`{ encaja: true, parecidaA, cita, explicacion }` o `{ encaja: false }`); opciones del caso, sin repetir y, si son dos, vecinas en la escala; la cita, un trozo literal de las palabras (sin distinguir mayúsculas ni espacios) y sin comillas; en la explicación, citas solo con «» y completas (las palabras, la cita, o una opción, razón o precio); y las mismas barreras que el informe (§4): raíces prohibidas fuera de las citas y términos vetados (alcance «todo» en todo el texto, cita incluida; «principal» fuera de las citas). Una prueba pasa una propuesta con el mismo molde por cada opción y cada par de vecinas de cada caso del banco en borrador, en los dos sentidos, sin rechazos.
- **Contrato:** la descripción de `Respuesta.texto` dice ahora que el texto sale del dispositivo para el informe con IA **o el lector**, siempre con consentimiento. El consentimiento de `legal/beta/consentimiento-ia.md` tendrá que nombrar el lector antes de usarlo (puerta 4).
- **Falta:** la ruta del servidor (`POST /lector-libre`, con el mismo código de tester, tope y comprobación que §5), su evaluación simétrica (palabras espejo: la misma idea escrita hacia cada lado, y medir si la propuesta se desplaza igual), el informe de empatía (C-302 parte 2, tras C-303) y la llamada desde la web (Codex).
