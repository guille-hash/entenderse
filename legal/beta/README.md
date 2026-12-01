Borrador para el dictamen L1 del abogado. No es asesoramiento jurídico.

# Paquete de la beta privada para el abogado (dictamen L1)

Versión 0.1 · 2-dic-2026 · Claude (agente de IA), carril legal · Tarea C-111 · Estado: borrador. No lo ha revisado el abogado ni lo ha aprobado Guille (puerta 4, D-021).

## Para qué sirve

- Reúne lo que necesita el abogado para el **dictamen L1** de `spec/legal.md` §4: la beta privada de Entenderse, del 15-ene al 7-feb-2027, con 20 a 50 testers invitados (spec/producto-v2.md §13).
- Se entrega **antes del 18-dic-2026**. El dictamen se pide **para el 8-ene-2027**.
- Entenderse es una web pública y gratuita que ayuda a las personas en España a entender su propio pensamiento político y el de quienes piensan distinto. **No recomienda voto.**
- Los textos para testers están en lectura fácil. Los demás son para el abogado.
- Marcas:
  - «[no verificado]»: no lo hemos podido comprobar en una fuente abierta;
  - «[HUECO]»: depende de una decisión de Guille, con la opción por defecto del proyecto;
  - «propuesta»: plazo u opción de este borrador, sin decidir.
- Las fuentes externas se consultaron el 1-dic-2026 (salvo lo que se indica) y están al final, con los identificadores [FB1] a [FB46]. Las de `spec/legal.md` conservan sus identificadores [FLn].

## Índice y orden de lectura

| Orden | Archivo | Qué es | Para quién |
| --- | --- | --- | --- |
| 1 | `README.md` | Este índice: qué se decide, contradicciones, huecos y fuentes | Abogado |
| 2 | `flujo-datos.md` | Del dispositivo al Worker de Cloudflare y al proveedor de IA: qué viaja, registros, conservación, transferencias y encargados | Abogado |
| 3 | `consentimiento-ia.md` | Consentimiento explícito y separado para el informe con IA, con sus variantes según P-018 | Testers |
| 4 | `aviso-privacidad-testers.md` | Aviso por capas para los tres tratamientos | Testers |
| 5 | `condiciones-beta.md` | Condiciones de uso de la beta privada | Testers |
| 6 | `registro-actividades.md` | Registro de actividades (art. 30 RGPD) | Abogado y Guille |
| 7 | `eipd-informe-ia.md` | Evaluación de impacto breve del informe con IA | Abogado y Guille |

## La beta en una pantalla

- **Responsable:** Guille, persona física, a título personal (D-004). La asociación llega antes del lanzamiento del 1-mar-2027.
- **Tres tratamientos:**
  - **T1 · Acceso:** correo de la invitación y registros de entrada en Cloudflare Access.
  - **T2 · Informe con IA:** solo con consentimiento explícito; opiniones políticas hacia un proveedor de IA.
  - **T3 · Cuestionario voluntario y comentarios:** por correo a hola@entender.se. Incluye la fila «Comentarios y contacto» de `spec/legal.md` §2.
- **Lo demás se queda en el dispositivo:** respuestas, mapa, informe con plantillas y comparación con partidos. Si eso es tratamiento nuestro es la pregunta A3.
- **Reglas mientras no haya dictamen** (`spec/legal.md` §1): ninguna respuesta real de otra persona sale hacia una API de IA; el Worker de IA no se abre a testers.

## Qué decide el abogado

Los seis puntos del dictamen L1 están en `spec/legal.md` §4 y sus preguntas, en el §5 ([`spec/legal.md`](../../spec/legal.md)).

