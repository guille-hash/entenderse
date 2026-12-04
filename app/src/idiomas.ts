import { textosEjemplo, type Texto, type Registro } from './contrato';
import { escapar } from '../../design/sistema/componentes.mjs';
import type { ClaveRotulo, Rotulos } from '../rotulos';

export { escapar };
export const lenguas = { es: 'Castellano', ca: 'Català/Valencià', eu: 'Euskara', gl: 'Galego' } as const;
export type Idioma = Registro['idioma'];
type Ficha = Pick<Texto, Idioma>;
export type { ClaveRotulo } from '../rotulos';
declare const __ROTULOS_ENTENDERSE__: Rotulos;
declare const __TEXTOS_RECORRIDO__: Texto[];
const rotulos = __ROTULOS_ENTENDERSE__;
export interface TextoLocalizado { texto: string; lang: Idioma }
// El banco del pueblo contiene nombres y polos en castellano, incluso al traducir los rótulos.
export const delBanco = (texto: string): TextoLocalizado => ({ texto, lang: 'es' });
type Campos = Record<string, number | TextoLocalizado>;
const catalogo = new Map<string, Texto>([...textosEjemplo.textos, ...__TEXTOS_RECORRIDO__].map(texto => [texto.id, texto as Texto]));

export function elegirIdioma(valor: string | null): Idioma {
  const base = valor?.toLowerCase().split('-')[0];
  return base && Object.prototype.hasOwnProperty.call(lenguas, base) ? base as Idioma : 'es';
}

function localizar(ficha: Ficha, idioma: Idioma): TextoLocalizado {
  const traduccion = ficha[idioma];
  return traduccion ? { texto: traduccion, lang: idioma } : { texto: ficha.es, lang: 'es' };
}

export function rotulo(clave: ClaveRotulo, idioma: Idioma): TextoLocalizado {
  return localizar(rotulos[clave], idioma);
}

export function recuento(clave: 'respuestas' | 'dudas', n: number, idioma: Idioma): string {
  const plural = rotulo(clave, idioma);
  const forma = new Intl.PluralRules(plural.lang).select(n) === 'one'
    ? rotulo(clave === 'respuestas' ? 'respuesta' : 'duda', plural.lang) : plural;
  return marcado(forma, { n });
}

export function fecha(iso: string, idioma: Idioma) {
  return new Intl.DateTimeFormat(idioma, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));
}

// Las cifras siguen a la frase. Un nombre del banco puede tener otra lengua dentro de ella.
export function marcado({ texto, lang }: TextoLocalizado, campos: Campos = {}): string {
  const contenido = escapar(texto).replace(/\{(\w+)\}/g, (original: string, clave: string) => {
    const valor = campos[clave];
    if (valor === undefined) return original;
    if (typeof valor === 'number') return valor.toLocaleString([lang, 'es']);
    return valor.lang === lang ? escapar(valor.texto) : `<span lang="${valor.lang}">${escapar(valor.texto)}</span>`;
  });
  return `<span lang="${lang}">${contenido}</span>`;
}

export function rotulosHtml(idioma: Idioma) {
  return (clave: ClaveRotulo, campos?: Campos) => marcado(rotulo(clave, idioma), campos);
}

export function textoEditorial(id: string, idioma: Idioma): TextoLocalizado {
  const ficha = catalogo.get(id);
  if (!ficha) throw new Error('Falta el texto de la interfaz ' + id);
  return localizar(ficha, idioma);
}

export function editorial(id: string, idioma: Idioma, campos?: Campos): string {
  return marcado(textoEditorial(id, idioma), campos);
}
