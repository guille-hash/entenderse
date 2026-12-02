# Legal: checklist para el abogado

Proyecto **Entenderse** (antes «Criterio y Empatía»). Versión 0.2 · 1-dic-2026 · Claude, carril legal. Corregida tras la revisión independiente del 1-dic (`coord/revisiones/2026-12-01-arranque-revisor-independiente.md`). Los textos legales son la puerta 4 de Guille (D-021).

Identificadores propios de este documento: dictámenes **L1 a L3**, preguntas **A1 a A33** y fuentes **[FL1] a [FL62]**. No confundir con las puertas de D-021, las preguntas P-### ni los prompts F1 a F27.

## 1. Para qué sirve

- Contratar y orientar a un abogado de protección de datos y electoral: qué norma toca cada pieza, qué hemos diseñado y qué debe dictaminar antes de cada etapa (beta, lanzamiento y donación).
- Decir a los agentes qué no pueden hacer hasta su dictamen.

**Aviso.** No es asesoramiento jurídico. Es el análisis de un agente de IA con fuentes abiertas consultadas el 1-dic-2026: hipótesis para el abogado. Lo marcado **[no verificado]** no se pudo confirmar en una fuente oficial.

Base: la investigación legal del 1-dic-2026 (`fuentes/investigacion/investigacion-legal.md`), más la IA por API (D-013, D-016), Cloudflare (D-019) y las etapas (D-004, D-015). Fuera de alcance: testimonios, Mesa compartida y Tu bolsillo (después del lanzamiento, D-012).

### Reglas para los agentes hasta el dictamen

1. Ninguna respuesta real de otra persona sale hacia una API de IA. Solo datos sintéticos o de Guille (P-021).
2. Guille no usa su cuenta de consumo de Claude con respuestas de otras personas.
3. El Worker de IA va fuera de Access, con otro control para los testers. No se abre sin el dictamen L1, textos aprobados por Guille, registros desactivados y tope de gasto.
4. La IA nunca recibe partidos, siglas, la comparación ni preguntas de voto, y nunca se anuncia como ayuda para votar.
5. «Lo que piensa España», solo con datos sintéticos; ninguna donación real (D-015).
6. Nada agregado que se lea como apoyo a partidos. Ningún dato agregado publicado durante la congelación electoral (spec/datos-publicos.md §9: del 18 al 23-may-2027; la veda legal es del 18 al 22).
7. Sin analítica, balizas, píxeles, fuentes, CDN ni scripts de terceros; sin cookies innecesarias.
8. Ni gráficos, ni tablas, ni microdatos, ni citas literales de More in Common sin su permiso escrito (§3.9).
9. El repo es público desde el 1-dic-2026 y sin los datos personales de candidatos: el paquete del manual se retiró de todo su historial y vive en el repo privado `entenderse-fuentes` (D-025). Nada de ese repo se copia al público.
10. Sin el OK escrito de Guille: ni textos legales publicados, ni condiciones aceptadas, ni contratos, ni permisos pedidos, ni despliegue en abierto (D-021).

## 2. Mapa del tratamiento por etapas

R = responsable; E = encargado. Bases: propuesta para el abogado. A = pregunta del apartado 5. [FLn] = fuente del apartado 8.

| Etapa y tratamiento | Datos | Dónde y quién | Conservación | Base propuesta |
| --- | --- | --- | --- | --- |
| **Repo privado `entenderse-fuentes`** · Archivo del manual | Nombre, candidatura, provincia, puesto y probabilidad de escaño de 3.820 personas candidatas; 1.131 entradas de currículo, algunas sobre su gestión; equipos por persona. La web no los usa (`manual29n/PROCEDENCIA.md` del repo privado) | Repo privado en GitHub y su CI (E; contrato sin revisar). R: Guille | Retirados del repo público, también de su historial (D-025) | Art. 6.1.f (trazabilidad del manual). Sin informar a cada persona por esfuerzo desproporcionado (art. 14.5.b), con medidas: repo privado aparte, sin uso y fuera del repo público (A33) |
| **Beta (15-ene-2027)** · Acceso | Correos invitados; en cada acceso, correo, IP, país y hora | Cloudflare Access (E). R: Guille, persona física (D-004) | Registros de Access: 24 h en el plan gratuito [FL38], [FL39] | Art. 6.1.b (condiciones de la beta) o 6.1.a (A4) |
| Beta · Uso de la web | Respuestas, texto libre y resultados | Solo en el dispositivo | Hasta que la persona los borre | ¿Hay responsable? (A3). Almacenamiento local exento (art. 22.2 LSSI) |
| Beta · Informe con IA y lector de texto libre | Opciones, palabras libres y posición por eje, sin partidos (spec/producto-v2.md): opiniones políticas (art. 9 RGPD). En tránsito, la IP. Requisito: el Worker de IA va fuera de Access, que le añadiría un token con el correo [FL40] | Navegador → Worker (Cloudflare, E) → API de Anthropic (E; contrata Anthropic Ireland). Inferencia en cualquier país o solo en EE. UU.; reposo en EE. UU. [FL28] | Worker: nada, con sus registros desactivados [FL36]. Anthropic: hasta 30 días sin acuerdo de retención cero; 2 años si marca abuso [FL26], [FL27] | Arts. 6.1.a y 9.2.a, consentimiento explícito y separado, sujeto al art. 9.1 LOPDGDD (A1) |
| Beta · Comentarios y contacto | Correo y texto | hola@entender.se → buzón de Guille (reenvío y correo, E) | Propuesta: 3 meses tras la beta | Art. 6.1.a (A4) |
| **Lanzamiento (1-mar-2027)** · Web pública | IP en tránsito; cookies técnicas de Cloudflare si se activan bots o límites | Cloudflare Pages (E). R: la asociación (D-004) | Ningún registro nuestro; los de Cloudflare, sin plazo publicado [FL34] | Art. 6.1.f, seguridad (A15) |
| Lanzamiento · Informe con IA | Como en la beta; límite de uso por IP en el borde | Worker → Anthropic, o Claude en la UE vía Bedrock o Vertex (A9; P-018) | Como en la beta. Nada solo con retención cero de Anthropic o con «none» en Bedrock [no verificado] | Como en la beta, con EIPD previa (A1, A12) |
| Lanzamiento · Donaciones económicas | Identidad, contacto, importe y medio de pago | Pasarela de pago, encargada o responsable por su cuenta; la elige Guille (D-021) | Plazos fiscales y contables [no verificado] | Art. 6.1.b y 6.1.c (A30) |
| **Donación de datos (después, D-015)** | Respuestas cerradas con ruido en el dispositivo; contexto en tramos | Relé de otra entidad que retira la IP → pasarela y cola en Cloudflare (E) | Registros individuales con ruido, cifrados en la cola hasta 120 días antes de agregarse en lotes de 11, más 30 días de historial del almacén; después, solo agregados (spec/datos-publicos.md §6.1) | Art. 9.2.a sujeto al 9.1 LOPDGDD, o anonimato (A23). Hasta entonces, datos sintéticos |

