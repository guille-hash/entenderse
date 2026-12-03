import type { Caso, Respuesta } from './contrato';
import { casoEnSituacion, respuestaAntigua, respuestaDelCaso, type Paso, type SesionCasos } from './datos';
import { editorial, escapar, rotulo, rotulosHtml, type Idioma } from './idiomas';

const limiteTexto = 1000;

export interface Borrador {
  eleccion: string;
  texto: string;
  parecidas: string[];
}

function desdeRespuesta(respuesta?: Respuesta): Borrador {
  return {
    eleccion: respuesta?.tipo === 'opcion' ? respuesta.opcionId : respuesta?.tipo ?? '',
    texto: respuesta?.tipo === 'libre' ? respuesta.texto : '',
    parecidas: respuesta?.tipo === 'libre' ? respuesta.parecidaA : [],
  };
}

export function mismaSeleccion(anterior: Respuesta | undefined, actual: Respuesta | undefined): boolean {
  const mostrada = desdeRespuesta(anterior);
  const vigente = desdeRespuesta(actual);
  return mostrada.eleccion === vigente.eleccion && mostrada.texto === vigente.texto
    && mostrada.parecidas.length === vigente.parecidas.length && mostrada.parecidas.every(id => vigente.parecidas.includes(id));
}

function otraPerspectiva(base: Caso, actual: Caso, sesion: SesionCasos, idioma: Idioma): string {
  if (!base.variantes?.length) return '';
  const otras = base.variantes.filter(v => actual === base || !sesion.registro.situaciones.includes(v.situacionId))
    .map(v => casoEnSituacion(base, [v.situacionId]));
  if (actual !== base) otras.unshift(base);
  const orden = sesion.orden[base.id]!;
  const escenas = otras.map(caso => {
    const opciones = orden.map(id => caso.opciones.find(o => o.id === id)!);
    return `<section><p>${escapar(caso.escena)}</p><h2>${escapar(caso.pregunta)}</h2>
      <ul>${opciones.map(o => `<li><strong>${escapar(o.texto)}</strong> ${escapar(o.razon)} ${escapar(o.precio)}</li>`).join('')}</ul></section>`;
  });
  return `<details class="otra-perspectiva"><summary>${editorial('situacion.otro-lado', idioma)}</summary>
    <p>${editorial('situacion.otro-lado-explica', idioma)}</p><div data-lectura="perspectivas">${escenas.join('')}</div></details>`;
}

export function tarjeta(paso: Paso, idioma: Idioma, sesion: SesionCasos, edicion?: Borrador): string {
  const { numero, total } = paso;
  const revision = paso.ruta.startsWith('revisar-');
  const caso = casoEnSituacion(paso.caso, sesion.registro.situaciones);
  const borrador = edicion ?? desdeRespuesta(respuestaDelCaso(caso, sesion.registro));
  const marcado = (id: string) => borrador.eleccion === id ? ' checked' : '';
  const t = rotulosHtml(idioma);
  const aviso = rotulo(edicion ? 'revisarBorrador' : 'revisarRespuesta', idioma);
  const ordenadas = sesion.orden[caso.id]!.map(id => caso.opciones.find(opcion => opcion.id === id)!);
  const opciones = ordenadas.map(opcion =>
    `<label class="opcion"><input type="radio" name="eleccion" value="${escapar(opcion.id)}" required${marcado(opcion.id)}>
    <span data-lectura="opcion-${opcion.id}"><strong>${escapar(opcion.texto)}</strong><small>${escapar(opcion.razon)} ${escapar(opcion.precio)}</small></span></label>`);
  const parecidas = ordenadas.map(opcion =>
    `<label><input type="checkbox" name="parecida" value="${escapar(opcion.id)}"${borrador.parecidas.includes(opcion.id) ? ' checked' : ''}>
    <span data-lectura="parecida-${opcion.id}">${escapar(opcion.texto)}</span></label>`);
  const progreso = revision ? '' : Array.from({ length: total }, (_, i) => `<i${i < numero ? ' class="activo"' : ''}></i>`).join('');
  return `<main id="contenido" class="caso-app" lang="es"><div class="columna-caso">
    <div class="pregunta-caso">
      <div class="metadatos" id="paso">${t('paso', { actual: numero, total })}<div class="progreso" aria-hidden="true">${progreso}</div></div>
      <p id="escena" class="escena" data-lectura="escena">${escapar(caso.escena)}</p>
      <h1 id="titulo" tabindex="-1" aria-describedby="paso escena"><span data-lectura="pregunta">${escapar(caso.pregunta)}</span></h1>
    </div>
    <form id="responder"><p id="aviso-cambio" class="aviso-almacen" tabindex="-1" lang="${aviso.lang}" hidden>${escapar(aviso.texto)}</p>
      <p id="aviso-version" class="aviso-almacen"${respuestaAntigua(caso, sesion.registro) ? '' : ' hidden'}>${editorial('eje.sustituir', idioma)}</p>
      <fieldset class="respuestas"><legend>${t('selecciona')}</legend><div class="opciones">${opciones.join('')}</div>
      <div class="alternativas">
        <label><input type="radio" value="libre" name="eleccion" aria-controls="detalle-libre"${marcado('libre')}>${t('otraForma')}</label>
        <label><input type="radio" value="no-claro" name="eleccion"${marcado('no-claro')}>${editorial('boton.no-claro', idioma)}</label>
      </div></fieldset>
      <fieldset id="detalle-libre" class="detalle-libre" hidden disabled><legend class="solo-lector">${t('otraForma')}</legend>
        <div class="palabras"><label for="texto-libre">${t('tusPalabras')}</label>
          <small id="limite-texto">${t('limiteTexto', { limite: limiteTexto })}</small>
          <textarea id="texto-libre" name="texto" rows="3" maxlength="${limiteTexto}" aria-describedby="limite-texto" spellcheck="false" required>${escapar(borrador.texto)}</textarea>
          <p id="error-texto" class="error-campo" hidden>${t('faltaTexto')}</p></div>
        <fieldset class="parecidas"><legend>${t('parecidas')}</legend>
          <p id="error-parecida" class="error-campo" hidden>${t('faltaParecida')}</p>${parecidas.join('')}</fieldset>
      </fieldset>
      <div class="acciones"><button class="boton" type="submit">${revision ? editorial('eje.confirmar', idioma) : t(paso.siguiente === 'mapa' ? 'verMiMapa' : 'continuar')}</button>
      <button class="enlace discreto" type="button" id="saltar">${editorial('boton.saltar', idioma)}</button>
      ${paso.anterior ? `<a class="enlace anterior" href="#${paso.anterior}">${revision ? editorial('eje.cancelar', idioma) : t('regresar')}</a>` : ''}</div>
      <div id="fallo-guardado" hidden><p role="alert"></p><button class="enlace discreto" type="button" id="usar-temporal">${t('seguirTemporal')}</button></div>
    </form>${caso.procedencia.codificacion === 'ia' && caso.procedencia.validacion.estado === 'pendiente'
      ? `<p class="origen" data-procedencia="ia">${t('procedencia')}</p>` : ''}${otraPerspectiva(paso.caso, caso, sesion, idioma)}
  </div></main>`;
}

