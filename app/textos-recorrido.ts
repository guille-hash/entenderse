import { readFileSync } from 'node:fs';
import type { Texto } from './src/contrato';

const obligatorias = [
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

// Rótulos específicos del pueblo propuestos para C-208. El catálogo editorial tiene prioridad.
const ejemplo = [
  { id: 'datos.formato-ejemplo', tipo: 'aviso', es: 'Esta versión del pueblo no puede crear una copia con el formato de estos datos. Para conservarlos, no los borres ni abras otra copia en este navegador.' },
  { id: 'datos.anterior-ejemplo', tipo: 'aviso', es: 'Tu copia conserva datos que esta versión del pueblo ya no reconoce. Puedes descargarla, pero no podrás abrirla aquí. Sin contraseña, cualquiera puede leerla en un editor de texto.' },
  { id: 'llegada.intro-ejemplo', tipo: 'texto', es: '¿Cuándo abrirías la biblioteca? Toma dos decisiones y mira tu mapa. Con más casos puedes compararte con varias propuestas a ciegas. Sus nombres solo aparecen si los pides.' },
  { id: 'llegada.privacidad-ejemplo', tipo: 'texto', es: 'Tus respuestas se quedan en este navegador.' },
  { id: 'llegada.biblioteca-ejemplo', tipo: 'texto', es: 'Biblioteca · {total} casos · unos {minutos} min' },
  { id: 'llegada.pueblo-ejemplo', tipo: 'texto', es: 'Pueblo · {total} casos · unos {minutos} min' },
  { id: 'llegada.avance-biblioteca', tipo: 'texto', es: 'Biblioteca · {vistos} de {total} casos vistos' },
  { id: 'llegada.avance-pueblo', tipo: 'texto', es: 'Pueblo · {vistos} de {total} casos vistos' },
  { id: 'llegada.recorrer-ejemplo', tipo: 'boton', es: 'Recorrer el pueblo' },
  { id: 'llegada.seguir-ejemplo', tipo: 'boton', es: 'Seguir por el caso {actual}' },
  { id: 'llegada.casos-ejemplo', tipo: 'texto', es: 'El recorrido del pueblo incluye los casos de la biblioteca. Puedes seguir donde lo dejaste sin repetirlos.' },
  { id: 'vacio.dudas', tipo: 'texto', es: 'Has marcado «No lo tengo claro». Cada duda cuenta en su eje sin situarte en ningún punto.' },
  { id: 'vacio.saltos', tipo: 'texto', es: 'En este recorrido solo has saltado casos. Puedes volver a ellos cuando quieras.' },
  { id: 'vacio.version', tipo: 'texto', es: 'Algunas respuestas son de una versión anterior de los casos y ya no cuentan. Vuelve a responderlos para ver tu mapa.' },
] satisfies Texto[];

export function leerTextosRecorrido(): Texto[] {
  const porId = new Map<string, Texto>();
  for (const nombre of ['recorrido', 'informe']) {
    const ruta = new URL(`../content/textos/${nombre}.json`, import.meta.url);
    const archivo: { textos: Texto[] } = JSON.parse(readFileSync(ruta, 'utf8'));
    for (const ficha of archivo.textos) {
      if (porId.has(ficha.id)) throw new Error('Texto repetido del recorrido ' + ficha.id);
      porId.set(ficha.id, ficha);
    }
  }
  const textos = obligatorias.map(id => {
    const texto = porId.get(id);
    if (!texto?.es) throw new Error('Falta el texto del recorrido ' + id);
    return texto;
  });
  return [...textos, ...ejemplo.map(ficha => porId.get(ficha.id) ?? ficha)];
}