**Beta, a título personal (D-004, D-016).** Guille es responsable del tratamiento y proveedor del sistema de IA (art. 3.3 RIA), y responde con su patrimonio. No vale la excepción doméstica (art. 2.2.c RGPD): hay terceros y prepara un servicio público (análisis propio). Aviso legal de la LSSI: probablemente innecesario (A16). La información del art. 13 RGPD, con su identidad y contacto, y el registro de actividades (art. 30.5) son obligatorios. Firma a su nombre los contratos de Cloudflare y Anthropic, con su OK en «Autorizaciones».

**Lanzamiento, con la asociación (D-004).** Es responsable desde el acta fundacional (art. 5.2 LO 1/2002); sin inscribir, los promotores responden personal y solidariamente (art. 10.4). Antes del 1-mar: contratos, clave y dominio a su nombre; aviso legal (denominación, NIF, domicilio, registro, correo); privacidad por capas (art. 11 LOPDGDD); avisos de IA; EIPD y decisión sobre el delegado de protección de datos (A12, A13).

**Donación.** Solo con dictamen escrito (D-015); requisitos en el dictamen L3 (apartado 4).

## 3. Checklist por norma

Estado: **Cumplido en diseño**, **Pendiente** o **Bloqueante** (con la etapa que bloquea).

### 3.1 RGPD

| ID | Qué dice | Fuente | Qué hemos diseñado | Estado | A |
| --- | --- | --- | --- | --- | --- |
| RG1 | Prohibido tratar opiniones políticas salvo excepción, como el consentimiento explícito (art. 9.1 y 9.2.a). Para el TJUE, las opiniones están ligadas por naturaleza a la persona (SRB, ap. 58) | [FL1], [FL5] | Enviar respuestas a la API es tratar datos del art. 9: solo con consentimiento explícito; la IA no ve partidos | Bloqueante (beta) | A1, A2 |
| RG2 | Consentimiento libre, específico, informado e inequívoco; retirarlo, tan fácil como darlo; el servicio no puede depender de él (arts. 4.11, 7.3 y 7.4) | [FL1] | Pantalla propia antes del primer uso; «Redactar mi informe» y «Seguir sin IA» con el mismo peso; sin IA, plantillas (D-013) | Cumplido en diseño; textos pendientes | A5 |
| RG3 | Minimización y protección por defecto (arts. 5.1.c y 25.2) | [FL1], [FL40] | A Anthropic no llegan IP, correo ni identificadores. Requisito: el Worker de IA, fuera de Access y con otro control para los testers (p. ej., un token de sesión breve y sin identidad que emite la página protegida), para que no reciba el correo. Por decidir: texto libre y posición por eje | Pendiente | A6 |
| RG4 | Limitación del plazo de conservación (art. 5.1.e) | [FL1], [FL26], [FL27], [FL36], [FL37] | Workers: registran por defecto (3 días gratis, 7 de pago); fijar `observability.enabled = false`, sin `console.log` de contenido, Logpush ni Tail Workers. Anthropic: hasta 30 días (2 años si marca abuso); retención cero solo por acuerdo con ventas, no en Fable ni Mythos (Opus 5.5 sí). Sin lotes, archivos, hilos ni datos personales en esquemas JSON. producto-v2 §5 y §7 ya lo recogen; que Claude en la UE no conserve nada depende de la retención «none» de Bedrock para el modelo elegido [no verificado] | Pendiente | A10 |
| RG5 | El encargado se rige por un contrato (art. 28.3) | [FL1], [FL23], [FL24], [FL35] | Cloudflare: DPA v6.4 (3-abr-2026), parte del contrato principal. Anthropic: DPA (24-feb-2025) incorporado a las Commercial Terms (17-jun-2025); en el EEE contrata Anthropic Ireland | Pendiente | A7 |
| RG6 | Transferencias con adecuación (art. 45) o cláusulas tipo (art. 46.2.c) | [FL1], [FL25], [FL28], [FL31]–[FL35], [FL42]–[FL46] | Cloudflare: en el Marco UE-EE. UU., con cláusulas tipo de respaldo; todo en la UE, solo en Enterprise. Anthropic: cláusulas tipo; fuera de la lista del Marco según fuente secundaria [no verificado en la lista oficial]; inferencia «global» o «us»; reposo en EE. UU. Recurso Latombe pendiente (C-703/25 P). Alternativa UE: Bedrock, perfil `eu.anthropic.claude-opus-5-5` desde España (destinos solo en la UE; Anthropic sin acceso; retención «none» [no verificado]), o Vertex `eu` (+10 %; modelos [no verificado]). Decide Guille con el abogado (P-018) | Pendiente | A8, A9, A11 |
| RG7 | Información por capas (art. 13; art. 11 LOPDGDD) y registro de actividades, obligatorio con categorías especiales (art. 30.5; art. 31 LOPDGDD) | [FL1], [FL2], [FL23] | Aviso con transferencias y plazos reales, más el que exige Anthropic: comprobar las afirmaciones de hecho de la IA (Commercial Terms, D.3). Registro desde la beta | Pendiente | — |
| RG8 | EIPD si es probable un alto riesgo, sobre todo con nuevas tecnologías (art. 35.1). Con dos o más criterios de la lista de la AEPD, «en la mayoría de los casos» | [FL1], [FL8] | El informe con IA reúne los criterios 4 (categorías especiales) y 10 (nuevas tecnologías), y quizá el 1 (valoración de personas). EIPD propia, distinta de la de la donación | Bloqueante (lanzamiento); pendiente (beta) | A12 |
| RG9 | Delegado de protección de datos obligatorio si la actividad principal trata a gran escala categorías especiales (art. 37.1.c) | [FL1] | Depende del volumen de informes | Pendiente | A13 |
| RG10 | Seguridad (art. 32) | [FL1] | Clave como secreto del Worker; Access en la beta; tope de gasto; TLS; sin registros; límite de uso | Cumplido en diseño | — |
| RG11 | ¿Trata datos el promotor si el cálculo ocurre solo en el navegador? | [FL1] | Resultados solo en el dispositivo, sin cuenta | Pendiente | A3 |
| RG12 | Donación: la IP es dato personal (Breyer); la identificabilidad se valora al recoger y desde el responsable (SRB, ap. 111); basta una atribución probable (Lindenapotheke, ap. 90) | [FL5]–[FL7] | Relé que retira la IP, ruido local, cola cifrada hasta 120 días, agregación en lotes de 11 y umbrales (spec/datos-publicos.md). Envenenamiento: la prueba de trabajo apenas frena el código nativo; en estudio, fichas anónimas de la entidad del relé con límite por cliente (tipo Privacy Pass) | Bloqueante (donación) | A23, A24, A29 |

