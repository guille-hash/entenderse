import type { Registro } from './contrato';
import { anotarTurno, pendientesBiblioteca, turnos, turnosGuardados, type SesionCasos } from './datos';
import { editorial, escapar, rotulosHtml, type Idioma } from './idiomas';

export function situacion(idioma: Idioma): string {
  const t = rotulosHtml(idioma);
  const opcion = (id: string, texto: string) => `<label class="opcion"><input type="radio" name="turno" value="${escapar(id)}"><strong>${texto}</strong></label>`;
  return `<main id="contenido" class="caso-app situacion" lang="es"><div class="columna-caso">
    <h1 id="titulo" tabindex="-1">${editorial('situacion.titulo', idioma)}</h1>
    <p class="entradilla">${editorial('situacion.intro-ejemplo', idioma)}</p>
    <form id="elegir-turno"><fieldset class="respuestas" aria-describedby="aviso-turno">
      <legend class="solo-lector">${editorial('situacion.titulo', idioma)}</legend>
      <p id="aviso-turno">${editorial('situacion.garantias', idioma)}</p>
      <div class="opciones">${turnos.map(s => opcion(s.id, escapar(s.texto))).join('')}
        ${opcion('', editorial('situacion.prefiero-no-decirlo', idioma))}</div>
      </fieldset>
      <p id="turno-cambiado" class="aviso-almacen" tabindex="-1" hidden>${t('revisarBorrador')}</p>
      <div class="acciones"><button class="boton" type="submit"></button>
        <a class="enlace" id="omitir-turno" href="#caso-1">${editorial('situacion.saltar', idioma)}</a></div>
      <div id="fallo-turno" hidden><p role="alert"></p>
        <button class="enlace discreto" type="button">${t('seguirTemporal')}</button></div>
    </form></div></main>`;
}

export interface BorradorTurno { elegido: string; origen: string[]; revisar: boolean }
type Guardar = (aplicar: (previa: SesionCasos) => SesionCasos, soloPestana: boolean) => Promise<SesionCasos>;

export function prepararTurno(formulario: HTMLFormElement, idioma: Idioma, registro: Registro, guardar: Guardar, edicion?: BorradorTurno) {
  const radios = [...formulario.querySelectorAll<HTMLInputElement>('[name="turno"]')];
  const seguir = formulario.querySelector<HTMLButtonElement>('[type="submit"]')!;
  const saltar = formulario.querySelector<HTMLAnchorElement>('#omitir-turno')!;
  const aviso = formulario.querySelector<HTMLElement>('#turno-cambiado')!;
  const fallo = formulario.querySelector<HTMLElement>('#fallo-turno')!;
  const t = rotulosHtml(idioma);
  let borrador = edicion;
  let origen = turnosGuardados(registro);
  let guardando = false;

  function actualizar(actual: Registro) {
    const siguiente = pendientesBiblioteca(actual)[0];
    saltar.hash = siguiente?.ruta ?? 'mapa';
    const accion = siguiente ? editorial('situacion.guardar', idioma) : t('verMiMapa');
    if (seguir.innerHTML !== accion) seguir.innerHTML = accion;
    if (!borrador) origen = turnosGuardados(actual);
    const elegido = borrador ? borrador.elegido : origen.length === 1 ? origen[0] : undefined;
    for (const radio of radios) radio.checked = radio.value === elegido;
    aviso.hidden = !borrador?.revisar;
  }
  actualizar(registro);

  formulario.addEventListener('change', evento => {
    if (!(evento.target instanceof HTMLInputElement)) return;
    borrador = { elegido: evento.target.value, origen: borrador?.origen ?? origen, revisar: false };
    aviso.hidden = true;
    fallo.hidden = true;
  });
  async function confirmar(soloPestana: boolean) {
    if (guardando) return;
    const propuesta = borrador;
    if (!propuesta) { location.hash = saltar.hash; return; }
    guardando = true;
    formulario.inert = true;
    formulario.setAttribute('aria-busy', 'true');
    fallo.hidden = true;
    let revisar = false;
    try {
      const actual = await guardar(base => {
        const vigentes = turnosGuardados(base.registro);
        const deseados = propuesta.elegido ? [propuesta.elegido] : [];
        if (JSON.stringify(vigentes) === JSON.stringify(deseados)) return base;
        if (JSON.stringify(vigentes) !== JSON.stringify(propuesta.origen)) {
          revisar = true;
          return base;
        }
        return anotarTurno(base, propuesta.elegido, idioma);
      }, soloPestana);
      if (!formulario.isConnected || location.hash !== '#situacion') return;
      if (revisar) {
        borrador = { ...propuesta, origen: turnosGuardados(actual.registro), revisar: true };
        actualizar(actual.registro);
      } else location.hash = pendientesBiblioteca(actual.registro)[0]?.ruta ?? 'mapa';
    } catch {
      fallo.hidden = false;
      fallo.querySelector('p')!.innerHTML = t('falloGuardado');
    } finally {
      guardando = false;
      formulario.inert = false;
      formulario.removeAttribute('aria-busy');
      if (formulario.isConnected && revisar) aviso.focus();
      if (formulario.isConnected && !fallo.hidden) seguir.focus();
    }
  }
  formulario.addEventListener('submit', evento => {
    evento.preventDefault();
    void confirmar(false);
  });
  fallo.querySelector('button')!.addEventListener('click', () => { void confirmar(true); });
  return { actualizar, borrador: () => borrador };
}
