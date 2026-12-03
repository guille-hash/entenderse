import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, renameSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { expect, it, vi } from 'vitest';
import { comprobarAccess, esArchivoDeEntrada } from './comprobar-access.mjs';

const principal = 'pueblo-ficticio.pages.dev';
const equipo = 'equipo-ficticio';
const entrada = 'https://' + equipo + '.cloudflareaccess.com/cdn-cgi/access/login/';
const redirigir = destino => new Response(null, {status: 302, headers: {location: destino}});

it('consulta sin sesión la portada, el icono y la imagen del enlace en los tres dominios', async () => {
  const solicitar = vi.fn(async url => redirigir(entrada + new URL(url).hostname + '?kid=ficticio'));
  const resultados = await comprobarAccess(equipo, 'pueblo-ficticio', ['prueba', 'a123b456'], solicitar);
  const urls = [principal, 'prueba.' + principal, 'a123b456.' + principal]
    .flatMap(host => ['https://' + host + '/', 'https://' + host + '/marca.svg', 'https://' + host + '/vista-previa.png']);
  expect(resultados).toEqual(urls.map(url => ({url, estado: 302, pideAcceso: true})));
  expect(solicitar.mock.calls.map(([url]) => url)).toEqual(urls);
  for (const [, opciones] of solicitar.mock.calls) {
    expect(opciones).toMatchObject({redirect: 'manual', credentials: 'omit'});
    expect(opciones.headers).toBeUndefined();
  }
});

it('distingue la portada protegida de un recurso servido a la visita anónima', async () => {
  const solicitar = vi.fn().mockResolvedValueOnce(redirigir(entrada + principal))
    .mockResolvedValueOnce(redirigir(entrada + principal)).mockResolvedValueOnce(new Response('imagen ficticia'));
  const resultados = await comprobarAccess(equipo, 'pueblo-ficticio', [], solicitar);
  expect(resultados.map(({estado, pideAcceso}) => [estado, pideAcceso])).toEqual([[302, true], [302, true], [200, false]]);
});

it.each([
  ['una dirección sin despliegue', () => new Response(null, {status: 404})],
  ['una denegación sin entrada identificada', () => new Response(null, {status: 403})],
  ['un redireccionamiento sin destino', () => new Response(null, {status: 302})],
  ['la entrada de otra aplicación', () => redirigir(entrada + 'otra.pages.dev')],
  ['la entrada de otro equipo', () => redirigir('https://otro.cloudflareaccess.com/cdn-cgi/access/login/' + principal)],
  ['un fallo de red', () => { throw new Error('sin conexión'); }],
])('deja sin verificar %s', async (_nombre, responder) => {
  const resultados = await comprobarAccess(equipo, 'pueblo-ficticio', [], responder);
  expect(resultados.map(r => r.pideAcceso)).toEqual([false, false, false]);
});

it('detecta un argumento mal copiado antes de hacer peticiones', async () => {
  const solicitar = vi.fn();
  await expect(comprobarAccess(equipo, 'pueblo-ficticio', ['https://prueba.' + principal], solicitar)).rejects.toThrow('Uso');
  expect(solicitar).not.toHaveBeenCalled();
});

const orden = fileURLToPath(new URL('./comprobar-access.mjs', import.meta.url));

it('usa la marca de entrada cuando Node la proporciona', () => {
  const url = pathToFileURL(orden).href;
  expect(esArchivoDeEntrada({url, main: true}, undefined)).toBe(true);
  expect(esArchivoDeEntrada({url, main: false}, orden)).toBe(false);
});

it('sin import.meta.main identifica el mismo archivo a ambos lados de un enlace de directorio', () => {
  const carpeta = mkdtempSync(join(tmpdir(), 'entenderse-access-'));
  try {
    const real = join(carpeta, 'real');
    const alias = join(carpeta, 'ruta con espacios');
    mkdirSync(real);
    const archivo = join(real, 'orden.mjs');
    writeFileSync(archivo, '');
    symlinkSync(real, alias, 'junction');
    const enlazado = join(alias, 'orden.mjs');
    const modulo = {url: pathToFileURL(archivo).href};
    expect(esArchivoDeEntrada(modulo, enlazado)).toBe(true);
    expect(esArchivoDeEntrada({url: pathToFileURL(enlazado).href}, archivo)).toBe(true);
    expect(esArchivoDeEntrada(modulo, orden)).toBe(false);
    expect(esArchivoDeEntrada(modulo, join(carpeta, 'ausente.mjs'))).toBe(false);
    expect(esArchivoDeEntrada(modulo, undefined)).toBe(false);
  } finally { rmSync(carpeta, {recursive: true, force: true}); }
});

