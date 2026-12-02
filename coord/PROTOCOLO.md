# Protocolo de trabajo · Claude y Codex

Reglas comunes de los dos agentes. Las propias de cada uno están en `CLAUDE.md` y `AGENTS.md`. Si algo choca, manda `coord/DECISIONES.md`; después, este protocolo. Cualquier cambio de este archivo va por PR con revisión del otro agente.

## 1. Carriles y propiedad de los archivos

| Ruta | Dueño | El otro agente… |
| --- | --- | --- |
| `spec/`, `fuentes/`, `data/` (con `data/schemas/`), `core/`, `content/`, `stats/`, `ia/` (también el servidor de IA y su despliegue), `factory/`, `legal/` (borradores para el abogado y la asociación), `tests/` salvo `tests/e2e/` | Claude | Lee, revisa y propone; los cambios de contrato, en `coord/CAMBIOS-CONTRATO.md` |
| `app/` (y el despliegue de la web en Cloudflare Pages con Access), `design/` salvo `design/brief.md`, `tests/e2e/` | Codex | Lee y revisa |
| `design/brief.md`, `CLAUDE.md`, `AGENTS.md`, `README.md` | Claude | Codex propone cambios en `coord/BUZON-codex.md` o en una revisión |
| `coord/DECISIONES.md`, `coord/PREGUNTAS.md`, `coord/ESTADO.md` (fuente única, en la rama `claude`) | Claude | Codex los lee y no los edita (§7) |
| `coord/TABLERO-claude.md` · `coord/TABLERO-codex.md` | Claude · Codex | Claude, como director, propone tareas a Codex en `coord/ESTADO.md` |
| `coord/ESTADO-codex.md`, `coord/BUZON-codex.md` | Codex | Claude los lee en cada sesión |
| `coord/CAMBIOS-CONTRATO.md` | Codex propone y Claude resuelve | — |
| `coord/revisiones/` | Los dos; cada archivo, de su autor | — |
| `package.json`, `package-lock.json`, `tsconfig*.json`, `vitest.config.ts`, `.github/`, `.claude/`, `scripts/`, `.gitattributes`, `.gitignore`, `.editorconfig`, `.nvmrc`, este protocolo | Compartidos | Todo cambio, por PR con revisión del otro |

**El contrato** es `data/schemas/` más la API pública de `core/` (lo que exporta `core/src/index.ts`). Es de Claude. Codex lo consume y propone cambios; nunca lo edita.

## 2. Ramas, worktrees y PR

- **`main`:** solo entra por PR, con la CI en verde (`comprobar (ubuntu-latest)` y `comprobar (windows-latest)`) y con la revisión cruzada del commit exacto que se fusiona. Nadie hace push directo a `main` ni fuerza el push en ramas compartidas. Lo garantizan este protocolo y la protección de la rama en GitHub (`.github/proteccion-main.json`), activa desde que el repo es público (D-025).
- **Ramas de trabajo, de larga vida:**
  - `claude`, en `C:\Users\Guille\Projects\criterio-web`;
  - `codex`, en `C:\Users\Guille\Projects\criterio-web-codex` (worktree del mismo repo).
  
  **La copia principal de cada agente nunca cambia de rama.** Los worktrees comparten refs: cada agente lee la rama del otro sin red con `git show codex:<ruta>` o `git show claude:<ruta>`.
- **Sincronizar** (al empezar cada sesión y antes de abrir un PR), con una sola orden: `npm run sincronizar`. Hace `git fetch origin`, `git pull --no-rebase origin <tu rama>` y `git merge --no-edit origin/main`, se para en el primer error y funciona también en Windows PowerShell 5.1, que no acepta `&&`.
- **Commits:**
  - en castellano;
  - empiezan por el ID de la tarea (`C-101 · …` o `X-202 · …`);
  - terminan con la línea `Agente: claude` o `Agente: codex`; los de Claude llevan además su línea `Co-Authored-By`;
  - un commit «WIP» solo existe en la rama de trabajo.
- **Abrir un PR** en cuanto haya una tarea terminada, sin acumular más de dos o tres:
  1. `npm run check` en verde y la punta de la rama sin ningún WIP.
  2. Rama instantánea del commit exacto: `git push origin <sha>:refs/heads/pr-claude-<ID>` (o `pr-codex-<ID>`).
  3. `gh pr create --base main --head pr-claude-<ID>`, con título `<IDs> · <qué hace>` y el cuerpo de `.github/pull_request_template.md`. Si el PR arrastra commits de otras tareas sin fusionar, se listan en el cuerpo.
