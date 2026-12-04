import { consultarSesion, sustituirSesion } from './almacen';
import { avisoDeCopia, crearCopia, ErrorCopia, leerCopia } from './copia';
import type { SesionCasos } from './datos';
import { editorial, rotulosHtml, type Idioma } from './idiomas';

export function tusDatos(idioma: Idioma, temporal: boolean, sesion: SesionCasos, bancoIncompatible: boolean) {
  const t = (id: string) => editorial('datos.' + id, idioma);
  const aviso = avisoDeCopia(sesion);
  return `<main id="contenido" class="limite caso-app tus-datos" lang="es">
    <div><h1 id="titulo" tabindex="-1">${t('titulo')}</h1>
      ${temporal && bancoIncompatible ? '' : `<p class="entradilla">${t(temporal ? 'temporal-ejemplo' : 'donde')}</p>`}
      <a class="enlace" href="#mapa">${rotulosHtml(idioma)('verMiMapa')}</a></div>
    <div>
      <p class="aviso-almacen" role="status" id="estado-datos" tabindex="-1" hidden></p>
      <form id="descargar-copia" aria-labelledby="cabecera-copia">
        <h2 id="cabecera-copia">${t('copia')}</h2>
        <p class="aviso-almacen" data-lectura="aviso-copia" id="aviso-copia" tabindex="-1"
          ${aviso ? '' : 'hidden'} ${aviso === 'formato-ejemplo' ? 'data-no-copiable' : ''}>${aviso ? t(aviso) : ''}</p>
        <div class="controles-copia">
          <p id="explica-copia">${t(temporal ? 'copia-temporal-ejemplo' : 'copia-explica')}</p>
          <label>${t('contrasena')}<input id="clave-nueva" type="password" autocomplete="new-password" aria-describedby="explica-copia"></label>
          <label hidden>${t('repetir-ejemplo')}<input id="repetir-clave" type="password" autocomplete="new-password"></label>
          <button class="boton" type="submit" aria-describedby="aviso-copia">${t('sin-clave-ejemplo')}</button>
        </div>
      </form>
      ${temporal ? '' : `<div class="acciones">
        <input id="archivo" type="file" hidden>
        <button class="enlace discreto" id="abrir-copia" type="button">${t('cargar')}</button>
        <button class="enlace discreto" id="borrar-todo" type="button" aria-haspopup="dialog">${t('borrar')}</button>
      </div>
      <dialog aria-labelledby="titulo-confirmacion" aria-describedby="aviso-confirmacion">
        <h2 id="titulo-confirmacion" tabindex="-1"></h2><div id="aviso-confirmacion"></div>
        <p id="nombre-archivo" dir="auto" hidden></p>
        <label hidden>${t('clave-ejemplo')}<input id="clave-copia" type="password" autocomplete="off"></label>
        <p id="error-copia" role="alert"></p>
        <div class="acciones">
          <button class="boton" id="cancelar-datos" type="button" autofocus></button>
          <button class="enlace discreto" id="confirmar-datos" type="button"></button>
        </div>
      </dialog>`}
    </div></main>`;
}

export function avisarDatos(id: string, idioma: Idioma) {
  const aviso = document.querySelector<HTMLElement>('#estado-datos');
  if (!aviso) return;
  aviso.innerHTML = editorial('datos.' + id, idioma);
  aviso.hidden = false;
  aviso.focus();
}

function descargar(archivo: Blob, cifrada: boolean) {
  const enlace = document.createElement('a');
  enlace.href = URL.createObjectURL(archivo);
  enlace.download = cifrada ? 'entenderse-pueblo.enc' : 'entenderse-pueblo.json';
  enlace.click();
  setTimeout(() => URL.revokeObjectURL(enlace.href), 1000);
}

