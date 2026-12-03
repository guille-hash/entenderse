import { readFileSync } from 'node:fs';
import type { Texto } from './src/contrato';
import { TEXTOS_INFORME } from '../core/src/index.ts';
import { palabras, type Palabra } from './src/indice-glosario.ts';

const obligatorias = [
  ...palabras.map(id => 'glosario.' + id),
  ...TEXTOS_INFORME, 'vacio.informe-pocas', 'datos.imprimir',
  'datos.anterior-ejemplo', 'llegada.intro-ejemplo', 'llegada.biblioteca-ejemplo', 'llegada.pueblo-ejemplo',
  'llegada.avance-biblioteca', 'llegada.avance-pueblo', 'llegada.recorrer-ejemplo', 'llegada.seguir-ejemplo',
  'llegada.casos-ejemplo', 'vacio.dudas', 'vacio.saltos', 'vacio.version',
  'situacion.intro-ejemplo', 'importancia.intro-ejemplo', 'importancia.efecto-ejemplo',
  'datos.clave-ejemplo', 'datos.repetir-ejemplo', 'datos.sin-clave-ejemplo', 'datos.con-clave-ejemplo',
  'datos.distintas-ejemplo', 'datos.cambios-ejemplo', 'datos.fallo-ejemplo', 'datos.temporal-ejemplo',
  'vacio.sin-respuestas', 'vacio.no-existe', 'vacio.sin-conexion', 'vacio.sin-conexion-temporal',
  'llegada.que-no-es', 'llegada.datos', 'llegada.saber-mas',
  'situacion.titulo', 'situacion.garantias', 'situacion.prefiero-no-decirlo', 'situacion.saltar',
  'situacion.guardar', 'situacion.otro-lado', 'situacion.otro-lado-explica', 'importancia.titulo',
  'importancia.por-defecto', 'importancia.poco', 'importancia.mucho', 'importancia.nada-explica',
  'importancia.valor', 'importancia.igualar', 'importancia.continuar', 'datos.titulo',
  'datos.donde', 'datos.copia', 'datos.copia-explica', 'datos.contrasena',
  'datos.cargar', 'datos.cargar-confirma', 'datos.cargar-si', 'datos.cargar-no',
  'datos.contrasena-mal', 'datos.archivo-mal', 'datos.cargado', 'datos.borrar',
  'datos.borrar-confirma', 'datos.borrar-si', 'datos.borrar-no', 'datos.borrado',
];

// Rótulos propuestos para C-208. El catálogo editorial tiene prioridad.
const nombres: Record<Palabra, string> = {
  caso: 'Caso', eje: 'Eje', polo: 'Polo', posicion: 'Posición', margen: 'Margen de incertidumbre',
  'comparacion-a-ciegas': 'Comparación a ciegas', coincidencia: 'Coincidencia', cobertura: 'Cobertura',
  empate: 'Empate', 'criterio-propio': 'Criterio propio', puente: 'Puente', enunciado: 'Enunciado',
  'posicion-declarada': 'Posición declarada', votacion: 'Votación', legislatura: 'Legislatura',
  'pendiente-de-validacion': 'Pendiente de validación',
};
const propuestas = [
  ...palabras.map(id => ({ id: 'termino.' + id, tipo: 'titulo' as const, es: nombres[id] })),
  { id: 'guia.titulo', tipo: 'titulo', es: 'Glosario' },
  { id: 'guia.mapa', tipo: 'titulo', es: 'Casos y mapa' },
  { id: 'guia.comparacion', tipo: 'titulo', es: 'Comparación' },
  { id: 'guia.fuentes', tipo: 'titulo', es: 'Fuentes' },
  { id: 'guia.cerrar', tipo: 'boton', es: 'Cerrar' },
  { id: 'guia.cobertura', tipo: 'boton', es: '¿Cuándo se muestra un porcentaje?' },
  { id: 'guia.validacion', tipo: 'boton', es: '¿Qué significa «pendiente de validación»?' },
  { id: 'datos.formato-ejemplo', tipo: 'aviso', es: 'Esta versión del pueblo no puede crear una copia con el formato de estos datos. Para conservarlos, no los borres ni abras otra copia en este navegador.' },
  { id: 'informe.leer', tipo: 'boton', es: 'Leer el informe' },
  { id: 'informe.ejemplo', tipo: 'titulo', es: 'El informe de una persona ficticia' },
  { id: 'informe.intro-ejemplo', tipo: 'texto', es: 'Estás leyendo un ejemplo resuelto. Las respuestas y las palabras son de una persona inventada.' },
  { id: 'informe.impresion', tipo: 'aviso', es: 'La versión para imprimir incluye el mapa y la comparación a ciegas. Puede contener tus propias palabras. Si la guardas en PDF, queda sin contraseña y no se borra desde esta web.' },
  { id: 'informe.impresion-ejemplo', tipo: 'texto', es: 'La versión para imprimir incluye el mapa y la comparación a ciegas de la persona ficticia.' },
  { id: 'informe.fuentes-ejemplo', tipo: 'texto', es: 'En la web puedes ver los nombres de las propuestas y consultar las fuentes ficticias en cada ficha.' },
  { id: 'llegada.privacidad-ejemplo', tipo: 'texto', es: 'Tus respuestas se quedan en este navegador.' },
] satisfies Texto[];

export function leerTextosRecorrido(): Texto[] {
  const porId = new Map<string, Texto>();
  for (const nombre of ['recorrido', 'informe', 'glosario']) {
    const ruta = new URL(`../content/textos/${nombre}.json`, import.meta.url);
    const archivo: { textos: Texto[] } = JSON.parse(readFileSync(ruta, 'utf8'));
    for (const ficha of archivo.textos) {
      if (porId.has(ficha.id)) throw new Error('Texto repetido del recorrido ' + ficha.id);
      porId.set(ficha.id, ficha);
    }
  }
  const textos = obligatorias.map(id => {
    const texto = porId.get(id);
    if (!texto?.es.trim()) throw new Error('Falta el texto del recorrido ' + id);
    return texto;
  });
  return [...textos, ...propuestas.map(ficha => porId.get(ficha.id) ?? ficha)];
}
