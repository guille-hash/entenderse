import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import muestra from '../../data/ejemplo/registro.json' with { type: 'json' };
import { comprobarReflujo, relacionContraste } from './accesibilidad.mjs';
import { guardarSesionDePrueba } from './registro.mjs';
import { interrumpirSiguienteGuardado, leerSesion } from './tarjeta.mjs';

const carpeta = fileURLToPath(new URL('./capturas/X-207/', import.meta.url));
const aceptar = p => p.getByRole('button', {name: 'Ver mi mapa'});
const editar = p => p.getByRole('link', {name: 'Lo que más te importa'});

export async function probarImportancia(navegador, origen, tamano, tema, capturar) {
  const movil = tamano === 'movil';
  const pagina = await navegador.newPage({
    viewport: movil ? {width: 360, height: 800} : {width: 1366, height: 900},
    colorScheme: tema === 'claro' ? 'light' : 'dark', hasTouch: movil, locale: 'es', reducedMotion: 'reduce',
  });
  const captura = async nombre => {
    await comprobarReflujo(pagina);
    if (!capturar) return;
    await mkdir(carpeta, {recursive: true});
    await pagina.screenshot({path: join(carpeta, [nombre, tamano, tema].join('-') + '.jpg'),
      fullPage: true, quality: 87, type: 'jpeg', animations: 'disabled'});
  };
  try {
    await pagina.goto(origen + '/#mapa');
    await expect(editar(pagina)).toBeVisible();
    const sesion = await leerSesion(pagina);
    Object.assign(sesion.registro, {respuestas: muestra.respuestas, situaciones: muestra.situaciones,
      ciegas: muestra.ciegas, importancias: {B03: 7}});
    await guardarSesionDePrueba(pagina, sesion);
    await pagina.reload();
    await expect(pagina.locator('.ejes .marca-punto')).toHaveCount(3);
    const mapa = await pagina.locator('main').innerHTML();
    await pagina.evaluate(() => document.fonts.ready);
    const peticiones = [];
    pagina.on('request', req => { if (req.url() !== origen + '/marca.svg') peticiones.push(req.url()); });
    await pagina.context().setOffline(true);
    const comparar = async cifra => {
      await expect(pagina.locator('.ejes')).toBeVisible();
      assert.equal(await pagina.locator('main').innerHTML(), mapa);
      await pagina.getByRole('link', {name: 'Comparar mis respuestas'}).click();
      await expect(pagina.getByRole('article', {name: 'Propuesta D'})).toContainText('Coincidencia con tus respuestas: ' + cifra + ' %');
      assert.doesNotMatch(await pagina.locator('main').ariaSnapshot(), /ALFA|BETA|GAMMA|DELTA/);
    };
    await comparar(71);
    await editar(pagina).click();
    await expect(pagina.locator('h1')).toBeFocused();
    const servicios = pagina.getByRole('slider', {name: 'Servicios'});
    const espacios = pagina.getByRole('slider', {name: 'Espacios comunes'});
    await expect(pagina.getByRole('slider')).toHaveCount(2);
    await expect(servicios).toHaveValue('1');
    await expect(espacios).toHaveAttribute('aria-valuetext', 'Espacios comunes: 1 de 2');
    await expect(espacios).toHaveAccessibleDescription(/Plazas · Parques.*Nada.*Mucho.*todos sus temas cuentan igual/);
    const colores = await pagina.locator('.valor-peso').first().evaluate(n => [getComputedStyle(n).color, getComputedStyle(n).backgroundColor]);
    assert.ok(relacionContraste(...colores) >= 4.5);
    await captura('pesos-iniciales');
    if (movil) await servicios.tap({position: {x: 8, y: 22}});
    else await servicios.press('Home');
    await espacios.press('ArrowRight');
    await expect(espacios).toHaveAttribute('aria-valuetext', 'Espacios comunes: 1,5 de 2');
    await expect(servicios).toHaveValue('0');
    await captura('pesos-elegidos');
    await pagina.locator('#idioma').selectOption('gl');
    await expect(espacios).toHaveValue('1.5');
    await pagina.locator('#idioma').selectOption('es');
    assert.deepEqual(await leerSesion(pagina), sesion, 'El borrador no se guarda solo');
    await aceptar(pagina).click();
    await comparar(83);
    const guardada = await leerSesion(pagina);
    assert.deepEqual(guardada.registro.importancias, {B01: 0, B02: 1.5, B03: 7});
    assert.deepEqual({...guardada.registro, meta: sesion.registro.meta, importancias: sesion.registro.importancias}, sesion.registro);
    await editar(pagina).click();
    await espacios.press('Home');
    await aceptar(pagina).click();
    // Tres temas de igual peso. El bloque de celebraciones, ausente de la base común, no cuenta.
    await comparar(75);
    await editar(pagina).click();
    await pagina.getByRole('button', {name: 'Dejar todos iguales'}).press('Enter');
    await aceptar(pagina).click();
    await comparar(71);
    assert.deepEqual(peticiones, []);
  } finally { await pagina.close(); }
}

export async function probarPesosEntrePestanas(navegador, origen) {
  const contexto = await navegador.newContext({viewport: {width: 320, height: 740}});
  try {
    const a = await contexto.newPage();
    const b = await contexto.newPage();
    await (await contexto.newCDPSession(a)).send('Page.setFontSizes', {fontSizes: {standard: 32}});
    for (const pagina of [a, b]) {
      await pagina.goto(origen + '/#importancia');
      await expect(pagina.getByRole('slider')).toHaveCount(2);
    }
    await comprobarReflujo(a);
    await a.locator('#B01').press('End');
    await b.locator('#B02').press('Home');
    await aceptar(b).click();
    await expect(a.locator('#B02')).toHaveValue('0');
    await expect(a.locator('#B01')).toHaveValue('2');
    await interrumpirSiguienteGuardado(a);
    await aceptar(a).click();
    await expect(a.getByRole('alert')).toContainText('volver a intentarlo');
    assert.deepEqual((await leerSesion(a)).registro.importancias, {B02: 0});
    await aceptar(a).press('Enter');
    await expect(editar(a)).toBeVisible();
    assert.deepEqual((await leerSesion(a)).registro.importancias, {B01: 2, B02: 0});
    for (const pagina of [a, b]) {
      await editar(pagina).click();
      await expect(pagina.locator('#B01')).toHaveValue('2');
    }
    await a.locator('#B01').press('Home');
    await b.locator('#B01').press('ArrowLeft');
    await aceptar(b).click();
    await expect(editar(b)).toBeVisible();
    await aceptar(a).click();
    await expect(a.locator('#peso-cambiado')).toBeFocused();
    assert.equal((await leerSesion(a)).registro.importancias.B01, 1.5);
    await aceptar(a).press('Enter');
    await expect(editar(a)).toBeVisible();
    assert.deepEqual((await leerSesion(a)).registro.importancias, {B01: 0, B02: 0});
    const anterior = await leerSesion(a);
    anterior.registro.importancias.B01 = 3.25;
    await guardarSesionDePrueba(a, anterior);
    await editar(a).click();
    await expect(a.locator('#B01')).toHaveAttribute('aria-valuetext', 'Servicios: 3,25 de 4');
    await expect(a.locator('#B02')).toHaveAttribute('max', '4');
    await a.locator('#B02').press('ArrowRight');
    await aceptar(a).click();
    await expect(editar(a)).toBeVisible();
    assert.deepEqual((await leerSesion(a)).registro.importancias, {B01: 3.25, B02: 0.5});
  } finally { await contexto.close(); }
}
