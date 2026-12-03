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
  const polo = (nombre: string, valor: number) => marcado(escala, { polo: { texto: nombre, lang: 'es' }, porcentaje: porcentajes(escala.lang, valor) });
  const posicion = rotulo('posicion', idioma);
  const margen = rotulo('margenTabla', idioma);
  const filas = ejes.map(e => {
    const intervalo = e.banda ? marcado(margen) + ' ' + marcado(porcentajes(margen.lang, ...e.banda)) : t('sinMargen');
    const valores = e.punto === null ? t('insuficiente') :
      marcado(posicion) + ' ' + marcado(porcentajes(posicion.lang, e.punto)) + ' · ' + intervalo;
    return `<li class="eje-postal"><h3>${escapar(e.nombre)}</h3>
      ${e.punto === null ? '' : tiraContinua('postal-' + e.id, e.punto, e.banda) +
        `<div class="polos">${polo(e.primero, 0)}${polo(e.segundo, 1)}</div>`}<p>${valores}</p></li>`;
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
  const borde = 64, ancho = lienzo.width - borde * 2;
  const contenido = (elemento: Element) => (elemento.textContent ?? '').trim().replace(/\s+/gu, ' ');

  // La primera pasada mide los saltos de línea, también en traducciones largas.
  function componer(g: CanvasRenderingContext2D, pintar: boolean) {
    let y = 52;
    g.textBaseline = 'top';
    const texto = (cadena: string, tam: number, peso: number, tono = tinta) => {
      g.font = `${peso} ${tam}px ${estilo.fontFamily}`;
      g.fillStyle = tono;
      const salto = (linea: string) => {
        if (pintar) g.fillText(linea, borde, y, ancho);
        y += Math.ceil(tam * 1.25);
      };
      let linea = '';
      for (const palabra of cadena.split(/\s+/u)) {
        const prueba = linea ? linea + ' ' + palabra : palabra;
        if (linea && g.measureText(prueba).width > ancho) { salto(linea); linea = palabra; }
        else linea = prueba;
      }
      if (linea) salto(linea);
    };
    const regla = () => {
      y += 14;
      if (pintar) { g.fillStyle = trazo; g.fillRect(borde, y, ancho, 2); }
      y += 16;
    };
    texto(contenido(articulo.querySelector('.firma')!), 28, 600, secundaria);
    texto(contenido(articulo.querySelector('h2')!), 58, 660);
    for (const eje of articulo.querySelectorAll('.eje-postal')) {
      regla();
      texto(contenido(eje.querySelector('h3')!), 38, 620);
      const punto = eje.querySelector('circle.marca-punto');
      if (punto) {
        const x = (n: Element, atributo: string) => parseFloat(n.getAttribute(atributo)!) * ancho / 100;
        const franja = eje.querySelector('.franja');
        const extremo = eje.querySelector('.extremo');
        y += 14;
        if (pintar) {
          g.fillStyle = trazo;
          g.fillRect(borde, y, ancho, 2);
          if (franja) {
            const inicio = borde + x(franja, 'x'), fin = inicio + x(franja, 'width');
            g.fillRect(inicio, y - 5, fin - inicio, 12);
            g.fillRect(inicio, y - 10, 2, 22); g.fillRect(fin - 2, y - 10, 2, 22);
          } else if (extremo) g.fillRect(borde + x(extremo, 'x1') - 1, y - 10, 2, 22);
          g.fillStyle = tinta;
          g.beginPath(); g.arc(borde + x(punto, 'cx'), y + 1, 10, 0, 2 * Math.PI); g.fill();
        }
        y += 20;
        texto([...eje.querySelectorAll('.polos > span')].map(contenido).join('   /   '), 28, 400, secundaria);
      }
      texto(contenido(eje.querySelector('p')!), 30, 400);
    }
    regla();
    texto(contenido(articulo.querySelector('.puentes-postal h3')!), 38, 620);
    texto(contenido(articulo.querySelector('.puentes-postal p')!), 30, 400);
    for (const puente of articulo.querySelectorAll('.puentes-postal li')) texto(contenido(puente), 30, 400);
    regla();
    texto(contenido(articulo.querySelector('footer')!), 27, 400, secundaria);
    return y + 48;
  }
  lienzo.height = componer(ctx, false);
  ctx.fillStyle = papel;
  ctx.fillRect(0, 0, lienzo.width, lienzo.height);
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
