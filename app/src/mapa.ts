import { planoContinuo, tiraContinua } from '../../design/sistema/componentes.mjs';
import type { Eje, PosicionPersona, Registro } from './contrato';
import { ejes, ejesResumenEjemplo, invertido, perfil, plaza, respuestaDelCaso } from './datos';
import { es, escapar, interpolar, type Idioma } from './idiomas';

// Distancias desde el primer polo visible. La misma lectura alimenta la tira, la tabla y el plano.
function leerEje(eje: Eje, posicion: PosicionPersona, registro: Registro, numero: Intl.NumberFormat, porcentaje: Intl.NumberFormat) {
  const invertir = invertido(eje, registro);
  const distancia = (valor: number) => (2 + (invertir ? -valor : valor)) / 4;
  const primero = eje.polos[invertir ? 'mas2' : 'menos2'].etiqueta;
  const segundo = eje.polos[invertir ? 'menos2' : 'mas2'].etiqueta;
  const punto = posicion.informable && posicion.valor !== null ? distancia(posicion.valor) : null;
  let banda: [number, number] | null = null;
  if (punto !== null && posicion.intervalo) {
    const a = distancia(posicion.intervalo[0]);
    const b = distancia(posicion.intervalo[1]);
    banda = [Math.min(a, b), Math.max(a, b)];
  }
  const contar = (n: number, palabras: string[]) => interpolar(palabras[n === 1 ? 0 : 1]!, { n: numero.format(n) });
  const recuento = [contar(posicion.respuestas, es.respuestas)];
  if (posicion.noClaro > 0) recuento.push(contar(posicion.noClaro, es.dudas));
  return {
    id: eje.id, nombre: eje.nombre, primero, segundo, punto, banda,
    uso: es[eje.uso], recuento: recuento.join(' · '),
    posicionTexto: punto === null ? es.insuficiente : porcentaje.format(punto),
    margenTexto: banda ? `${porcentaje.format(banda[0])} – ${porcentaje.format(banda[1])}` : es.sinMargen,
  };
}
type Lectura = ReturnType<typeof leerEje>;

function tarjetaEje(eje: Lectura): string {
  const aviso = eje.punto === null ? es.insuficiente : !eje.banda ? es.sinMargen : '';
  const lectura = eje.punto === null ? '' : `<span class="solo-lector">${es.posicion} ${eje.posicionTexto}. ${es.margen} ${eje.margenTexto}.</span>`;
  return `<li class="eje" data-eje="${eje.id}" data-lectura="tira-${eje.id}"><div class="eje-cab">
    <h3>${escapar(eje.nombre)}</h3><span>${escapar(eje.recuento)}</span></div>
    ${tiraContinua(eje.id, eje.punto, eje.banda)}<div class="polos"><span>${escapar(eje.primero)}</span><span>${escapar(eje.segundo)}</span></div>
    ${lectura}${aviso ? `<p class="sin-datos">${aviso}</p>` : ''}<p class="uso-eje">${eje.uso}</p></li>`;
}

function filaTabla(eje: Lectura): string {
  const celda = (etiqueta: string, valor: string) => `<td role="cell"><span class="etiqueta-celda" aria-hidden="true">${escapar(etiqueta)}</span>${escapar(valor)}</td>`;
  const celdas = eje.punto === null ? `<td role="cell" colspan="2">${es.insuficiente}</td>` :
    celda(es.posicion, eje.posicionTexto) + celda(es.margenTabla, eje.margenTexto);
  return `<tr role="row" data-lectura="fila-${eje.id}"><th scope="row" role="rowheader">${escapar(eje.nombre)}<small>${escapar(eje.primero)} / ${escapar(eje.segundo)}</small>
    <small>${eje.uso} · ${escapar(eje.recuento)}</small></th>${celdas}</tr>`;
}

