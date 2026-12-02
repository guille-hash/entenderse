import { comprobarVetados, contiene, textosDeCasos, textosDeInterfaz } from '../factory/vetados.ts';
import rotulos from './src/es.json' with { type: 'json' };

const titulosYAcciones = new Set(['tituloPagina', 'verEjemplo', 'continuar', 'verMiMapa', 'regresar',
  'perfil', 'perfilEjemplo', 'ejes', 'tabla', 'revisar', 'volverPortada', 'saltarContenido',
  'retomar', 'otraForma', 'seguirTemporal', 'resumen', 'responderPlaza', 'retomarPlaza', 'revisarPlaza']);

// Producto v2 §6.2 cita ambos bloques para las etiquetas de los polos.
const palabrasDeBloque = ['progresista', 'progresistas', 'conservador', 'conservadora', 'conservadores', 'conservadoras'];

export function revisarRotulos(lista, casos, ejes, textos) {
  const lecturas = Object.entries(rotulos).flatMap(([clave, valor]) =>
    [valor].flat().map(texto => ({ donde: 'app/' + clave, tipo: titulosYAcciones.has(clave) ? 'titulo' : 'texto', texto })));
  lecturas.push(...textosDeInterfaz(textos));
  for (const campo of textosDeCasos(casos)) {
    // La pregunta ocupa el h1, también cuando el banco proporciona una variante.
    lecturas.push(campo.donde.endsWith('.pregunta') ? { ...campo, tipo: 'titulo' } : campo);
  }

  const problemas = [];
  for (const eje of ejes.ejes) {
    lecturas.push({ donde: eje.id + '.nombre', tipo: 'titulo', texto: eje.nombre });
    for (const [lado, polo] of Object.entries(eje.polos)) {
      const donde = eje.id + '.' + lado + '.etiqueta';
      lecturas.push({ donde, tipo: 'texto', texto: polo.etiqueta });
      const bloque = palabrasDeBloque.find(palabra => contiene(polo.etiqueta, palabra));
      if (bloque) problemas.push({ donde, motivo: 'palabra de bloque en el polo (' + bloque + ')' });
    }
  }
  for (const hallazgo of comprobarVetados(lista, lecturas)) {
    problemas.push({ donde: hallazgo.donde, motivo: hallazgo.terminoId });
  }
  return problemas;
}
