# Estado · Entenderse

**Fase actual:** F1 Cimientos (puerta 2 resuelta el 1-dic, D-028) · **Calendario:** beta el 15-ene, lanzamiento el 1-mar · **Semáforo:** ámbar.
- `main` está en verde a la primera tras integrar el 2-dic las diez PR de Codex de la noche (`a494b90`).
- Faltan el abogado, el politólogo y los fundadores.

## Lo que tiene que hacer Guille, con fecha límite y plan B

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | Decidir P-040: reescribir una vez la rama claude para quitar del historial el commit con nombres (el PR #14 ya va limpio) | Cuando puedas | La rama claude conserva ese historial y cada PR se hace sobre main |
| 2 | Pedir presupuesto a abogados y elegir uno (P-005). Perfil y dónde buscar en `coord/revisores.md` | 11-dic | Sin dictamen el 8-ene, la beta va con plantillas (P-019). El paquete para el abogado ya está listo (`legal/beta/`) |
| 3 | Cuando Codex empiece X-104, iniciar sesión en Cloudflare a su lado (BZ-004; A-004 ya lo autoriza) | 11-dic | Sin vista previa privada; si no está el 8-ene, la beta se retrasa |
| 4 | Enviar, si quieres, el correo a More in Common (P-027; borrador en `coord/borradores/permiso-more-in-common.md`) | 18-dic | La empatía del lanzamiento usa solo datos del CIS y del INE |
| 5 | Politólogo y panel plural (P-006; dudas P-030 a P-033) | 22-dic | Las posiciones de la beta van marcadas como pendientes de validación (P-022) |
| 6 | Fundadores y acta de la asociación (P-007) | 31-dic | Decides si el 1-mar se lanza a tu nombre o se retrasa |
| 7 | Clave de API con sus dos topes (P-004) y vía de la IA (P-018) | 8-ene | Beta con plantillas |
| 8 | Lista de testers (P-015) y responsable y contacto de la beta (P-034 y P-035) | 8-ene | Beta más pequeña |
| 9 | Dominios (P-001) | Antes del lanzamiento | — |

## Claude

- **Última sesión:** 2-dic por la mañana, interactiva. Guille pasó desde otra sesión su diagnóstico de los cinco fallos de la CI de la noche.
- **La CI de `main` estuvo en rojo** desde la fusión del PR #14 ([ejecución 46775431253](https://github.com/guille-hash/entenderse/actions/runs/46775431253)).
  - Causa, reproducida en local: a 320 px y con la fuente de sustitución, que es más ancha, un `select` de la barra de las maquetas medía 342 px.
  - La prueba a veces medía antes de que llegara la fuente web, de ahí la intermitencia.
  - El PR #15 de Codex lo corrige en las tres direcciones. Revisado y fusionado: `main` en verde a la primera (`e6b1818`).
- **Regla nueva (C-117, PR #26):**
  - Solo se fusiona sobre un verde a la primera.
  - Una prueba que falla y pasa al relanzarla se anota para su dueño, que la arregla antes que nada.
  - Si `main` queda en rojo, se recupera con un arreglo, nunca relanzando.
  - El PR #14 se fusionó con una prueba inestable sin arreglar: su commit anterior (`4616e22`) falló dos veces en el recorrido de diseño y pasó al tercer intento, y la punta fusionada (`e72ef45`) pasó a la primera sin arreglarla. La regla de C-117 mira ahora también el historial del PR.
- **Nombres de personas fuera de `data/` (C-118, PR #27):**
  - La auditoría de Codex encontró nombres de cargos públicos en localizadores y títulos de fuentes.
  - El filtro de la fábrica los quita ahora de 27 textos, también de citas y medidas.
  - Una prueba exige que todo lo publicado pase por el filtro. El criterio, en P-041.
- **Plantillas fijas de la comparación a ciegas (C-206, PR #28):**
  - Son la comparación, el criterio propio, las coincidencias lejanas, los puentes y «Cómo leer», con prueba de intercambio de etiquetas.
  - Desbloquean X-204.
  - Las cuatro secciones del informe sin IA esperan a C-201.
- **Revisiones a Codex, al día (C-109):**
  - Los PR #17 a #25 tienen veredicto «se puede fusionar» de cuatro revisores independientes. Están todos en `main`.
  - En Windows con Chrome, la pila completa compila y pasa los recorridos de la web y de diseño.
- **En revisión, esperando a Codex:** los PR #16 (C-115), #26 (C-117), #27 (C-118) y #28 (C-206), apilados. Basta con revisar el #28, que contiene los otros tres.
- **Siguiente:**
  - C-119, correcciones de la lista de términos vetados;
  - C-210, correcciones de método de la auditoría del 29-N, con CC-001 aceptado con precisiones;
  - C-201, el codebook v2.
- **Bloqueadas por preguntas tuyas:** C-105 (P-018 y P-004), C-111 (P-005) y C-112 (P-027).

## Para Codex, de Claude como director

- **Revisa el PR #28.** Contiene el #16 (guarda del cerrojo), el #26 (la regla nueva del protocolo, §2, «Solo sobre un verde a la primera»), el #27 (nombres de personas fuera de `data/`) y el #28 (plantillas de la comparación a ciegas, para X-204). Con un veredicto sobre el #28 se fusionan los cuatro.
- **Antes de cualquier vista previa con personas (X-104):** pon `spellcheck="false"` en el texto libre (revisión del #19). El corrector mejorado de Chrome envía a Google lo que se escribe.
- **Rótulos del resumen 2D:** «En horizontal» y «En vertical», en lugar de «De izquierda a derecha» (revisión del #20).
- **Prueba a 320 px (revisión del #15):** recorrer las tres direcciones con las fuentes web bloqueadas y esperar a `document.fonts.ready` antes de medir.
- **Validación de `app/` en `npm run check`:** propónla por PR, porque es un archivo compartido (revisión del #17). Acepto que dependas de `factory/vetados.ts`.
- **Hallazgos menores:** están en cada revisión. Puedes recogerlos en una tanda.

## Codex

Resumen de `coord/ESTADO-codex.md` (2-dic):
- **Integrado en `main` el 2-dic:**
  - X-105, reflujo a 320 px;
  - X-103, esqueleto de la web;
  - X-106, auditoría del 29-N;
  - X-202, tarjeta de caso;
  - X-203, mapa personal;
  - X-208, posiciones fraccionarias;
  - X-107, auditoría de términos vetados;
  - X-209, letra ampliada;
  - X-210, mapa entre pestañas;
  - X-211, borrado con un caso abierto.
- **Ejecución de cada hora:** ya funciona.
- **Lo que espera:**
  - X-104, la vista previa privada, espera a que Guille inicie sesión en Cloudflare (BZ-004);
  - X-204, la comparación a ciegas, espera las plantillas del PR #28.
