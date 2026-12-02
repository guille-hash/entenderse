Borrador para el dictamen L1 del abogado. No es asesoramiento jurídico.

# Flujo de datos de la beta privada

Versión 0.1 · 2-dic-2026 · Claude, carril legal · Tarea C-111 · Para el abogado. Índice del paquete en `README.md`.

Describe qué sale del dispositivo de cada tester, por dónde pasa, quién lo ve, qué se registra, cuánto se guarda y en qué país. Las condiciones de cada proveedor se citan con su URL y la fecha de consulta (1-dic-2026), con los identificadores [FBn] de la lista del final. Lo que no hemos podido comprobar va marcado «[no verificado]». Lo que depende de Guille va marcado «[HUECO]» con la opción por defecto.

## 1. Resumen

- **Tres tratamientos** de Guille, responsable a título personal en la beta (D-004):
  - **T1 · Acceso:** invitación y entrada con Cloudflare Access.
  - **T2 · Informe con IA:** solo si la persona da su consentimiento explícito.
  - **T3 · Cuestionario voluntario y comentarios:** por correo.
- **Lo demás no sale del dispositivo:** respuestas, mapa, informe con plantillas y comparación (spec/producto-v2.md §5 y §11). Si eso es tratamiento nuestro es la pregunta A3.
- **Dos vías para la IA (P-018, abierta):**
  - **Vía A:** API de Anthropic. Es la que suponen D-016 y P-004 (clave de API de Guille) y la del mapa de `spec/legal.md` §2.
  - **Vía B:** Claude en la UE con Amazon Bedrock.
- **El Worker de IA va fuera de Access** y no guarda nada. Es un requisito de diseño (`spec/legal.md` §1, regla 3; C-305), todavía sin construir ni probar.

## 2. Quién interviene

| Quién | Papel | Qué hace en la beta | Fuente |
| --- | --- | --- | --- |
| Tester | Interesado | Responde en su dispositivo; decide si usa la IA y si contesta el cuestionario | — |
| Guille, persona física | Responsable (D-004) | Invita, administra Cloudflare y la clave de la IA, lee el cuestionario | D-004 |
| Cloudflare, Inc. (San Francisco) | Encargado | Access, Pages, Workers y Email Routing. Se declara encargado del contenido de clientes y usuarios finales | [FB23], [FB24], [FB25] |
| Google LLC y Oracle America, Inc. | Subencargados de Cloudflare | Google, para «Developer Platform» (Workers) y Zero Trust, en el EEE, EE. UU., Australia e India; Oracle, para «Developer Platform», en varios países | [FB26] |
| Anthropic Ireland, Limited | Encargado (vía A) | Contrata con clientes del EEE; ejecuta el modelo | [FB13], [FB14] |
| Google Cloud, AWS, Microsoft Azure y Cloudflare | Subencargados de Anthropic | Infraestructura («Worldwide») y tráfico (CDN) | [FB20] |
| Amazon Web Services | Encargado (vía B) | Ejecuta el modelo en regiones de la UE; Anthropic no tiene acceso | [FB22], [FB40], [FB41] |
| Proveedor del buzón de Guille | Encargado [HUECO] | Recibe los correos reenviados de hola@entender.se (D-020, P-016) | Por confirmar (PB5) |

## 3. Diagrama

```text
 [Dispositivo del tester]
   |  respuestas, mapa, informe con plantillas: se quedan aquí (IndexedDB)
   |
   |--(1) correo + código ----------> [Cloudflare Access] --> registro de entrada (24 h)
   |<-------- cookie CF_Authorization
   |--(2) páginas de la beta -------> [Cloudflare Pages, detrás de Access]
   |--(4) pide una ficha -----------> [función detrás de Access] (ve el correo, no lo guarda)
   |<-------- ficha breve sin identidad
   |
   |--(5) ficha + datos del informe -> [Worker de IA, fuera de Access, sin registros]
   |                                     |--(6) datos del informe + clave de Guille -->
   |                                     |      vía A: [API de Anthropic]  (hasta 30 días)
   |                                     |      vía B: [Bedrock, regiones UE] (modo «none»)
   |<-------- (7) texto del informe ------|<---------------------------------------------
   |
   |--(8) correo con el cuestionario --> [Email Routing de Cloudflare] --> [buzón de Guille]
```

