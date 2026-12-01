Borrador para el dictamen L1 del abogado. No es asesoramiento jurídico.

# Registro de actividades de tratamiento de la beta (art. 30 RGPD)

Versión 0.1 · 2-dic-2026 · Claude, carril legal · Tarea C-111 · Para el abogado y para Guille. Índice del paquete en `README.md`.

## Por qué hace falta

- El art. 30.1 RGPD obliga al responsable a llevar un registro con el contenido de sus letras a) a g) [FB1].
- La excepción del art. 30.5 para organizaciones de menos de 250 personas no se aplica si el tratamiento puede entrañar un riesgo, no es ocasional o incluye categorías especiales del art. 9.1 [FB1]. T2 trata opiniones políticas.
- El art. 31.1 LOPDGDD remite a ese registro y permite organizarlo por conjuntos de datos [FB2].
- No llevarlo es infracción grave (art. 73.n LOPDGDD [FB2]).
- `spec/legal.md` RG7 ya lo da por obligatorio desde la beta.

## Datos comunes a todos los tratamientos (art. 30.1.a)

| Campo | Contenido |
| --- | --- |
| Responsable | [NOMBRE Y APELLIDOS DEL RESPONSABLE], persona física, promotor de Entenderse a título personal durante la beta (D-004). [HUECO: NIF y dirección, fuera del repositorio público (D-025).] |
| Contacto | hola@entender.se [HUECO: P-001 y P-016] |
| Corresponsables | Ninguno |
| Representante | No aplica: el responsable reside en España [no verificado: dato que confirma Guille] |
| Delegado de protección de datos | No designado. Propuesta: no obligatorio en la beta (A13) |
| Periodo | Desde las invitaciones (enero de 2027) hasta el fin de los plazos de supresión |

## T1 · Acceso a la beta

| Campo | Contenido | Fuente |
| --- | --- | --- |
| Finalidad (b) | Invitar a los testers, dejar entrar solo a las personas invitadas, avisarles de cambios y cerrar el acceso al acabar | `condiciones-beta.md` |
| Base jurídica | Art. 6.1.b RGPD (condiciones de la beta) o 6.1.a (A4) | [FB1] |
| Interesados (c) | Testers invitados, de 18 años o más (propuesta), entre 20 y 45 personas más Guille y los revisores (P-015) | P-015 |
| Datos (c) | Correo; correspondencia de la invitación y la aceptación; en cada entrada: correo, ID de usuario, IP, país, aplicación, proveedor de identidad, resultado, hora y Ray ID. Sin categorías especiales | [FB30] |
| Origen | El propio tester, tras decir que sí a la invitación | PB4 |
| Destinatarios (d) | Encargado: Cloudflare, Inc. (Access y Pages). Subencargados de Cloudflare, como Google LLC para Zero Trust. Proveedor del buzón de Guille [HUECO]. Sin cesiones | [FB24], [FB26] |
| Transferencias (e) | EE. UU. (Cloudflare): Marco UE-EE. UU., con cláusulas tipo de respaldo. Buzón: [HUECO] | [FB24], [FB25] |
| Supresión (f) | Lista de Access: fin de la beta o baja, más 7 días (propuesta). Registro de entrada: 24 h, por Cloudflare. Correspondencia: 3 meses tras la beta (propuesta). Analítica de seguridad de la zona: 31 días, por Cloudflare | [FB29], [FB36] |
| Seguridad (g) | Access con código de un solo uso; lista cerrada de correos; HTTPS; cuenta de Cloudflare con segundo factor [HUECO: lo activa Guille]; mínimo de administradores | [FB32] |
| EIPD | No por sí solo: no reúne dos criterios de la lista de la AEPD | [FB8] |
| Estado | Diseñado. Lo configura Codex (X-104 y X-501) cuando Guille cree la cuenta (P-002) | — |

## T2 · Informe con IA

