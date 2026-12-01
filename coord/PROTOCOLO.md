# Protocolo de trabajo · Claude y Codex

Reglas comunes de los dos agentes. Las propias de cada uno están en `CLAUDE.md` y `AGENTS.md`. Si algo choca, manda `coord/DECISIONES.md`; después, este protocolo. Cualquier cambio de este archivo va por PR con revisión del otro agente.

## 1. Carriles y propiedad de los archivos

| Ruta | Dueño | El otro agente… |
| --- | --- | --- |
| `spec/`, `fuentes/`, `data/` (con `data/schemas/`), `core/`, `content/`, `stats/`, `ia/`, `factory/`, `tests/` (salvo `tests/e2e/`) | Claude | lee, revisa y propone; los cambios de contrato, en `coord/CAMBIOS-CONTRATO.md` |
| `app/`, `design/` (salvo `design/brief.md`), `tests/e2e/` | Codex | lee y revisa |
| `design/brief.md`, `CLAUDE.md`, `AGENTS.md`, `README.md` | Claude | propone cambios en una revisión o en su PR |
| `coord/TABLERO-claude.md` · `coord/TABLERO-codex.md` | Claude · Codex | Claude, como director, puede proponer tareas a Codex en `coord/ESTADO.md` |
| `coord/DECISIONES.md` | Claude anota lo que decide Guille | Codex también puede anotar lo que Guille decida en una sesión suya, con fecha y «Guille (sesión de Codex)» |
| `coord/PREGUNTAS.md`, `coord/ESTADO.md` | Los dos (cada pregunta con su autor; cada uno su sección de ESTADO) | — |
| `coord/CAMBIOS-CONTRATO.md` | Codex propone y Claude resuelve | — |
| `coord/revisiones/` | Los dos (cada archivo, de su autor) | — |
| `package.json`, `package-lock.json`, `tsconfig*.json`, `vitest.config.ts`, `.github/`, `scripts/`, `.gitattributes`, `.gitignore`, `.editorconfig`, `.nvmrc`, este protocolo | Compartidos | Todo cambio, por PR con revisión del otro |

**El contrato** es `data/schemas/` más la API pública de `core/` (lo que exporta `core/src/index.ts`). Es de Claude. Codex lo consume y propone cambios; nunca lo edita.

## 2. Ramas, worktrees y PR

- **`main`, protegida:** solo entra por PR, con la CI en verde (`comprobar (ubuntu-latest)` y `comprobar (windows-latest)`) y la revisión cruzada con veredicto. Nadie hace push directo a `main` ni fuerza el push en ramas compartidas.
- **Ramas de trabajo:**
  - `claude`, en `C:\Users\Guille\Projects\criterio-web`;
  - `codex`, en `C:\Users\Guille\Projects\criterio-web-codex` (worktree del mismo repo).
  
  Los worktrees comparten refs: cada agente puede leer la rama del otro sin red (`git show codex:ruta` o `git show claude:ruta`).
- **Cada PR sale de una rama instantánea**, para que sea pequeño aunque la rama de trabajo siga avanzando:
  1. Antes de empezar una tarea, pon al día la rama de trabajo con `git merge origin/main`.
  2. Al terminarla, con `npm run check` en verde: `git push origin claude:pr-claude-<ID>` (o `codex:pr-codex-<ID>`) y `gh pr create --base main --head pr-claude-<ID>`.
  3. Las correcciones de un PR se hacen en su rama instantánea (`git switch pr-claude-<ID>`, commit y push) y después se fusionan de vuelta en la rama de trabajo.
  4. Tras la integración: `git merge origin/main` en la rama de trabajo; la rama instantánea se borra.
- **Título del PR:** `<ID> · <qué hace>`. El cuerpo sigue `.github/pull_request_template.md`. Una tarea por PR; nada que no sea de la tarea.
- **Integración:**
  - Integra Claude, con `gh pr merge <n> --merge --delete-branch`, cuando hay CI en verde y veredicto «se puede fusionar» del otro agente.
  - Excepciones sin revisión cruzada: los PR que solo tocan `coord/ESTADO.md`, `coord/PREGUNTAS.md`, `coord/DECISIONES.md` o los tableros, y el arreglo urgente de una CI rota en `main`, que se revisa después.
  - El PR de arranque (F0) lo revisa un subagente independiente, porque Codex aún no trabaja.