Los pasos 4 y 5 son el diseño propuesto en `spec/legal.md` RG3 y C-305. Todavía no existen.

## 4. Qué viaja en cada paso

| Paso | De → a | Qué viaja | Qué se guarda y dónde | Fuente |
| --- | --- | --- | --- | --- |
| 0 · Invitación (T1) | Guille ↔ persona invitada, por el canal de Guille [HUECO: C-501] | El correo que la persona quiere usar, su «sí» y su aceptación de las condiciones (propuesta de `condiciones-beta.md`) | Correspondencia en el buzón de Guille. Guille añade el correo a la política de Access: Cloudflare lo guarda mientras siga en la lista | [FB24] (anexo 1: nombres y correos de usuarios de Zero Trust) |
| 1 · Entrada (T1) | Navegador → Access | Correo; código de un solo uso que Cloudflare envía por correo solo si el correo está en la política y que caduca a los 10 minutos; IP, país y navegador | Registro de autenticación: correo, ID de usuario, IP, país, aplicación, proveedor de identidad, resultado, hora y Ray ID. 24 h en el plan gratuito. Cookie `CF_Authorization` en el navegador | [FB29], [FB30], [FB31], [FB32], [FB33]. Supuesto: entrada con código por correo; la configura X-104 |
| 2 · Páginas (T1) | Navegador → Pages | Peticiones con la cookie. Access añade un token con el correo a las peticiones autenticadas al origen. Pages sirve archivos estáticos: ningún código nuestro lee ese token | Analítica de seguridad de la zona: una muestra de todas las peticiones, que se puede filtrar por IP, 31 días en el plan gratuito. Eventos de seguridad, solo si una regla actúa sobre la petición o la marca, 31 días | [FB31], [FB35], [FB36]. Si afecta a `*.pages.dev`: [no verificado] |
| 3 · Recorrido | En el dispositivo | Nada | IndexedDB, hasta que la persona lo borre | spec/producto-v2.md §11 |
| 4 · Ficha para la IA (T2) | Navegador → función detrás de Access | La petición lleva el token de Access con el correo | Nada (requisito). La ficha caduca pronto y lleva un número aleatorio, sin correo ni identificador estable | `spec/legal.md` RG3; C-305 |
| 5 · Petición al Worker (T2) | Navegador → Worker | Cuerpo: los datos del §4.1, la ficha y la versión del consentimiento. Transporte: IP, navegador, idioma y origen, que el Worker no reenvía | Nada de contenido (§5). El contador de gasto guarda solo totales de tokens por día y por mes. Si el Worker vive en un dominio propio, la analítica de seguridad de la zona del paso 2 | C-305; spec/ia.md §3; [FB36] |
| 6 · Worker → proveedor (T2) | Worker → Anthropic o AWS | Instrucciones fijas (versionadas en `ia/prompts/`) y los datos del §4.1. La clave de API identifica la organización de Guille, no al tester. No viajan la IP del tester, sus cabeceras ni la ficha | Vía A: hasta 30 días (§6). Vía B: nada con el modo «none» [no verificado para este modelo] | [FB16], [FB17], [FB38] |
| 7 · Respuesta (T2) | Proveedor → Worker → navegador | Las secciones del informe en JSON; el recuento de tokens (`usage`) | El Worker valida el esquema y no guarda nada. El navegador marca el texto como generado con IA y lo guarda en el dispositivo | spec/producto-v2.md §7 |
| 8 · Cuestionario y comentarios (T3) | Buzón del tester → hola@entender.se → buzón de Guille | Correo del tester, su nombre si lo pone y lo que escriba | Email Routing «will not store or access the emails»; su registro de actividad guarda remitente, destinatario y asunto, sin plazo publicado. Buzón de Guille: 3 meses tras la beta (propuesta de `spec/legal.md` §2) | [FB37]; P-016; D-020 |

