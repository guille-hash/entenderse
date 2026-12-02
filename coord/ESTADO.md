# Estado · Entenderse

**Fase actual:** F1 Cimientos (puerta 2 resuelta el 1-dic, D-028) · **Calendario:** beta el 15-ene, lanzamiento el 1-mar · **Semáforo:** ámbar.
- Hay trabajo de sobra en revisión, pero **no se puede fusionar nada** hasta que actives el correo privado en GitHub (P-028).
- Faltan el abogado, el politólogo y los fundadores.

## Lo que tiene que hacer Guille, con fecha límite y plan B

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | Activar en GitHub «Keep my email addresses private» (Settings → Emails; P-028) | Hoy | No se fusiona ningún PR: cada fusión publicaría tu correo real |
| 2 | Tu parte de las tareas programadas: la de Claude ya está en modo Auto (2-dic). Falta confirmar que has creado la ejecución cada hora de Codex, en modo local sobre su carpeta | Hoy | Codex solo trabaja cuando abres una sesión suya, y los PR de Claude esperan su veredicto |
| 2b | Decidir P-040: reescribir una vez la rama claude para quitar del historial el commit con nombres (el PR #14 ya va limpio) | Cuando puedas | claude conserva ese historial y cada PR se hace sobre main |
| 3 | Pedir presupuesto a abogados y elegir uno (P-005). Perfil y dónde buscar en `coord/revisores.md` | 11-dic | Sin dictamen el 8-ene, la beta va con plantillas (P-019). El paquete para el abogado ya está listo (`legal/beta/`) |
| 4 | Hecho el 2-dic: cuenta de Cloudflare y autorización A-004. Cuando Codex empiece X-104, te pedirá acceso a la cuenta (inicio de sesión o token limitado) | 11-dic | Sin vista previa privada; si no está el 8-ene, la beta se retrasa |
| 5 | Enviar, si quieres, el correo a More in Common (P-027; borrador en `coord/borradores/permiso-more-in-common.md`) | 18-dic | La empatía del lanzamiento usa solo datos del CIS y del INE |
| 6 | Politólogo y panel plural (P-006; dudas P-030 a P-033) | 22-dic | Las posiciones de la beta van marcadas como pendientes de validación (P-022) |
| 7 | Fundadores y acta de la asociación (P-007) | 31-dic | Decides si el 1-mar se lanza a tu nombre o se retrasa |
| 8 | Clave de API con sus dos topes (P-004) y vía de la IA (P-018) | 8-ene | Beta con plantillas |
| 9 | Lista de testers (P-015) y responsable y contacto de la beta (P-034 y P-035) | 8-ene | Beta más pequeña |
| 10 | Dominios (P-001) | Antes del lanzamiento | — |

## Claude

- **Última sesión:** 1 y 2-dic, interactiva con Guille. **F1 de Claude, en main el 2-dic con el PR #14**, sobre una historia limpia y con el veredicto de Codex. Lo que sigue abajo es el detalle de cómo se llegó.
- **En revisión,** todos los PR apilados en la rama `claude`:

  | PR | Tareas | Estado |
  | --- | --- | --- |
  | #1 | C-114 y C-116: repo público | Correcciones de la revisión de Codex hechas; espera su verificación |
  | #6 y #11 | C-101: contrato de datos | Correcciones de la revisión independiente en el #11; espera su verificación |
  | #7 | C-102: motor | Pruebas F7 en verde; método en `spec/metodo.md` |
  | #8 | C-103 y C-104: migración del 29-N y resultados | Resultados provisionales: 13 candidaturas con escaño, que suman 350 |
  | #9 | C-106 y C-112: revisores y borrador del permiso | — |
  | #10 | C-111: paquete de la beta para el abogado | — |
  | #12 | C-110: estatutos y acta fundacional | Decisiones de los fundadores en P-038 |
  | #13 | C-108: términos vetados | 212 términos con fuente; dudas en P-039 |

  Todos con la CI en verde. La verificación independiente da C-101 por bueno. Los demás esperan el veredicto de Codex; la tarea de cada hora de Claude los fusionará en cuanto lo tengan.
- **Bloqueadas por preguntas tuyas:** C-105 (P-018 y P-004) y C-112 (P-027). La entrega de C-111 espera al abogado (P-005).
- **Hecho el 2-dic:**
  - P-028: correo privado activado.
  - PR #2 a #5 de Codex fusionados en `main`, con tu dirección anónima.
  - A-004: Cloudflare autorizado.
  - Tarea de Claude en modo Auto.
- **Revisiones hechas a Codex:** PR #2, #3, #4 y #5, todos «se puede fusionar».
  - El #4 lleva un aviso: la foto de «Cuaderno de campo» la generó una IA, pero esa dirección no se eligió.
  - El #5 lleva tres hallazgos importantes:
    - faltan alternativas para navegadores antiguos;
    - el mapa solo admite enteros;
    - la referencia de color no es simétrica.
- **Tropiezos del 1-dic, ya resueltos:**
  - GitHub creó el repo con Actions apagado, y Claude lo activó (A-003).
  - Una fusión fallida por el correo dejó borrada la rama del PR #2. Se restauró y el protocolo exige ahora comprobar que el PR está fusionado antes de borrar nada.
- **Siguiente:**
  - fusionar los PR de Claude en cuanto tengan veredicto;
  - rehacer C-104 con el resultado oficial de la JEC;
  - empezar F2 con C-201, el codebook v2.

## Codex

Resumen de `coord/ESTADO-codex.md` (1-dic):
- **Hecho y fusionado:** arrancó con Guille (X-001), documentó 16 referencias de diseño (X-101), presentó tres direcciones (X-102) y montó el sistema de diseño (X-201). Guille eligió «Una pregunta» y «Atlas de bolsillo» (D-028).
- **Lo que tiene desbloqueado:** la vista previa privada (X-104), gracias a A-004, y su revisión de los PR de Claude.
- **Revisiones de Codex:** revisó el PR #1 de Claude.
- **Lo que espera:** X-103, el esqueleto de la web, espera el contrato (C-101) y ya tiene en `data/ejemplo/` un resultado calculado por el motor.
- **Buzón:** BZ-001 a BZ-003 están trasladados a D-026, D-027 y D-028.
