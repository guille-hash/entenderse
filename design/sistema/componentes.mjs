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
    <div class="viaje"><b>${escapar(t.tituloEscena)}</b><div class="linea-viaje" aria-hidden="true"><i></i><i></i></div><div class="paradas"><span>${escapar(t.paradas[0])}</span><span>${escapar(t.paradas[1])}</span></div></div>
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
    <label class="palabras"><span>${escapar(t.palabras)}</span><textarea rows="3" spellcheck="false"></textarea></label>
  </fieldset>`;
}

// Las coordenadas de dibujo van de 0 a 1 desde el primer polo visible de cada eje.
/** @param {string} id @param {number | null} punto @param {number[] | null} banda */
function tiraContinua(id, punto, banda) {
  const patron = `rayas-${escapar(id)}`;
  let intervalo = '';
  if (banda) {
    const inicio = banda[0] * 100;
    const fin = banda[1] * 100;
    intervalo = inicio === fin ? `<line class="extremo" x1="${inicio}%" x2="${fin}%" y1="3" y2="33"/>` :
      `<rect class="franja" x="${inicio}%" y="13" width="${fin - inicio}%" height="10" fill="url(#${patron})"/>`;
  }
  const marca = punto === null ? '' : `<circle class="marca-punto" cx="${punto * 100}%" cy="18" r="6"/>`;
  return `<svg class="tira-continua" width="100%" height="36" aria-hidden="true" focusable="false">
    <defs><pattern id="${patron}" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M-1 1L1-1 M0 5L5 0 M4 6L6 4"/></pattern></defs>
    <line class="base" x1="0" x2="100%" y1="18" y2="18"${marca ? '' : ' stroke-dasharray="3 5"'}/>${intervalo}${marca}</svg>`;
}

/** @param {number} puntoX @param {number} puntoY @param {number[] | null} bandaX @param {number[] | null} bandaY */
function planoContinuo(puntoX, puntoY, bandaX, bandaY) {
  const ancho = 200, alto = 120;
  const vertical = distancia => (1 - distancia) * alto;
  const cx = puntoX * ancho, cy = vertical(puntoY);
  let margenes = '';
  if (bandaX) {
    const desde = bandaX[0] * ancho, hasta = bandaX[1] * ancho;
    margenes += `<line class="margen-x" x1="${desde}" x2="${hasta}" y1="${cy}" y2="${cy}"/>
      <path d="M${desde} ${cy - 6}v12 M${hasta} ${cy - 6}v12"/>`;
  }
  if (bandaY) {
    const desde = vertical(bandaY[0]), hasta = vertical(bandaY[1]);
    margenes += `<line class="margen-y" x1="${cx}" x2="${cx}" y1="${desde}" y2="${hasta}"/>
      <path d="M${cx - 6} ${desde}h12 M${cx - 6} ${hasta}h12"/>`;
  }
  return `<svg class="plano-continuo" viewBox="-8 -8 216 136" aria-hidden="true" focusable="false">
    <rect class="fondo-plano" width="${ancho}" height="${alto}"/>
    <path class="reticula" d="M50 0v120 M100 0v120 M150 0v120 M0 30h200 M0 60h200 M0 90h200"/>
    <g class="margenes-plano">${margenes}</g><circle class="punto-plano" cx="${cx}" cy="${cy}" r="3.8"/></svg>`;
}

// La maqueta de origen expresa sus datos ficticios entre 1 y 5.
function leerMuestra(eje, t) {
  const enEscala = n => Number.isFinite(n) && n >= 1 && n <= 5;
  if (eje?.informable === false || !enEscala(eje?.punto)) return null;
  const distancia = n => (n - 1) / 4;
  const punto = distancia(eje.punto);
  const banda = enEscala(eje.desde) && enEscala(eje.hasta) && eje.desde <= eje.punto && eje.punto <= eje.hasta
    ? [distancia(eje.desde), distancia(eje.hasta)] : null;
  const posicionTexto = t.formato.format(punto);
  const margenTexto = banda ? banda.map(t.formato.format).join(' – ') : t.sinMargen;
  return { punto, banda, posicionTexto, margenTexto, lectura: t.lectura(posicionTexto, margenTexto) };
}

function tira(eje, t) {
  const datos = leerMuestra(eje, t);
  if (!datos) {
    return `<li class="eje"><h4>${escapar(eje.titulo)}</h4><p class="sin-datos">${escapar(t.sinDatos)}</p></li>`;
  }
  return `<li class="eje"><div class="eje-cab"><h4>${escapar(eje.titulo)}</h4><span>${escapar(t.fiabilidad)} · ${escapar(eje.fiabilidad)}</span></div>
    ${tiraContinua(eje.id, datos.punto, datos.banda)}
    <div class="polos"><span>${escapar(eje.polos[0])}</span><span>${escapar(eje.polos[1])}</span></div>${datos.banda ? '' : `<p class="sin-datos">${escapar(t.avisoSinMargen)}</p>`}
    <span class="solo-lector">${escapar(datos.lectura)}</span></li>`;
}

function tablaEjes(ejes, t) {
  const cabeceras = t.cabecera.map(c => `<th scope="col">${escapar(c)}</th>`).join('');
  const filas = ejes.map(e => {
    const datos = leerMuestra(e, t);
    const valores = datos
      ? `<td>${escapar(datos.posicionTexto)}</td><td>${escapar(datos.margenTexto)}</td><td>${escapar(e.fiabilidad)}</td>`
      : `<td colspan="3">${escapar(t.sinDatos)}</td>`;
    return `<tr><th scope="row">${escapar(e.titulo)}<small>${escapar(e.polos.join(' / '))}</small></th>${valores}</tr>`;
  }).join('');
  return `<details class="lectura"><summary>${escapar(t.tabla)}</summary><p>${escapar(t.escala)}</p>
    <table><caption class="solo-lector">${escapar(t.ejes)}</caption><thead><tr>${cabeceras}</tr></thead><tbody>${filas}</tbody></table>
  </details>`;
}

function plano(x, y, t) {
  const horizontal = leerMuestra(x, t), vertical = leerMuestra(y, t);
  if (!horizontal || !vertical) return `<p class="sin-datos">${escapar(t.sinDatos)}</p>`;
  const alternativa = [
    t.lecturaPlano(t.orientaciones[0], x.titulo, x.polos, horizontal.lectura),
    t.lecturaPlano(t.orientaciones[1], y.titulo, y.polos, vertical.lectura),
  ].join(' ');
  return `<figure class="plano"><div aria-hidden="true">
    <div class="polo-y">${escapar(y.polos[1])}</div>
    ${planoContinuo(horizontal.punto, vertical.punto, horizontal.banda, vertical.banda)}
    <div class="polo-y">${escapar(y.polos[0])}</div>
    <div class="polos"><span>${escapar(x.polos[0])}</span><span>${escapar(x.polos[1])}</span></div></div>
    <figcaption class="solo-lector">${escapar(alternativa)}</figcaption></figure>`;
}

export { escapar, selectorTema, billete, grupoRespuestas, tira, tablaEjes, plano, tiraContinua, planoContinuo };
