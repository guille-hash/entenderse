import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { comprobarReflujo } from './accesibilidad.mjs';
import { leerSesion } from './tarjeta.mjs';

const carpeta = fileURLToPath(new URL('./capturas/X-311/', import.meta.url));

// Con dos respuestas de igual peso las medias posibles son a, (a+b)/2 y b.
// En estos 2.000 sorteos los extremos abarcan el intervalo. Incluye cada par
// intercambiado y su reflejo para detectar un dibujo que invierta un solo polo.
async function comprobarPares(pagina) {
  const lecturas = await pagina.locator('.ejemplo-metodo').evaluate(panel => {
    const [primero, segundo] = panel.querySelectorAll('input');
    const lecturas = [];
    for (const a of [0, 25, 50, 75, 100]) for (const b of [0, 25, 50, 75, 100]) {
      primero.value = a;
      segundo.value = b;
      segundo.dispatchEvent(new Event('input'));
      const marca = panel.querySelector('circle');
      const banda = panel.querySelector('.franja');
      const raya = panel.querySelector('.extremo');
      const valores = [...panel.querySelectorAll('td')].map(c => c.textContent.replaceAll('\u00a0', ' '));
      lecturas.push([a, b, marca.getAttribute('cx'), banda?.getAttribute('x') ?? raya.getAttribute('x1'),
        banda?.getAttribute('width') ?? '0%', ...valores]);
    }
    return lecturas;
  });
  for (const [a, b, ...lectura] of lecturas) {
    const punto = (a + b) / 2;
    assert.deepEqual(lectura, [punto + '%', Math.min(a, b) + '%', Math.abs(a - b) + '%',
      punto.toLocaleString('es') + ' %', Math.min(a, b) + ' % – ' + Math.max(a, b) + ' %']);
  }
}

