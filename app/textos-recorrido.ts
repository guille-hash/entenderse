import { readFileSync } from 'node:fs';
import type { Texto } from './src/contrato';
import { TEXTOS_INFORME } from '../core/src/index.ts';
import { palabras, type Palabra } from './src/indice-glosario.ts';

const obligatorias = [
  'datos.copia-temporal-ejemplo', 'datos.banco-ejemplo', 'metodo.titulo', 'metodo.probar',
  'metodo.apertura', 'metodo.turno', 'metodo.opciones', 'metodo.centro',
  'metodo.banda', 'metodo.sorteos', 'metodo.medias', 'metodo.limite',
  'metodo.reto', 'metodo.mapa', 'metodo.respuestas', 'metodo.comparacion',
  'metodo.distancia', 'metodo.empate', 'metodo.version',
  ...palabras.map(id => 'glosario.' + id),
  ...TEXTOS_INFORME, 'informe.intro-ejemplo', 'vacio.informe-pocas', 'datos.imprimir',
  'cobertura.sin', 'cobertura.posiciones', 'cobertura.respuestas', 'cobertura.posible', 'cobertura.imposible',
  'cobertura.orden', 'cobertura.declarado', 'cobertura.revisar', 'cobertura.explicacion', 'cobertura.casos',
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
const firmeza = [
  { id: 'firmeza.pregunta', tipo: 'boton', es: '¿Cuándo destaca una posición?' },
  { id: 'firmeza.regla', tipo: 'texto', es: 'El mapa cuenta cada respuesta. Para destacar una posición hacen falta al menos {minimo} decisiones distintas. El margen debe quedar a un lado del centro ({centro}) y seguir de ese lado al contar cada decisión una sola vez.' },
  { id: 'firmeza.sin-margen', tipo: 'texto', es: 'Si no hay margen, el punto debe quedar en {bajo} o menos, o en {alto} o más. Al contar cada decisión una sola vez debe seguir en ese mismo extremo.' },
  { id: 'firmeza.clave', tipo: 'texto', es: 'La línea de puntos marca el centro. El círculo muestra la posición y la franja, el margen.' },
  { id: 'firmeza.mapa', tipo: 'texto', es: 'En el mapa' },
  { id: 'firmeza.agrupada', tipo: 'texto', es: 'Cada decisión una vez' },
  { id: 'firmeza.una', tipo: 'texto', es: '1 decisión' },
  { id: 'firmeza.varias', tipo: 'texto', es: '{n} decisiones distintas' },
  { id: 'firmeza.pocas-decisiones', tipo: 'texto', es: 'Varias respuestas tratan de la misma decisión. Falta otra distinta.' },
  { id: 'firmeza.centro-mapa', tipo: 'texto', es: 'El margen del mapa incluye el centro.' },
  { id: 'firmeza.centro-decisiones', tipo: 'texto', es: 'Al contar cada decisión una vez, el margen incluye el centro.' },
  { id: 'firmeza.distancia-mapa', tipo: 'texto', es: 'El punto del mapa queda cerca del centro.' },
  { id: 'firmeza.distancia-decisiones', tipo: 'texto', es: 'Al contar cada decisión una vez, el punto queda cerca del centro.' },
  { id: 'firmeza.cambia-de-lado', tipo: 'texto', es: 'Al contar cada decisión una vez, el punto pasa al otro lado del centro.' },
  { id: 'firmeza.define', tipo: 'texto', es: 'Es una de las posiciones firmes que destaca el informe.' },
  { id: 'firmeza.firme-fuera', tipo: 'texto', es: 'La posición es firme. El informe destaca otras {maximo}. Primero cuenta la importancia de los temas, después la distancia al centro.' },
] satisfies Texto[];
const propuestas = [
  ...firmeza,
  { id: 'eje.desglose', tipo: 'boton', es: '¿De dónde sale el {porcentaje}?' },
  { id: 'eje.marcas', tipo: 'texto', es: 'La raya sitúa cada respuesta entre los dos polos. El punto marca la media.' },
  { id: 'eje.iguales', tipo: 'texto', es: 'Todas estas respuestas pesan lo mismo.' },
  { id: 'eje.pesos', tipo: 'texto', es: 'Cada respuesta de este eje pesa 1. Las que vienen de otros ejes pueden pesar menos en la media.' },
  { id: 'eje.peso', tipo: 'texto', es: 'Peso' },
  { id: 'eje.marcadas', tipo: 'texto', es: 'Opciones que cuentan en este eje' },
  { id: 'eje.origen', tipo: 'texto', es: 'Del eje {origen}' },
  { id: 'eje.una-de-dos', tipo: 'texto', es: 'Aquí cuenta una de las dos opciones. Pesa la mitad que si se marcara sola.' },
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
  { id: 'informe.impresion', tipo: 'aviso', es: 'La copia incluye tu mapa y la comparación a ciegas. Si guardas el PDF, queda sin contraseña y no podrás borrarlo desde esta web.' },
  { id: 'informe.incluir-citas', tipo: 'texto', es: 'Incluir mis propias palabras en esta impresión' },
  { id: 'informe.respaldo', tipo: 'boton', es: '¿En qué se basa?' },
  { id: 'informe.sin-citas', tipo: 'texto', es: 'Tus posiciones más firmes. Si diste más peso a algunos temas, van primero.' },
  { id: 'informe.impresion-ejemplo', tipo: 'texto', es: 'La versión para imprimir incluye el mapa y la comparación a ciegas de la persona ficticia.' },
  { id: 'informe.fuentes-ejemplo', tipo: 'texto', es: 'En la web puedes ver los nombres de las propuestas y consultar las fuentes ficticias en cada ficha.' },
  { id: 'llegada.privacidad-ejemplo', tipo: 'texto', es: 'Tus respuestas se quedan en este navegador.' },
  { id: 'llegada.queda-minuto', tipo: 'texto', es: 'Queda cerca de un minuto' },
  { id: 'llegada.quedan-minutos', tipo: 'texto', es: 'Quedan unos {minutos} min' },
  { id: 'cobertura.pocos-casos', tipo: 'texto', es: 'Menos de {minimo} casos en común por eje.' },
  { id: 'cobertura.pocos-respaldos', tipo: 'texto', es: '{casos} casos en común, solo {distintos} con respaldo distinto.' },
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
