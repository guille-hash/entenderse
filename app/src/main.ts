import './estilo.css';
import './informe.css';
import './glosario.css';
import { actualizarSesion, consultarSesion, observarSesion } from './almacen';
import { BancoIncompatible } from './banco-local';
import { casosEje, rutaDeEje } from './casos-eje';
import { comparacion, revelar } from './comparacion';
import { consultar } from './consultas';
import type { Respuesta } from './contrato';
import { anotarRespuesta, muestra, porRuta, prepararSesion, respuestaAntigua, respuestaDelCaso, siguientePendiente, type Guardar, type SesionCasos } from './datos';
import { consultaAbierta, consultarFuentes, fichaCandidatura, mostrarDeclaraciones, rutaDeFicha, type Consulta } from './ficha-candidatura';
import { enlaceGlosario, enlaceMetodo, glosario } from './glosario';
import { editorial, elegirIdioma, rotulo, rotulosHtml, textoEditorial } from './idiomas';
import { importancia, prepararPesos, type EdicionPesos } from './importancia';
import { informe } from './informe';
import { mapa } from './mapa';
import { metodo, prepararMetodo } from './metodo';
import { guardarPostal, postal } from './postal';
import { prepararTurno, situacion, type BorradorTurno } from './situacion';
import { confirmar, leerBorrador, mismaSeleccion, prepararCampos, tarjeta, type Borrador } from './tarjeta';
import { actualizarLecturas, cabecera, paginaNoEncontrada, portada } from './vistas';
import { avisarDatos, prepararDatos, tusDatos } from './tus-datos';

const aplicacion = document.querySelector<HTMLElement>('#aplicacion')!;
const salto = document.querySelector<HTMLAnchorElement>('.salto')!;
const url = new URL(location.href);
let idioma = elegirIdioma(url.searchParams.get('lang'));
let tema = 'sistema';
let sesion: SesionCasos;
let temporal = false;
let bancoIncompatible = false;
let lecturaPendiente = 0;
let reflejarCambio: () => void;
// Las identidades abiertas pertenecen solo a esta visita a la comparación.
const siglasVisibles = new Set<string>();
interface Edicion {
  campos: Borrador;
  origen: Respuesta | undefined;
}
let leerEdicion: (() => Edicion | undefined) | undefined;
let editorTurno: ReturnType<typeof prepararTurno> | undefined;
let editorPesos: ReturnType<typeof prepararPesos> | undefined;

function vistaDeLectura(ruta: string, consulta?: Consulta) {
  if (ruta === 'metodo') return metodo(idioma);
  if (ruta.startsWith('glosario')) return glosario(ruta, idioma) ?? paginaNoEncontrada(idioma);
  if (ruta === 'datos') return tusDatos(idioma, temporal, sesion, bancoIncompatible);
  if (ruta === 'situacion') return situacion(idioma);
  if (ruta === 'importancia') return importancia(idioma);
  if (ruta === 'mapa') return mapa(sesion.registro, false, idioma);
  if (ruta === 'ejemplo') return mapa(muestra(sesion.registro), true, idioma);
  const detalle = rutaDeEje(ruta);
  if (detalle) {
    const ejemplo = detalle.mapa === 'ejemplo';
    return casosEje(detalle.eje, ejemplo ? muestra(sesion.registro) : sesion.registro, ejemplo, idioma);
  }
  if (ruta === 'informe') return informe(sesion.registro, false, idioma);
  if (ruta === 'informe-ejemplo') return informe(muestra(sesion.registro), true, idioma);
  if (ruta === 'comparacion') return comparacion(sesion.registro, false, idioma, siglasVisibles);
  if (ruta === 'comparacion-ejemplo') return comparacion(muestra(sesion.registro), true, idioma, siglasVisibles);
  if (ruta === 'tarjeta' || ruta === 'tarjeta-ejemplo') {
    const ejemplo = ruta === 'tarjeta-ejemplo';
    return postal(ejemplo ? muestra(sesion.registro) : sesion.registro, ejemplo, idioma);
  }
  const ficha = rutaDeFicha(ruta);
  if (ficha) {
    const registro = ficha.comparacion === 'comparacion' ? sesion.registro : muestra(sesion.registro);
    const letras = registro.ciegas!.letras;
    const abiertas = Object.keys(letras).filter(id => siglasVisibles.has(id))
      .sort((a, b) => letras[a]!.localeCompare(letras[b]!));
    const id = abiertas.find(id => letras[id] === ficha.letra);
    if (id) return fichaCandidatura(id, ficha.comparacion, idioma, abiertas, consulta);
    // Un enlace copiado, una recarga o un sorteo nuevo empiezan de nuevo a ciegas.
    history.replaceState(history.state, '', '#' + ficha.comparacion);
    salto.setAttribute('href', location.hash);
    return comparacion(registro, ficha.comparacion !== 'comparacion', idioma, siglasVisibles);
  }
  return !ruta || ruta === 'inicio' || ruta === 'contenido'
    ? portada(idioma, sesion.registro, temporal) : paginaNoEncontrada(idioma);
}

