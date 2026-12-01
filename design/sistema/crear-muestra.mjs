import { writeFile } from 'node:fs/promises';
import { ejes } from '../direcciones/contenido-es.mjs';
import { escapar as h, selectorTema, billete, grupoRespuestas, tira, tablaEjes, plano } from './componentes.mjs';
import { muestra } from './muestra-es.mjs';

export function pagina(t, ejes) {
  const portada = t.portada;
  const caso = t.caso;
  const mapa = t.mapa;
  const enlaces = ['portada', 'caso', 'mapa'].map((id, i) =>
    `<a href="#${id}">${h(t.pasos[i])}</a>`).join('');
  return `<!doctype html>
<html lang="${h(t.idioma)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self'; connect-src 'none'; form-action 'none'; base-uri 'none'">
  <meta name="color-scheme" content="light dark"><title>${h(t.tituloPagina)}</title>
  <link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="componentes.css"><script defer src="muestra.js"></script></head>
<body>
  <a class="salto" href="#portada">${h(t.saltar)}</a>
  <header class="cabecera"><div class="limite barra"><a class="marca" href="#portada"><i aria-hidden="true"></i>${h(t.marca)}</a>
    <nav class="indice" aria-label="${h(t.indice)}">${enlaces}</nav>${selectorTema(t.tema, t.temas)}</div></header>
  <main>
    <section class="portada" aria-labelledby="portada"><div class="limite">
      <div class="apertura"><div class="entrada"><h1 id="portada" tabindex="-1">${h(portada.titulo)}</h1>
        <p class="entradilla">${h(portada.introduccion)}</p>
        <div class="acciones"><a class="boton" href="#caso">${h(portada.accion)}<i class="flecha" aria-hidden="true"></i></a><a class="enlace" href="#mapa">${h(portada.enlace)}</a></div>
        <p class="duracion">${h(portada.duracion)}</p></div>${billete(portada)}</div>
      <div class="nota-portada"><span>${h(portada.editorial)}</span><span>${h(portada.privacidad)}</span></div>
    </div></section>
    <section class="caso" aria-labelledby="caso"><div class="columna-caso">
      <p class="metadatos"><span>${h(caso.paso)}</span><span>${h(caso.tema)}</span></p>
      <h2 class="titulo" id="caso" tabindex="-1">${h(caso.titulo)}</h2><p class="entradilla">${h(caso.escena)}</p>
      ${grupoRespuestas('movilidad', caso)}
      <div class="acciones"><a class="boton" href="#mapa">${h(caso.mostrar)}<i class="flecha" aria-hidden="true"></i></a>
        <a class="enlace" href="#mapa">${h(caso.saltar)}</a></div>
    </div></section>
    <section class="atlas" aria-labelledby="mapa"><div class="limite mapa">
      <header class="apertura-mapa"><div><p class="metadatos">${h(mapa.muestra)}</p><h2 class="titulo" id="mapa" tabindex="-1">${h(mapa.titulo)}</h2></div>
        <p class="entradilla">${h(mapa.introduccion)}</p></header>
      <div class="perfil"><h3>${h(mapa.ejes)}</h3><div class="leyenda"><span><i class="clave-punto" aria-hidden="true"></i>${h(portada.punto)}</span>
        <span><i class="clave-banda" aria-hidden="true"></i>${h(portada.margen)}</span></div></div>
      <ul class="ejes">${ejes.map(eje => tira(eje, mapa)).join('')}</ul>${tablaEjes(ejes, mapa)}
      <aside class="resumen" aria-labelledby="resumen"><div><h3 id="resumen">${h(mapa.resumen)}</h3><p>${h(mapa.aviso)}</p></div>
        ${plano(ejes[0], ejes[1], mapa)}</aside>
    </div></section>
  </main>
  <footer class="pie"><div class="limite"><span>${h(t.muestra)}</span><a class="enlace" href="#portada">${h(t.volver)}</a></div></footer>
</body></html>
`;
}

if (import.meta.main) {
  await writeFile(new URL('./index.html', import.meta.url), pagina(muestra, ejes));
}