### 4.1 Qué datos van a la IA (T2)

Según spec/producto-v2.md §5 y §7. Son opiniones políticas (art. 9.1 RGPD).

| Uso | Qué recibe la IA | Qué devuelve |
| --- | --- | --- |
| Informe de criterio | Textos de los casos, opciones elegidas, palabras libres confirmadas, posición y margen por eje e importancias | Cuatro secciones (§6.3 de producto-v2), en JSON validado |
| Informe de empatía | Temas elegidos, la postura de la persona en ellos y los datos reales de esos temas, con su fuente | Explicación de lo que vive, teme y valora quien piensa distinto |
| Lector de texto libre | El caso, sus opciones con su valor y el texto libre de la persona, antes de confirmarlo | Propuesta de opción o punto intermedio; la persona confirma |

**Nunca viajan** (spec/producto-v2.md §7; `spec/legal.md` §1, regla 4): nombre, correo, IP hacia el proveedor, identificadores del dispositivo, partidos, siglas, candidaturas, la comparación ni las afinidades.

**Por aclarar en la especificación** (ver «Contradicciones detectadas» del README):
- si el texto del caso que viaja es el texto base o la variante de «Tu situación», que revelaría el contexto;
- si el contexto personal puede viajar «si la persona lo pide»;
- la tabla «Qué sale del dispositivo» de producto-v2 §5 no incluye el texto libre sin confirmar del lector.

## 5. Registros: cuáles hay y cuáles se apagan

| Registro | Por defecto | Qué haremos | Qué contiene | Plazo | Fuente |
| --- | --- | --- | --- | --- | --- |
| Workers Logs (Worker de IA y función de fichas) | Activados en los Workers nuevos («enabled by default») | `observability.enabled = false`. La documentación dice que es un atajo de `logs.enabled` y que `true` guarda los registros; que `false` lo apague todo es una deducción [no verificado]. Se comprueba con una prueba en C-305 | Invocaciones («the Request, Response, and related metadata»), `console.log` y errores | 3 días (gratis) y 7 (pago) | [FB27], [FB28] |
| `console.log` con contenido | — | Prohibido; prueba automática en C-305 | — | — | spec/producto-v2.md §7 |
| Logpush de Workers | `logpush` desactivado | No activarlo | Eventos de cada invocación | — | [FB28] |
| Tail Workers | Ninguno | No configurarlos | Copia de cada invocación | — | [FB28] |
| Registro de autenticación de Access | Siempre | Ninguna opción documentada para apagarlo [no verificado] | Correo, ID de usuario, IP, país, aplicación, resultado, hora y Ray ID | 24 h (plan gratuito) | [FB29], [FB30] |
| Registro de administración de Zero Trust | Siempre | — | Acciones de los administradores (Guille) | 18 meses | [FB29] |
| Analítica de seguridad de la zona | Muestra de todas las peticiones | Ninguna opción documentada para apagarla [no verificado] | Peticiones filtrables por IP; ruta, país y navegador | 31 días (plan gratuito) | [FB36] |
| Eventos de seguridad | Solo cuando actúa una regla | Si se pone una regla de límite de uso ante el Worker, guardará la IP de las peticiones que frene | IP, ASN, ruta, navegador, país y host | 31 días | [FB35] |
| Registro de actividad de Email Routing | Siempre | — | Remitente, destinatario, asunto y estado | Sin plazo publicado [no verificado] | [FB37] |
| Conservación en Anthropic (vía A) | Hasta 30 días | Pedir retención cero a ventas [HUECO] | Entradas y salidas | 30 días; 2 años si se marcan; puntuaciones de seguridad, 7 años | [FB16], [FB17] |
| Registro de invocaciones de Bedrock (vía B) | Desactivado | Mantenerlo apagado | Cuerpo de la petición y de la respuesta | Hasta que se borre la configuración | [FB45] |
| Retención de Bedrock (vía B) | `inherit`: la política de cada modelo | `none` en la región de origen | — | — | [FB38] |

