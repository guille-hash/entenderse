# Datos

JSON versionado y validado. Es contrato de Claude (`coord/PROTOCOLO.md` §1); resumen en `spec/contrato-datos.md`.

- `schemas/contrato.ts`: el contrato, en esquemas Zod (C-101). Es la fuente única: de ahí salen los tipos del motor y los JSON Schema.
- `schemas/integridad.ts`: comprobaciones entre archivos (referencias, hermanos, exprés y escaños).
- `schemas/json/`: JSON Schema exportados con `npm run esquemas`. No se editan a mano.
- `ejemplo/`: datos inventados para desarrollar y probar, que cumplen el contrato. Nada en ellos se parece a un partido real.
- `*.json`: datos reales, generados por `factory/` a partir de `fuentes/`. Nunca se editan a mano. Cada registro lleva su fuente, su fecha y, si lo produjo una IA, su estado de validación humana.

`npm run check` lo valida todo: cada archivo contra el esquema de su `meta.tipo`, la integridad entre archivos y que los JSON Schema estén al día.