| Punto del dictamen L1 | Preguntas | Dónde está en este paquete |
| --- | --- | --- |
| 1. Si el informe con IA es lícito con consentimiento explícito pese al art. 9.1 LOPDGDD, y si no, qué plan B | A1, A2 | `eipd-informe-ia.md` §3 e IA-R1; `consentimiento-ia.md` |
| 2. IA por API: contratos, transferencia a EE. UU., `inference_geo` y si la retención cero es condición | A7, A8, A10 (y A9, A11) | `flujo-datos.md` §6 a §8 |
| 3. Condiciones, aviso por capas, consentimiento separado y avisos de IA y de inexactitud | A4, A5 | `condiciones-beta.md`, `aviso-privacidad-testers.md`, `consentimiento-ia.md` |
| 4. Qué datos van a la IA, texto libre incluido, y el control de testers del Worker fuera de Access | A6 | `flujo-datos.md` §4 y §9; `consentimiento-ia.md` §2 |
| 5. EIPD breve y registro de actividades, o por qué no hacen falta | A12 | `eipd-informe-ia.md`; `registro-actividades.md` |
| 6. Edad mínima y responsabilidad de Guille como persona física | A14, A26 | `condiciones-beta.md` §5 y §10; `aviso-privacidad-testers.md` §2.9 |

### Preguntas nuevas que abre este paquete

Proponemos añadirlas a `spec/legal.md` §5 (como A34 en adelante; lo hace el director).

- **PB1.** El art. 7.1 RGPD pide poder demostrar el consentimiento, y el diseño no guarda nada en el servidor. ¿Bastan el registro en el dispositivo, la versión del texto en cada envío y el rechazo del Worker sin ella? (`consentimiento-ia.md` §7)
- **PB2.** ¿Es el informe con IA «elaboración de perfiles» (art. 4.4 RGPD), con la mención que pide el art. 11.2 LOPDGDD en la primera capa? La ponemos por prudencia.
- **PB3.** Lo que guarda el proveedor de IA no se puede localizar, porque no guardamos nada que lo vincule a nadie. ¿Basta con informarlo antes, con el art. 11.2 RGPD?
- **PB4.** Invitación en dos pasos (primero el «sí», después el correo en Access), para que el dato venga del interesado (art. 13) y no de otra fuente (art. 14). ¿Vale la respuesta «Acepto» al correo como aceptación de las condiciones y como prueba?
- **PB5.** hola@entender.se se reenvía al buzón habitual de Guille (D-020, P-016). ¿Hace falta contrato de encargo con el proveedor de ese buzón? ¿Vale una cuenta de consumo? ¿Desde qué dirección se contestan los derechos, si D-020 dice que no se envía nada desde hola@?
- **PB6.** Cloudflare guarda metadatos con IP aunque se apaguen los registros del Worker: 24 h en Access y 31 días en la analítica y los eventos de seguridad. ¿Es aceptable? ¿Conviene alojar el Worker de IA en otro nombre de host o en otra zona? [Si eso cambia algo: no verificado.]
- **PB7.** En el cuestionario por correo, ¿basta una frase de consentimiento explícito para las opiniones políticas que el tester cuente sin que se le pidan? ¿O es mejor pedir que no las cuente y borrar lo que llegue?
- **PB8.** ¿Edad mínima de 18 años para toda la beta, y no solo para la IA? (Amplía A14.)
- **PB9.** ¿Un consentimiento aparte, y opcional, para que la IA lea el texto libre antes de confirmarlo? Es texto abierto y puede llevar datos identificativos.
- **PB10.** ¿Se aplica el bloqueo del art. 32 LOPDGDD al borrar correos y cuestionarios de la beta? ¿Cómo?

## Qué pasa si no hay dictamen (P-019)

- **Opción por defecto de P-019 (abierta):** la beta empieza el 15-ene con plantillas y la IA se activa cuando llegue el dictamen.
- **Hasta entonces:**
  - ninguna respuesta real de otra persona sale hacia una API de IA (`spec/legal.md` §1, regla 1; P-021);
  - el Worker de IA no se abre a testers (regla 3; C-305);
  - la pantalla de consentimiento no aparece; en su lugar sale el texto de `consentimiento-ia.md` §6.
