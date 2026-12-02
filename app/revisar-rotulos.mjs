import { comprobarVetados, contiene, textosDeCasos, textosDeInterfaz } from '../factory/vetados.ts';
import { Texto } from '../data/schemas/contrato.ts';
import rotulos from './src/rotulos.json' with { type: 'json' };

const lenguas = Texto.pick({ es: true, ca: true, eu: true, gl: true });
const textosLargos = new Set(['sinJs', 'entrada', 'privacidad', 'temporal', 'falloGuardado', 'revisarRespuesta', 'revisarBorrador',
  'selecciona', 'limiteTexto', 'parecidas', 'faltaTexto', 'faltaParecida', 'introMapa', 'introVacio', 'explicaEscala',
  'insuficiente', 'avisoResumen', 'lecturaPlano', 'margenesPlano', 'faltaUnEje', 'faltanDosEjes', 'procedencia',
  'fuentesDelPueblo', 'explicaPostal', 'falloImagen', 'sinPuentes', 'imagenDelEnlace']);

// Palabras enteras para distinguir las etiquetas políticas de «progresivo» o «conservado».
const palabrasDeBloque = [
  'progresista', 'progresistas', 'progresismo', 'progresismos',
  'conservador', 'conservadora', 'conservadores', 'conservadoras', 'conservadurismo', 'conservadurismos',
];

export function revisarRotulos(lista, casos, ejes, textos, catalogo = rotulos) {
  const problemas = [];
  const fichas = Object.entries(catalogo).map(([clave, ficha]) => {
    const traducciones = lenguas.parse(ficha);
    const id = 'app/' + clave;
    const huecos = /\{\w+\}/g;
    const originales = new Set(traducciones.es.match(huecos));
    for (const [idioma, texto] of Object.entries(traducciones)) {
      const donde = id + '.' + idioma;
      if (/[{}]/.test(texto.replace(huecos, ''))) {
        problemas.push({ donde, motivo: 'campo entre llaves no válido (usa letras ASCII, dígitos o guion bajo)' });
      }
      if (idioma === 'es') continue;
      const traducidos = new Set(texto.match(huecos));
      for (const campo of originales.difference(traducidos)) problemas.push({ donde, motivo: 'falta ' + campo });
      for (const campo of traducidos.difference(originales)) problemas.push({ donde, motivo: 'sobra ' + campo });
    }
    return { id, tipo: textosLargos.has(clave) ? 'texto' : 'titulo', ...traducciones };
  });
  const lecturas = [...textosDeInterfaz({ textos: fichas }), ...textosDeInterfaz(textos)];
  for (const campo of textosDeCasos(casos)) {
    // La pregunta ocupa el h1, también cuando el banco proporciona una variante.
    lecturas.push(campo.donde.endsWith('.pregunta') ? { ...campo, tipo: 'titulo' } : campo);
  }

  for (const eje of ejes.ejes) {
    lecturas.push({ donde: eje.id + '.nombre', tipo: 'titulo', texto: eje.nombre });
    for (const [lado, polo] of Object.entries(eje.polos)) {
      const donde = eje.id + '.' + lado + '.etiqueta';
      lecturas.push({ donde, tipo: 'titulo', texto: polo.etiqueta });
      const bloque = palabrasDeBloque.find(palabra => contiene(polo.etiqueta, palabra));
      if (bloque) problemas.push({ donde, motivo: 'palabra de bloque en el polo (' + bloque + ')' });
    }
  }
  for (const hallazgo of comprobarVetados(lista, lecturas)) {
    problemas.push({ donde: hallazgo.donde, motivo: hallazgo.terminoId });
  }
  return problemas;
}
