import { editorial, rotulosHtml, type Idioma } from './idiomas';
import { indice, palabras, type Palabra } from './indice-glosario';

export function enlaceGlosario(rotulo: string, palabra?: Palabra) {
  const destino = palabra ? 'glosario-' + palabra : 'glosario';
  return `<a class="enlace consultar" aria-haspopup="dialog" href="#${destino}">${rotulo}</a>`;
}

export function enlaceMetodo(idioma: Idioma) {
  return `<a class="enlace consultar" aria-haspopup="dialog" href="#metodo">${editorial('metodo.titulo', idioma)}</a>`;
}

export const termino = (ruta: string) => palabras.find(p => ruta === 'glosario-' + p);

export function entradas(idioma: Idioma, seleccion?: Palabra) {
  // Primero la definición solicitada. Las demás conservan su orden dentro de cada grupo.
  const grupos = Object.entries(indice).map(([grupo, lista]) => {
    const destacada = lista.some(id => id === seleccion);
    const orden = destacada ? [seleccion!, ...lista.filter(id => id !== seleccion)] : lista;
    const filas = orden.map(id => `<details${id === seleccion ? ' open' : ''}>
      <summary id="termino-${id}">${editorial('termino.' + id, idioma)}<i aria-hidden="true"></i></summary>
      <p id="def-${id}">${editorial('glosario.' + id, idioma)}</p></details>`).join('');
    const html = `<section aria-labelledby="grupo-${grupo}">
      <h2 id="grupo-${grupo}">${editorial('guia.' + grupo, idioma)}</h2>${filas}</section>`;
    return { destacada, html };
  });
  grupos.sort((a, b) => Number(b.destacada) - Number(a.destacada));
  return `<div class="definiciones">${grupos.map(g => g.html).join('')}</div>`;
}

export function glosario(ruta: string, idioma: Idioma) {
  const seleccion = termino(ruta);
  if (!seleccion && ruta !== 'glosario') return null;
  return `<main class="atlas glosario" id="contenido"><div class="limite">
    <h1 id="titulo" tabindex="-1">${editorial('guia.titulo', idioma)}</h1>
    ${entradas(idioma, seleccion)}
    <a class="enlace" href="#inicio">${rotulosHtml(idioma)('volverPortada')}</a></div></main>`;
}
