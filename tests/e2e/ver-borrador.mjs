// Uso local desde la raíz. El resultado queda fuera de app/dist y de Git.
import { mkdirSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { resolve } from 'node:path';
import { leerBorrador } from './leer-borrador.mjs';
import { visorParejas } from './visor-parejas.mjs';

const banco = leerBorrador(process.argv[2]);
const orden = process.argv[3]?.toLowerCase() ?? randomBytes(4).toString('hex');
const html = visorParejas(banco, orden);
const carpeta = resolve('test-results/lectura');
mkdirSync(carpeta, {recursive: true});
const archivo = resolve(carpeta, `casos-${banco.sha.slice(0, 12)}-${orden}.html`);
writeFileSync(archivo, html);
console.log(archivo);
