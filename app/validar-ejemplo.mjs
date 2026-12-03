import { readFile } from 'node:fs/promises';
import {
  ArchivoCandidaturas, ArchivoCasos, ArchivoEjes, ArchivoEnunciados, ArchivoFuentes, ArchivoLegislatura,
  ArchivoPosiciones, ArchivoSituaciones, ArchivoTextos, ArchivoTerminosVetados, Registro, VERSION_CONTRATO,
} from '../data/schemas/contrato.ts';
import { comprobarIntegridad } from '../data/schemas/integridad.ts';
import { revisarRotulos } from './revisar-rotulos.mjs';
import { prepararRotulos } from './rotulos.ts';
import { leerTextosRecorrido } from './textos-recorrido.ts';
import terminos from '../content/terminos-vetados.json' with { type: 'json' };
import comparacion from '../content/textos/comparacion.json' with { type: 'json' };
import interfaz from '../content/textos/interfaz.json' with { type: 'json' };

async function ejemplo(nombre, esquema) {
  const ruta = new URL(`../data/ejemplo/${nombre}.json`, import.meta.url);
  const datos = esquema.parse(JSON.parse(await readFile(ruta, 'utf8')));
  if (!datos.meta.datosDeEjemplo) throw new Error(`Falta la marca de datos de ejemplo en ${nombre}.`);
  return datos;
}
const casos = await ejemplo('casos', ArchivoCasos);
const situaciones = await ejemplo('situaciones', ArchivoSituaciones);
const textos = await ejemplo('textos', ArchivoTextos);
const ejes = await ejemplo('ejes', ArchivoEjes);
await ejemplo('registro', Registro);
const candidaturas = await ejemplo('candidaturas', ArchivoCandidaturas);
const enunciados = await ejemplo('enunciados', ArchivoEnunciados);
const posiciones = await ejemplo('posiciones', ArchivoPosiciones);
await ejemplo('legislatura', ArchivoLegislatura);
const fuentes = await ejemplo('fuentes', ArchivoFuentes);

const referencias = comprobarIntegridad({ casos, situaciones, candidaturas, enunciados, posiciones, fuentes });
if (referencias.length) throw new Error(referencias.join('\n'));

const plantillas = ArchivoTextos.parse(comparacion);
const catalogo = prepararRotulos(ArchivoTextos.parse(interfaz).textos);
const etiquetasSituacion = situaciones.situaciones.map(s => ({ id: 'situacion.' + s.id, tipo: 'boton', es: s.texto }));
const etiquetasPesos = [...ejes.bloques, ...ejes.temas].map(b => ({ id: 'importancia.' + b.id, tipo: 'titulo', es: b.nombre }));
const textosVisibles = [...textos.textos, ...plantillas.textos, ...leerTextosRecorrido(), ...etiquetasSituacion, ...etiquetasPesos];
const problemas = revisarRotulos(ArchivoTerminosVetados.parse(terminos), casos, ejes, { textos: textosVisibles }, catalogo);
if (problemas.length) throw new Error('Revisar los rótulos: ' + problemas.map(p => p.donde + ' (' + p.motivo + ')').join(', '));
console.log(`Contrato ${VERSION_CONTRATO}: diez archivos de ejemplo validados y comprobación editorial de los rótulos superada.`);
