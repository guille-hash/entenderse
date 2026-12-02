import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import es from './src/es.json' with { type: 'json' };

const cabeceras = Object.fromEntries(readFileSync(new URL('./public/_headers', import.meta.url), 'utf8')
  .split(/\r?\n/).filter(linea => linea.startsWith('  ')).map(linea => {
    const separador = linea.indexOf(':');
    return [linea.slice(0, separador).trim(), linea.slice(separador + 1).trim()];
  }));
export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  base: './',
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
      return html.replace('__CSP__', cabeceras['Content-Security-Policy'].split('; frame-ancestors')[0])
        .replaceAll('__TITULO__', es.tituloPagina).replace('__DESCRIPCION__', es.entrada).replace('__SIN_JS__', es.sinJs);
    },
  }],
});
