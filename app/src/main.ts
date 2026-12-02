import './estilo.css';
import { actualizarSesion, observarSesion } from './almacen';
import { comparacion, revelar } from './comparacion';
import type { Respuesta } from './contrato';
import { anotarRespuesta, muestra, porRuta, prepararSesion, respuestaDelCaso, type SesionCasos } from './datos';
import { elegirIdioma, rotulo, rotulosHtml } from './idiomas';
import { mapa } from './mapa';
import { confirmar, leerBorrador, mismaSeleccion, prepararCampos, tarjeta, type Borrador } from './tarjeta';
import { actualizarLecturas, cabecera, portada } from './vistas';

const aplicacion = document.querySelector<HTMLElement>('#aplicacion')!;
const salto = document.querySelector<HTMLAnchorElement>('.salto')!;
const url = new URL(location.href);
let idioma = elegirIdioma(url.searchParams.get('lang'));
let tema = 'sistema';
let sesion: SesionCasos;
let temporal = false;
let lecturaPendiente = 0;
let reflejarCambio: () => void;
// Las identidades abiertas pertenecen solo a esta visita a la comparación.
const siglasVisibles = new Set<string>();
interface Edicion {
  campos: Borrador;
  origen: Respuesta | undefined;
}
let leerEdicion: (() => Edicion | undefined) | undefined;

function vistaDeLectura(ruta: string) {
  if (ruta === 'mapa') return mapa(sesion.registro, false, idioma);
  if (ruta === 'ejemplo') return mapa(muestra(sesion.registro), true, idioma);
  if (ruta === 'comparacion') return comparacion(sesion.registro, false, idioma, siglasVisibles);
  if (ruta === 'comparacion-ejemplo') return comparacion(muestra(sesion.registro), true, idioma, siglasVisibles);
  return portada(idioma, sesion.registro);
}

