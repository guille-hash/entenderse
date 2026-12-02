import { existsSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Comprobación manual de X-104, fuera del código que se sirve al navegador.
// Los argumentos son etiquetas DNS copiadas de Zero Trust y del proyecto de Pages.
export async function comprobarAccess(equipo, proyecto, vistas, solicitar = fetch) {
  const etiqueta = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
  if (!equipo || !proyecto || ![equipo, proyecto, ...vistas].every(valor => etiqueta.test(valor))) {
    throw new Error('Uso: node app/comprobar-access.mjs EQUIPO PROYECTO [ALIAS HASH …]. Usa las etiquetas de sus dominios.');
  }
  const entrada = 'https://' + equipo.toLowerCase() + '.cloudflareaccess.com';
  const dominio = proyecto.toLowerCase() + '.pages.dev';
  const dominios = new Set([dominio, ...vistas.map(vista => vista.toLowerCase() + '.' + dominio)]);
  const resultados = [];
  for (const host of dominios) {
    for (const ruta of ['/', '/marca.svg', '/vista-previa.png']) {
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
  const [equipo, proyecto, ...vistas] = process.argv.slice(2);
  try {
    const resultados = await comprobarAccess(equipo, proyecto, vistas);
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
