import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { escapar } from '../design/sistema/componentes.mjs';
import interfaz from '../content/textos/interfaz.json' with { type: 'json' };
import comparacion from '../content/textos/comparacion.json' with { type: 'json' };
import { prepararRotulos } from './rotulos.ts';
import { leerTextosRecorrido, moldesWeb, sinNotas } from './textos-recorrido.ts';

const cabeceras = Object.fromEntries(readFileSync(new URL('./public/_headers', import.meta.url), 'utf8')
  .split(/\r?\n/).filter(linea => linea.startsWith('  ')).map(linea => {
    const separador = linea.indexOf(':');
    return [linea.slice(0, separador).trim(), linea.slice(separador + 1).trim()];
  }));
const rotulos = prepararRotulos(interfaz.textos);
export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  base: './',
  define: {
    __ROTULOS_ENTENDERSE__: JSON.stringify(rotulos),
    // Las notas de traducción se conservan en el catálogo. La web solo necesita las fichas sin esas notas.
    __TEXTOS_RECORRIDO__: JSON.stringify(sinNotas(leerTextosRecorrido())),
    __TEXTOS_COMPARACION__: JSON.stringify({...comparacion, textos:moldesWeb(comparacion.textos)}),
  },
  build: { target: 'es2020', assetsInlineLimit: 0 },
  preview: { headers: cabeceras },
  plugins: [{
    name: 'documento-inicial',
    generateBundle() {
      for (const nombre of ['OFL-source-sans-3.txt', 'OFL-ibm-plex-mono.txt']) {
        this.emitFile({ type: 'asset', fileName: 'licencias/' + nombre,
          source: readFileSync(new URL('../design/direcciones/fuentes/' + nombre, import.meta.url)) });
      }
    },
    transformIndexHtml(html) {
      // La compilación local sirve la imagen junto al HTML. Pages aporta su origen al compilar.
      const base = process.env.ENTENDERSE_URL_VISTA_PREVIA || process.env.CF_PAGES_URL;
      const origen = base ? new URL(base).origin : undefined;
      const campos = {
        CSP: cabeceras['Content-Security-Policy'].split('; frame-ancestors')[0],
        TITULO: rotulos.tituloPagina.es,
        MARCA: rotulos.marca.es,
        DESCRIPCION: rotulos.entrada.es,
        IMAGEN: origen ? origen + '/vista-previa.png' : './vista-previa.png',
        ALT_IMAGEN: rotulos.imagenDelEnlace.es,
        SIN_JS: rotulos.sinJs.es,
        SALTAR_CONTENIDO: rotulos.saltarContenido.es,
      };
      return {
        html: html.replace(/__(CSP|TITULO|MARCA|DESCRIPCION|IMAGEN|ALT_IMAGEN|SIN_JS|SALTAR_CONTENIDO)__/g, (_, clave) => escapar(campos[clave])),
        tags: origen ? [{ tag: 'meta', attrs: { property: 'og:url', content: origen + '/' }, injectTo: 'head' }] : [],
      };
    },
  }],
});
