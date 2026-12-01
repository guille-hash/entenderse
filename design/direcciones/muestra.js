// Las respuestas de la muestra viven en los controles de esta página.
const selectorTema = document.querySelector('#tema');
selectorTema.addEventListener('change', () => {
  document.documentElement.dataset.tema = selectorTema.value;
});

const grupo = document.querySelector('#opciones');
const opciones = Array.from(grupo.children);
for (let i = opciones.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [opciones[i], opciones[j]] = [opciones[j], opciones[i]];
}
grupo.append(...opciones);

function pantallaActual() {
  const id = location.hash.slice(1);
  return id === 'caso' || id === 'mapa' ? id : 'portada';
}

function mostrarPantalla(moverFoco) {
  const id = pantallaActual();
  document.querySelectorAll('.indice a').forEach(enlace => {
    if (enlace.hash === '#' + id) enlace.setAttribute('aria-current', 'page');
    else enlace.removeAttribute('aria-current');
  });
  if (moverFoco) document.getElementById('tit-' + id).focus({preventScroll:true});
  window.scrollTo(0, 0);
}

document.querySelector('.salto').addEventListener('click', evento => {
  evento.preventDefault();
  document.getElementById('tit-' + pantallaActual()).focus();
});
window.addEventListener('hashchange', () => mostrarPantalla(true));
window.addEventListener('pageshow', () => mostrarPantalla(false));
mostrarPantalla(false);
