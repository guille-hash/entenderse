import type { Registro } from './contrato';
import { biblioteca, respuestaDelCaso } from './datos';
import { editorial, escapar, lenguas, rotulo, rotulosHtml, type Idioma, type TextoLocalizado } from './idiomas';

export function cabecera(idioma: Idioma, tema: string): string {
  const t = rotulosHtml(idioma);
  const opcion = (id: string, { texto, lang }: TextoLocalizado, actual: string) =>
    `<option lang="${lang}" value="${id}"${actual === id ? ' selected' : ''}>${escapar(texto)}</option>`;
  const temas = ['sistema', 'claro', 'oscuro'] as const;
  return `<a class="salto" href="#contenido">${t('saltarContenido')}</a>
    <header class="cabecera"><div class="limite barra">
      <a class="marca" href="#inicio"><i aria-hidden="true"></i>${t('marca')}</a>
      <div class="preferencias"><label class="tema">${t('idioma')}<select id="idioma">
        ${(Object.keys(lenguas) as Idioma[]).map(id => opcion(id, { texto: lenguas[id], lang: id }, idioma)).join('')}</select></label>
        <label class="tema">${t('tema')}<select id="tema">
        ${temas.map(id => opcion(id, rotulo(id, idioma), tema)).join('')}</select></label></div>
    </div>
    <div class="aviso-muestra limite"><p><i aria-hidden="true"></i>${editorial('aviso.ejemplo', idioma)}</p>
    ${idioma === 'es' ? '' : `<small>${t('sinTraduccion')}</small>`}</div></header>`;
}

function ficha(idioma: Idioma): string {
  const t = rotulosHtml(idioma);
  const horas = ['manana', 'tarde', 'noche'] as const;
  // La lámina de horarios es ilustrativa. El texto y las opciones completas están en las tarjetas.
  return `<div class="lamina" aria-hidden="true"><div class="ficha">
    <div class="ficha-borde"><div class="sello-libro"><i></i><i></i><i></i></div>${t('ficha')}</div>
    <b>${t('horarios')}</b>
    <div class="horario">${horas.map((clave, i) =>
      `<div>${t(clave)}<i class="horas tramo-${i}"></i></div>`).join('')}</div>
    <div class="ficha-pie"><i class="lomo"></i><i class="rayado"></i></div>
    </div></div>`;
}

export function portada(idioma: Idioma, registro: Registro): string {
  const t = rotulosHtml(idioma);
  const pendientes = biblioteca.filter(({ caso }) => !respuestaDelCaso(caso, registro));
  const siguiente = pendientes[0];
  const accion = pendientes.length === biblioteca.length ? editorial('boton.empezar', idioma)
    : siguiente ? t('retomar', { actual: siguiente.numero }) : t('verMiMapa');
  return `<main id="contenido" class="limite apertura"><div class="entrada">
    <h1 id="titulo" tabindex="-1">${editorial('llegada.titulo', idioma)}</h1><p class="entradilla">${t('entrada')}</p>
    <div class="acciones"><a class="boton" data-lectura="retomar" href="#${siguiente?.ruta ?? 'mapa'}">${accion}</a>
      <a class="enlace" href="#ejemplo">${t('verEjemplo')}</a></div>
    </div>${ficha(idioma)}</main>`;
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
