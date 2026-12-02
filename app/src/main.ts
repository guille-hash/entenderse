import './estilo.css';
import { actualizarSesion, observarSesion } from './almacen';
import type { Respuesta } from './contrato';
import { anotarRespuesta, muestra, porRuta, prepararSesion, respuestaDelCaso, type SesionCasos } from './datos';
import { elegirIdioma, es } from './idiomas';
import { mapa } from './mapa';
import { confirmar, leerBorrador, prepararCampos, tarjeta, type Borrador } from './tarjeta';
import { actualizarLecturas, cabecera, portada } from './vistas';

const aplicacion = document.querySelector<HTMLElement>('#aplicacion')!;
const url = new URL(location.href);
let idioma = elegirIdioma(url.searchParams.get('lang'));
let tema = 'sistema';
let sesion: SesionCasos;
let temporal = false;
let lecturaPendiente = 0;
let reflejarCambio: () => void;

function vistaDeLectura(ruta: string) {
  if (ruta === 'mapa') return mapa(sesion.registro, false, idioma);
  if (ruta === 'ejemplo') return mapa(muestra(sesion.registro), true, idioma);
  return portada(idioma, sesion.registro);
}

function pintar(enfocar = false, borrador?: Borrador) {
  const hash = location.hash.slice(1);
  const paso = porRuta.get(hash);
  const pagina = paso ? tarjeta(paso, idioma, sesion, borrador) : vistaDeLectura(hash);
  const aviso = temporal ? `<p class="limite aviso-almacen" role="status">${es.temporal}</p>` : '';
  const pie = temporal ? '' : `<footer class="pie"><div class="limite">${es.privacidad}</div></footer>`;
  aplicacion.innerHTML = `${cabecera(idioma, tema)}${aviso}${pagina}${pie}`;
  document.title = document.querySelector('h1')!.textContent + ' · ' + es.marca;
  if (enfocar) {
    document.getElementById('titulo')!.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  if (!paso) {
    reflejarCambio = () => actualizarLecturas(aplicacion, vistaDeLectura(hash));
    return;
  }
  const formulario = document.querySelector<HTMLFormElement>('#responder')!;
  const mostrarGuardada = prepararCampos(formulario);
  const fallo = formulario.querySelector<HTMLElement>('#fallo-guardado')!;
  let guardando = false;
  let pendiente: Respuesta | undefined;
  formulario.toggleAttribute('data-editado', borrador !== undefined);
  reflejarCambio = () => {
    if (!formulario.hasAttribute('data-editado') && !guardando && !pendiente) {
      mostrarGuardada(respuestaDelCaso(paso.caso, sesion.registro));
    }
  };
  const avanzar = (actualizada: SesionCasos) => {
    lecturaPendiente++;
    sesion = actualizada;
    const actual = location.hash.slice(1);
    if (actual === hash) location.hash = paso.siguiente;
    else reflejarCambio();
  };
  formulario.addEventListener('input', () => {
    formulario.toggleAttribute('data-editado', true);
    pendiente = undefined;
    fallo.hidden = true;
  });
  formulario.addEventListener('submit', async evento => {
    evento.preventDefault();
    if (guardando) return;
    const respuesta = confirmar(paso.caso, leerBorrador(formulario), evento.submitter?.id === 'saltar');
    if (!respuesta) return;
    const idiomaRespuesta = idioma;
    const anotar = (previa = sesion) => anotarRespuesta(previa, respuesta, idiomaRespuesta);
    guardando = true;
    formulario.setAttribute('aria-busy', 'true');
    formulario.inert = true;
    try {
      const actualizada = temporal ? anotar() : await actualizarSesion(anotar);
      if (!temporal) avisarGuardado();
      avanzar(actualizada);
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
    const formulario = document.querySelector<HTMLFormElement>('#responder[data-editado]');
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
  addEventListener('hashchange', () => {
    pintar(true);
    void leerCambios();
  });
  pintar();
}
const inicio = iniciar();
const avisarGuardado = observarSesion(leerCambios);

async function leerCambios() {
  await inicio;
  if (temporal) return;
  const turno = ++lecturaPendiente;
  let reciente: SesionCasos;
  try { reciente = await actualizarSesion(prepararSesion); }
  catch { return; } // La siguiente activación puede volver a leer la última respuesta confirmada.
  if (turno !== lecturaPendiente || temporal || JSON.stringify(reciente) === JSON.stringify(sesion)) return;
  sesion = reciente;
  reflejarCambio();
}
