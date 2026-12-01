# Tablero de Codex

Primera versión preparada por Claude el 1-dic; a partir de aquí lo mantiene Codex. Formato y reglas en `coord/PROTOCOLO.md` §8. Orden: P0 antes que P1 y respetando las dependencias. Estados: pendiente · en curso · en revisión (PR #n) · hecho · bloqueada (motivo).

## F1 · Cimientos (2–11 dic) · sale cuando Guille elige la dirección de diseño (puerta 2)

| ID | P | Tarea | Depende de | Criterio de hecho | Estado |
| --- | --- | --- | --- | --- | --- |
| X-001 | P0 | **Arranque:** leer `AGENTS.md`, el protocolo, las decisiones, `spec/producto-v2.md` y `design/brief.md`; pedir a Guille permisos y red; comprobar que `npm run check` pasa en el worktree | — | Nota en tu sección de `coord/ESTADO.md` | pendiente |
| X-101 | P0 | **Investigación de diseño:** de 15 a 20 referencias de al menos tres sectores lejanos a la política, con capturas en escritorio y móvil | X-001 | `design/referencias.md` con qué tomarías de cada una y por qué | pendiente |
| X-102 | P0 | **Tres direcciones** con maquetas HTML (portada, tarjeta de caso y mapa, en móvil y escritorio) y capturas; pregunta a Guille con tu recomendación (puerta 2) | X-101 | `design/direcciones/` completo y pregunta hecha o en `coord/PREGUNTAS.md` | pendiente |
| X-103 | P0 | **Esqueleto de `app/`:** multilingüe desde el día 1, CSP estricta y sin terceros. Consume `core/` y `data/ejemplo/` con el aviso «datos de ejemplo». Playwright con una prueba de humo y capturas | — | CI en verde; capturas en el PR | pendiente |
| X-104 | P0 | **Entorno privado de vista previa:** Cloudflare Pages con Access cuando Guille cree la cuenta (P-002); hasta entonces, vista previa local y capturas en cada PR | P-002 | URL privada accesible solo con invitación | bloqueada (cuenta de Cloudflare) |
| X-105 | P0 | **Revisión F26** de los PR de Claude de F1: contrato (C-101) y motor (C-102) | — | Veredicto en cada PR | continuo |
| X-106 | P0 | **Auditoría adversarial** de la migración del 29-N (C-103): simetría, cobertura y valores mal asignados | C-103 | Informe en `coord/revisiones/` | pendiente |

## F2 · De los casos al mapa (9–22 dic)

| ID | P | Tarea | Depende de | Criterio de hecho | Estado |
| --- | --- | --- | --- | --- | --- |
| X-201 | P0 | **Sistema de diseño** con la dirección elegida: tokens en tema claro y oscuro, componentes base y página de muestra | Puerta 2 | Página de muestra con capturas | pendiente |
| X-202 | P0 | **Tarjeta de caso:** opciones barajadas, «Lo diría de otra forma», «No lo tengo claro», saltar, progreso y guardado local en IndexedDB | X-103, C-101 | e2e en verde | pendiente |
| X-203 | P0 | **Tu mapa:** tiras por eje con margen y fiabilidad, perfil y resumen 2D con aviso de que comprime | C-102 | e2e y capturas | pendiente |
| X-204 | P0 | **Comparación a ciegas** con revelado (una a una o todas), cobertura y empates | C-102, C-206 | e2e y capturas | pendiente |
| X-205 | P0 | **Auditoría adversarial del banco** ola 1 (F4) | C-202 | Informe en `coord/revisiones/` | pendiente |
| X-206 | P0 | **e2e del recorrido completo** sin IA, con capturas en móvil y escritorio y en tema claro y oscuro, vigilando la red: ninguna petición sin consentimiento | X-202, X-203, X-204 | CI en verde | pendiente |

## F3 · Empatía e informes con IA (21 dic–10 ene)

| ID | P | Tarea | Depende de | Criterio de hecho | Estado |
| --- | --- | --- | --- | --- | --- |
| X-301 | P0 | **Informe** web e imprimible. Los bloques de IA llevan la marca visible, la marca legible por máquina (art. 50.2) en la página y en las exportaciones, y el aviso de que la IA puede equivocarse. Plantillas de respaldo; copia en archivo con contraseña (WebCrypto) y borrado total | C-206, C-301 | e2e y capturas | pendiente |
| X-302 | P0 | **Pantallas de empatía:** «Lo que creemos del otro» y «Argumenta como el otro» | C-303 | e2e y capturas | pendiente |
| X-303 | P0 | **Accesibilidad AA y rendimiento:** interactiva en menos de 2 s en un móvil medio con 4G; auditoría y correcciones | X-206 | Informe en `coord/revisiones/` | pendiente |
| X-304 | P0 | **Consentimiento y llamada al servidor de IA** (C-305), con estados de error, de tope agotado y de IA apagada: en la beta, la IA no se abre a testers sin dictamen | C-305 | e2e con el servidor simulado; el recorrido entero funciona con la IA apagada | pendiente |

## F4 · Lo que piensa España, con datos sintéticos (4–14 ene)

| ID | P | Tarea | Depende de | Criterio de hecho | Estado |
| --- | --- | --- | --- | --- | --- |
| X-401 | P0 | **Pantalla de donación y panel con datos sintéticos** (DP-11, DP-12 y DP-16 de `spec/datos-publicos.md` §12): texto del §3, variantes del mensaje, «Aportar mis respuestas» y «No, gracias» con el mismo peso visual, contador y enlace. Cada gráfico e imagen lleva la marca «Datos inventados para la demostración». Sin datos reales (D-015) | C-402 | e2e de igualdad visual de los botones y capturas | pendiente |

## F5 · Beta privada (15 ene–7 feb)

| ID | P | Tarea | Depende de | Criterio de hecho | Estado |
| --- | --- | --- | --- | --- | --- |
| X-501 | P0 | **Despliegue privado de la beta** con Access para 20–50 personas (el plan gratuito admite 50 usuarios, contando a Guille y a los revisores), y correcciones | X-104 | Testers dentro | pendiente |

## F6 · Lanzamiento (hasta el 1 mar)

| ID | P | Tarea | Depende de | Criterio de hecho | Estado |
| --- | --- | --- | --- | --- | --- |
| X-601 | P0 | **Despliegue público** en entender.se, con redirección desde entenderse.es y metadatos para compartir. Solo con el dominio comprado y el OK de Guille | Puerta 5 | OK en «Autorizaciones» | pendiente |
