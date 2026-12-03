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
] satisfies Texto[];

export function leerTextosSituacion(): Texto[] {
  const ruta = new URL('../content/textos/recorrido.json', import.meta.url);
  if (!existsSync(ruta)) return muestra;
  const archivo: { textos: Texto[] } = JSON.parse(readFileSync(ruta, 'utf8'));
  const porId = new Map(archivo.textos.map(t => [t.id, t]));
  return muestra.map(ficha => {
    const texto = porId.get(ficha.id);
    if (texto?.es) return texto;
    // La introducción completa anuncia el caso de vivienda, ausente de este banco ficticio.
    if (ficha.id === 'situacion.intro-ejemplo') return ficha;
    throw new Error('Falta el texto del recorrido ' + ficha.id);
  });
}
