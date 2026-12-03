import { existsSync, readFileSync } from 'node:fs';
import type { Texto } from './src/contrato';

// Copia de los rótulos de C-208 necesarios para probar el pueblo mientras se integra su PR.
const muestra = [
  { id: 'situacion.titulo', tipo: 'titulo', es: 'Tu situación' },
  { id: 'situacion.intro-ejemplo', tipo: 'texto', es: 'Si quieres, indica algo de tu vida para que los casos te resulten más cercanos.' },
  { id: 'situacion.garantias', tipo: 'aviso', es: 'Es opcional y no cambia tu mapa. Se guarda solo en este navegador. Si descargas una copia de tus datos, también va en ella.' },
  { id: 'situacion.prefiero-no-decirlo', tipo: 'boton', es: 'Prefiero no decirlo' },
  { id: 'situacion.saltar', tipo: 'boton', es: 'Saltar este paso' },
  { id: 'situacion.guardar', tipo: 'boton', es: 'Seguir con los casos' },
  { id: 'situacion.otro-lado', tipo: 'boton', es: 'Ver el caso desde el otro lado' },
  { id: 'situacion.otro-lado-explica', tipo: 'texto', es: 'Es el mismo caso, contado desde otra vida. Solo es para mirarlo: tu respuesta no cambia.' },
  { id: 'importancia.titulo', tipo: 'titulo', es: 'Lo que más te importa' },
  { id: 'importancia.intro-ejemplo', tipo: 'texto', es: 'Mueve la barra de cada bloque según lo que te importe. Su peso se reparte entre sus temas.' },
  { id: 'importancia.efecto-ejemplo', tipo: 'aviso', es: 'La importancia no mueve tu posición en el mapa. Sirve para comparar tus respuestas con las propuestas.' },
  { id: 'importancia.por-defecto', tipo: 'aviso', es: 'Todos los bloques empiezan con el mismo peso. El que no muevas se queda en ese punto de partida.' },
  { id: 'importancia.poco', tipo: 'texto', es: 'Nada' },
  { id: 'importancia.mucho', tipo: 'texto', es: 'Mucho' },
  { id: 'importancia.nada-explica', tipo: 'aviso', es: 'Con «Nada», este bloque no cuenta al comparar. Si todos los bloques que entran en una comparación están en «Nada», todos sus temas cuentan igual.' },
  { id: 'importancia.valor', tipo: 'texto', es: '{bloque}: {valor} de {maximo}' },
  { id: 'importancia.igualar', tipo: 'boton', es: 'Dejar todos iguales' },
  { id: 'importancia.continuar', tipo: 'boton', es: 'Ver mi mapa' },
] satisfies Texto[];

export function leerTextosRecorrido(): Texto[] {
  const ruta = new URL('../content/textos/recorrido.json', import.meta.url);
  if (!existsSync(ruta)) return muestra;
  const archivo: { textos: Texto[] } = JSON.parse(readFileSync(ruta, 'utf8'));
  const porId = new Map(archivo.textos.map(t => [t.id, t]));
  return muestra.map(ficha => {
    const texto = porId.get(ficha.id);
    if (texto?.es) return texto;
    // El pueblo no incluye vivienda, sanidad ni la selección de temas para la empatía.
    if (ficha.id.endsWith('-ejemplo')) return ficha;
    throw new Error('Falta el texto del recorrido ' + ficha.id);
  });
}
