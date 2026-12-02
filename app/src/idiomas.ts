import { textosEjemplo, type Texto, type Registro } from './contrato';
import { escapar } from '../../design/sistema/componentes.mjs';
import es from './es.json';

export { es, escapar };
export const lenguas = { es: 'Castellano', ca: 'Català / Valencià', eu: 'Euskara', gl: 'Galego' } as const;
export type Idioma = Registro['idioma'];
const catalogo = new Map<string, Texto>(textosEjemplo.textos.map(texto => [texto.id, texto as Texto]));

export function elegirIdioma(valor: string | null): Idioma {
  const base = valor?.toLowerCase().split('-')[0];
  return base && Object.prototype.hasOwnProperty.call(lenguas, base) ? base as Idioma : 'es';
}

// Los lectores de pantalla reciben el idioma del texto realmente disponible.
export function editorial(id: string, idioma: Idioma): string {
  const ficha = catalogo.get(id);
  if (!ficha) throw new Error('Falta el texto de la interfaz ' + id);
  const lengua = ficha[idioma] ? idioma : 'es';
  return `<span lang="${lengua}">${escapar(ficha[lengua])}</span>`;
}

export function interpolar(plantilla: string, datos: Record<string, string | number>): string {
  return plantilla.replace(/\{(\w+)\}/g, (original, clave: string) => String(datos[clave] ?? original));
}