// No se comprueba la conexión haciendo peticiones ni se reconstruye el formulario activo.
function avisarConexion() {
  const zona = document.getElementById('estado-conexion')!;
  const mensaje = navigator.onLine === false
    ? editorial(temporal ? 'vacio.sin-conexion-temporal' : 'vacio.sin-conexion', idioma)
    : temporal ? rotulosHtml(idioma)('temporal') : '';
  const aviso = temporal && bancoIncompatible ? editorial('datos.banco-ejemplo', idioma) + ' ' : '';
  zona.innerHTML = mensaje ? `<p class="limite aviso-almacen">${aviso}${mensaje}</p>` : '';
}

function actualizarTitulo(titular: HTMLElement, ruta: string) {
  function leer(elemento: HTMLElement) {
    const lengua = elemento.querySelector<HTMLElement>('[lang]')?.lang ?? elemento.closest<HTMLElement>('[lang]')!.lang;
    return { texto: elemento.textContent!.trim(), lang: elegirIdioma(lengua) };
  }
  const encabezado = leer(titular);
  document.documentElement.lang = encabezado.lang;
  // El historial puede conservar el título incluso después de «Borrar todo».
  // La pregunta adaptada, el tema y la identidad revelada quedan dentro de la página.
  const titulo = porRuta.has(ruta) ? leer(document.getElementById('paso')!)
    : rutaDeFicha(ruta) ? textoEditorial('guia.fuentes', idioma)
    : rutaDeEje(ruta) ? textoEditorial('guia.mapa', idioma)
    : encabezado;
  document.querySelector('title')!.lang = titulo.lang;
  document.title = titulo.texto + ' · ' + rotulo('marca', titulo.lang).texto;
}

// Al actualizar una comparación, la tarjeta que se estaba leyendo puede cambiar de puesto.
function conservarLectura(actualizar: () => void) {
  const zona = aplicacion.querySelector('main.comparacion');
  if (!zona) return actualizar();
  const foco = zona.contains(document.activeElement) ? document.activeElement : null;
  const rect = foco?.getBoundingClientRect();
  const aLaVista = rect && rect.bottom > 0 && rect.top < innerHeight;
  const abiertos = [...zona.querySelectorAll('details[open]')].map(d => d.id);
  actualizar();
  for (const id of abiertos) {
    const detalle = document.getElementById(id);
    if (!(detalle instanceof HTMLDetailsElement)) continue;
    detalle.open = true;
    mostrarDeclaraciones(detalle, idioma);
  }
  if (foco?.id && !foco.isConnected) {
    (document.getElementById(foco.id) ?? document.getElementById('titulo')!).focus({ preventScroll: !aLaVista });
  }
}