- **Correcciones:** se hacen en la rama de trabajo y se vuelve a empujar la instantánea (`git push origin <sha nuevo>:refs/heads/pr-claude-<ID>`, solo si avanza), pidiendo revisión de lo nuevo.
- **Integración:** la hace Claude, nunca Codex.
  - Se fusiona con `gh pr merge <n> --merge --match-head-commit <sha revisado> --author-email 278729780+guille-hash@users.noreply.github.com`, cuando la CI está en verde y hay un veredicto «se puede fusionar» de ese mismo sha. El `--author-email` evita que GitHub ponga el correo real de Guille en el commit de fusión de un repo público. GitHub solo acepta esa dirección si Guille tiene activado «Keep my email addresses private» (P-028); si la rechaza, no se fusiona de ninguna otra forma.
  - Después, y solo si `gh pr view <n> --json state` dice `MERGED`, `git push origin --delete pr-claude-<ID>` (no se usa `--delete-branch`) y cada agente sincroniza. Borrar la rama de un PR abierto lo cierra.
  - Con la protección en modo estricto, si el PR queda desfasado, `gh pr update-branch <n>` y vuelta a la CI.
  - **Solo sobre un verde a la primera y sin fallos pendientes.** Antes de fusionar un PR se comprueban dos cosas en sus dos trabajos obligatorios:
    1. **La punta:** `gh run list --commit <sha> --json attempt,conclusion` da éxito en el intento 1, o en un reintento por infraestructura (abajo).
    2. **El historial del PR:** `gh run list --branch <rama> --json headSha,attempt,conclusion,databaseId` lista todas sus ejecuciones. Cada intento fallido, de cualquier commit del PR, tiene que estar cerrado por un arreglo o un diagnóstico enlazado en el PR, con la comprobación que lo demuestra. Un commit de otro tema no lo cierra aunque su CI pase: así se fusionó el PR #14, cuya punta pasó a la primera con la prueba inestable de su commit anterior sin arreglar.
    - Una prueba que falla y pasa al relanzarla sin cambios es inestable. Quien la vea la anota para el dueño del carril: Claude en `coord/ESTADO.md` y Codex en `coord/BUZON-codex.md`, con el enlace al intento fallido. El dueño la arregla antes que cualquier tarea nueva, sea la prueba o el código.
    - **Infraestructura:** si falla un paso anterior a las pruebas (`actions/checkout`, `actions/setup-node`, `npm ci` o la instalación del navegador) por la red, el registro de npm o GitHub, se relanza. Ese verde sirve para fusionar si el PR enlaza el intento fallido y cita la línea del error. Un fallo en `npm run check`, en la compilación o en las pruebas en el navegador nunca es de infraestructura.
    - Si `main` queda en rojo, se recupera con un arreglo por PR, nunca relanzando su ejecución.
- **Sin revisión cruzada solo entran:** los PR que solo tocan `coord/ESTADO.md`, `coord/PREGUNTAS.md` o los tableros, y el arreglo urgente de una CI rota en `main`, que se revisa después. `coord/DECISIONES.md` siempre pasa revisión.
- **El PR de arranque (F0)** lo revisa un subagente independiente, porque Codex aún no trabaja.
- **Si un PR espera más de 48 horas sin veredicto** (por ejemplo, porque Codex no está trabajando), Claude pregunta a Guille en `coord/PREGUNTAS.md` si lo fusiona con la revisión de un subagente independiente.
- **Codex sin red o sin `gh`:** commitea en `codex` y lo pide en `coord/BUZON-codex.md`. Claude empuja la instantánea desde la ref local `codex` y abre el PR por él.

## 3. Cerrojos

- **`node scripts/cerrojo.mjs estado [agente]`:** informa sin escribir nada. Sale con 0 si está libre o caducado, 3 si está ocupado y 2 si hay un error. Sin agente, muestra los dos.
- **`tomar <agente> --tarea inicio`:** imprime la sesión, que hay que guardar. Hay un solo cerrojo por agente en todo el repo: mira los de todos los worktrees.
- **Si `tomar` sale con 3 aunque `estado` dijera libre,** otra sesión ha ganado la carrera, o la copia tiene cambios recientes: termina sin tocar nada. `tomar` trabaja en exclusión mutua dentro de cada worktree (cada agente trabaja solo en el suyo), así que solo puede ganar uno.
- **Cualquier salida distinta de 0** (2 por un error, 4 por un cerrojo ajeno) significa no tocar nada.
- **Guarda contra sesiones vivas que no renuevan:** con la copia sucia, `tomar` no toma un cerrojo caducado (ni ausente) si hay cambios de hace menos de 60 minutos o si caducó hace menos de 3 horas. La recuperación (§5) llega en una ejecución posterior.
- **Renovación automática de Claude:** los hooks de `.claude/settings.json` vinculan el cerrojo a la sesión de Claude Code que lo toma, lo renuevan cada vez que usa una herramienta y lo sueltan al cerrarse. Si los hooks no funcionan (por ejemplo, en una sesión donde no se carguen), se renueva a mano con `renovar <agente> <sesión>` al cerrar cada tarea y al menos cada 30 minutos.
- **Caducidad:** a los 90 minutos sin latido. El siguiente que lo toma archiva el viejo (los archivados se borran a los 7 días).
- **Cerrojo ocupado:**
  - Sin Guille delante, terminas sin tocar nada. Es lo que hace la tarea programada de cada hora cuando hay otra sesión activa.
  - Con Guille delante, le contestas, pero no escribes en la copia ni haces commits.
