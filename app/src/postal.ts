import { tiraContinua } from '../../design/sistema/componentes.mjs';
import { lecturasPorIdioma } from './comparacion';
import type { Registro } from './contrato';
import { datosDelPueblo, perfil } from './datos';
import { editorial, escapar, fecha, marcado, rotulo, rotulosHtml, type Idioma } from './idiomas';
import { lecturasDelMapa, porcentajes } from './mapa';

export function postal(registro: Registro, ejemplo: boolean, idioma: Idioma) {
  const t = rotulosHtml(idioma);
  const resultado = perfil(registro, datosDelPueblo);
  const ejes = lecturasDelMapa(resultado, registro, idioma);
  const hayPerfil = ejes.some(e => e.punto !== null);
  const volver = `<a class="enlace" id="volver-mapa" href="#${ejemplo ? 'ejemplo' : 'mapa'}">${t('volverMapa')}</a>`;
  const titulo = `<h1 id="titulo" tabindex="-1">${t('tituloPostal')}</h1>`;
  if (!hayPerfil) return `<main id="contenido" lang="es" class="atlas"><div class="limite">${titulo}
    <div data-lectura="postal"><p class="entradilla">${t('introVacio')}</p>${volver}</div></div></main>`;

  const lecturas = lecturasPorIdioma(resultado, registro, idioma);
  const tituloPuentes = lecturas.en('puentes.titulo').puentes?.titulo ?? t('tituloPuentes');
  const puentes = lecturas.lineas(c => c.puentes?.lineas ?? []);
  const origen = rotulo('origenPostal', idioma);
  const dia = fecha(datosDelPueblo.posiciones.meta.fecha, origen.lang);
  const escala = rotulo('poloEscala', idioma);
  const polo = (nombre: string, valor: number) =>
    `<div><dt>${escapar(nombre)}</dt><dd>${marcado(porcentajes(escala.lang, valor))}</dd></div>`;
  const posicion = rotulo('posicion', idioma);
  const margen = rotulo('margenTabla', idioma);
  const filas = ejes.map(e => {
    const intervalo = e.banda ? marcado(margen) + ' ' + marcado(porcentajes(margen.lang, ...e.banda)) : t('sinMargen');
    const valores = e.punto === null ? t('insuficiente') :
      marcado(posicion) + ' ' + marcado(porcentajes(posicion.lang, e.punto)) + ' · ' + intervalo;
    return `<li class="eje-postal"><h3>${escapar(e.nombre)}</h3>
      ${e.punto === null ? '' : tiraContinua('postal-' + e.id, e.punto, e.banda) +
        `<dl class="polos">${polo(e.primero, 0)}${polo(e.segundo, 1)}</dl>`}<p>${valores}</p></li>`;
  });
  return `<main id="contenido" lang="es" class="atlas"><div class="limite">${titulo}
    <div class="vista-postal" data-lectura="postal"><div class="opciones-postal">
      <p class="entradilla" id="formatos-postal">${editorial('postal.formatos', idioma)}</p>
      <div class="acciones" role="group" aria-labelledby="titulo" aria-describedby="formatos-postal">
        <button type="button" class="boton" id="guardar-postal">${t('guardarImagen')}</button>
        <button type="button" class="boton" id="guardar-postal-texto">${editorial('postal.guardar-texto', idioma)}</button></div>
      <div id="error-postal" role="status"></div>${volver}</div>
    <article class="postal" aria-labelledby="nombre-postal"><header><span class="firma">${t('marca')}</span>
      <h2 id="nombre-postal">${t(ejemplo ? 'postalEjemplo' : 'postalPersonal')}</h2></header>
      <ul class="perfil-postal">${filas.join('')}</ul><section class="puentes-postal"><h3>${tituloPuentes}</h3>
      ${puentes.length ? `<p>${lecturas.en('puentes.explicacion').puentes!.explicacion}</p>
        <ul>${puentes.map(linea => `<li>${linea}</li>`).join('')}</ul>` : `<p>${t('sinPuentes')}</p>`}</section>
      <footer>${marcado(origen, { fecha: { texto: dia, lang: origen.lang } })}</footer></article></div></div></main>`;
}

