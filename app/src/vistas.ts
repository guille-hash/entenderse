import type { Registro } from './contrato';
import { biblioteca, pendientesBiblioteca, pendientesPueblo, pueblo, respuestaDelCaso, type Paso } from './datos';
import { editorial, escapar, lenguas, rotulo, rotulosHtml, type Idioma, type TextoLocalizado } from './idiomas';

export function cabecera(idioma: Idioma, tema: string): string {
  const t = rotulosHtml(idioma);
  const opcion = (id: string, { texto, lang }: TextoLocalizado, actual: string) =>
    `<option lang="${lang}" value="${id}"${actual === id ? ' selected' : ''}>${escapar(texto)}</option>`;
  const temas = ['sistema', 'claro', 'oscuro'] as const;
  return `<header class="cabecera"><div class="limite barra">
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

// Estimación para las escenas del pueblo, pendiente de contraste con personas.
function minutosDelRecorrido(pasos: Paso[]) {
  const palabras = pasos.reduce((total, { caso }) => {
    const textos = [caso.escena, caso.pregunta, ...caso.opciones.flatMap(o => [o.texto, o.razon, o.precio])];
    return total + textos.join(' ').trim().split(/\s+/).length;
  }, 0);
  return Math.max(1, Math.round(palabras / 150 + pasos.length / 4));
}
const duraciones = { biblioteca: minutosDelRecorrido(biblioteca), pueblo: minutosDelRecorrido(pueblo) };

export function portada(idioma: Idioma, registro: Registro, temporal: boolean): string {
  const t = rotulosHtml(idioma);
  const pendientes = pendientesBiblioteca(registro);
  const siguiente = pendientes[0];
  const seguir = (paso: Paso) => editorial('llegada.seguir-ejemplo', idioma, { actual: paso.numero });
  const accion = pendientes.length === biblioteca.length ? editorial('boton.empezar', idioma)
    : siguiente ? seguir(siguiente) : t('verMiMapa');
  const restantes = pendientesPueblo(registro);
  const largo = restantes[0];
  const soloDudasOSaltos = !largo && pueblo.every(({ caso }) => {
    const tipo = respuestaDelCaso(caso, registro)?.tipo;
    return tipo === 'no-claro' || tipo === 'saltar';
  });
  const destino = largo?.ruta ?? (soloDudasOSaltos ? pueblo[0]!.ruta : 'comparacion');
  const recorrer = restantes.length === pueblo.length ? editorial('llegada.recorrer-ejemplo', idioma)
    : largo ? seguir(largo)
      : t(soloDudasOSaltos ? 'revisarPueblo' : 'verComparacion');
  // Si ambos invitan a seguir por el mismo caso, también se distinguen en la lista de enlaces.
  const relacion = (id: string) => accion === recorrer
    ? `aria-labelledby="ir-${id} ${id}"` : `aria-describedby="${id}"`;
  const avance = (nombre: 'biblioteca' | 'pueblo', total: number, faltan: number) => {
    const clave = total === faltan ? nombre + '-ejemplo' : 'avance-' + nombre;
    return editorial('llegada.' + clave, idioma, { total, vistos: total - faltan, minutos: duraciones[nombre] });
  };
  return `<main id="contenido" class="limite apertura"><div class="entrada">
    <h1 id="titulo" tabindex="-1">${editorial('llegada.titulo', idioma)}</h1><p class="entradilla">${editorial('llegada.intro-ejemplo', idioma)}</p>
    ${temporal ? '' : `<p class="dato-local">${editorial('llegada.privacidad-ejemplo', idioma)}</p>`}
    <div class="recorridos">
      <div><a class="boton" id="ir-corto" data-lectura="retomar" href="#${siguiente?.ruta ?? 'mapa'}" ${relacion('corto')}>${accion}</a>
        <p id="corto" data-lectura="avance-corto">${avance('biblioteca', biblioteca.length, pendientes.length)}</p></div>
      <div><a class="boton" id="ir-largo" data-lectura="pueblo" href="#${destino}" ${relacion('largo')}>${recorrer}</a>
        <p id="largo" data-lectura="avance-largo">${avance('pueblo', pueblo.length, restantes.length)}</p></div>
    </div>
    <div class="acciones">
      <a class="enlace" href="#ejemplo">${t('verEjemplo')}</a>
      <a class="enlace" href="#situacion">${editorial('situacion.titulo', idioma)}</a></div>
    <details class="guia-inicio"><summary>${editorial('llegada.saber-mas', idioma)}</summary>
      <p>${t('entrada')} ${editorial('llegada.casos-ejemplo', idioma)}</p>
      <p>${editorial('llegada.que-no-es', idioma)}</p>
      ${temporal ? '' : `<p>${editorial('llegada.datos', idioma)}</p>`}</details>
    </div>${ficha(idioma)}</main>`;
}

export function paginaNoEncontrada(idioma: Idioma) {
  return `<main id="contenido" class="limite caso-app"><h1 id="titulo" tabindex="-1">${editorial('vacio.no-existe', idioma)}</h1>
    <div class="acciones"><a class="enlace" href="#inicio">${rotulosHtml(idioma)('volverPortada')}</a></div></main>`;
}

// Al actualizar los resultados, los enlaces conservan el foco y la tabla conserva su apertura.
export function actualizarLecturas(raiz: HTMLElement, html: string) {
  const plantilla = document.createElement('template');
  plantilla.innerHTML = html;
  for (const nueva of plantilla.content.querySelectorAll<HTMLElement>('[data-lectura]')) {
    const anterior = raiz.querySelector<HTMLElement>(`[data-lectura="${nueva.dataset.lectura}"]`);
    if (!anterior || anterior.isEqualNode(nueva)) continue;
    if (anterior instanceof HTMLAnchorElement && nueva instanceof HTMLAnchorElement) {
      for (const atributo of ['href', 'aria-labelledby', 'aria-describedby']) {
        const valor = nueva.getAttribute(atributo);
        if (valor === null) anterior.removeAttribute(atributo);
        else anterior.setAttribute(atributo, valor);
      }
      anterior.replaceChildren(...nueva.childNodes);
    } else anterior.replaceWith(nueva);
  }
}
