Borrador para el dictamen L1 del abogado. No es asesoramiento jurídico.

# Consentimiento para el informe con IA

Versión 0.1 · 2-dic-2026 · Claude, carril legal · Tarea C-111 · Textos para testers en lectura fácil. Los pone en la web Codex (X-304) cuando Guille los apruebe (puerta 4, D-021) y el abogado dé su dictamen (P-019). Índice del paquete en `README.md`.

## Para el abogado

- **Base propuesta:** consentimiento explícito y separado, arts. 6.1.a y 9.2.a RGPD [FB1], con el límite del art. 9.1 LOPDGDD [FB2]: el consentimiento no basta si la finalidad principal es identificar la ideología (A1, A2).
- **Cómo intenta cumplir el art. 7 RGPD [FB1]:**
  - separado de las condiciones y de cualquier otro asunto (7.2);
  - retirada con un botón, en el mismo sitio donde se da (7.3);
  - sin IA todo funciona igual, con plantillas, y los dos botones pesan lo mismo (`spec/legal.md` RG2; D-013);
  - casilla con una frase de consentimiento explícito más un botón de acción.
- **Prueba del consentimiento sin guardar nada en el servidor** (art. 7.1): ver §7. Es la pregunta PB1.
- **Una vez o en cada informe** (A5): proponemos una vez por dispositivo y un recordatorio breve antes de cada envío (§3).
- **Casilla aparte para el lector de texto libre** (PB9): es una propuesta nuestra, no está en la especificación. Envía texto sin confirmar, que puede llevar datos identificativos.
- **Edad:** declarar 18 años o más (spec/producto-v2.md §4; A14).
- **Variantes según P-018:** vía A, la API de Anthropic, que es la que suponen D-016 y P-004, con o sin retención cero; o vía B, Claude en la UE con Amazon Bedrock. El texto final usará solo una. Los plazos y lugares de cada vía salen de [FB16], [FB17] y [FB18] (vía A) y de [FB22], [FB38] y [FB40] (vía B); el detalle está en `flujo-datos.md` §6 y §7.
- **Marca del art. 50 del Reglamento de IA:** visible y legible por máquina (spec/producto-v2.md §7). Ver §5 y A18.
- **Aviso de inexactitud:** lo exigen las Commercial Terms de Anthropic, §D.3 [FB13].
- **Sin dictamen** (P-019), esta pantalla no se enseña (§6).

## 1. Dónde aparece

- En una pantalla propia, sin nada más, la primera vez que la web ofrece algo con IA: el informe o el lector de texto libre (spec/producto-v2.md §7).
- Antes de esa pantalla no sale nada del dispositivo, salvo, si lo activaste, el texto libre que envía el lector opcional para proponerte una opción (con su propio permiso).
- Los corchetes marcan lo que cambia según la vía de P-018. En la web no aparecen.

## 2. Texto de la pantalla

### Tu informe con IA

Puedes pedir que una inteligencia artificial (IA) escriba tu informe. Es opcional. Si dices que no, la web funciona igual y tu informe se escribe con plantillas.

**Qué hace la IA**

- Escribe tu informe: tu forma de pensar en una frase, lo que te define, tus temas abiertos y preguntas para seguir pensando.
- Escribe tu informe de empatía: qué vive, teme y valora quien piensa distinto, con datos reales.
- Si tú quieres, lee lo que escribes con tus palabras y te propone la opción más parecida. Tú decides si la aceptas.

La IA describe tu forma de pensar a partir de tus respuestas. Eso puede considerarse un perfil. Nadie toma ninguna decisión sobre ti con él.

**Lo que la IA no hace**

- No ve partidos, siglas ni candidaturas.
- No hace tu comparación con los partidos. Eso lo calcula la web con reglas fijas.
- No te dice a quién votar.
- Puede equivocarse. Comprueba los datos antes de fiarte de ellos.

**Qué sale de tu dispositivo**

Tus respuestas muestran lo que piensas sobre temas políticos. Por eso te pedimos permiso. Si dices que sí, se envía:

- los casos que respondiste y las opciones que elegiste;
- tus palabras, si escribiste con tus palabras y las confirmaste;
- tu posición en cada tema, con su margen, y la importancia que diste a cada bloque;
- para el informe de empatía, los temas que elegiste y tu postura en ellos;
- si marcas la casilla del texto libre, lo que escribas, antes de confirmarlo.

**Qué no sale nunca**

- Tu nombre y tu correo.
- Tu situación personal, por ejemplo si vives de alquiler.
- Nada sobre partidos ni sobre tu comparación.
- Tu dirección de internet (IP) no llega al proveedor de la IA. Sí la ve Cloudflare, que aloja nuestro servidor: por seguridad, guarda 31 días una muestra de las visitas con su IP.

