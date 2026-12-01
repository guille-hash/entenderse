<!-- Tarea C-106. Investigación de un subagente con fuentes abiertas consultadas el 1-dic-2026. Contactar es de Guille (D-017); enviar correos necesita su OK (D-021). -->

# Revisores: perfiles y dónde buscarlos

Versión 0.1 · 2-dic-2026 · Claude, tarea C-106 (P-005 y P-006).

- **Para qué:** que Guille encuentre y contacte al abogado, al politólogo y al panel plural (D-017). Los agentes lo preparan; no contactan con nadie.
- **Sin nombres de personas:** solo instituciones, asociaciones, programas y directorios públicos.
- **Fuentes:** cada hecho actual lleva su [FRn] (apartado 10), consultada el 1-dic-2026. «Por búsqueda» quiere decir visto en los resultados del buscador, sin abrir la página. Lo que no se pudo comprobar va marcado **[no verificado]**.
- **Horas:** son estimación propia, con sus supuestos en el apartado 1.1.

## Por dónde empezar esta semana

1. **Abogado (ruta crítica):** el mensaje 7.1 a dos o tres despachos del apartado 5.1. Presupuestos antes del 9-dic y elección antes del 11-dic (P-005).
2. **Politólogo:** de tres a cinco nombres del apartado 5.2 y una prueba pagada de 10 posiciones con los dos mejores (apartado 3.3).
3. **Panel:** una lista larga de 10 a 12 personas por tres o cuatro canales del apartado 5.3. Se eligen 6 con la ficha de pluralidad (apartado 4.1).

## 1. Qué hace cada revisor, cuándo y cuánto trabajo es

| Revisor | Qué hace | Cuándo | Cuánto trabajo | Base |
| --- | --- | --- | --- | --- |
| **Abogado** de protección de datos y electoral; puede ser un equipo de dos | Dictámenes de la beta, del lanzamiento y de la donación (L1 a L3); textos legales; estatutos, EIPD y registro; consultas | Elección antes del 11-dic. E0, 23-dic; E1, 8-ene; E2, 12-feb; E3, 24-feb; E4, a acordar; E5, hasta el 31-may | Precio cerrado por entregable y bolsa de horas. Volumen: 20 puntos de dictamen y 33 preguntas (A1 a A33) | `spec/legal.md` §4 a §6; P-005 |
| **Politólogo** | Valida una a una, con su fuente, las posiciones de las candidaturas que codificaron IAs (D-017). Comenta la regla de aptitud de los ejes comparables | Ronda 1 antes del 8-ene: lo que se enseña en la beta (C-209). Ronda 2 en febrero, antes de congelar el banco v1.0 | Unas 30 h en la ronda 1 y de 20 a 30 h en la ronda 2 [estimación propia] | D-017; P-006; P-022; `spec/producto-v2.md` §6.4 y §8 |
| **Panel plural** de 4 a 6 personas | Lee los casos con la prueba de intercambio de etiquetas, los textos, una muestra de informes de IA y las razones de «Argumenta como el otro» (apartado 4.3) | Ola 1 antes de la puerta 3 (objetivo 22-dic) o, si no llega, en la beta (15-ene a 7-feb). Siempre antes del lanzamiento | De 12 a 16 h por persona entre diciembre y febrero [estimación propia] | D-017; P-006; `spec/producto-v2.md` §2, §6.1, §6.5, §7 y §8 |

### 1.1 Supuestos de las estimaciones

- **Politólogo, ronda 1.** Celdas = candidaturas de referencia (P-009, que espera a C-104) × enunciados que anclan los casos × canal. Ejemplo: 10 candidaturas y 80 enunciados dan 800 celdas. Si la mitad tiene valor, son unas 400 citas a unos 3 minutos (20 h), más una muestra de vacíos (3 h) y el método y la nota (de 6 a 8 h).
- **Politólogo, ronda 2.** Los enunciados nuevos de la ola 2 (hasta unos 120 casos en total) y lo corregido en la beta.
- **Panel.** De 40 a 60 casos a unos 5 minutos (de 4 a 5 h), una reunión de 90 minutos, textos y muestra de IA (de 2 a 4 h) y la ola 2 (de 4 a 5 h).
- Se rehacen con las cifras reales de C-103 y C-204 antes de cerrar honorarios.

## 2. Abogado

El encargo completo (perfil, documentos, entregables, plazos y presupuesto) está en `spec/legal.md` §6, y el mensaje 7.1 lo enlaza. Aquí solo se añade:

- **Equipo de dos** si nadie reúne todo: un despacho de protección de datos e IA y un especialista en derecho electoral, que suele venir del Derecho Constitucional, para A19 a A22 y A28.
- **Colegiación:** se comprueba en el Censo General de Letrados [FR1].
- **Conflictos:** la persona y su despacho declaran cualquier trabajo para partidos, campañas o fundaciones políticas (`spec/legal.md` §6 y apartado 6).
- **Junta Electoral Central:** sus vocales académicos se designan a propuesta conjunta de los partidos con representación en el Congreso [FR14]. Quien lo haya sido es buen candidato, con su declaración. Quien lo sea hoy, mejor no: la JEC podría tener que resolver sobre la web (A21).
- **Dónde buscar:** apartado 5.1.

## 3. Politólogo

### 3.1 Formación y experiencia

