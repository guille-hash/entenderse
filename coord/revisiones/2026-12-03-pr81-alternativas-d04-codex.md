Revisión de Codex · C-202, C-204 y X-205 · commit 83be14af3dfa9cbae5e4ed5fca2b2666d7e213b5

**Respuesta sobre los dos cambios de diseño de D04.** Complementa la [revisión de las 96 opciones](https://github.com/guille-hash/entenderse/pull/81#issuecomment-7373775255).

1. **Sí, sustituir CA-020 por CA-024 en el exprés conserva exactamente la comparación de 32 y de 60 casos**, incluidos los márgenes y los puentes. Cambia lo que se pregunta en el mapa de 20. Los cuatro casos de ampliación en D04 serán 020, 021, 022 y 023. Intercambiar el género de los protagonistas de 020 y 024 conserva también el reparto global.
2. **Una pareja solo sobre vivienda o solo sobre sanidad conserva las mismas candidaturas con porcentaje en los tres ejes**, a igualdad de fuentes. Cambia la base de la comparación. Se pierde una decisión distinta y los porcentajes y puentes pueden cambiar. Si falta evidencia de la regularización, esa pérdida importa. Preferiría dar un espejo a cada política y dejar tiempo para documentarlas. Si solo caben tres decisiones en D04, elegir por coherencia de las preguntas, sin optimizar qué listas alcanzan el mínimo.

### Tres fuentes de variación

Se simularon los 24 casos del borrador y las 36 escenas restantes de la rejilla con cuatro valores simétricos por opción. Para comparar dos hermanos de solo sanidad o de solo vivienda, ambos toman el tema y las anclas del caso elegido. Es una simulación, pendiente de la nueva escena. En todas las filas, **cero** porcentajes con solo 20 casos. La comparación de 32 coincide con la de 60 tanto al responder siempre en cada extremo como al alternar las cuatro opciones. Pesos iguales y solo declaraciones. Ninguna lista recibe una posición por un voto o por un dato ausente.

En la tabla cada pareja de cifras indica cuántas listas llegan a tres casos en D04 y cuántas lo hacen si cada caso requiere un **identificador de enunciado distinto**. Un identificador nuevo tampoco garantiza una decisión independiente. La última columna respeta los tres ejes a la vez.

| Declaraciones admisibles, pendientes de validar | Sanidad y vivienda | Dos de vivienda | Dos de sanidad | Total en los tres ejes, cualquiera de las tres parejas |
| --- | --- | --- | --- | --- |
| Todas | 11 / 10 | 10 / 10 | 11 / 10 | 2 / 0 |
| Sin A-D04-05 | 9 / 9 | 9 / 6 | 9 / 6 | 1 / 0 |
| Sin A-D04-05, AF038, A-D04-01 ni AF031 | 5 / 4 | 5 / 0 | 4 / 0 | 0 / 0 |

D06 conserva 7 / 5 y D07 conserva 5 / 0 en todos los ensayos. Al exigir enunciados distintos, el resultado global depende también de documentar nuevas decisiones de D07. Por eso la igualdad del total por sí sola no basta para escoger hermanos.

| Gravedad | Archivo y línea | Problema | Reproducción | Propuesta |
| --- | --- | --- | --- | --- |
| Bloquea | `content/casos/borrador/ola1-D04.json:58,122` | Una de las dos candidaturas con porcentaje debe su aptitud a atribuirle la vía ordinaria a partir de una regularización extraordinaria. | Comparar las dos primeras filas de la tabla manteniendo D06 y D07 fijos. | Dejar ese dato ausente. Volver a probar con nuevas fuentes de C-204 y con el filtro de validación. |

### Reproducción

En el ejemplo de [cobertura de los hermanos](https://github.com/guille-hash/entenderse/blob/58093eb7966c37e2d38127a1f770af05902ee506/coord/revisiones/2026-12-03-hermanos-ola1-codex.md#reproducción), usar `83be14a` como referencia y sustituir los dos bucles finales por los siguientes. Además de comparar resultados completos, se comprueba la identidad de las candidaturas aptas sin imprimir nombres.

```js
const base = [...[1,2,3,4].flatMap(n =>
  JSON.parse(archivo('content/casos/borrador/ola1-D0' + n + '.json')).casos),
  ...banco.casos.slice(24)];
const presentes = listas => listas.filter(a => a.length).length;
const original = [];
for (const par of ['actual', 'cambiar exprés', 'vivienda', 'sanidad']) {
  for (const quitar of [[], ['A-D04-05'], ['A-D04-05', 'AF038', 'A-D04-01', 'AF031']]) {
    const cc = banco.casos = structuredClone(base);
    if (par !== 'actual') { cc[19].expres = false; cc[23].expres = true; }
    const otro = par === 'vivienda' ? [20,21] : par === 'sanidad' ? [21,20] : null;
    if (otro) {
      const [i,j] = otro;
      cc[i].temaId = cc[j].temaId;
      cc[i].anclas = cc[j].anclas;
    }
    for (const c of cc) c.anclas = c.anclas.filter(id => !quitar.includes(id));
    const corto = cc.filter(c => c.expres);
    const mas = [...corto, ...cc.filter(c => !c.expres && ejesAptos.includes(c.ejeId))];
    iguales([corto.length,mas.length,cc.length],[20,32,60]);
    const filas = medir(cc, presentes), ids = medir(cc, distintos);
    iguales(medir(mas,presentes),filas);
    iguales(medir(mas,distintos),ids);
    for (const modo of [0,3,4]) {
      const comparar = grupo => calcular({ejes, casos:banco, candidaturas,
        registro:{...registro, importancias:{}, respuestas:grupo.map(c => ({
          tipo:'opcion', casoId:c.id, casoVersion:c.version,
          opcionId:c.opciones[modo===4 ? cc.indexOf(c)%4 : modo].id
        }))}}).comparacion;
      iguales(comparar(corto).candidaturas.filter(c => c.apta).length, 0);
      const resultado = comparar(cc);
      iguales(comparar(mas),resultado);
      iguales(resultado.candidaturas.filter(c => c.apta).length,filas.at(-1));
      const k = quitar.length * 5 + modo;
      if (par === 'actual') original[k] = resultado;
      if (par === 'cambiar exprés') iguales(original[k], resultado);
      const aptas = r => r.candidaturas.filter(c => c.apta).map(c => c.candidaturaId).sort();
      iguales(aptas(original[k]),aptas(resultado));
      if (filas.at(-1)) iguales(typeof aptas(resultado)[0], 'string');
    }
    console.log(par,quitar.length,filas,ids);
  }
}
```

VEREDICTO: no se puede fusionar
