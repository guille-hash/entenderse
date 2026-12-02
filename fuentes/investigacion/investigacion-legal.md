# Investigación legal: «Criterio y Empatía» (estado vigente a 1-dic-2026)

**Método.** Todas las fuentes se consultaron el **01-12-2026** en webs oficiales (BOE, DOUE vía BOE, EUR-Lex, CURIA, AEPD, CEPD, Comisión, Consejo, JEC, TC). Lo que no pude confirmar en fuente oficial va marcado **[no verificado]**. Las conclusiones de diseño son análisis propio, no asesoramiento jurídico. Las citas literales tienen menos de 15 palabras.

## Tabla resumen

| # | Tema | Estado vigente | Qué cambia en el diseño | Riesgo |
|---|---|---|---|---|
| 1 | Donación aleatorizada | Si llega con la IP, en la recepción es dato personal de categoría especial (Breyer; SRB ap. 58 y 111; Lindenapotheke ap. 90) | Relé independiente que retire la IP, ruido también en el contexto, agregar al llegar | **Alto** |
| 2 | Base jurídica | Solo cabe el 9.2.a RGPD, limitado por el art. 9.1 LOPDGDD; no hay ley que habilite el 9.2.j a un particular | Dictamen previo; enviar respuestas, no la posición en ejes | **Alto** |
| 3 | EIPD | Criterios 4, 7 y 10 de la lista de la AEPD | EIPD antes de abrir la donación | Medio |
| 4 | Menores | Art. 7 LOPDGDD: 14 años (proyecto para subirlo a 16 **[no verificado]**) | Donación solo para mayores de 18 | Medio |
| 5 | LOREG/JEC | Es sondeo todo estudio sobre el apoyo a candidaturas, incluidos los paneles web y los encubiertos; multa de 3.000 a 30.000 € | Nada agregado que se lea como apoyo a partidos; veda del 18 al 22-5-2027 | Medio-alto |
| 6 | Calendario | Generales del 29-11-2026 confirmadas; municipales el 23-5-2027 | Congelar publicaciones | — |
| 7 | IA | Borrador de la Comisión: las VAA **con IA** son alto riesgo; el emparejamiento estático no es IA. Reglamento 2026/1744: anexo III desde el 2-12-2027 | Comparación determinista; la IA no toca partidos | Medio |
| 8 | Cookies | El almacenamiento local de las propias respuestas está exento; el JS que envía datos es «acceso» | Contador en servidor | Bajo |
| 9 | Publicidad política | La herramienta queda fuera; los anuncios pagados en campaña pueden entrar | Promoción neutra y fuera de campaña | Medio |
| 10 | Forma jurídica | Asociación: 3 fundadores y desgravación tras 2 años; fundación: 30.000 € | Asociación antes del lanzamiento | — |
| 11 | Accesibilidad | No obligatoria salvo financiación pública (matiz: RD 707/2026) | WCAG como buena práctica | Bajo |
| 12 | Ómnibus RGPD | No vigente; el Consejo mantiene la definición de dato personal | No contar con él | — |

---

## 1. RGPD: categorías especiales, consentimiento, anonimización y datos en tránsito

**Norma.** Reglamento (UE) 2016/679: https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807 · ELI http://data.europa.eu/eli/reg/2016/679/oj · Consulta: 01-12-2026.