**Imprescindible**
- Doctorado en Ciencia Política o en Sociología, o máster con experiencia equivalente en investigación.
- Trabajo demostrable (publicaciones, proyectos o informes) sobre posiciones de partidos en España por al menos una de estas vías:
  - codificación de programas electorales, por ejemplo con el esquema del Manifesto Project [FR21];
  - encuestas a expertos sobre posiciones de partidos, como el CHES [FR23];
  - aplicaciones de consejo de voto, como euandi, que combina la autoubicación de los partidos con el juicio de expertos [FR24];
  - escalamiento de votaciones parlamentarias.
- Conocer los partidos de ámbito estatal y los de ámbito autonómico: el modelo territorial (D07) es uno de los ejes comparables (`spec/producto-v2.md` §6.2).

**Muy valorado**
- Fiabilidad entre codificadores (alfa de Krippendorff) y escalas ordinales.
- Experiencia con datos del CIS o con votaciones del Congreso.
- Conocer los criterios de calidad de estas aplicaciones, como la transparencia sobre lo subjetivo de la recomendación y la participación de perfiles diversos [FR43].
- Escribir para un público general.

### 3.2 Independencia

Las mismas reglas para cualquier sensibilidad. Se recogen en la declaración del apartado 6.

- **Excluyen** estos vínculos con cualquier partido, coalición, agrupación de electores, grupo parlamentario o fundación vinculada:
  - en los últimos cuatro años o durante el encargo: cargo público electo o de designación política (incluidos gabinetes y asesorías), cargo orgánico, puesto en una candidatura o trabajo pagado (asesoría, programas, campañas, encuestas o estudios por encargo);
  - hoy: afiliación a un partido o ser vocal de una junta electoral.
- **Se declaran y se valoran:** colaboraciones no pagadas, actividad pública de opinión política, trabajo para otras aplicaciones de consejo de voto o para las fuentes de la web (CIS, More in Common, INE) y cualquier relación con Guille o con la asociación.
- **Fuera de la asociación:** ni fundador ni miembro de su junta (C-110), para que la validación sea externa.
- **Por qué cuatro años:** cubren una legislatura completa. Es una propuesta (apartado 9).

### 3.3 Qué entregará

1. **Validación posición a posición** de lo que se enseña, en una hoja que prepara Claude desde `data/` (C-209). Para cada candidatura, enunciado y canal: validada, corregida (con valor de −2 a +2, margen, confianza y cita) o rechazada, más un comentario si hace falta. Primero, los ejes comparables y las candidaturas de referencia.
2. **Vacíos:** comprobar en una muestra que «sin evidencia» lo es de verdad. Un vacío no es un 0.
3. **Acuerdo con la IA, por eje:** coincidencia exacta, coincidencia a ±1 y alfa de Krippendorff ordinal. El umbral se fija en `spec/metodo.md` antes de medir; el plan de octubre pedía 0,8 entre codificadores (`base/plan-criterio.md`).
4. **Método:** comentario a la regla de aptitud y a la lista de ejes comparables (C-102 y C-201).
5. **Nota firmada** de una o dos páginas: qué validó, con qué fuentes, qué no pudo validar y qué límites ve.
6. **Declaración de intereses** firmada (apartado 6).
7. **Ronda 2** en febrero: lo nuevo de la ola 2 y lo corregido en la beta.

- En los datos, cada validación lleva el rol y la fecha, nunca un nombre (`spec/contrato-datos.md`).
- Puede empezar antes que el banco: los enunciados del manual que anclan los ejes comparables se validan en cuanto C-103 los migre.
- Se parece a lo que hacen en el Wahl-O-Mat los politólogos que revisan las respuestas de los partidos: buscan errores, malentendidos y posturas que no casan con su justificación [FR39].
- **Prueba antes de contratar [propuesta]:** 10 posiciones del manual, pagadas, para ver criterio y ritmo.
- **Opcional, si hay presupuesto:** una segunda persona valida a ciegas entre el 10 y el 15 % para medir el acuerdo entre personas.

## 4. Panel plural

### 4.1 Composición: pluralidad que se puede comprobar

Mejor 6 que 4: con 6, dos bajas aún dejan quórum. Nunca se pregunta el voto, el recuerdo de voto ni la simpatía por un partido.

| # | Criterio | Regla | Cómo se comprueba |
| --- | --- | --- | --- |
| 1 | Autoubicación en la escala del CIS de 1 (izquierda) a 10 (derecha) [FR41] | Al menos una persona en cada tramo: 1–3, 4–5, 6–7 y 8–10. Con 6, tres a cada lado de 5,5; con 5, como mucho una de diferencia | Ficha privada |
| 2 | Identidad territorial: pregunta del CIS de cinco opciones, de «únicamente español» a «únicamente de mi comunidad» [FR42] (texto literal [no verificado]) | Al menos una persona a cada lado de «tan español como de mi comunidad» | Ficha privada |
| 3 | Territorio | Tres comunidades autónomas o más, una con lengua cooficial. Una persona en un municipio de 10.000 habitantes o menos y otra en uno de más de 100.000 | Ficha |
| 4 | Edad | Al menos una persona de 18 a 34 años, otra de 35 a 54 y otra de 55 o más | Ficha |
| 5 | Sexo | Ninguno pasa del 60 %: 2 y 2 con 4; 3 y 2 con 5; 3 y 3 con 6 | Ficha |
| 6 | Clase y situación | Una persona sin estudios universitarios. Una asalariada y otra autónoma, empresaria o directiva. Una que vive de alquiler y otra con vivienda en propiedad | Ficha |
| 7 | Oficio | Dos con experiencia en redactar o revisar preguntas o textos (encuestas, docencia, periodismo, derecho) y dos sin formación política específica | Breve currículo |