function pintar(enfocar = false, edicion?: Edicion, mostrarAviso = false, turno?: BorradorTurno, pesos?: EdicionPesos) {
  const t = rotulosHtml(idioma);
  const ruta = location.hash.slice(1);
  const paso = porRuta.get(ruta);
  const consulta = !enfocar && rutaDeFicha(ruta) ? consultaAbierta(aplicacion) : undefined;
  const pagina = paso ? tarjeta(paso, idioma, sesion, edicion?.campos) : vistaDeLectura(ruta, consulta);
  const hash = location.hash.slice(1);
  const pie = ruta === 'datos' ? '' : `<footer class="pie"><div class="limite">
    ${temporal ? '' : `<p>${t('privacidad')}</p>`}<div class="enlaces-pie">
    <a class="enlace" href="#datos">${editorial('datos.titulo', idioma)}</a>
    ${['metodo', 'mapa', 'ejemplo'].includes(hash) ? '' : enlaceMetodo(idioma)}
    ${ruta.startsWith('glosario') ? '' : enlaceGlosario(editorial('guia.titulo', idioma))}</div>
    </div></footer>`;
  salto.innerHTML = t('saltarContenido');
  const anteriorMetodo = ruta === 'metodo' ? aplicacion.querySelector<HTMLElement>('main.guia-metodo') : null;
  aplicacion.innerHTML = `${cabecera(idioma, tema)}<div id="estado-conexion" role="status"></div>${pagina}${pie}`;
  if (ruta === 'metodo') prepararMetodo(aplicacion.querySelector('main')!, idioma, anteriorMetodo);
  avisarConexion();
  const titular = document.getElementById('titulo')!;
  actualizarTitulo(titular, hash);
  const descripcion = rotulo('entrada', idioma);
  const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')!;
  meta.content = descripcion.texto;
  meta.lang = descripcion.lang;
  if (enfocar) {
    window.scrollTo(0, 0);
    titular.focus({ preventScroll: true });
  }
  editorTurno = undefined;
  editorPesos = undefined;
  if (ruta === 'datos') {
    leerEdicion = undefined;
    reflejarCambio = () => {
      const foco = document.activeElement;
      const enCopia = foco?.closest('#descargar-copia');
      document.getElementById('estado-datos')!.hidden = true;
      actualizarLecturas(aplicacion, tusDatos(idioma, temporal, sesion, bancoIncompatible));
      if (enCopia && foco && !foco.getClientRects().length) {
        const aviso = document.getElementById('aviso-copia')!;
        (aviso.hidden ? document.getElementById('clave-nueva')! : aviso).focus();
      }
    };
    prepararDatos(aplicacion.querySelector('main')!, idioma, () => sesion, (actual, accion) => {
      lecturaPendiente++;
      if (accion !== 'cambios-ejemplo') avisarGuardado(accion === 'borrado');
      sesion = actual;
      siglasVisibles.clear();
      pintar(true);
      avisarDatos(accion, idioma);
    });
    return;
  }
  if (ruta === 'situacion' || ruta === 'importancia') {
    leerEdicion = undefined;
    const formulario = document.querySelector<HTMLFormElement>('main form')!;
    const guardar: Guardar = async (aplicar, soloPestana) => {
      if (soloPestana) temporal = true;
      const actual = temporal ? aplicar(sesion) : await guardarVigente(aplicar);
      lecturaPendiente++;
      if (!temporal) avisarGuardado();
      if (formulario.isConnected && location.hash === '#' + ruta) sesion = actual;
      else mostrarSesion(actual);
      return actual;
    };
    const editor = ruta === 'situacion'
      ? (editorTurno = prepararTurno(formulario, idioma, sesion.registro, guardar, turno))
      : (editorPesos = prepararPesos(formulario, idioma, sesion.registro, guardar, pesos));
    reflejarCambio = () => editor.actualizar(sesion.registro);
    return;
  }
  if (!paso) {
    leerEdicion = undefined;
    reflejarCambio = () => {
      if (hash === 'metodo' || hash.startsWith('glosario') || hash === 'comparacion-ejemplo' || hash === 'tarjeta-ejemplo' || rutaDeFicha(hash)) return;
      if (hash === 'tarjeta' || hash === 'informe' || hash === 'informe-ejemplo' || rutaDeEje(hash)) {
        const foco = document.activeElement;
        actualizarLecturas(aplicacion, vistaDeLectura(hash));
        if (foco?.id && !foco.isConnected) (document.getElementById(foco.id) ?? titular).focus({ preventScroll: true });
        return;
      }
      conservarLectura(() => actualizarLecturas(aplicacion, vistaDeLectura(hash)));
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
    formulario.querySelector<HTMLElement>('#aviso-version')!.hidden = !respuestaAntigua(paso.caso, sesion.registro);
    if (!editado && !guardando && !pendiente) {
      origen = respuestaDelCaso(paso.caso, sesion.registro);
      mostrarGuardada(origen);
    }
  };
  const terminarGuardado = (actualizada: SesionCasos, revisar = false) => {
    lecturaPendiente++;
    if (!formulario.isConnected || location.hash.slice(1) !== hash) {
      mostrarSesion(actualizada);
      return;
    }
    sesion = actualizada;
    if (revisar) {
      origen = respuestaDelCaso(paso.caso, actualizada.registro);
      pintar(false, edicionActual(), true);
      document.getElementById('aviso-cambio')!.focus();
    } else {
      // La revisión avanza de caso en caso. Al retomar se omiten las respuestas ya guardadas.
      location.hash = origen ? paso.siguiente : siguientePendiente(paso, sesion.registro);
    }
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
      const actualizada = temporal ? anotarRespuesta(sesion, respuesta, idiomaRespuesta) : await guardarVigente(base => {
        // Si el navegador ha borrado el registro, la pestaña puede conservar una copia antigua.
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

// Los navegadores con cajas de margen identifican también las páginas de continuación.
addEventListener('beforeprint', () => {
  if (aplicacion.querySelector('.informe')) {
    document.documentElement.style.setProperty('--pie-informe', JSON.stringify(textoEditorial('llegada.titulo', idioma).texto));
  }
});
// La elección vale solo para este informe. Al reemplazar la lectura se pierde también el permiso.
function omitirCitas() {
  const casilla = aplicacion.querySelector<HTMLInputElement>('#imprimir-palabras');
  if (!casilla) return;
  casilla.checked = false;
  casilla.closest('[data-lectura="informe"]')!.removeAttribute('data-imprimir-palabras');
}
addEventListener('pagehide', omitirCitas);
addEventListener('afterprint', () => {
  omitirCitas();
  document.documentElement.style.removeProperty('--pie-informe');
});

// Al navegar o saltar la cabecera, conserva el contexto que precede a la pregunta.
aplicacion.addEventListener('focusin', evento => {
  const titulo = evento.target;
  if (!(titulo instanceof HTMLElement) || titulo.id !== 'titulo') return;
  const inicio = titulo.closest('.pregunta-caso') ?? titulo;
  const {top, bottom} = inicio.getBoundingClientRect();
  if (top < 8 || bottom > innerHeight - 8) inicio.scrollIntoView({ block: 'start' });
});

aplicacion.addEventListener('toggle', evento => {
  if (evento.target instanceof HTMLDetailsElement) mostrarDeclaraciones(evento.target, idioma);
}, true);

aplicacion.addEventListener('click', evento => {
  consultar(evento, aplicacion, idioma);
  const boton = evento.target instanceof Element ? evento.target.closest('button') : null;
  if (!boton) return;
  if (boton.id === 'guardar-postal') void guardarPostal(boton, 'png', idioma);
  if (boton.id === 'guardar-postal-texto') void guardarPostal(boton, 'txt', idioma);
  if (boton.id === 'imprimir-informe') window.print();
  if (boton.matches('[data-fuente-caso], [data-otra-ficha]') && rutaDeFicha(location.hash.slice(1))) {
    consultarFuentes(boton, consulta => vistaDeLectura(location.hash.slice(1), consulta));
    actualizarTitulo(document.getElementById('titulo')!, location.hash.slice(1));
  }
  if (boton.dataset.revelar) {
    const ejemplo = location.hash === '#comparacion-ejemplo';
    revelar(boton, ejemplo ? muestra(sesion.registro) : sesion.registro, idioma, siglasVisibles, ejemplo);
  }
});

// Cambiar las preferencias conserva la entrada actual del historial.
aplicacion.addEventListener('change', evento => {
  const campo = evento.target;
  if (campo instanceof HTMLInputElement && campo.id === 'imprimir-palabras') {
    campo.closest('[data-lectura="informe"]')!.toggleAttribute('data-imprimir-palabras', campo.checked);
    return;
  }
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
    conservarLectura(() => pintar(false, leerEdicion?.(), revisar, editorTurno?.borrador(), editorPesos?.borrador()));
    document.getElementById('idioma')!.focus();
  }
});

async function iniciar() {
  const saltoInicial = url.hash === '#contenido';
  if (saltoInicial) {
    url.hash = '';
    history.replaceState(history.state, '', url);
  }
  try { sesion = await consultarSesion(); }
  catch (error) {
    bancoIncompatible = error instanceof BancoIncompatible;
    sesion = prepararSesion();
    temporal = true;
  }
  if (!url.searchParams.has('lang')) idioma = elegirIdioma(sesion.registro.idioma);
  addEventListener('hashchange', evento => {
    const anterior = new URL(evento.oldURL).hash.slice(1);
    const siguiente = location.hash.slice(1);
    const desdeFicha = rutaDeFicha(anterior);
    const desde = desdeFicha?.comparacion ?? anterior;
    if (desde !== (rutaDeFicha(siguiente)?.comparacion ?? siguiente)) siglasVisibles.clear();
    pintar(true);
    const revisado = anterior.startsWith('revisar-') ? porRuta.get(anterior) : undefined;
    if (revisado?.siguiente === siguiente) document.getElementById('abrir-' + revisado.caso.id)?.focus();
    const desdeEje = rutaDeEje(anterior);
    if (desdeEje?.mapa === siguiente) document.getElementById('ver-' + anterior)?.focus();
    if (desdeEje && siguiente === (desdeEje.mapa === 'ejemplo' ? 'informe-ejemplo' : 'informe')) {
      const enlace = document.getElementById('casos-respaldo-' + desdeEje.eje.id);
      enlace?.closest('details')?.setAttribute('open', '');
      enlace?.focus();
    }
    if (desdeEje?.mapa === 'mapa' && siguiente === 'comparacion') {
      const enlace = document.getElementById('revisar-' + desdeEje.eje.id);
      enlace?.closest('details')?.setAttribute('open', '');
      enlace?.focus();
    }
    if (desdeFicha?.comparacion === siguiente) {
      document.getElementById('ficha-' + desdeFicha.letra)?.setAttribute('open', '');
      document.getElementById('abrir-ficha-' + desdeFicha.letra)?.focus();
    }
    void leerCambios();
  });
  // Si la persona ya saltó al contenido inicial, lleva el foco al título de la pantalla solicitada.
  pintar(aplicacion.contains(document.activeElement) || (saltoInicial && document.activeElement === document.body));
  addEventListener('online', avisarConexion);
  addEventListener('offline', avisarConexion);
}
const inicio = iniciar();
// El aviso llega tras el borrado confirmado. Descartar la edición aun si volver a leer falla.
const avisarGuardado = observarSesion(leerCambios, vacia => {
  lecturaPendiente++;
  if (sesion) reiniciarVista(vacia, true);
});

async function guardarVigente(aplicar: (base: SesionCasos) => SesionCasos) {
  let vigente = false;
  const actual = await actualizarSesion(sesion, previa => {
    vigente = true;
    return aplicar(previa);
  }).catch(error => {
    bancoIncompatible = error instanceof BancoIncompatible;
    throw error;
  });
  bancoIncompatible = false;
  if (!vigente) {
    mostrarSesion(actual);
    throw new Error('Se ha sustituido el registro');
  }
  return actual;
}

async function leerCambios() {
  await inicio;
  if (temporal) return;
  const turno = ++lecturaPendiente;
  let reciente: SesionCasos;
  try { reciente = await consultarSesion(); }
  catch { return; } // La siguiente activación puede volver a leer la última respuesta confirmada.
  if (turno === lecturaPendiente && !temporal) mostrarSesion(reciente);
}

function reiniciarVista(reciente: SesionCasos, borrado = false) {
  // También descarta borradores, contraseñas y letras reveladas en las demás pestañas.
  sesion = reciente;
  siglasVisibles.clear();
  pintar(true);
  if (borrado && !document.getElementById('estado-datos')) {
    document.getElementById('contenido')!.insertAdjacentHTML('beforebegin',
      '<p id="estado-datos" class="limite aviso-almacen" role="status" tabindex="-1"></p>');
  }
  avisarDatos(borrado ? 'borrado-otra' : 'cambios-ejemplo', idioma);
}

function mostrarSesion(reciente: SesionCasos) {
  if (JSON.stringify(reciente) === JSON.stringify(sesion)) return;
  if (reciente.reinicio !== sesion.reinicio) {
    reiniciarVista(reciente);
    return;
  }
  const ruta = location.hash.slice(1);
  const fichaPersonal = rutaDeFicha(ruta)?.comparacion === 'comparacion';
  const paso = porRuta.get(ruta);
  const cambiaSituacion = paso?.caso.variantes?.length && JSON.stringify(reciente.registro.situaciones) !== JSON.stringify(sesion.registro.situaciones);
  const cambiaSorteo = JSON.stringify(reciente.registro.ciegas) !== JSON.stringify(sesion.registro.ciegas);
  if ((location.hash === '#comparacion' || fichaPersonal) && cambiaSorteo) siglasVisibles.clear();
  sesion = reciente;
  if (paso && cambiaSituacion) {
    actualizarLecturas(aplicacion, tarjeta(paso, idioma, sesion));
  }
  if (fichaPersonal && cambiaSorteo) pintar(true);
  else reflejarCambio();
}
