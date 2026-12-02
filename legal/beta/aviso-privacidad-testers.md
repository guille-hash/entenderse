Borrador para el dictamen L1 del abogado. No es asesoramiento jurídico.

# Aviso de privacidad para testers de la beta

Versión 0.1 · 2-dic-2026 · Claude, carril legal · Tarea C-111 · Texto para testers en lectura fácil, en dos capas. Lo pone en la web Codex (X-307) cuando Guille lo apruebe (puerta 4, D-021). Índice del paquete en `README.md`.

## Para el abogado

- **Normas:** art. 13 RGPD [FB1] y art. 11 LOPDGDD [FB2]. Modelo de capas de la AEPD [FB11].
- **Primera capa:** identidad del responsable, finalidad, base jurídica, cesiones y transferencias, y derechos [FB11]. Incluye la mención del perfil que pide el art. 11.2 LOPDGDD si se elaboran perfiles [FB2]. La ponemos por prudencia en el informe con IA (PB2).
- **Segunda capa:** todo lo del art. 13.1 y 13.2 RGPD [FB1], tratamiento por tratamiento.
- **Tres tratamientos:** T1 · Acceso; T2 · Informe con IA; T3 · Cuestionario voluntario y comentarios. La primera capa de T2 es la pantalla de consentimiento (`consentimiento-ia.md` §2).
- **Lo que se queda en el dispositivo** no es tratamiento nuestro si el abogado responde que no a A3. Lo explicamos igual.
- **Derechos sobre lo que guarda el proveedor de IA:** no podemos localizar el envío de nadie. Lo decimos con el art. 11.2 RGPD [FB1] (PB3).
- **Huecos:** identidad y dirección del responsable (no se publican en el repo público, D-025), dominio y correo (P-001, P-016), vía de la IA (P-018), `inference_geo` (A8), retención cero (A10), proveedor del buzón de Guille (PB5) y plazos propuestos.

## 1. Primera capa: lo básico, en pantalla

### 1.1 Dónde aparece cada bloque

| Bloque | Dónde | Cuándo |
| --- | --- | --- |
| Tus datos en tu dispositivo | Pantalla de llegada y «Tus datos» | Siempre |
| T1 · Entrada a la beta | Correo de invitación y primera pantalla tras entrar | Antes de añadir el correo a la lista de entrada |
| T2 · Informe con IA | Pantalla de consentimiento (`consentimiento-ia.md` §2) | Antes del primer envío |
| T3 · Cuestionario y comentarios | Principio del cuestionario y plantilla del correo | Antes de contestar |

### 1.2 Tus datos en tu dispositivo

> Tus respuestas, tu mapa y tus informes se guardan solo en tu dispositivo. No los vemos. Puedes borrarlo todo cuando quieras en «Tus datos». Para entrar en la beta tratamos tu correo y los datos de conexión de Cloudflare Access. Tus respuestas solo salen de tu dispositivo si das permiso: para que la IA proponga a qué opción se parece algo que escribiste con tus palabras (el lector, opcional) o para el informe con IA. **Leer la información completa**

### 1.3 Entrada a la beta (T1)

| Protección de datos: lo básico | |
| --- | --- |
| Responsable | [NOMBRE Y APELLIDOS DEL RESPONSABLE], a título personal. hola@entender.se [HUECO] |
| Para qué | Dejarte entrar en la beta y avisarte de cambios importantes. |
| Base legal | Porque aceptas las condiciones de la beta. |
| Quién los trata además de nosotros | Cloudflare, la empresa que protege la entrada. Puede tratarlos en Estados Unidos, con las garantías que pide la ley. |
| Tus derechos | Puedes ver, corregir y borrar tus datos, y otros derechos. Escribe a hola@entender.se. |
| Información completa | **Leer la información completa** |

### 1.4 Informe con IA (T2)

La primera capa es la pantalla de consentimiento. Su texto está en `consentimiento-ia.md` §2.

