import { readFile } from 'node:fs/promises';
import { ArchivoCasos, ArchivoEjes, ArchivoTextos, ArchivoTerminosVetados, Registro, VERSION_CONTRATO } from '../data/schemas/contrato.ts';
import { comprobarVetados, textosDeCasos, textosDeInterfaz } from '../factory/vetados.ts';
import terminos from '../content/terminos-vetados.json' with { type: 'json' };
import rotulos from './src/es.json' with { type: 'json' };

async function ejemplo(nombre, esquema) {
  const ruta = new URL(`../data/ejemplo/${nombre}.json`, import.meta.url);
  const datos = esquema.parse(JSON.parse(await readFile(ruta, 'utf8')));
  if (!datos.meta.datosDeEjemplo) throw new Error(`Falta la marca de datos de ejemplo en ${nombre}.`);
  return datos;
}
const casos = await ejemplo('casos', ArchivoCasos);
const textos = await ejemplo('textos', ArchivoTextos);
await ejemplo('ejes', ArchivoEjes);
await ejemplo('registro', Registro);

const titulosYAcciones = new Set(['tituloPagina', 'verEjemplo', 'continuar', 'verMiMapa', 'regresar',
  'perfil', 'perfilEjemplo', 'ejes', 'tabla', 'revisar', 'volverPortada', 'saltarContenido',
  'retomar', 'otraForma', 'seguirTemporal', 'resumen', 'responderPlaza', 'retomarPlaza', 'revisarPlaza']);
const lecturas = Object.entries(rotulos).flatMap(([clave, valor]) =>
  [valor].flat().map(texto => ({donde: 'app/' + clave, tipo: titulosYAcciones.has(clave) ? 'titulo' : 'texto', texto})));
lecturas.push(...textosDeInterfaz(textos), ...textosDeCasos(casos));
for (const caso of casos.casos) lecturas.push({ donde: caso.id, tipo: 'titulo', texto: caso.pregunta });

const vetados = comprobarVetados(ArchivoTerminosVetados.parse(terminos), lecturas);
if (vetados.length) throw new Error('Revisar texto según C-108: ' + vetados.map(v => v.donde + ' (' + v.terminoId + ')').join(', '));
console.log(`Contrato ${VERSION_CONTRATO}: cuatro archivos de ejemplo validados y comprobación editorial de los rótulos superada.`);