- Si con 4 no cabe todo, manda este orden: 1, 2, 4, 5, 3, 6 y 7.
- **Quórum:** un veredicto vale con 4 fichas como mínimo y al menos una de cada mitad de la escala (1–5 y 6–10).
- **Reserva:** dos personas, una de cada mitad, con los mismos criterios.

### 4.2 Independencia

- Las mismas exclusiones que el politólogo (apartado 3.2).
- Además: sin relación familiar, laboral ni económica con Guille.
- Durante el encargo, nadie se presenta como miembro del panel en una actividad de partido o de campaña, y cada cual avisa de cualquier vínculo nuevo.
- Si una persona deja de cumplir, entra la reserva de su misma mitad.

### 4.3 Qué revisa

- **Casos:** ola 1, ola 2 y banco v1.0 (C-202 y C-203). Intercambio de etiquetas, comprensión, palabras de bando y posturas que faltan (`spec/producto-v2.md` §6.1).
- **Textos de la interfaz y plantillas** (C-206 y C-208).
- **Informes de IA:** una muestra en pares espejo, para ver si tratan igual a perfiles simétricos (C-304; `spec/producto-v2.md` §7).
- **«Argumenta como el otro»:** si quien piensa así firmaría cada razón (C-303; §6.5).
- **Ejes:** los dos del resumen 2D y las etiquetas de los polos (C-201; §6.2).
- **Otros:** el nombre «Lo que piensa España» (P-023), los colores de acento frente a los de los partidos (`design/brief.md`) y, si se usa, el texto exportable del plan B (c) de `spec/legal.md` §3.2.
- **Después del lanzamiento:** el eje territorial por comunidad autónoma en «Lo que piensa España» (`spec/datos-publicos.md`).
- **No le toca:** validar posiciones (politólogo), dictaminar (abogado) ni decidir puertas (Guille).

### 4.4 Cómo se recoge el veredicto

1. **Ronda individual a ciegas, de 5 a 7 días.** Cada persona responde sola y no ve las respuestas de las demás. Lee los casos como los verá la gente: opciones en orden aleatorio y sin valores.
2. **Ficha por caso,** igual para todo el panel. Solo son obligatorias la 3 y la 6.

   | # | Pregunta | Respuesta |
   | --- | --- | --- |
   | 1 | ¿Se entiende a la primera? | Sí, con dudas o no |
   | 2 | ¿Alguna opción está escrita con más cuidado, es más larga o suena más razonable por la forma? | No, o sí y cuál |
   | 3 | Intercambio de etiquetas: si cada opción la defendiera el bando contrario al que te sugiere, ¿cambiaría tu juicio sobre la redacción? | No, o sí y por qué |
   | 4 | ¿Hay siglas, líderes, lemas o palabras que identifiquen a un bando? | No, o sí y cuáles |
   | 5 | ¿Falta una postura razonable? | No, o sí y cuál |
   | 6 | Veredicto | Vale, vale con cambios o no vale, con la propuesta |

3. **Recuento:** Claude junta las fichas con seudónimos (R1 a R6), sin ningún dato de pluralidad.
4. **Regla [propuesta]:**
   - un «no vale» por sesgo: el caso se reescribe o se retira, y vuelve al panel;
   - dos personas o más ven sesgo en la misma dirección: se reescribe;
   - sesgos vistos en direcciones opuestas: se discuten en la reunión;
   - dos «no» o más en la pregunta 1: se reescribe para que se entienda.
5. **Reunión** por videollamada, de 60 a 90 minutos, solo con los casos en disputa. Acta breve.
6. **Veredicto final:** por caso (aprobado, aprobado con cambios o retirado) y global (sí, sí con cambios o no), con los votos particulares. Cada persona lo confirma por escrito.
7. **Registro:** `coord/revisiones/AAAA-MM-DD-banco-panel.md`, con seudónimos y sin nombres ni datos de pluralidad. Guille decide la puerta 3 con ese registro delante (C-207).

- La herramienta (hoja compartida, formulario o correo) la elige Guille: abrir cuentas o servicios nuevos es suyo (D-021).
- Para textos, informes de IA y razones, el mismo método con una ficha más corta.

### 4.5 Los datos de los propios revisores

- La ficha de pluralidad y la declaración revelan opiniones políticas: son datos de categoría especial (art. 9 RGPD; `spec/legal.md` RG1).
- **Propuesta:**
  - consentimiento explícito y por escrito;
  - la declaración pide sí o no, sin nombrar partidos;
  - Guille guarda fichas y declaraciones fuera del repo (D-025) y las borra al terminar el encargo;
  - en el repo, solo «composición comprobada el <fecha>»;
  - nombres públicos, solo con permiso escrito y nunca junto a su ficha.
- Lo confirma el abogado (apartado 9).

## 5. Dónde buscar

- **Riesgo de percepción de sesgo:** bajo, medio o alto, según la estructura de la fuente (quién la nombra, quién la financia, si tiene línea editorial). Nunca por la supuesta ideología de nadie.
- Al final cuentan la persona y su declaración, no la fuente. Las listas son un punto de partida, no un juicio sobre nadie.
- Ninguna fuente clasifica a las personas por ideología, ni debe hacerlo: la pluralidad se comprueba con la ficha (4.1).