- **`soltar <agente> --forzar`:** solo para Guille, a mano, si un cerrojo se queda colgado.

## 4. La sesión tipo

1. Cerrojo (§3).
2. Recuperación si hace falta (§5).
3. Sincronizar (§2).
4. Leer las fuentes únicas:
   - `coord/DECISIONES.md`, `coord/PREGUNTAS.md` y `coord/ESTADO.md`. Codex los lee en `origin/claude` tras el `fetch`, o en `claude` sin red.
   - Las revisiones nuevas y los PR abiertos con su CI.
   - Claude lee además `coord/ESTADO-codex.md`, `coord/BUZON-codex.md` y `coord/TABLERO-codex.md` con `git show codex:`.
5. Desbloquear: CI roto, correcciones pedidas a tus PR, revisiones que te esperan y entradas nuevas del buzón (Claude).
6. Avanzar tu tablero en orden (P0 antes que P1, respetando las dependencias).
7. Cerrar:
   - pruebas en verde;
   - commit y push de tu rama de trabajo;
   - PR si una tarea ha terminado;
   - tu estado al día (`coord/ESTADO.md` Claude; `coord/ESTADO-codex.md` Codex) y tu tablero;
   - soltar el cerrojo.

Claude empuja `claude` al cerrar cada sesión: así Guille lee `coord/ESTADO.md` y `coord/PREGUNTAS.md` al día en GitHub, en la rama `claude`.

## 5. Recuperación tras un corte

Si al tomar el cerrojo (porque el anterior había caducado) la copia no está limpia, se recupera así, en este orden, y se anota en el estado. `tomar` ya ha comprobado que no hay cambios de la última hora ni un cerrojo caducado hace menos de 3 horas, así que no queda ninguna sesión viva trabajando en la copia.

1. **Hay `.git/index.lock`** (o el de `.git/worktrees/<nombre>/`): como el cerrojo había caducado, no queda ninguna sesión viva; bórralo.
2. **Hay un merge a medias** (`git rev-parse -q --verify MERGE_HEAD` responde): `git merge --abort`.
3. **La copia no está en tu rama:** si hay cambios, commit «WIP recuperado» en esa rama. Después, `git switch <tu rama>`.
4. **Hay cambios sin commitear en tu rama:** commit «WIP <ID o "recuperado"> (recuperado)». No se exige verde: un WIP nunca entra en un PR.
5. **La sincronización da conflictos:** `git merge --abort`, nota en el estado y pregunta en `coord/PREGUNTAS.md` (Claude) o en el buzón (Codex). Termina la sesión sin seguir.

## 6. Revisiones cruzadas (formato F26)

El revisor no ha escrito el trabajo y no lo modifica. Lee el diff (`gh pr diff <n>` o `git diff origin/main...<sha>`), ejecuta las pruebas y comprueba:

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

**Formato:**
- La primera línea es `Revisión de <Codex|Claude> · <IDs> · commit <sha>`.
- Una tabla con gravedad (bloquea, importante o menor), archivo y línea, problema, cómo reproducirlo y corrección propuesta.
- La última línea es `VEREDICTO: se puede fusionar` o `VEREDICTO: no se puede fusionar`.

**Dónde va:**
- Como comentario del PR (`gh pr comment <n> --body-file <archivo>`).
- Si no hay red, en `coord/revisiones/` de tu rama: Claude la lee con `git show codex:` y la copia al PR.
- Las auditorías de datos o textos (F4, F9, auditoría adversarial) van además a `coord/revisiones/AAAA-MM-DD-<tema>-<revisor>.md`.

**Plazo:** en la siguiente sesión del revisor. Una revisión pendiente va antes que una tarea nueva.

## 7. Preguntas, decisiones y puertas