**Consecuencia.** «Sin registros» (D-019) solo puede significar que **nuestro código no guarda contenido**. Cloudflare conserva metadatos con IP aunque se apaguen los registros del Worker: 24 h en Access y 31 días en la analítica de seguridad. Lo anotamos como contradicción en el README.

## 6. Conservación

| Dato | Dónde | Cuánto | Quién lo decide | Fuente |
| --- | --- | --- | --- | --- |
| Respuestas, mapa, informes y registro local del consentimiento | Dispositivo del tester | Hasta que la persona los borre («Borrar todo») | La persona | spec/producto-v2.md §5 y §11 |
| Correo en la política de Access | Cloudflare | Hasta el fin de la beta o la baja, más 7 días para quitarlo (propuesta) | Guille | [FB24] |
| Registro de entrada de Access | Cloudflare | 24 h | Cloudflare (plan gratuito) | [FB29] |
| Correspondencia de la invitación | Buzón de Guille | 3 meses tras la beta (propuesta) | Guille | `spec/legal.md` §2 |
| Analítica y eventos de seguridad | Cloudflare | 31 días | Cloudflare | [FB35], [FB36] |
| Datos del informe en el Worker | Memoria del Worker | Lo que dura la petición | Requisito de C-305 | spec/producto-v2.md §7 |
| Contador de gasto | Almacén del Worker | Totales por día y mes, sin identificadores; durante la beta | Guille | spec/ia.md §3 |
| Entradas y salidas (vía A, sin retención cero) | Anthropic, en reposo en EE. UU. | «within 30 days»; hasta 2 años si un sistema automático las marca; puntuaciones de seguridad, hasta 7 años; más si lo exige la ley | Anthropic | [FB17], [FB18] |
| Entradas y salidas (vía A, con retención cero) | Anthropic | Nada tras la respuesta, salvo lo marcado (hasta 2 años) o lo que exija la ley | Acuerdo con ventas | [FB16] |
| Esquema JSON de las salidas estructuradas (vía A) | Anthropic | En caché hasta 24 h desde su último uso. No debe llevar datos personales | Anthropic | [FB16] |
| Caché de instrucciones (vía A) | Anthropic, en memoria | El tiempo de vida de la caché | Anthropic | [FB16] |
| Entradas y salidas (vía B, modo «none») | AWS | Nada | Guille, en la cuenta de AWS | [FB38]. Que Opus 5.5 admita «none»: [no verificado] |
| Cuestionario y comentarios | Buzón de Guille | 3 meses tras la beta (propuesta) | Guille | `spec/legal.md` §2 |

**Fuentes de Anthropic que no cuadran.** La página técnica de retención dice que el contenido de las conversaciones «is not retained by default», con la excepción de los «Covered Models» (Fable y Mythos, no Opus 5.5) [FB16]. Su centro de privacidad dice que borra entradas y salidas «within 30 days» [FB17]. Hasta que Anthropic lo aclare por escrito, los textos para testers usan el plazo largo.

## 7. Transferencias internacionales