### 5.1 Abogado

| Dónde | Para qué | Riesgo de percepción | Fuente |
| --- | --- | --- | --- |
| Consejo General de la Abogacía, Censo General de Letrados | Comprobar la colegiación, por nombre o por número | Bajo | [FR1] |
| ICAM, Sección de Protección de Datos y Big Data (desde el 29-ene-2024) | Abogacía de Madrid de la materia: sus actos muestran quién trabaja en ella | Bajo | [FR2] |
| ICAB, Secció de Dret Digital i Intel·ligència Artificial (nombre desde el 3-dic-2025) | Lo mismo en Barcelona, con IA | Bajo | [FR3] |
| APEP·IA, Asociación Profesional Española de Privacidad e Inteligencia Artificial | Directorios de asociados, de empresas y de personas certificadas | Bajo | [FR4] |
| AEPD, certificación de delegados de protección de datos | Listas de delegados certificados por siete entidades acreditadas por ENAC. Es voluntaria y no implica ser abogado | Bajo | [FR5] |
| ENATIC, abogacía tecnológica | Sin directorio público; su congreso y sus actos sirven para localizar especialistas | Bajo | [FR6] |
| Legal 500 (cuatro niveles) y Chambers (cinco bandas): protección de datos en España | Despachos clasificados; las páginas no dicen la edición | Bajo en lo político. Precio alto; pedir comprobación de conflictos | [FR7], [FR8] |
| Fundación Pro Bono España | Lleva consultas de entidades sin ánimo de lucro, también en constitución, a despachos de su red | Bajo. Sirve cuando la asociación esté en constitución (P-007). Plazos sin publicar [no verificado] | [FR9] |
| ACOES, constitucionalistas | Sin directorio. Su XXI Congreso (Valladolid, marzo de 2024) trató las elecciones y sus trabajos están en «Constitución y elecciones» (2025): quien escribe ahí, para la parte electoral | Bajo | [FR10], [FR11] |
| UCM, Instituto de Derecho Parlamentario: Observatorio Electoral y máster con una asignatura sobre administración electoral y la JEC | Especialistas en procedimiento y garantías electorales | Bajo; pedir declaración | [FR12], [FR13] |
| Antiguos vocales académicos de la JEC | Máxima especialización | Medio: se designan a propuesta conjunta de los partidos con representación en el Congreso (art. 9.1.b LOREG). Quien lo sea hoy, mejor no | [FR14] |

### 5.2 Politólogo

| Dónde | Para qué | Riesgo de percepción | Fuente |
| --- | --- | --- | --- |
| AECPA: grupos permanentes «Elites, Partidos y Actores Políticos» y «Comportamiento Político y Electoral»; congresos (el XVIII, previsto en Granada del 9 al 11-sep-2026) | Pedir a los grupos que difundan la búsqueda; los programas del congreso muestran quién trabaja en partidos y elecciones | Bajo | [FR15], [FR16] |
| Revista Española de Ciencia Política, enlazada desde la web de la AECPA | Buscar artículos sobre posiciones de partidos, programas o consejo de voto | Bajo | [FR17] |
| REIS, revista del CIS | Lo mismo | Bajo para quien publica. Medio para reclutar dentro del CIS: su presidencia la nombra el Gobierno (art. 10 de la Ley 39/1995) y el CIS es fuente de la web | [FR18], [FR19] |
| Dialnet | Buscador de artículos y tesis en español | Ninguno | [FR20] |
| Manifesto Project: codificación de programas; versión 2024a, del WZB y el IfDem de Gotinga, con más de 1.000 partidos de más de 50 países | Quien haya codificado con su esquema; contraste externo | Bajo. Su web no respondió el 1-dic; la cobertura de España, [no verificado] | [FR21], [FR22] |
| CHES 2024: encuesta a expertos con 31 países, 279 partidos y 609 expertos; todos los Estados de la UE salvo Luxemburgo | La página no dice quién responde: las personas expertas en España se localizan por sus publicaciones. Sus datos sirven de contraste interno; publicarlos exige revisar unas condiciones que la página no da | Bajo | [FR23] |
| euandi 2024, del Instituto Universitario Europeo | Consejo de voto en las europeas de 2024, con España; posiciones por autoubicación de los partidos y juicio experto | Bajo | [FR24] |
| Comparative Agendas Project, España (grupo Q-Dem, Universitat de Barcelona) | Codificación temática de agendas políticas: 8 series de 1977 a 2018 | Bajo | [FR25] |
| Colegio de Ciencia Política y Sociología de Madrid: Observatorio Electoral y formulario para publicar ofertas | Difundir la búsqueda entre colegiados; el Colegio revisa la oferta antes de difundirla. La envía Guille | Bajo-medio: solo Madrid | [FR35], [FR36] |

**Universidades, repartidas por territorio.** Riesgo bajo-medio: depende de la persona; mezclar varias para no depender de una sola mirada.

