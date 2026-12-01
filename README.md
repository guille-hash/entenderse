# Entenderse

Web pública y gratuita que ayuda a las personas en España a entender su propio pensamiento político y el de quienes piensan distinto: de casos cotidianos a un mapa de ejes, un informe, una comparación a ciegas con las candidaturas y ejercicios de empatía con datos reales. Dirección: entender.se (pendiente de compra). Repo público (D-025); las fuentes con datos personales o de terceros viven en el repo privado `entenderse-fuentes`.

## Por dónde empezar

| Si eres… | Lee |
| --- | --- |
| Guille | `coord/ESTADO.md` (una pantalla) y `coord/PREGUNTAS.md` |
| Claude | `CLAUDE.md` |
| Codex | `AGENTS.md` |
| Cualquiera | `spec/producto-v2.md`, `coord/DECISIONES.md` y `coord/PROTOCOLO.md` |

## Estructura

| Carpeta | Qué hay | Dueño |
| --- | --- | --- |
| `base/` | Punto de partida: plan de octubre, arquitectura, prompts F1–F27, prototipo del 29-N y prompts de lanzamiento (`base/semilla/`); el PDF del manual está en el repo privado | Solo lectura |
| `spec/` | Especificaciones: producto, datos públicos, legal, método y contrato de datos | Claude |
| `fuentes/` | Fuentes sin datos personales, byte a byte, con su procedencia y SHA-256; el paquete del manual, en el repo privado `entenderse-fuentes` | Claude |
| `data/` | JSON versionado y sus esquemas (`data/schemas/`, contrato) | Claude |
| `core/` | Motor: TypeScript puro, determinista y sin red | Claude |
| `content/` | Casos, textos y ejercicios | Claude |
| `ia/` | Prompts versionados, evaluación y servidor de la IA con tope de gasto | Claude |
| `stats/` | Donación, agregación, umbrales y panel «Lo que piensa España» | Claude |
| `factory/` | Scripts que generan los datos a partir de las fuentes | Claude |
| `app/` | La web | Codex |
| `design/` | Brief (Claude), referencias, direcciones y sistema de diseño (Codex) | Codex |
| `tests/` | Pruebas del motor, los datos y los scripts (Claude) y e2e (`tests/e2e/`, Codex) | Los dos |
| `coord/` | Decisiones, protocolo, tableros, preguntas, estado y revisiones | Los dos |
| `scripts/` | Herramientas del repo: cerrojo de sesiones y límites de arquitectura | Compartido |

## Comandos

Requiere Node 24 o posterior (`.nvmrc`: 26).

```powershell
npm install
npm run check                          # tipos, límites del motor y pruebas
node scripts/cerrojo.mjs estado        # quién está trabajando
```