### 3.2 LOPDGDD

| ID | Qué dice | Fuente | Qué hemos diseñado | Estado | A |
| --- | --- | --- | --- | --- | --- |
| LO1 | El consentimiento no basta si la «finalidad principal» es «identificar su ideología», «a fin de evitar situaciones discriminatorias» (art. 9.1). Para la AEPD, ideología incluye la postura ante debates sociales («Gigaencuesta», 200.000 €) | [FL2], [FL3], [FL4] | El informe lo pide la persona, solo para ella, sin cuenta y sin que lo guardemos; la IA no pone etiquetas ideológicas ni nombra partidos | Bloqueante (beta y lanzamiento) | A1, A2 |
| LO2 | Un menor consiente desde los 14 años (art. 7.1) | [FL2], [FL30] | IA y donación solo para quien declare 18 años o más. Con menores, Anthropic exige verificar la edad, moderar y avisar | Pendiente | A14 |
| LO3 | Anulado el art. 58 bis.1 LOREG, que dejaba a los partidos recopilar opiniones políticas (STC 76/2019) | [FL9] | Ningún dato llega a partidos, ni agregado | Cumplido en diseño | — |

**Análisis propio de LO1.** A favor de que no es «identificar»: no guardamos nada ni podemos vincular el informe a nadie; cada cual recibe el texto que pide. En contra: la AEPD lee «ideología» en sentido amplio y el informe describe justo el pensamiento político; además, si el Worker quedara detrás de Access, la petición llevaría el correo del tester (por eso es requisito sacarlo, RG3). Planes B si el dictamen es negativo: (a) solo plantillas (D-013); (b) IA en el dispositivo, de menor calidad; (c) «Llévatelo a tu asistente»: la web exporta un texto con las mismas salvaguardas (sin partidos, sin consejo de voto, sin hablar como votante) y un aviso, revisado por el panel, y la persona lo usa en su propia cuenta de IA, sin pasar por nosotros.

### 3.3 LOREG y Junta Electoral Central

| ID | Qué dice | Fuente | Qué hemos diseñado | Estado | A |
| --- | --- | --- | --- | --- | --- |
| EL1 | Desde la convocatoria rige el régimen de encuestas: ficha técnica, prohibición de publicar sondeos los cinco días previos y multa de 3.000 a 30.000 € (arts. 69 y 153.2) | [FL10] | Sin datos reales hasta el dictamen (D-015); congelación del 18 al 23-may-2027 según spec/datos-publicos.md §9 (D-002) | Cumplido en diseño | A19 |
| EL2 | Es sondeo el estudio sobre el apoyo a candidaturas, también en paneles web o disfrazado (Acuerdo 93/2022); es lícito si nada averigua el voto ni estima resultados (Acuerdo 116/2026) | [FL11], [FL12] | No se recoge el voto; nada agregado por partido ni ningún «más cercano a X» agregado. Riesgo: las medias por eje de un grupo, en la misma escala que las posiciones de los partidos, permiten calcular una afinidad agregada | Pendiente | A19 |
| EL3 | Desde la convocatoria, ninguna otra persona jurídica puede hacer campaña, sin perjuicio del art. 20 CE (art. 50.5) | [FL10] | En mayo, comparación solo con candidaturas estatales y aviso (D-008); la IA no habla del voto. Falta el plan para una posible repetición de las generales | Pendiente | A20, A28 |
| EL4 | No hemos encontrado resoluciones de la AEPD ni de la JEC sobre aplicaciones de orientación de voto (búsqueda del 1-dic-2026) | Investigación (aepd.es y juntaelectoralcentral.es) | Valorar consultas previas | Pendiente | A21 |

### 3.4 Reglamento de IA

| ID | Qué dice | Fuente | Qué hemos diseñado | Estado | A |
| --- | --- | --- | --- | --- | --- |
| IA1 | No es IA el emparejamiento «rule-based or purely statistical» sin funciones adaptativas ni inferenciales (borrador de directrices, nota 112) | [FL18] | Motor determinista, público y versionado; la IA nunca toca la comparación (D-013) | Cumplido en diseño | A17 |
| IA2 | Anexo III 8(b), desde el 2-dic-2027: solo si la finalidad prevista es influir en el voto. Fuera, los sistemas de uso general con salvaguardas, como el que contesta que no puede aconsejar el voto (ap. 437). Cuenta cómo se anuncia (ap. 441). Los sistemas divididos se evalúan como un todo (ap. 75), salvo componentes separables (ap. 76) | [FL16]–[FL18] | La IA no ve partidos y se niega a aconsejar el voto; finalidad: entenderse y entender al otro; módulo separado; nunca se anuncia como ayuda para votar. No es de uso general: el ap. 437 vale solo por analogía | Pendiente (riesgo del ap. 75) | A17 |
| IA3 | Es proveedor quien pone en servicio con su nombre un sistema que integra un modelo de otro, aunque sea gratis (art. 3.3 y 3.68). Las pruebas en condiciones reales no están excluidas (art. 2.8) | [FL19] | Guille (beta) y la asociación (lanzamiento) son proveedores del sistema de informes | Informativo | A18 |
| IA4 | Avisar de que se interactúa con una IA, como tarde en la primera exposición y de forma accesible (art. 50.1 y 50.5) | [FL19] | Aviso antes de pedir el informe y marca visible en cada bloque (D-013) | Cumplido en diseño | — |
| IA5 | Marcar el texto generado en formato legible por máquina (art. 50.2). Aplica desde el 2-ago-2026; la prórroga al 2-dic-2026 solo cubre sistemas comercializados antes del 2-ago-2026 | [FL19]–[FL22] | Falta la marca técnica (metadatos en la página y en las exportaciones), según el Código de buenas prácticas (10-jun-2026) y las directrices del art. 50 (20-jul-2026) [texto no leído] | Pendiente | A18 |
| IA6 | Etiquetar el texto publicado para informar al público, salvo revisión humana con responsabilidad editorial (art. 50.4) | [FL19] | Los informes son privados y se etiquetan igual; textos fijos de la web, con revisión humana | Cumplido en diseño | — |
| IA7 | Política de uso de Anthropic (12-nov-2026): prohíbe desinformación electoral, suplantar candidaturas y desalentar el voto; exige avisar de que se habla con una IA | [FL29] | Neutralidad simétrica y aviso de IA | Cumplido en diseño | — |
| IA8 | Proyecto de ley orgánica española de IA, con la AESIA como autoridad (BOCG, 12-jun-2026) | [FL57] | Probablemente decayó con la disolución de las Cortes [no verificado] | Informativo | — |

