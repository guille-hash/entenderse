// Estos componentes reciben texto del catálogo y datos ya orientados para la lectura.
function escapar(valor) {
  return String(valor).replace(/[&<>"']/g, caracter => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[caracter]);
}

function selectorTema(etiqueta, nombres) {
  return `<label class="tema" data-selector-tema hidden><span>${escapar(etiqueta)}</span>
    <select>${['auto', 'claro', 'oscuro'].map((valor, i) =>
      `<option value="${valor}">${escapar(nombres[i])}</option>`).join('')}</select></label>`;
}

function billete(t) {
  return `<figure class="billete"><div class="talon"><span>${escapar(t.temaEscena)}</span><span>${escapar(t.billete)}</span></div>
    <div class="viaje"><b>${escapar(t.tituloEscena)}</b><div class="linea-viaje" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><div class="paradas"><span>${escapar(t.paradas[0])}</span><span>${escapar(t.paradas[1])}</span></div></div>
    <figcaption class="salida"><span>${escapar(t.salida)}</span><strong>${escapar(t.hora)}</strong></figcaption></figure>`;
}

function grupoRespuestas(id, t) {
  const nombre = escapar(id);
  const opciones = t.opciones.map(([valor, titulo, razon]) => `
    <label class="opcion"><input type="radio" name="${nombre}" value="${escapar(valor)}">
      <span><strong>${escapar(titulo)}</strong><small>${escapar(razon)}</small></span></label>`).join('');
  return `<fieldset class="respuestas"><legend>${escapar(t.pregunta)}</legend>
    <div class="opciones" data-barajar>${opciones}</div>
    <div class="alternativas">
      <label><input type="radio" name="${nombre}" value="otra">${escapar(t.otra)}</label>
      <label><input type="radio" name="${nombre}" value="duda">${escapar(t.duda)}</label>
    </div>
    <label class="palabras"><span>${escapar(t.palabras)}</span><textarea rows="3"></textarea></label>
  </fieldset>`;
}

// Una sola lectura numérica alimenta la tira, la tabla y la alternativa del plano.
function tienePosicion(eje) {
  return [eje?.desde, eje?.punto, eje?.hasta].every(n => Number.isInteger(n) && n >= 1 && n <= 5)
    && eje.desde <= eje.punto && eje.punto <= eje.hasta;
}

function lectura(eje, t) {
  return t.lectura(t.formato.format(eje.punto), t.formato.format(eje.desde), t.formato.format(eje.hasta));
}

function tira(eje, t) {
  if (!tienePosicion(eje)) {
    return `<li class="eje"><h4>${escapar(eje.titulo)}</h4><p class="sin-datos">${escapar(t.sinDatos)}</p></li>`;
  }
  return `<li class="eje"><div class="eje-cab"><h4>${escapar(eje.titulo)}</h4><span>${escapar(t.fiabilidad)} · ${escapar(eje.fiabilidad)}</span></div>
    <div class="tira" aria-hidden="true"><i class="regla"></i>
      <i class="banda" data-desde="${escapar(eje.desde)}" data-hasta="${escapar(eje.hasta)}"${eje.desde === eje.hasta ? ' data-puntual' : ''}></i>
      <i class="punto" data-x="${escapar(eje.punto)}"></i></div>
    <div class="polos"><span>${escapar(eje.polos[0])}</span><span>${escapar(eje.polos[1])}</span></div>
    <span class="solo-lector">${escapar(lectura(eje, t))}</span></li>`;
}

function tablaEjes(ejes, t) {
  const cabeceras = t.cabecera.map(c => `<th scope="col">${escapar(c)}</th>`).join('');
  const filas = ejes.map(e => {
    const valores = tienePosicion(e)
      ? `<td>${escapar(t.formato.format(e.punto))}</td><td>${escapar(t.formato.format(e.desde))}–${escapar(t.formato.format(e.hasta))}</td><td>${escapar(e.fiabilidad)}</td>`
      : `<td colspan="3">${escapar(t.sinDatos)}</td>`;
    return `<tr><th scope="row">${escapar(e.titulo)}<small>${escapar(e.polos.join(' / '))}</small></th>${valores}</tr>`;
  }).join('');
  return `<details class="lectura"><summary>${escapar(t.tabla)}</summary><p>${escapar(t.escala)}</p>
    <table><caption class="solo-lector">${escapar(t.ejes)}</caption><thead><tr>${cabeceras}</tr></thead><tbody>${filas}</tbody></table>
  </details>`;
}

function plano(x, y, t) {
  if (!tienePosicion(x) || !tienePosicion(y)) return `<p class="sin-datos">${escapar(t.sinDatos)}</p>`;
  const alternativa = [x, y].map((eje, i) => {
    return t.lecturaPlano(t.orientaciones[i], eje.titulo, eje.polos, lectura(eje, t));
  }).join(' ');
  return `<figure class="plano"><div aria-hidden="true">
    <div class="polo-y">${escapar(y.polos[1])}</div>
    <div class="campo"><i class="banda" data-desde="${escapar(x.desde)}" data-hasta="${escapar(x.hasta)}" data-abajo="${escapar(y.desde)}" data-arriba="${escapar(y.hasta)}"${x.desde === x.hasta && y.desde === y.hasta ? ' data-puntual' : ''}></i>
      <i class="punto" data-x="${escapar(x.punto)}" data-y="${escapar(y.punto)}"></i></div>
    <div class="polo-y">${escapar(y.polos[0])}</div>
    <div class="polos"><span>${escapar(x.polos[0])}</span><span>${escapar(x.polos[1])}</span></div></div>
    <figcaption class="solo-lector">${escapar(alternativa)}</figcaption></figure>`;
}

export { escapar, selectorTema, billete, grupoRespuestas, tira, tablaEjes, plano };
