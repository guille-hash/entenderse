import { expect, it, vi } from 'vitest';
import { comprobarAccess } from './comprobar-access.mjs';

const principal = 'pueblo-ficticio.pages.dev';
const equipo = 'equipo-ficticio';
const entrada = 'https://' + equipo + '.cloudflareaccess.com/cdn-cgi/access/login/';
const redirigir = destino => new Response(null, {status: 302, headers: {location: destino}});

it('consulta sin sesión la portada y el icono del dominio principal, del alias y del despliegue', async () => {
  const solicitar = vi.fn(async url => redirigir(entrada + new URL(url).hostname + '?kid=ficticio'));
  const resultados = await comprobarAccess(equipo, 'pueblo-ficticio', ['prueba', 'a123b456'], solicitar);
  const urls = [principal, 'prueba.' + principal, 'a123b456.' + principal]
    .flatMap(host => ['https://' + host + '/', 'https://' + host + '/marca.svg']);
  expect(resultados).toEqual(urls.map(url => ({url, estado: 302, pideAcceso: true})));
  expect(solicitar.mock.calls.map(([url]) => url)).toEqual(urls);
  for (const [, opciones] of solicitar.mock.calls) {
    expect(opciones).toMatchObject({redirect: 'manual', credentials: 'omit'});
    expect(opciones.headers).toBeUndefined();
  }
});

it('distingue la portada protegida de un recurso servido a la visita anónima', async () => {
  const solicitar = vi.fn().mockResolvedValueOnce(redirigir(entrada + principal))
    .mockResolvedValueOnce(new Response('icono ficticio'));
  const resultados = await comprobarAccess(equipo, 'pueblo-ficticio', [], solicitar);
  expect(resultados.map(({estado, pideAcceso}) => [estado, pideAcceso])).toEqual([[302, true], [200, false]]);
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
  expect(resultados.map(r => r.pideAcceso)).toEqual([false, false]);
});

it('detecta un argumento mal copiado antes de hacer peticiones', async () => {
  const solicitar = vi.fn();
  await expect(comprobarAccess(equipo, 'pueblo-ficticio', ['https://prueba.' + principal], solicitar)).rejects.toThrow('Uso');
  expect(solicitar).not.toHaveBeenCalled();
});
