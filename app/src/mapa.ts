import type { Eje, PosicionPersona, Registro } from './contrato';
import { ejes, invertido, perfil } from './datos';
import { es, escapar, interpolar, type Idioma } from './idiomas';

function fila(eje: Eje, posicion: PosicionPersona, registro: Registro, idioma: Idioma) {
  const invertir = invertido(eje, registro);
  const ordenar = (v: number) => (2 + (invertir ? -v : v)) / 4;
  const primero = eje.polos[invertir ? 'mas2' : 'menos2'].etiqueta;
  const segundo = eje.polos[invertir ? 'menos2' : 'mas2'].etiqueta;
  const punto = posicion.informable && posicion.valor !== null ? ordenar(posicion.valor) : null;
  const margen = punto === null ? null : posicion.intervalo;
  const banda = margen ? [ordenar(margen[0]), ordenar(margen[1])].sort((a, b) => a - b) : null;
  const formato = new Intl.NumberFormat(idioma, { style: 'percent', maximumFractionDigits: 1 });
  const distancia = punto === null ? '' : formato.format(punto);
  const textoMargen = banda ? `${formato.format(banda[0]!)} – ${formato.format(banda[1]!)}` : es.sinMargen;
  const cuenta = (n: number, palabras: string[]) => interpolar(palabras[n === 1 ? 0 : 1]!, { n: new Intl.NumberFormat(idioma).format(n) });
  const recuento = [cuenta(posicion.respuestas, es.respuestas)];
  if (posicion.noClaro > 0) recuento.push(cuenta(posicion.noClaro, es.dudas));

  const resumen = punto === null ? es.insuficiente : `${es.posicion} ${distancia}. ${es.margen} ${textoMargen}.`;
  const polos = `<div class="polos"><span>${escapar(primero)}</span><span>${escapar(segundo)}</span></div>`;
  const tira = punto === null ? `<p class="sin-datos">${es.insuficiente}</p>` :
    `${grafico(eje.id, punto, banda)}${polos}<span class="solo-lector">${escapar(resumen)}</span>`;
  const tarjeta = `<li class="eje" data-eje="${escapar(eje.id)}"><div class="eje-cab">
    <h3>${escapar(eje.nombre)}</h3><span>${escapar(recuento.join(' · '))}</span></div>${tira}</li>`;
  const celdas = punto === null ? `<td colspan="2">${es.insuficiente}</td>` :
    `<td>${escapar(distancia)}</td><td>${escapar(textoMargen)}</td>`;
  const tabla = `<tr><th scope="row">${escapar(eje.nombre)}<small>${escapar(primero)} / ${escapar(segundo)}</small></th>${celdas}</tr>`;
  return { tarjeta, tabla };
}

// Las coordenadas SVG conservan las fracciones del motor incluso en intervalos de anchura cero.
function grafico(id: string, punto: number, banda: number[] | null): string {
  const visible = (n: number) => 100 * Math.max(0, Math.min(1, n));
  let intervalo = '';
  if (banda) {
    const inicio = visible(banda[0]!);
    const fin = visible(banda[1]!);
    intervalo = inicio === fin ? `<line class="extremo" x1="${inicio}%" x2="${fin}%" y1="3" y2="33"/>` :
      `<rect class="franja" x="${inicio}%" y="13" width="${fin - inicio}%" height="10" fill="url(#rayas-${id})"/>`;
  }
  return `<svg class="tira-continua" width="100%" height="36" aria-hidden="true" focusable="false">
    <defs><pattern id="rayas-${id}" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M-1 1L1-1 M0 5L5 0 M4 6L6 4"/></pattern></defs>
    <line class="base" x1="0" x2="100%" y1="18" y2="18"/>${intervalo}
    <circle class="marca-punto" cx="${visible(punto)}%" cy="18" r="6"/></svg>`;
}

export function mapa(registro: Registro, ejemplo: boolean, idioma: Idioma): string {
  const resultado = perfil(registro);
  const posiciones = new Map(resultado.ejes.map(posicion => [posicion.ejeId, posicion]));
  const filas = ejes.ejes.map(eje => fila(eje, posiciones.get(eje.id)!, registro, idioma));
  const hayPunto = resultado.ejes.some(eje => eje.informable && eje.valor !== null);
  const titulo = ejemplo ? es.perfilEjemplo : es.perfil;
  return `<main id="contenido" class="atlas"><div class="limite">
    <div class="apertura-mapa"><h1 id="titulo" tabindex="-1">${titulo}</h1>
      <p class="entradilla">${hayPunto ? es.introMapa : es.introVacio}</p></div>
    <div class="perfil"><h2>${es.ejes}</h2><div class="leyenda">
      <span><i class="clave-punto" aria-hidden="true"></i>${es.posicion}</span>
      <span><i class="clave-banda" aria-hidden="true"></i>${es.margen}</span></div></div>
    <ul class="ejes">${filas.map(f => f.tarjeta).join('')}</ul>
    <details class="lectura"><summary>${es.tabla}</summary><p>${es.explicaEscala}</p>
      <table><caption class="solo-lector">${es.ejes}</caption><thead><tr><th scope="col">${es.eje}</th>
      <th scope="col">${es.medida}</th><th scope="col">${es.margen}</th></tr></thead>
      <tbody>${filas.map(f => f.tabla).join('')}</tbody></table></details>
    <div class="acciones"><a class="enlace" href="#inicio">${es.volverPortada}</a>
      ${ejemplo ? '' : `<a class="enlace" href="#caso-1">${es.revisar}</a>`}</div>
  </div></main>`;
}