- **Efecto en el paquete:** T2 queda en reserva (consentimiento, su parte del aviso, su fila del registro y la EIPD). T1 y T3 siguen haciendo falta.
- **[HUECO] P-019 solo habla de la IA.** No dice si las condiciones y el aviso de T1 y T3 pueden usarse sin la revisión del abogado. Opción por defecto que propone este paquete: Guille los aprueba en la puerta 4 (D-021), la beta los usa y el abogado los revisa en cuanto llegue. Es una decisión de Guille: hay que llevarla a `coord/PREGUNTAS.md`.
- **Si el dictamen dice que el consentimiento no basta (A1):** planes B de `spec/legal.md` §3.2: solo plantillas; IA en el dispositivo; o «Llévatelo a tu asistente», con salvaguardas.

## Contradicciones detectadas

No las resolvemos aquí. Las decide Guille o el director, según el caso.

1. **D-016 dice que las respuestas «no se guardan».** Anthropic las conserva hasta 30 días, 2 años si las marca y 7 años sus puntuaciones de seguridad [FB17]. Ya está en `spec/legal.md` («Choques», 1) y en P-021.1, abierta. Los textos de este paquete usan los plazos reales.
2. **D-019 promete Workers «sin registros».** Los registros del Worker vienen activados y hay que apagarlos (P-021.2) [FB27]; que `observability.enabled = false` los apague todos está [no verificado] [FB28]. Además, Cloudflare guarda metadatos que no se apagan desde el Worker:
   - registro de entrada de Access: correo e IP, 24 h [FB29];
   - analítica de seguridad: una muestra de todas las peticiones, filtrable por IP, 31 días en el plan gratuito [FB36];
   - eventos de seguridad: 31 días, si actúa una regla [FB35];
   - registro de actividad de Email Routing: remitente, destinatario y asunto [FB37].

   Lo nuevo respecto a P-021 son los tres últimos. «Sin registros» solo puede significar «sin registros de contenido nuestros».
3. **Anthropic se contradice en sus propias fuentes.** Su página técnica dice que el contenido «is not retained by default», salvo en los «Covered Models» [FB16]. Su centro de privacidad dice que lo borra «within 30 days» [FB17]. El paquete usa 30 días hasta que Anthropic lo aclare por escrito.
4. **La tabla «Qué sale del dispositivo» de spec/producto-v2.md §5** no incluye el texto libre sin confirmar que recibe el lector (§7 sí lo incluye, y `spec/legal.md` §2 también). El consentimiento lo nombra.
5. **«La variante que viste nunca sale del dispositivo» y «nunca el contexto personal»** (spec/producto-v2.md §5, puntos 3 y tabla) frente a «textos de los casos» como dato que recibe la IA (§5 y §7). Si viaja el texto de la variante (por ejemplo, la versión para quien vive de alquiler), revela el contexto. La especificación no dice qué texto viaja.
6. **«Nunca el contexto personal, salvo que la persona lo pida»** (spec/producto-v2.md §5) no aparece en el §7, y `spec/legal.md` RG3 deja «por decidir» el texto libre y la posición por eje. No está claro si el contexto puede viajar. El consentimiento no lo ofrece.
7. **D-020 dice que no se envía nada desde hola@entender.se.** Pero hay que contestar las peticiones de derechos y avisar a los testers de cambios. Si se contesta desde el correo personal de Guille, este queda expuesto (PB5).
8. **P-018 no tiene opción por defecto para la beta**, pero D-016 y P-004 suponen la clave de API de Anthropic y `spec/legal.md` §2 dibuja la beta con la API de Anthropic. El paquete trata la vía A como la de partida y da las variantes de la vía B.
9. **Edad:** el recorrido local no pide edad (spec/producto-v2.md §4). El paquete propone pedir 18 años o más para toda la beta (PB8). Es una propuesta, no un cambio aplicado.

