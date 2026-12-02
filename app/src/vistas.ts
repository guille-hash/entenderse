import type { Caso } from './contrato';
import { opcionesPorCaso, personal, recorrido } from './datos';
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

export function portada(idioma: Idioma): string {
  return `<main id="contenido" class="limite apertura"><div class="entrada">
    <h1 id="titulo" tabindex="-1">${editorial('llegada.titulo', idioma)}</h1><p class="entradilla">${es.entrada}</p>
    <div class="acciones"><a class="boton" href="#caso-1">${editorial('boton.empezar', idioma)}</a>
      <a class="enlace" href="#ejemplo">${es.verEjemplo}</a></div>
    </div>${ficha()}</main>`;
}

export function tarjeta(caso: Caso, indice: number, idioma: Idioma): string {
  const respuesta = personal.respuestas.find(r => r.casoId === caso.id);
  const marcado = respuesta?.tipo === 'opcion' ? respuesta.opcionId : respuesta?.tipo;
  const paso = interpolar(es.paso, { actual: indice + 1, total: recorrido.length });
  const opciones = opcionesPorCaso.get(caso.id)!.map(opcion =>
    `<label class="opcion"><input type="radio" name="eleccion" value="${escapar(opcion.id)}" required${marcado === opcion.id ? ' checked' : ''}>
    <span><strong>${escapar(opcion.texto)}</strong><small>${escapar(opcion.razon)} ${escapar(opcion.precio)}</small></span></label>`);
  const progreso = recorrido.map((_, i) => `<i${i <= indice ? ' class="activo"' : ''}></i>`).join('');
  return `<main id="contenido" class="caso-app"><div class="columna-caso">
    <div class="metadatos"><span>${escapar(paso)}</span><div class="progreso" aria-hidden="true">${progreso}</div></div>
    <p class="escena">${escapar(caso.escena)}</p><h1 id="titulo" tabindex="-1">${escapar(caso.pregunta)}</h1>
    <form id="responder"><fieldset class="respuestas"><legend>${es.selecciona}</legend><div class="opciones">${opciones.join('')}</div>
      <div class="alternativas"><label><input type="radio" value="no-claro" name="eleccion"${marcado === 'no-claro' ? ' checked' : ''}>
      ${editorial('boton.no-claro', idioma)}</label></div></fieldset>
      <div class="acciones"><button class="boton" type="submit">${indice === recorrido.length - 1 ? es.verMiMapa : es.continuar}</button>
      <button class="enlace discreto" type="button" id="saltar">${editorial('boton.saltar', idioma)}</button>
      ${indice > 0 ? `<a class="enlace anterior" href="#caso-${indice}">${es.regresar}</a>` : ''}</div>
    </form>${caso.procedencia.codificacion === 'ia' && caso.procedencia.validacion.estado === 'pendiente'
      ? `<p class="origen" data-procedencia="ia">${es.procedencia}</p>` : ''}
  </div></main>`;
}
