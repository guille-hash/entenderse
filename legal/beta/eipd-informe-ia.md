Borrador para el dictamen L1 del abogado. No es asesoramiento jurídico.

# Evaluación de impacto breve del informe con IA (beta privada)

Versión 0.1 · 2-dic-2026 · Claude, carril legal · Tarea C-111 · Para el abogado y para Guille, que la firma como responsable. Es distinta de la EIPD de la donación (`spec/datos-publicos.md` §11). Índice del paquete en `README.md`.

## 0. Resumen

- **Qué se evalúa:** T2, el informe con IA de la beta privada. Entre 20 y 50 adultos invitados, del 15-ene al 7-feb-2027, solo con su consentimiento explícito.
- **¿Hace falta EIPD?** Sí, salvo que el abogado diga otra cosa (A12). Reúne dos criterios de la lista de la AEPD (4 y 10) y probablemente un tercero (1). Con dos basta «en la mayoría de los casos» [FB8]. No encaja en ninguna exención de la lista del art. 35.5 [FB9].
- **Riesgo residual para las personas:**
  - medio con la vía A (API de Anthropic) sin retención cero;
  - medio-bajo con la vía A con retención cero e `inference_geo: "us"`, o con la vía B (Bedrock en la UE, modo «none»).
- **El riesgo mayor es jurídico:** si la finalidad principal del informe fuera identificar la ideología, el consentimiento no bastaría (art. 9.1 LOPDGDD [FB2]). Las medidas técnicas no lo resuelven. Lo decide el abogado (A1).
- **Consulta previa (art. 36):** no la proponemos para la beta si A1 sale a favor. Si sale en contra, la IA no se abre y la beta va con plantillas (P-019).

## 1. ¿Hace falta una EIPD?

**Norma.** El art. 35.1 RGPD la exige cuando sea probable un alto riesgo, sobre todo con nuevas tecnologías. El 35.3 da tres casos y el 35.4 remite a la lista de la autoridad de control [FB1]. La AEPD pide EIPD «en la mayoría de los casos» con dos o más criterios de su lista, que no es exhaustiva [FB8]. Presenta sus dos listas, la del art. 35.4 y la del 35.5, como orientativas [FB10].

**Criterios de la lista de la AEPD [FB8]:**

| Criterio | ¿Se cumple? | Por qué |
| --- | --- | --- |
| 1. Perfilado o valoración de personas, que cubra varios aspectos de su personalidad | Sí, probablemente | El informe describe la forma de pensar en todos los ejes del mapa (diez, más uno en pruebas), con lo firme, lo abierto y lo que importa |
| 2. Decisiones automatizadas | No | No se decide nada sobre nadie |
| 3. Observación o monitorización sistemática | No | — |
| 4. Categorías especiales, o datos que permitan deducir información relacionada con ellas | Sí | Opiniones políticas (art. 9.1 RGPD) |
| 5 y 6. Datos biométricos o genéticos | No | — |
| 7. Gran escala | No en la beta | De 20 a 50 personas. En el lanzamiento, quizá (C-601) |
| 8. Combinar bases de datos | No | — |
| 9. Personas vulnerables | No | Solo mayores de 18 años |
| 10. Nuevas tecnologías o uso innovador | Sí | Un modelo de lenguaje que redacta textos sobre la persona |
| 11. Tratamientos que impidan ejercer derechos | Quizá | No se puede acceder ni borrar lo que guarda el proveedor (art. 11.2 RGPD; IA-R9) |

**Otros indicios:**
- Art. 35.3 RGPD: no se toman decisiones (letra a); no es a gran escala en la beta (letra b); no hay observación de zonas públicas (letra c) [FB1].
- Art. 28.2 LOPDGDD, supuestos de mayor riesgo [FB2]: categorías especiales tratadas de forma no meramente incidental (c), perfiles (d) y, en la vía A, transferencias habituales a un tercer país sin adecuación declarada para ese destinatario (g).
- Lista de la AEPD de tratamientos sin EIPD (art. 35.5): ninguno de sus siete supuestos encaja. El de las asociaciones excluye los datos del art. 9.1 [FB9].

**Conclusión.** Hace falta una EIPD. Proponemos esta versión breve para la beta y una completa antes del lanzamiento (C-601).

## 2. Descripción del tratamiento (art. 35.7.a)

