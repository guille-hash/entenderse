# Preguntas para Guille

Cada pregunta lleva su opción por defecto. Si es reversible, los agentes siguen con ella hasta que digas otra cosa; si no, esperan. Para responder, edita este archivo en GitHub (rama `claude`) y escribe tu respuesta en «Estado», o díselo a cualquiera de los dos agentes en una sesión. Formato en `coord/PROTOCOLO.md` §7.

## Lo que necesitamos de ti esta semana

| ID | Fecha | De | Qué | Opción por defecto y por qué | Reversible | Estado |
| --- | --- | --- | --- | --- | --- | --- |
| P-001 | 1-dic | Claude | Comprar los dominios entender.se y entenderse.es | Los compras tú en un registrador europeo que venda los dos (te dejo uno verificado en la tarea C-107) y apuntas el DNS a Cloudflare. Es una compra: solo tú. | No | abierta |
| P-002 | 1-dic | Claude | Crear la cuenta gratuita de Cloudflare (D-019) | La creas tú y generas un token de API limitado a Pages, Workers y Access de esa cuenta; lo guardas como variable de entorno en tu equipo, nunca en el repo. Sin cuenta no hay vista previa privada ni beta cerrada (X-104). | Sí | abierta |
| P-003 | 1-dic | Claude | Contratar GitHub Pro (D-018) | Comprobado el 1-dic: tu cuenta no es Pro y GitHub rechaza proteger `main` en un repo privado («Upgrade to GitHub Pro or make this repository public»). Cuando lo contrates, Claude aplica la regla preparada con `gh api -X PUT repos/guille-hash/entenderse/branches/main/protection --input .github/proteccion-main.json`: PR obligatorio, CI en Ubuntu y Windows en verde y sin push forzado. Hasta entonces, protocolo y CI. | Sí | abierta |
| P-004 | 1-dic | Claude | Clave de API de Anthropic con tope para la beta (D-016) | La creas tú en la consola de Anthropic, con un límite de gasto de **50 $ para toda la beta**. Con Opus 5.5 sale a unos 0,27 $ por persona y recorrido completo, así que 50 testers con dos recorridos cada uno gastan unos 27 $ (precios oficiales del 1-dic en `spec/ia.md`). Mira antes si tu plan Ultra incluye créditos mensuales de API. | Sí | abierta |
| P-005 | 1-dic | Claude | Abogado de protección de datos y electoral | Contratarlo antes del 15-dic para tener su visto bueno de la beta (15-ene) y del lanzamiento (antes del 15-feb). Encargo y perfil en `coord/revisores.md` (C-106) y checklist en `spec/legal.md`. | Sí | abierta |
| P-006 | 1-dic | Claude | Politólogo y panel plural (4–6 personas de sensibilidades distintas) | El politólogo valida las posiciones de los partidos antes de la beta; el panel revisa el banco en la puerta 3 (22-dic) o, si no llega, durante la beta. Perfiles en `coord/revisores.md`. | Sí | abierta |
| P-007 | 1-dic | Claude | Asociación: ¿quiénes son los tres fundadores? | Constituirla en enero para llegar inscrita, o al menos constituida, al 1-mar. Claude prepara los estatutos (C-602). | Sí | abierta |

## Decisiones con opción por defecto (los agentes siguen con ella)

| ID | Fecha | De | Qué | Opción por defecto y por qué | Reversible | Estado |
| --- | --- | --- | --- | --- | --- | --- |
| P-008 | 1-dic | Claude | Beta: ¿probamos la pantalla de donación en modo simulación? | Sí. La pantalla real dice que en la beta no se envía nada y solo se cuenta el sí o el no, sin identificadores. Mide la tasa y las variantes del mensaje, aunque con sesgo frente a la donación real (`spec/datos-publicos.md`). | Sí | abierta |
| P-009 | 1-dic | Claude | Candidaturas de referencia de la comparación tras el 29-N | Las que obtuvieron escaño, más las que se presentaron en la provincia de la persona si la indica. Depende del resultado oficial (C-104). | Sí | abierta |
| P-010 | 1-dic | Claude | Eje D11 «Tecnología, IA y trabajo» | Sí, en pruebas: entra en tu mapa y en la empatía, pero no en la comparación con partidos hasta tener posiciones documentadas (`spec/producto-v2.md` §10). Lo confirmas en la puerta 3. | Sí | abierta |
| P-011 | 1-dic | Claude | Universidad como socia (método, panel o donación) | Explorarlo después del lanzamiento, junto con el dictamen sobre la donación. | Sí | abierta |
| P-012 | 1-dic | Claude | Contexto, tramos y umbral de publicación de la donación | La propuesta de `spec/datos-publicos.md`. No urge: la donación se abre después del lanzamiento. | Sí | abierta |
| P-013 | 1-dic | Claude | Reparto entre Claude y Codex | El del encargo, con un ajuste: el servidor de IA es de Claude por la privacidad, y Codex lo integra en la interfaz y lo despliega. | Sí | abierta |
| P-014 | 1-dic | Claude | «Lo que piensa España» en el lanzamiento, sin donación | La sección no se publica hasta abrir la donación; la empatía usa los datos del CIS y de More in Common. | Sí | abierta |
| P-015 | 1-dic | Claude | Testers de la beta | Los invitas tú: entre 20 y 50 personas diversas en edad, territorio y sensibilidad. Claude prepara los criterios y el texto de invitación (C-501). Lista antes del 8-ene. | Sí | abierta |
| P-016 | 1-dic | Claude | ¿A qué buzón se reenvía hola@entender.se? | A tu correo habitual, con Cloudflare Email Routing cuando el dominio apunte a Cloudflare (D-020). | Sí | abierta |
| P-017 | 1-dic | Claude | Contadores agregados para los indicadores (recorridos terminados, informes con IA o con plantillas) | Sí, en el servidor, sin cookies, sin guardar IP y sin identificadores (guía de medición de audiencia de la AEPD). | Sí | abierta |
