# Web y arquitectura

Recomiendo una web propia «local-first»: un núcleo que lo calcula todo en el navegador, sin cuentas ni servidor, con los datos guardados en el dispositivo de cada persona. Tu Ultra trabaja en la fábrica (construye la web y produce datos, textos y cálculos con Claude Code), no en la tienda, porque las condiciones de uso no permiten que otras personas usen tu cuenta. La IA en uso llega después: como Artifact de claude.ai para quien tenga cuenta de Claude, cada uno con la suya, y con una clave de API para el resto, por menos de 1 € por persona.

## Decisiones de partida

Tomadas el 20-nov-2026.

| Tema | Decisión | Consecuencia para la arquitectura |
| --- | --- | --- |
| Plazo | Versión mínima el 27-nov; completa después | El MVP no tiene IA en uso ni Pieza 4 |
| Usuarios | Familia; algunos sin cuenta de Claude | La web no puede exigir una cuenta de Claude |
| Privacidad | Privado por defecto; cada persona decide si comparte su informe | Datos en el dispositivo; se comparte un PDF |
| Alcance | Personal y familiar ahora; quizá público después | El núcleo no depende de ninguna plataforma |

## Lo que tu cuenta Ultra puede hacer y lo que no

- **Puede construir y alimentar la web:** Claude Code escribe el código y produce los datos (posiciones, medidas de los programas, parámetros fiscales, banco de preguntas, textos del informe). Ahí está casi todo el trabajo de IA.
- **Puede dar IA a la web cuando la usas tú:** en la versión Artifact, cada consulta de la página a Claude gasta el uso de quien la mira; si la miras tú, tu Ultra.
- **No puede dar IA a tus familiares:** las [condiciones de uso](https://www.anthropic.com/legal/consumer-terms) prohíben poner la cuenta a disposición de otra persona y solo permiten el acceso automatizado con clave de API o donde Anthropic lo autorice; el [Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview.md) tampoco permite usar el inicio de sesión de claude.ai en productos propios.
- **Consecuencia:** quien no tenga cuenta de Claude usa la web sin IA en uso (MVP) o, más adelante, con tu clave de API, de pago por uso.

## Opciones de arquitectura

| Opción | Familia sin cuenta | Tu Ultra | Privacidad | Coste | Esfuerzo al 27-nov | Abrir al público | Veredicto |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A · Artifact de claude.ai con base de datos y consultas a Claude | No: todos necesitan cuenta e invitación como editores | Sí, cada uno con la suya | Datos en Anthropic, privados por persona | 0 € | Bajo | No | Segundo despliegue (v2) |
| B · Web en tu Mac con Claude Code en segundo plano | No: solo tú | Sí | Máxima | 0 € | Medio | No | Descartada: no sirve a la familia |
| C · Web con servidor, cuentas y clave de API | Sí | Solo en la fábrica | Datos sensibles en tu servidor y bajo tu responsabilidad | Alojamiento 0–5 €/mes y API < 1 €/persona | Alto | Sí | Solo si se abre al público |
| D · Web local-first sin IA en uso | Sí | En la fábrica | Máxima: los datos no salen del dispositivo | 0 € | Medio | Sí, directo | Base del MVP |
| **D + A + API (recomendada)** | Sí | En la fábrica y en tu propio uso | Máxima por defecto | 0 € en el MVP | Medio | Sí | **Recomendada** |

La C pone ingresos, patrimonio y opiniones políticas de tu familia en un servidor que tendrías que proteger, sin ganar nada a cambio para el uso familiar. La D evita ese riesgo y sirve igual si un día se abre al público: cada persona guarda lo suyo.

## Arquitectura recomendada

![arquitectura de la web · núcleo, adaptadores y dos despliegues](img/arquitectura-web.png)

- **Núcleo determinista:** TypeScript puro, sin interfaz ni red. Contiene los esquemas de datos, el motor de puntuación, el mapa, la afinidad, la calculadora Tu bolsillo y el compositor del informe. Se prueba con casos fijos y es el mismo en todos los despliegues.
- **Datos versionados:** archivos JSON con esquema, fuente y fecha, producidos en la fábrica: dimensiones, candidaturas, posiciones, banco de preguntas, biblioteca de textos del informe, medidas de los programas y parámetros fiscales de 2026. Actualizar los datos no exige tocar el código.
- **Adaptador de almacenamiento:** el dispositivo (IndexedDB) en el MVP; la base de datos del Artifact en la v2; un servidor solo si se abre al público.
- **Adaptador de IA:** ninguno en el MVP; Claude con la cuenta de quien usa la web en la v2; clave de API mediante una función en el servidor en la v3.
- **Dos despliegues del mismo código:** una web estática, gratuita y sin cuentas para toda la familia, y un Artifact de claude.ai para quien tenga cuenta de Claude, que añade IA y sincroniza entre dispositivos.

## Cómo la recorre una persona

1. **Bienvenida:** qué es, qué no es y dónde se guardan sus datos.
2. **Tu situación** (opcional, unos 5 minutos): persona, hogar, trabajo e ingresos, vivienda y patrimonio, consumo y origen familiar.
3. **Preguntas** (unos 20 minutos, por bloques): cada tarjeta trae una situación cotidiana, de 3 a 5 opciones razonadas, «otra respuesta» en texto libre y «no lo tengo claro». Cada respuesta se guarda al momento y se puede parar y seguir otro día.
4. **Importancia:** reparte el peso entre los bloques de temas.
5. **Resultados:** tu mapa, afinidad por candidatura con su margen (programas y votaciones), Tu bolsillo, tu cabeza y tu bolsillo, y puentes con quien vota distinto.
6. **Informe:** dos páginas, descargables en PDF.
7. **Compartir** (opcional): la persona elige qué partes del informe comparte con la familia.

Sin IA en uso, el texto libre se guarda y aparece en el informe; la persona puede indicar a qué opción se parece más para que cuente en el cálculo.

## Cómo se construye

- **Pila sugerida:** Vite, TypeScript y React; Zod para validar los datos; Vitest para el núcleo y Playwright para los recorridos completos; D3 para el mapa; CSS de impresión para el PDF. Claude Code puede proponer otra si la justifica.
- **Repositorio:** `/data` (JSON y esquemas), `/core` (núcleo), `/ui` (interfaz), `/adapters` (almacenamiento e IA), `/factory` (prompts y scripts que generan los datos) y `/tests`.
- **Registro de cada persona:** perfil, respuestas (opción elegida o texto libre), importancias y resultados, junto con la versión de los datos usada para calcularlos.
- **Guardado y copias:** IndexedDB, y copia de seguridad en un archivo, cifrado con contraseña si la persona quiere, para pasar a otro dispositivo o no perder nada al limpiar el navegador.
- **Seguridad:** sin servidor, sin scripts de terceros y sin analítica, con política de seguridad de contenidos estricta y fuentes alojadas en la propia web. Nada sale del navegador salvo lo que la persona descarga o comparte.
- **Accesibilidad:** móvil primero, contraste y tamaños AA, navegación con teclado y lenguaje llano.
- **Criterios de aceptación:** el recorrido completo funciona en móvil y escritorio; las pruebas de control del motor (F9) pasan; Tu bolsillo cuadra con Renta WEB Open de la AEAT en los hogares de prueba; un perfil vacío da resultados sin errores; y borrar los datos los borra de verdad.

## Plan de desarrollo en paralelo

La web se construye en paralelo al manual: no necesita los datos finales para programarse. Se trabaja contra un contrato de datos con ejemplos; la fábrica genera los datos con scripts, y cuando llegue la síntesis del manual el jueves 26, regenerarlos es volver a ejecutar esos scripts. Lo único que no se adelanta es esa carga final. Criterio no muestra encuestas, así que la veda del 24 al 29-nov no le afecta.

![plan en paralelo · manual, datos y web del 20 al 29-nov](img/plan-paralelo.png)

El martes 24 decides si vas a por las fases P1: para entonces el núcleo, el cuestionario y Tu bolsillo deben funcionar con datos provisionales.

### Fases de todas las funcionalidades

P0 entra el 27-nov; P1 entra si el martes 24 vas por delante; P2 queda para después del 29-N.

| Fase | Qué incluye | Hace | Revisa | Necesita | Prioridad |
| --- | --- | --- | --- | --- | --- |
| W0 · Repositorio y contrato de datos (F25) | Repositorio git, esquemas de todos los JSON, datos de ejemplo, pruebas automáticas | Codex (Sol) | Claude | Este documento | P0 |
| W1 · Núcleo (F7, F9) | Puntuación, afinidad con margen, robustez, declarado y votado, pruebas de control | Codex (Sol) | Claude | W0 | P0 |
| W2 · Tu situación y cuestionario | Tarjetas, variantes según la situación, guardado en cada respuesta, importancia | Codex (Sol) | Claude | W0 | P0 |
| W3 · Resultados | Mapa, afinidad, puentes, tu cabeza y tu bolsillo | Codex (Sol) | Claude | W1 | P0 |
| W4 · Tu bolsillo (F22) | Motor de cálculo y su pantalla | Codex (Astra para el motor) | Claude | D4, D5 | P0 |
| W5 · Informe y privacidad | Informe de dos páginas, PDF, compartir por partes, copia cifrada, borrado | Codex (Sol) | Claude | W3, D3 | P0 |
| W6 · Integración y calidad (F26) | Datos reales, neutralidad, accesibilidad, recorridos completos, publicación | Codex (Sol) | Claude | Todo P0 | P0 |
| D1 · Dimensiones (F1) | Las diez dimensiones y sus temas, con los ejes del manual | Claude (Opus) | Codex | Etapas 1 y 2 del manual | P0 |
| D2 · Banco de preguntas y Tu situación (F3, F4, F5) | Preguntas con opciones razonadas y variantes situadas | Claude (Opus) | Codex (Astra) | D1 | P0 |
| D3 · Textos del informe (F8) | Biblioteca de párrafos por dimensión y tramo, sin IA en uso | Claude (Opus) | Codex | D1 | P0 |
| D4 · Medidas de los programas (F21) | Medidas que afectan al hogar, con página y concreción | Claude (Opus) | Codex (Astra) | Programas | P0 |
| D5 · Parámetros fiscales de 2026 (F21) | IRPF, patrimonio, sucesiones, cotizaciones, prestaciones | Codex (Astra) | Claude | BOE y AEAT | P0 |
| D6 · Posiciones de las candidaturas (F2) | Provisionales con la etapa 3 de ambos manuales; finales con la síntesis | Claude (Opus) | Codex | Manual | P0 |
| W7 · Pieza 4 familiar sin IA (F27) | Un mes en otra vida, lo que creemos del otro, argumenta como el otro, historias de la propia familia y guía para conversar en familia | Codex (pantallas) y Claude (contenidos) | Cruzada | W5, D7 | P1 |
| D7 · Hogares tipo y percepciones (F17, F18) | Hogares del INE y datos de lo que cada electorado piensa del otro | Codex (Astra) | Claude | D1 | P1 |
| W8 · Despliegue Artifact con IA (F24) | Datos privados por persona, zona de familia, lectura del texto libre, informe redactado | Claude, desde una sesión con Artifacts | Codex | W6 | P1 |
| W9 · Clave de API y conversación guiada (F24, F19) | IA para quien no tenga cuenta y mediadora de la Pieza 4 | Codex | Claude | W8 | P2 |
| D8 · Testimonios de fuera de la familia (F16) | Historias reales con consentimiento y grabación | Pendiente | — | Socio de diálogo | P2 |

### Reparto entre cuentas y límites

- **Claude (Ultra):** el manual (Opus y Fable para auditar e integrar), los contenidos que piden criterio (D1 a D4 y D6) y las revisiones de código con Sonnet 5.5.
- **Codex (100 €/mes):** el manual (Astra en Máximo), toda la programación con GPT-6.2 Sol en «Alto», los parámetros fiscales y las auditorías de contenido con Astra. Según OpenAI, Sol se queda a medio punto de Astra en programación por una quinta parte del coste.
- **El manual va primero.** Mira cada noche `/usage` en Claude y el consumo de Codex. Si una cuenta pasa del 60 % del límite semanal antes del miércoles 25, se aplaza P1 y el trabajo de esa cuenta pasa a la otra o a un modelo más barato.
- **Sin dos trabajos pesados a la vez en la misma cuenta el domingo 22,** día de la auditoría cruzada del manual.

### Reglas de coordinación

- **Un repositorio git** en Documentos/criterio, junto a manual29n. Si lo subes a GitHub como privado, Codex puede trabajar también en la nube y Cloudflare Pages publica solo.
- **Cada modelo en su terreno:** Codex escribe en core/, ui/, adapters/ y tests/; Claude, en factory/ y data/. Los esquemas los propone Codex el primer día y los aprueba Claude; cualquier cambio posterior se pide en CAMBIOS-ESQUEMA.md.
- **Nada se fusiona sin revisión del otro modelo** (F26).
- **La fábrica es código:** rehacer los datos con la síntesis final es ejecutar sus scripts, no repetir el trabajo.
- **Los datos provisionales,** sacados de las etapas del manual sin auditar, son solo para desarrollo; la familia ve solo los finales.

## Después del 29-N

- **v2, en diciembre si no entra antes como P1:** el despliegue como Artifact para quien tenga cuenta de Claude. Datos de cada persona en su espacio privado de la base del Artifact; una zona de familia donde cada uno publica su informe solo si quiere; IA con la cuenta de quien la usa para leer el texto libre, redactar el informe y la Pieza 4. Los familiares con cuenta entran invitados como editores: si el Artifact se comparte por enlace público, no pueden guardar datos.
- **v3:** clave de API para los familiares sin cuenta, mediante una función en el servidor con límite de gasto, y las mismas funciones de IA. Con Opus 5.5, unos 0,50 € por persona sin contar la conversación guiada ([precios](https://platform.claude.com/docs/en/about-claude/pricing)). Es también el camino si se abre al público, con la revisión legal de la sección de ética.

## Riesgos y salvaguardas

- **Prisa:** el banco v0 llega sin piloto. Se marca como «beta familiar» y las pruebas de control del motor son obligatorias antes de publicar.
- **Un programa vago parece neutral en Tu bolsillo:** se muestra cuántas medidas se han podido cuantificar por candidatura.
- **Tu bolsillo sin la factura:** se muestra quién paga según el propio programa y el hueco sin financiar que estima el manual.
- **Dispositivos compartidos:** contraseña opcional para abrir los datos y botón de borrado total.
- **Navegador que se limpia:** aviso para guardar la copia en archivo al terminar.
- **Dependencia de la plataforma:** el Artifact es solo un despliegue; si cambia, el núcleo y la web estática siguen igual.

## Marco legal del uso familiar

El uso exclusivamente personal o doméstico queda fuera del RGPD ([art. 2.2.c](https://eur-lex.europa.eu/eli/reg/2016/679/oj)), y el Reglamento de IA no impone obligaciones a quien usa IA en una actividad personal no profesional ([art. 2.10](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)). Si la web se abre al público, vuelve a aplicarse la sección de ética, privacidad y regulación del plan.

## Preguntas abiertas

- Dominio propio o subdominio gratuito.
- Comunidades autónomas de los familiares: la calculadora modela las de régimen común; País Vasco y Navarra quedan para después.
- Si la v2 sincroniza entre dispositivos también para quien no tenga cuenta, lo que exigiría servidor.
- Qué candidaturas de nivel B entran en Tu bolsillo según dónde vive cada familiar.

Prompts de esta parte: F21 a F24 en la pestaña de prompts. Fuentes consultadas el 20-nov-2026: [condiciones de uso de Anthropic](https://www.anthropic.com/legal/consumer-terms) · [Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview.md) · [precios de la API](https://platform.claude.com/docs/en/about-claude/pricing) · documentación de capacidades de los Artifacts (base de datos, consultas a Claude e identidad; contrato 0.2.96).
