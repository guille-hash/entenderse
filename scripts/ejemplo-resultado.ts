/**
 * Calcula con el motor el resultado de la persona de ejemplo y lo escribe en
 * data/ejemplo/resultado.json (`npm run ejemplo`), para que la web tenga un
 * resultado real con el que trabajar. La prueba del motor falla si no está al día.
 */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { calcular } from '../core/src/index.ts';
import {
  ArchivoCandidaturas,
  ArchivoCasos,
  ArchivoEjes,
  ArchivoEnunciados,
  ArchivoLegislatura,
  ArchivoPosiciones,
  Registro,
} from '../data/schemas/contrato.ts';

const ruta = (archivo: string) => fileURLToPath(new URL(`../data/ejemplo/${archivo}`, import.meta.url));
const leer = (archivo: string): unknown => JSON.parse(fs.readFileSync(ruta(archivo), 'utf8'));

export function resultadoDeEjemplo(): string {
  const resultado = calcular({
    ejes: ArchivoEjes.parse(leer('ejes.json')),
    casos: ArchivoCasos.parse(leer('casos.json')),
    registro: Registro.parse(leer('registro.json')),
    candidaturas: {
      candidaturas: ArchivoCandidaturas.parse(leer('candidaturas.json')),
      enunciados: ArchivoEnunciados.parse(leer('enunciados.json')),
      posiciones: ArchivoPosiciones.parse(leer('posiciones.json')),
      referencia: ArchivoLegislatura.parse(leer('legislatura.json')).referencia,
    },
  });
  return `${JSON.stringify(resultado, null, 2)}\n`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  fs.writeFileSync(ruta('resultado.json'), resultadoDeEjemplo());
  console.log('data/ejemplo/resultado.json escrito');
}