- **Codex sin red o sin `gh`:** commitea en `codex` y lo anota en su sección de `coord/ESTADO.md`. Claude empuja la rama instantánea y abre el PR por él.
- **Una sola cuenta de GitHub:** los dos agentes usan la de Guille, así que GitHub no deja aprobar un PR propio. Las revisiones van como comentario del PR o en `coord/revisiones/`, con su veredicto, y la protección de `main` exige CI, no aprobaciones.

## 3. Cerrojos

- `node scripts/cerrojo.mjs estado [agente]` informa sin escribir nada: sale con 0 si el cerrojo está libre o caducado y con 3 si está ocupado. Sin agente, muestra los dos.
- `tomar <agente> --tarea "<ID>"` imprime la sesión, que hay que guardar. Después, `renovar <agente> <sesión>` al cerrar cada tarea y al menos cada 30 minutos, y `soltar <agente> <sesión>` al terminar.
- Cada agente guarda el suyo en `.cerrojos/` de su checkout, fuera de git. Caduca a los 90 minutos sin latido; el siguiente que lo tome archiva el caducado.
- **Si tu cerrojo está ocupado y Guille no te habla,** terminas sin tocar nada. Esto es lo que hace la tarea programada de cada hora cuando hay otra sesión activa.
- `soltar <agente> --forzar` es solo para Guille, a mano, si un cerrojo se queda colgado.

## 4. La sesión tipo

1. Cerrojo.
2. Copia limpia y en tu rama.
3. Ponerte al día:
   - `git fetch origin`; `git pull --no-rebase origin <tu rama>` (Guille puede haber contestado en GitHub) y `git merge origin/main`;
   - `coord/DECISIONES.md`, las respuestas nuevas de `coord/PREGUNTAS.md` (Codex las lee con `git show claude:coord/PREGUNTAS.md`), las revisiones nuevas y el tablero del otro;
   - los PR abiertos y su CI.
4. Desbloquear: CI roto, correcciones pedidas a tus PR y revisiones que te esperan.
5. Avanzar tu tablero en orden (P0 antes que P1, respetando las dependencias).
6. Cerrar:
   - pruebas en verde;
   - commit y push de tu rama de trabajo;
   - PR si una tarea ha terminado;
   - tu sección de `coord/ESTADO.md` y tu tablero al día;
   - soltar el cerrojo.

Claude empuja `claude` al cerrar cada sesión: así Guille lee `coord/ESTADO.md` y `coord/PREGUNTAS.md` al día en GitHub, en la rama `claude`. Claude copia allí las preguntas nuevas de Codex.

## 5. Revisiones cruzadas (formato F26)

El revisor no ha escrito el trabajo y no lo modifica. Lee el diff (`gh pr diff <n>` o `git diff main...pr-<agente>-<ID>`), ejecuta las pruebas y comprueba:

1. **Encargo y contrato:** hace lo que pide la tarea y respeta el contrato y la arquitectura (núcleo sin interfaz ni red; adaptadores intercambiables).
2. **Neutralidad:**
   - ningún texto, orden, color o valor por defecto favorece a una sensibilidad o candidatura;
   - las opciones salen en orden aleatorio;
   - el intercambio de etiquetas no cambia el juicio;
   - no hay términos vetados (D-022).
3. **Privacidad y seguridad:**
   - nada sale del dispositivo sin consentimiento;
   - nada de terceros en tiempo de ejecución;
   - WebCrypto bien usado;
   - el borrado borra de verdad;
   - ningún secreto en el repo.
4. **Fallos:**
   - casos límite (perfil vacío, todo «no lo tengo claro», ejes sin datos, candidaturas con poca cobertura);
   - pruebas que falten;
   - accesibilidad.

**Formato:** una tabla con gravedad (bloquea, importante o menor), archivo y línea, problema, cómo reproducirlo y corrección propuesta. Termina con una línea `VEREDICTO: se puede fusionar` o `VEREDICTO: no se puede fusionar`.

- Va como comentario del PR (`gh pr comment <n> --body-file <archivo>`).
- Las auditorías de datos o textos (F4, F9, auditoría adversarial) van además a `coord/revisiones/AAAA-MM-DD-<tema>-<revisor>.md`.
- **Plazo:** en la siguiente sesión del revisor. Una revisión pendiente bloquea antes que una tarea nueva.

