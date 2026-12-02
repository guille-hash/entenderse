// Genera tres HTML autónomos que comparten el mismo caso, textos y datos de muestra.
import { writeFile } from 'node:fs/promises';
import { direcciones, ejes, texto } from './contenido-es.mjs';
import { billete } from '../sistema/componentes.mjs';

function cabecera(id) {
  const marca = texto.marca;
  return `<a class="salto" href="#contenido">${texto.saltar}</a>
  <header class="cabecera"><div class="limite barra">
    <a class="marca" href="#portada"><span class="marca-simbolo" aria-hidden="true"></span>${marca}</a>
    <div class="herramientas"><a href="index.html">${texto.disenos}</a>
      <label class="tema"><span>${texto.tema}</span><select id="tema">${['auto','claro','oscuro'].map((v,i)=>`<option value="${v}">${texto.temas[i]}</option>`).join('')}</select></label>
    </div>
  </div></header>
  <main id="contenido" tabindex="-1" class="limite ${id === 'atlas' ? 'con-indice' : ''}">`;
}

function indiceAtlas() {
  return `<nav class="indice" aria-label="${texto.navegacion}"><p>${texto.navegacion}</p>${['portada','caso','mapa'].map((id,i)=>`<a href="#${id}"><span class="paso-indice" aria-hidden="true"></span>${texto.pasos[i]}</a>`).join('')}</nav>`;
}

function figuraParada(pantalla) {
  const t = texto.portada;
  const portada = pantalla === 'portada';
  const titulo = portada ? `<span>${t.temaEscena}</span><b>${t.tituloEscena}</b>` : '';
  return `<figure class="${portada ? 'foto' : 'foto-caso'}">
    <img src="imagen/parada.webp" width="1200" height="800" alt="${t.foto}" data-procedencia="ia" aria-describedby="credito-${pantalla}">
    <figcaption>${titulo}<small class="credito-foto" id="credito-${pantalla}">${t.creditoFoto}</small></figcaption></figure>`;
}

function figuraPortada(id) {
  const t = texto.portada;
  if (id === 'cuaderno') return figuraParada('portada');
  if (id === 'pregunta') return billete(t);
  return `<figure class="lamina"><figcaption>${t.figura}</figcaption>
    <div class="papel-mapa"><span class="banda-grande"></span><span class="posicion-grande"></span><span class="anotacion punto-grande">${t.punto}</span><span class="anotacion margen-grande">${t.margen}</span></div>
    <p>${texto.mapa.muestra}</p></figure>`;
}

function portada(id) {
  const t = texto.portada;
  const titular = id === 'cuaderno' ? t.titulo.replace('más','<em>más</em>') : t.titulo;
  return `<section id="portada" class="pantalla portada" aria-labelledby="tit-portada">
    <div class="apertura">
      <div class="entradilla"><h1 id="tit-portada" tabindex="-1">${titular}</h1>
        <p class="presentacion">${t.introduccion}</p>
        <div class="acciones"><a class="principal" href="#caso">${t.accion}</a><a class="enlace" href="#mapa">${t.enlace}</a></div>
        <p class="duracion">${t.duracion}</p>
      </div>${figuraPortada(id)}
    </div>
    <footer class="nota-portada"><span>${t.editorial}</span><span>${t.privacidad}</span></footer>
  </section>`;
}

function tarjeta(id) {
  const t = texto.caso;
  const opciones = t.opciones.map(([id,nombre,razon])=>`
        <label class="opcion"><input type="radio" name="opcion" value="${id}"><span><strong>${nombre}</strong><small>${razon}</small></span></label>`).join('');
  return `<section class="pantalla" id="caso" aria-labelledby="tit-caso">
    <div class="caso-grid">
      <div class="escena"><p class="sobrelinea"><span>${t.tema}</span><span>${t.paso}</span></p>
        <h1 id="tit-caso" tabindex="-1">${t.titulo}</h1><p class="presentacion">${t.escena}</p>${id === 'cuaderno' ? figuraParada('caso') : ''}
      </div>
      <div class="respuestas"><fieldset><legend>${t.pregunta}</legend>
        <div id="opciones">${opciones}</div>
        <div class="alternativas"><label><input id="otra" type="radio" name="opcion" value="otra">${t.otra}</label>
          <label><input type="radio" name="opcion" value="duda">${t.duda}</label></div>
        <div class="palabras"><label for="palabras">${t.palabras}</label><textarea id="palabras" rows="3" spellcheck="false"></textarea></div>
      </fieldset>
      <div class="acciones"><a class="principal" href="#mapa">${t.mostrar}</a><a class="enlace" href="#mapa">${t.saltar}</a></div></div>
    </div><footer class="pie"><a href="#portada">${t.volver}</a></footer>
  </section>`;
}

