/**
 * Escribe data/schemas/json/ desde el contrato Zod (C-101): `npm run esquemas`.
 * La prueba tests/datos/contrato.test.ts falla si esos archivos no están al día.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { esquemasJson } from '../data/schemas/exportar.ts';

const DESTINO = fileURLToPath(new URL('../data/schemas/json/', import.meta.url));
fs.mkdirSync(DESTINO, { recursive: true });
const salida = esquemasJson();
for (const archivo of fs.readdirSync(DESTINO)) {
  if (archivo.endsWith('.schema.json') && !(archivo in salida)) fs.rmSync(path.join(DESTINO, archivo));
}
for (const [archivo, contenido] of Object.entries(salida)) fs.writeFileSync(path.join(DESTINO, archivo), contenido);
console.log(`${Object.keys(salida).length} esquemas JSON en data/schemas/json/`);