| Destinatario | Qué recibe | Dónde | Mecanismo | Fuente |
| --- | --- | --- | --- | --- |
| Cloudflare, Inc. | Correo y registros de Access; IP en tránsito; peticiones al Worker; correos de Email Routing en tránsito | EE. UU. y su red mundial. Todo en la UE solo con el plan Enterprise (`spec/legal.md` [FL42]) | Cloudflare declara cumplir el Marco UE-EE. UU. y usa cláusulas tipo (módulos 2 y 3) si falla. Su DPA no trata como «Restricted Transfer» lo que va por el Marco. La lista oficial del Marco no se pudo consultar [no verificado] | [FB24], [FB25] |
| Google LLC y Oracle (subencargados de Cloudflare) | Lo que procese Workers o Zero Trust | EEE, EE. UU. y otros países | Los del DPA de Cloudflare | [FB26] |
| Anthropic (vía A) | Datos del §4.1 | Inferencia: cualquier país con `inference_geo: "global"` (por defecto) o solo EE. UU. con `"us"` (precio ×1,1). Reposo: solo EE. UU. («workspace geo»). No hay opción UE en la API propia | Cláusulas tipo (módulos 2 y 3) del DPA. El DPA y la política de privacidad no mencionan el Marco. Según una fuente secundaria, Anthropic no figura en su lista [no verificado en la lista oficial] | [FB14], [FB15], [FB18], [FB44] |
| Subencargados de Anthropic | Infraestructura y tráfico | «Worldwide» | Los del DPA de Anthropic | [FB20] |
| AWS (vía B) | Datos del §4.1 | Desde eu-south-2 (España), el perfil `eu.anthropic.claude-opus-5-5` solo enruta a Fráncfort, Estocolmo, Milán, España, Irlanda y París | Sin transferencia por ubicación. AWS es una empresa de EE. UU. (A9). Sus Service Terms incluyen las cláusulas tipo de 2021. Entidad contratante en Europa y participación en el Marco: [no verificado] | [FB41], [FB43] |
| Proveedor del buzón de Guille | Correos de T1 y T3 | [HUECO] | [HUECO] | PB5 |

**Riesgo pendiente:** el recurso de casación Latombe contra la sentencia que confirmó el Marco (C-703/25 P) seguía pendiente en la búsqueda del 1-dic-2026. Según el aviso del DOUE que encontró la búsqueda, se interpuso el 31-oct-2025 [FB12] [no verificado en la página]. Si el TJUE anulara el Marco, Cloudflare pasaría a sus cláusulas tipo (A11).

`inference_geo` en la vía A es un [HUECO] (A8): no hay opción por defecto en el proyecto. Este borrador propone `"us"` para que el destino sea conocido y se pueda decir en el aviso. Con `"global"`, el aviso tendría que decir «en cualquier país».

## 8. Encargados y sus condiciones públicas

| Encargado | Documento | Fecha | Lo que importa para el dictamen | Fuente |
| --- | --- | --- | --- | --- |
| Cloudflare, Inc. | Self-Serve Subscription Agreement | 12-sep-2025 | Incorpora el DPA (§6.1). Admite personas físicas. Servicios gratuitos «free or trial»: Cloudflare no responde de ellos y puede retirarlos (§2.6) | [FB23] |
| Cloudflare, Inc. | Customer DPA v6.4 | 3-abr-2026 | Cloudflare es encargado. Marco y cláusulas tipo. Subencargados avisados con 30 días y 10 para oponerse. Supresión o devolución al terminar. El anexo 1 incluye IP de los registros y nombres y correos de usuarios de Zero Trust | [FB24] |
| Cloudflare, Inc. | Privacy Policy | 4-nov-2025 | Encargado del contenido de clientes y usuarios finales. DPO: dpo@cloudflare.com | [FB25] |
| Anthropic Ireland, Limited | Commercial Terms | 17-jun-2025 | No entrena con el contenido del cliente (§B). Incorpora el DPA (§C). Obliga a avisar de que las afirmaciones de hecho deben comprobarse (§D.3). «Not for consumer use». Ley de Irlanda y arbitraje en Dublín | [FB13] |
| Anthropic Ireland, Limited | DPA | 24-feb-2025 | Encargado. Cláusulas tipo. Subencargados en trust.anthropic.com, con 15 días para oponerse. Al terminar, devolución o exportación en 30 días y después supresión, salvo obligación legal, litigio o lucha contra el mal uso. AES-256 en reposo y TLS 1.2 o superior | [FB14] |
| Anthropic | Usage Policy | 12-nov-2026 | Prohíbe la desinformación electoral, suplantar a candidaturas y desalentar el voto. Exige avisar de que se habla con una IA en chatbots de consumo. Menores: guía aparte | [FB19] |
| Anthropic | Privacy Policy | 10-sep-2026 | No se aplica al contenido que trata por cuenta de clientes empresariales. Responsable en el EEE: Anthropic Ireland, Limited (Dublín). DPO: dpo@anthropic.com | [FB15] |
| AWS (vía B) | Customer Agreement y Service Terms | [no verificado] | Cláusulas tipo de 2021 en las Service Terms. Bedrock no comparte el contenido con los proveedores de modelos | [FB40], [FB43] |
| Proveedor del buzón de Guille | [HUECO] | — | Si es una cuenta de consumo, quizá no haya contrato de encargo (PB5) | — |

