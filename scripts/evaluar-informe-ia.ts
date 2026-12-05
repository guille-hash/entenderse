/**
 * Evaluación sin API del redactor del informe de criterio (C-301 parte 2):
 *   node scripts/evaluar-informe-ia.ts [perfiles=1000] [semilla=2026]
 *
 * Genera perfiles sintéticos con semilla y su espejo, pasa sus hechos por el redactor simulado (molde fijo) y
 * por el comprobador, y mide qué fallos inyectados se escapan. Usa el banco en borrador (C-202) si está en la
 * copia y, si no, el pueblo de ejemplo. No llama a ninguna API ni guarda ningún texto de la salida: imprime
 * solo recuentos, en JSON. La misma orden con la API (cuando haya clave, P-004) solo cambia el redactor.
 */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { textosPorId } from '../core/src/index.ts';
import { ArchivoCasos, ArchivoEjes, ArchivoTerminosVetados, ArchivoTextos, Registro } from '../data/schemas/contrato.ts';
import { hechosInforme, pedirIA, PROMPT_INFORME } from '../ia/informe-criterio.ts';
import { evaluar, fallosQueSeEscapan, modeloDePrueba, perfilesSinteticos, terminosQueSeEscapan, type DatosEvaluacion } from '../ia/evaluacion/informe-criterio.ts';

const raiz = (ruta: string) => fileURLToPath(new URL(`../${ruta}`, import.meta.url));
const leer = (ruta: string) => JSON.parse(fs.readFileSync(raiz(ruta), 'utf8'));

const n = Number(process.argv[2] ?? 1000);
const semilla = Number(process.argv[3] ?? 2026);
if (!Number.isInteger(n) || n < 1 || !Number.isInteger(semilla)) throw new Error('Uso: node scripts/evaluar-informe-ia.ts [perfiles] [semilla]');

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
const limpio = await evaluar(perfiles, (h) => modeloDePrueba(h, null, vetados), vetados);
const fallos = fallosQueSeEscapan(perfiles, vetados);
const conHechos = perfiles.map((p) => hechosInforme(p.entrada)).find((h) => pedirIA(h).pedir && h.define.length > 0);
const terminos = conHechos === undefined ? null : terminosQueSeEscapan(conHechos, vetados);

console.log(
  JSON.stringify(
    {
      prompt: PROMPT_INFORME,
      banco: conBanco ? `borrador (${casos.casos.length} casos)` : `pueblo de ejemplo (${casos.casos.length} casos)`,
      perfiles: n,
      semilla,
      redactor: 'simulado (molde fijo)',
      limpio,
      fallosInyectados: fallos,
      terminosVetados: terminos,
    },
    null,
    2,
  ),
);
