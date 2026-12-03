import { ejes, texto } from '../direcciones/contenido-es.mjs';
import interfaz from '../../content/textos/interfaz.json' with {type: 'json'};
import { prepararRotulos } from '../../app/rotulos.ts';

const idioma = 'es';
const rotulos = prepararRotulos(interfaz.textos);
const formato = new Intl.NumberFormat(idioma, {style: 'percent', maximumFractionDigits: 1});
const hora = new Intl.DateTimeFormat(idioma, {timeZone: 'UTC', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'});

// La primera tira ilustra una posición y un límite que caen entre dos enteros.
export const ejesMuestra = ejes.map(eje => eje.id === 'D01' ? {...eje, desde: 1.4, punto: 2.5} : eje);

export const muestra = {
  ...texto,
  idioma,
  tema: rotulos.tema.es,
  temas: [rotulos.sistema.es, rotulos.claro.es, rotulos.oscuro.es],
  tituloPagina: 'Sistema de diseño · Entenderse',
  muestra: 'Muestra del sistema de diseño',
  volver: 'Volver arriba',
  indice: 'Secciones de la muestra',
  portada: {...texto.portada, hora: hora.format(Date.UTC(2026, 11, 1, 21, 0))},
  mapa: {
    ...texto.mapa,
    sinDatos: 'Aún no hay información suficiente para situar una posición.',
    sinMargen: 'Sin estimar',
    avisoSinMargen: 'Aún falta información para estimar el margen de duda.',
    escala: 'El 0 % corresponde al primer polo de cada eje y el 100 % al segundo.',
    aviso: 'Este resumen comprime el perfil. Solo muestra economía y energía. Cada barra indica el margen de uno de los dos ejes.',
    formato,
    orientaciones: [rotulos.horizontal.es, rotulos.vertical.es],
    lectura: (punto, margen) => `La posición está al ${punto} del recorrido. Margen de duda (${margen}).`,
    lecturaPlano: (direccion, titulo, polos, rango) => `${direccion}. El eje «${titulo}» va de «${polos[0]}» a «${polos[1]}». ${rango}`,
  },
};
