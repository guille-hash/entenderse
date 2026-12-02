import { readFile } from 'node:fs/promises';
import { ArchivoCasos, ArchivoEjes, ArchivoTextos, ArchivoTerminosVetados, Registro, VERSION_CONTRATO } from '../data/schemas/contrato.ts';
import { revisarRotulos } from './revisar-rotulos.mjs';
import terminos from '../content/terminos-vetados.json' with { type: 'json' };

async function ejemplo(nombre, esquema) {
  const ruta = new URL(`../data/ejemplo/${nombre}.json`, import.meta.url);
  const datos = esquema.parse(JSON.parse(await readFile(ruta, 'utf8')));
  if (!datos.meta.datosDeEjemplo) throw new Error(`Falta la marca de datos de ejemplo en ${nombre}.`);
  return datos;
}
const casos = await ejemplo('casos', ArchivoCasos);
const textos = await ejemplo('textos', ArchivoTextos);
const ejes = await ejemplo('ejes', ArchivoEjes);
await ejemplo('registro', Registro);

const problemas = revisarRotulos(ArchivoTerminosVetados.parse(terminos), casos, ejes, textos);
if (problemas.length) throw new Error('Revisar los rótulos: ' + problemas.map(p => p.donde + ' (' + p.motivo + ')').join(', '));
console.log(`Contrato ${VERSION_CONTRATO}: cuatro archivos de ejemplo validados y comprobación editorial de los rótulos superada.`);
