# Revisión independiente · Cobertura de opiniones por electorado (C-303 parte 0)

**Fecha:** 5-dic-2026. **Material:** `fuentes/investigacion/2026-12-05-empatia-cobertura.mjs` y `.md` (sin commit en `claude`). **Método:** ejecuté el script y recalculé por otra vía (parser CSV propio, unión base↔enlace↔distribución, cruce con `correspondencias_opinion.csv` y `data/enunciados.json`). Ningún porcentaje ni texto de las fuentes se copia aquí.

## Veredicto

**Se puede fusionar con menores** una vez corregido el hallazgo 1 (cifra errónea en el texto) y anotados el 2 y el 3, que matizan la base del método. El recuento central (7 de 50 anclas, 3 del CIS, todas en D02; seis ejes sin datos) se sostiene.

## Lo que cuadra

- Lectura de CSV: mi parser da las mismas filas (bases 2237, enlaces 2673, distribuciones 12358); ningún enlace sin base, ninguna incoherencia de estudio, grupo o tipo entre base y enlace, ningún `base_id` repetido.
- Recuerdo de 2023 e intención de 2026 nunca se mezclan: la clave de grupo lleva el tipo (`.mjs:119`, `:135`) y el recuento «al menos cuatro» usa solo recuerdo (`.mjs:151`).
- 60 casos, 50 anclas; las 7 anclas con ≥ 100 en ≥ 4 electorados son A-D01-08, A-D02-01, A-D02-02, A-D02-07, AF022, AF035 y AF066; las cuatro grandes son siempre las mismas en las 7.
- Tabla por electorado del `.md` (`:39-44`): mínimos, medianas y rangos coinciden con la salida (p. ej. el menor de los cuatro: mínimo 130, mediana 141; el siguiente bloque: 0 a 2 anclas, mínimos 50 a 53, medianas 56 a 62).
- Margen: 0,98/√130 ≈ 8,6 y 0,98/√141 ≈ 8,3 puntos; «±8 a 9» es correcto.
- Por tema (`:50`): 28/29/29 en D01, D02 y D06 y 2 a 8 en el resto, como la salida.
- Punto 3 del encargo (ids perdidos): **no se pierde ninguna ancla por id**. Solo 3 filas de `correspondencias_opinion.csv` tienen original ≠ consolidada (dos enunciados originales del modelo A que pasan a A-D07-02 y A-D09-04), y ninguno de los cuatro ids está en el banco. Las 7 anclas del banco presentes en correspondencias son exactamente las 7 con enlace.
- Neutralidad: el `.md` y el código fuente no nombran partidos; trata a los electorados por tamaño y con el mismo molde. Los nombres solo salen en la consola al ejecutar, no en el repo.

## Hallazgos

1. **Importante · Desglose de fuentes erróneo.** `.md:35` dice «Las otras cuatro son de 40dB (una) y de More in Common (dos)»: suma 3, no 4. La propia tabla (`.md:24-25`) y la salida dan 40dB en D01 y en D02 (A-D01-08 y A-D02-01). **Corrección:** «de 40dB (dos, en D01 y D02) y de More in Common (dos, en D04 y D07)».

2. **Importante · El umbral se aplica a bases de distinto tipo.** El `.md` (`:14`) y P-054 fijan «100 casos sin ponderar», pero el script toma `n` sin mirar `tipo_n` (`.mjs:96`). En 24 bases por voto `tipo_n` = «base ponderada publicada, redondeada» (CIS-3572 y otros dos estudios), entre ellas las cinco de AF022, una de las 3 anclas del CIS. Para los cuatro electorados grandes no cambia nada (todas muy por encima de 100), pero el grupo pequeño que «alcanza 100 en dos anclas» (`.md:46`) lo hace en una de ellas con una base ponderada de 116, y las columnas de n mínimo y mediano mezclan ponderado y sin ponderar. **Corrección:** que el script cuente aparte (o marque) las bases con `tipo_n` ≠ «casos sin ponderar» y el `.md` diga «una de las dos, con base ponderada publicada»; o fijar en P-054 qué `n` cuenta cuando el estudio solo publica la ponderada.

3. **Importante · Dos de las 7 anclas no tienen distribución con su propio id.** AF035 y AF066 (las dos de More in Common) tienen enlaces por voto, pero en `opiniones_distribuciones.csv` la distribución de esas bases está guardada con otro enunciado (A-D04-03 y A-D07-02), porque cada pregunta mapea a dos enunciados y el paquete conserva una sola distribución. El script lo rotula «Enunciados con alguna distribución por voto» (`.mjs:106`) aunque cuenta enlaces (62 enlaces por voto no tienen fila en distribuciones). Además, en `data/enunciados.json` AF066 y A-D07-02 van en direcciones opuestas en el mismo tema y comparten pregunta con el mismo `signo_pregunta`, lo que hay que revisar antes de usar esa cifra. **Corrección:** cambiar el rótulo a «con algún enlace por voto»; en el `.md`, nota de que 2 de las 7 son preguntas compartidas con otro enunciado y que su sentido está por comprobar (encaja con el primer «Límite», pero hoy no se dice).