## Huecos que dependen de Guille

| Hueco | Dónde | Opción por defecto | Origen |
| --- | --- | --- | --- |
| Nombre, NIF y dirección del responsable | Aviso, condiciones, registro y EIPD | Guille, persona física. Sus datos van en el texto que ven los testers, nunca en el repo público | D-004, D-025 |
| Correo de contacto | Todos los textos | hola@entender.se, si el dominio y el reenvío están listos antes del 15-ene. Si no, otro correo por decidir | P-001, P-016, D-020 |
| Vía de la IA | Consentimiento, aviso, flujo, registro y EIPD | Vía A, la API de Anthropic, como suponen D-016 y P-004 | P-018 |
| `inference_geo` (vía A) | Consentimiento, aviso y flujo | Sin opción por defecto en el proyecto. Propuesta: `"us"`, para un destino conocido (×1,1 en el precio [FB18]) | A8 |
| Retención cero (vía A) | Consentimiento, aviso y EIPD | Sin ella hasta que Anthropic la conceda: se pide a ventas [FB16] | A10 |
| Proveedor del buzón de Guille | T1 y T3 | Por confirmar | P-016, PB5 |
| Canal del cuestionario | T3 | La web prepara un correo y el tester lo revisa y lo envía desde su cuenta. Así no se abre otra salida de datos desde la web (spec/producto-v2.md §2) | C-501 |
| Método de entrada de Access | T1 | Código de un solo uso por correo [FB32] | X-104 |
| Plazos | T1 y T3 | 7 días para quitar un correo de Access tras la baja o el fin de la beta; 3 meses tras la beta para correos y cuestionarios (`spec/legal.md` §2) | Propuesta |
| Datos de la beta cuando exista la asociación | Aviso §2.1 | No pasan a la asociación y se borran en plazo | D-004, A26 |
| Aceptación de las condiciones | Condiciones §14 | Respuesta «Acepto» al correo de invitación | PB4 |
| Segundo factor en las cuentas de Cloudflare, del proveedor de IA y del buzón | Registro | Activarlo | — |
| T1 y T3 sin dictamen | Este README | Guille aprueba los textos y la beta los usa | P-019 (ampliación) |

## Supuestos técnicos del paquete

- Modelo: Claude Opus 5.5, el que fija spec/producto-v2.md §7.
- Tres usos de la IA: informe de criterio, informe de empatía y lector de texto libre (spec/producto-v2.md §7). El de empatía depende de que sus contenidos estén listos (C-303).
- Worker de IA fuera de Access, con una ficha breve sin identidad que emite una función protegida por Access (`spec/legal.md` RG3; C-305). No está construido.
- Solo `/v1/messages` en la vía A; nada de lotes, archivos, hilos ni ejecución de código.
- Vía B: `bedrock-runtime` en eu-south-2 (España) con el perfil `eu.anthropic.claude-opus-5-5` [FB41], modo de retención `none` [FB38] y registro de invocaciones apagado [FB45].
- Sin funciones de Cloudflare contra robots ni de límite de uso en la beta, salvo que X-104 las active. Si se activan, se añaden sus cookies y sus eventos de seguridad.

## Lo que no hemos podido comprobar

- Que Anthropic no figure en la lista oficial del Marco UE-EE. UU. (solo una fuente secundaria [FB44]) y que Cloudflare figure activa (lo dice su política [FB25]). La lista oficial no se pudo leer.
- Que Opus 5.5 admita el modo «none» en Bedrock [FB38], [FB39].
- La entidad de AWS que contrataría Guille y su situación en el Marco [FB43].
- Que `observability.enabled = false` apague todos los registros del Worker [FB28].
- Si se pueden apagar el registro de Access y la analítica de seguridad, y si esta cubre `*.pages.dev` y `*.workers.dev` [FB29], [FB36].
- El plazo del registro de actividad de Email Routing [FB37] y la duración de la cookie `CF_Authorization`.
- Si el personal de Anthropic revisa a mano lo marcado por sus sistemas automáticos.
- El texto de las directrices de la Comisión sobre el art. 50 [FB6] y las Directrices 05/2020 del CEPD sobre el consentimiento [FB46]: no se leyeron en esta sesión.
- La fecha de interposición del recurso Latombe en el propio DOUE [FB12].

