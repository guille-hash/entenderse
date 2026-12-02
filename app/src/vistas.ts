import type { Registro } from './contrato';
import { biblioteca, respuestaDelCaso } from './datos';
import { editorial, es, escapar, interpolar, lenguas, type Idioma } from './idiomas';

export function cabecera(idioma: Idioma, tema: string): string {
  const opcion = (id: string, nombre: string, actual: string, lang = 'es') =>
    `<option lang="${lang}" value="${id}"${actual === id ? ' selected' : ''}>${escapar(nombre)}</option>`;
  return `<a class="salto" href="#contenido">${es.saltarContenido}</a>
    <header class="cabecera"><div class="limite barra">
      <a class="marca" href="#inicio"><i aria-hidden="true"></i>${es.marca}</a>
      <div class="preferencias"><label class="tema"><span>${es.idioma}</span><select id="idioma">
        ${Object.entries(lenguas).map(([id, nombre]) => opcion(id, nombre, idioma, id)).join('')}</select></label>
        <label class="tema"><span>${es.tema}</span><select id="tema">
        ${['sistema', 'claro', 'oscuro'].map((id, i) => opcion(id, es.temas[i]!, tema)).join('')}</select></label></div>
    </div></header>
    <div class="aviso-muestra limite"><p><i aria-hidden="true"></i>${editorial('aviso.ejemplo', idioma)}</p>
    ${idioma === 'es' ? '' : `<small>${es.sinTraduccion}</small>`}</div>`;
}

function ficha(): string {
  // La lámina de horarios es ilustrativa. El texto y las opciones completas están en las tarjetas.
  return `<div class="lamina" aria-hidden="true"><div class="ficha">
    <div class="ficha-borde"><div class="sello-libro"><i></i><i></i><i></i></div><span>${es.ficha}</span></div>
    <b>${es.horarios}</b>
    <div class="horario">${es.horasFicha.map((nombre, i) =>
      `<div><span>${nombre}</span><i class="horas tramo-${i}"></i></div>`).join('')}</div>
    <div class="ficha-pie"><i class="lomo"></i><i class="rayado"></i></div>
    </div></div>`;
}

export function portada(idioma: Idioma, registro: Registro): string {
  const pendientes = biblioteca.filter(({ caso }) => !respuestaDelCaso(caso, registro));
  const siguiente = pendientes[0];
  const accion = pendientes.length === biblioteca.length ? editorial('boton.empezar', idioma)
    : siguiente ? escapar(interpolar(es.retomar, { actual: siguiente.numero })) : es.verMiMapa;
  return `<main id="contenido" class="limite apertura"><div class="entrada">
    <h1 id="titulo" tabindex="-1">${editorial('llegada.titulo', idioma)}</h1><p class="entradilla">${es.entrada}</p>
    <div class="acciones"><a class="boton" data-lectura="retomar" href="#${siguiente?.ruta ?? 'mapa'}">${accion}</a>
      <a class="enlace" href="#ejemplo">${es.verEjemplo}</a></div>
    </div>${ficha()}</main>`;
}

// Al actualizar los resultados, los enlaces conservan el foco y la tabla conserva su apertura.
export function actualizarLecturas(raiz: HTMLElement, html: string) {
  const plantilla = document.createElement('template');
  plantilla.innerHTML = html;
  for (const nueva of plantilla.content.querySelectorAll<HTMLElement>('[data-lectura]')) {
    const anterior = raiz.querySelector<HTMLElement>(`[data-lectura="${nueva.dataset.lectura}"]`);
    if (!anterior || anterior.isEqualNode(nueva)) continue;
    if (anterior instanceof HTMLAnchorElement && nueva instanceof HTMLAnchorElement) {
      anterior.setAttribute('href', nueva.getAttribute('href')!);
      anterior.replaceChildren(...nueva.childNodes);
    } else anterior.replaceWith(nueva);
  }
}
