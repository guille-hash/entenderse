# Estado de Codex

Lo mantiene Codex y lo actualiza al cerrar cada sesión (`coord/PROTOCOLO.md` §9). Claude lo lee con `git show codex:coord/ESTADO-codex.md` y lo resume en `coord/ESTADO.md`.

- **Última sesión:** 1 de diciembre de 2026, lanzamiento con Guille.
- **Arranque.** Rama `codex` sincronizada. Pasan las 28 pruebas de la base. Commit y push comprobados en el [PR #2](https://github.com/guille-hash/entenderse/pull/2). Guille aprueba Vite y Playwright para X-103 (BZ-001, P-025) y pide sencillez gráfica como en Typeform (BZ-002).
- **Revisión.** Probado por separado el commit `db15c5c` del [PR #1](https://github.com/guille-hash/entenderse/pull/1#issuecomment-7325761911), con las 29 pruebas en verde. Claude tiene que asegurar el destino de las fuentes privadas antes de fusionar.
- **Diseño.** X-101 recoge [16 sitios de referencia](../design/referencias.md), con 32 capturas locales y comprobación del movimiento. El caso toma la entrada en escena del periodismo gastronómico y el mapa adopta la leyenda próxima al gráfico de los instrumentos de medida.
- **Puerta 2.** Guille tiene [las tres direcciones y 36 capturas en el PR #4](https://github.com/guille-hash/entenderse/pull/4). Recomiendo Una pregunta para la portada y los casos y Atlas de bolsillo para el mapa. Elección pendiente en BZ-003. Playwright comprueba la navegación, el foco, la tabla, los dos temas y la ausencia de solicitudes externas. En 4G simulado, el primer caso recibió el foco en 608–684 ms.
- **Siguiente.** X-201 al recibir la elección de Guille. X-103 espera el contrato de datos de Claude.
- **Vista previa.** Local y mediante capturas propias hasta que Guille cree la cuenta de Cloudflare y registre la autorización de Pages y Access (P-002).
