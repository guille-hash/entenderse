import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { direcciones, texto } from '../../design/direcciones/contenido-es.mjs';

const fuentes = new URL('../../design/direcciones/fuentes/', import.meta.url);
const capturas = new URL('../../design/direcciones/capturas/', import.meta.url);
const carpeta = fileURLToPath(new URL('./capturas/X-102/', import.meta.url));

// Las láminas usan el primer alto de pantalla de cada captura de página completa.
export async function guardarLaminas(navegador) {
  const pagina = await navegador.newPage({ deviceScaleFactor: 1 });
  try {
    await mkdir(carpeta, { recursive: true });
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
          header { display: flex; align-items: baseline; justify-content: space-between }
          h1 { font-size: 32px; margin: 0 }
          p { margin: 6px 0 24px }
          main { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px 18px }
          figure { margin: 0 }
          figcaption { margin-bottom: 10px; font-weight: 650 }
          figure div { overflow: hidden; aspect-ratio: ${movil ? '360 / 800' : '1366 / 900'}; outline: 1px solid #777 }
          img { display: block; width: 100%; height: auto }
          .portadas figure:nth-child(n+4) { display: none }
        </style><header><h1>${texto.marca}</h1><span>${movil ? 'Móvil' : 'Escritorio'} · Tema ${tema}</span></header>
        <p>Cuaderno de campo · ${texto.portada.creditoFoto}</p><main>${fichas.join('')}</main></html>`);
        await pagina.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(Array.from(document.images, imagen => imagen.decode()));
        });
        const guardar = nombre => pagina.locator('body').screenshot({
          path: join(carpeta, nombre + '.jpg'), type: 'jpeg', quality: 90,
        });
        await guardar(tamano + '-' + tema);
        if (movil && tema === 'claro') {
          await pagina.locator('main').evaluate(nodo => nodo.classList.add('portadas'));
          await guardar('eleccion-movil');
        }
      }
    }
  } finally { await pagina.close(); }
}
