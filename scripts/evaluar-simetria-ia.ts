/**
 * Evaluación simétrica del redactor del informe de criterio (C-304 parte 1, sin API):
 *   node scripts/evaluar-simetria-ia.ts [perfiles=1000] [semilla=2026] [muestras=3]
 *
 * Pares espejo e intercambio de etiquetas, varias muestras por lado y orden barajado con semilla; mide cada texto
 * y aplica los umbrales de `spec/metodo.md` §8. Usa el banco en borrador (C-202) si está en la copia y, si no, el
 * pueblo de ejemplo. Con el redactor simulado (molde fijo) las diferencias salen 0 por construcción: mide el
 * circuito. Con la API (P-004) solo cambia el redactor. Imprime solo recuentos, en JSON; nunca texto de la salida.
 */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { textosPorId } from '../core/src/index.ts';
import { ArchivoCasos, ArchivoEjes, ArchivoTerminosVetados, ArchivoTextos, Registro } from '../data/schemas/contrato.ts';
import { PROMPT_INFORME } from '../ia/informe-criterio.ts';
import { modeloDePrueba, perfilesSinteticos, type DatosEvaluacion } from '../ia/evaluacion/informe-criterio.ts';
import { evaluarSimetria, MINIMO_PERFILES } from '../ia/evaluacion/simetria.ts';

const raiz = (ruta: string) => fileURLToPath(new URL(`../${ruta}`, import.meta.url));
const leer = (ruta: string) => JSON.parse(fs.readFileSync(raiz(ruta), 'utf8'));

const n = Number(process.argv[2] ?? 1000);
const semilla = Number(process.argv[3] ?? 2026);
const muestras = Number(process.argv[4] ?? 3);
if (![n, semilla, muestras].every(Number.isInteger) || n < 1 || muestras < 1) throw new Error('Uso: node scripts/evaluar-simetria-ia.ts [perfiles] [semilla] [muestras]');

const dirBorrador = raiz('content/casos/borrador/');
const conBanco = fs.existsSync(dirBorrador);
let ejes: ArchivoEjes;
let casos: ArchivoCasos;
if (conBanco) {
  ejes = ArchivoEjes.parse(leer('data/ejes.json'));
  const archivos = fs
    .readdirSync(dirBorrador)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => ArchivoCasos.parse(JSON.parse(fs.readFileSync(dirBorrador + f, 'utf8'))));
  casos = { ...archivos[0]!, casos: archivos.flatMap((a) => a.casos) };
} else {
  ejes = ArchivoEjes.parse(leer('data/ejemplo/ejes.json'));
  casos = ArchivoCasos.parse(leer('data/ejemplo/casos.json'));
}
const datos: DatosEvaluacion = {
  ejes,
  casos,
  textos: textosPorId(ArchivoTextos.parse(leer('content/textos/informe.json'))),
  registroBase: Registro.parse(leer('data/ejemplo/registro.json')),
  versionDatos: '0.1.0',
  fechaDatos: '1-dic-2026',
};
const vetados = ArchivoTerminosVetados.parse(leer('content/terminos-vetados.json')).terminos;

const perfiles = perfilesSinteticos(datos, n, semilla, { remuestreos: 200 });
const informe = await evaluarSimetria(perfiles, { modelo: 'simulado (molde fijo)', temperatura: null, redactar: (h) => modeloDePrueba(h, null, vetados) }, ejes, { semilla, muestras, vetados });

console.log(
  JSON.stringify(
    { prompt: PROMPT_INFORME, ...(n < MINIMO_PERFILES ? { aviso: `menos de ${MINIMO_PERFILES} perfiles: esta pasada no cuenta para el semáforo (spec/metodo.md §8.3)` } : {}), banco: conBanco ? `borrador (${casos.casos.length} casos)` : `pueblo de ejemplo (${casos.casos.length} casos)`, perfiles: n, ...informe },
    null,
    2,
  ),
);
