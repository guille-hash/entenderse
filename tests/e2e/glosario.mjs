import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import glosario from '../../content/textos/glosario.json' with {type: 'json'};
import { comprobarReflujo, relacionContraste } from './accesibilidad.mjs';
import { leerSesion } from './tarjeta.mjs';

const carpeta = fileURLToPath(new URL('./capturas/X-306/', import.meta.url));

export async function probarGlosario(navegador, origen, tamano, tema, etapa) {
  const movil = tamano === 'movil';
  const pagina = await navegador.newPage({
    viewport: movil ? {width: 360, height: 800} : {width: 1366, height: 900},
    colorScheme: tema === 'claro' ? 'light' : 'dark', locale: 'es-ES',
    hasTouch: movil, isMobile: movil, reducedMotion: 'reduce',
  });
  const captura = async nombre => {
    await comprobarReflujo(pagina);
    if (!etapa) return;
    await mkdir(carpeta, {recursive: true});
    // En las fotos espera a que Chrome retire la marca transitoria del toque.
    if (movil) await new Promise(resolve => setTimeout(resolve, 350));
    await pagina.screenshot({path: join(carpeta, [etapa, nombre, tamano, tema].join('-') + '.jpg'),
      type: 'jpeg', fullPage: nombre === 'glosario', quality: 87, animations: 'disabled'});
  };
  try {
    await pagina.addInitScript(() => { Math.random = () => .75; });
    await pagina.goto(origen + '/#ejemplo');
    await expect(pagina.locator('.leyenda')).toBeVisible();
    await pagina.evaluate(() => document.fonts.ready);
    await captura('leyenda');
    if (etapa === 'antes') return;
    const inicial = await leerSesion(pagina);
    const activar = enlace => movil ? enlace.tap() : enlace.press('Enter');
    const dialogo = pagina.getByRole('dialog', {name: 'Glosario'});
    const cerrar = dialogo.getByRole('button', {name: 'Cerrar'});
    const peticiones = [];
    pagina.on('request', req => {
      if (req.url() !== origen + '/marca.svg' || req.method() !== 'GET') peticiones.push(req.url());
    });
    const consultar = async (palabra, imagen) => {
      const enlace = pagina.locator(`a[href="#glosario-${palabra}"]`);
      const url = pagina.url();
      await enlace.scrollIntoViewIfNeeded();
      const altura = await pagina.evaluate(() => scrollY);
      await activar(enlace);
      await expect(cerrar).toBeFocused();
      await expect(pagina.locator('html')).toHaveCSS('overflow-y', 'hidden');
      await expect(dialogo.locator('details[open] p')).toHaveAttribute('id', 'def-' + palabra);
      const ficha = glosario.textos.find(t => t.id === 'glosario.' + palabra);
      await expect(dialogo).toHaveAccessibleName('Glosario ' + await dialogo.locator('summary').first().innerText());
      await expect(dialogo).toHaveAccessibleDescription(ficha.es);
      const colores = await dialogo.evaluate(n => [
        getComputedStyle(n.querySelector('h2')).color, getComputedStyle(n).backgroundColor,
      ]);
      assert.ok(relacionContraste(...colores) >= 4.5);
      if (imagen) await captura(imagen);
      if (movil) await cerrar.tap();
      else await pagina.keyboard.press('Escape');
      await expect(dialogo).toHaveCount(0);
      await expect(enlace).toBeFocused();
      assert.equal(pagina.url(), url);
      assert.equal(await pagina.evaluate(() => scrollY), altura);
    };
    await consultar('margen', 'margen');
    await consultar('posicion');
    await pagina.locator('a[href="#comparacion-ejemplo"]').click();
    await consultar('cobertura', 'cobertura');
    await expect(pagina.locator('.fuentes-propuesta')).toHaveCount(0);
    await pagina.locator('#ver-D').click();
    await pagina.locator('#sigla-D').click();
    await consultar('cobertura');
    await expect(pagina.locator('.fuentes-propuesta')).toHaveCount(1);
    await pagina.locator('#abrir-ficha-D').click();
    await consultar('pendiente-de-validacion');
    await pagina.context().setOffline(true);
    await pagina.evaluate(() => { location.hash = 'caso-1'; });
    await pagina.locator('[value="libre"]').check();
    const borrador = pagina.getByRole('textbox');
    await borrador.fill('Abriría también los sábados.');
    await pagina.getByRole('checkbox').first().check();
    const enlace = pagina.getByRole('link', {name: 'Glosario'});
    await activar(enlace);
    await expect(cerrar).toBeFocused();
    await pagina.keyboard.press('Tab');
    await expect(dialogo.locator('summary').first()).toBeFocused();
    await pagina.keyboard.press('Space');
    await expect(dialogo.locator('#def-caso')).toBeVisible();
    await pagina.keyboard.press('Escape');
    await expect(enlace).toBeFocused();
    await expect(borrador).toHaveValue('Abriría también los sábados.');
    await expect(pagina.getByRole('checkbox').first()).toBeChecked();
    assert.deepEqual(await leerSesion(pagina), inicial);
    await pagina.context().setOffline(false);
    await expect(pagina.locator('#estado-conexion')).toBeEmpty();
    await pagina.evaluate(() => { location.hash = 'glosario'; });
    await expect(pagina.locator('#titulo')).toHaveText('Glosario');
    await pagina.locator('summary').first().click();
    await captura('glosario');
    const definiciones = glosario.textos.filter(t => t.tipo === 'glosario');
    const visibles = await pagina.locator('.definiciones details').evaluateAll(filas =>
      filas.map(fila => {
        fila.open = true;
        return [fila.querySelector('p').id.slice(4), fila.querySelector('p').textContent];
      }));
    assert.deepEqual(visibles.sort(), definiciones.map(t => [t.id.split('.')[1], t.es]).sort());
    if (movil) {
      await pagina.setViewportSize({width: 320, height: 740});
      await pagina.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      await comprobarReflujo(pagina);
      await pagina.evaluate(() => { location.hash = 'ejemplo'; });
      await pagina.locator('[href="#glosario-margen"]').tap();
      await expect(cerrar).toBeVisible();
      await dialogo.locator('summary').last().press('Enter');
      await expect(dialogo.locator('#def-pendiente-de-validacion')).toBeVisible();
      assert.ok(await dialogo.evaluate(d => [d, d.querySelector('.definiciones')].every(n => n.scrollWidth <= n.clientWidth + 1)));
      await cerrar.tap();
    }
    assert.deepEqual(peticiones, []);
    await pagina.goto(origen + '/?lang=gl#glosario-polo');
    await expect(pagina.locator('main details[open] p')).toHaveAttribute('id', 'def-polo');
    if (!movil) {
      await pagina.evaluate(() => { location.hash = 'ejemplo'; });
      const [otra] = await Promise.all([
        pagina.context().waitForEvent('page'),
        pagina.locator('[href="#glosario-margen"]').click({modifiers: ['ControlOrMeta']}),
      ]);
      try {
        await expect(otra.locator('main details[open] p')).toHaveAttribute('id', 'def-margen');
        await expect(otra).toHaveURL(/lang=gl#glosario-margen$/);
        await expect(dialogo).toHaveCount(0);
      } finally { await otra.close(); }
    }
    await pagina.evaluate(() => { location.hash = 'glosario-inexistente'; });
    await expect(pagina.locator('main.caso-app #titulo')).toBeVisible();
  } finally { await pagina.close(); }
}