function pintar(enfocar = false, edicion?: Edicion, mostrarAviso = false) {
  const t = rotulosHtml(idioma);
  const hash = location.hash.slice(1);
  const paso = porRuta.get(hash);
  const pagina = paso ? tarjeta(paso, idioma, sesion, edicion?.campos) : vistaDeLectura(hash);
  const aviso = temporal ? `<p class="limite aviso-almacen" role="status">${t('temporal')}</p>` : '';
  const pie = temporal ? '' : `<footer class="pie"><div class="limite">${t('privacidad')}</div></footer>`;
  salto.innerHTML = t('saltarContenido');
  aplicacion.innerHTML = `${cabecera(idioma, tema)}${aviso}${pagina}${pie}`;
  const titular = document.getElementById('titulo')!;
  const lenguaTitulo = titular.querySelector<HTMLElement>('[lang]')?.lang ?? titular.closest<HTMLElement>('[lang]')!.lang;
  document.documentElement.lang = lenguaTitulo;
  document.querySelector('title')!.lang = lenguaTitulo;
  document.title = titular.textContent + ' · ' + rotulo('marca', elegirIdioma(lenguaTitulo)).texto;
  const descripcion = rotulo('entrada', idioma);
  const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')!;
  meta.content = descripcion.texto;
  meta.lang = descripcion.lang;
  if (enfocar) {
    titular.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  if (!paso) {
    leerEdicion = undefined;
    reflejarCambio = () => {
      if (hash === 'comparacion-ejemplo') return;
      if (hash !== 'comparacion') {
        actualizarLecturas(aplicacion, vistaDeLectura(hash));
        return;
      }
      const zona = aplicacion.querySelector<HTMLElement>('[data-lectura="comparacion"]')!;
      const foco = zona.contains(document.activeElement) ? document.activeElement?.id : '';
      const abiertos = [...zona.querySelectorAll('details[open]')].map(detalle => detalle.id);
      actualizarLecturas(aplicacion, vistaDeLectura(hash));
      for (const id of abiertos) document.getElementById(id)?.setAttribute('open', '');
      if (foco) (document.getElementById(foco) ?? titular).focus({ preventScroll: true });
    };
    return;
  }
  const formulario = document.querySelector<HTMLFormElement>('#responder')!;
  const mostrarGuardada = prepararCampos(formulario);
  const avisoCambio = formulario.querySelector<HTMLElement>('#aviso-cambio')!;
  avisoCambio.hidden = !mostrarAviso;
  const fallo = formulario.querySelector<HTMLElement>('#fallo-guardado')!;
  let guardando = false;
  let pendiente: Respuesta | undefined;
  let editado = edicion !== undefined;
  // El borrador conserva la selección que vio la persona al empezar a editar, incluso al cambiar de idioma.
  let origen = edicion ? edicion.origen : respuestaDelCaso(paso.caso, sesion.registro);
  const edicionActual = () => editado ? { campos: leerBorrador(formulario), origen } : undefined;
  leerEdicion = edicionActual;
  reflejarCambio = () => {
    if (!editado && !guardando && !pendiente) {
      origen = respuestaDelCaso(paso.caso, sesion.registro);
      mostrarGuardada(origen);
    }
  };
  const terminarGuardado = (actualizada: SesionCasos, revisar = false) => {
    lecturaPendiente++;
    sesion = actualizada;
    if (!formulario.isConnected || location.hash.slice(1) !== hash) reflejarCambio();
    else if (revisar) {
      origen = respuestaDelCaso(paso.caso, actualizada.registro);
      pintar(false, edicionActual(), true);
      document.getElementById('aviso-cambio')!.focus();
    } else location.hash = paso.siguiente;
  };
  formulario.addEventListener('input', () => {
    editado = true;
    pendiente = undefined;
    fallo.hidden = true;
    avisoCambio.hidden = true;
  });
  const guardar = async (borrador: Borrador | 'saltar', boton: HTMLButtonElement) => {
    if (guardando) return;
    const respuesta = confirmar(paso.caso, borrador);
    if (!respuesta) return;
    const idiomaRespuesta = idioma;
    let revisar = false;
    guardando = true;
    formulario.setAttribute('aria-busy', 'true');
    formulario.inert = true;
    try {
      const actualizada = temporal ? anotarRespuesta(sesion, respuesta, idiomaRespuesta) : await actualizarSesion(previa => {
        // Si el navegador ha borrado el registro, la pestaña puede conservar una copia antigua.
        const base = prepararSesion(previa);
        const vigente = respuestaDelCaso(paso.caso, base.registro);
        const saltoSinRespuesta = respuesta.tipo === 'saltar' && (!vigente || vigente.tipo === 'saltar');
        if (!saltoSinRespuesta && !mismaSeleccion(origen, vigente)) {
          revisar = true;
          return base;
        }
        return anotarRespuesta(base, respuesta, idiomaRespuesta);
      });
      // Si se borró la base, la revisión también puede haber creado una sesión vacía.
      if (!temporal) avisarGuardado();
      // Al saltar se descarta el borrador. Si hay una respuesta nueva, muestra la selección guardada.
      if (revisar && respuesta.tipo === 'saltar') editado = false;
      terminarGuardado(actualizada, revisar);
    } catch {
      pendiente = respuesta;
      fallo.hidden = false;
      fallo.querySelector('p')!.innerHTML = t('falloGuardado');
    } finally {
      guardando = false;
      formulario.inert = false;
      formulario.removeAttribute('aria-busy');
      if (pendiente && formulario.isConnected) boton.focus();
    }
  };
  const continuar = formulario.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const saltar = formulario.querySelector<HTMLButtonElement>('#saltar')!;
  formulario.addEventListener('submit', evento => {
    evento.preventDefault();
    void guardar(leerBorrador(formulario), continuar);
  });
  saltar.addEventListener('click', () => { void guardar('saltar', saltar); });
  formulario.querySelector('#usar-temporal')!.addEventListener('click', () => {
    if (!pendiente || guardando) return;
    temporal = true;
    terminarGuardado(anotarRespuesta(sesion, pendiente, idioma));
  });
}

aplicacion.addEventListener('click', evento => {
  const boton = evento.target instanceof Element ? evento.target.closest<HTMLButtonElement>('button[data-revelar]') : null;
  if (boton) revelar(boton, location.hash === '#comparacion-ejemplo' ? muestra(sesion.registro) : sesion.registro, idioma, siglasVisibles);
});

// Cambiar las preferencias conserva la entrada actual del historial.
aplicacion.addEventListener('change', evento => {
  const campo = evento.target;
  if (!(campo instanceof HTMLSelectElement)) return;
  if (campo.id === 'tema') {
    tema = campo.value;
    document.documentElement.dataset.tema = tema;
  } else if (campo.id === 'idioma') {
    const revisar = document.getElementById('aviso-cambio')?.hidden === false;
    idioma = elegirIdioma(campo.value);
    const nueva = new URL(location.href);
    nueva.searchParams.set('lang', idioma);
    history.replaceState(null, '', nueva);
    pintar(false, leerEdicion?.(), revisar);
    document.getElementById('idioma')!.focus();
  }
});

async function iniciar() {
  const saltoInicial = url.hash === '#contenido';
  if (saltoInicial) {
    url.hash = '';
    history.replaceState(history.state, '', url);
  }
  try { sesion = await actualizarSesion(prepararSesion); }
  catch {
    sesion = prepararSesion();
    temporal = true;
  }
  if (!url.searchParams.has('lang')) idioma = elegirIdioma(sesion.registro.idioma);
  addEventListener('hashchange', () => {
    siglasVisibles.clear();
    pintar(true);
    void leerCambios();
  });
  // Si la persona ya saltó al contenido inicial, lleva el foco al título de la pantalla solicitada.
  pintar(aplicacion.contains(document.activeElement) || (saltoInicial && document.activeElement === document.body));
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
  if (location.hash === '#comparacion' && JSON.stringify(reciente.registro.ciegas) !== JSON.stringify(sesion.registro.ciegas)) siglasVisibles.clear();
  sesion = reciente;
  reflejarCambio();
}