### 3.5 LSSI y cookies

| ID | Qué dice | Fuente | Qué hemos diseñado | Estado | A |
| --- | --- | --- | --- | --- | --- |
| LS1 | Un servicio gratuito solo es de la sociedad de la información si es actividad económica para el prestador (anexo, letra a); igual en la guía de cookies | [FL47], [FL48] | Beta privada y gratuita: probablemente fuera. Asociación que pide donaciones: dudoso | Pendiente | A16 |
| LS2 | Identificación del prestador (art. 10); en todo caso, identidad del responsable (art. 13 RGPD) | [FL47], [FL1] | Aviso legal de la asociación | Pendiente (lanzamiento) | A16 |
| LS3 | Exento lo estrictamente necesario para un servicio solicitado (art. 22.2). El JavaScript que ordena al terminal enviar información es acceso (CEPD 2/2023, ap. 33 y 53) | [FL47], [FL49] | Respuestas en almacenamiento local, exento; el envío a la IA lo pide la persona con su clic | Cumplido en diseño | A15 |
| LS4 | Cloudflare declara estrictamente necesarias sus cookies de bots y de límites de uso; Access usa una cookie de autenticación | [FL40], [FL41] | Solo las imprescindibles, listadas en la política de cookies | Pendiente | A15 |
| LS5 | Medición de audiencia exenta si solo da estadísticas anónimas, sin cesiones (guía de la AEPD, enero de 2024) | [FL50] | Sin analítica ni balizas. Cualquier contador espera a que Guille decida P-017 | Pendiente | — |

### 3.6 Reglamento (UE) 2024/900 de publicidad política

| ID | Qué dice | Fuente | Qué hemos diseñado | Estado | A |
| --- | --- | --- | --- | --- | --- |
| PP1 | Publicidad política: mensaje, normalmente remunerado, de un actor político o que influye en el voto «y esté diseñada para ello» (art. 3.2); lo no diseñado para influir no lo es (C/2025/5514) | [FL51] | Herramienta gratuita, sin anuncios, de quien no es actor político | Cumplido en diseño | — |
| PP2 | Un anuncio pagado en campaña puede serlo. Desde octubre de 2025, Meta no admite en la UE anuncios políticos, electorales ni de temas sociales, y Google, los políticos | [FL51], [FL52] | Difusión orgánica; ningún anuncio en campaña | Cumplido en diseño | A22 |
| PP3 | Prohibido segmentar con categorías especiales (art. 18) | [FL51] | Sin segmentación por perfil | Cumplido en diseño | — |

### 3.7 Forma jurídica y donaciones económicas

| ID | Qué dice | Fuente | Qué hemos diseñado | Estado | A |
| --- | --- | --- | --- | --- | --- |
| FJ1 | Asociación de tres o más personas, con personalidad desde el acta (art. 5); inscripción a efectos de publicidad, resuelta en tres meses con silencio positivo; sin inscribir, los promotores responden personal y solidariamente (arts. 10 y 30.1) | [FL53] | Constituirla en diciembre; la inscripción puede llegar después del 1-mar | Bloqueante (lanzamiento) | A25 |
| FJ2 | Quien contrata con los encargados debe ser el responsable | [FL23], [FL35] | Contratos, clave de API y dominio a nombre de la asociación | Pendiente | A7, A25 |
| FJ3 | Solo desgravan las donaciones a fundaciones y asociaciones de utilidad pública, que exige dos años de funcionamiento | [FL53], [FL54] | Decir que al principio no desgravan | Informativo | A25 |
| FJ4 | Las donaciones económicas tratan datos de donantes y de pago | — | Pasarela por elegir (decisión de Guille, D-021); ningún dato de pago en nuestros servidores; financiadores publicados sin exponer a particulares sin su consentimiento | Pendiente | A30 |

### 3.8 Accesibilidad

| ID | Qué dice | Fuente | Qué hemos diseñado | Estado | A |
| --- | --- | --- | --- | --- | --- |
| AC1 | La Ley 11/2023 exime a las microempresas; el RD 1112/2018 cubre el sector público y las webs con financiación pública | [FL55] | WCAG 2.2 AA como buena práctica (brief de diseño) | Cumplido en diseño | A27 |
| AC2 | El RD 707/2026 de accesibilidad cognitiva (en vigor el 2-ene-2027) alcanza a los prestadores de servicios de la sociedad de la información (art. 6.1) | [FL56] | Lectura fácil; depende de LS1 | Pendiente | A16, A27 |

### 3.9 Propiedad intelectual y reutilización

La empatía del lanzamiento usa datos del CIS y de More in Common (D-012); las fichas citan programas; la ponderación y el contexto, datos del INE.

| ID | Qué dice | Fuente | Qué hemos diseñado | Estado | A |
| --- | --- | --- | --- | --- | --- |
| PI1 | CIS: reutilización libre, también comercial, citándolo como fuente; prohibido desnaturalizar la información o sugerir que el CIS participa o patrocina; hay que conservar la fecha de actualización (Ley 37/2007 y RD 1495/2011) | [FL58] | Cita al CIS como fuente, con el modelo de su aviso legal, el estudio y la fecha; sin logotipos; método publicado | Cumplido en diseño | — |
| PI2 | INE: licencia CC BY 4.0 salvo indicación (el pie de la página menciona CC BY-SA 4.0 [no verificado cuál prevalece]). Cita «Fuente: Sitio web del INE: www.ine.es» o, si hay tratamiento, «Elaboración propia con datos extraídos del sitio web del INE: www.ine.es»; fecha de actualización; sin sugerir patrocinio; solo datos de origen INE | [FL59] | Esa cita en la ponderación, el contexto y el método | Cumplido en diseño | — |
| PI3 | More in Common: el Atlas 2025 no indica licencia y ofrece descargar los microdatos [no verificado: condiciones de esa descarga y aviso legal de su web]. Sin licencia rigen los derechos de autor; extraer una parte sustancial de una base de datos protegida exige autorización (art. 133 TRLPI) | [FL60], [FL61] | Cifras sueltas, citadas. Gráficos, tablas completas, microdatos y citas literales, solo con permiso escrito | Bloqueante (lanzamiento: empatía, D-012) | A32 |
| PI4 | Programas electorales: son obras de cada partido, no textos oficiales excluidos (art. 13 TRLPI). Caben fragmentos a título de cita o para su análisis, con fuente y autor, «con fines docentes o de investigación» y en la medida justificada (art. 32.1) | [FL61] | Fichas con fragmentos breves entre comillas y enlace al original; sin alojar los PDF (el manual ya los cita por URL) | Pendiente | A31 |

