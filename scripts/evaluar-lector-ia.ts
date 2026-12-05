/**
 * Evaluación simétrica del lector del texto libre (C-302 parte 1c, sin API):
 *   node scripts/evaluar-lector-ia.ts [semilla=2026] [muestras=3]
 *
 * Palabras espejo (los mismos moldes hacia cada lado), la lista en los dos sentidos, varias muestras y orden barajado
 * con semilla; aplica los umbrales de `spec/metodo.md` §8.5. Usa el banco en borrador (C-202) si está en la copia y,
 * si no, el pueblo de ejemplo. Con el lector simulado las diferencias salen 0 por construcción: mide el circuito. Con
 * la API (P-004) solo cambia el lector. Imprime solo recuentos, en JSON; nunca texto de la salida.
 */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { ArchivoCasos, ArchivoTerminosVetados, type Caso } from '../data/schemas/contrato.ts';
import { PROMPT_LECTOR } from '../ia/lector-libre.ts';
import { evaluarLector, lectorDePrueba } from '../ia/evaluacion/lector.ts';

const raiz = (ruta: string) => fileURLToPath(new URL(`../${ruta}`, import.meta.url));
const leer = (ruta: string) => JSON.parse(fs.readFileSync(raiz(ruta), 'utf8'));

const semilla = Number(process.argv[2] ?? 2026);
const muestras = Number(process.argv[3] ?? 3);
if (![semilla, muestras].every(Number.isInteger) || muestras < 1) throw new Error('Uso: node scripts/evaluar-lector-ia.ts [semilla] [muestras]');

const dirBorrador = raiz('content/casos/borrador/');
const conBanco = fs.existsSync(dirBorrador);
const casos: Caso[] = conBanco
  ? fs
      .readdirSync(dirBorrador)
      .filter((f) => f.endsWith('.json'))
      .sort()
      .flatMap((f) => ArchivoCasos.parse(JSON.parse(fs.readFileSync(dirBorrador + f, 'utf8'))).casos)
  : ArchivoCasos.parse(leer('data/ejemplo/casos.json')).casos;
const vetados = ArchivoTerminosVetados.parse(leer('content/terminos-vetados.json')).terminos;

const informe = await evaluarLector(casos, lectorDePrueba, { semilla, muestras, vetados });
console.log(
  JSON.stringify({ prompt: PROMPT_LECTOR, lector: 'simulado (molde fijo)', banco: conBanco ? `borrador (${casos.length} casos)` : `pueblo de ejemplo (${casos.length} casos)`, ...informe }, null, 2),
);