Firmar o aceptar cualquiera de estos contratos es decisión de Guille y necesita su OK escrito en «Autorizaciones» (D-021). A7 pregunta si Guille, persona física, puede aceptar unas condiciones que excluyen el uso de consumo.

## 9. Requisitos técnicos para el servidor de IA (C-305)

Cada requisito tiene una comprobación. Ninguno está construido aún.

| Requisito | Comprobación propuesta |
| --- | --- |
| Worker fuera de Access, en otro nombre de host, para no recibir el token con el correo [FB31] | Prueba: la petición que llega al Worker no lleva `Cf-Access-Jwt-Assertion` ni la cookie de Access |
| Ficha breve sin identidad, firmada, con caducidad | Prueba: la ficha no contiene correo, `sub` ni identificador estable; sin ficha válida, error |
| `observability.enabled = false`, sin Logpush ni Tail Workers | Revisión de `wrangler` y una prueba en el panel: tras una petición no aparece ningún registro |
| Ningún `console.log` con contenido | Prueba automática sobre el código del Worker |
| No reenviar IP, cabeceras ni ficha al proveedor | Prueba con un proveedor simulado que registra lo que recibe |
| Solo `/v1/messages`: sin Batch (29 días), Files (hasta borrarlos), hilos (hasta 1 h en memoria) ni ejecución de código (hasta 30 días) [FB16] | Lista blanca de rutas en el Worker |
| Esquemas JSON sin datos personales (se guardan en caché hasta 24 h) [FB16] | Revisión del esquema |
| Rechazar peticiones sin versión de consentimiento | Prueba: sin versión, error y nada enviado |
| Tope de gasto diario y mensual; al agotarse, plantillas y aviso | Prueba con el contador al límite |
| Validar la salida: esquema, ningún partido, ningún consejo de voto | Pruebas de C-301 y C-304 |
| Vía A: `inference_geo` fijo y lista de geos permitidas en el espacio de trabajo [FB18] | Revisión de la consola; respuesta con `usage.inference_geo` |
| Vía B: retención `none` en la región; registro de invocaciones apagado; comprobar `allowed_modes` del modelo [FB38], [FB45] | Consulta al API de Bedrock antes de abrir |

## 10. Lo que queda por comprobar

1. Si `observability.enabled = false` apaga de verdad todos los registros del Worker [FB28].
2. Si se pueden apagar el registro de Access y la analítica de seguridad, y si esta cubre `*.pages.dev` y `*.workers.dev` [FB29], [FB36].
3. Cuánto guarda Email Routing su registro de actividad [FB37].
4. Si Opus 5.5 en Bedrock admite el modo «none» (`allowed_modes`) [FB38], [FB39].
5. La entidad de AWS que contrataría Guille y su situación en el Marco [FB43].
6. Si Cloudflare figura activa en la lista oficial del Marco y si Anthropic no figura [FB25], [FB44].
7. Qué significa «is not retained by default» frente a «within 30 days» en Anthropic [FB16], [FB17].
8. Si el personal de Anthropic revisa a mano lo marcado por sus sistemas automáticos [no verificado].
9. La duración de la cookie `CF_Authorization` [no verificado].

## Fuentes de este documento

