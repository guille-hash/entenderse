import { tiraContinua } from '../../design/sistema/componentes.mjs';
import { lecturasPorIdioma } from './comparacion';
import type { Registro } from './contrato';
import { datosDelPueblo, perfil } from './datos';
import { escapar, fecha, marcado, rotulo, rotulosHtml, type Idioma } from './idiomas';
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
      <p class="entradilla">${t('explicaPostal')}</p><div class="acciones">
        <button type="button" class="boton" id="guardar-postal">${t('guardarImagen')}</button>${volver}</div>
      <p id="error-postal" role="status" hidden>${t('falloImagen')}</p></div>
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

// La imagen lee solo los campos de la postal que la persona tiene delante. No recibe su registro.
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
  const contenido = (elemento: Element) => (elemento.textContent ?? '').trim().replace(/[\t\n\f\r ]+/g, ' ');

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
    y = texto(contenido(articulo.querySelector('.firma')!), y, 16, 600, secundaria);
    y = texto(contenido(articulo.querySelector('h2')!), y + 3, 29, 660);
    for (const eje of articulo.querySelectorAll('.eje-postal')) {
      regla();
      y = texto(contenido(eje.querySelector('h3')!), y, 21, 620);
      const punto = eje.querySelector('circle.marca-punto');
      if (punto) {
        const x = (n: Element, atributo: string) => parseFloat(n.getAttribute(atributo)!) * ancho / 100;
        const franja = eje.querySelector('.franja');
        const extremo = eje.querySelector('.extremo');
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
        for (const campo of ['dt', 'dd']) {
          const extremos = eje.querySelectorAll('.polos ' + campo);
          y = Math.max(texto(contenido(extremos.item(0)), y, 16, 400, secundaria, 'primero'),
            texto(contenido(extremos.item(1)), y, 16, 400, secundaria, 'segundo'));
        }
      }
      y = texto(contenido(eje.querySelector('p')!), y + 4, 16, 400);
    }
    regla();
    y = texto(contenido(articulo.querySelector('.puentes-postal h3')!), y, 21, 620);
    y = texto(contenido(articulo.querySelector('.puentes-postal p')!), y, 16, 400);
    for (const puente of articulo.querySelectorAll('.puentes-postal li')) y = texto(contenido(puente), y + 4, 16, 600);
    regla();
    y = texto(contenido(articulo.querySelector('footer')!), y, 16, 400, secundaria);
    return y + 16;
  }
  lienzo.height = Math.ceil(componer(ctx, false) * escala);
  ctx.fillStyle = papel;
  ctx.fillRect(0, 0, lienzo.width, lienzo.height);
  ctx.scale(escala, escala);
  componer(ctx, true);
  return lienzo;
}

export async function guardarPostal(boton: HTMLButtonElement) {
  if (boton.hasAttribute('aria-busy')) return;
  const zona = boton.closest<HTMLElement>('.vista-postal')!;
  const aviso = zona.querySelector<HTMLElement>('#error-postal')!;
  aviso.hidden = true;
  boton.setAttribute('aria-busy', 'true');
  try {
    await document.fonts.ready;
    if (!zona.isConnected) return;
    const lienzo = imagenDePostal(zona.querySelector<HTMLElement>('.postal')!);
    const imagen = await new Promise<Blob | null>(resolver => lienzo.toBlob(resolver, 'image/png'));
    if (!imagen) throw new Error('PNG');
    if (!zona.isConnected) return;
    const enlace = document.createElement('a');
    enlace.href = URL.createObjectURL(imagen);
    enlace.download = 'entenderse-perfil.png';
    document.body.append(enlace);
    enlace.click();
    enlace.remove();
    setTimeout(() => URL.revokeObjectURL(enlace.href), 60000);
  } catch { aviso.hidden = false; }
  finally { boton.removeAttribute('aria-busy'); }
}