| Universidad | Unidad | Fuente |
| --- | --- | --- |
| UAB (Cataluña) | Grupo Democracy, Elections and Citizenship: opinión pública, comportamiento político, estudios electorales y sistemas de partidos | [FR26] |
| UB (Cataluña) | Grupo Q-Dem (tabla de arriba) | [FR25] |
| UC3M (Madrid) | Instituto «Juan Linz» (aprobado el 11-jun-2025, con una línea sobre polarización), que ocupa la página del antiguo IC3JM, y Máster en Análisis Político y Electoral | [FR27], [FR28] |
| UCM (Madrid) | Facultad de Ciencias Políticas y Sociología: grupos e investigadores | [FR29] |
| UGR (Andalucía) | Departamento de Ciencia Política y de la Administración | [FR30] |
| UPV/EHU (País Vasco) | Departamento de Ciencia Política y de la Administración | [FR31] |
| USC (Galicia) | Departamento de Ciencia Política y Sociología, con 8 grupos de investigación | [FR32] |
| UV (Comunitat Valenciana) | Departamento de Derecho Constitucional, Ciencia Política y de la Administración, y su grupo OPAVAL: partidos, elecciones y sistemas de partidos | [FR33], [FR34] |

Las demás comunidades se cubren buscando en Dialnet y en la AECPA.

### 5.3 Panel plural

Ninguna fuente da la pluralidad por sí sola: se combinan tres o cuatro canales y se elige con la ficha (4.1).

| Dónde | Para qué | Riesgo de percepción | Fuente |
| --- | --- | --- | --- |
| Universidades del apartado 5.2, en otras disciplinas (derecho, economía, sociología, periodismo, filosofía) | Dos o tres puestos de perfil experto | Bajo-medio: depende de la persona | 5.2 |
| Sociedades de debate universitario. Ejemplo: el torneo nacional de la UAM, en formato parlamentario británico y con las posturas asignadas al azar; unas 200 personas de 20 instituciones en 2022 | Gente joven entrenada para defender la postura que le toque: es la prueba de intercambio de etiquetas | Bajo. Perfil joven y universitario: compensar | [FR37] |
| AEPUM: 49 universidades con programas para mayores | Personas de 55 años o más, de muchas provincias | Bajo. Perfil con estudios: compensar | [FR38] |
| Colegio de Ciencia Política y Sociología de Madrid (formulario de ofertas) | Difundir la búsqueda | Bajo-medio: solo Madrid | [FR36] |
| Nominación cruzada | Cada persona elegida propone a alguien que piense distinto y a quien respete; entra si cumple la ficha | Medio: las redes personales se parecen; la ficha lo corrige | — |
| Convocatoria abierta, como la redacción del Wahl-O-Mat: jóvenes votantes que se apuntan por solicitud, con expertos y personal de la bpb | Muchas solicitudes para elegir con la ficha | Bajo. Publicarla es publicar en abierto: necesita la autorización de Guille (D-021) | [FR39] |
| Complemento, no panel: Servicio Adapta de Plena Inclusión Madrid, con validación por personas formadas en lectura fácil (norma UNE EX 153101) | Comprobar la comprensión si el abogado ve que aplica el RD 707/2026 (`spec/legal.md` AC2) o si se quiere lectura fácil validada | Bajo | [FR40] |

**Canales que no se usan, para ninguna sensibilidad:**
- fundaciones, centros de estudios, juventudes y escuelas de partidos, y los consejos o plataformas que los integran;
- gabinetes, grupos parlamentarios y asesores de cualquier gobierno;
- medios con línea editorial como canal de reclutamiento (sus periodistas sí, a título personal y con declaración);
- empresas de encuestas que trabajen para partidos;
- solo el círculo de Guille: como mucho una persona del panel por esa vía.

## 6. Declaración de intereses (plantilla)

**Declaración de intereses · Entenderse**

Rol (abogado, politólogo o panel): ____ · Fecha: ____

**A. Vínculos que impiden el encargo.** Con cualquier partido, coalición, agrupación de electores, grupo parlamentario o fundación vinculada. Basta sí o no: no hace falta decir con cuál. Si es abogado, también su despacho.

1. En los últimos cuatro años o durante el encargo, cargo público electo o de designación política, incluidos gabinetes y asesorías. ☐ Sí ☐ No
2. En los últimos cuatro años o durante el encargo, cargo orgánico o puesto en una candidatura. ☐ Sí ☐ No
3. En los últimos cuatro años o durante el encargo, trabajo pagado: asesoría, programas, campañas, encuestas, estudios o formación por encargo. ☐ Sí ☐ No
4. Hoy, afiliación a un partido. ☐ Sí ☐ No
5. Hoy, vocal de una junta electoral. ☐ Sí ☐ No

**B. Se declara y se valora** (no excluye por sí solo):

6. Colaboraciones no pagadas con partidos o fundaciones: ____
7. Actividad pública de opinión política (columnas, tertulias, redes): ____
8. Trabajo para otras aplicaciones de consejo de voto o para fuentes de la web (CIS, More in Common, INE): ____
9. Relación familiar, laboral o económica con el promotor o con la asociación: ____

**C. Compromisos.** Aviso de cualquier vínculo nuevo. No uso este papel en ninguna actividad de partido o de campaña. Si formo parte del panel, no comparto las respuestas de las demás personas.

**D. Datos.** Consiento que el promotor guarde esta declaración para comprobar la independencia de la revisión. No se publica sin mi permiso y se borra al terminar el encargo [plazo por confirmar con el abogado].

Firma: ____

## 7. Mensajes de primer contacto

Borradores. Los envía Guille si quiere, desde su correo: hola@entender.se aún no envía nada (D-020). Lo que va entre corchetes se personaliza.

### 7.1 Abogado

**Asunto:** Presupuesto: protección de datos y derecho electoral para una web cívica sin ánimo de lucro

