import { planoContinuo, tiraContinua } from '../../design/sistema/componentes.mjs';
import type { Eje, PosicionPersona, Registro, Resultado } from './contrato';
import { enlaceGlosario, enlaceMetodo } from './glosario';
import { casos, ejes, ejesResumenEjemplo, hayRespuestasAntiguas, invertido, pendientesPueblo, perfil, plaza, pueblo, respuestaDelCaso } from './datos';
import { editorial, escapar, marcado, recuento, rotulo, rotulosHtml, type Idioma, type TextoLocalizado } from './idiomas';

// Distancias desde el primer polo visible. La misma lectura alimenta la tira, la tabla y el plano.
export function distanciaDelPolo(valor: number, invertir: boolean) {
  return (2 + (invertir ? -valor : valor)) / 4;
}

export function escalaEje(valor: number | null, intervalo: [number, number] | null, invertir: boolean) {
  const distancia = (valor: number) => distanciaDelPolo(valor, invertir);
  const punto = valor !== null ? distancia(valor) : null;
  let banda: [number, number] | null = null;
  if (punto !== null && intervalo) {
    const a = distancia(intervalo[0]);
    const b = distancia(intervalo[1]);
    banda = [Math.min(a, b), Math.max(a, b)];
  }
  return { punto, banda };
}

function leerEje(eje: Eje, posicion: PosicionPersona, registro: Registro, idioma: Idioma) {
  const invertir = invertido(eje, registro);
  const primero = eje.polos[invertir ? 'mas2' : 'menos2'].etiqueta;
  const segundo = eje.polos[invertir ? 'menos2' : 'mas2'].etiqueta;
  const escala = escalaEje(posicion.informable ? posicion.valor : null, posicion.intervalo, invertir);
  const t = rotulosHtml(idioma);
  const recuentos = [recuento('respuestas', posicion.respuestas, idioma)];
  if (posicion.noClaro > 0) recuentos.push(recuento('dudas', posicion.noClaro, idioma));
  return {
    id: eje.id, nombre: eje.nombre, primero, segundo, invertir, ...escala,
    uso: t(eje.uso), recuento: recuentos.join(' · '),
  };
}
type Lectura = ReturnType<typeof leerEje>;

export function porcentajes(lang: Idioma, ...valores: number[]): TextoLocalizado {
  const formato = new Intl.NumberFormat([lang, 'es'], { style: 'percent', maximumFractionDigits: 1 });
  return { texto: valores.map(formato.format).join(' – '), lang };
}

function margen(banda: Lectura['banda'], lang: Idioma): TextoLocalizado {
  return banda ? porcentajes(lang, ...banda) : rotulo('sinMargen', lang);
}

export function graficoEje(eje: Lectura, idioma: Idioma, visible = false): string {
  const t = rotulosHtml(idioma);
  const posicion = rotulo('posicion', idioma);
  const incertidumbre = rotulo('margen', idioma);
  const escala = rotulo('poloEscala', idioma);
  const polo = (nombre: string, extremo: number) => eje.punto === null ? `<span>${escapar(nombre)}</span>`
    : marcado(escala, { polo: { texto: nombre, lang: 'es' }, porcentaje: porcentajes(escala.lang, extremo) });
  const aviso = eje.punto === null ? t('insuficiente') : !eje.banda ? t('sinMargen') : '';
  let lectura = '';
  if (eje.punto !== null) {
    const punto = marcado(porcentajes(posicion.lang, eje.punto));
    const banda = marcado(margen(eje.banda, incertidumbre.lang));
    lectura = visible
      ? `<dl class="valores-eje"><div><dt>${marcado(posicion)}</dt><dd>${punto}</dd></div>
        <div><dt>${marcado(incertidumbre)}</dt><dd>${banda}</dd></div></dl>`
      : `<span class="solo-lector">${marcado(posicion)} ${punto}. <span class="intervalo-eje">${marcado(incertidumbre)} ${banda}.</span></span>`;
  }
  return `${tiraContinua(eje.id, eje.punto, eje.banda)}<div class="polos polos-mapa">${polo(eje.primero, 0)}${polo(eje.segundo, 1)}</div>
    ${lectura}${aviso && !(visible && lectura) ? `<p class="sin-datos">${aviso}</p>` : ''}`;
}