### 1.5 Cuestionario y comentarios (T3)

| Protección de datos: lo básico | |
| --- | --- |
| Responsable | [NOMBRE Y APELLIDOS DEL RESPONSABLE], a título personal. hola@entender.se [HUECO] |
| Para qué | Mejorar la web con tu opinión. |
| Base legal | Porque tú decides contestar. Es voluntario. |
| Quién los trata además de nosotros | Cloudflare reenvía tu correo al buzón del responsable [y el proveedor de ese buzón: HUECO]. |
| Tus derechos | Puedes ver, corregir y borrar tus datos, y otros derechos. Escribe a hola@entender.se. |
| Un consejo | No hace falta que cuentes tus ideas políticas. No escribas datos de otras personas. |
| Información completa | **Leer la información completa** |

## 2. Segunda capa: la información completa

Esta es toda la información sobre tus datos en la beta. Si tienes dudas, escribe a hola@entender.se.

### 2.1 Quién es responsable

- [NOMBRE Y APELLIDOS DEL RESPONSABLE]. Lleva la beta a título personal. La asociación Entenderse todavía no existe (D-004).
- Dirección: [DIRECCIÓN PARA NOTIFICACIONES]. [HUECO: no va en el repositorio público; se añade al texto que ven los testers.]
- Correo: hola@entender.se. [HUECO: P-001 y P-016. Si el dominio no está listo el 15-ene, otro correo de contacto.]
- No hay delegado de protección de datos (pregunta A13).
- Los datos de la beta no pasan a la futura asociación. Se borran en los plazos de este aviso. [HUECO: propuesta de este borrador, A26.]

### 2.2 Lo que se queda en tu dispositivo

- Tus respuestas, tu mapa, tus informes y tu comparación se guardan solo en tu navegador. No los vemos.
- Puedes borrarlo todo en «Tus datos», con «Borrar todo».
- Si usas un dispositivo compartido, otras personas podrían verlos. Puedes guardar una copia con contraseña.
- Guardar esto en tu navegador no necesita tu permiso, porque es necesario para el servicio que pides (art. 22.2 de la Ley de Servicios de la Sociedad de la Información [FB3]). Te lo contamos igual.
- En la web no hay analítica, ni cookies de seguimiento, ni publicidad, ni programas de otras empresas (spec/producto-v2.md §11).
- **Cookie de entrada:** Cloudflare Access pone la cookie `CF_Authorization` para recordar que ya has entrado [FB31]. Sin ella no puedes usar la beta. [HUECO: si X-104 activa funciones de Cloudflare contra robots o de límite de uso, se añaden sus cookies a esta lista [FB34].]

### 2.3 Tratamiento 1: entrada a la beta

- **Para qué:** invitarte, dejar entrar solo a las personas invitadas, avisarte de cambios importantes y cerrar tu acceso al acabar la beta.
- **Qué datos:**
  - tu correo;
  - en cada entrada, Cloudflare registra tu correo, tu dirección IP, tu país, la hora y si pudiste entrar [FB30].
- **De dónde salen:** de ti. Primero te preguntamos si quieres participar. Solo si dices que sí añadimos tu correo a la lista de entrada.
- **Base legal:** porque aceptas las condiciones de la beta (art. 6.1.b RGPD [FB1]). [Pregunta A4: o tu consentimiento, art. 6.1.a.]
- **¿Es obligatorio?** Sí, para entrar. Sin correo no puedes usar la beta.
- **Quién los trata por nosotros:** Cloudflare, Inc., con un contrato de encargo [FB23], [FB24]. Te envía por correo un código para entrar, que caduca a los 10 minutos [FB32].
- **Si salen de la Unión Europea:** Cloudflare puede tratarlos en Estados Unidos. Lo hace con el Marco de Privacidad de Datos UE-EE. UU., que la Comisión Europea considera adecuado, y con cláusulas tipo de la Comisión si el Marco dejara de valer [FB24], [FB25].
- **Cuánto tiempo:**
  - tu correo, en la lista de entrada: hasta el fin de la beta o tu baja, y 7 días más para quitarlo (propuesta);
  - el registro de cada entrada: 24 horas [FB29];
  - los correos de la invitación: 3 meses después de la beta (propuesta).
