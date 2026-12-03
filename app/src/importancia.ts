import type { Registro } from './contrato';
import { anotarPesos, ejes, pueblo, type Guardar } from './datos';
import { editorial, escapar, rotulosHtml, textoEditorial, type Idioma } from './idiomas';

// El bloque personal de Fiestas no tiene casos en este recorrido ni entra en la comparación.
const presentes = new Set(pueblo.map(paso => paso.caso.temaId));
const bloques = ejes.bloques.map(b => ({
  ...b, temas: ejes.temas.filter(t => t.bloqueId === b.id && presentes.has(t.id)),
})).filter(b => b.temas.length);

export function importancia(idioma: Idioma) {
  const t = rotulosHtml(idioma);
  const texto = (clave: string) => editorial('importancia.' + clave, idioma);
  return `<main id="contenido" class="limite caso-app importancia" lang="es">
    <div><h1 id="titulo" tabindex="-1">${texto('titulo')}</h1>
      <p class="entradilla">${texto('intro-ejemplo')}</p>
      <p>${texto('efecto-ejemplo')}</p></div>
    <form id="elegir-pesos">
      <p class="origen-pesos">${texto('por-defecto')}</p>
      ${bloques.map(({id, nombre, temas}) => `<div class="bloque-peso">
        <div class="nombre-peso"><label for="${id}">${escapar(nombre)}</label>
          <span class="valor-peso" aria-hidden="true"></span></div>
        <p id="temas-${id}">${temas.map(t => escapar(t.nombre)).join(' · ')}</p>
        <input type="range" min="0" max="2" step="0.5" value="1" id="${id}"
          aria-describedby="temas-${id} extremos-${id} peso-cero">
        <div class="extremos-peso" id="extremos-${id}">${texto('poco')}${texto('mucho')}</div>
      </div>`).join('')}
      <p id="peso-cero">${texto('nada-explica')}</p>
      <p id="peso-cambiado" class="aviso-almacen" tabindex="-1" hidden>${t('revisarBorrador')}</p>
      <div class="acciones"><button class="boton" type="submit">${texto('continuar')}</button>
        <button type="button" class="enlace discreto" id="igualar">${texto('igualar')}</button></div>
      <div id="fallo-pesos" hidden><p role="alert"></p>
        <button class="enlace discreto" type="button">${t('seguirTemporal')}</button></div>
    </form></main>`;
}

type Cambio = { origen: number; valor: number };
export interface EdicionPesos { cambios: Map<string, Cambio>; revisar: boolean }
export function prepararPesos(formulario: HTMLFormElement, idioma: Idioma, registro: Registro, guardar: Guardar, edicion?: EdicionPesos) {
  const entradas = [...formulario.querySelectorAll('input')];
  const aviso = formulario.querySelector<HTMLElement>('#peso-cambiado')!;
  const fallo = formulario.querySelector<HTMLElement>('#fallo-pesos')!;
  const valor = textoEditorial('importancia.valor', idioma);
  const numero = new Intl.NumberFormat(valor.lang, { maximumSignificantDigits: 17 });
  const cambios = edicion?.cambios ?? new Map<string, Cambio>();
  aviso.hidden = !edicion?.revisar;
  let guardados = registro.importancias;

  function dibujar(campo: HTMLInputElement, peso: number, maximo: number) {
    // El contrato admite pesos previos mayores y fraccionarios. No los redondees al abrir.
    campo.max = String(maximo);
    campo.step = peso % .5 ? 'any' : '0.5';
    campo.value = String(peso);
    const cifra = numero.format(peso);
    const limite = numero.format(maximo);
    campo.lang = valor.lang;
    campo.setAttribute('aria-valuetext', valor.texto.replace('{valor}', cifra)
      .replace('{maximo}', limite).replace('{bloque}', () => campo.labels![0]!.textContent!));
    campo.parentElement!.querySelector('.valor-peso')!.textContent = cifra + ' / ' + limite;
    campo.style.setProperty('--peso', peso / maximo * 100 + '%');
  }

  function actualizar(actual: Registro) {
    guardados = actual.importancias;
    const pesos = entradas.map(c => cambios.get(c.id)?.valor ?? guardados[c.id] ?? 1);
    const maximo = Math.ceil(Math.max(2, ...pesos, ...entradas.map(c => guardados[c.id] ?? 1)));
    entradas.forEach((campo, i) => dibujar(campo, pesos[i]!, maximo));
  }
  actualizar(registro);
  function editar(campo: HTMLInputElement, peso: number) {
    cambios.set(campo.id, {origen: cambios.get(campo.id)?.origen ?? guardados[campo.id] ?? 1, valor: peso});
    dibujar(campo, peso, Number(campo.max));
    fallo.hidden = aviso.hidden = true;
  }
  for (const campo of entradas) campo.oninput = () => editar(campo, campo.valueAsNumber);
  formulario.querySelector('#igualar')!.addEventListener('click', () => entradas.forEach(c => editar(c, 1)));

  async function confirmar(soloPestana: boolean) {
    if (formulario.inert) return;
    if (!cambios.size) { location.hash = 'mapa'; return; }
    formulario.inert = true;
    formulario.setAttribute('aria-busy', 'true');
    fallo.hidden = true;
    let revisar = false;
    try {
      const actual = await guardar(base => {
        const nuevos: Registro['importancias'] = {};
        for (const [id, cambio] of cambios) {
          const vigente = base.registro.importancias[id] ?? 1;
          if (vigente === cambio.valor) continue;
          if (vigente !== cambio.origen) revisar = true;
          nuevos[id] = cambio.valor;
        }
        return revisar || !Object.keys(nuevos).length ? base : anotarPesos(base, nuevos, idioma);
      }, soloPestana);
      if (!formulario.isConnected || location.hash !== '#importancia') return;
      if (!revisar) { location.hash = 'mapa'; return; }
      actualizar(actual.registro);
      for (const [id, cambio] of cambios) cambio.origen = guardados[id] ?? 1;
      aviso.hidden = false;
    } catch {
      fallo.hidden = false;
      fallo.querySelector('p')!.innerHTML = rotulosHtml(idioma)('falloGuardado');
    } finally {
      formulario.inert = false;
      formulario.removeAttribute('aria-busy');
      if (!fallo.hidden) formulario.querySelector<HTMLButtonElement>('[type=submit]')!.focus();
      else if (revisar) aviso.focus();
    }
  }
  formulario.addEventListener('submit', evento => { evento.preventDefault(); void confirmar(false); });
  fallo.querySelector('button')!.addEventListener('click', () => { void confirmar(true); });
  return { actualizar, borrador: () => ({ cambios: new Map(cambios), revisar: !aviso.hidden }) };
}