type Confirmar = (actual: SesionCasos, accion: 'borrado' | 'cargado' | 'cambios-ejemplo') => void;
export function prepararDatos(raiz: HTMLElement, idioma: Idioma, sesion: () => SesionCasos, confirmar: Confirmar) {
  const campo = (id: string) => raiz.querySelector<HTMLInputElement>('#' + id)!;
  const t = (id: string) => editorial('datos.' + id, idioma);
  const estado = raiz.querySelector<HTMLElement>('#estado-datos')!;
  const formulario = raiz.querySelector<HTMLFormElement>('#descargar-copia')!;
  const dialogo = raiz.querySelector('dialog');
  const nueva = campo('clave-nueva');
  const repeticion = campo('repetir-clave');
  const boton = formulario.querySelector('button')!;
  const vigente = () => raiz.isConnected && location.hash === '#datos';
  let turno = 0;
  function comprobarClave() {
    boton.innerHTML = t(nueva.value ? 'con-clave-ejemplo' : 'sin-clave-ejemplo');
    repeticion.parentElement!.hidden = !nueva.value;
    if (!nueva.value) repeticion.value = '';
  }
  nueva.oninput = comprobarClave;
  formulario.onsubmit = async evento => {
    evento.preventDefault();
    if (formulario.inert) return;
    // Si el navegador vació el campo sin evento, el botón aún prometía cifrado.
    const esperabaClave = !repeticion.parentElement!.hidden;
    comprobarClave();
    if ((esperabaClave && !nueva.value) || nueva.value !== repeticion.value) { avisarDatos('distintas-ejemplo', idioma); return; }
    estado.hidden = true;
    formulario.inert = true;
    formulario.setAttribute('aria-busy', 'true');
    const intento = ++turno;
    try {
      const origen = sesion();
      const cifrada = !!nueva.value;
      const archivo = await crearCopia(origen, nueva.value);
      const actual = dialogo ? await consultarSesion() : sesion();
      if (turno !== intento || !vigente()) return;
      if (JSON.stringify(origen) !== JSON.stringify(actual)) { confirmar(actual, 'cambios-ejemplo'); return; }
      descargar(archivo, cifrada);
      nueva.value = '';
      comprobarClave();
    } catch {
      if (vigente() && turno === intento) avisarDatos('fallo-ejemplo', idioma);
    } finally {
      formulario.inert = false;
      formulario.removeAttribute('aria-busy');
      if (vigente() && turno === intento && estado.hidden) boton.focus();
    }
  };
  if (!dialogo) return;

  const archivo = campo('archivo');
  const clave = campo('clave-copia');
  const nombre = raiz.querySelector<HTMLElement>('#nombre-archivo')!;
  const error = raiz.querySelector<HTMLElement>('#error-copia')!;
  const cancelar = raiz.querySelector<HTMLButtonElement>('#cancelar-datos')!;
  const aceptar = raiz.querySelector<HTMLButtonElement>('#confirmar-datos')!;

  function preguntar(copia?: Awaited<ReturnType<typeof leerCopia>>, fichero?: File) {
    const intento = ++turno;
    const accion = copia ? 'cargar' : 'borrar';
    const origen = sesion();
    estado.hidden = true;
    error.replaceChildren();
    nombre.textContent = fichero?.name ?? '';
    nombre.hidden = !copia;
    clave.parentElement!.hidden = !copia?.cifrada;
    const titulo = raiz.querySelector<HTMLElement>('#titulo-confirmacion')!;
    titulo.innerHTML = t(accion);
    raiz.querySelector('#aviso-confirmacion')!.innerHTML =
      `<p>${t(accion + '-confirma')}</p>` + (copia ? '' : `<p>${t('borrar-pestanas')}</p>`);
    cancelar.innerHTML = t(accion + '-no');
    aceptar.innerHTML = t(accion + '-si');
    aceptar.disabled = false;
    dialogo!.showModal();
    if (copia?.cifrada) clave.focus();
    // Con letra grande, el foco en «No, volver» puede dejar las consecuencias fuera de la vista.
    if (!copia && dialogo!.scrollHeight > dialogo!.clientHeight) {
      titulo.focus();
      dialogo!.scrollTop = 0;
    }
    const abierto = () => vigente() && turno === intento && dialogo!.open;
    aceptar.onclick = async () => {
      aceptar.disabled = true;
      error.replaceChildren();
      try {
        const destino = copia ? await copia.abrir(clave.value) : null;
        if (!abierto()) return;
        const {actual, confirmado} = await sustituirSesion(origen, destino, abierto);
        if (!confirmado && !abierto()) return;
        dialogo!.close();
        confirmar(actual, !confirmado ? 'cambios-ejemplo' : copia ? 'cargado' : 'borrado');
      } catch (e) {
        if (abierto()) {
          error.innerHTML = t(e instanceof ErrorCopia ? e.aviso : 'fallo-ejemplo');
          if (copia?.cifrada) { clave.focus(); clave.select(); }
          else cancelar.focus();
        }
      } finally { if (turno === intento) aceptar.disabled = false; }
    };
  }
  clave.onkeydown = evento => {
    if (evento.key !== 'Enter' || evento.isComposing || evento.repeat) return;
    evento.preventDefault();
    aceptar.click();
  };
  dialogo.onclose = () => {
    if (dialogo.open) return;
    clave.value = '';
    nombre.textContent = '';
    aceptar.onclick = null;
  };
  cancelar.onclick = () => dialogo.close();
  raiz.querySelector<HTMLButtonElement>('#borrar-todo')!.onclick = () => preguntar();
  raiz.querySelector<HTMLButtonElement>('#abrir-copia')!.onclick = () => archivo.click();
  archivo.onchange = async () => {
    const fichero = archivo.files?.[0];
    archivo.value = '';
    if (!fichero) return;
    const intento = ++turno;
    try {
      const copia = await leerCopia(fichero);
      if (turno === intento && vigente()) preguntar(copia, fichero);
    } catch {
      if (turno === intento && vigente()) avisarDatos('archivo-mal', idioma);
    }
  };
}
