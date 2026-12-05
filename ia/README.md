# IA

- `prompts/`: prompts versionados del redactor del informe de criterio, del de empatía y del lector de texto libre, con sus esquemas de salida.
- `evaluacion/`: pruebas de simetría (perfiles espejo, intercambio de etiquetas, ausencia de partidos y de consejo de voto). Hoy, perfiles sintéticos con semilla y su espejo, redactor simulado con fallos inyectados y recuento (`npm run evaluar:informe-ia`).
- `servidor/`: Worker de Cloudflare con la clave como secreto, tope de gasto y sin registros de contenido.

La IA nunca ve partidos ni la comparación, se niega a aconsejar el voto y va marcada como IA (`spec/producto-v2.md` §7). `core/` no puede depender de esta carpeta.