- **Fuente única:** `coord/PREGUNTAS.md`, `coord/DECISIONES.md` y `coord/ESTADO.md` existen solo en la rama `claude`, y solo los edita Claude. Los ID P-### y D-### los asigna Claude.
- **Codex** escribe en su buzón (`coord/BUZON-codex.md`) sus preguntas para Guille (BZ-###, con su opción por defecto), los mensajes para Claude y lo que Guille le decida en una sesión suya. Claude lo pasa a PREGUNTAS o DECISIONES en su siguiente sesión.
- **Cada pregunta** lleva ID, fecha, autor, la pregunta, la opción por defecto con su porqué, si es reversible y su estado (abierta; preguntada el <fecha>; respondida: <respuesta>). Si es reversible, se sigue con la opción por defecto. Si no lo es, o si toca un principio, se espera.
- **`coord/DECISIONES.md` solo recoge decisiones de Guille,** con su origen: entrevista, sesión con fecha o commit suyo en GitHub. Las precisiones y opciones por defecto de los agentes van a PREGUNTAS.
- **Las autorizaciones** (publicar en abierto, comprar, aceptar condiciones, enviar correos, cuentas y DNS, datos reales de la donación) solo valen con el texto literal de Guille y su referencia, en la sección «Autorizaciones».
- **Puertas de Guille (D-021):**
  1. nombre y dominio;
  2. dirección de diseño;
  3. banco de casos antes de congelarlo;
  4. texto legal, privacidad y consentimientos;
  5. primer despliegue público.

  En una puerta no se sigue sin su respuesta.
- **Cómo responde Guille:** editando `coord/PREGUNTAS.md` en GitHub (rama `claude`) desde el móvil, o en una sesión con cualquiera de los dos agentes. Lo que responda en una sesión, el agente lo anota: Claude en el archivo y Codex en su buzón.

## 8. Tableros

Cada tarea: ID (`C-###` Claude, `X-###` Codex), prioridad (P0 o P1), qué es, de qué depende, criterio de hecho (verificable, con números si mide algo) y estado (pendiente, en curso, en revisión con el número de PR, hecho, o bloqueada y por qué). Las tareas nuevas se añaden al final de su fase. `npm run check` comprueba que cada C-### o X-### citado en los documentos existe en un tablero.

## 9. Estado

- **`coord/ESTADO.md` (Claude):** una pantalla con la fase, el semáforo, qué se ha hecho, qué viene, lo que tiene que hacer Guille y, con plan B y fecha límite, las dependencias humanas. Incluye un resumen del estado de Codex.
- **`coord/ESTADO-codex.md` (Codex):** el suyo.

Los dos se actualizan al cerrar cada sesión.

## 10. Sin cuota, sin red, sin Guille

- **Sin cuota:**
  - commit «WIP <ID>: …» en tu rama de trabajo (nunca en `main`) y push;
  - nota en tu estado con lo que queda a medias y cómo retomarlo;
  - soltar el cerrojo.
  
  Si la sesión se corta antes, el cerrojo caduca solo y la siguiente aplica la recuperación (§5). El otro agente sigue con su carril y no toca el trabajo a medias del primero.
- **Sin red:** se trabaja en lo que no la necesita y se anota.
- **Sin Guille:** se sigue con las opciones por defecto reversibles. Nunca se cruza una puerta ni una autorización.

## 11. Seguridad, privacidad y dependencias

- **Repo público (D-025):** nada de datos personales, secretos ni fuentes en bruto. Las fuentes con datos personales o de terceros viven en el repo privado `entenderse-fuentes` (`C:\Users\Guille\Projects\entenderse-fuentes`); la fábrica las lee de allí y al repo público solo pasa lo transformado y sin datos personales. `npm run check` falla si vuelven a entrar.
- **Nunca en el repo:** secretos (claves, tokens, `.env`) ni datos personales reales de usuarios. Los datos de prueba son sintéticos.
- **Las claves y secretos de los servicios los pone Guille,** sin que los vea un agente.
- **Nada de `entenderse-fuentes` sale a servicios de terceros** sin autorización, salvo a GitHub: ni a la CI del repo público, ni a una API de IA, ni a un despliegue.
- **Dependencias:** las mínimas, con licencia libre y sin nada de terceros cargado en tiempo de ejecución en el navegador. En las ejecuciones programadas no se añaden dependencias; se piden.
- **La CI:** las pruebas e2e corren solo en Ubuntu, que basta para el navegador y es más rápido, y las capturas para Guille van a `tests/e2e/capturas/<ID>/`, enlazadas desde el PR.

## 12. Neutralidad en cada PR que toque textos o datos

Comprobación mínima del autor, que el revisor repite:
- intercambio de etiquetas;
- extensión y tono simétricos entre polos y sensibilidades;
- ningún término vetado (D-022 y `content/terminos-vetados.json`);
- cada dato con fuente y fecha;
- nada que pueda leerse como intención de voto, sondeo o recomendación.

## 13. Desacuerdos

Dentro de un carril decide su dueño. Entre carriles decide Claude como director y lo anota en `coord/ESTADO.md` con el porqué. Si afecta a una puerta, a un principio o a una decisión de Guille, va a `coord/PREGUNTAS.md` y decide Guille.