**Qué pedir y a quién.** Lo pide Guille; enviar correos necesita su OK.
- **More in Common España:** permiso escrito para usar en la web datos agregados, microdatos y citas breves del Atlas 2025 y de otros estudios, con la forma de cita y sin que parezca que patrocinan la web. Contacto del Atlas: hola@moreincommon.com. Pedirlo en diciembre, porque la empatía va en el lanzamiento.
- **CIS e INE:** no hace falta permiso; basta cumplir sus condiciones.
- **Partidos:** no hace falta permiso si el abogado confirma A31; si no, se resume con palabras propias y se enlaza el original.

## 4. Lo que el abogado debe dictaminar antes de cada etapa

### Dictamen L1 (beta) · antes del 8-ene-2027

1. Si el informe con IA es lícito con consentimiento explícito pese al art. 9.1 LOPDGDD, y si no, qué plan B (A1, A2).
2. IA por API para testers: contratos, transferencia a EE. UU., `inference_geo` y si la retención cero es condición (A7, A8, A10).
3. Condiciones de la beta, aviso a testers por capas, consentimiento separado para la IA y avisos de IA y de inexactitud (A4, A5).
4. Qué datos van a la IA, texto libre incluido, y el control de testers del Worker de IA fuera de Access (A6).
5. EIPD breve y registro de actividades, o por qué no hacen falta (A12).
6. Edad mínima y responsabilidad de Guille como persona física (A14, A26).

Propuesta por defecto, a decidir por Guille (P-019): si el 8-ene no hay dictamen, la beta empieza con plantillas y la IA se activa cuando llegue.

### Dictamen L2 (lanzamiento) · antes del 12-feb-2027

1. Aviso legal, privacidad por capas, cookies y avisos de IA (A15, A16).
2. Base del informe con IA a escala pública, EIPD y delegado de protección de datos (A1, A12, A13).
3. API de Anthropic con cláusulas tipo o Claude en la UE (A8, A9, A11; P-018).
4. Fuera del anexo III 8(b) y marca legible por máquina (A17, A18).
5. Periodo electoral: mayo de 2027 y una posible repetición de las generales (A19, A20, A28).
6. Difusión sin publicidad política (A22).
7. Asociación, donaciones económicas y pasarela (A25, A30).
8. Reutilización: permiso de More in Common y cita de programas (A31, A32).
9. Archivo de candidatos del repo, antes de hacerlo público (A33).

### Dictamen L3 (donación) · sin fecha; dictamen escrito (D-015)

1. Si lo recibido es anónimo para nosotros, también mientras espera en la cola, y cómo se aplica el art. 9.1 LOPDGDD (A23).
2. Retirada del consentimiento sin registros individuales (A24).
3. Envenenamiento y fichas anónimas de la entidad del relé (A29).
4. EIPD de la donación; consulta previa a la AEPD (art. 36 RGPD) si queda riesgo alto, y consulta a la JEC (A21).
5. Edad mínima (A14).

## 5. Preguntas para el abogado

Preguntas nuevas del paquete de la beta (C-111): **PB1 a PB10**, en `legal/beta/README.md`. Entre ellas, cómo demostrar el consentimiento (art. 7.1 RGPD) sin guardar nada en el servidor.

**Base jurídica y finalidad**

- **A1.** ¿Es «identificar la ideología» la finalidad principal del informe con IA (art. 9.1 LOPDGDD)? Lo pide la persona, solo para ella, sin cuenta y sin que lo guardemos; la IA no ve partidos. ¿Cambia si recibe solo respuestas a casos y no la posición por eje?
- **A2.** Si el consentimiento no basta, ¿hay otra base del art. 9.2 RGPD? ¿Son lícitos los planes B del apartado 3.2, incluido el texto exportable con salvaguardas?
- **A3.** ¿Somos responsables de lo que se calcula solo en el navegador?
- **A4.** Beta: ¿qué base para el correo de los testers, los registros de Access y los comentarios? ¿Qué condiciones mínimas debe aceptar cada tester?
- **A5.** ¿Basta un consentimiento explícito para la IA la primera vez, o hay que pedirlo en cada informe? ¿Cómo se retira?
- **A6.** ¿Qué podemos enviar a la IA: opciones, posición por eje, texto libre, contexto personal? Con texto libre, ¿qué salvaguardas? ¿Basta sacar el Worker de Access y controlar a los testers con un token sin identidad?

**Encargados y transferencias**

- **A7.** ¿Bastan los DPA de Anthropic y de Cloudflare como contratos del art. 28? ¿Puede aceptar Guille, persona física sin ánimo de lucro, unas Commercial Terms que excluyen el uso de consumo? ¿Cómo pasan a la asociación?
- **A8.** Anthropic usa cláusulas tipo y, según una fuente secundaria, no figura en el Marco [no verificado en la lista oficial]: ¿hace falta evaluar la transferencia? ¿Fijamos `inference_geo: "us"` (destino conocido, precio ×1,1) o vale `global` (cualquier país)?
- **A9.** ¿Recomienda Claude en la UE para el lanzamiento: Bedrock desde España, con retención «none» si el modelo la admite [no verificado], o Vertex `eu`? ¿Cuánto pesa que AWS y Google sean de EE. UU.?
- **A10.** Sin retención cero, Anthropic guarda hasta 30 días, y 2 años si marca la conversación. ¿Basta con informarlo o la retención cero es condición? ¿Y si no la ofrecen a una asociación pequeña?
- **A11.** Si el TJUE anula el Marco en el caso Latombe, ¿qué plan para Cloudflare?

**Evaluaciones, figuras y cookies**