## Actualizaciones que proponemos para `spec/legal.md`

Las aplica el director; aquí solo se listan.

- **RG4 y RG6:** Bedrock tiene modos de retención `none`, `default` y `aws_review`, y dice no compartir contenido con los proveedores de modelos en ningún modo [FB38], [FB40]. Entre los modelos Claude, solo los Fable exigen en Bedrock retener todo el tráfico 30 días y la posible revisión de AWS [FB39]. Desde eu-south-2, el perfil UE de Opus 5.5 solo va a regiones de la UE [FB41].
- **IA5 y A18:** Opus 5.5 lleva una marca de agua de texto en la API de Anthropic [FB21] y en Bedrock [FB42]. La Comisión dice que el proveedor del sistema debe asegurar la marca y que la del modelo puede facilitarla [FB5].
- **P-021.2:** añadir la analítica y los eventos de seguridad de Cloudflare y el registro de Email Routing (contradicción 2).
- **§5:** añadir PB1 a PB10.

## Fuentes

Consultadas el 1-dic-2026, salvo lo que se indica. Entre paréntesis, la fecha del documento cuando consta.

**Normas y autoridades**

- [FB1] RGPD, Reglamento (UE) 2016/679 (arts. 5.1 y 25.2 comprobados el 2-dic-2026): https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807
- [FB2] LOPDGDD, Ley Orgánica 3/2018 (consolidada a 27-dic-2025): https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673
- [FB3] LSSI, Ley 34/2002 (consolidada a 23-ene-2025): https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758
- [FB4] Reglamento (UE) 2024/1689 de IA, arts. 50 y 113 (consolidado a 27-jul-2026): https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 y https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113
- [FB5] Comisión, preguntas y respuestas sobre el art. 50 (24-jul-2026): https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act
- [FB6] Comisión, directrices sobre las obligaciones de transparencia (20-jul-2026; página actualizada el 5-nov-2026) [texto no leído]: https://digital-strategy.ec.europa.eu/en/library/guidelines-transparency-obligations-providers-and-deployers-ai-systems
- [FB7] Comisión, código de buenas prácticas sobre contenido generado por IA (versión final, 10-jun-2026): https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content
- [FB8] AEPD, lista de tratamientos que requieren EIPD, art. 35.4 (sin fecha en el documento): https://www.aepd.es/documento/listas-dpia-es-35-4.pdf
- [FB9] AEPD, lista de tratamientos que no requieren EIPD, art. 35.5 (metadatos del archivo: 31-jul-2019): https://www.aepd.es/documento/ListasDPIA-35.5l.pdf
- [FB10] AEPD, «Realización de evaluaciones de impacto» (modificada el 23-abr-2025): https://www.aepd.es/derechos-y-deberes/cumple-tus-deberes/medidas-de-cumplimiento/evaluaciones-de-impacto
- [FB11] AEPD, «Derecho de información» (modificada el 10-nov-2023): https://www.aepd.es/derechos-y-deberes/conoce-tus-derechos/derecho-de-informacion
- [FB12] Recurso Latombe, C-703/25 P (aviso en el DOUE; datos por búsqueda, página no abierta): https://eur-lex.europa.eu/eli/C/2025/6610/oj

**Anthropic**