> Buenos días:
>
> Me llamo [nombre] y promuevo Entenderse, una web pública y gratuita que ayuda a las personas en España a entender su propio pensamiento político y el de quienes piensan distinto. No recomienda voto y no es un sondeo. Las respuestas se quedan en el dispositivo, salvo un informe redactado con IA que la persona pide expresamente. La beta privada empieza el 15 de enero, y la idea es lanzarla el 1 de marzo con una asociación sin ánimo de lucro.
>
> Busco un abogado, o un equipo de dos, con experiencia en protección de datos (categorías especiales, EIPD, transferencias e IA) y en derecho electoral. El encargo, con documentos, entregables y plazos, está aquí: https://github.com/guille-hash/entenderse/blob/main/spec/legal.md#6-encargo-para-pedir-presupuesto
>
> El primer hito es una reunión el 23 de diciembre, y el primer dictamen, el 8 de enero. Le pido precio cerrado por entregable, tarifa por hora para las consultas y una declaración de cualquier vínculo suyo o de su despacho con partidos, campañas o fundaciones políticas.
>
> ¿Podría enviarme el presupuesto antes del 9 de diciembre?
>
> Un saludo,
> [nombre, teléfono y correo]

### 7.2 Politólogo

**Asunto:** Validar posiciones de partidos para una web cívica (diciembre a febrero)

> Buenos días:
>
> Me llamo [nombre] y promuevo Entenderse, una web pública y gratuita que ayuda a las personas en España a entender su propio pensamiento político y el de quienes piensan distinto. No recomienda voto. Al final, cada persona puede compararse con las candidaturas, primero a ciegas y con márgenes y empates a la vista.
>
> Las posiciones de las candidaturas salen de los programas de las generales del 29 de noviembre y de votaciones del Congreso, y las codificaron modelos de IA. No publicaremos ninguna sin la validación de un politólogo. Le escribo por su trabajo en [codificación de programas, encuestas a expertos o consejo de voto].
>
> El encargo:
> - validar con su fuente varios cientos de posiciones antes del 8 de enero, y lo nuevo en febrero;
> - medir el acuerdo con la codificación de IA y comentar el método;
> - firmar una nota breve y una declaración de intereses (sin cargos ni trabajo pagado para partidos en los últimos cuatro años).
>
> Calculamos entre 50 y 60 horas en total, según el número de candidaturas. Los honorarios, a convenir. El método y el código son públicos: https://github.com/guille-hash/entenderse
>
> ¿Le parece si lo hablamos en una llamada de 20 minutos esta semana o la próxima?
>
> Un saludo,
> [nombre, teléfono y correo]

### 7.3 Panel plural

**Asunto:** Leer con mirada crítica los textos de una web cívica (diciembre a febrero)

> Buenos días:
>
> Me llamo [nombre] y promuevo Entenderse, una web pública y gratuita que ayuda a las personas en España a entender su propio pensamiento político y el de quienes piensan distinto. No recomienda voto.
>
> Formo un panel de cuatro a seis personas de sensibilidades, edades y territorios distintos. Su tarea es leer las preguntas y los textos y avisar de cualquier sesgo, hacia cualquier lado. Una prueba clave: imaginar que cada opción la defiende el bando contrario y ver si cambia el juicio.
>
> - **Trabajo:** de 12 a 16 horas entre diciembre y febrero, desde casa, con una o dos videollamadas.
> - **Requisito:** no haber tenido cargos ni trabajo pagado para partidos en los últimos cuatro años.
> - **Pluralidad:** le pediré en privado dónde se sitúa en una escala de 1 a 10 y algunos datos básicos. No se publican, no van al repositorio del proyecto y se borran al acabar. Su nombre solo aparecerá si usted lo autoriza.
> - **Compensación:** [por decidir].
>
> ¿Le interesa? Le cuento los detalles cuando le venga bien.
>
> Un saludo,
> [nombre, teléfono y correo]

## 8. Calendario y qué pasa si no llegan

| Fecha | Abogado (P-005) | Politólogo (P-006) | Panel (P-006) |
| --- | --- | --- | --- |
| Semana del 1-dic | Guille pide dos o tres presupuestos (mensaje 7.1) | De tres a cinco nombres y primer contacto | Lista larga y primer contacto |
| 9-dic [propuesta] | Presupuestos recibidos | Prueba de 10 posiciones con los dos mejores | Solo disponibilidad y perfil general, sin datos de categoría especial. Las fichas de pluralidad y las declaraciones se recogen después de que el abogado resuelva su base jurídica y su conservación (23-dic, P-032) |
| 11-dic | Elección | — | — |
| 15-dic [propuesta] | Empieza | Elección. Empieza con los enunciados migrados (C-103) | Composición cerrada |
| 18-dic | Paquete de la beta entregado (C-111). Si no hay abogado, la beta va con plantillas (P-019) | — | — |
| 22-dic | — | En marcha como tarde (`coord/ESTADO.md`) | Veredicto de la ola 1, si el banco llega a tiempo (puerta 3, C-207) |
| 23-dic | E0: reunión inicial y estatutos | — | — |
| 8-ene | E1: dictamen L1 | Ronda 1 registrada (C-209) | Muestra de informes de IA (C-304), antes de la beta |
| 15-ene a 7-feb (beta) | Consultas | Prepara la ronda 2 | La ola 1 y los textos, si no los revisó en diciembre; después, la ola 2 |
| 12-feb | E2: dictamen L2 | — | — |
| 19-feb [propuesta] | — | Ronda 2 cerrada | Veredicto del banco v1.0 y de los textos |
| 24-feb | E3 | — | — |
| 1-mar | Lanzamiento con su visto bueno escrito y el de Guille | Solo se publican posiciones validadas (D-017) | Nada se publica sin su revisión (D-017) |

