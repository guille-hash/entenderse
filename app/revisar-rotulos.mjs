import { comprobarVetados, contiene, textosDeCasos, textosDeInterfaz } from '../factory/vetados.ts';
import { Texto } from '../data/schemas/contrato.ts';
import rotulos from './src/rotulos.json' with { type: 'json' };

const lenguas = Texto.pick({ es: true, ca: true, eu: true, gl: true });
const textosLargos = new Set(['sinJs', 'entrada', 'privacidad', 'temporal', 'falloGuardado', 'revisarRespuesta', 'revisarBorrador',
  'selecciona', 'limiteTexto', 'parecidas', 'faltaTexto', 'faltaParecida', 'introMapa', 'introVacio', 'explicaEscala',
  'insuficiente', 'avisoResumen', 'lecturaPlano', 'margenesPlano', 'faltaUnEje', 'faltanDosEjes', 'procedencia']);

// Palabras enteras para distinguir las etiquetas políticas de «progresivo» o «conservado».
const palabrasDeBloque = [
  'progresista', 'progresistas', 'progresismo', 'progresismos',
  'conservador', 'conservadora', 'conservadores', 'conservadoras', 'conservadurismo', 'conservadurismos',
];

export function revisarRotulos(lista, casos, ejes, textos, catalogo = rotulos) {
  const fichas = Object.entries(catalogo).map(([clave, ficha]) => ({
    id: 'app/' + clave, tipo: textosLargos.has(clave) ? 'texto' : 'titulo', ...lenguas.parse(ficha),
  }));
  const lecturas = [...textosDeInterfaz({ textos: fichas }), ...textosDeInterfaz(textos)];
  for (const campo of textosDeCasos(casos)) {
    // La pregunta ocupa el h1, también cuando el banco proporciona una variante.
    lecturas.push(campo.donde.endsWith('.pregunta') ? { ...campo, tipo: 'titulo' } : campo);
  }

  const problemas = [];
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