const pagesSimulado = `globalThis.fetch = async direccion => {
  const {hostname, pathname} = new URL(direccion);
  if (hostname.startsWith('abierta.') && pathname === '/marca.svg') return new Response(null);
  if (hostname.startsWith('parcial.') && pathname.endsWith('.js')) return new Response(null);
  return Response.redirect('${entrada}' + hostname + '?kid=ficticio', 302);
};`;
const transporte = 'data:text/javascript,' + encodeURIComponent(pagesSimulado);

it.each([
  ['todos los accesos protegidos', [equipo, 'pueblo-ficticio', 'prueba', 'a123b456'], 0, 9],
  ['un icono abierto entre nueve rutas', [equipo, 'pueblo-ficticio', 'abierta', 'a123b456'], 1, 9],
  ['faltan los argumentos', [], 2, 0],
])('ejecuta la orden cuando %s', (_caso, argumentos, codigo, total) => {
  const salida = spawnSync(process.execPath, ['--import', transporte, orden, ...argumentos], {encoding: 'utf8'});
  expect(salida.error).toBeUndefined();
  expect(salida.status).toBe(codigo);
  const lineas = salida.stdout.trim().split(/\r?\n/).filter(Boolean);
  expect(lineas).toHaveLength(total);
  if (codigo === 0) expect(lineas.every(linea => linea.endsWith('entrada de Access verificada'))).toBe(true);
  if (codigo === 1) expect(lineas.filter(linea => linea.includes('sin verificar'))).toEqual([
    'https://abierta.' + principal + '/marca.svg · HTTP 200 · entrada de Access sin verificar',
  ]);
  if (codigo === 2) expect(salida.stderr).toMatch(/Uso:/);
  expect(salida.stdout).not.toContain('kid=');
});

it('comprueba cada archivo servido y se detiene antes de consultar si cambia la compilación', () => {
  const carpeta = mkdtempSync(join(tmpdir(), 'entenderse-pages-'));
  const copia = join(carpeta, 'comprobar-access.mjs');
  const dist = join(carpeta, 'dist');
  const recursos = ['index.html', 'marca.svg', 'vista-previa.png', 'assets/index-Zy-aB_c0.js',
    'assets/index-01234567.css', 'assets/ibm-plex-mono-latin-ffcc1122.woff2',
    'assets/source-sans-3-latin-ggdd3344.woff2', 'licencias/OFL-ibm-plex-mono.txt', 'licencias/OFL-source-sans-3.txt'];
  const ejecutar = (alias = 'prueba') => {
    const salida = spawnSync(process.execPath, ['--import', transporte, copia, '--compilacion',
      equipo, 'pueblo-ficticio', alias, 'a123b456'], {encoding:'utf8'});
    expect(salida.error).toBeUndefined();
    expect(salida.stdout).not.toContain('kid=');
    return salida;
  };
  const detener = (alias) => {
    const salida = ejecutar(alias);
    expect(salida.status).toBe(2);
    expect(salida.stdout).toBe('');
    expect(salida.stderr).not.toContain(carpeta);
    return salida.stderr;
  };
  try {
    copyFileSync(orden, copia);
    expect(detener()).toContain('carpeta app/dist.');
    mkdirSync(dist);
    expect(detener()).toContain('carpeta app/dist/assets.');
    for (const d of ['assets', 'licencias']) mkdirSync(join(dist,d), {recursive:true});
    for (const recurso of recursos) writeFileSync(join(dist, recurso), '');
    expect(detener()).toContain('Falta _headers.');
    writeFileSync(join(dist, '_headers'), '');
    detener('A123B456'); // Dos grafías del mismo subdominio.
    const correcta = ejecutar();
    expect(correcta.status).toBe(0);
    const urls = correcta.stdout.trim().split(/\r?\n/).map(linea => linea.split(' · ')[0]);
    expect(urls).toEqual(['', 'prueba.', 'a123b456.'].flatMap(prefijo =>
      ['', ...recursos].sort().map(r => 'https://' + prefijo + principal + '/' + r)));
    const parcial = ejecutar('parcial');
    expect(parcial.status).toBe(1);
    expect(parcial.stdout.split(/\r?\n/).filter(linea => linea.includes('sin verificar'))).toEqual([
      'https://parcial.' + principal + '/assets/index-Zy-aB_c0.js · HTTP 200 · entrada de Access sin verificar',
    ]);
    const js = join(dist, 'assets/index-Zy-aB_c0.js');
    const largo = join(dist, 'assets/index-0123456789.js');
    renameSync(js, largo);
    expect(detener()).toContain('inesperado "assets/index-0123456789.js"');
    rmSync(largo);
    expect(detener()).toContain('Falta assets/index-XXXXXXXX.js');
    writeFileSync(js, '');
    writeFileSync(join(dist, 'assets', 'inesperado.txt'), '');
    expect(detener()).toContain('inesperado "assets/inesperado.txt"');
  } finally { rmSync(carpeta, {recursive:true, force:true}); }
});