- **Además:** Cloudflare guarda 31 días una muestra de las visitas a la web, con su dirección IP, para la seguridad [FB36]. El responsable puede verla. No la usa para saber quién eres.

### 2.4 Tratamiento 2: informe con IA

Solo si das tu permiso en la pantalla del informe con IA.

- **Para qué:** escribir tu informe, tu informe de empatía y, si quieres, leer lo que escribes con tus palabras para proponerte una opción.
- **Qué datos:** los casos que respondiste y las opciones que elegiste; tus palabras confirmadas; tu posición y su margen en cada tema; la importancia de cada bloque; para la empatía, tus temas y tu postura en ellos; y, si lo pides, tu texto libre sin confirmar. Estos datos muestran tus opiniones políticas. La ley los protege de forma especial.
- **Qué no se envía nunca:** tu nombre, tu correo, tu situación personal ni nada sobre partidos o sobre tu comparación. Tu dirección IP no llega al proveedor de la IA.
- **Perfil:** la IA describe tu forma de pensar a partir de tus respuestas. Eso puede considerarse un perfil. Nadie toma ninguna decisión sobre ti con él (art. 22 RGPD [FB1]).
- **Base legal:** tu consentimiento explícito (arts. 6.1.a y 9.2.a RGPD [FB1]).
- **¿Es obligatorio?** No. Sin permiso, tu informe se escribe con plantillas y tiene las mismas partes.
- **Quién los trata por nosotros:**
  - Cloudflare, Inc., en nuestro servidor. No guarda lo que envías.
  - [Vía A] Anthropic Ireland, Limited, que hace la IA Claude [FB13], [FB14]. A su vez usa Google Cloud, Amazon Web Services, Microsoft Azure y Cloudflare [FB20].
  - [Vía B] Amazon Web Services (AWS). Anthropic no recibe tus datos [FB40].
- **Si salen de la Unión Europea:**
  - [Vía A] Sí. La IA funciona en Estados Unidos [con `inference_geo: "us"`] / en cualquier país [con `"global"`], y lo que guarda Anthropic se queda en Estados Unidos [FB18]. La garantía son las cláusulas tipo de la Comisión Europea del contrato de Anthropic [FB14]. Puedes pedirnos una copia.
  - [Vía B] No. La IA funciona en servidores de la Unión Europea [FB41]. AWS es una empresa de Estados Unidos.
- **Cuánto tiempo:**
  - nosotros: nada;
  - [Vía A, sin retención cero] Anthropic: 30 días como mucho; hasta 2 años si sus sistemas automáticos sospechan un mal uso, y una puntuación de seguridad hasta 7 años; más si lo exige la ley [FB17];
  - [Vía A, con retención cero] Anthropic: nada tras responder, salvo sospecha de mal uso (hasta 2 años) o si lo exige la ley [FB16];
  - [Vía B] AWS: nada tras responder [FB38] [pendiente de comprobar para este modelo].
- **Entrenamiento:** [Vía A] Anthropic no puede usar tus datos para entrenar su IA [FB13].
- **Marca:** lo que escribe la IA lleva una marca visible y otra que leen las máquinas (art. 50 del Reglamento europeo de IA [FB4]).
- **Tus derechos en este tratamiento:** no guardamos nada que diga cuál es tu envío. Por eso no podemos encontrarlo en el proveedor, ni enseñártelo, ni borrarlo antes de su plazo (art. 11.2 RGPD [FB1]). Sí puedes retirar tu permiso en cualquier momento: desde entonces no se envía nada más.