export function leerBorrador(formulario: HTMLFormElement): Borrador {
  return {
    eleccion: formulario.querySelector<HTMLInputElement>('[name="eleccion"]:checked')?.value ?? '',
    texto: formulario.querySelector('textarea')!.value,
    parecidas: [...formulario.querySelectorAll<HTMLInputElement>('[name="parecida"]:checked')].map(campo => campo.value),
  };
}

function validarConAviso(campo: HTMLTextAreaElement | HTMLInputElement, aviso: HTMLElement, controles: HTMLElement[] = [campo]) {
  const ayudas = controles.map(control => ({ control, inicial: control.getAttribute('aria-describedby') ?? '' }));
  function mostrarAviso(visible: boolean) {
    aviso.hidden = !visible;
    for (const { control, inicial } of ayudas) {
      const descripcion = visible ? (inicial + ' ' + aviso.id).trim() : inicial;
      if (descripcion) control.setAttribute('aria-describedby', descripcion);
      else control.removeAttribute('aria-describedby');
      if (visible) control.setAttribute('aria-invalid', 'true');
      else control.removeAttribute('aria-invalid');
    }
  }
  campo.addEventListener('invalid', evento => {
    evento.preventDefault();
    mostrarAviso(true);
    if (campo === campo.form?.querySelector('input:invalid, textarea:invalid')) campo.focus();
  });
  return (valido: boolean) => {
    campo.setCustomValidity(valido ? '' : aviso.textContent!);
    if (valido && !aviso.hidden) mostrarAviso(false);
  };
}

export function prepararCampos(formulario: HTMLFormElement) {
  const detalle = formulario.querySelector<HTMLFieldSetElement>('#detalle-libre')!;
  const texto = formulario.querySelector('textarea')!;
  const casillas = [...detalle.querySelectorAll<HTMLInputElement>('[name="parecida"]')];
  const validarTexto = validarConAviso(texto, detalle.querySelector('#error-texto')!);
  const validarParecidas = validarConAviso(casillas[0]!, detalle.querySelector('#error-parecida')!, casillas);
  function ajustar() {
    const borrador = leerBorrador(formulario);
    detalle.hidden = detalle.disabled = borrador.eleccion !== 'libre';
    validarTexto(detalle.disabled || texto.value.trim().length > 0);
    for (const casilla of casillas) casilla.disabled = !casilla.checked && borrador.parecidas.length >= 2;
    validarParecidas(detalle.disabled || borrador.parecidas.length > 0);
  }
  formulario.addEventListener('input', ajustar);
  ajustar();
  // Solo se llama mientras la persona aún no ha editado esta tarjeta.
  return (respuesta?: Respuesta) => {
    const borrador = desdeRespuesta(respuesta);
    for (const campo of formulario.querySelectorAll<HTMLInputElement>('[name="eleccion"]')) {
      campo.checked = campo.value === borrador.eleccion;
    }
    if (texto.value !== borrador.texto) texto.value = borrador.texto;
    for (const casilla of casillas) casilla.checked = borrador.parecidas.includes(casilla.value);
    ajustar();
  };
}

export function confirmar(caso: Caso, borrador: Borrador | 'saltar'): Respuesta | undefined {
  const base = { casoId: caso.id, casoVersion: caso.version, momento: new Date().toISOString() };
  if (borrador === 'saltar') return { ...base, tipo: 'saltar' };
  if (borrador.eleccion === 'no-claro') return { ...base, tipo: 'no-claro' };
  const delCaso = (id: string) => caso.opciones.some(opcion => opcion.id === id);
  if (borrador.eleccion === 'libre') {
    const texto = borrador.texto.trim();
    const parecidaA = [...new Set(borrador.parecidas)];
    if (!texto || texto.length > limiteTexto || parecidaA.length < 1 || parecidaA.length > 2 || !parecidaA.every(delCaso)) return;
    return { ...base, tipo: 'libre', texto, parecidaA, propuestaIA: false };
  }
  if (delCaso(borrador.eleccion)) return { ...base, tipo: 'opcion', opcionId: borrador.eleccion };
}
