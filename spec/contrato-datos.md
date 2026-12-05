# Contrato de datos de Entenderse · v0.3.0

Versión 0.3.0 · 2-dic-2026 · Tareas C-101, C-103 y C-210 · Es contrato de Claude (`coord/PROTOCOLO.md` §1). Codex propone cambios en `coord/CAMBIOS-CONTRATO.md`.

**Cambios de la 0.3.0 (C-210), incompatibles con la 0.2.0** (§5):
- un voto (canal `votos`) lleva su `legislatura` en números romanos, y solo los votos la llevan. Un archivo de posiciones 0.2.0 con votos deja de validar;
- un enunciado puede llevar `aptoProyeccion: false` si el método lo descarta para proyectar posturas en su eje; entonces no sirve de ancla (CC-001);
- un voto se identifica por candidatura, enunciado y legislatura: votos sucesivos no son duplicados;
- el motor 0.2.0 no compara con enunciados, posiciones ni candidaturas de otro contrato (`contratoCompatible` y `comprobarEvidencias`): un paquete anterior contaría votos como declaraciones y anclas descartadas. El registro de la persona no se comprueba, para que sus respuestas guardadas sigan valiendo.

**Cambios de la 0.2.0.** La 0.1.0 nunca llegó a `main`, así que la 0.2.0 los reúne sin promesa de compatibilidad. Tras la revisión independiente:
- solo una persona valida (politólogo, panel o abogado), nunca una IA;
- en las votaciones, la abstención es `null` y no 0;
- las URL son http o https;
- el registro guarda la orientación sorteada de los ejes;
- la integridad comprueba el tema y las anclas de cada caso.

Además:
- tipo nuevo `medidas`, con las medidas de los programas: candidatura, tema, tipo, resumen, instrumento, calendario, coste, financiación, cita y procedencia;
- en los enunciados, campos opcionales:
  - `explicacion`, que dice qué está en juego en términos neutrales;
  - `argumentos`, con la mejor razón a favor y en contra;
  - `contexto` y `opcionesRazonadas` del test del 29-N;
  - `test29n`, con su número en el test;
- el `ambito` de una candidatura pasa a ser opcional: si no consta con fuente, se omite;
- títulos de fuente de hasta 1.000 caracteres y etiquetas de polo de hasta 200, para acoger el codebook v1 hasta su revisión (C-201).

Este documento resume el contrato para leerlo sin abrir el código. La fuente única es `data/schemas/contrato.ts` (esquemas Zod). De ahí salen:

- los tipos que usa el motor (`core/` los importa solo como tipos, sin cargar Zod);
- los JSON Schema de `data/schemas/json/`, uno por tipo de archivo, con `npm run esquemas`.

`npm run check` valida todos los archivos de datos y falla si los JSON Schema no están al día.

## 1. Dónde vive cada cosa

| Qué | Dónde | Quién lo escribe |
| --- | --- | --- |
| Esquemas y comprobaciones entre archivos | `data/schemas/contrato.ts` e `integridad.ts` | Claude |
| JSON Schema exportados | `data/schemas/json/*.schema.json` | `npm run esquemas` (no se editan a mano). Comprueban la forma, pero **no las reglas entre campos** (un vacío no es un 0, el voto vale como mucho ±1, una respuesta por caso…): esas solo las comprueban el contrato Zod y `npm run check` |
| Datos de ejemplo inventados | `data/ejemplo/` | A mano; sin parecido con ninguna candidatura real |
| Datos reales | `data/*.json` | Scripts de `factory/`; nunca a mano |
| Banco de casos | `content/casos/*.json` | Claude (C-202); revisan Codex y el panel |
| Textos de la interfaz | `content/textos/*.json` | Claude (C-208); los implementa Codex |
| Términos vetados | `content/terminos-vetados.json` | Claude (C-108) |
| Registro de cada persona | Solo en su dispositivo (IndexedDB y copia en archivo) | La web |

## 2. Cabecera común

Cada archivo es un objeto JSON con `meta`:

- `tipo`: ejes, candidaturas, enunciados, posiciones, medidas, casos, situaciones, textos, fuentes, versiones, legislatura, terminos-vetados, registro o resultado. Elige el esquema con el que se valida.
- `version` del archivo y `contrato` con el que valida (hoy, 0.3.0).
- `fecha`, `generadoPor` (el script de `factory/` o «a mano») y `datosDeEjemplo` (`true` solo en `data/ejemplo/`).
- `aviso`, opcional: lo que la web debe enseñar con esos datos. Por ejemplo, «Codificación con IA, pendiente de validación humana».

## 3. Las piezas

### Ejes, bloques y temas (`tipo: ejes`)

