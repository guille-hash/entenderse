# Criterio y Empatía · semilla

Esta carpeta es el punto de partida del proyecto. Las instrucciones completas están en el documento «Criterio y Empatía · lanzamiento autónomo».

## Qué hay

- `PROMPT-claude-code.md`: el prompt que lanza el proyecto en Claude Code. Va primero.
- `PROMPT-codex.md`: el prompt de Codex. Va cuando Claude diga que Codex puede empezar.
- `base/plan-criterio.md`, `base/web-arquitectura.md`, `base/prompts-fase2.md` e `img/`: el plan de producto de octubre, la arquitectura y los prompts F1–F27.
- `base/prototipo-29n/`: la versión rápida que usaste el 29-N y sus datos (40 preguntas, claves, medidas y opciones razonadas).
- `base/manual29n/`: el PDF del manual del 29-N, síntesis 1.2.

## Arranque en tres pasos

1. Descomprime esto en `Documentos/criterio-web`.
2. En la app de Claude, pestaña Code: nueva sesión en esta carpeta, Opus 5.5, modo Auto. Pega `PROMPT-claude-code.md` y responde a la entrevista.
3. Cuando Claude te lo diga, en la app de Codex: proyecto `criterio-web-codex`, en local, GPT-6.2 Astra con razonamiento Alto y «Aprobar automáticamente». Pega `PROMPT-codex.md`.

Antes, en la app de Claude activa «Keep computer awake» y «Connect new sessions to Remote Control», y en Codex «Prevent sleep while running».
