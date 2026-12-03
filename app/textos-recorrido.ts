import { readFileSync } from 'node:fs';
import type { Texto } from './src/contrato';
import { TEXTOS_INFORME } from '../core/src/index.ts';
import { palabras, type Palabra } from './src/indice-glosario.ts';

const obligatorias = [
  ...palabras.map(id => 'glosario.' + id),
  ...TEXTOS_INFORME, 'vacio.informe-pocas', 'datos.imprimir',
  'datos.formato-ejemplo', 'datos.anterior-ejemplo', 'llegada.intro-ejemplo', 'llegada.biblioteca-ejemplo', 'llegada.pueblo-ejemplo',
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
  { id: 'datos.copia-temporal-ejemplo', tipo: 'texto', es: 'La copia solo incluye los datos de esta pestaña. Sin contraseña, cualquiera que tenga el archivo puede leer tus respuestas. Con contraseña, el archivo queda cifrado. Si la olvidas, no podrás abrirlo.' },
  { id: 'datos.banco-ejemplo', tipo: 'aviso', es: 'No hemos podido comprobar que los datos guardados sean de este pueblo. Los dejamos intactos. Puedes descargar las respuestas de esta pestaña en «Tus datos».' },
  { id: 'metodo.titulo', tipo: 'titulo', es: 'Cómo se calcula' },
  { id: 'metodo.probar', tipo: 'texto', es: 'Mueve las barras de dos respuestas inventadas. Fíjate en el punto y en la banda rayada. Tu mapa no cambia.' },
  { id: 'metodo.apertura', tipo: 'texto', es: 'Horario de la biblioteca' },
  { id: 'metodo.turno', tipo: 'texto', es: 'Turno del equipo' },
  { id: 'metodo.opciones', tipo: 'boton', es: '¿Qué opciones representan las barras?' },
  { id: 'metodo.centro', tipo: 'texto', es: 'A medio camino entre estas dos opciones.' },
  { id: 'metodo.banda', tipo: 'boton', es: '¿De dónde sale la banda?' },
  { id: 'metodo.sorteos', tipo: 'texto', es: 'Aquí las dos respuestas pesan igual. El programa forma {veces} parejas por sorteo y calcula sus medias. En cada pareja puede repetirse una respuesta. Con los mismos datos, el sorteo siempre da el mismo resultado.' },
  { id: 'metodo.medias', tipo: 'texto', es: 'Si salen las dos, la media es {punto}. Si se repite la primera, es {primera}. Si se repite la segunda, es {segunda}.' },
  { id: 'metodo.limite', tipo: 'texto', es: 'La banda va de un extremo al otro del {nivel} central de las medias. Con respuestas iguales se queda en un punto. Eso no garantiza que pienses igual en otros casos.' },
  { id: 'metodo.reto', tipo: 'texto', es: 'Prueba a poner las dos barras en el centro y luego una en cada extremo. El punto queda en el mismo sitio. Lo que cambia es el margen.' },
  { id: 'metodo.mapa', tipo: 'boton', es: '¿Qué cuenta en mi mapa?' },
  { id: 'metodo.respuestas', tipo: 'texto', es: 'Solo cuentan las opciones que marcas en la versión actual de cada caso. Si marcas dos parecidas, se toma el punto medio en el eje del caso. Saltar un caso o cambiar «Tu situación» no añade ningún valor.' },
  { id: 'metodo.comparacion', tipo: 'boton', es: '¿Cómo se mide la coincidencia?' },
  { id: 'metodo.distancia', tipo: 'texto', es: 'Solo entran los ejes comparables. En cada tema se mide la distancia media entre tus respuestas y las posturas documentadas de una propuesta. Cuanto menor es la distancia, mayor es la coincidencia.' },
  { id: 'metodo.empate', tipo: 'texto', es: 'Se comprueba el orden con otras dos medidas. Hay empate si cambia el primer puesto o si el margen de la primera propuesta se solapa con el de otra.' },
  { id: 'metodo.version', tipo: 'texto', es: 'Versión {version} del motor de cálculo.' },
  { id: 'cobertura.actual', tipo: 'texto', es: 'Hay {casos} en común. El mínimo de {minimoCasos} se alcanza en {listos} de los {minimoEjes} necesarios.' },
  { id: 'cobertura.tema', tipo: 'texto', es: '{tema} · {casos} en común' },
  { id: 'cobertura.orden', tipo: 'texto', es: 'Las propuestas sin porcentaje van al final por orden de letra.' },
  { id: 'cobertura.declarado', tipo: 'texto', es: 'Aquí se compara lo declarado. Las votaciones se consultan por separado en cada ficha.' },
  { id: 'cobertura.sin', tipo: 'texto', es: 'Sin porcentaje' },
  { id: 'cobertura.posiciones', tipo: 'texto', es: 'Faltan posiciones documentadas, incluso si respondes a todos los casos.' },
  { id: 'cobertura.respuestas', tipo: 'texto', es: 'Faltan opciones elegidas en casos donde se conoce la posición de esta propuesta.' },
  { id: 'cobertura.posible', tipo: 'texto', es: 'Ninguna candidatura tiene posiciones documentadas en suficientes casos de los que has respondido. Con una opción elegida en cada caso, habría porcentaje para {posibles} de {total} propuestas.' },
  { id: 'cobertura.imposible', tipo: 'texto', es: 'Ninguna candidatura llega al mínimo con las posiciones documentadas, aunque respondas a todos los casos. Puedes seguir con tu mapa.' },
  { id: 'cobertura.revisar', tipo: 'boton', es: 'Mis respuestas por eje' },
  { id: 'cobertura.explicacion', tipo: 'texto', es: 'Casos de esta versión en los que has elegido alguna opción. Cada caso cuenta una vez en su eje principal, aunque marques dos opciones parecidas. Puedes abrir cada eje para revisar los casos.' },
  { id: 'cobertura.casos', tipo: 'texto', es: '{elegidos} de {total}' },
  { id: 'eje.casos', tipo: 'boton', es: 'Ver casos' },
  { id: 'eje.calculo', tipo: 'texto', es: 'El punto es una media. En los casos de este eje, dos opciones parecidas cuentan como una respuesta a medio camino entre ambas. Las dudas y los saltos quedan fuera de la media.' },
  { id: 'eje.otras', tipo: 'texto', es: 'Del eje {origen}. Aquí aparecen solo las opciones que también cuentan en {destino}.' },
  { id: 'eje.peso-parcial', tipo: 'texto', es: 'En {destino} esta opción tiene menos peso que en {origen}.' },
  { id: 'eje.libre', tipo: 'texto', es: 'Con palabras propias. Para el mapa cuentan las opciones marcadas.' },
  { id: 'eje.salto', tipo: 'texto', es: 'Caso saltado' },
  { id: 'eje.pendiente', tipo: 'texto', es: 'Sin responder' },
  { id: 'eje.antigua', tipo: 'aviso', es: 'La respuesta de una versión anterior queda fuera del mapa.' },
  { id: 'eje.sustituir', tipo: 'aviso', es: 'Hay una respuesta de una versión anterior. Si confirmas otra o saltas el caso, la sustituirás. Antes puedes ir a «Tus datos» para guardar una copia.' },
  { id: 'eje.fuera', tipo: 'texto', es: 'Estos casos quedan fuera del recorrido del pueblo. Aquí son de solo lectura.' },
  { id: 'eje.procedencia', tipo: 'aviso', es: 'Casos redactados con IA, pendientes de validación humana.' },
  { id: 'eje.abrir', tipo: 'boton', es: 'Abrir el caso' },
  { id: 'eje.confirmar', tipo: 'boton', es: 'Guardar y volver' },
  { id: 'eje.cancelar', tipo: 'boton', es: 'Volver sin guardar' },
  ...palabras.map(id => ({ id: 'termino.' + id, tipo: 'titulo' as const, es: nombres[id] })),
  { id: 'guia.titulo', tipo: 'titulo', es: 'Glosario' },
  { id: 'guia.mapa', tipo: 'titulo', es: 'Casos y mapa' },
  { id: 'guia.comparacion', tipo: 'titulo', es: 'Comparación' },
  { id: 'guia.fuentes', tipo: 'titulo', es: 'Fuentes' },
  { id: 'guia.cerrar', tipo: 'boton', es: 'Cerrar' },
  { id: 'guia.cobertura', tipo: 'boton', es: '¿Cuándo se muestra un porcentaje?' },
  { id: 'guia.validacion', tipo: 'boton', es: '¿Qué significa «pendiente de validación»?' },
  { id: 'informe.leer', tipo: 'boton', es: 'Leer el informe' },
  { id: 'informe.ejemplo', tipo: 'titulo', es: 'El informe de una persona ficticia' },
  { id: 'informe.intro-ejemplo', tipo: 'texto', es: 'Estás leyendo un ejemplo resuelto. Las respuestas y las palabras son de una persona inventada. El informe no te dice qué pensar ni a quién votar.' },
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
