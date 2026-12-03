import { entradas, termino } from './glosario';
import { editorial, type Idioma } from './idiomas';
import { ejemploMetodo, prepararMetodo } from './metodo';

// Conservar el formulario, el revelado y el sitio de lectura. Los enlaces copiados
// o abiertos en otra pestaña siguen llevando a una página independiente.
export function consultar(evento: MouseEvent, raiz: HTMLElement, idioma: Idioma) {
  if (evento.defaultPrevented || evento.button || evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;
  const enlace = evento.target instanceof Element ? evento.target.closest<HTMLAnchorElement>('a.consultar') : null;
  if (!enlace) return;
  evento.preventDefault();
  const metodo = enlace.hash === '#metodo';
  const seleccion = termino(enlace.hash.slice(1));
  const dialogo = document.createElement('dialog');
  dialogo.className = metodo ? 'glosario guia-metodo' : 'glosario';
  dialogo.setAttribute('aria-labelledby', seleccion ? 'titulo-guia termino-' + seleccion : 'titulo-guia');
  dialogo.setAttribute('closedby', 'any');
  if (seleccion) dialogo.setAttribute('aria-describedby', 'def-' + seleccion);
  dialogo.innerHTML = `<div class="barra-guia">
    <strong id="titulo-guia">${editorial(metodo ? 'metodo.titulo' : 'guia.titulo', idioma)}</strong>
    <button class="enlace discreto" type="button" autofocus>${editorial('guia.cerrar', idioma)}</button>
    </div>${metodo ? ejemploMetodo(idioma) : entradas(idioma, seleccion)}`;
  if (metodo) prepararMetodo(dialogo, idioma);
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