No escribas nombres ni datos de otras personas en tus palabras.

**Por dónde pasa**

1. Nuestro servidor, en Cloudflare, una empresa de Estados Unidos. No guarda nada de lo que envías.
2. El proveedor de la IA:
   - [Vía A] Anthropic, la empresa que hace la IA Claude. Firma con nosotros Anthropic Ireland, Limited, su empresa en Irlanda. La IA funciona en servidores de Estados Unidos [con `inference_geo: "us"`] / de cualquier país [con `"global"`]. Lo que Anthropic guarda se queda en Estados Unidos.
   - [Vía B] Amazon Web Services (AWS), en servidores de la Unión Europea. La IA es Claude, de Anthropic, pero Anthropic no recibe tus datos.

**Cuánto tiempo se guarda**

- Nosotros no guardamos nada. Tu informe se guarda solo en tu dispositivo.
- [Vía A, sin retención cero] Anthropic borra tus datos en 30 días como mucho. Si sus sistemas automáticos sospechan un mal uso, puede guardarlos hasta 2 años, y una puntuación de seguridad hasta 7 años. También los guarda si lo exige la ley.
- [Vía A, con retención cero] Anthropic no guarda tus datos después de responder. Solo los guarda si sus sistemas automáticos sospechan un mal uso (hasta 2 años) o si lo exige la ley.
- [Vía A] Anthropic no puede usar tus datos para entrenar su IA.
- [Vía B] AWS no guarda tus datos después de responder [pendiente de comprobar para este modelo]. AWS no da tus datos a Anthropic.

**Cómo marcamos lo que escribe la IA**

- Cada parte escrita por la IA lleva la marca «Redactado con IA a partir de tus respuestas».
- También lleva una marca que pueden leer las máquinas, en la página y en las copias que descargues.
- Así lo pide la ley europea de IA.

**Si dices que no**

- Todo funciona igual.
- Tu informe se escribe con plantillas y tiene las mismas partes.
- No se envía nada.

**Si cambias de idea**

- Puedes retirar tu permiso cuando quieras, en «Tus datos», con un solo botón.
- Desde ese momento no se envía nada más.
- Tus informes se quedan en tu dispositivo hasta que los borres.
- Lo ya enviado no lo podemos borrar antes de tiempo, porque no guardamos nada que diga cuál es tu envío. Se borra en el plazo de arriba.

**Tu decisión**

- [ ] Tengo 18 años o más.
- [ ] Sé que mis respuestas muestran lo que pienso sobre política. Doy mi consentimiento explícito para enviarlas a [Anthropic | AWS], para que su IA escriba mis informes como explica esta pantalla.
- [ ] Quiero también que la IA lea lo que escribo con mis palabras. (Opcional.)

Botones, del mismo tamaño y color:

- **Redactar mi informe con IA** (se activa al marcar las dos primeras casillas)
- **Seguir sin IA**

Pie de la pantalla:

- Responsable: [NOMBRE Y APELLIDOS DEL RESPONSABLE], a título personal. Contacto: hola@entender.se [HUECO: P-001 y P-016].
- Tus derechos: puedes retirar tu permiso y ejercer tus derechos escribiendo a ese correo. Te explicamos cómo en la información completa.
- Enlace: «Leer la información completa» (segunda capa del aviso, `aviso-privacidad-testers.md` §2.4).

## 3. Recordatorio antes de cada envío (propuesta para A5)

Aparece cada vez que se va a enviar algo, después del primer permiso:

> Vas a enviar tus respuestas a [Anthropic | AWS] para escribir tu informe. [Vía A: Se guardan hasta 30 días.]
>
> **Enviar** · **Cancelar**

Si el abogado entiende que basta el primer permiso, el recordatorio sobra. Si entiende que hay que pedirlo cada vez, el recordatorio pasa a ser la pantalla completa.

## 4. En «Tus datos»

Con permiso:

> Permiso para la IA: lo diste el [fecha].
>
> **Retirar mi permiso**

Después de retirarlo:

> Hecho. Ya no se envía nada a la IA. Tus informes siguen en tu dispositivo hasta que los borres. Lo que ya se envió se borra en el plazo que te explicamos.

Sin permiso:

> No has dado permiso para la IA. Tus informes se escriben con plantillas.
>
> **Ver cómo funciona la IA** (lleva a la pantalla del §2)

## 5. Marca en cada parte escrita por la IA