- **Arts. 9.1 y 9.2.a:** prohíbe tratar opiniones políticas salvo consentimiento explícito, salvo que el Derecho nacional impida levantar la prohibición así (punto 2).
- **Art. 4.11:** el consentimiento debe ser una manifestación «libre, específica, informada e inequívoca».
- **Art. 7.3:** «Será tan fácil retirar el consentimiento como darlo».
- **Art. 7.4 y considerando 43:** el consentimiento no es libre si el servicio es «dependiente del consentimiento».
- **Considerando 26:** «los principios de protección de datos no deben aplicarse a la información anónima». La identificabilidad se mide con los medios del responsable «o cualquier otra persona».
- **Considerando 30:** la IP es un identificador en línea.
- **Art. 25.2:** por defecto, solo los datos necesarios.
- **Art. 35.3.b:** la EIPD es obligatoria en el «tratamiento a gran escala de las categorías especiales de datos».
- **Lista de la AEPD (art. 35.4)** (https://www.aepd.es/documento/listas-dpia-es-35-4.pdf): con dos o más criterios, la EIPD es necesaria «en la mayoría de los casos». Aquí se cumplen el 4 (categorías especiales), el 7 (gran escala) y el 10 (nuevas tecnologías).
- **Art. 89.1 y considerando 162:** los fines estadísticos exigen garantías y un resultado agregado.
- **Art. 9.2.j:** exige ley de la Unión o del Estado. No he encontrado norma española que habilite a un particular.

**Jurisprudencia:**
- **Breyer**, C-582/14, 19-10-2016 (https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:62014CJ0582). La IP dinámica es dato personal para la web «cuando éste disponga de medios legales que le permitan identificar a la persona interesada».
- **SEPD/JUR (SRB)**, C-413/23 P, 4-9-2025 (https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:62023CJ0413):
  - Ap. 58: las opiniones, «como expresión del pensamiento de una persona, están necesaria e íntimamente ligados a esta».
  - Ap. 77 y 86: los datos seudonimizados pueden no ser personales para un tercero.
  - Ap. 111: la identificabilidad se valora «en el momento de la recogida de los datos» y «desde el punto de vista del responsable del tratamiento».
  - Ap. 84: al publicar, los datos pueden volverse personales para quien sí puede identificar.
- **Lindenapotheke**, C-21/23, 4-10-2024 (https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:62023CJ0021). Hay categoría especial aunque la atribución «no es seguro, sino tan solo probable» (ap. 90). Por analogía, una respuesta aleatorizada sigue revelando la opinión con cierta probabilidad.

**Guías:**
- **GT29, Dictamen 05/2014 (WP216)**, de 10-4-2014 (https://www.aepd.es/documento/wp216-es.pdf): riesgos de singularización, vinculabilidad e inferencia. Trata la privacidad diferencial como aleatorización.
- **AEPD-SEPD, «10 malentendidos»** (2021) (https://edps.europa.eu/system/files/2021-04/21-04-27_aepd-edps_anonymisation_es.pdf_0.pdf). Usa como ejemplo de cuasi-identificador «una opinión sobre un tema en particular».
- **CEPD, Directrices 01/2025 sobre seudonimización:** versión de consulta de 16-1-2025; no hay versión final (https://www.edpb.europa.eu/our-work-tools/documents/public-consultations/2025/guidelines-012025-pseudonymisation_en).
- **CEPD, Directrices 02/2026 sobre anonimización:** adoptadas el 8-7-2026 para consulta, cerrada el 30-10-2026; sin versión final. Criterios: sin aislamiento de registros, sin vinculación y sin inferencia (https://www.edpb.europa.eu/news/edpb-sheds-light-on-anonymisation-and-web-scraping-for-generative-ai-and-adopts-final-version_en).
- **Ómnibus RGPD: no vigente.** El mandato del Consejo de 21-10-2026 mantiene la definición de dato personal y añade una norma sobre seudonimización. Falta la posición del Parlamento (https://www.consilium.europa.eu/en/press/press-releases/2026/10/21/digital-rulebook-council-agrees-position-to-simplify-data-protection-privacy-and-cyber-reporting-rules/).

**Implicaciones:**
- Si el navegador envía directamente al servidor del promotor, este recibe a la vez la IP y las respuestas. Es tratamiento de categoría especial aunque haya ruido.
- Para acercarse a datos «anónimos para el promotor»:
  - un relé de otra entidad que retire la IP (tipo Oblivious HTTP);
  - nada de marcas de tiempo finas;
  - ruido también en el contexto;
  - agregar al llegar, sin una fila por donante (incumpliría el criterio de «sin aislamiento de registros»);
  - umbral mínimo por celda y nunca microdatos.
- Aun así, diseñar como si fuera dato personal: consentimiento explícito separado, información del art. 13, EIPD, resultados nunca condicionados a donar, y aviso de que lo ya agregado no puede retirarse.

**Preguntas para el abogado:**
1. ¿Es el promotor responsable de cálculos que solo ocurren en el navegador?
2. Con relé, ruido y agregación al llegar, ¿es anónimo para el promotor lo recibido (considerando 26; SRB, ap. 77-86), o lo impiden el ap. 111 y Lindenapotheke?
3. ¿Cómo se cumple la retirada del art. 7.3 sin registros individuales?
4. ¿Hace falta EIPD con poco volumen? ¿Y consulta previa a la AEPD (art. 36)?

## 2. LOPDGDD (LO 3/2018)

**Norma.** https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673 (consolidado a 27-12-2025) · Consulta: 01-12-2026.

- **Art. 9.1:** «el solo consentimiento del afectado no bastará para levantar la prohibición» cuando la finalidad principal sea «identificar su ideología». Quedan los demás supuestos del 9.2.
- **Cómo lo interpreta la AEPD:**
  - Informe 210070/2018 (https://www.aepd.es/sites/default/files/2019-12/2018-0181-tratamiento-datos-opiniones-politicas-por-partidos-polticos.pdf): pide interpretación restrictiva y admite otras excepciones «salvo el consentimiento del interesado conforme al artículo 9.1».
  - Caso «Gigaencuesta» (PS/00235/2015): 200.000 € a Òmnium Cultural, confirmados en reposición RR/00002/2016, con la LOPD de 1999 (https://www.aepd.es/documento/reposicion-ps-00235-2015.pdf). Las respuestas a una encuesta sobre temas de debate son ideología, que incluye «su posicionamiento intelectual ante un determinado debate social».
  - No he encontrado informes de la AEPD sobre opiniones políticas con fines estadísticos o de investigación privados.
  - Analogía: en la estadística pública, las opiniones políticas «sólo podrán recogerse previo consentimiento expreso de los interesados» (Ley 12/1989, art. 11.2; https://www.boe.es/buscar/act.php?id=BOE-A-1989-10767).
- **Art. 7.1:** un menor consiente si es «mayor de catorce años». El proyecto 121/000052 lo subía a 16; **[no verificado]** si se aprobó antes de la disolución de las Cortes.
- **Art. 58 bis LOREG:** su apartado 1 fue declarado nulo por la STC 76/2019, de 22 de mayo (BOE de 25-6-2019; https://hj.tribunalconstitucional.es/es/Resolucion/Show/25942). FJ 8: «Las garantías adecuadas deben estar incorporadas a la propia regulación legal del tratamiento».

**Implicaciones (análisis propio).** Es el riesgo central. Si la AEPD ve como finalidad principal identificar ideología, aunque sea en agregado, el consentimiento no basta. La asociación no tiene otra base: el 9.2.d solo cubre a miembros o contactos regulares. En ese caso la donación solo sería viable si lo recibido es anónimo.

Para alejarse de esa lectura:
- describir la finalidad como estadística agregada sobre casos;
- enviar respuestas a ítems, nunca la posición en los ejes ni etiquetas ideológicas;
- abrir la donación solo a mayores de 18.

**Preguntas para el abogado:**
1. ¿Es la «finalidad principal» de la donación identificar la ideología? ¿Cambia si solo se envían respuestas?
2. ¿Hay alguna base del 9.2 distinta del consentimiento?
3. ¿Qué edad mínima recomienda?

## 3. LOREG, Junta Electoral Central y calendario

**Norma.** https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672 (actualización publicada el 02-07-2026) · Consulta: 01-12-2026.

- **Art. 69:**
  - Rige desde la convocatoria hasta la votación, como «régimen de publicación de encuestas electorales».
  - Cada publicación debe llevar ficha técnica (69.1).
  - En los cinco días previos «queda prohibida la publicación y difusión o reproducción de sondeos electorales» (69.7).
  - Multa de 3.000 a 30.000 € (art. 153.2).
- **Arts. 50 a 53:**
  - Campaña es lo que hacen las candidaturas «en orden a la captación de sufragios» (50.4).
  - Ninguna otra persona jurídica puede hacer campaña desde la convocatoria, sin perjuicio del art. 20 CE (50.5).
  - La campaña dura 15 días y termina a las cero horas del día anterior a la votación (51).
  - No hay propaganda después de la campaña (53).
- **Doctrina de la JEC:**
  - **Acuerdo 93/2022** (26-5-2022, «EmojiPanel» de Electomanía; https://www.juntaelectoralcentral.es/cs/jec/doctrina/buscadorresult?esinstruccion=false&idacuerdoinstruccion=80423&sPag=99&template=Doctrina/JEC_Detalle&total=14027): es sondeo el estudio sobre el apoyo «a las candidaturas electorales en liza». Cuentan los paneles web no científicos y los medios digitales; el disfraz alegórico es fraude de ley. Multa: 3.000 €.
  - **Acuerdo 116/2026** (16-4-2026, encuestas de RNE en X; https://www.juntaelectoralcentral.es/cs/jec/doctrina/acuerdos?anyosesion=2026&idacuerdoinstruccion=149155&idsesion=1108&template=Doctrina%2FJEC_Detalle): lo esencial es «la inclusión de preguntas sobre las preferencias políticas de los participantes». Es lícito si nada averigua el voto y «no se realicen estimaciones de los resultados electorales».
  - No he encontrado doctrina sobre aplicaciones de orientación de voto.
- **Calendario:**
  - Generales: confirmadas el 29-11-2026 (Real Decreto 806/2026, BOE de 6-10-2026; https://www.boe.es/buscar/doc.php?id=BOE-A-2026-20742).
  - Municipales: el art. 42.3 fija «el cuarto domingo de mayo», que cae el 23-5-2027. Decreto el 29-3, publicación el 30-3, campaña del 7 al 21 de mayo y veda del 18 al 22 de mayo (cálculo propio).
  - Autonómicas el 23-5-2027 **[no verificado]**: Asturias, Baleares, Canarias, Cantabria, Castilla-La Mancha, Comunitat Valenciana, La Rioja, Madrid, Murcia, Navarra, Ceuta y Melilla.
  - Aragón (8-2-2026) y Extremadura (21-12-2025) adelantaron. Sus Estatutos (arts. 37.2 y 52 EA Aragón; 16.1 y 27 EA Extremadura) no limitan la nueva legislatura, así que no votarían en 2027.

**Implicaciones:**
- Publicar opiniones agregadas sobre temas no es un sondeo si no hay preguntas de voto ni estimaciones.
- El riesgo está en cualquier agregado que se lea como apoyo a candidaturas: el porcentaje «más cercano a X», usuarios sobre el mapa de partidos o colores de partido.
- Congelar publicaciones del 18 al 22-5-2027.

**Preguntas para el abogado:**
1. ¿Sería sondeo un mapa agregado de usuarios junto a los partidos?
2. ¿Puede la comparación individual en campaña verse como campaña de una persona jurídica (art. 50.5)?
3. ¿Conviene consultar a la JEC?

## 4. Reglamento de IA (UE) 2024/1689

**Norma.** https://www.boe.es/buscar/doc.php?id=DOUE-L-2024-81079 · ELI http://data.europa.eu/eli/reg/2024/1689/oj · Consulta: 01-12-2026.

- **Anexo III, punto 8.b:** sistemas destinados a «influir en el resultado de una elección o referéndum» «o en el comportamiento electoral de personas físicas». Excluye las herramientas logísticas.
- **Art. 6:** el anexo III es alto riesgo, y siempre lo es si el sistema «efectúe la elaboración de perfiles de personas físicas». Las directrices de la Comisión debían llegar «a más tardar el 2 de febrero de 2026» (6.5).
- **Considerando 12:** no es IA lo basado en reglas definidas únicamente por personas.
- **Art. 50.4 (desde el 2-8-2026):** el texto de interés público generado con IA exige declarar que «se ha generado o manipulado de manera artificial». Excepción: revisión humana con responsable editorial.
- **Art. 4 (nueva redacción):** «adoptarán medidas para apoyar la promoción de la alfabetización en materia de IA».
- **Ómnibus digital sobre IA: confirmado** (https://www.boe.es/buscar/doc.php?id=DOUE-L-2026-81147):
  - Es el Reglamento (UE) 2026/1744, de 8-7-2026, publicado en el DOUE el 24-7-2026 y en vigor desde el 27-7-2026.
  - Anexo III: desde el **2-12-2027**, fecha fija.
  - Anexo I: desde el 2-8-2028.
  - El anexo III no cambia.
- **Directrices de clasificación de alto riesgo: solo borrador.** Publicado el 19-5-2026, con comentarios hasta el 23-6-2026 (https://digital-strategy.ec.europa.eu/en/library/draft-commission-guidelines-classification-high-risk-ai-systems).
  - El documento del anexo III (https://ec.europa.eu/newsroom/dae/redirection/document/128561) incluye las «AI-enabled voter advice applications» en el 8.b.
  - Su nota 112 aclara que no es IA el "rule-based or purely statistical matching without adaptive or inferential features".
  - El chatbot que se niega a aconsejar el voto queda fuera (ap. 437).

**Implicaciones:**
- La comparación debe ser determinista y estar documentada.
- Meter IA en el emparejamiento o un LLM que explique cercanías a partidos llevaría al alto riesgo desde el 2-12-2027.
- La IA opcional: sin partidos, negándose a aconsejar el voto y con revisión editorial o etiqueta.

**Preguntas para el abogado:**
1. ¿Queda fuera de la definición de IA un cálculo de distancias con pesos?
2. ¿Convierte en VAA con IA un LLM que explique el resultado personal?

## 5. LSSI y cookies

**Norma.** https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758 (actualización 23-1-2025) · Consulta: 01-12-2026.

- **Anexo a):** los servicios gratuitos solo son servicios de la sociedad de la información «en la medida en que constituyan una actividad económica para el prestador».
- **Guía de cookies de la AEPD** (mayo de 2024, https://www.aepd.es/guias/guia-cookies.pdf): exige igualmente que «constituya una actividad económica para el editor». Una web gratuita sin anuncios podría quedar fuera de la LSSI.
- **Art. 10:** identificación del prestador. Aunque la LSSI no aplique, el art. 13 RGPD exige identificar al responsable.
- **Art. 22.2:** exime lo «estrictamente necesario» para un servicio expresamente solicitado. La AEPD extiende la norma a tecnologías similares y exime la «entrada del usuario».
- **CEPD, Directrices 2/2023, versión 2.0** (7-10-2024; https://www.edpb.europa.eu/system/files/2025-02/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_es.pdf): es acceso el JavaScript que «ordena explícitamente al equipo terminal que envíe la información» (ap. 33 y 53).
- **Guía de medición de audiencia de la AEPD** (enero de 2024, https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf): exenta si sirve para «producir datos estadísticos anónimos únicamente», sin cesiones y con un máximo de 13 meses.

**Implicaciones:**
- IndexedDB o localStorage con las propias respuestas: exento (conviene informarlo).
- Un contador en servidor que no lea nada del terminal: fuera del art. 22.2. Si es un beacon JS, debe cumplir la guía de audiencia.

**Preguntas para el abogado:**
1. ¿Aplica la LSSI si la web vive de donaciones?
2. ¿Sirve un único clic como consentimiento ePrivacy y RGPD?

## 6. Reglamento (UE) 2024/900 de publicidad política

**Norma.** https://www.boe.es/doue/2024/900/L00001-00044.pdf · Aplicable desde el 10-10-2025. Orientaciones de la Comisión C/2025/5514: https://www.boe.es/doue/2025/5514/Z00001-00036.pdf · Consulta: 01-12-2026.

- **Art. 3.2:** es publicidad política el mensaje «normalmente prestada a cambio de una remuneración o mediante actividades internas», de un actor político o que influya en el voto «y esté diseñada para ello».
- **Orientaciones de la Comisión:**
  - Lo que influye «sin haber sido diseñado inicialmente para ese fin, no constituye publicidad política».
  - Ejemplo 41: «Haz que tu voto cuente» sí lo sería.
  - Lo publicado con medios propios no necesita etiqueta.
- **Art. 18:** prohíbe segmentar con perfiles de categorías especiales.

**Implicaciones:**
- La herramienta gratuita, sin anuncios y de alguien que no es actor político, queda fuera.
- Anuncios pagados en campaña («descubre con qué candidatura coincides») podrían calificarse como publicidad política, con etiqueta y aviso de transparencia.
- Mejor promocionar fuera de campaña y sin segmentar.
- Las plataformas podrían rechazar esos anuncios **[no verificado]**.

**Pregunta para el abogado:** ¿Es publicidad política un anuncio pagado de la web durante la campaña?

## 7. Forma jurídica (breve)

Consulta: 01-12-2026.

- **Asociación**, LO 1/2002 (https://www.boe.es/buscar/act.php?id=BOE-A-2002-5852):
  - tres o más personas (art. 5.1);
  - la inscripción es solo a efectos de publicidad (10.1);
  - sin inscribir, los promotores «responderán, personal y solidariamente, de las obligaciones contraídas con terceros» (10.4);
  - inscrita, los asociados no responden (15.2);
  - el Registro resuelve en tres meses con silencio positivo (30.1);
  - la utilidad pública exige dos años de funcionamiento (32.1.e).
- **Fundación**, Ley 50/2002 (https://www.boe.es/buscar/act.php?id=BOE-A-2002-25180): «Se presumirá suficiente la dotación cuyo valor económico alcance los 30.000 euros», con un 25 % inicial y el resto en cinco años (art. 12).
- **Mecenazgo**, Ley 49/2002 (https://www.boe.es/buscar/act.php?id=BOE-A-2002-25039):
  - solo para fundaciones y asociaciones de utilidad pública (art. 2);
  - IRPF: 80 % de los primeros 250 €, 40 % del resto y 45 % si hay recurrencia (art. 19).

**Implicación.** La asociación separa al responsable del tratamiento de la persona física promotora, pero sus donantes no desgravan durante al menos dos años.

**Pregunta para el abogado:** ¿asociación ahora y fundación más adelante?

## 8. Accesibilidad (breve)

Consulta: 01-12-2026.

- **Ley 11/2023** (https://www.boe.es/buscar/act.php?id=BOE-A-2023-11022): cubre servicios concretos (comercio electrónico, banca, transporte, redes sociales…; art. 2.2). «Las microempresas que presten servicios estarán exentas» (art. 3.3).
- **RD 1112/2018** (https://www.boe.es/buscar/act.php?id=BOE-A-2018-12699): solo sector público, más las webs con financiación pública (disposición adicional primera).
- **RD 707/2026, de accesibilidad cognitiva** (en vigor el 2-1-2027; https://www.boe.es/buscar/doc.php?id=BOE-A-2026-18509): su art. 6.1 alcanza a los prestadores de servicios de la sociedad de la información (depende del punto 5).

**Implicación.** Hoy no es obligatoria para una persona física ni para una asociación sin subvenciones. Recomendable WCAG 2.1 AA.

**Pregunta para el abogado:** ¿qué requisitos se heredan si se piden subvenciones?

## 9. Resoluciones de la AEPD o la JEC sobre aplicaciones de orientación de voto

- No he encontrado ninguna resolución de la AEPD ni acuerdo de la JEC sobre aplicaciones de orientación de voto (aepd.es, juntaelectoralcentral.es y buscadores generales, 01-12-2026).
- **Decidir23J** (UOC y UPF, julio de 2023): según la UOC, no recopilaba datos personales (https://www.uoc.edu/es/news/2023/178-investigadores-de-la-uoc-y-la-upf-lanzan-decidir23j).
- Lo más cercano: el caso «Gigaencuesta» de la AEPD y los acuerdos 93/2022 y 116/2026 de la JEC.

**Implicación.** No hay precedente que respalde ni que prohíba el diseño: el riesgo se valora por analogía.

**Pregunta para el abogado:** sin precedentes, ¿conviene plantear antes del lanzamiento una consulta a la AEPD sobre la donación y otra a la JEC sobre las publicaciones en periodo electoral?

## Pendiente de verificar

- Versiones finales de las directrices de alto riesgo de la Comisión y de las 01/2025 y 02/2026 del CEPD.
- Estado del proyecto de ley de menores (edad de consentimiento a 16).
- Convocatorias autonómicas de 2027.
- Políticas de anuncios de las plataformas.