| Aspecto | Descripción |
| --- | --- |
| Finalidad | Que cada persona entienda mejor su propio pensamiento político y el de quien piensa distinto, con un texto que pide ella y que solo ve ella (spec/producto-v2.md §1 y §7) |
| Responsable y encargados | Guille, persona física (D-004). Encargados: Cloudflare y el proveedor de IA (vía A, Anthropic; vía B, AWS) |
| Interesados | De 20 a 50 adultos invitados por Guille (P-015). Muchos le conocen |
| Datos | Respuestas a casos, opciones, palabras libres, posición y margen por eje, importancias, temas y postura para la empatía. Son opiniones políticas. Detalle en `flujo-datos.md` §4.1 |
| Volumen | Unos dos informes y cinco lecturas de texto libre por recorrido (spec/ia.md §2). Con 20 a 50 personas y uno o dos recorridos, del orden de 140 a 700 llamadas en toda la beta |
| Duración | Del 15-ene al 7-feb-2027 (spec/producto-v2.md §13) |
| Tecnología | Navegador → Worker de Cloudflare sin registros → modelo Claude Opus 5.5 por API (spec/producto-v2.md §7) |
| Ciclo de vida | Respuestas en el dispositivo → consentimiento → envío → redacción → respuesta → informe guardado en el dispositivo → borrado por la persona. El proveedor conserva una copia según la vía (`flujo-datos.md` §6) |
| Contexto | Beta privada, en un periodo sin campaña electoral: la convocatoria de las municipales se espera el 29 y 30-mar-2027 (`spec/legal.md` §7). La IA no ve partidos ni la comparación (D-013) |

## 3. Necesidad y proporcionalidad (art. 35.7.b)

- **Finalidad legítima y explícita.** La persona pide su informe y es la única que lo ve.
- **Idoneidad.** Guille decidió que una IA potente mejora mucho la comprensión (D-013). La evaluación simétrica de C-304 debe demostrarlo sin sesgos antes de abrirla.
- **Necesidad.** La IA no es imprescindible para el servicio, y eso protege la libertad del consentimiento:
  - sin IA, la web funciona igual con plantillas (D-013);
  - hay alternativas menos intrusivas: IA en el dispositivo, de menor calidad; Claude en la UE (vía B); o enviar menos datos (A1 y A6, por ejemplo sin la posición por eje).
- **Proporcionalidad.** El beneficio es para la propia persona. El volumen es pequeño. El riesgo principal es jurídico (IA-R1).
- **Minimización** (art. 5.1.c y 25.2 RGPD, `spec/legal.md` RG3):
  - ni nombre, ni correo, ni IP, ni identificadores hacia el proveedor;
  - ni partidos, ni comparación, ni contexto personal;
  - el Worker, fuera de Access, para no recibir el correo [FB31];
  - casilla aparte para el texto libre (propuesta, PB9).
- **Limitación del plazo.** Nosotros no guardamos nada. El proveedor, según la vía (`flujo-datos.md` §6).
- **Transparencia.** Aviso por capas y pantalla de consentimiento con lo que sale, a quién, dónde y cuánto tiempo.
- **Derechos.** La retirada corta los envíos futuros. Lo ya enviado no se puede localizar (art. 11.2 RGPD [FB1]); se informa antes.
- **Encargados.** Contratos con DPA de Cloudflare y de Anthropic, o de AWS (`flujo-datos.md` §8). Aceptarlos es una decisión de Guille (D-021; A7).
- **Transferencias.** Vía A: cláusulas tipo. Vía B: en la UE (`flujo-datos.md` §7).
- **Base jurídica.** Consentimiento explícito (art. 9.2.a RGPD). Su límite es el art. 9.1 LOPDGDD [FB2]:
  - a favor de que no se busca identificar la ideología: lo pide la persona, es solo para ella, no hay cuenta, no se guarda y no se puede vincular a nadie;
  - en contra: la AEPD lee «ideología» en sentido amplio, incluida la postura ante debates sociales (caso «Gigaencuesta», `spec/legal.md` [FL4]), y el informe describe justo el pensamiento político (`spec/legal.md` §3.2).

## 4. Riesgos, medidas y riesgo residual (art. 35.7.c y d)

Escala propia, la misma que la EIPD de la donación: baja, media o alta. Probabilidad e impacto, antes de las medidas.