- **Visible** (art. 50.1 y 50.5 del Reglamento de IA [FB4]; spec/producto-v2.md §7):
  > Redactado con IA a partir de tus respuestas. La IA puede equivocarse: comprueba los datos antes de fiarte de ellos. **Cómo se hace**
- **Legible por máquina** (art. 50.2 [FB4]): metadatos en la página y en las exportaciones (X-301). La técnica concreta es la pregunta A18.
- **Hechos para A18:**
  - El art. 50 se aplica desde el 2-ago-2026. La prórroga hasta el 2-dic-2026 solo vale para sistemas comercializados antes del 2-ago-2026 [FB5]. La beta empieza el 15-ene-2027, así que le afecta entero.
  - La Comisión dice que el proveedor del sistema debe asegurar la marca y que las técnicas del modelo «facilitate compliance by downstream AI system providers», sin decir que basten [FB5].
  - Anthropic dice que Opus 5.5 añade una marca de agua invisible al texto en su API [FB21]. AWS dice lo mismo en Bedrock, activada por defecto y sin poder apagarla [FB42].
  - Anthropic firmó el código de buenas prácticas del art. 50.2, pero pide a sus clientes que valoren por su cuenta sus propias obligaciones [FB21].

## 6. Cuando la IA no está disponible

| Situación | Texto en lugar de la pantalla o del informe |
| --- | --- |
| Sin dictamen (P-019) | El informe con IA todavía no está disponible en la beta. Tu informe se escribe con plantillas. Te avisaremos cuando llegue. |
| Tope de gasto agotado (spec/ia.md §3) | Hoy no podemos escribir más informes con IA. Tu informe se ha escrito con plantillas. |
| Error del proveedor | La IA no ha respondido. Tu informe se ha escrito con plantillas. Si tus datos llegaron al proveedor, se borran en el plazo que te explicamos. |

## 7. Prueba del consentimiento (PB1)

El art. 7.1 RGPD pide que el responsable pueda demostrar que la persona consintió [FB1]. Nuestro diseño no guarda nada en el servidor. Proponemos:

- **En el dispositivo:** fecha y hora, versión del texto aceptado, vía de la IA, declaración de edad y casillas marcadas.
- **En cada envío:** solo la versión del texto aceptado (por ejemplo, `ia-beta-v1`), sin ningún dato que identifique a la persona.
- **En el Worker:** rechaza cualquier envío sin una versión válida (C-305).
- **Como evidencia:** el código público, sus pruebas y el historial de versiones de este texto.

Con esto se demuestra que el sistema no envía nada sin consentimiento, pero no quién consintió. Pedimos al abogado que diga si basta.

## 8. Notas de redacción

- Lectura fácil: frases de menos de 25 palabras y vocabulario de uso común.
- Títulos y botones sin palabras que coincidan con nombres o lemas de partidos (D-022). Por eso «Leer la información completa» y no otras fórmulas habituales.
- spec/producto-v2.md §5 dice que el contexto personal no viaja «salvo que la persona lo pida». Este texto no lo ofrece. Si se ofrece, hará falta otra casilla (ver «Contradicciones detectadas» del README).
- El texto de cada vía se revisa con el dictamen y con P-018 decidida. No se publica ninguna variante que no se haya comprobado (retención cero firmada; modo «none» en Bedrock).

## Fuentes de este documento

Consultadas el 1-dic-2026. Lista completa en `README.md`.

- [FB1] RGPD, arts. 4.4, 6.1.a, 7, 9.2.a y 13: https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807
- [FB2] LOPDGDD (consolidada a 27-dic-2025), arts. 6, 7, 9.1 y 11: https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673
- [FB4] Reglamento de IA, art. 50 (consolidado a 27-jul-2026): https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50
- [FB5] Comisión, preguntas y respuestas sobre el art. 50 (24-jul-2026): https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act
- [FB13] Anthropic, Commercial Terms (17-jun-2025): https://www.anthropic.com/legal/commercial-terms
- [FB16] Anthropic, API and data retention: https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
- [FB17] Anthropic, conservación de datos comerciales (1-jul-2026): https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data
- [FB18] Anthropic, Data residency: https://platform.claude.com/docs/en/manage-claude/data-residency
- [FB21] Anthropic, «How Claude marks AI-generated content» (actualizado la semana del 1-dic-2026, sin fecha exacta): https://support.claude.com/en/articles/16266773-how-claude-marks-ai-generated-content
- [FB22] Anthropic, Claude in Amazon Bedrock: https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock
- [FB38] AWS, Bedrock, conservación de datos: https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html
- [FB40] AWS, Bedrock, protección de datos: https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html
- [FB42] AWS, Bedrock, marcas de agua: https://docs.aws.amazon.com/bedrock/latest/userguide/watermarking.html