function plano(x: Lectura, y: Lectura): string {
  if (x.punto === null || y.punto === null) {
    const aviso = x.punto === null && y.punto === null
      ? interpolar(es.faltanDosEjes, { horizontal: x.nombre, vertical: y.nombre })
      : interpolar(es.faltaUnEje, { nombre: x.punto === null ? x.nombre : y.nombre });
    return `<p class="plano-vacio" data-lectura="plano">${escapar(aviso)}</p>`;
  }
  const describir = (eje: Lectura, sentido: string) => escapar(interpolar(es.lecturaPlano, {
    sentido, nombre: eje.nombre, primero: eje.primero, segundo: eje.segundo, posicion: eje.posicionTexto, margen: eje.margenTexto,
  }));
  return `<figure class="plano" data-lectura="plano"><div aria-hidden="true"><div class="polo-y">${escapar(y.segundo)}</div>
    ${planoContinuo(x.punto, y.punto, x.banda, y.banda)}
    <div class="polo-y">${escapar(y.primero)}</div>
    <div class="polos"><span>${escapar(x.primero)}</span><span>${escapar(x.segundo)}</span></div></div>
    <figcaption class="solo-lector">${describir(x, es.horizontal)} ${describir(y, es.vertical)}</figcaption></figure>`;
}

function resumen(x: Lectura, y: Lectura, registro: Registro, ejemplo: boolean): string {
  let accion = '';
  if (!ejemplo) {
    const pendientes = plaza.filter(({ caso }) => !respuestaDelCaso(caso, registro));
    const texto = pendientes.length === plaza.length ? es.responderPlaza : pendientes.length ? es.retomarPlaza : es.revisarPlaza;
    accion = `<a class="enlace" data-lectura="plaza" href="#${(pendientes[0] ?? plaza[0]!).ruta}">${texto}</a>`;
  }
  return `<section class="resumen" aria-labelledby="titulo-resumen"><div><h2 id="titulo-resumen">${es.resumen}</h2>
    <p>${es.avisoResumen}</p><dl class="sentidos">
    <div><dt>${es.horizontal}</dt><dd>${escapar(x.nombre)}</dd></div>
    <div><dt>${es.vertical}</dt><dd>${escapar(y.nombre)}</dd></div></dl>
    <p data-lectura="margenes"${x.banda && y.banda ? '' : ' hidden'}>${es.margenesPlano}</p>${accion}</div>${plano(x, y)}</section>`;
}

export function mapa(registro: Registro, ejemplo: boolean, idioma: Idioma): string {
  const resultado = perfil(registro);
  const posiciones = new Map(resultado.ejes.map(posicion => [posicion.ejeId, posicion]));
  const numero = new Intl.NumberFormat(idioma);
  const porcentaje = new Intl.NumberFormat(idioma, { style: 'percent', maximumFractionDigits: 1 });
  const lecturas = ejes.ejes.map(eje => leerEje(eje, posiciones.get(eje.id)!, registro, numero, porcentaje));
  const conPosicion = lecturas.filter(eje => eje.punto !== null).length;
  const introduccion = conPosicion ? interpolar(es.introMapa, {
    conPosicion: numero.format(conPosicion), total: numero.format(lecturas.length),
  }) : es.introVacio;
  const [horizontal, vertical] = ejesResumenEjemplo.map(id => lecturas.find(eje => eje.id === id));
  return `<main id="contenido" class="atlas"><div class="limite">
    <div class="apertura-mapa"><h1 id="titulo" tabindex="-1">${ejemplo ? es.perfilEjemplo : es.perfil}</h1>
      <p class="entradilla" data-lectura="introduccion">${escapar(introduccion)}</p></div>
    <div class="perfil"><h2>${es.ejes}</h2><div class="leyenda">
      <span><i class="clave-punto" aria-hidden="true"></i>${es.posicion}</span>
      <span><i class="clave-banda" aria-hidden="true"></i>${es.margen}</span></div></div>
    <ul class="ejes">${lecturas.map(tarjetaEje).join('')}</ul>
    <details class="lectura"><summary>${es.tabla}</summary><p>${es.explicaEscala}</p>
      <table role="table"><caption class="solo-lector">${es.ejes}</caption><thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">${es.eje}</th>
      <th scope="col" role="columnheader">${es.posicion}</th><th scope="col" role="columnheader">${es.margenTabla}</th></tr></thead>
      <tbody role="rowgroup">${lecturas.map(filaTabla).join('')}</tbody></table></details>
    ${horizontal && vertical ? resumen(horizontal, vertical, registro, ejemplo) : ''}
    <div class="acciones"><a class="enlace" href="#inicio">${es.volverPortada}</a>
      ${ejemplo ? '' : `<a class="enlace" href="#caso-1">${es.revisar}</a>`}</div>
  </div></main>`;
}