- **A12.** ¿Hace falta EIPD del informe con IA ya en la beta? ¿Basta una versión breve?
- **A13.** ¿Hace falta delegado de protección de datos si el informe con IA llega a gran escala?
- **A14.** ¿Qué edad mínima para la IA, la donación y la web? ¿Basta declararla?
- **A15.** ¿Necesitan consentimiento las cookies de Cloudflare (Access, bots, límites)? ¿Vale un solo clic como consentimiento RGPD y ePrivacy?
- **A16.** ¿Aplica la LSSI, con el aviso legal del art. 10 y el RD 707/2026, si la asociación pide donaciones?

**Reglamento de IA**

- **A17.** ¿Queda fuera del anexo III 8(b) una IA que redacta informes sin ver partidos y se niega a aconsejar el voto, dentro de una web que compara con partidos por reglas fijas? ¿Se evaluaría todo como un solo sistema (ap. 75)? ¿Es IA un cálculo de distancias con pesos?
- **A18.** ¿Somos proveedores obligados al marcado del art. 50.2? ¿Qué técnica basta para texto?

**Electoral y publicidad**

- **A19.** ¿Sería sondeo un agregado de «Lo que piensa España» sin partidos ni voto? ¿Y un mapa agregado de usuarios junto a los partidos? Con las medias por eje de un grupo (edad, zona, estudios) y las posiciones de los partidos en la misma escala, cualquiera podría calcular una afinidad agregada por partido: ¿basta con publicar por grupo solo repartos por caso?
- **A20.** ¿Es campaña de una persona jurídica (art. 50.5 LOREG) la comparación individual con partidos estatales en mayo de 2027, jornada de reflexión incluida? ¿Qué avisos o pausas recomienda?
- **A21.** ¿Conviene consultar a la JEC (publicaciones en periodo electoral) y a la AEPD (donación) antes de abrir la donación?
- **A22.** ¿Es publicidad política un anuncio pagado de la web, en campaña o fuera de ella?
- **A28.** Si se repiten las generales, lo más pronto a finales de abril o en mayo de 2027, ¿qué hacemos con la comparación durante esa campaña de ocho días y en la veda: mantenerla con aviso o pausarla?

**Donación**

- **A23.** Con relé, ruido y agregación en lotes, ¿es anónimo para nosotros lo recibido (considerando 26; SRB, ap. 77–86), o lo impiden SRB, ap. 111, y Lindenapotheke? ¿Cambia algo que cada registro espere cifrado en la cola hasta 120 días, más 30 de historial? Si es dato personal, ¿su finalidad principal es identificar la ideología?
- **A24.** ¿Cómo se cumple la retirada del art. 7.3 RGPD sin registros individuales?
- **A29.** Envenenamiento: una campaña organizada puede inyectar miles de registros falsos, porque la prueba de trabajo apenas frena el código nativo y el ruido multiplica su peso. ¿Es aceptable que la entidad del relé emita fichas anónimas con límite por cliente (tipo Privacy Pass), si ve quién las pide pero no qué se envía? ¿Cómo se refleja el riesgo en la EIPD y en el aviso del panel?

**Forma jurídica, donaciones económicas y accesibilidad**

- **A25.** ¿Asociación ahora y fundación después? ¿Qué riesgo hay si el 1-mar sigue sin inscribir? ¿Registro nacional o autonómico?
- **A26.** En la beta a título personal, ¿qué responsabilidad asume Guille y cómo se limita?
- **A27.** ¿Qué requisitos de accesibilidad se heredan si se piden subvenciones?
- **A30.** Donaciones económicas: ¿la pasarela es encargada o responsable por su cuenta? ¿Qué datos guardamos y cuánto tiempo? ¿Qué obligaciones tiene la asociación sobre la identidad de los donantes y los certificados? ¿Cómo publicar quién financia sin exponer a particulares?

**Propiedad intelectual y archivo**

- **A31.** ¿Ampara el art. 32.1 TRLPI los fragmentos de programas en las fichas? ¿Encaja nuestra finalidad en los «fines docentes o de investigación»?
- **A32.** ¿Qué permiso pedimos a More in Common (datos, microdatos, gráficos, citas) y cómo debe redactarse? Sin permiso, ¿qué podemos usar de sus estudios?
- **A33.** ¿Bastan el art. 6.1.f y el 14.5.b RGPD para conservar el archivo de candidatos en el repo privado hasta retirarlo? ¿Hay en las fuentes de campaña datos sobre condenas de personas (art. 10 RGPD) [no verificado]?

## 6. Encargo para pedir presupuesto

**Perfil**
- Abogado o despacho con experiencia demostrable en protección de datos (categorías especiales, EIPD, transferencias, IA) y en derecho electoral (LOREG, doctrina de la JEC). Puede ser un equipo de dos. Se valora experiencia en propiedad intelectual.
- Sin vínculos con partidos, campañas ni fundaciones políticas; que declare cualquier conflicto de intereses.
- Disponible en diciembre y enero, y localizable en la campaña de mayo de 2027.

**Documentos que le daremos:** este documento; spec/datos-publicos.md (donación y borrador de EIPD), spec/producto-v2.md y spec/ia.md; coord/DECISIONES.md y la investigación legal; el diagrama de flujos y la configuración de Cloudflare y del Worker; borradores de condiciones de la beta, avisos, consentimientos, aviso legal y estatutos; contratos de Anthropic (Commercial Terms, DPA, política de uso) y de Cloudflare (DPA); condiciones de reutilización del CIS, el INE y More in Common.

**Entregables y plazos**

| Entregable | Contenido | Plazo |
| --- | --- | --- |
| E0 | Reunión inicial y revisión de estatutos (neutralidad, fines, datos) | 23-dic-2026 |
| E1 | Dictamen L1 y textos de la beta | 8-ene-2027 |
| E2 | Dictamen L2, textos legales finales y revisión de la EIPD y del registro | 12-feb-2027 |
| E3 | Respuesta a nuestras correcciones de E2 | 24-feb-2027 |
| E4 | Dictamen L3, escrito, y, si procede, borradores de consulta a la AEPD y a la JEC | A acordar |
| E5 | Bolsa de horas para consultas | Hasta el 31-may-2027 |

**Presupuesto:** precio cerrado por entregable (E0 a E4), tarifa por hora para E5, confidencialidad y quién firma los dictámenes.

**Contratación (propuesta):** pedir presupuestos la semana del 1-dic, elegir antes del 11-dic y empezar la semana del 14-dic. Contacta Guille (D-017); enviar correos necesita su OK.

## 7. Calendario electoral que afecta a la web

