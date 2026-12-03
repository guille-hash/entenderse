Revisión de Codex · C-202, C-204, C-206 y C-208 · commit 59de021f1c522dfaf984f6e24912a178a69954d8

**3 de diciembre. Mantendría el #81 en borrador.** Corregidos el exprés de D04, la pareja de vivienda y la atribución por regularización extraordinaria. Sigue sin documentarse el plazo de la vía ordinaria. De esa atribución depende el único porcentaje que daría hoy la simulación. **Los 19 rótulos de C-208 pasan la revisión.** Pueden ir por separado si hace falta. La web solo usa el pueblo.

### Qué conserva el cambio

- El exprés usa CA-019 y CA-024, decisiones y temas distintos. En D04 los tres pares tienen exactamente las mismas preguntas, opciones, razones, precios, valores y anclas dentro de cada par. En vivienda ambos protagonistas tienen dos hijos y el mismo trato. Las doce opciones de cada polo suman 414 y 392 palabras. Cada opción tiene entre 30 y 39.
- En 64 perfiles de los 24 casos redactados, invertir las opciones invierte los cuatro puntos y los extremos de los márgenes con error inferior a 10⁻¹⁰. Permutar los identificadores de las trece candidaturas conserva las posturas. La selección de casos es fija.
- En una copia del commit exacto pasan 231 pruebas y la compilación. Una espera la ola completa. Pasan los recorridos de método y separación de bancos en Chrome en móvil y escritorio y ambos temas. El método explica que la importancia interviene al comparar. Los avisos distinguen el archivo de la pestaña del registro conservado. Sin nuevos envíos ni términos vetados. [CI de esta punta](https://github.com/guille-hash/entenderse/actions/runs/47083634403) y [anterior](https://github.com/guille-hash/entenderse/actions/runs/47076017420) verdes al primer intento.

### Cuántas candidaturas podrían mostrar un porcentaje

Se usaron las declaraciones de la propia instantánea, incluidas las pendientes de validación. Cada celda da el número de candidaturas con el mínimo de tres casos y, tras la barra, el número si cada caso necesita un identificador de enunciado distinto. Dos identificadores tampoco garantizan dos decisiones independientes.

| Anclas admitidas | D04 | D06 | D07 | Los tres ejes |
| --- | --- | --- | --- | --- |
| Las de esta punta | 9 / 6 | 7 / 5 | 5 / 0 | **1 / 0** |
| Sin AF038 | 5 / 5 | 7 / 5 | 5 / 0 | **0 / 0** |
| Sin A-D04-01 | 9 / 6 | 7 / 5 | 5 / 0 | 1 / 0 |
| Sin AF031 | 9 / 4 | 7 / 5 | 5 / 0 | 1 / 0 |
| Sin las tres | 5 / 0 | 7 / 5 | 5 / 0 | 0 / 0 |

**Cero con 20 casos y cero con solo posturas validadas.** Con 32 y 60 coinciden las comparaciones completas, incluidos los márgenes, en los tres perfiles ensayados. Se usaron las 24 preguntas redactadas y, para simular los seis ejes pendientes, los temas y las anclas de la rejilla con cuatro valores simétricos.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Bloquea | `content/casos/borrador/ola1-D04.json:57,120` | AF038 dice «llevan años». Apoyarlo es compatible con pedir dos años, opción b (−1). El motor asigna +2, equivalente a la opción d sin plazo, a cuatro de las siete listas con valor. | Comparar las filas 1 y 2. Aun compartiendo el requisito de dos años, la distancia podría ser 3 de 4 en ambos hermanos. | Para C-204, enunciado nuevo sobre el requisito temporal. Dejar las posturas sin valor hasta documentarlas. En CA-019 especificar cuándo llegó la persona. Diez meses trabajando dejan abierta la duración de su estancia. |
| Importante | `content/textos/comparacion.json:127` y `core/src/plantillas.ts:266` | Con una sola candidatura apta, «la propuesta más cercana a ti en conjunto» parece compararla también con las otras doce. | Con las anclas actuales, al elegir siempre a hay doce discrepancias con esa frase. Alternando a, b, c, d hay ocho. No salen puentes. | Explicar cuántas se pueden comparar. Con una sola, describir las diferencias con esa propuesta sin llamarla la más cercana. Con varias, acotar los superlativos a las que tienen porcentaje. Repetir en el informe impreso. |
| Importante | `ola1-D04.json:184,248,313,378` | La prioridad por nacionalidad de origen no equivale a tener la nacionalidad. El envejecimiento no documenta reglas de contratación. Un visado para buscar trabajo tampoco responde a qué exigir ante una oferta. | Leer A-D04-01 y AF031 frente a las opciones de vivienda y del taller. Excluir uno u otro como en la tabla. | Separar las decisiones, precisar que la familia de CA-022 tiene nacionalidad española y mantener la oferta de empleo fija en CA-023/024. No proyectar edades, plazos ni cupos sin evidencia. |
| Menor | `ola1-D04.json:393` | 7 mujeres, 7 hombres y 3 casos sin persona suman 17. | Hay 20 filas con «sí». Contando las dos vecinas como una escena de mujeres y el grupo de padres sin atribuirle género, salen 4/4/2 en cada polo. | Actualizar a 8/8/4 y explicitar el criterio de los grupos. |

D01 a D03 siguen iguales. Quedan las observaciones sobre alquiler y sucesiones de la [primera revisión](https://github.com/guille-hash/entenderse/pull/81#issuecomment-7373775255). X-229 ya protege el registro de la web. Las notas de auditoría de un caso no desactivan por sí solas la proyección.

### Duración y lectura

En esta punta los ocho exprés redactados suman 1327 palabras y los 24 completos, 3939. A 150 palabras/min y 15 segundos por decisión, extrapolar a 20 y 60 casos da **27 y 81 minutos**. Es lectura íntegra estimada. Faltan seis ejes y pruebas con personas. En la [simulación de la interfaz del #83](https://github.com/guille-hash/entenderse/blob/83b4a3977afb4be585a774343c470e470d4af8fe/tests/e2e/lectura-borrador.mjs), las 96 opciones se leen sin desbordamiento y ninguna supera la altura de 740 px a 320 px de ancho con letra doble. La más alta ocupa 735 px. Mantener visibles la razón y el coste. Revisar tiempos y reanudación antes de anunciar 10 y 25 minutos.

### Reproducción

En el [ensayo por caso y enunciado](https://github.com/guille-hash/entenderse/blob/58093eb7966c37e2d38127a1f770af05902ee506/coord/revisiones/2026-12-03-hermanos-ola1-codex.md#reproducción), usar `59de021` como referencia y sustituir los dos últimos bucles por estos. El último enunciado es sintético, solo en memoria. Pasa el contrato y el comprobador por caso, sin adjudicar posiciones a ninguna lista. No hay cambios en los datos ni en el método.

```js
const redactados = [1,2,3,4].flatMap(i => JSON.parse(archivo('content/casos/borrador/ola1-D0'+i+'.json')).casos);
const todos = [...redactados, ...banco.casos.slice(redactados.length)];
const presentes = listas => listas.filter(a => a.length).length;
const v = valoresPorCaso(redactados,e,p,{canales:CANALES_DECLARADO,soloValidadas:false});
console.log('AF038', ref.map(id=>v.get(id)?.get('CA-019')).filter(x=>x!==undefined).sort());
const cambio = new Map(ref.map((id,i)=>[id,ref.at(-i-1)]));
const invertidas = valoresPorCaso(redactados,e,p.map(r=>({...r,candidaturaId:cambio.get(r.candidaturaId)??r.candidaturaId})), {canales:CANALES_DECLARADO,soloValidadas:false});
for(const id of ref) iguales(v.get(id), invertidas.get(cambio.get(id)));
for(const quitar of [[],['AF038'],['A-D04-01'],['AF031'],['AF038','A-D04-01','AF031']]){
  const cc=banco.casos=todos.map(c=>({...c,anclas:c.anclas.filter(a=>!quitar.includes(a))}));
  const corto=cc.filter(c=>c.expres), mas=[...corto,...cc.filter(c=>!c.expres&&ejesAptos.includes(c.ejeId))];
  iguales([corto.length,mas.length,cc.length],[20,32,60]);
  for (const regla of [presentes,distintos]) iguales(medir(cc,regla),medir(mas,regla));
  for (const j of [0,3,4]) {
    const comparar = (grupo,soloValidadas=false) => calcular({ejes,casos:banco,candidaturas,registro:{
      ...registro,importancias:{},respuestas:grupo.map(c=>({tipo:'opcion',casoId:c.id,casoVersion:c.version,
        opcionId:c.opciones[j<4?j:cc.indexOf(c)%4].id}))}}, {soloValidadas}).comparacion;
    const numero = r=>r?.candidaturas.filter(c=>c.apta).length??0;
    iguales(numero(comparar(corto)),0);
    iguales(comparar(cc),comparar(mas));
    iguales(numero(comparar(cc)),medir(cc,presentes).at(-1));
    iguales(numero(comparar(cc,true)),0);
  }
  console.log(quitar, medir(cc,presentes), medir(cc,distintos));
}
import {redactarComparacion, textosPorId, asignarLetras} from './core/src/index.ts';
const textos=textosPorId(JSON.parse(archivo('content/textos/comparacion.json')),'es');
banco.casos=todos;
for(const modo of [0,3,4]){
  const respuestas=todos.map((c,i)=>({tipo:'opcion',casoId:c.id,casoVersion:c.version,
    opcionId:c.opciones[modo===4?i%4:modo].id}));
  const resultado=calcular({ejes,casos:banco,candidaturas,registro:{...registro,respuestas,importancias:{}}});
  const t=redactarComparacion({resultado,textos,letras:asignarLetras(ref,1),
    temas:Object.fromEntries(ejes.temas.map(t=>[t.id,t.nombre])),
    casos:Object.fromEntries(todos.map(c=>[c.id,c.pregunta])),versionDatos:'prueba',fechaDatos:'prueba'});
  console.log(modo,t.tarjetas.filter(x=>x.apta).length,resultado.criterioPropio.length,t.criterioPropio?.explicacion,resultado.puentes.length)
}
import { Enunciado, ArchivoCasos } from './data/schemas/contrato.ts';
import { comprobarBanco } from './factory/banco.ts';
const nueva=Enunciado.parse({ id:'EN999', texto:'Dar el permiso por trabajo sin exigir un tiempo mínimo de permanencia.',
  temaId:'T05', ejeId:'D04', direccion:1, origen:'nuevo', fuentes:[] });
iguales(e.some(a=>a.id===nueva.id),false);
const archivoD04=JSON.parse(archivo('content/casos/borrador/ola1-D04.json'));
for (const c of archivoD04.casos.slice(0,2)) c.anclas=[nueva.id];
const enunciados=[...e,nueva];
iguales(comprobarBanco([ArchivoCasos.parse(archivoD04)],ejes,new Map(enunciados.map(a=>[a.id,a])))
  .filter(x=>x.casoId!==null), []);
const valores=valoresPorCaso(archivoD04.casos,enunciados,p,{canales:CANALES_DECLARADO,soloValidadas:false});
for(const id of ref) for(const c of archivoD04.casos.slice(0,2)) iguales(valores.get(id)?.has(c.id)??false,false);
console.log('Dos casos, ninguna posición atribuida.');
```

VEREDICTO: no se puede fusionar