export function tarjetaEje(eje: Lectura, idioma: Idioma, destino?: string, nota = ''): string {
  const accion = destino ? `<a class="enlace" id="ver-${destino}" href="#${destino}"
    aria-labelledby="ver-${destino} nombre-${eje.id}">${editorial('eje.casos', idioma)}</a>` : '';
  return `<li class="eje" data-eje="${eje.id}"><div data-lectura="tira-${eje.id}"><div class="eje-cab">
    <h3 id="nombre-${eje.id}">${escapar(eje.nombre)}</h3><span>${eje.recuento}</span></div>
    <div>${graficoEje(eje, idioma)}</div></div>
    <div class="pie-eje"><p class="uso-eje">${eje.uso}</p>${accion}</div>${nota}</li>`;
}

function filaTabla(eje: Lectura, idioma: Idioma): string {
  const posicion = rotulo('posicion', idioma);
  const intervalo = rotulo('margenTabla', idioma);
  const celda = (etiqueta: TextoLocalizado, valor: TextoLocalizado) =>
    `<td role="cell"><span class="etiqueta-celda" aria-hidden="true">${marcado(etiqueta)}</span>${marcado(valor)}</td>`;
  const celdas = eje.punto === null ? `<td role="cell" colspan="2">${marcado(rotulo('insuficiente', idioma))}</td>` :
    celda(posicion, porcentajes(posicion.lang, eje.punto)) + celda(intervalo, margen(eje.banda, intervalo.lang));
  return `<tr role="row" data-lectura="fila-${eje.id}"><th scope="row" role="rowheader">${escapar(eje.nombre)}<small>${escapar(eje.primero)} / ${escapar(eje.segundo)}</small>
    <small>${eje.uso} · ${eje.recuento}</small></th>${celdas}</tr>`;
}

function plano(x: Lectura, y: Lectura, idioma: Idioma): string {
  const t = rotulosHtml(idioma);
  const delBanco = (texto: string): TextoLocalizado => ({ texto, lang: 'es' });
  if (x.punto === null || y.punto === null) {
    const aviso = x.punto === null && y.punto === null
      ? t('faltanDosEjes', { horizontal: delBanco(x.nombre), vertical: delBanco(y.nombre) })
      : t('faltaUnEje', { nombre: delBanco(x.punto === null ? x.nombre : y.nombre) });
    return `<p class="plano-vacio" data-lectura="plano">${aviso}</p>`;
  }
  const frase = rotulo('lecturaPlano', idioma);
  const describir = (eje: Lectura, sentido: 'horizontal' | 'vertical') => marcado(frase, {
    sentido: rotulo(sentido, frase.lang), nombre: delBanco(eje.nombre), primero: delBanco(eje.primero), segundo: delBanco(eje.segundo),
    posicion: porcentajes(frase.lang, eje.punto!), margen: margen(eje.banda, frase.lang),
  });
  return `<figure class="plano" data-lectura="plano"><div aria-hidden="true"><div class="polo-y">${escapar(y.segundo)}</div>
    ${planoContinuo(x.punto, y.punto, x.banda, y.banda)}
    <div class="polo-y">${escapar(y.primero)}</div>
    <div class="polos polos-mapa"><span>${escapar(x.primero)}</span><span>${escapar(x.segundo)}</span></div></div>
    <figcaption class="solo-lector">${describir(x, 'horizontal')} ${describir(y, 'vertical')}</figcaption></figure>`;
}

function resumen(x: Lectura, y: Lectura, registro: Registro, ejemplo: boolean, idioma: Idioma): string {
  const t = rotulosHtml(idioma);
  let accion = '';
  if (!ejemplo) {
    const pendientes = plaza.filter(({ caso }) => !respuestaDelCaso(caso, registro));
    const clave = pendientes.length === plaza.length ? 'responderPlaza' : pendientes.length ? 'retomarPlaza' : 'revisarPlaza';
    accion = `<a class="enlace" data-lectura="plaza" href="#${(pendientes[0] ?? plaza[0]!).ruta}">${t(clave)}</a>`;
  }
  return `<section class="resumen" aria-labelledby="titulo-resumen"><div><h2 id="titulo-resumen">${t('resumen')}</h2>
    <p>${t('avisoResumen')}</p><dl class="sentidos">
    <div><dt>${t('horizontal')}</dt><dd>${escapar(x.nombre)}</dd></div>
    <div><dt>${t('vertical')}</dt><dd>${escapar(y.nombre)}</dd></div></dl>
    <p data-lectura="margenes"${x.banda && y.banda ? '' : ' hidden'}>${t('margenesPlano')}</p>${accion}</div>${plano(x, y, idioma)}</section>`;
}

export function lecturasDelMapa(resultado: Resultado, registro: Registro, idioma: Idioma) {
  const posiciones = new Map(resultado.ejes.map(posicion => [posicion.ejeId, posicion]));
  return ejes.ejes.map(eje => leerEje(eje, posiciones.get(eje.id)!, registro, idioma));
}