| ID | Riesgo para las personas | Prob. | Impacto | Medidas | Residual |
| --- | --- | --- | --- | --- | --- |
| IA-R1 | Que el tratamiento tenga como finalidad principal identificar la ideología y el consentimiento no baste (art. 9.1 LOPDGDD) | Media | Alto | Informe a petición y solo para la persona; nada guardado ni vinculable; sin etiquetas ideológicas ni partidos; describir, no clasificar; dictamen antes de abrir; planes B preparados (`spec/legal.md` §3.2) | Lo decide el abogado (A1) |
| IA-R2 | Vincular un envío con la identidad del tester. Vías: IP en tránsito; registro de Access (correo e IP, 24 h); analítica de seguridad (IP, 31 días); coincidencia de horas; datos identificativos en el texto libre; grupo pequeño de personas conocidas | Media | Alto | Worker fuera de Access; ficha sin identidad; sin registros; no reenviar IP ni cabeceras; aviso de no escribir nombres; casilla aparte para el texto libre; Guille no consulta la analítica salvo por un incidente de seguridad (propuesta) | Medio-bajo |
| IA-R3 | Que el proveedor conserve los datos y su personal o sus sistemas accedan a ellos: 30 días, 2 años si se marcan, puntuaciones 7 años, en EE. UU. | Alta (es lo que pasa por defecto en la vía A) | Medio (sin identidad) | Pedir retención cero; vía B con «none»; decir la verdad en el aviso; minimización | Medio (A sin retención cero); bajo (A con ella, o B) |
| IA-R4 | Acceso de autoridades de un tercer país | Baja | Alto | Sin identidad; `inference_geo: "us"` para un destino conocido, o vía B; evaluación de la transferencia por el abogado (A8) | Medio-bajo (A); bajo (B) |
| IA-R5 | Consentimiento no libre o no informado: personas que conocen a Guille y se sienten obligadas; información difícil; menores | Media | Medio | Botones del mismo peso; plantillas equivalentes; lectura fácil; lista exacta de lo que sale; declaración de 18 años o más; recordatorio antes de cada envío; la invitación dice que la IA es opcional | Bajo |
| IA-R6 | Sesgo, valoración o persuasión: que el texto trate peor a una sensibilidad, empuje hacia un polo o aconseje el voto | Media | Medio | La IA no ve partidos; reglas del redactor; 500 pares espejo e intercambio de etiquetas (C-304); comprobación automática de partidos y consejos de voto; lectura del panel plural; marca visible | Medio-bajo |
| IA-R7 | Errores o datos inventados en el informe (exactitud, art. 5.1.d RGPD) | Media | Bajo | La empatía solo con datos que se le dan, con fuente; salida en JSON validado; aviso «puede equivocarse» (Commercial Terms §D.3 [FB13]); plantillas de respaldo; canal para avisar de errores | Bajo |
| IA-R8 | Brecha o abuso del servidor: clave robada, Worker usado por terceros, instrucciones inyectadas en el texto libre | Baja | Medio | Clave como secreto; ficha firmada y con caducidad; tope de gasto; solo `/v1/messages`; sin herramientas; validación de la salida; pruebas (C-305) | Bajo |
| IA-R9 | No poder ejercer derechos sobre lo que guarda el proveedor (art. 11.2 RGPD) | Alta | Bajo | Se informa antes del consentimiento; la retirada corta los envíos futuros; plazos cortos, retención cero o «none» | Bajo-medio |
| IA-R10 | Exposición del informe en el dispositivo o al compartirlo (dispositivo compartido, capturas) | Media | Medio | «Borrar todo»; copia con contraseña; la tarjeta para compartir nunca enseña la comparación con partidos (spec/producto-v2.md §6.3); aviso en el informe | Bajo-medio |
| IA-R11 | Cambios del proveedor: plazos, condiciones o subencargados | Media | Medio | Revisar sus condiciones antes de cada fase; avisos de nuevos subencargados (Anthropic da 15 días para oponerse; Cloudflare avisa con 30 días de antelación [FB14], [FB24]); interruptor para pasar a plantillas | Bajo |

**Riesgo residual global:** medio con la vía A sin retención cero (IA-R1, IA-R3 e IA-R4). Medio-bajo con la vía A con retención cero e `inference_geo: "us"`, o con la vía B. IA-R1 no cambia con la vía.

**Otros cumplimientos que no son riesgos para las personas**, pero condicionan la apertura:
- Marca legible por máquina del art. 50.2 del Reglamento de IA, aplicable a la beta entera [FB4], [FB5] (A18).
- Anexo III 8(b) del Reglamento de IA: aplica desde el 2-dic-2027. El diseño ya separa la IA de la comparación (A17).
- Política de uso de Anthropic, en la vía A: nada de desinformación electoral, suplantación de candidaturas ni desaliento del voto [FB19].

## 5. Plan de medidas

