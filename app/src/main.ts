import './estilo.css';
import { guardar, muestra, personal, recorrido } from './datos';
import { elegirIdioma, es } from './idiomas';
import { mapa } from './mapa';
import { cabecera, portada, tarjeta } from './vistas';

const aplicacion = document.querySelector<HTMLElement>('#aplicacion')!;
const url = new URL(location.href);
let idioma = elegirIdioma(url.searchParams.get('lang'));
let tema = 'sistema';

function ruta() {
  const hash = location.hash.slice(1);
  const indice = recorrido.findIndex((_, i) => hash === `caso-${i + 1}`);
  return { indice, hash };
}

function pintar(enfocar = false) {
  const { indice, hash } = ruta();
  const caso = recorrido[indice];
  let pagina: string;
  if (caso) pagina = tarjeta(caso, indice, idioma);
  else if (hash === 'mapa' || hash === 'ejemplo') pagina = mapa(hash === 'ejemplo' ? muestra : personal, hash === 'ejemplo', idioma);
  else pagina = portada(idioma);
  aplicacion.innerHTML = `${cabecera(idioma, tema)}${pagina}<footer class="pie"><div class="limite">${es.privacidad}</div></footer>`;
  document.title = document.querySelector('h1')!.textContent + ' · ' + es.marca;
  if (enfocar) {
    document.getElementById('titulo')!.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  if (!caso) return;
  const formulario = document.querySelector<HTMLFormElement>('#responder')!;
  function avanzar(eleccion: string) {
    if (caso && guardar(caso, eleccion, idioma)) location.hash = indice + 1 < recorrido.length ? `caso-${indice + 2}` : 'mapa';
  }
  formulario.addEventListener('submit', evento => {
    evento.preventDefault();
    const eleccion = new FormData(formulario).get('eleccion');
    if (typeof eleccion === 'string') avanzar(eleccion);
  });
  document.getElementById('saltar')!.addEventListener('click', () => avanzar('saltar'));
}

// Cambio de preferencias y salto al contenido sin crear un paso adicional en el recorrido.
aplicacion.addEventListener('change', evento => {
  const campo = evento.target;
  if (!(campo instanceof HTMLSelectElement)) return;
  if (campo.id === 'tema') {
    tema = campo.value;
    document.documentElement.dataset.tema = tema;
  } else if (campo.id === 'idioma') {
    const seleccion = document.querySelector<HTMLInputElement>('input[name="eleccion"]:checked')?.value;
    idioma = elegirIdioma(campo.value);
    const nueva = new URL(location.href);
    nueva.searchParams.set('lang', idioma);
    history.replaceState(null, '', nueva);
    pintar();
    // Una elección todavía sin confirmar también sobrevive al cambio de idioma.
    for (const radio of document.querySelectorAll<HTMLInputElement>('input[name="eleccion"]')) {
      radio.checked = radio.value === seleccion;
    }
    document.getElementById('idioma')!.focus();
  }
});
aplicacion.addEventListener('click', evento => {
  if (evento.target instanceof Element && evento.target.closest('.salto')) {
    evento.preventDefault();
    document.getElementById('titulo')!.focus();
  }
});
addEventListener('hashchange', () => pintar(true));
pintar();