| Campo | Contenido | Fuente |
| --- | --- | --- |
| Finalidad (b) | Redactar, a petición de la persona y solo para ella, su informe de criterio y su informe de empatía, y leer su texto libre para proponerle una opción | spec/producto-v2.md §7 |
| Base jurídica | Consentimiento explícito y separado: arts. 6.1.a y 9.2.a RGPD, con el límite del art. 9.1 LOPDGDD (A1, A2) | [FB1], [FB2] |
| Interesados (c) | Testers que dan su consentimiento y declaran 18 años o más | `consentimiento-ia.md` |
| Datos (c) | Categoría especial: opiniones políticas (art. 9.1 RGPD). Textos de los casos, opciones elegidas, palabras libres, posición y margen por eje, importancias, temas y postura para la empatía, texto libre sin confirmar si la persona lo pide. En tránsito por Cloudflare: IP, navegador y ficha sin identidad. Se elabora un perfil descriptivo, sin decisiones (art. 22 RGPD) | `flujo-datos.md` §4.1; [FB1] |
| Origen | El dispositivo del tester, al pulsar «Redactar mi informe con IA» | — |
| Destinatarios (d) | Encargados: Cloudflare, Inc. (Worker de IA, sin conservación) y el proveedor de IA según P-018: vía A, Anthropic Ireland, Limited, con sus subencargados (Google Cloud, AWS, Microsoft Azure y Cloudflare); vía B, Amazon Web Services. Sin cesiones | [FB14], [FB20], [FB22] |
| Transferencias (e) | Vía A: EE. UU. (reposo) y EE. UU. u otros países (inferencia, según `inference_geo`), con las cláusulas tipo del DPA de Anthropic. Vía B: regiones de la UE; AWS es una empresa de EE. UU. Cloudflare: Marco UE-EE. UU. | [FB14], [FB18], [FB24], [FB41] |
| Supresión (f) | Responsable y Worker: nada. Vía A: hasta 30 días; hasta 2 años si se marca por posible abuso; puntuaciones de seguridad, hasta 7 años. Con retención cero: nada tras responder, salvo lo marcado. Vía B: nada con el modo «none» [no verificado para este modelo] | [FB16], [FB17], [FB38] |
| Seguridad (g) | Worker fuera de Access con ficha sin identidad; registros del Worker desactivados y sin `console.log` de contenido; clave como secreto del Worker; tope de gasto diario y mensual; HTTPS; solo `/v1/messages`; esquemas JSON sin datos personales; salida validada (sin partidos ni consejo de voto); retención cero o modo «none» si se consiguen | `flujo-datos.md` §9 |
| EIPD | Sí, breve: `eipd-informe-ia.md` | [FB8] |
| Estado | Diseñado. No se abre a testers sin el dictamen L1 (P-019; `spec/legal.md` §1, regla 3) | — |

## T3 · Cuestionario voluntario y comentarios

| Campo | Contenido | Fuente |
| --- | --- | --- |
| Finalidad (b) | Saber qué entienden los testers, qué falla y qué mejorar; estimar si aportarían sus respuestas en el futuro; recoger su opinión sobre el tratamiento de sus datos (art. 35.9 RGPD) | `spec/datos-publicos.md` §10; [FB1] |
| Base jurídica | Consentimiento (art. 6.1.a RGPD). Para las opiniones políticas que el tester cuente sin que se le pidan, consentimiento explícito con una frase en el correo (art. 9.2.a; PB7) | [FB1] |
| Interesados (c) | Testers que deciden contestar o escribir | — |
| Datos (c) | Correo, nombre si lo pone, respuestas y comentarios. Puede haber opiniones políticas aunque no se pidan | — |
| Origen | El propio tester, desde su correo | — |
| Destinatarios (d) | Encargados: Cloudflare (Email Routing) y el proveedor del buzón de Guille [HUECO]. Sin cesiones. Lo que se publique de la beta irá sin nombres ni datos identificativos | [FB37] |
| Transferencias (e) | Cloudflare: EE. UU., Marco UE-EE. UU. Buzón: [HUECO] | [FB24], [FB25] |
| Supresión (f) | Correos: 3 meses tras la beta (propuesta, `spec/legal.md` §2). Registro de actividad de Email Routing (remitente, destinatario y asunto): plazo no publicado [no verificado] | [FB37] |
| Seguridad (g) | Buzón con segundo factor [HUECO]; carpeta aparte; conclusiones sin nombres; borrado al vencer el plazo | — |
| EIPD | No por sí solo. Revisar si el cuestionario acaba pidiendo opiniones políticas | [FB8] |
| Estado | Canal por decidir en C-501 | — |