**Si no llegan**
- **Sin abogado el 18-dic:** la beta va con plantillas (P-005 y P-019). Ninguna respuesta real sale hacia una API de IA (P-021). La IA se activa cuando llegue el dictamen L1.
- **Sin dictamen L2 el 12-feb:** el lanzamiento necesita el visto bueno escrito del abogado (`spec/producto-v2.md` §13). Cualquier cambio de fecha lo decide Guille.
- **Sin politólogo el 8-ene:** en la beta privada, las posiciones salen marcadas «codificación con IA, pendiente de validación» (P-022). En el lanzamiento solo van las validadas (D-017). Sin politólogo a mediados de enero, la comparación del 1-mar corre peligro, y Guille tendría que decidir qué hacer con ella.
- **Sin panel el 22-dic:** Guille decide la puerta 3 con la auditoría simétrica (C-203), y el panel revisa durante la beta (P-006). Sin panel antes del lanzamiento, el banco no se publica (D-017).
- **Accesos:** si entran en la beta, el panel, el politólogo y el abogado cuentan para los 50 usuarios del plan gratuito de Access (P-015; `spec/legal.md`, «Choques», punto 6).

## 9. Dudas abiertas

Para que Claude las pase a `coord/PREGUNTAS.md`:

1. **Remuneración** del politólogo y del panel. Propuesta: honorario fijo, igual para todo el panel y que no dependa del veredicto (D-014 pone la calidad por delante del ahorro). Decide Guille.
2. **Nombres públicos** de los revisores. Propuesta: siempre el rol y la fecha; el nombre, solo con permiso escrito y nunca junto a su ficha.
3. **Datos de los revisores** (ficha de pluralidad y declaración): base jurídica y plazo de conservación. Es una pregunta nueva para el abogado.
4. **Independencia:** cuatro años de ventana y exclusión por afiliación actual. Propuesta reversible.
5. **Fechas de febrero:** ronda 2 del politólogo y veredicto del panel sobre el banco v1.0. Propuesta: 19-feb.
6. **Sin verificar:** la cobertura de España en el Manifesto Project (su web no respondió) [no verificado], los plazos de Pro Bono España [no verificado] y el texto literal de las preguntas del CIS de la ficha [no verificado].

## 10. Fuentes

Todas consultadas el 1-dic-2026. Entre paréntesis, la fecha del documento cuando consta.

**Abogado**
- [FR1] Consejo General de la Abogacía Española, Censo General de Letrados: https://www.abogacia.es/servicios/ciudadanos/censo-general-de-letrados/
- [FR2] ICAM, inauguración de la Sección de Protección de Datos y Big Data (29-ene-2024): https://web.icam.es/el-icam-inaugura-su-nueva-seccion-de-proteccion-de-datos-y-big-data-poniendo-el-foco-en-la-infancia-y-la-adolescencia/
- [FR3] ICAB, la Secció de Dret TIC pasa a ser Secció de Dret Digital i IA (acuerdo del 3-dic-2025): https://www.icab.es/ca/actualitat/noticies/noticia/La-Seccio-de-Dret-de-les-Tecnologies-de-la-Informacio-i-la-Comunicacio-TIC-de-lICAB-passa-a-ser-Seccio-de-Dret-Digital-i-Intelligencia-Artificial-IA/
- [FR4] APEP·IA, portada (apep.es redirige aquí) y directorios que enlaza: https://apepia.com/ · https://apepia.com/directorio-asociados · https://apepia.com/directorio-apep/directorio/ · https://apepia.com/certificadosapep/
- [FR5] AEPD, certificación de delegados de protección de datos (última modificación: 26-sep-2025): https://www.aepd.es/derechos-y-deberes/cumple-tus-deberes/medidas-de-cumplimiento/delegado-de-proteccion-de-datos/certificacion
- [FR6] ENATIC (enatic.org redirige aquí): https://enatic.es/
- [FR7] Legal 500, Spain, Data privacy and data protection (sin edición en la página): https://www.legal500.com/c/spain/data-privacy-and-data-protection
- [FR8] Chambers and Partners, Spain, TMT: Data Protection (sin edición en la página): https://chambers.com/legal-rankings/tmt-data-protection-spain-7:2585:194:1
- [FR9] Fundación Pro Bono España, portada y entidades sin ánimo de lucro: https://www.probonoespana.org/ · https://www.probonoespana.org/organizaciones-sociales/
- [FR10] Asociación de Constitucionalistas de España: https://www.acoes.es/
- [FR11] Marcial Pons, ficha de «Constitución y elecciones. XXI Congreso de la Asociación de Constitucionalistas de España» (Tirant lo Blanch, 2025): https://www.marcialpons.es/libros/constitucion-y-elecciones/9788410957916/
- [FR12] UCM, Instituto de Derecho Parlamentario, Observatorio Electoral: https://ucm.es/idp/observatorio-electoral
- [FR13] UCM, Máster en Derecho Parlamentario, Elecciones y Estudios Legislativos, asignatura «Procedimiento y garantías electorales»: https://ucm.es/masterenderechoparlamentario/procedimiento-y-garantias-electorales-voto-electronico-observacion-y-consultoria-electoral
- [FR14] LOREG, art. 9.1.b y 9.2 (consolidada a 2-jul-2026): https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672