| Fecha | Hecho | Efecto en la web | Fuente |
| --- | --- | --- | --- |
| 29-nov-2026 | Generales, ya celebradas | Ninguno | [FL13] |
| 4 al 7-dic-2026 | Escrutinio general | Ninguno | [FL14] |
| 23-dic-2026 | Constitución de las Cortes | Ninguno | [FL13], [FL14] |
| Sin fecha | Si nadie es investido en dos meses desde la primera votación (art. 99.5 CE), el decreto sale al día siguiente y se vota el día 47, con ocho días de campaña (disp. adic. 7.ª LOREG). Con las Cortes constituidas el 23-dic, lo más pronto sería a finales de abril o en mayo de 2027, quizá junto a las municipales | Otra veda de cinco días; plan para la comparación (A28) | [FL62]; fechas [no verificado] |
| 15-ene y 1-mar-2027 | Beta y lanzamiento | — | D-007 |
| 29 y 30-mar-2027 | Decreto y publicación de la convocatoria de municipales (día 55 antes) | Empieza el régimen de encuestas (art. 69) | Cálculo propio (art. 42.3 LOREG) |
| 7 al 21-may-2027 | Campaña | Nada que pueda leerse como campaña (A20) | Cálculo propio |
| 18 al 22-may-2027 | Veda de sondeos | Congelación de todo agregado público del 18 al 23 (spec/datos-publicos.md §9; D-002) | Art. 69.7 LOREG |
| 23-may-2027 | Municipales en toda España. Autonómicas en Asturias, Baleares, Canarias, Cantabria, Castilla-La Mancha, Comunitat Valenciana, La Rioja, Madrid, Murcia y Navarra, más Ceuta y Melilla | Comparación con candidaturas estatales y aviso (D-008) | [FL15] (municipales). Autonómicas [no verificado] hasta los decretos |

No votan en mayo Aragón y Extremadura (adelantaron) ni Castilla y León (ciclo propio) [no verificado].

## 8. Fuentes

Todas consultadas el 1-dic-2026. Entre paréntesis, la fecha del documento cuando consta.

