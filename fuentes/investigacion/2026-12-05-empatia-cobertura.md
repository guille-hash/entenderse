# Cobertura de las opiniones reales por electorado sobre el banco (C-303 parte 0)

**Fecha:** 5-dic-2026. **Tarea:** C-303 («Lo que creemos del otro»). **Reproducible:** `node fuentes/investigacion/2026-12-05-empatia-cobertura.mjs` (lee el paquete del 29-N del repo privado `entenderse-fuentes` y el banco en borrador del #81; solo imprime recuentos).

## Para qué

«Lo que creemos del otro» (`spec/producto-v2.md` §6.5) compara lo que la persona cree que piensa cada electorado con lo que piensa de verdad, en los temas del banco. Antes de diseñar el ejercicio hay que saber sobre qué casos hay datos reales por electorado, de qué fuente y con qué tamaño de base. Este inventario no enseña ningún porcentaje: solo cuenta.

## Material

- **Opiniones:** `opiniones_bases.csv`, `opiniones_enlaces.csv` y `opiniones_distribuciones.csv` del paquete del 29-N (síntesis 1.2, del 24-nov-2026, con lo publicado hasta el 23-nov). Cada base es un estudio, una pregunta y un grupo; el enlace la une a un enunciado del manual. Se usan solo los grupos por voto: recuerdo de 2023 e intención o simpatía de 2026, que el paquete distingue en `tipo_grupo` y aquí no se mezclan.
- **Estudios con grupos por voto:** del CIS, de 40dB y de More in Common.
- **Banco:** las anclas de los 60 casos de `content/casos/borrador/ola1-D01.json` a `ola1-D10.json` (50 anclas distintas).
- **Umbral provisional:** una base de al menos 100 casos sin ponderar por grupo (P-054). Las 24 bases por voto que el paquete da como «base ponderada publicada» no cuentan para el umbral, porque no son casos.

## Resultados

### Por ancla

Solo **6 de las 50 anclas** tienen datos por voto con base suficiente en al menos cuatro electorados, y se concentran en cuatro ejes: D01 (1), D02 (3), D04 (1) y D07 (1). **D03, D05, D06, D08, D09 y D10 no tienen ninguna ancla con datos por voto.**

La tabla cuenta anclas con algún enlace por voto, antes de aplicar el umbral:

| Eje | Anclas | Con enlace por voto | CIS | 40dB | More in Common |
| --- | --- | --- | --- | --- | --- |
| D01 | 5 | 1 | 0 | 1 | 0 |
| D02 | 8 | 4 | 3 | 1 | 0 |
| D03 | 6 | 0 | 0 | 0 | 0 |
| D04 | 4 | 1 | 0 | 0 | 1 |
| D05 | 3 | 0 | 0 | 0 | 0 |
| D06 | 5 | 0 | 0 | 0 | 0 |
| D07 | 4 | 1 | 0 | 0 | 1 |
| D08 | 5 | 0 | 0 | 0 | 0 |
| D09 | 5 | 0 | 0 | 0 | 0 |
| D10 | 5 | 0 | 0 | 0 | 0 |

Con el umbral, de las 6 anclas **solo 2 son del CIS** (las dos en D02; la tercera del CIS de D02 solo tiene bases ponderadas publicadas). Las otras cuatro son de 40dB (dos) y de More in Common (dos), cuyos datos no tienen licencia comprobada para la web (P-027 para More in Common; 40dB no figura en `spec/legal.md`, **[no verificado]**: sus condiciones de reutilización).

**Distribuciones con el id de otro enunciado.** Siete enunciados enlazados no tienen distribución con su propio id, porque la pregunta se comparte con otro enunciado y la distribución se guardó con el de este. Dos son anclas del banco, ambas de More in Common: AF035 (con A-D04-03) y AF066 (con A-D07-02). En el segundo par los dos enunciados van en direcciones opuestas y el paquete les da a la pregunta el mismo signo: hay que revisarlo antes de usar esa pregunta para cualquiera de los dos.

### Por electorado

Los tamaños de base salen del script, que imprime la tabla completa. En resumen:

- Los cuatro electorados de mayor tamaño (recuerdo de 2023) tienen base suficiente en las mismas 6 anclas.
- Del resto de grupos de recuerdo de 2023, uno llega a 100 casos sin ponderar en una ancla y los demás en ninguna; sus bases sin ponderar están entre 50 y 63 casos. En la práctica, los electorados de ámbito autonómico quedan fuera con encuestas nacionales.
- Los grupos de intención o simpatía de 2026 solo aparecen en dos anclas, ambas de un estudio cuya licencia está pendiente (no se dan aquí sus tamaños por la misma razón).

En las dos anclas del CIS, el menor tamaño efectivo (Kish) entre los grupos con base suficiente es de unos 70 casos: un margen de error de unos ±12 puntos al 95 % en una proporción del 50 %. Con ese margen, solo se pueden enseñar diferencias grandes entre lo que la persona estima y el dato.

### Por tema (techo)

Si se aceptara un enunciado del mismo tema aunque no sea ancla del caso, la cobertura sube en D01, D02 y D06, porque comparten T01 (27 a 29 enunciados, 22 a 24 preguntas distintas, 15 a 17 enunciados con datos del CIS en cuatro electorados), y se queda en 2 a 6 enunciados en los demás ejes (2 a 4 del CIS). Es un techo, no una cobertura: un enunciado del mismo tema no mide por fuerza la decisión del caso, y usarlo así repetiría el problema de las anclas parciales (la regla de enunciados compuestos de `spec/metodo.md` §3.1).

## Lo que implica para el diseño

1. **Con anclas exactas y solo el CIS, el ejercicio cabe hoy en un eje** (D02, dos anclas). No basta para el lanzamiento.
2. **Simetría:** cualquier diseño tiene que enseñar los mismos electorados en todos los temas en que se use, con el mismo umbral; si un electorado no llega al umbral en un tema, ese tema no se usa para nadie o se dice para todos que falta ese dato. Nunca se rellena con otro estudio para un solo electorado.
3. **Ámbito autonómico:** los electorados de ámbito autonómico quedan casi siempre fuera con encuestas nacionales. Hay que decirlo en la página de método con la misma frase para todos, no omitirlo.
4. **Vías para ampliar la cobertura,** a decidir en P-054:
   - buscar en los barómetros del CIS (microdatos abiertos, con cita) preguntas que midan las decisiones de los casos y cruzarlas por recuerdo de voto, con la fecha y el número de estudio de cada cifra;
   - ajustar el ejercicio a enunciados del CIS del mismo tema y declararlo («una pregunta parecida»), con la regla de que la pregunta mida la misma decisión;
   - esperar al permiso de More in Common (P-027) y comprobar las condiciones de 40dB.
5. **Ningún porcentaje del paquete sale al repo público** hasta que la licencia de su estudio esté comprobada (C-112).

## Límites

- El enlace entre pregunta y enunciado es del paquete del 29-N; no se ha revisado aquí si cada pregunta mide de verdad su enunciado.
- El umbral de 100 casos es una propuesta para ordenar el inventario, no una regla del método: la fija P-054 antes de enseñar ninguna cifra.
- El banco está en borrador (#81): si cambian las anclas, hay que volver a ejecutar el script.
