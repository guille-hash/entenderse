import { existsSync, lstatSync, readdirSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const basicas = ['/', '/marca.svg', '/vista-previa.png'];

// X-120. Solo se envían los nombres de los recursos estáticos conocidos.
// Si cambia la compilación, revisar la lista antes de consultar Pages.
function rutasCompiladas() {
  const dist = new URL('./dist/', import.meta.url);
  const archivos = new Set([
    '_headers', 'index.html', 'marca.svg', 'vista-previa.png',
    'licencias/OFL-ibm-plex-mono.txt', 'licencias/OFL-source-sans-3.txt',
    'assets/index.js', 'assets/index.css',
    'assets/ibm-plex-mono-latin.woff2', 'assets/source-sans-3-latin.woff2',
  ]);
  const rutas = ['/'];
  const error = motivo => new Error(motivo + ' Revisa app/dist y compila con npm run app:build.');
  for (const carpeta of ['', 'assets/', 'licencias/']) {
    // Sin barra final, lstat distingue una carpeta de un enlace a ella.
    const directorio = 'dist' + (carpeta ? '/' + carpeta.slice(0, -1) : '');
    if (!lstatSync(new URL(directorio, import.meta.url), {throwIfNoEntry:false})?.isDirectory()) {
      throw error('Se esperaba la carpeta app/' + directorio + '.');
    }
    for (const archivo of readdirSync(new URL(carpeta, dist), {withFileTypes:true})) {
      if (!carpeta && archivo.isDirectory() && ['assets', 'licencias'].includes(archivo.name)) continue;
      const ruta = carpeta + archivo.name;
      const clave = carpeta === 'assets/' ? ruta.replace(/-[\w-]{8}(?=\.[^.]+$)/, '') : ruta;
      if (!archivo.isFile() || (carpeta === 'assets/' && clave === ruta) || !archivos.delete(clave)) {
        throw error('Recurso inesperado ' + JSON.stringify(ruta) + '.');
      }
      if (ruta !== '_headers') rutas.push('/' + ruta);
    }
  }
  if (archivos.size) {
    const [clave] = archivos;
    const nombre = clave.startsWith('assets/') ? clave.replace(/(\.[^.]+)$/, '-XXXXXXXX$1') : clave;
    throw error('Falta ' + nombre + (clave.startsWith('assets/') ? ' (XXXXXXXX son los ocho caracteres del hash).' : '.'));
  }
  return rutas.sort();
}

// Comprobación manual de X-104, fuera del código que se sirve al navegador.
// Los argumentos son etiquetas DNS copiadas de Zero Trust y del proyecto de Pages.
export async function comprobarAccess(equipo, proyecto, vistas, solicitar = fetch, compilacion = false) {
  const etiqueta = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
  if (!equipo || !proyecto || ![equipo, proyecto, ...vistas].every(valor => etiqueta.test(valor))) {
    throw new Error('Uso: node app/comprobar-access.mjs [--compilacion] EQUIPO PROYECTO [ALIAS HASH …]. Usa las etiquetas de sus dominios.');
  }
  const entrada = 'https://' + equipo.toLowerCase() + '.cloudflareaccess.com';
  const dominio = proyecto.toLowerCase() + '.pages.dev';
  const dominios = new Set([dominio, ...vistas.map(vista => vista.toLowerCase() + '.' + dominio)]);
  if (compilacion && (dominios.size !== 3 || vistas.length !== 2)) {
    throw new Error('Con --compilacion hacen falta dos etiquetas distintas, el alias y el identificador del despliegue.');
  }
  const rutas = compilacion ? rutasCompiladas() : basicas;
  const resultados = [];
  for (const host of dominios) {
    for (const ruta of rutas) {
      const url = 'https://' + host + ruta;
      try {
        const respuesta = await solicitar(url, {redirect: 'manual', credentials: 'omit', signal: AbortSignal.timeout(10000)});
        const destino = URL.parse(respuesta.headers.get('location') ?? '');
        const pideAcceso = respuesta.status === 302 && destino?.origin === entrada
          && !destino.username && !destino.password && destino.pathname === '/cdn-cgi/access/login/' + host;
        await respuesta.body?.cancel();
        resultados.push({url, estado: respuesta.status, pideAcceso});
      } catch {
        resultados.push({url, estado: null, pideAcceso: false});
      }
    }
  }
  return resultados;
}

export function esArchivoDeEntrada(modulo, entrada) {
  if (modulo.main !== undefined) return modulo.main;
  // Node 24.0 y 24.1. La orden puede llegar por un enlace al worktree.
  if (!entrada || !existsSync(entrada)) return false;
  return realpathSync.native(entrada) === realpathSync.native(fileURLToPath(modulo.url));
}

if (esArchivoDeEntrada(import.meta, process.argv[1])) {
  const compilacion = process.argv[2] === '--compilacion';
  const [equipo, proyecto, ...vistas] = process.argv.slice(compilacion ? 3 : 2);
  try {
    const resultados = await comprobarAccess(equipo, proyecto, vistas, fetch, compilacion);
    for (const {url, estado, pideAcceso} of resultados) {
      const respuesta = estado === null ? 'sin respuesta' : 'HTTP ' + estado;
      console.log(url, '·', respuesta, '·', pideAcceso ? 'entrada de Access verificada' : 'entrada de Access sin verificar');
    }
    if (resultados.some(resultado => !resultado.pideAcceso)) process.exitCode = 1;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