- [FL1] RGPD: https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807
- [FL2] LOPDGDD (consolidada a 27-dic-2025): https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673
- [FL3] AEPD, informe 2018-0181: https://www.aepd.es/sites/default/files/2019-12/2018-0181-tratamiento-datos-opiniones-politicas-por-partidos-polticos.pdf
- [FL4] AEPD, «Gigaencuesta», RR/00002/2016: https://www.aepd.es/documento/reposicion-ps-00235-2015.pdf
- [FL5] TJUE, SRB, C-413/23 P (4-sep-2025): https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:62023CJ0413
- [FL6] TJUE, Breyer, C-582/14 (19-oct-2016): https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:62014CJ0582
- [FL7] TJUE, Lindenapotheke, C-21/23 (4-oct-2024): https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:62023CJ0021
- [FL8] AEPD, lista de tratamientos que requieren EIPD: https://www.aepd.es/documento/listas-dpia-es-35-4.pdf
- [FL9] STC 76/2019: https://hj.tribunalconstitucional.es/es/Resolucion/Show/25942
- [FL10] LOREG (actualizada el 2-jul-2026): https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672
- [FL11] JEC, Acuerdo 93/2022: https://www.juntaelectoralcentral.es/cs/jec/doctrina/buscadorresult?esinstruccion=false&idacuerdoinstruccion=80423&sPag=99&template=Doctrina/JEC_Detalle&total=14027
- [FL12] JEC, Acuerdo 116/2026: https://www.juntaelectoralcentral.es/cs/jec/doctrina/acuerdos?anyosesion=2026&idacuerdoinstruccion=149155&idsesion=1108&template=Doctrina%2FJEC_Detalle
- [FL13] Real Decreto 806/2026: https://www.boe.es/buscar/doc.php?id=BOE-A-2026-20742
- [FL14] La Moncloa, guía del 29N (27-nov-2026): https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/interior/paginas/guia-dudas-elecciones-generales-29n.aspx
- [FL15] INE, «Elecciones municipales de 23 de mayo de 2027» (30-sep-2026): https://ine.es/dyngs/Prensa/EM2027CEREUE.htm
- [FL16] Reglamento (UE) 2024/1689 de IA: https://www.boe.es/buscar/doc.php?id=DOUE-L-2024-81079
- [FL17] Reglamento (UE) 2026/1744, ómnibus de IA: https://www.boe.es/buscar/doc.php?id=DOUE-L-2026-81147
- [FL18] Comisión, borrador de directrices de alto riesgo (19-may-2026); leídos los ap. 75, 76 y 435–447 y la nota 112: https://digital-strategy.ec.europa.eu/en/library/draft-commission-guidelines-classification-high-risk-ai-systems y https://ec.europa.eu/newsroom/dae/redirection/document/128561
- [FL19] AI Act Service Desk, arts. 2, 3 y 50 (consolidado a 27-jul-2026): https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 (y /article-2, /article-3)
- [FL20] Comisión, Código de buenas prácticas de marcado y etiquetado (10-jun-2026): https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content
- [FL21] Comisión, directrices del art. 50 (20-jul-2026; DOUE C/2026/6005) [texto no leído]: https://digital-strategy.ec.europa.eu/en/library/guidelines-transparency-obligations-providers-and-deployers-ai-systems
- [FL22] Goodwin, secundaria, prórroga del art. 50.2 (3-ago-2026): https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force
- [FL23] Anthropic, Commercial Terms (17-jun-2025): https://www.anthropic.com/legal/commercial-terms
- [FL24] Anthropic, DPA (24-feb-2025): https://www.anthropic.com/legal/data-processing-addendum
- [FL25] Anthropic, Privacy Policy (10-sep-2026): https://www.anthropic.com/legal/privacy
- [FL26] Anthropic, API and data retention: https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
- [FL27] Anthropic, conservación de datos comerciales (1-jul-2026): https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data
- [FL28] Anthropic, Data residency: https://platform.claude.com/docs/en/manage-claude/data-residency
- [FL29] Anthropic, Usage Policy (12-nov-2026): https://www.anthropic.com/legal/aup
- [FL30] Anthropic, guía para organizaciones con menores (16-mar-2026): https://support.claude.com/en/articles/9307344-responsible-use-of-anthropic-s-models-guidelines-for-organizations-serving-minors
- [FL31] Sonomos, secundaria: Anthropic fuera de la lista del Marco (18-nov-2026): https://sonomos.ai/blog/anthropic-openai-google-dpf-sccs-2026/
- [FL32] Decisión de Ejecución (UE) 2023/1795, Marco UE-EE. UU. (referencia por búsqueda, no abierta): https://www.boe.es/doue/2023/231/L00118-00229.pdf
- [FL33] Recurso Latombe, C-703/25 P, contra la sentencia T-553/23 de 3-sep-2025 (página no legible; datos de [FL31]): https://eur-lex.europa.eu/eli/C/2025/6610/oj
- [FL34] Cloudflare, Privacy Policy (4-nov-2025): https://www.cloudflare.com/privacypolicy/
- [FL35] Cloudflare, Customer DPA v6.4 (3-abr-2026): https://www.cloudflare.com/cloudflare-customer-dpa/
- [FL36] Cloudflare, Workers Logs: https://developers.cloudflare.com/workers/observability/logs/workers-logs/
- [FL37] Cloudflare, configuración de Wrangler: https://developers.cloudflare.com/workers/wrangler/configuration/
- [FL38] Cloudflare One, conservación de registros (15-oct-2026) y plan gratuito de 50 usuarios: https://developers.cloudflare.com/cloudflare-one/insights/logs/ y https://www.cloudflare.com/plans/sase-zero-trust.md
- [FL39] Cloudflare, registros de autenticación de Access (1-may-2026): https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/access-authentication-logs/
- [FL40] Cloudflare, token de aplicación de Access (17-nov-2026): https://developers.cloudflare.com/cloudflare-one/identity/authorization-cookie/application-token/
- [FL41] Cloudflare, cookies (10-nov-2026): https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/
- [FL42] Cloudflare, Data Localization Suite: https://developers.cloudflare.com/data-localization/metadata-boundary/faq/
- [FL43] Anthropic, Claude in Amazon Bedrock: https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock
- [FL44] AWS, ficha de Claude Opus 5.5 en Bedrock (lanzado el 22-sep-2026): https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-opus-5-5.html
- [FL45] AWS, conservación de datos en Bedrock: https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html
- [FL46] Anthropic, Claude en Google Cloud (Google managed): https://platform.claude.com/docs/en/build-with-claude/claude-on-vertex-ai
- [FL47] LSSI (actualizada el 23-ene-2025): https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758
- [FL48] AEPD, guía de cookies (mayo de 2024): https://www.aepd.es/guias/guia-cookies.pdf
- [FL49] CEPD, Directrices 2/2023, v2.0 (7-oct-2024): https://www.edpb.europa.eu/system/files/2025-02/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_es.pdf
- [FL50] AEPD, guía de medición de audiencia (enero de 2024): https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf
- [FL51] Reglamento (UE) 2024/900 y orientaciones C/2025/5514: https://www.boe.es/doue/2024/900/L00001-00044.pdf y https://www.boe.es/doue/2025/5514/Z00001-00036.pdf
- [FL52] Meta (jul-2025, actualizado en oct-2025) y Google (14-nov-2024), por búsqueda: https://about.fb.com/news/2025/07/ending-political-electoral-and-social-issue-advertising-in-the-eu/ y https://blog.google/company-news/inside-google/around-the-globe/google-europe/political-advertising-in-eu/
- [FL53] LO 1/2002, de Asociaciones (consolidada a 28-jun-2025): https://www.boe.es/buscar/act.php?id=BOE-A-2002-5852
- [FL54] Ley 49/2002, de mecenazgo: https://www.boe.es/buscar/act.php?id=BOE-A-2002-25039
- [FL55] Ley 11/2023 y RD 1112/2018: https://www.boe.es/buscar/act.php?id=BOE-A-2023-11022 y https://www.boe.es/buscar/act.php?id=BOE-A-2018-12699
- [FL56] RD 707/2026: https://www.boe.es/buscar/doc.php?id=BOE-A-2026-18509
- [FL57] Proyecto de LO de IA, BOCG 15-A-97-1 (12-jun-2026), por búsqueda: https://www.congreso.es/public_oficiales/L15/CONG/BOCG/A/BOCG-15-A-97-1.PDF
- [FL58] CIS, aviso legal y condiciones de reutilización (sin fecha en la página): https://www.cis.es/aviso-legal y https://www.cis.es/en/conditions-reusing-cis-data
- [FL59] INE, aviso legal (sin fecha en la página): https://ine.es/dyngs/AYU/es/index.htm?cid=125
- [FL60] More in Common España, «Atlas de la polarización en España 2025» (diciembre de 2025; sin licencia en el PDF): https://www.moreincommon.com/media/fiiclx3k/atlas-de-la-polarizacio-n-2025-more-in-common-espan-a.pdf
- [FL61] Ley de Propiedad Intelectual, texto refundido (RDL 1/1996), arts. 13, 32, 33 y 133: https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930
- [FL62] LO 2/2016, que añade la disposición adicional séptima a la LOREG (BOE de 1-nov-2016): https://www.boe.es/eli/es/lo/2016/10/31/2

## Choques con DECISIONES.md

1. **D-016, «no se guardan».** Nosotros no guardamos nada, pero sin acuerdo de retención cero Anthropic conserva entradas y salidas hasta 30 días, y 2 años si las marca. La frase solo es cierta con ese acuerdo, que se pide a ventas y no está garantizado, o con «none» en Bedrock [no verificado]; si no, el aviso debe decir lo que pasa de verdad (A10). Precisión propuesta en P-021.
2. **D-019, Workers «sin registros».** Es posible, pero no viene por defecto: los Workers nuevos registran. Y en la beta, Access registra correo e IP de cada tester durante 24 h; no consta que pueda desactivarse [no verificado]. Precisión propuesta en P-021.
3. **D-013 y D-016, IA por API para terceros.** Si el abogado entiende que el informe sirve para «identificar la ideología» (art. 9.1 LOPDGDD), el consentimiento no basta y el diseño actual no es viable. Quedarían los planes B del apartado 3.2.
4. **D-013, aviso visible del art. 50.** No basta: el art. 50.2 exige además una marca legible por máquina. Es un añadido, no un cambio de decisión. Precisión propuesta en P-021.
5. **D-004 y D-007, asociación antes del 1-mar.** La inscripción puede tardar tres meses. Con el acta en diciembre, el 1-mar la asociación existirá, quizá sin inscribir, y los promotores responderán personalmente.
6. **D-016 y D-019, 20 a 50 testers con Access.** El plan gratuito admite 50 usuarios; con Guille y los revisores puede quedarse corto.
7. **D-012, empatía con datos de More in Common.** Sin su permiso escrito, en el lanzamiento solo caben cifras sueltas citadas, y la pieza dependería sobre todo del CIS (A32).