4. **Menor · El margen citado no corresponde a la vía CIS.** `.md:46` toma el peor caso (130 a 141), que sale de 40dB y More in Common. En las 3 anclas del CIS el menor de los cuatro electorados grandes nunca baja de unos 300 casos. Como la implicación 1 es «solo el CIS», conviene decirlo para no exagerar la fragilidad. Además el script ya da n efectivo de Kish, así que se puede dar el margen con el efecto del diseño en vez de «sin contar». **Corrección:** añadir «con las 3 anclas del CIS, el menor supera los 300 casos».

5. **Menor · El techo por tema cuenta enunciados, no preguntas, y no separa fuentes.** Con preguntas distintas el techo baja (D01: 24 en vez de 28; D02 y D06: 25 en vez de 29; D04: 4 en vez de 6), porque una pregunta enlaza con dos enunciados («contar su base una sola vez», `correspondencias_opinion.csv`). Y la vía 2 de la implicación 4 («enunciados del CIS del mismo tema») pide la cifra solo del CIS: unos 16 a 17 enunciados en los ejes con T01, 3 en D04 y 4 a 6 en D08 y D10. **Corrección:** en `.mjs:173` contar `estudio:pregunta` distintos y añadir una columna CIS; actualizar `.md:50`.

6. **Menor · Comentario que no describe el código.** `.mjs:147` dice «datos para todos los grupos grandes a la vez», pero el filtro es «≥ 4 grupos de recuerdo» (`:152`). La variable `grandes` (`:148`) incluye un grupo pequeño y solo se usa para el recuento de la línea 158. **Corrección:** ajustar el comentario y renombrar la variable (p. ej. `gruposConBase`).

7. **Menor · Tamaños de base de More in Common en el repo público.** La fila de intención de 2026 (`.md:44`) y el mínimo 130 de `.md:41` y `:46` salen solo de More in Common. No son porcentajes ni microdatos, pero `spec/legal.md:25` excluye «tablas» de More in Common sin permiso. El riesgo es bajo porque son metadatos y rangos. **Corrección opcional:** indicar que la fila de intención de 2026 sale de un único estudio pendiente de permiso, o dejar solo los rangos de los estudios con licencia.

8. **Menor · Referencias.** `.md:11`: el paquete es la síntesis 1.2, «edición del 24 de noviembre» con fuentes hasta el 23 (README del paquete); «cerrada el 23-nov» es ambiguo. `.md:50`: la regla de enunciados compuestos es C-210 (`spec/metodo.md:53`), no C-204. `.md:11` dice que el paquete no mezcla recuerdo e intención, y `spec/producto-v2.md` §6.5 avisa de que `opiniones_votantes.csv` sí los mezcla. Es cierto para bases y enlaces, que llevan `tipo_grupo`: conviene decir «el paquete los distingue en `tipo_grupo`». **Corrección:** ajustar esas tres frases.

## Implicaciones de diseño

Se siguen de los datos. «Cabe hoy en un eje con el CIS» es exacto; la regla de simetría (implicación 2) es coherente con que las 7 anclas tengan los mismos cuatro electorados. «Los de ámbito autonómico quedan fuera» es algo categórico para un grupo que llega a 100 en dos anclas (una con base ponderada; hallazgo 2), aunque la conclusión práctica se mantiene. No veo exageración en el sentido contrario.

## Respuesta de Claude (5-dic)

Todos los hallazgos atendidos en el script y el informe:

1. Desaparece la frase: con el umbral corregido las anclas pasan a 6 (dos de 40dB y dos de More in Common).
2. El umbral solo cuenta bases de «casos sin ponderar» (`basta`); las 24 ponderadas se cuentan aparte y salen de mínimos y medianas. Resultado: 6 anclas (antes 7) y 2 del CIS (antes 3).
3. El rótulo dice «enlace»; el script lista los enunciados cuya distribución está con otro id (AF035 y AF066 entre las anclas) y el informe avisa del signo de AF066 frente a A-D07-02.
4. Margen con la n efectiva de Kish de las anclas del CIS (unos 70 casos, unos ±12 puntos).
5. El techo por tema da también preguntas distintas y enunciados del CIS.
6. Comentario y variable (`conBase2023`) corregidos.
7. El informe ya no da tamaños de base que salgan solo de estudios con licencia pendiente.
8. Edición del paquete, «distingue en `tipo_grupo`» y la regla citada por `spec/metodo.md` §3.1.
