import './estilo.css';
import { actualizarSesion } from './almacen';
import type { Respuesta } from './contrato';
import { anotarRespuesta, muestra, prepararSesion, recorrido, type SesionCasos } from './datos';
import { elegirIdioma, es } from './idiomas';
import { mapa } from './mapa';
import { confirmar, leerBorrador, prepararCampos, tarjeta, type Borrador } from './tarjeta';
import { cabecera, portada } from './vistas';

const aplicacion = document.querySelector<HTMLElement>('#aplicacion')!;
const url = new URL(location.href);
let idioma = elegirIdioma(url.searchParams.get('lang'));
let tema = 'sistema';
let sesion: SesionCasos;
let temporal = false;

function ruta() {
  const hash = location.hash.slice(1);
  const indice = recorrido.findIndex((_, i) => hash === `caso-${i + 1}`);
  return { indice, hash };
}

function pintar(enfocar = false, borrador?: Borrador) {
  const { indice, hash } = ruta();
  const caso = recorrido[indice];
  let pagina: string;
  if (caso) pagina = tarjeta(caso, indice, idioma, sesion, borrador);
  else if (hash === 'mapa' || hash === 'ejemplo') pagina = mapa(hash === 'ejemplo' ? muestra : sesion.registro, hash === 'ejemplo', idioma);
  else pagina = portada(idioma, sesion.registro);
  const aviso = temporal ? `<p class="limite aviso-almacen" role="status">${es.temporal}</p>` : '';
  const pie = temporal ? '' : `<footer class="pie"><div class="limite">${es.privacidad}</div></footer>`;
  aplicacion.innerHTML = `${cabecera(idioma, tema)}${aviso}${pagina}${pie}`;
  document.title = document.querySelector('h1')!.textContent + ' · ' + es.marca;
  if (enfocar) {
    document.getElementById('titulo')!.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  if (!caso) return;
  const formulario = document.querySelector<HTMLFormElement>('#responder')!;
  prepararCampos(formulario);
  const fallo = formulario.querySelector<HTMLElement>('#fallo-guardado')!;
  let guardando = false;
  let pendiente: Respuesta | undefined;
  const avanzar = (actualizada: SesionCasos) => {
    sesion = actualizada;
    if (ruta().hash === hash) location.hash = indice + 1 < recorrido.length ? `caso-${indice + 2}` : 'mapa';
    else if (ruta().indice < 0) pintar();
  };
  formulario.addEventListener('input', () => {
    pendiente = undefined;
    fallo.hidden = true;
  });
  formulario.addEventListener('submit', async evento => {
    evento.preventDefault();
    if (guardando) return;
    const respuesta = confirmar(caso, leerBorrador(formulario), evento.submitter?.id === 'saltar');
    if (!respuesta) return;
    const idiomaRespuesta = idioma;
    const anotar = (previa = sesion) => anotarRespuesta(previa, respuesta, idiomaRespuesta);
    guardando = true;
    formulario.setAttribute('aria-busy', 'true');
    formulario.inert = true;
    try {
      avanzar(temporal ? anotar() : await actualizarSesion(anotar));
    } catch {
      pendiente = respuesta;
      fallo.hidden = false;
      fallo.querySelector('p')!.textContent = es.falloGuardado;
    } finally {
      guardando = false;
      formulario.inert = false;
      formulario.removeAttribute('aria-busy');
      if (pendiente && formulario.isConnected) evento.submitter?.focus();
    }
  });
  formulario.querySelector('#usar-temporal')!.addEventListener('click', () => {
    if (!pendiente || guardando) return;
    temporal = true;
    avanzar(anotarRespuesta(sesion, pendiente, idioma));
  });
}

// Cambio de preferencias y salto al contenido sin crear un paso adicional en el recorrido.
aplicacion.addEventListener('change', evento => {
  const campo = evento.target;
  if (!(campo instanceof HTMLSelectElement)) return;
  if (campo.id === 'tema') {
    tema = campo.value;
    document.documentElement.dataset.tema = tema;
  } else if (campo.id === 'idioma') {
    const formulario = document.querySelector<HTMLFormElement>('#responder');
    const borrador = formulario ? leerBorrador(formulario) : undefined;
    idioma = elegirIdioma(campo.value);
    const nueva = new URL(location.href);
    nueva.searchParams.set('lang', idioma);
    history.replaceState(null, '', nueva);
    pintar(false, borrador);
    document.getElementById('idioma')!.focus();
  }
});
aplicacion.addEventListener('click', evento => {
  if (evento.target instanceof Element && evento.target.closest('.salto')) {
    evento.preventDefault();
    document.getElementById('titulo')!.focus();
  }
});
async function iniciar() {
  try { sesion = await actualizarSesion(prepararSesion); }
  catch {
    sesion = prepararSesion();
    temporal = true;
  }
  if (!url.searchParams.has('lang')) idioma = elegirIdioma(sesion.registro.idioma);
  addEventListener('hashchange', () => pintar(true));
  pintar();
}
void iniciar();