- **Eje:**
  - `id` D01…D11, `nombre`, `definicion` y `ancla0`;
  - los dos `polos` (`menos2` y `mas2`), cada uno con `etiqueta` y `ancla`;
  - `uso`: `comparable` (entra en la comparación con candidaturas), `personal` (solo para conocerte) o `pruebas` (eje nuevo, como D11, fuera de la comparación);
  - `orientacion`: `directa`, `invertida` o `sorteo` por persona (spec/producto-v2.md §6.2).

  El signo de los valores es una convención y nunca se muestra.
- **Bloque:** grupo de temas entre los que la persona reparte la importancia.
- **Tema:** `id` T01…T15, su bloque y sus ejes.

### Candidaturas (`tipo: candidaturas`)

Usan el identificador del paquete del 29-N, en mayúsculas y con guiones, con nombre, siglas, ámbito y provincias si constan con fuente, y al menos una cita de fuente.

### Enunciados y posiciones (`tipo: enunciados` y `tipo: posiciones`)

- **Enunciado:** afirmación documentada que ancla los casos.
  - Identificador: AF### y A-Dxx-yy del manual, EN### nuevos y VT#### de votaciones.
  - Lleva su eje y su tema.
  - `direccion`: +1 si estar de acuerdo empuja hacia +2, y −1 si empuja hacia −2.
  - Puede tener un eje secundario con su peso, su origen y sus fuentes.
- **Posición:** de una candidatura en un enunciado, por `canal` (programa, votos, declaraciones o síntesis).
  - **Un vacío no es un 0.** Sin posición documentada, `valor` es `null`, sin margen y con confianza `sin-evidencia`. Una abstención también es una postura desconocida.
  - El `valor` es el **acuerdo con el enunciado**, de −2 (muy en contra) a +2 (muy a favor). En el eje cuenta el valor por la dirección del enunciado (método en `spec/metodo.md` §3.1).
  - Con valor lleva `margen`, `confianza` (alta, media o baja) y `cita`.
  - **El voto vale como mucho ±1** (canal `votos`) y lleva la `legislatura` de la votación, en grafía romana canónica (XIV, no XIIII). Con votos de varias legislaturas seleccionadas, cuenta el de la más reciente; si en ella hubo abstención, la postura queda desconocida y no hereda el voto anterior.
  - `procedencia`: si la codificó una persona o una IA, y su validación humana. Estados: pendiente, validada, corregida o rechazada. Una validación hecha lleva el rol y la fecha, nunca un nombre. Lo codificado por IA y pendiente se marca en pantalla (D-017 y P-022).

### Casos, opciones, variantes y situaciones (`tipo: casos` y `tipo: situaciones`)

- **Caso** (`CA-001`…):
  - versión, tema y eje;
  - escena y pregunta;
  - de 4 a 5 **opciones**;
  - caso hermano (la relación es recíproca);
  - anclas a enunciados;
  - `expres`, que dice si forma parte del conjunto fijo de la versión exprés;
  - ola, «por qué mide», «riesgo de sesgo» y procedencia.
- **Opción** (`CA-001-a`…): texto, su mejor razón, su precio («…, aunque…») y su valor. El valor tiene una parte principal en el eje del caso y, si procede, una secundaria en otro eje con su peso.
- **Variante:** la misma pregunta vista desde una **situación** de «Tu situación».
  - Comparte el ID del caso y de sus opciones: solo cambian los textos.
  - Nunca mueve la posición y nunca sale del dispositivo.
- **Situación:** cada respuesta posible de «Tu situación» (por ejemplo, «Vivo de alquiler»), agrupada por pregunta.

### Registro de la persona (`tipo: registro`)

Lo que la web guarda en el dispositivo:
- idioma y versión del banco;
- respuestas;
- importancias por bloque;
- situaciones;
- letras de la comparación a ciegas, sorteadas una vez y fijas.

Cada respuesta es de uno de estos tipos:
- **opción**;
- **libre**: «Lo diría de otra forma», con la opción o las dos opciones a las que se parece, y si lo propuso la IA;
- **no-claro**, que cuenta como dato;
- **saltar**.

Hay una respuesta por caso. Qué sale del dispositivo, como en `spec/producto-v2.md` §5:
- **la variante vista,** nunca;
- **el contexto personal,** solo si la persona lo pide para su informe con IA;
- **el texto libre confirmado,** solo para el informe con IA, con consentimiento explícito y separado.

Registros y resultados de personas nunca entran en el repo: la prueba del contrato falla si aparecen en `data/` o en `content/`. El registro guarda también la orientación sorteada de los ejes con orientación «sorteo» (`orientaciones`). La validación humana la hace siempre una persona, por su rol (politólogo, panel o abogado): una IA no valida lo que codifica otra IA (D-017).

