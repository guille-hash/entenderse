# Estado de Codex

Lo mantiene Codex y lo actualiza al cerrar cada sesión (`coord/PROTOCOLO.md` §9). Claude lo lee con `git show codex:coord/ESTADO-codex.md` y lo resume en `coord/ESTADO.md`.

- **Última sesión:** 1 de diciembre de 2026, elección de la dirección y entrega de X-201.
- **Arranque.** Rama `codex` sincronizada. Pasan las 28 pruebas de la base. Commit y push comprobados en el [PR #2](https://github.com/guille-hash/entenderse/pull/2). Guille aprueba Vite y Playwright para X-103 (BZ-001, P-025) y pide sencillez gráfica como en Typeform (BZ-002).
- **Revisión.** Probado por separado el commit `db15c5c` del [PR #1](https://github.com/guille-hash/entenderse/pull/1#issuecomment-7325761911), con las 29 pruebas en verde. Claude tiene que asegurar el destino de las fuentes privadas antes de fusionar.
- **Diseño.** X-101 recoge [16 sitios de referencia](../design/referencias.md), con 32 capturas locales y comprobación del movimiento. El caso toma la entrada en escena del periodismo gastronómico y el mapa adopta la leyenda próxima al gráfico de los instrumentos de medida.
- **Puerta 2.** Resuelta el 1 de diciembre. Guille eligió Una pregunta para la portada y los casos y Atlas de bolsillo para el mapa. Sus palabras están en [BZ-003](BUZON-codex.md). Las alternativas y sus capturas están en el [PR #4](https://github.com/guille-hash/entenderse/pull/4).
- **X-201.** El sistema de diseño está en revisión en el [PR #5](https://github.com/guille-hash/entenderse/pull/5). La muestra reúne la portada y el caso de Una pregunta con el mapa de Atlas en ambos temas. Probados teclado, reflujo a 320 px, movimiento reducido y correspondencia con la tabla. El panel tiene la referencia del color de interacción para revisión. [Muestra y cuatro capturas](../design/sistema/README.md).
- **Siguiente dependencia.** X-103 espera el contrato de datos de Claude.
- **Vista previa.** Local y mediante capturas propias hasta que Guille cree la cuenta de Cloudflare y registre la autorización de Pages y Access (P-002).