function estadoRespuestas(resultado: Resultado, registro: Registro, idioma: Idioma) {
  // El motor distingue las dudas de las respuestas que permiten calcular una posición.
  const avisos: string[] = [];
  if (hayRespuestasAntiguas(registro)) avisos.push('vacio.version');
  if (!registro.respuestas.length) avisos.push('vacio.sin-respuestas');
  else if (resultado.sinComparacion === 'nada-claro') avisos.push('vacio.dudas');
  else if (resultado.sinComparacion === 'sin-respuestas'
    && casos.casos.some(caso => respuestaDelCaso(caso, registro)?.tipo === 'saltar')) avisos.push('vacio.saltos');
  return avisos.map(id => editorial(id, idioma)).join(' ');
}

export function mapa(registro: Registro, ejemplo: boolean, idioma: Idioma): string {
  const t = rotulosHtml(idioma);
  const resultado = perfil(registro);
  const lecturas = lecturasDelMapa(resultado, registro, idioma);
  const conPosicion = lecturas.filter(eje => eje.punto !== null).length;
  const introduccion = conPosicion ? t('introMapa', { conPosicion, total: lecturas.length }) : t('introVacio');
  const estado = estadoRespuestas(resultado, registro, idioma);
  const pendiente = pendientesPueblo(registro)[0];
  const escala = rotulo('explicaEscala', idioma);
  const [horizontal, vertical] = ejesResumenEjemplo.map(id => lecturas.find(eje => eje.id === id));
  return `<main id="contenido" class="atlas" lang="es"><div class="limite">
    <div class="apertura-mapa inicio-perfil"><h1 id="titulo" tabindex="-1">${t(ejemplo ? 'perfilEjemplo' : 'perfil')}</h1>
      <div><div aria-live="polite" aria-atomic="true"><div data-lectura="introduccion">
        ${estado ? `<p class="estado-mapa">${estado}</p>` : ''}
        <p class="entradilla">${introduccion}</p></div></div>
        ${ejemplo ? '' : `<a class="enlace" data-lectura="seguir-mapa" href="#${(pendiente ?? pueblo[0]!).ruta}">
          ${t(pendiente ? 'continuarPueblo' : 'revisarPueblo')}</a>`}</div></div>
    <div class="perfil"><h2>${t('ejes')}</h2>${enlaceMetodo(idioma)}
      <div class="leyenda" data-lectura="leyenda"${conPosicion ? '' : ' hidden'}>
      ${enlaceGlosario('<i class="clave-punto" aria-hidden="true"></i>' + t('posicion'), 'posicion')}
      ${enlaceGlosario('<i class="clave-banda" aria-hidden="true"></i>' + t('margen'), 'margen')}</div></div>
    <details class="lectura"><summary>${t('tabla')}</summary><p>${marcado(escala, { minimo: porcentajes(escala.lang, 0), maximo: porcentajes(escala.lang, 1) })}</p>
      <table role="table"><caption class="solo-lector">${t('ejes')}</caption><thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">${t('eje')}</th>
      <th scope="col" role="columnheader">${t('posicion')}</th><th scope="col" role="columnheader">${t('margenTabla')}</th></tr></thead>
      <tbody role="rowgroup">${lecturas.map(eje => filaTabla(eje, idioma)).join('')}</tbody></table></details>
    <ul class="ejes" role="list">${lecturas.map(eje => tarjetaEje(eje, idioma, (ejemplo ? 'ejemplo-' : 'mapa-') + eje.id)).join('')}</ul>
    ${horizontal && vertical ? resumen(horizontal, vertical, registro, ejemplo, idioma) : ''}
    <div class="acciones"><a class="boton" href="#${ejemplo ? 'informe-ejemplo' : 'informe'}">${editorial('informe.leer', idioma)}</a>
      <a class="enlace" href="#${ejemplo ? 'comparacion-ejemplo' : 'comparacion'}">${t(ejemplo ? 'verComparacionEjemplo' : 'verComparacion')}</a>
      <a class="enlace" href="#inicio">${t('volverPortada')}</a>
      <a class="enlace" href="#${ejemplo ? 'tarjeta-ejemplo' : 'tarjeta'}">${t('verTarjeta')}</a>
      ${ejemplo ? '' : `<a class="enlace" href="#importancia">${editorial('importancia.titulo', idioma)}</a>
        <a class="enlace" href="#caso-1">${t('revisar')}</a>`}</div>
  </div></main>`;
}
