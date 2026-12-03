import { editorial, rotulosHtml, type Idioma } from './idiomas';
import { indice, palabras, type Palabra } from './indice-glosario';

export function enlaceGlosario(rotulo: string, palabra?: Palabra) {
  const destino = palabra ? 'glosario-' + palabra : 'glosario';
  return `<a class="enlace consultar" aria-haspopup="dialog" href="#${destino}">${rotulo}</a>`;
}

const buscar = (ruta: string) => palabras.find(p => ruta === 'glosario-' + p);

function entradas(idioma: Idioma, seleccion?: Palabra) {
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
  const seleccion = buscar(ruta);
  if (!seleccion && ruta !== 'glosario') return null;
  return `<main class="atlas glosario" id="contenido"><div class="limite">
    <h1 id="titulo" tabindex="-1">${editorial('guia.titulo', idioma)}</h1>
    ${entradas(idioma, seleccion)}
    <a class="enlace" href="#inicio">${rotulosHtml(idioma)('volverPortada')}</a></div></main>`;
}

// Una consulta normal conserva el formulario, el revelado y la posición de lectura.
// Copiar el enlace o abrirlo en otra pestaña lleva a la página del término.
export function consultarGlosario(evento: MouseEvent, raiz: HTMLElement, idioma: Idioma) {
  if (evento.defaultPrevented || evento.button || evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;
  const enlace = evento.target instanceof Element ? evento.target.closest<HTMLAnchorElement>('a.consultar') : null;
  if (!enlace) return;
  evento.preventDefault();
  const seleccion = buscar(enlace.hash.slice(1));
  const dialogo = document.createElement('dialog');
  dialogo.className = 'glosario';
  dialogo.setAttribute('aria-labelledby', seleccion ? 'titulo-guia termino-' + seleccion : 'titulo-guia');
  dialogo.setAttribute('closedby', 'any');
  if (seleccion) dialogo.setAttribute('aria-describedby', 'def-' + seleccion);
  dialogo.innerHTML = `<div class="barra-guia">
    <strong id="titulo-guia">${editorial('guia.titulo', idioma)}</strong>
    <button class="enlace discreto" type="button" autofocus>${editorial('guia.cerrar', idioma)}</button>
    </div>${entradas(idioma, seleccion)}`;
  dialogo.querySelector('button')!.addEventListener('click', () => dialogo.close());
  dialogo.addEventListener('close', () => {
    if (!dialogo.isConnected) return;
    dialogo.remove();
    // La leyenda puede desaparecer si otra pestaña cambia la última respuesta.
    if (!enlace.isConnected) raiz.querySelector<HTMLElement>('#titulo')?.focus();
  });
  raiz.append(dialogo);
  enlace.focus({ preventScroll: true });
  dialogo.showModal();
}
