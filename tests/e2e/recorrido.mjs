import assert from 'node:assert/strict';
import { mkdir, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { comprobarReflujo } from './accesibilidad.mjs';
import { leerSesion } from './tarjeta.mjs';
import { contarRegistros, descargar } from './tus-datos.mjs';

const carpeta = new URL('./capturas/X-206/', import.meta.url);

// Con red activa, autorizar únicamente los archivos de la compilación durante la carga.
// Chrome puede pedir de nuevo el icono al cambiar de fragmento con la caché desactivada.
// Si se dividen los módulos en el futuro, comprobar sus URL exactas antes de admitir la carga diferida.
export async function vigilar(contexto, origen, errores) {
  const archivos = await readdir(new URL('../../app/dist/assets/', import.meta.url));
  const permitidos = new Set([origen + '/', ...archivos.map(nombre => origen + '/assets/' + nombre)]);
  const icono = origen + '/marca.svg';
  await contexto.route('**/*', ruta => {
    const req = ruta.request();
    if (req.method() === 'GET' && req.postData() === null && ['document', 'script', 'stylesheet', 'font', 'image', 'other'].includes(req.resourceType())
      && (req.url() === icono || permitidos.has(req.url()))) return ruta.continue();
    errores.push('Petición inesperada de tipo ' + req.resourceType());
    return ruta.abort();
  });
  await contexto.routeWebSocket('**/*', socket => {
    errores.push('WebSocket');
    socket.close();
  });
  contexto.on('weberror', error => errores.push(error.error().message));
  await contexto.exposeFunction('avisarDeCsp', directiva => errores.push(directiva));
  await contexto.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', e => window.avisarDeCsp(e.violatedDirective));
  });
  return () => permitidos.clear();
}

// Dos controles locales. La CSP bloquea la consulta y la prueba intercepta la imagen extra.
export async function comprobarVigilancia(navegador, origen) {
  const contexto = await navegador.newContext({serviceWorkers: 'block'});
  const errores = [];
  try {
    const finCarga = await vigilar(contexto, origen, errores);
    const p = await contexto.newPage();
    await p.goto(origen);
    await expect(p.locator('.recorridos')).toBeVisible();
    await p.evaluate(() => document.fonts.ready);
    finCarga();
    assert.deepEqual(errores, []);
    await p.evaluate(async () => {
      const icono = new Image();
      icono.src = '/marca.svg?prueba=1';
      await fetch('/marca.svg').catch(() => {});
    });
    await expect.poll(() => errores).toContain('Petición inesperada de tipo image');
    await expect.poll(() => errores).toContain('connect-src');
  } finally { await contexto.close(); }
}