// Conserva las cifras con sus unidades y parte una palabra solo si ocupa más que toda su columna.
function lineasDelParrafo(ctx: CanvasRenderingContext2D, texto: string, ancho: number) {
  const lineas: string[] = [];
  let linea = '';
  for (const palabra of texto.split(' ')) {
    const juntas = linea ? linea + ' ' + palabra : palabra;
    if (ctx.measureText(juntas).width <= ancho) {
      linea = juntas;
      continue;
    }
    if (linea) lineas.push(linea);
    linea = palabra;
    if (ctx.measureText(palabra).width > ancho) {
      linea = '';
      for (const letra of palabra.normalize('NFC')) {
        if (linea && ctx.measureText(linea + letra).width > ancho) {
          lineas.push(linea);
          linea = '';
        }
        linea += letra;
      }
    }
  }
  if (linea) lineas.push(linea);
  return lineas;
}

// Ambas descargas leen solo estos campos de la tarjeta visible. No reciben el registro.
function leerPostal(articulo: HTMLElement) {
  const contenido = (elemento: Element) => (elemento.textContent ?? '').trim().replace(/[\t\n\f\r ]+/g, ' ');
  const leer = (zona: Element, clave: string) => contenido(zona.querySelector(clave)!);
  return {
    firma: leer(articulo, '.firma'),
    titulo: leer(articulo, 'h2'),
    ejes: [...articulo.querySelectorAll('.eje-postal')].map(eje => ({
      nombre: leer(eje, 'h3'), lectura: leer(eje, 'p'), grafico: eje.querySelector('svg'),
      polos: [...eje.querySelectorAll('.polos > div')].map(p => ({nombre: leer(p, 'dt'), cifra: leer(p, 'dd')})),
    })),
    puentes: leer(articulo, '.puentes-postal h3'),
    explicacion: leer(articulo, '.puentes-postal p'),
    temas: [...articulo.querySelectorAll('.puentes-postal li')].map(contenido),
    fecha: leer(articulo, 'footer'),
  };
}

function textoDePostal(articulo: HTMLElement) {
  const tarjeta = leerPostal(articulo);
  const lineas = [tarjeta.firma, tarjeta.titulo];
  for (const eje of tarjeta.ejes) {
    lineas.push('', eje.nombre, ...eje.polos.map(p => `${p.nombre} (${p.cifra})`), eje.lectura);
  }
  lineas.push('', tarjeta.puentes, tarjeta.explicacion, ...tarjeta.temas, '', tarjeta.fecha, '');
  return new Blob([lineas.join('\n')], { type: 'text/plain;charset=utf-8' });
}

