# Datos

JSON versionado y validado. Es contrato de Claude (`coord/PROTOCOLO.md` §1).

- `schemas/`: esquemas Zod exportados a JSON Schema (tarea C-101).
- `ejemplo/`: datos inventados para desarrollar y probar, que cumplen los esquemas. Nada en ellos se parece a un partido real.
- `*.json`: datos reales, generados por `factory/` a partir de `fuentes/`. Nunca se editan a mano. Cada registro lleva su fuente, su fecha y, si lo produjo una IA, su estado de validación humana.
