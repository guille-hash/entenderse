import { readFileSync } from 'node:fs';
import type { Texto } from './src/contrato';
import { TEXTOS_INFORME } from '../core/src/index.ts';
import { palabras } from './src/indice-glosario.ts';

// Propuestas de X-244, X-245, X-247, X-249 y X-315 para C-208. El catálogo prevalece por ID.
const propuestas: Texto[] = [
  { id: 'ficha.elegir', tipo: 'boton', es: 'Consultar por pregunta' },
  { id: 'ficha.completa', tipo: 'boton', es: 'Ver la ficha completa' },
  { id: 'ficha.limite', tipo: 'texto', es: 'Estos enunciados pueden dejar parte de la pregunta sin responder.' },
  { id: 'ficha.a-favor', tipo: 'texto', es: 'A favor, hacia «{polo}».' },
  { id: 'ficha.en-contra', tipo: 'texto', es: 'En contra, hacia «{polo}».' },
  { id: 'ficha.centro', tipo: 'texto', es: 'En el punto medio de la escala de acuerdo.' },
  { id: 'ficha.excluido', tipo: 'texto', es: 'Este enunciado queda fuera del cálculo.' },
  { id: 'ficha.sin-enunciados', tipo: 'texto', es: 'Esta pregunta no tiene enunciados vinculados.' },
  { id: 'ficha.sin-votos', tipo: 'texto', es: 'No consta ninguna votación para esta pregunta.' },
  { id: 'ficha.contrastar', tipo: 'boton', es: 'Contrastar con otra ficha revelada' },
  { id: 'ficha.dos', tipo: 'titulo', es: 'Fuentes de {primera} y {segunda}' },
  { id: 'ficha.una', tipo: 'boton', es: 'Ver solo la ficha de {sigla}' },
  { id: 'ficha.sin-voto', tipo: 'texto', es: 'Sin votación documentada.' },
  { id: 'postal.formatos', tipo: 'texto', es: 'El archivo incluye el mapa, sus márgenes y los puentes. Queda en tu dispositivo sin contraseña, aunque borres tus respuestas.' },
  { id: 'postal.guardar-texto', tipo: 'boton', es: 'Guardar texto TXT' },
  { id: 'postal.error-texto', tipo: 'aviso', es: 'No se ha podido guardar el texto. Puedes volver a intentarlo.' },
  { id: 'datos.borrado-otra', tipo: 'aviso', es: 'Se ha confirmado «Borrar todo» en otra pestaña. Aquí también se han descartado los cambios sin guardar.' },
  { id: 'datos.borrar-pestanas', tipo: 'aviso', es: 'Cierra antes las demás pestañas de Entenderse para que no guarden respuestas pendientes.' },
  { id: 'ficha.eje-personal', tipo: 'texto', es: 'Las preguntas de este eje quedan fuera del porcentaje de coincidencia.' },
];

const obligatorias = [
  ...propuestas.map(f => f.id),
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
  'firmeza.pregunta', 'firmeza.regla', 'firmeza.sin-margen', 'firmeza.clave',
  'firmeza.mapa', 'firmeza.agrupada', 'firmeza.una', 'firmeza.varias',
  'firmeza.pocas-decisiones', 'firmeza.centro-mapa', 'firmeza.centro-decisiones', 'firmeza.distancia-mapa',
  'firmeza.distancia-decisiones', 'firmeza.cambia-de-lado', 'firmeza.define', 'firmeza.firme-fuera',
  'eje.desglose', 'eje.marcas', 'eje.iguales', 'eje.pesos',
  'eje.peso', 'eje.marcadas', 'eje.origen', 'eje.una-de-dos',
  'eje.casos', 'eje.calculo', 'eje.otras', 'eje.peso-parcial',
  'eje.libre', 'eje.salto', 'eje.pendiente', 'eje.antigua',
  'eje.sustituir', 'eje.fuera', 'eje.procedencia', 'eje.abrir',
  'eje.confirmar', 'eje.cancelar',
  ...palabras.map(id => 'termino.' + id),
  'guia.titulo', 'guia.mapa', 'guia.comparacion', 'guia.fuentes',
  'guia.cerrar', 'guia.cobertura', 'guia.validacion',
  'informe.leer', 'informe.ejemplo', 'informe.impresion', 'informe.incluir-citas',
  'informe.respaldo', 'informe.sin-citas', 'informe.impresion-ejemplo', 'informe.fuentes-ejemplo',
  'llegada.privacidad-ejemplo', 'llegada.queda-minuto', 'llegada.quedan-minutos',
  'cobertura.pocos-casos', 'cobertura.pocos-respaldos', 'cobertura.sin-orden',
];

export function reunirTextosRecorrido(fichas: Texto[]): Texto[] {
  const porId = new Map<string, Texto>();
  for (const ficha of fichas) {
    if (porId.has(ficha.id)) throw new Error('Texto repetido del recorrido ' + ficha.id);
    porId.set(ficha.id, ficha);
  }
  return obligatorias.map(id => {
    const texto = porId.get(id);
    if (!texto?.es?.trim()) throw new Error('Falta el texto del recorrido ' + id);
    return texto;
  });
}

export function leerTextosRecorrido(): Texto[] {
  const fichas = ['recorrido', 'informe', 'glosario'].flatMap(nombre => {
    const ruta = new URL(`../content/textos/${nombre}.json`, import.meta.url);
    const archivo: { textos: Texto[] } = JSON.parse(readFileSync(ruta, 'utf8'));
    return archivo.textos;
  });
  for (const texto of propuestas) if (!fichas.some(f => f.id === texto.id)) fichas.push(texto);
  // Propuesta de X-242 para C-208. El catálogo tiene preferencia en cuanto llegue.
  if (!fichas.some(f => f.id === 'cobertura.sin-orden')) fichas.push({
    id: 'cobertura.sin-orden', tipo: 'texto',
    es: 'Con menos de dos porcentajes, el orden no indica cercanía con tus respuestas. Cada candidatura de referencia tiene una letra fija, sorteada para ti. Las propuestas sin porcentaje van por orden de letra. No es una recomendación de voto.',
  });
  return reunirTextosRecorrido(fichas);
}

export function sinNotas(fichas: Texto[]): Texto[] {
  return fichas.map(({ contexto, ...ficha }) => ficha);
}

export function moldesWeb(fichas: Texto[]): Texto[] {
  const moldes = sinNotas(fichas);
  // Transición de C-206 (#113). Hasta que el catálogo retire la frase antigua,
  // omitir solo esa copia literal y solo si está la explicación independiente.
  if (moldes.some(f => f.id === 'comparacion.cita-unica' && f.es.trim())) {
    const copia = ' Una misma cita de la misma fuente cuenta una sola vez, aunque respalde varios enunciados.';
    for (const f of moldes) {
      if (f.id === 'comparacion.alcance' || f.id === 'comparacion.no-apta') f.es = f.es.replace(copia, '');
    }
  }
  return moldes;
}