- [FB13] Commercial Terms (17-jun-2025): https://www.anthropic.com/legal/commercial-terms
- [FB14] Data Processing Addendum (24-feb-2025): https://www.anthropic.com/legal/data-processing-addendum
- [FB15] Privacy Policy (10-sep-2026): https://www.anthropic.com/legal/privacy
- [FB16] API and data retention: https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
- [FB17] Conservación de datos comerciales (1-jul-2026): https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data
- [FB18] Data residency: https://platform.claude.com/docs/en/manage-claude/data-residency
- [FB19] Usage Policy (12-nov-2026): https://www.anthropic.com/legal/aup
- [FB20] Subencargados (sin fecha visible; https://www.anthropic.com/subprocessors redirige aquí): https://trust.anthropic.com/subprocessors
- [FB21] «How Claude marks AI-generated content» (actualizado la semana del 1-dic-2026, sin fecha exacta): https://support.claude.com/en/articles/16266773-how-claude-marks-ai-generated-content
- [FB22] Claude in Amazon Bedrock: https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock

**Cloudflare**

- [FB23] Self-Serve Subscription Agreement (12-sep-2025): https://www.cloudflare.com/terms/
- [FB24] Customer DPA v6.4 (3-abr-2026): https://www.cloudflare.com/cloudflare-customer-dpa/
- [FB25] Privacy Policy (4-nov-2025): https://www.cloudflare.com/privacypolicy/
- [FB26] Subencargados (1-oct-2025): https://www.cloudflare.com/gdpr/subprocessors/cloudflare-services/
- [FB27] Workers Logs (30-nov-2026): https://developers.cloudflare.com/workers/observability/logs/workers-logs/
- [FB28] Configuración de Wrangler: https://developers.cloudflare.com/workers/wrangler/configuration/
- [FB29] Cloudflare One, conservación de registros (15-oct-2026): https://developers.cloudflare.com/cloudflare-one/insights/logs/
- [FB30] Registros de autenticación de Access (1-may-2026): https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/access-authentication-logs/
- [FB31] Token de aplicación de Access (17-nov-2026): https://developers.cloudflare.com/cloudflare-one/identity/authorization-cookie/application-token/
- [FB32] Código de un solo uso de Access (31-ago-2026): https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/
- [FB33] Planes de Zero Trust (50 usuarios y registros de hasta 24 h en el plan gratuito): https://www.cloudflare.com/plans/sase-zero-trust.md
- [FB34] Cookies de Cloudflare (10-nov-2026): https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/
- [FB35] Eventos de seguridad (2-oct-2026): https://developers.cloudflare.com/waf/analytics/security-events/
- [FB36] Analítica de seguridad (27-oct-2026): https://developers.cloudflare.com/waf/analytics/security-analytics/
- [FB37] Email Routing (24-nov-2026): https://developers.cloudflare.com/email-routing/ y https://developers.cloudflare.com/email-routing/llms-full.txt

**Amazon Web Services**

- [FB38] Bedrock, conservación de datos: https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html
- [FB39] Bedrock, detección de abusos: https://docs.aws.amazon.com/bedrock/latest/userguide/abuse-detection.html
- [FB40] Bedrock, protección de datos: https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html
- [FB41] Bedrock, ficha de Claude Opus 5.5 (lanzado el 22-sep-2026): https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-opus-5-5.html
- [FB42] Bedrock, marcas de agua: https://docs.aws.amazon.com/bedrock/latest/userguide/watermarking.html
- [FB43] Centro RGPD de AWS: https://aws.amazon.com/compliance/gdpr-center/
- [FB45] Bedrock, registro de invocaciones: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html

**Otras**

- [FB44] Sonomos, fuente secundaria: Anthropic fuera de la lista del Marco (18-nov-2026; `spec/legal.md` [FL31]): https://sonomos.ai/blog/anthropic-openai-google-dpf-sccs-2026/
- [FB46] CEPD, Directrices 05/2020 sobre el consentimiento (4-may-2020) [no leídas en esta sesión]: https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-052020-consent-under-regulation-2016679_es