function tira(eje) {
  return `<li class="eje"><div class="eje-cab"><h3>${eje.titulo}</h3><span>${texto.mapa.fiabilidad} · ${eje.fiabilidad}</span></div>
    <div class="tira" aria-hidden="true"><i class="regla"></i><i class="intervalo" data-ancla="${eje.punto === eje.desde ? 'inicio' : 'centro'}" data-desde="${eje.desde}" data-hasta="${eje.hasta}"></i><i class="posicion" data-grado="${eje.punto}"></i></div>
    <div class="polos"><span>${eje.polos[0]}</span><span>${eje.polos[1]}</span></div>
    <span class="lector">${texto.mapa.zona} ${eje.punto} ${texto.mapa.deCinco}. ${texto.mapa.margen} ${eje.desde} ${texto.mapa.a} ${eje.hasta}.</span></li>`;
}

function tablaEjes() {
  const t = texto.mapa;
  return `<details class="lectura"><summary>${t.tabla}</summary><p>${t.escala}</p>
    <table><caption class="lector">${t.ejes}</caption><thead><tr>${t.cabecera.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead>
    <tbody>${ejes.map(e=>`<tr><th scope="row">${e.titulo}<small>${e.polos.join(' / ')}</small></th><td>${e.punto}</td><td>${e.desde}–${e.hasta}</td><td>${e.fiabilidad}</td></tr>`).join('')}</tbody></table>
  </details>`;
}

function plano() {
  const [x,y] = ejes;
  return `<aside class="resumen" aria-labelledby="tit-resumen"><h2 id="tit-resumen">${texto.mapa.resumen}</h2><p>${texto.mapa.aviso}</p>
    <figure class="plano"><div aria-hidden="true">
      <div class="polo-y">${y.polos[1]}</div>
      <div class="campo"><i class="banda-plano" data-desde="${x.desde}" data-hasta="${x.hasta}" data-abajo="${y.desde}" data-arriba="${y.hasta}"></i>
        <i class="posicion" data-grado="${x.punto}" data-altura="${y.punto}"></i></div>
      <div class="polo-y">${y.polos[0]}</div><div class="polos"><span>${x.polos[0]}</span><span>${x.polos[1]}</span></div>
    </div><figcaption class="lector">${texto.mapa.alternativa}</figcaption></figure>
  </aside>`;
}

function mapa() {
  const t = texto.mapa;
  return `<section id="mapa" class="pantalla" aria-labelledby="tit-mapa"><div class="mapa-cab"><p class="sobrelinea">${t.muestra}</p>
    <h1 id="tit-mapa" tabindex="-1">${t.titulo}</h1><p class="presentacion">${t.introduccion}</p></div>
    <div class="mapa-grid"><div><h2>${t.ejes}</h2><ul class="ejes">${ejes.map(tira).join('')}</ul>${tablaEjes()}</div>${plano()}</div>
    <footer class="pie"><a href="#caso">${t.volver}</a></footer></section>`;
}

function documento(direccion) {
  return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self'; connect-src 'none'; form-action 'none'; base-uri 'none'">
  <meta name="color-scheme" content="light dark"><title>${direccion.nombre} · ${texto.marca}</title>
  <link rel="stylesheet" href="maquetas.css"><script defer src="muestra.js"></script></head>
<body class="${direccion.id}">${cabecera(direccion.id)}
  ${direccion.id === 'atlas' ? indiceAtlas() : ''}<div class="paginas">${portada(direccion.id)}${tarjeta(direccion.id)}${mapa()}</div>
</main></body></html>
`;
}

function comparacion() {
  const t = texto.comparacion;
  const fichas = direcciones.map(({id,nombre,descripcion}) => `<article>
    <a class="miniatura" href="${id}.html" aria-label="${t.abrir} ${nombre}" aria-describedby="descripcion-${id}"><img width="1366" height="900" src="capturas/${id}-portada-escritorio-claro.jpg" alt=""></a>
    <h2><a href="${id}.html">${nombre}</a></h2><p id="descripcion-${id}">${descripcion}</p>
    <nav aria-label="${t.pantallas} ${nombre}">${['portada','caso','mapa'].map((paso,i)=>`<a href="${id}.html#${paso}">${texto.pasos[i]}</a>`).join('')}</nav>
  </article>`).join('\n');
  return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'">
  <meta name="color-scheme" content="light dark"><title>${t.estado} · ${texto.marca}</title><link rel="stylesheet" href="maquetas.css"><link rel="stylesheet" href="comparar.css"></head>
<body class="comparar"><header class="cabecera"><div class="limite barra"><span class="marca">${texto.marca}</span><span class="estado">${t.estado}</span></div></header>
<main class="limite"><h1>${t.titulo}</h1><p class="presentacion">${t.introduccion}</p>
  <div class="direcciones">${fichas}</div>
  <aside class="recomendacion"><h2>${t.recomendacion}</h2><p>${t.motivo}</p></aside>
</main></body></html>
`;
}

await writeFile(new URL('./index.html', import.meta.url), comparacion());
for (const direccion of direcciones) {
  await writeFile(new URL(`./${direccion.id}.html`, import.meta.url), documento(direccion));
}