### 2.5 Tratamiento 3: cuestionario y comentarios

- **Para qué:** saber qué entiendes, qué falla y qué mejorar. También te preguntamos qué te parece cómo tratamos tus datos y si aportarías tus respuestas en el futuro (`spec/datos-publicos.md` §10).
- **Cómo:** por correo a hola@entender.se. [HUECO: el canal lo fija C-501. Propuesta: la web prepara el correo y tú lo revisas y lo envías desde tu propio correo.]
- **Qué datos:** tu correo, tu nombre si lo pones y lo que respondas o comentes.
- **Base legal:** tu consentimiento (art. 6.1.a RGPD [FB1]). El correo lleva esta frase, que puedes borrar: «Doy mi consentimiento explícito para que uséis lo que cuento aquí, también si muestra mis ideas políticas, solo para mejorar la web.» (art. 9.2.a RGPD; PB7.)
- **¿Es obligatorio?** No. No contestar no cambia nada.
- **Quién los trata por nosotros:**
  - Cloudflare, que reenvía el correo. Dice que no guarda ni lee su contenido; sí registra remitente, destinatario y asunto [FB37].
  - [HUECO: el proveedor del buzón del responsable.]
- **Si salen de la Unión Europea:** Cloudflare, en Estados Unidos, con las garantías del Tratamiento 1. [HUECO: el proveedor del buzón.]
- **Cuánto tiempo:** 3 meses después de la beta (propuesta). Después se borran los correos.
- **Publicación:** si publicamos lo que aprendemos de la beta, irá sin nombres ni datos que te identifiquen.

### 2.6 Tus derechos

- Puedes pedir:
  - ver tus datos (acceso);
  - corregirlos (rectificación);
  - borrarlos (supresión);
  - que no los usemos por un tiempo (limitación);
  - oponerte a que los usemos;
  - recibirlos en un archivo (portabilidad).
- Puedes retirar tu consentimiento cuando quieras. Lo hecho antes sigue siendo válido (art. 7.3 RGPD [FB1]).
- **Cómo:** escribe a hola@entender.se con el asunto «Mis datos de la beta». Si hace falta, te pediremos que lo confirmes desde el correo con el que entras.
- **Límite:** lo explicado en el Tratamiento 2 sobre el proveedor de la IA.
- **Reclamación:** puedes reclamar ante la Agencia Española de Protección de Datos: www.aepd.es, sede electrónica en sedeagpd.gob.es, calle Jorge Juan 6, 28001 Madrid [FB9]. Puedes escribirnos antes, si quieres.

### 2.7 Decisiones automáticas

- Nadie toma decisiones automáticas sobre ti con efectos legales ni parecidos (art. 22 RGPD [FB1]).
- La comparación con los partidos se calcula en tu dispositivo, con reglas fijas y públicas. No la vemos.
- El informe con IA solo describe. Tú decides qué haces con él.

### 2.8 Seguridad

- Todo viaja cifrado (HTTPS).
- Solo entran las personas invitadas.
- La clave de la IA está guardada como secreto en el servidor.
- El servidor de la IA no guarda contenido y tiene un tope de gasto.
- Puedes guardar una copia de tus resultados con contraseña.

### 2.9 Edad

La beta es solo para personas de 18 años o más. [Propuesta: pregunta A14.]

### 2.10 Cambios en este aviso

Si cambiamos algo importante, te avisamos por correo antes de aplicarlo.

## 3. Notas para el abogado