Consultadas el 1-dic-2026. Entre paréntesis, la fecha del documento cuando consta. La lista completa está en `README.md`.

- [FB12] Recurso Latombe, C-703/25 P (aviso en el DOUE; datos por búsqueda, página no abierta): https://eur-lex.europa.eu/eli/C/2025/6610/oj
- [FB13] Anthropic, Commercial Terms (17-jun-2025): https://www.anthropic.com/legal/commercial-terms
- [FB14] Anthropic, Data Processing Addendum (24-feb-2025): https://www.anthropic.com/legal/data-processing-addendum
- [FB15] Anthropic, Privacy Policy (10-sep-2026): https://www.anthropic.com/legal/privacy
- [FB16] Anthropic, API and data retention: https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
- [FB17] Anthropic, conservación de datos comerciales (1-jul-2026): https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data
- [FB18] Anthropic, Data residency: https://platform.claude.com/docs/en/manage-claude/data-residency
- [FB19] Anthropic, Usage Policy (12-nov-2026): https://www.anthropic.com/legal/aup
- [FB20] Anthropic, subencargados (sin fecha visible): https://trust.anthropic.com/subprocessors
- [FB22] Anthropic, Claude in Amazon Bedrock: https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock
- [FB23] Cloudflare, Self-Serve Subscription Agreement (12-sep-2025): https://www.cloudflare.com/terms/
- [FB24] Cloudflare, Customer DPA v6.4 (3-abr-2026): https://www.cloudflare.com/cloudflare-customer-dpa/
- [FB25] Cloudflare, Privacy Policy (4-nov-2025): https://www.cloudflare.com/privacypolicy/
- [FB26] Cloudflare, subencargados (1-oct-2025): https://www.cloudflare.com/gdpr/subprocessors/cloudflare-services/
- [FB27] Cloudflare, Workers Logs (30-nov-2026): https://developers.cloudflare.com/workers/observability/logs/workers-logs/
- [FB28] Cloudflare, configuración de Wrangler: https://developers.cloudflare.com/workers/wrangler/configuration/
- [FB29] Cloudflare One, conservación de registros (15-oct-2026): https://developers.cloudflare.com/cloudflare-one/insights/logs/
- [FB30] Cloudflare, registros de autenticación de Access (1-may-2026): https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/access-authentication-logs/
- [FB31] Cloudflare, token de aplicación de Access (17-nov-2026): https://developers.cloudflare.com/cloudflare-one/identity/authorization-cookie/application-token/
- [FB32] Cloudflare, código de un solo uso de Access (31-ago-2026): https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/
- [FB33] Cloudflare, planes de Zero Trust: https://www.cloudflare.com/plans/sase-zero-trust.md
- [FB35] Cloudflare, eventos de seguridad (2-oct-2026): https://developers.cloudflare.com/waf/analytics/security-events/
- [FB36] Cloudflare, analítica de seguridad (27-oct-2026): https://developers.cloudflare.com/waf/analytics/security-analytics/
- [FB37] Cloudflare, Email Routing (24-nov-2026): https://developers.cloudflare.com/email-routing/ y https://developers.cloudflare.com/email-routing/llms-full.txt
- [FB38] AWS, Bedrock, conservación de datos: https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html
- [FB39] AWS, Bedrock, detección de abusos: https://docs.aws.amazon.com/bedrock/latest/userguide/abuse-detection.html
- [FB40] AWS, Bedrock, protección de datos: https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html
- [FB41] AWS, ficha de Claude Opus 5.5 en Bedrock (lanzado el 22-sep-2026): https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-opus-5-5.html
- [FB43] AWS, centro RGPD: https://aws.amazon.com/compliance/gdpr-center/
- [FB44] Sonomos, fuente secundaria: Anthropic fuera de la lista del Marco (18-nov-2026; `spec/legal.md` [FL31]): https://sonomos.ai/blog/anthropic-openai-google-dpf-sccs-2026/
- [FB45] AWS, Bedrock, registro de invocaciones: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