| Medida | Quién | Tarea | Estado | Antes de |
| --- | --- | --- | --- | --- |
| Dictamen L1 (A1, A2, A5 a A8, A10, A12, A14 y A26) | Abogado | P-005 | Sin abogado | 8-ene |
| Elegir la vía de la IA y `inference_geo`; pedir la retención cero | Guille | P-018, A8, A10 | Abierto | 8-ene |
| Worker fuera de Access, ficha, sin registros, tope y pruebas | Claude | C-305 | Pendiente | Abrir la IA |
| Instrucciones del redactor y esquema de salida sin datos personales | Claude | C-301, C-302 | Pendiente | Abrir la IA |
| Evaluación simétrica de la IA | Claude | C-304 | Pendiente | Abrir la IA |
| Pantalla de consentimiento, recordatorio y retirada | Codex | X-304 | Pendiente | Abrir la IA |
| Marca visible y legible por máquina | Codex | X-301 | Pendiente | Abrir la IA |
| Aviso a testers y condiciones en la web | Codex | X-307 | Pendiente | 15-ene |
| Aprobar los textos de este paquete | Guille | Puerta 4 (D-021) | Pendiente | 15-ene |
| Configurar Access | Codex, con la cuenta de Guille | X-104, X-501, P-002 | Bloqueada (sin cuenta) | 15-ene |
| Preguntas del cuestionario sobre confianza y comprensión del tratamiento (art. 35.9) | Claude | C-501 | Pendiente | 8-ene |
| Registro de actividades al día | Claude y Guille | C-111 | Borrador | 15-ene |

## 6. Consulta previa a la AEPD (art. 36)

- El art. 36.1 RGPD la exige cuando la EIPD muestra un alto riesgo que el responsable no puede mitigar [FB1].
- Con las medidas del §5, el riesgo residual para las personas es medio o medio-bajo. No proponemos consulta previa para la beta.
- IA-R1 es distinto: si el abogado concluye que la finalidad principal es identificar la ideología, el tratamiento no tiene base. La consulta previa no lo arregla: la IA no se abre y se aplican los planes B.
- Si el abogado ve un riesgo alto que no se puede mitigar, habría que consultar antes de abrir. Eso no cabe antes del 15-ene: la beta iría con plantillas (P-019).

## 7. Opinión de los interesados y del delegado

- **Delegado de protección de datos:** no hay (A13).
- **Opinión de los interesados (art. 35.9 RGPD [FB1]):** el cuestionario de la beta preguntará si se entendió qué se envía y si se confía en el tratamiento (C-501). Servirá para la EIPD completa del lanzamiento (C-601).

## 8. Revisión

- Antes del lanzamiento (C-601): gran escala (art. 35.3.b), delegado (A13), vía elegida y apertura al público.
- Cada vez que cambien el proveedor, el modelo, las instrucciones, lo que se envía o los plazos.
- Al acabar la beta, con lo aprendido en el cuestionario.

## 9. Aprobación

| Papel | Persona | Fecha | Estado |
| --- | --- | --- | --- |
| Redacta | Claude (agente de IA), carril legal | 2-dic-2026 | Borrador |
| Revisa | [Abogado] | — | Pendiente |
| Aprueba y firma | [NOMBRE Y APELLIDOS DEL RESPONSABLE] | — | Pendiente |

## Fuentes de este documento

Consultadas el 1-dic-2026, salvo lo que se indica. Lista completa en `README.md`.

- [FB1] RGPD, arts. 5, 11, 25, 35 y 36 (arts. 5.1 y 25.2 comprobados el 2-dic-2026): https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807
- [FB2] LOPDGDD (consolidada a 27-dic-2025), arts. 9.1 y 28.2: https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673
- [FB4] Reglamento de IA, arts. 50 y 113 (consolidado a 27-jul-2026): https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 y https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113
- [FB5] Comisión, preguntas y respuestas sobre el art. 50 (24-jul-2026): https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act
- [FB8] AEPD, lista de tratamientos que requieren EIPD (sin fecha en el documento): https://www.aepd.es/documento/listas-dpia-es-35-4.pdf
- [FB9] AEPD, lista de tratamientos que no requieren EIPD (metadatos del archivo: 31-jul-2019): https://www.aepd.es/documento/ListasDPIA-35.5l.pdf
- [FB10] AEPD, «Realización de evaluaciones de impacto» (modificada el 23-abr-2025): https://www.aepd.es/derechos-y-deberes/cumple-tus-deberes/medidas-de-cumplimiento/evaluaciones-de-impacto
- [FB13] Anthropic, Commercial Terms (17-jun-2025): https://www.anthropic.com/legal/commercial-terms
- [FB14] Anthropic, Data Processing Addendum (24-feb-2025): https://www.anthropic.com/legal/data-processing-addendum
- [FB19] Anthropic, Usage Policy (12-nov-2026): https://www.anthropic.com/legal/aup
- [FB24] Cloudflare, Customer DPA v6.4 (3-abr-2026): https://www.cloudflare.com/cloudflare-customer-dpa/
- [FB31] Cloudflare, token de aplicación de Access (17-nov-2026): https://developers.cloudflare.com/cloudflare-one/identity/authorization-cookie/application-token/
- Caso «Gigaencuesta» y análisis del art. 9.1 LOPDGDD: `spec/legal.md` [FL4] y §3.2.
