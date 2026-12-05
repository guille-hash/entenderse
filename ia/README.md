# IA

- `prompts/`: prompts versionados del redactor del informe de criterio, del de empatía y del lector de texto libre, con sus esquemas de salida.
- `evaluacion/`: pruebas de simetría (perfiles espejo, intercambio de etiquetas, ausencia de partidos y de consejo de voto). Hoy, perfiles sintéticos con semilla y su espejo, redactor simulado con fallos inyectados y recuento (`npm run evaluar:informe-ia`), y la evaluación simétrica de C-304: medidas de cada texto, pares espejo e intercambio de etiquetas, varias muestras, orden barajado y semáforo con los umbrales de `spec/metodo.md` §8 (`npm run evaluar:simetria-ia`).
- `servidor/`: Worker de Cloudflare (sin desplegar) con la clave como secreto, código de tester, tope diario y mensual y sin registros de contenido (`spec/ia.md` §5).

La IA nunca ve partidos ni la comparación, se niega a aconsejar el voto y va marcada como IA (`spec/producto-v2.md` §7). `core/` no puede depender de esta carpeta.