- **Base de T1:** 6.1.b frente a 6.1.a (A4). Si se elige el consentimiento, hay que ofrecer la retirada, que equivale a la baja.
- **Supuesto técnico:** la entrada a Access es con un código por correo [FB32]. La configura Codex en X-104; si se usa otro método, cambia el texto de T1.
- **Invitación en dos pasos:** con ella, el correo se obtiene del propio tester (art. 13). Si Guille añadiera correos que ya tenía sin preguntar antes, aplicaría el art. 14 (PB4).
- **Analítica de seguridad de Cloudflare (31 días, con IP):** la mencionamos por transparencia. Ver PB6 y `flujo-datos.md` §5.
- **T3:** la frase de consentimiento explícito en el correo busca cubrir las opiniones políticas que el tester cuente sin que se le pidan (PB7).
- **Bloqueo (art. 32 LOPDGDD [FB2]):** si se aplica al borrar correos y cuestionarios, el aviso debe decirlo (PB10).
- **Plazos «propuesta»:** son de este borrador o de `spec/legal.md` §2. Los fija Guille con el abogado.

## Fuentes de este documento

Consultadas el 1-dic-2026. Lista completa en `README.md`.

- [FB1] RGPD, arts. 6, 7, 9, 11, 13 y 22: https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807
- [FB2] LOPDGDD (consolidada a 27-dic-2025), arts. 11 y 32: https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673
- [FB3] LSSI (consolidada a 23-ene-2025), art. 22.2: https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758
- [FB4] Reglamento de IA, art. 50 (consolidado a 27-jul-2026): https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50
- [FB9] AEPD, lista de tratamientos que no requieren EIPD (dirección y sede electrónica de la AEPD en el pie de página): https://www.aepd.es/documento/ListasDPIA-35.5l.pdf
- [FB11] AEPD, «Derecho de información» (10-nov-2023): https://www.aepd.es/derechos-y-deberes/conoce-tus-derechos/derecho-de-informacion
- [FB13] Anthropic, Commercial Terms (17-jun-2025): https://www.anthropic.com/legal/commercial-terms
- [FB14] Anthropic, Data Processing Addendum (24-feb-2025): https://www.anthropic.com/legal/data-processing-addendum
- [FB16] Anthropic, API and data retention: https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
- [FB17] Anthropic, conservación de datos comerciales (1-jul-2026): https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data
- [FB18] Anthropic, Data residency: https://platform.claude.com/docs/en/manage-claude/data-residency
- [FB20] Anthropic, subencargados: https://trust.anthropic.com/subprocessors
- [FB23] Cloudflare, Self-Serve Subscription Agreement (12-sep-2025): https://www.cloudflare.com/terms/
- [FB24] Cloudflare, Customer DPA v6.4 (3-abr-2026): https://www.cloudflare.com/cloudflare-customer-dpa/
- [FB25] Cloudflare, Privacy Policy (4-nov-2025): https://www.cloudflare.com/privacypolicy/
- [FB29] Cloudflare One, conservación de registros (15-oct-2026): https://developers.cloudflare.com/cloudflare-one/insights/logs/
- [FB30] Cloudflare, registros de autenticación de Access (1-may-2026): https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/access-authentication-logs/
- [FB31] Cloudflare, token de aplicación de Access (17-nov-2026): https://developers.cloudflare.com/cloudflare-one/identity/authorization-cookie/application-token/
- [FB32] Cloudflare, código de un solo uso de Access (31-ago-2026): https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/
- [FB34] Cloudflare, cookies (10-nov-2026): https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/
- [FB36] Cloudflare, analítica de seguridad (27-oct-2026): https://developers.cloudflare.com/waf/analytics/security-analytics/
- [FB37] Cloudflare, Email Routing (24-nov-2026): https://developers.cloudflare.com/email-routing/llms-full.txt
- [FB38] AWS, Bedrock, conservación de datos: https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html
- [FB40] AWS, Bedrock, protección de datos: https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html
- [FB41] AWS, ficha de Claude Opus 5.5 en Bedrock: https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-opus-5-5.html
- Marco UE-EE. UU.: Decisión de Ejecución (UE) 2023/1795, citada en `spec/legal.md` [FL32] (referencia por búsqueda, no abierta).
