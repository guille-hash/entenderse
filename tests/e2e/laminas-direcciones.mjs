import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { direcciones, texto } from '../../design/direcciones/contenido-es.mjs';

const fuentes = new URL('../../design/direcciones/fuentes/', import.meta.url);
const capturas = new URL('../../design/direcciones/capturas/', import.meta.url);
const carpeta = fileURLToPath(new URL('./capturas/X-102/', import.meta.url));

async function comprobarCredito(pagina, nombre) {
  const credito = pagina.locator('header + p');
  const medidas = await credito.evaluate(nodo => {
    const texto = document.createRange();
    texto.selectNodeContents(nodo);
    const tinta = texto.getBoundingClientRect();
    const caja = nodo.getBoundingClientRect();
    return {
      texto: nodo.innerText.replace(/\s+/gu, ' '),
      letra: parseFloat(getComputedStyle(nodo).fontSize),
      ancho: document.body.getBoundingClientRect().width,
      cabe: tinta.width > 0 && tinta.left >= caja.left && tinta.right <= caja.right &&
        tinta.top >= caja.top && tinta.bottom <= caja.bottom,
    };
  });
  assert.ok(medidas.texto.includes('Cuaderno de campo') && medidas.texto.includes(texto.portada.creditoFoto), nombre);
  for (const ventana of [320, 390]) {
    const letra = medidas.letra * ventana / medidas.ancho;
    assert.ok(letra >= 15, `${nombre} a ${ventana} px: la letra del crédito mide ${letra.toFixed(1)} px`);
  }
  assert.ok(medidas.cabe, nombre + ': el crédito debe caber entero en su banda');
}

// Las láminas usan el primer alto de pantalla de cada captura de página completa.
export async function guardarLaminas(navegador, { soloComprobar = false } = {}) {
  const pagina = await navegador.newPage({ deviceScaleFactor: 1 });
  try {
    if (!soloComprobar) await mkdir(carpeta, { recursive: true });
    const fuente = await readFile(new URL('source-sans-3-latin.woff2', fuentes), 'base64');
    for (const tamano of ['movil', 'escritorio']) {
      const movil = tamano === 'movil';
      const ancho = movil ? 996 : 1596;
      await pagina.setViewportSize({ width: ancho, height: 740 });
      for (const tema of ['claro', 'oscuro']) {
        const fichas = [];
        for (const [indice, paso] of ['portada', 'caso', 'mapa'].entries()) {
          for (const { id, nombre } of direcciones) {
            const archivo = [id, paso, tamano, tema].join('-') + '.jpg';
            const imagen = await readFile(new URL(archivo, capturas), 'base64');
            fichas.push(`<figure><figcaption>${nombre} · ${texto.pasos[indice]}</figcaption>
              <div><img src="data:image/jpeg;base64,${imagen}" alt=""></div></figure>`);
          }
        }
        await pagina.setContent(`<!doctype html><html lang="es"><meta charset="utf-8"><style>
          @font-face { font-family: Muestra; src: url(data:font/woff2;base64,${fuente}); font-weight: 200 900 }
          * { box-sizing: border-box }
          body { margin: 0; padding: 26px 30px; background: ${tema === 'claro' ? '#efefea' : '#212321'};
            color: ${tema === 'claro' ? '#20221f' : '#f2f2eb'}; font: 18px/1.35 Muestra, sans-serif }
          header { display: flex; align-items: baseline; justify-content: space-between; font-size: 3.5vw }
          h1 { margin: 0; font-size: 1.25em }
          p { margin: .35em 0 .6em; padding: .3em 0 .4em; border-block: 2px solid currentColor;
            font-size: 5vw; line-height: 1.2 }
          p strong { display: block; font-weight: 650 }
          main { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px 18px }
          figure { margin: 0 }
          figcaption { margin-bottom: 10px; font-weight: 650 }
          figure div { overflow: hidden; aspect-ratio: ${movil ? '360 / 800' : '1366 / 900'}; outline: 1px solid #777 }
          img { display: block; width: 100%; height: auto }
          .portadas figure:nth-child(n+4) { display: none }
        </style><header><h1>${texto.marca}</h1><span>${movil ? 'Móvil' : 'Escritorio'} · Tema ${tema}</span></header>
        <p><strong>Cuaderno de campo</strong>${texto.portada.creditoFoto}</p><main>${fichas.join('')}</main></html>`);
        await pagina.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(Array.from(document.images, imagen => imagen.decode()));
        });
        const guardar = async nombre => {
          await comprobarCredito(pagina, nombre);
          if (!soloComprobar) await pagina.locator('body').screenshot({
            path: join(carpeta, nombre + '.jpg'), type: 'jpeg', quality: 90,
          });
        };
        await guardar(tamano + '-' + tema);
        if (movil && tema === 'claro') {
          await pagina.locator('main').evaluate(nodo => nodo.classList.add('portadas'));
          await guardar('eleccion-movil');
        }
      }
    }
  } finally { await pagina.close(); }
}