## Fuera de este registro

- **Lo que se calcula en el dispositivo:** respuestas, mapa, informe con plantillas y comparación. Entra en el registro solo si el abogado responde que sí a A3.
- **Archivo del manual del 29-N en el repo privado `entenderse-fuentes`:** es otro tratamiento de Guille (`spec/legal.md` §2, A33). Debería entrar en su registro, pero no es de la beta.
- **Contactos de revisores y fundadores** (abogado, politólogo, panel y asociación): tratamiento de Guille fuera de la beta. Conviene registrarlo aparte.
- **Pruebas de Guille con su propia cuenta de Claude:** solo con datos suyos o sintéticos (`spec/legal.md` §1, regla 2).
- **Donación de datos:** no existe hasta el dictamen L3 (D-015).
- **Lanzamiento:** el registro lo llevará la asociación (C-601).

## Cuándo se actualiza

- Antes del 15-ene-2027, con P-018 decidida y el dictamen L1.
- Cada vez que cambie un proveedor, un plazo o lo que se envía a la IA.
- Al terminar los plazos de supresión, con la fecha del borrado.

## Fuentes de este documento

Consultadas el 1-dic-2026. Lista completa en `README.md`.

- [FB1] RGPD, arts. 6, 9, 22, 30 y 35.9: https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807
- [FB2] LOPDGDD (consolidada a 27-dic-2025), arts. 9.1, 31 y 73: https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673
- [FB8] AEPD, lista de tratamientos que requieren EIPD: https://www.aepd.es/documento/listas-dpia-es-35-4.pdf
- [FB14] Anthropic, Data Processing Addendum (24-feb-2025): https://www.anthropic.com/legal/data-processing-addendum
- [FB16] Anthropic, API and data retention: https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
- [FB17] Anthropic, conservación de datos comerciales (1-jul-2026): https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data
- [FB18] Anthropic, Data residency: https://platform.claude.com/docs/en/manage-claude/data-residency
- [FB20] Anthropic, subencargados: https://trust.anthropic.com/subprocessors
- [FB22] Anthropic, Claude in Amazon Bedrock: https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock
- [FB24] Cloudflare, Customer DPA v6.4 (3-abr-2026): https://www.cloudflare.com/cloudflare-customer-dpa/
- [FB25] Cloudflare, Privacy Policy (4-nov-2025): https://www.cloudflare.com/privacypolicy/
- [FB26] Cloudflare, subencargados (1-oct-2025): https://www.cloudflare.com/gdpr/subprocessors/cloudflare-services/
- [FB29] Cloudflare One, conservación de registros (15-oct-2026): https://developers.cloudflare.com/cloudflare-one/insights/logs/
- [FB30] Cloudflare, registros de autenticación de Access (1-may-2026): https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/access-authentication-logs/
- [FB32] Cloudflare, código de un solo uso de Access (31-ago-2026): https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/
- [FB36] Cloudflare, analítica de seguridad (27-oct-2026): https://developers.cloudflare.com/waf/analytics/security-analytics/
- [FB37] Cloudflare, Email Routing (24-nov-2026): https://developers.cloudflare.com/email-routing/llms-full.txt
- [FB38] AWS, Bedrock, conservación de datos: https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html
- [FB41] AWS, ficha de Claude Opus 5.5 en Bedrock: https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-opus-5-5.html