export async function probarMetodo(navegador, origen, tamano, tema, etapa) {
  const movil = tamano === 'movil';
  const pagina = await navegador.newPage({
    viewport: movil ? {width: 360, height: 800} : {width: 1366, height: 900}, locale: 'es-ES',
    colorScheme: tema === 'claro' ? 'light' : 'dark', hasTouch: movil, isMobile: movil, reducedMotion: 'reduce',
  });
  const captura = async (nombre, fullPage = false) => {
    await comprobarReflujo(pagina);
    if (!etapa) return;
    await mkdir(carpeta, {recursive: true});
    if (movil) await new Promise(resolve => setTimeout(resolve, 350));
    await pagina.screenshot({path: join(carpeta, [etapa, nombre, tamano, tema].join('-') + '.jpg'),
      type: 'jpeg', fullPage, quality: 87, animations: 'disabled'});
  };
  const activar = enlace => movil ? enlace.tap() : enlace.press('Enter');
  const ayuda = pagina.getByRole('link', {name: 'Cómo se calcula'});
  const dialogo = pagina.getByRole('dialog', {name: 'Cómo se calcula'});
  const primera = pagina.getByRole('slider', {name: 'Horario de la biblioteca'});
  const segunda = pagina.getByRole('slider', {name: 'Turno del equipo'});
  const tabla = pagina.getByRole('table', {name: 'Horarios', exact: true});
  const valores = tabla.getByRole('cell');
  try {
    await pagina.addInitScript(() => { Math.random = () => .75; });
    await pagina.goto(origen + '/#ejemplo');
    await expect(pagina.locator('.leyenda')).toBeVisible();
    await captura('mapa');
    if (etapa === 'antes') return;
    const inicial = await leerSesion(pagina);
    const peticiones = [];
    pagina.on('request', req => {
      if (req.url() !== origen + '/marca.svg' || req.method() !== 'GET') peticiones.push(req.url());
    });
    await ayuda.scrollIntoViewIfNeeded();
    const altura = await pagina.evaluate(() => scrollY);
    await activar(ayuda);
    await expect(dialogo.getByRole('button', {name: 'Cerrar'})).toBeFocused();
    await expect(primera).toHaveAccessibleDescription(/Abrir temprano.*Abrir tarde/);
    await expect(tabla.getByRole('rowheader')).toHaveText(['Posición', 'Margen']);
    await expect(valores).toHaveText(['50 %', '25 % – 75 %']);
    await captura('consulta');
    if (movil) {
      await primera.tap();
      await segunda.tap();
    } else {
      await pagina.keyboard.press('Tab');
      await expect(primera).toBeFocused();
      await primera.press('ArrowRight');
      await pagina.keyboard.press('Tab');
      await expect(segunda).toBeFocused();
      await segunda.press('ArrowLeft');
    }
    await expect(valores).toHaveText(['50 %', '50 % – 50 %']);
    await expect(segunda).toHaveAttribute('aria-valuetext', /50\s%/);
    await expect(dialogo.locator('#opciones-metodo li')).toHaveCount(4);
    await captura('iguales');
    await pagina.keyboard.press('Escape');
    await expect(dialogo).toHaveCount(0);
    await expect(ayuda).toBeFocused();
    assert.equal(await pagina.evaluate(() => scrollY), altura);
    await pagina.context().setOffline(true);
    await pagina.evaluate(() => { location.hash = 'caso-1'; });
    await pagina.locator('[value="libre"]').check();
    await pagina.getByRole('textbox').fill('Ejemplo privado');
    await pagina.getByRole('checkbox').first().check();
    await activar(ayuda);
    await expect(dialogo).not.toContainText('Ejemplo privado');
    await primera.press('End');
    await expect(valores.first()).toHaveText('87,5 %');
    await activar(dialogo.getByRole('button', {name: 'Cerrar'}));
    await expect(pagina.getByRole('textbox')).toHaveValue('Ejemplo privado');
    await expect(pagina.getByRole('checkbox').first()).toBeChecked();
    await expect(ayuda).toBeFocused();
    await pagina.context().setOffline(false);
    await expect(pagina.locator('#estado-conexion')).toBeEmpty();
    await pagina.evaluate(() => { location.hash = 'metodo'; });
    await expect(pagina.locator('#titulo')).toHaveText('Cómo se calcula');
    await comprobarPares(pagina);
    await primera.press('Home');
    await segunda.press('End');
    await pagina.locator('.pasos-metodo summary').nth(1).press('Enter');
    await expect(pagina.locator('#medias-metodo')).toContainText('la media es 50 %');
    await expect(valores).toHaveText(['50 %', '0 % – 100 %']);
    await captura('extremos', true);
    await pagina.locator('#idioma').selectOption('gl');
    await expect(valores).toHaveText(['50 %', '0 % – 100 %']);
    if (movil) {
      await pagina.setViewportSize({width: 320, height: 740});
      await pagina.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      await pagina.locator('details').evaluateAll(lista => lista.forEach(d => { d.open = true; }));
      await comprobarReflujo(pagina);
      await pagina.evaluate(() => { location.hash = 'mapa'; });
      await ayuda.tap();
      await segunda.press('End');
      await expect(valores).toHaveText(['62,5 %', '25 % – 100 %']);
      await expect(tabla.getByRole('rowheader')).toHaveText(['Posición', 'Margen']);
      assert.ok(await tabla.locator('tr').first().evaluate(fila =>
        [...fila.querySelectorAll('span')].every(s => s.getClientRects().length === 1)));
      await tabla.scrollIntoViewIfNeeded();
      await captura('ampliada');
      assert.ok(await dialogo.evaluate(d => [d, d.querySelector('.ejemplo-metodo')].every(n => n.scrollWidth <= n.clientWidth + 1)));
      await dialogo.getByRole('button', {name: 'Cerrar'}).tap();
    }
    assert.deepEqual(await leerSesion(pagina), inicial);
    assert.deepEqual(peticiones, []);
  } finally { await pagina.close(); }
}