## 6. Cambios de contrato

Codex propone en `coord/CAMBIOS-CONTRATO.md` con una entrada CC-### que recoge fecha, qué cambia, por qué, a qué afecta y un ejemplo. Claude responde en su siguiente sesión: acepta (y lo implementa en un PR suyo), rechaza con motivo o propone otra forma. Mientras tanto, Codex sigue con un adaptador local en `app/` que no toca el contrato.

## 7. Preguntas, decisiones y puertas

- **`coord/PREGUNTAS.md`:** cada pregunta lleva ID P-###, fecha, autor, la pregunta, la opción por defecto con su porqué, si es reversible y su estado (abierta; preguntada el <fecha>; respondida: <respuesta>).
  - Si es reversible, se sigue con la opción por defecto. Si no, se pasa a otra tarea.
- **Lo que decide Guille** pasa a `coord/DECISIONES.md` con fecha, decisión, por qué y quién. Las autorizaciones (publicar en abierto, comprar, aceptar condiciones, enviar correos, cuentas y DNS, datos reales de la donación) solo valen si constan en su sección «Autorizaciones».
- **Puertas de Guille (D-021):**
  1. nombre y dominio;
  2. dirección de diseño;
  3. banco de casos antes de congelarlo;
  4. texto legal, privacidad y consentimientos;
  5. primer despliegue público.

  En una puerta no se sigue sin su respuesta.
- **Cómo responde Guille:** editando `coord/PREGUNTAS.md` en GitHub (rama `claude`) desde el móvil, o en una sesión con cualquiera de los dos agentes. Lo que responda en una sesión, el agente lo anota en el archivo.

## 8. Tableros

Cada tarea: ID (`C-###` Claude, `X-###` Codex), prioridad (P0 o P1), fase, qué es, de qué depende, criterio de hecho (verificable) y estado (pendiente, en curso, en revisión con el número de PR, hecho, o bloqueada y por qué). Las tareas nuevas se añaden al final de su fase. Lo que pase de una fase a otra se dice en `coord/ESTADO.md`.

## 9. `coord/ESTADO.md`

Una pantalla: fase actual y semáforo, qué se ha hecho desde la última vez, qué viene, bloqueos y preguntas para Guille, y una sección por agente con la fecha de su última sesión. Se actualiza al cerrar cada sesión.

## 10. Sin cuota, sin red, sin Guille

- **Sin cuota:**
  - commit «WIP <ID>: …» en tu rama de trabajo (nunca en `main`) y push;
  - nota en tu sección de `coord/ESTADO.md` con lo que queda a medias y cómo retomarlo;
  - soltar el cerrojo.
  
  Si no da tiempo, el cerrojo caduca solo. El otro agente sigue con su carril y no toca el trabajo a medias del primero.
- **Sin red:** se trabaja en lo que no la necesita y se anota.
- **Sin Guille:** se sigue con las opciones por defecto reversibles. Nunca se cruza una puerta ni una autorización.

## 11. Seguridad, privacidad y dependencias

- **Nunca en el repo:** secretos (claves, tokens, `.env`) ni datos personales reales de usuarios. Los datos de prueba son sintéticos; los datos públicos de fuentes (por ejemplo, candidaturas) viven en `fuentes/` con su procedencia.
- **Nada del repo privado se sube a servicios de terceros** sin autorización, salvo GitHub y la CI.
- **Dependencias:** las mínimas, con licencia libre y sin nada de terceros cargado en tiempo de ejecución en el navegador. En las ejecuciones programadas no se añaden dependencias.

## 12. Neutralidad en cada PR que toque textos o datos

Comprobación mínima del autor, que el revisor repite:
- intercambio de etiquetas;
- extensión y tono simétricos entre polos y sensibilidades;
- ningún término vetado (D-022);
- cada dato con fuente y fecha;
- nada que pueda leerse como intención de voto, sondeo o recomendación.

## 13. Desacuerdos

Dentro de un carril decide su dueño. Entre carriles decide Claude como director y lo anota en `coord/ESTADO.md` con el porqué. Si afecta a una puerta, a un principio o a una decisión de Guille, va a `coord/PREGUNTAS.md` y decide Guille.