// El registro empieza vacío. Cada dato lo confirma la persona mediante un control de la web.
export async function probarRecorridoSinIA(navegador, origen, tamano, tema, capturar) {
  const movil = tamano === 'movil';
  const contexto = await navegador.newContext({
    viewport: movil ? {width: 360, height: 800} : {width: 1366, height: 900},
    colorScheme: tema === 'claro' ? 'light' : 'dark', isMobile: movil, hasTouch: movil,
    locale: 'es-ES', reducedMotion: 'reduce', serviceWorkers: 'block',
  });
  const errores = [];
  try {
    const finCarga = await vigilar(contexto, origen, errores);
    const p = await contexto.newPage();
    const activar = control => movil ? control.tap() : control.press('Enter');
    const boton = name => activar(p.getByRole('button', {name, exact: true}));
    const enlace = name => activar(p.getByRole('link', {name, exact: true}));
    const captura = async nombre => {
      await comprobarReflujo(p);
      if (!capturar) return;
      await mkdir(carpeta, {recursive: true});
      const ruta = new URL([nombre, tamano, tema].join('-') + '.jpg', carpeta);
      await p.screenshot({path: fileURLToPath(ruta), type: 'jpeg', quality: 85, fullPage: true, animations: 'disabled'});
    };
    await p.goto(origen);
    await expect(p.locator('.recorridos')).toBeVisible();
    await p.evaluate(() => document.fonts.ready);
    finCarga();
    assert.deepEqual((await leerSesion(p)).registro.respuestas, []);
    await enlace('Tu situación');
    await p.getByRole('radio', {name: 'Trabajo de noche'}).check();
    await boton('Seguir con los casos');
    await p.locator('input[type=radio][value=CA-001-b]').check();
    await boton('Continuar');
    await expect(p.locator('.otra-perspectiva')).toBeVisible();
    await activar(p.locator('.otra-perspectiva summary'));
    await p.getByRole('radio', {name: 'Lo diría de otra forma'}).check();
    const palabras = 'Alternaría los turnos de mañana y tarde.';
    await p.getByRole('textbox').fill(palabras);
    for (const id of ['CA-002-b', 'CA-002-c']) await p.locator('input[type=checkbox][value=' + id + ']').check();
    await boton('Ver mi mapa');
    await expect(p.locator('.ejes .marca-punto')).toHaveCount(1);
    await enlace('Volver a la portada');
    await expect(p.locator('#largo')).toHaveText('Pueblo · 2 de 9 casos vistos');
    await captura('retomar');
    await enlace('Seguir por el caso 3');
    for (const [i, letra] of ['c', 'c', 'b', 'd', 'c', 'c', 'b'].entries()) {
      const id = 'CA-00' + (i + 3) + '-' + letra;
      await p.locator('input[type=radio][value=' + id + ']').check();
      await boton('Continuar');
    }
    await p.getByRole('slider', {name: 'Servicios'}).press('End');
    await boton('Ver mi mapa');
    await expect(p.locator('.ejes .marca-punto')).toHaveCount(3);
    await expect(p.locator('.punto-plano')).toBeVisible();
    await captura('mapa');
    const sesion = await leerSesion(p);
    assert.equal(sesion.registro.respuestas.length, 9);
    assert.equal(sesion.registro.respuestas[0].opcionId, 'CA-001-b');
    assert.equal(sesion.registro.respuestas[1].tipo, 'libre');
    assert.deepEqual([...sesion.registro.respuestas[1].parecidaA].sort(), ['CA-002-b', 'CA-002-c']);
    assert.equal(sesion.registro.respuestas[1].texto, palabras);
    assert.deepEqual(sesion.registro.situaciones, ['turnos-noche']);
    assert.equal(sesion.registro.importancias.B01, 2);
    await enlace('Leer el informe');
    await expect(p.locator('h1')).toHaveText('Tu informe de criterio');
    await expect(p.locator('.frase')).toContainText('Servicios');
    await expect(p.locator('[data-autoria="plantilla"] ol li')).toHaveCount(3);
    await enlace('Comparar mis respuestas');
    await expect(p.locator('.propuesta')).toHaveCount(4);
    await expect(p.locator('.propuesta .marca-punto')).toHaveCount(3);
    const puentes = p.locator('section').filter({has: p.getByRole('heading', {name: 'Puentes', exact: true})});
    await expect(puentes.locator('li')).toHaveText(['Biblioteca, en 1 caso.', 'Plazas, en 2 casos.', 'Parques, en 2 casos.']);
    assert.doesNotMatch(await p.locator('main').ariaSnapshot(), /ALFA|BETA|GAMMA|DELTA/);
    await captura('comparacion');
    const letra = sesion.registro.ciegas.letras.BETA;
    await boton('Ver la sigla Propuesta ' + letra);
    await activar(p.locator('#ficha-' + letra + ' summary'));
    await enlace('Abrir la ficha de BETA');
    await expect(p.locator('h1')).toHaveText('Ficha de Lista Beta');
    await expect(p).toHaveTitle('Fuentes · Entenderse');
    await activar(p.getByRole('link', {name: 'Volver a la comparación', exact: true}).first());
    await boton('Ver todas las siglas');
    await expect(p.locator('.identidad summary')).toHaveCount(4);
    await enlace('Ver la tarjeta para compartir');
    await expect(p.locator('.postal')).not.toContainText(palabras);
    const [imagen] = await Promise.all([p.waitForEvent('download'), boton('Guardar imagen PNG')]);
    assert.equal(await imagen.failure(), null);
    await imagen.delete();
    await enlace('Tus datos');
    const copia = JSON.parse((await descargar(p, false)).toString());
    assert.deepEqual(copia.registro, sesion.registro);
    assert.deepEqual(copia.orden, sesion.orden);
    await boton('Borrar todo');
    await boton('Sí, borrar todo');
    await expect(p.locator('#estado-datos')).toContainText('Hemos borrado todo');
    await captura('borrado');
    await enlace('Ver mi mapa');
    await expect(p.locator('.estado-mapa')).toContainText('Aún no has respondido');
    assert.equal(await contarRegistros(p), 0);
    // El borrado de la web no borra el historial del navegador.
    const cliente = await contexto.newCDPSession(p);
    const {entries} = await cliente.send('Page.getNavigationHistory');
    await cliente.detach();
    assert.ok(entries.some(e => e.url.endsWith('#ficha-' + letra)));
    for (const {title, url} of entries) {
      assert.doesNotMatch(title + url, /\b(alfa|beta|gamma|delta)\b/i);
      assert.ok(!title.includes(palabras));
    }
    assert.deepEqual(await contexto.cookies(), []);
    assert.deepEqual(await p.evaluate(() => [localStorage.length, sessionStorage.length]), [0, 0]);
  } finally { await contexto.close(); }
  assert.deepEqual(errores, [], 'Recorrido completo sin envíos ni intentos bloqueados por CSP');
}
