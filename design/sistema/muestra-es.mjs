import { texto } from '../direcciones/contenido-es.mjs';

const idioma = 'es';
const formato = new Intl.NumberFormat(idioma);
const hora = new Intl.DateTimeFormat(idioma, {timeZone: 'UTC', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'});

export const muestra = {
  ...texto,
  idioma,
  tituloPagina: 'Sistema de diseño · Entenderse',
  muestra: 'Muestra del sistema de diseño',
  volver: 'Volver arriba',
  indice: 'Secciones de la muestra',
  portada: {...texto.portada, hora: hora.format(Date.UTC(2026, 11, 1, 21, 0))},
  mapa: {
    ...texto.mapa,
    sinDatos: 'Aún no hay información suficiente para situar una posición.',
    formato,
    orientaciones: ['Horizontal, de izquierda a derecha', 'Vertical, de abajo arriba'],
    lectura: (punto, desde, hasta) => `Zona ${punto} de cinco. Margen de ${desde} a ${hasta}.`,
    lecturaPlano: (direccion, titulo, polos, rango) => `${direccion}, ${titulo}. De «${polos[0]}» a «${polos[1]}». ${rango}`,
  },
};