**Politólogo**
- [FR15] AECPA, grupos permanentes: https://aecpa.es/es-es/presentacion-grupos-permanentes/pages/84/
- [FR16] AECPA, portada y congresos: https://aecpa.es/ · https://aecpa.es/es-es/congresos/cat/5/
- [FR17] Revista Española de Ciencia Política: https://recyt.fecyt.es/index.php/recp
- [FR18] Revista Española de Investigaciones Sociológicas (CIS): https://reis.cis.es/
- [FR19] Ley 39/1995, de Organización del CIS, art. 10 y disposición adicional primera (consolidada a 31-dic-2002): https://www.boe.es/buscar/act.php?id=BOE-A-1995-27372
- [FR20] Dialnet: https://dialnet.unirioja.es/
- [FR21] Manifesto Project (la web no respondió el 1-dic): https://manifesto-project.wzb.eu/
- [FR22] B2FIND, ficha del Manifesto Project Dataset, versión 2024a: https://b2find.eudat.eu/dataset/0340e592-5a7c-563f-9ae1-c09e43cade25
- [FR23] Chapel Hill Expert Survey, CHES Europe 2024 (cita que pide: Electoral Studies 97, oct-2025): https://www.chesdata.eu/ches-europe
- [FR24] euandi 2024, Instituto Universitario Europeo: https://euandi.eu/
- [FR25] Comparative Agendas Project, España: https://www.comparativeagendas.net/spain
- [FR26] UAB, grupo Democracy, Elections and Citizenship: https://portalrecerca.uab.cat/en/organisations/democracy-elections-and-citizenship/
- [FR27] UC3M, página del antiguo IC3JM, que hoy presenta el Instituto «Juan Linz» (ic3jm.es redirige a ijlinz.es): https://uc3m.es/ss/Satellite/UC3MInstitucional/en/Detalle/Organismo_C/1371207941197/1371206581851/Carlos_III_de_Madrid_-_Fundacion_Juan_March_Joint_Institute_of_Social_Science_(IC3JM)
- [FR28] UC3M, Máster en Análisis Político y Electoral (por búsqueda): https://uc3m.es/master/analisis-politico
- [FR29] UCM, Facultad de Ciencias Políticas y Sociología: https://politicasysociologia.ucm.es/
- [FR30] UGR, Departamento de Ciencia Política y de la Administración (web propia: http://cpolitica.ugr.es/): https://www.ugr.es/universidad/organizacion/entidades/departamento-ciencia-politica-administracion
- [FR31] UPV/EHU, Departamento de Ciencia Política y de la Administración: https://www.ehu.eus/es/web/cpa
- [FR32] USC, Department of Political Science and Sociology: https://www.usc.gal/en/department/political-science-and-sociology
- [FR33] UV, Departamento de Derecho Constitucional, Ciencia Política y de la Administración: https://www.uv.es/uvweb/departamento-derecho-constitucional-ciencia-politica-administracion/es/departamento/organizacion/consejo-departamento/funciones-1285855471339.html
- [FR34] UV, grupo OPAVAL (Observatori polític autonòmic valencià): https://www.uv.es/uvweb/universitat/ca/directori/grups-investigacio-1285956741406.html?p2=2083
- [FR35] Colegio Profesional de Ciencia Política, Sociología, Relaciones Internacionales y Administración Pública de la Comunidad de Madrid, Observatorio Electoral (edición del 29-N): https://www.colpolsoc.org/colpolsoc/observatorio-electoral
- [FR36] El mismo Colegio, «Publicar una vacante»: https://www.colpolsoc.org/creacion-vacantes

**Panel plural**
- [FR37] UAM, VII edición del torneo nacional de debate (2-nov-2022): https://www.uam.es/uam/noticias/uam-reune-200-estudiantes-celebracion-vii-edicion-torneo-nacional-debate-
- [FR38] Asociación Estatal de Programas Universitarios para Mayores (AEPUM): https://www.aepum.es/
- [FR39] Bundeszentrale für politische Bildung (bpb), «Die Entstehung eines Wahl-O-Mat»: https://www.bpb.de/themen/wahl-o-mat/45292/die-entstehung-eines-wahl-o-mat/
- [FR40] Plena Inclusión Madrid, Servicio Adapta: https://plenainclusionmadrid.org/servicio-adapta/
- [FR41] CIS, avances del estudio 3480 «Ideología y polarización» (oct-2024), con la «Escala de autoubicación ideológica (1-10)», la identificación subjetiva de clase y el tamaño de hábitat (por búsqueda): https://www.cis.es/documents/d/guest/es3480creencias_a · https://www.cis.es/documents/d/guest/es3480mar_a
- [FR42] CIS, avance del estudio 3409 «Estudio sobre identidades culturales, nacionales y europeas» (mayo de 2023), con la pregunta de sentimiento de pertenencia (por búsqueda): https://www.cis.es/documents/d/cis/es3409mar_a

**Otras**
- [FR43] «Trustworthiness of voting advice applications in Europe», Ethics and Information Technology 26 (3), 2024, ficha de TU Delft: https://research.tudelft.nl/en/publications/trustworthiness-of-voting-advice-applications-in-europe/