### Resultado del motor (`tipo: resultado`)

- **Versiones** del motor, el contrato, el banco y los datos, y la **semilla**.
- **Por eje:** si es informable (dos respuestas o más), valor, intervalo, respuestas y «no lo tengo claro».
- **Comparación,** o `null` con el motivo: nada claro, cobertura insuficiente o sin respuestas. Para cada candidatura:
  - si es apta y, si lo es, la coincidencia en porcentaje con su intervalo;
  - casos comunes y ejes comparables;
  - detalle por tema y su puesto con cada uno de los tres métodos.

  Además, si hay empate y entre quiénes.
- **Lecturas del motor:** criterio propio, coincidencias con las propuestas lejanas y puentes.

C-102 fija el método en `spec/metodo.md` y puede ajustar este bloque.

### Textos, fuentes, versiones, legislatura y términos vetados

- **Texto:** clave (`llegada.titulo`), tipo (botón, título, lema, texto, aviso o glosario), castellano y, cuando las haya, las traducciones al catalán, al euskera y al gallego (D-009). Los botones, títulos y lemas pasan además la regla de D-022.
  - **Campos y plurales:** los campos van entre llaves (`{n}`, `{letra}`) y el código los rellena ya escritos. Un texto con plural lleva sus dos formas separadas por « | » («{n} respuesta | {n} respuestas»), con los mismos campos, y el código elige la forma con `Intl.PluralRules` de la lengua.
  - **Catálogo de la web:** `content/textos/interfaz.json` tiene, con su tipo, cada rótulo de la web con la clave `interfaz.<clave en minúsculas con guiones>`; las dos formas de un plural van en la misma entrada («singular | plural»). Desde X-224 (#59) la web lo lee al compilar (`app/rotulos.ts`) y se para si falta un rótulo o un plural no cuadra (C-208).
  - **Textos del recorrido:** `content/textos/recorrido.json` (llegada, «Tu situación», «Importancia», «Tus datos» y aviso a testers) y `content/textos/glosario.json`. Los textos de datos y el aviso a testers son borrador hasta la puerta legal de Guille (D-021).
- **Fuente:** identificador, título, tipo, editor, URL, **fecha de consulta** y SHA-256 si se guarda el original.
- **Versiones:** las versiones actuales del contrato, el motor, el banco, los datos y los textos, y el registro público de cambios.
- **Legislatura:**
  - elección del 29-N y si el resultado es provisional u oficial;
  - escaños totales, participación y constitución de las Cortes;
  - resultados por candidatura y fuentes;
  - **candidaturas de referencia** de la comparación (P-009).
- **Términos vetados:** término, variantes, tipo (nombre, sigla, lema, líder o bandera), candidaturas asociadas, fuente con fecha y **alcance**. Con alcance `todo`, está vetado en cualquier texto. Con alcance `principal`, solo como palabra principal de un botón, un título o un lema: es una palabra común.

### Opiniones por electorado (`tipo: opiniones`, C-303)

Lo que responde cada electorado a una pregunta de un estudio, para «Lo que creemos del otro» (`spec/producto-v2.md` §6.5). Las reglas de uso están en `spec/metodo.md` §9.

- **Opinión:** identificador (`OP-####`), eje, los casos cuya decisión mide la pregunta (el caso y su hermano) y si la **mide** (`decision`) o solo comparte el tema (`mismo-tema`, que no entra en el ejercicio).
- **Estudio:** la fuente (de tipo `estudio`), su número en el catálogo, las fechas de campo y la muestra (ámbito estatal, autonómico o local, territorio y población).
- **Pregunta:** código, texto, tipo de escala y si es literal o una paráfrasis.
- **Electorados:** cómo se forman (recuerdo, intención, simpatía o `mixto`, que no entra en el ejercicio, y a qué elección se refieren), con qué variable del estudio, si las proporciones están ponderadas y, por candidatura (al menos dos), cómo la nombra el estudio, la base sin ponderar (entrevistas reales, nunca una base ponderada publicada), el tamaño efectivo (obligatorio solo si hay ponderación) y una proporción por respuesta.
- **Respuestas:** cada una con su código, su texto y su **sentido** respecto al eje de los casos (−1, 0, +1, o `null` si no se pronuncia). Es una convención interna, como el signo de los valores, y nunca se muestra.
- **Licencia:** `abierta-con-cita`, `con-permiso` o `pendiente`, con su referencia, dirección y fecha de consulta. Con `pendiente` no se publica ninguna cifra (C-112).
- **Reglas que comprueba el contrato:** respuestas hacia los dos polos y una categoría para quien no se pronuncia (si el estudio no la publica, la opinión no se registra salvo que se recalcule con microdatos), uno o dos casos sin repetir, sin códigos, electorados ni grupos del estudio repetidos, territorio en las muestras no estatales, tamaño efectivo si y solo si está ponderada, una proporción por respuesta que sumen 1 (±0,02 de redondeo) y un tamaño efectivo que no supera la base. **La integridad:** el eje, la fuente y las candidaturas existen, la fuente es un estudio y los casos existen, son del mismo eje y, si son dos, hermanos recíprocos; las opiniones de un mismo estudio comparten campo, muestra y licencia.
- El tipo es aditivo: el contrato sigue en 0.3.0 (P-050).

## 4. Qué comprueba `npm run check`

1. Cada archivo de `data/ejemplo/`, `data/`, `content/casos/`, `content/textos/` y `content/terminos-vetados.json` valida contra el esquema de su `meta.tipo`. Los de ejemplo llevan `datosDeEjemplo: true` y los reales, `false`.
2. **Integridad entre archivos** (`data/schemas/integridad.ts`), por separado para el ejemplo y para los datos reales:
   - identificadores únicos;
   - referencias que existen: ejes, temas, bloques, enunciados, candidaturas, fuentes y situaciones;
   - hermanos recíprocos;
   - al menos dos casos exprés por eje;
   - escaños que no superan el total.
3. `data/schemas/json/` coincide con lo que genera el contrato.
4. Las reglas del producto, con pruebas negativas: el vacío no es un 0, el voto vale como mucho ±1, una validación hecha lleva rol y fecha, las opciones son del caso, las variantes no inventan opciones y hay una respuesta por caso.
5. **Ningún nombre de persona en `data/`** (D-025, C-118):
   - Todo texto publicado ya ha pasado por el filtro de la fábrica (`sinNombres` en `factory/migrar-29n.ts`).
   - Los localizadores y los títulos de las fuentes pierden la atribución, y en las citas y las medidas el nombre pasa a «[nombre omitido]».
   - Las URL se conservan.
   - Es una heurística: reconoce tratamientos, cargos, actos, «según…», nombres de pila con apellido (también con «de la»), apellidos sueltos tras «Gobierno de…», «legislación de…» o «etapa de…», y párrafos que empiezan por una persona. Respeta instituciones, lugares, medios y programas con nombre de persona («ayudas…», «Fundación…»).
   - Lo que se le escape se corrige en el filtro, o, si no hay regla general, en la revisión manual del repo privado (`manual29n/revision-nombres.json`, por registro y campo), y se regenera (P-041). La revisión vive fuera del repo público porque lleva los nombres.
   - La revisión declara la huella del paquete que revisó (`node factory/migrar-29n.ts --huella`). Si falta, está mal formada o es de otra versión del paquete, la fábrica no genera nada y no toca `data/`.
   - La prueba comprueba, además, por identificador y sin imprimir el texto, los registros que señalaron las revisiones. Sus errores solo dan archivo, registro y campo: la CI es pública.

## 5. Versiones y cambios

- El contrato sigue versión semántica.
  - **Parche:** aclaraciones que no cambian qué valida.
  - **Menor:** campos opcionales nuevos.
  - **Mayor:** cualquier cambio que haga inválido un archivo que antes valía.
  - **Antes del lanzamiento (versión mayor 0),** como permite la versión semántica, ese cambio sube la menor y no la mayor, y se declara incompatible en la cabecera de este documento. Por eso el motor solo acepta evidencias de su misma versión mayor y, en 0.x, de su misma menor.
- Cada cambio sube `VERSION_CONTRATO`, regenera los JSON Schema y entra en el registro de `versiones`.
- Codex no edita `data/schemas/`: propone en `coord/CAMBIOS-CONTRATO.md`.

## 6. Pendiente para las tareas siguientes

- **Casos en varias lenguas (D-009):** las traducciones llegan después del lanzamiento. La forma (carpetas por lengua con los mismos ID) se fija con el banco, en C-202, y la prueba del contrato la acogerá entonces.

- **C-102:** el método del motor (`spec/metodo.md`) puede ajustar el resultado: cómo cuenta «no lo tengo claro», y qué son exactamente los puentes y las coincidencias lejanas.
- **C-103:** la migración del 29-N decide cómo se pasan los identificadores del manual (AF###, A-Dxx-yy y AFI-####) y deja todo lo codificado por IA como pendiente de validación.
- **C-201:** el codebook v2 fija los polos, las anclas y la orientación de D01–D11.
- **C-204:** las posiciones por caso, a partir de los enunciados.