function imagenDePostal(articulo: HTMLElement) {
  const lienzo = document.createElement('canvas');
  lienzo.width = 1080;
  const ctx = lienzo.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D');
  const estilo = getComputedStyle(articulo);
  const color = (nombre: string) => estilo.getPropertyValue(nombre).trim();
  const tinta = color('--tinta'), secundaria = color('--tinta-secundaria'), trazo = color('--trazo');
  const papel = color('--papel');
  // La composición usa el ancho del móvil. El PNG guarda más píxeles para abrirlo también en grande.
  const anchoLectura = 320, escala = lienzo.width / anchoLectura;
  const borde = 16, ancho = anchoLectura - borde * 2;
  const tarjeta = leerPostal(articulo);

  // La primera pasada mide los saltos de línea, también en traducciones largas.
  function componer(g: CanvasRenderingContext2D, pintar: boolean) {
    let y = 16;
    g.textBaseline = 'top';
    const texto = (cadena: string, inicio: number, tam: number, peso: number, tono = tinta, polo?: 'primero' | 'segundo') => {
      g.font = `${peso} ${tam}px ${estilo.fontFamily}`;
      g.fillStyle = tono;
      g.textAlign = polo === 'segundo' ? 'right' : 'left';
      const x = polo === 'segundo' ? borde + ancho : borde;
      for (const linea of lineasDelParrafo(g, cadena, polo ? (ancho - 12) / 2 : ancho)) {
        if (pintar) g.fillText(linea, x, inicio);
        inicio += Math.ceil(tam * 1.22);
      }
      return inicio;
    };
    const regla = () => {
      y += 8;
      if (pintar) { g.fillStyle = trazo; g.fillRect(borde, y, ancho, 1); }
      y += 9;
    };
    y = texto(tarjeta.firma, y, 16, 600, secundaria);
    y = texto(tarjeta.titulo, y + 3, 29, 660);
    for (const eje of tarjeta.ejes) {
      regla();
      y = texto(eje.nombre, y, 21, 620);
      const punto = eje.grafico?.querySelector('circle.marca-punto');
      if (punto) {
        const x = (n: Element, atributo: string) => parseFloat(n.getAttribute(atributo)!) * ancho / 100;
        const franja = eje.grafico!.querySelector('.franja');
        const extremo = eje.grafico!.querySelector('.extremo');
        y += 7;
        if (pintar) {
          g.fillStyle = trazo;
          g.fillRect(borde, y, ancho, 1);
          if (franja) {
            const inicio = borde + x(franja, 'x'), fin = inicio + x(franja, 'width');
            g.fillRect(inicio, y - 2, fin - inicio, 5);
            g.fillRect(inicio, y - 4, 1, 9); g.fillRect(fin - 1, y - 4, 1, 9);
          } else if (extremo) g.fillRect(borde + x(extremo, 'x1') - .5, y - 4, 1, 9);
          g.fillStyle = tinta;
          g.beginPath(); g.arc(borde + x(punto, 'cx'), y + .5, 4, 0, 2 * Math.PI); g.fill();
        }
        y += 8;
        // La fila de porcentajes empieza donde termina el nombre más largo de los dos.
        for (const campo of ['nombre', 'cifra'] as const) {
          y = Math.max(texto(eje.polos[0]![campo], y, 16, 400, secundaria, 'primero'),
            texto(eje.polos[1]![campo], y, 16, 400, secundaria, 'segundo'));
        }
      }
      y = texto(eje.lectura, y + 4, 16, 400);
    }
    regla();
    y = texto(tarjeta.puentes, y, 21, 620);
    y = texto(tarjeta.explicacion, y, 16, 400);
    for (const puente of tarjeta.temas) y = texto(puente, y + 4, 16, 600);
    regla();
    y = texto(tarjeta.fecha, y, 16, 400, secundaria);
    return y + 16;
  }
  lienzo.height = Math.ceil(componer(ctx, false) * escala);
  ctx.fillStyle = papel;
  ctx.fillRect(0, 0, lienzo.width, lienzo.height);
  ctx.scale(escala, escala);
  componer(ctx, true);
  return lienzo;
}

export async function guardarPostal(boton: HTMLButtonElement, formato: 'png' | 'txt', idioma: Idioma) {
  if (boton.hasAttribute('aria-busy')) return;
  const zona = boton.closest<HTMLElement>('.vista-postal')!;
  const aviso = zona.querySelector<HTMLElement>('#error-postal')!;
  aviso.replaceChildren();
  boton.setAttribute('aria-busy', 'true');
  try {
    const articulo = zona.querySelector<HTMLElement>('.postal')!;
    let archivo: Blob | null;
    if (formato === 'txt') archivo = textoDePostal(articulo);
    else {
      await document.fonts.ready;
      if (!zona.isConnected) return;
      const lienzo = imagenDePostal(articulo);
      archivo = await new Promise<Blob | null>(resolver => lienzo.toBlob(resolver, 'image/png'));
      if (!archivo) throw new Error('PNG');
    }
    if (!zona.isConnected) return;
    const enlace = document.createElement('a');
    enlace.href = URL.createObjectURL(archivo);
    enlace.download = 'entenderse-perfil.' + formato;
    document.body.append(enlace);
    try { enlace.click(); }
    finally {
      enlace.remove();
      setTimeout(() => URL.revokeObjectURL(enlace.href), 60000);
    }
  } catch {
    aviso.innerHTML = formato === 'txt' ? editorial('postal.error-texto', idioma) : marcado(rotulo('falloImagen', idioma));
  }
  finally { boton.removeAttribute('aria-busy'); }
}
