import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { comprobarReflujo } from './accesibilidad.mjs';

const carpeta = fileURLToPath(new URL('./capturas/X-209/', import.meta.url));

async function ajustarLetra(pagina, base) {
  const cdp = await pagina.context().newCDPSession(pagina);
  await cdp.send('Page.setFontSizes', {fontSizes: {standard: base}});
}

async function abrir(pagina, origen, ruta, titulo) {
  await pagina.goto(origen + '/#' + ruta);
  await expect(pagina.getByRole('heading', {level: 1})).toHaveText(titulo);
  await pagina.evaluate(() => document.fonts.ready);
}

async function comprobarLineas(pagina) {
  await comprobarReflujo(pagina);
  // El documento puede caber aunque una línea quede recortada en el borde de la ventana.
  const textos = 'main h1, .recorridos span, .inicio-perfil span, .ficha b, .horario span, .escena, .opcion strong, .opcion small, #limite-texto, .parecidas label span, .eje .polos > span, .lectura tbody th, .lectura td, #aviso-turno, .otra-perspectiva summary, .otra-perspectiva li';
  const lineasFuera = await pagina.locator(textos).evaluateAll(nodos => {
    const ancho = document.documentElement.clientWidth;
    return nodos.filter(n => {
      const rango = document.createRange();
      rango.selectNodeContents(n);
      return [...rango.getClientRects()].some(r => r.width > 0 && (r.left < -1 || r.right > ancho + 1));
    }).map(n => n.textContent);
  });
  assert.deepEqual(lineasFuera, [], 'Líneas fuera de la ventana en ' + pagina.url());
}

export async function capturarLecturaAmpliada(navegador, origen, etapa = 'despues') {
  await mkdir(carpeta, {recursive: true});
  for (const [tamano, width, height] of [['movil', 320, 740], ['escritorio', 1366, 900]]) {
    for (const [tema, colorScheme] of [['claro', 'light'], ['oscuro', 'dark']]) {
      const pagina = await navegador.newPage({viewport: {width, height}, colorScheme, reducedMotion: 'reduce', locale: 'es'});
      try {
        await ajustarLetra(pagina, 32);
        await pagina.addInitScript(() => { Math.random = () => .75; });
        const capturar = async (nombre, selector) => {
          await pagina.locator(selector).evaluate(nodo => window.scrollTo(0, window.scrollY + nodo.getBoundingClientRect().top - 12));
          await pagina.screenshot({path: join(carpeta, [etapa, nombre, tamano, tema].join('-') + '.jpg'),
            animations: 'disabled', type: 'jpeg', quality: 87});
        };
        await abrir(pagina, origen, 'inicio', 'Pueblo de ejemplo');
        await capturar('portada', tamano === 'movil' ? '.lamina' : '.apertura');
        await abrir(pagina, origen, 'plaza-1', '¿Qué responderías?');
        await capturar('caso', '#titulo');
        await abrir(pagina, origen, 'ejemplo', 'El mapa de una persona ficticia');
        await pagina.locator('summary').click();
        await capturar('tabla', 'table');
      } finally { await pagina.close(); }
    }
  }
}

export async function probarLecturaAmpliada(navegador, origen) {
  // El espaciado se prueba por sí solo y también junto a la preferencia del navegador.
  for (const [width, base, espaciado] of [[320, 16, true], [360, 24, false], [320, 32, false], [360, 32, true], [1366, 32, true]]) {
    const pagina = await navegador.newPage({viewport: {width, height: 800}, reducedMotion: 'reduce'});
    try {
      await ajustarLetra(pagina, base);
      if (espaciado) {
        await pagina.addInitScript(() => {
          const hoja = new CSSStyleSheet();
          hoja.replaceSync('* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important } p { margin-block-end: 2em !important }');
          document.adoptedStyleSheets = [...document.adoptedStyleSheets, hoja];
        });
      }
      await abrir(pagina, origen, 'inicio', 'Pueblo de ejemplo');
      await expect(pagina.locator('html')).toHaveCSS('font-size', base + 'px');
      if (espaciado) {
        const separacion = await pagina.locator('h1').evaluate(n => parseFloat(getComputedStyle(n).letterSpacing) / parseFloat(getComputedStyle(n).fontSize));
        assert.ok(Math.abs(separacion - .12) < .001);
      }
      await comprobarLineas(pagina);
      await pagina.getByRole('link', {name: 'Tu situación'}).click();
      await comprobarLineas(pagina);
      await pagina.getByRole('link', {name: 'Saltar este paso'}).click();
      await pagina.getByRole('radio', {name: 'Lo diría de otra forma'}).check();
      await pagina.getByRole('textbox').fill('Abrir dos tardes.');
      await pagina.getByRole('checkbox').first().check();
      await comprobarLineas(pagina);
      await pagina.getByRole('button', {name: 'Continuar', exact: true}).click();
      await expect(pagina.getByRole('heading', {level: 1})).toHaveText('¿Qué turno pedirías para el equipo?');
      await pagina.locator('.otra-perspectiva summary').press('Enter');
      await comprobarLineas(pagina);
      await pagina.getByRole('button', {name: 'Saltar', exact: true}).click();
      await expect(pagina.getByRole('heading', {level: 1})).toHaveText('Tu mapa');
      await comprobarLineas(pagina);
      await pagina.getByRole('link', {name: 'Responder los casos de la plaza'}).click();
      await expect(pagina.getByRole('heading', {level: 1})).toHaveText('¿Qué responderías?');
      await comprobarLineas(pagina);
      await pagina.getByRole('button', {name: 'Saltar', exact: true}).click();
      await expect(pagina.getByRole('heading', {level: 1})).toHaveText('¿Qué decidirías?');
      await comprobarLineas(pagina);
      await abrir(pagina, origen, 'ejemplo', 'El mapa de una persona ficticia');
      await pagina.locator('summary').focus();
      await pagina.keyboard.press('Enter');
      const tabla = pagina.getByRole('table', {name: 'Perfil por ejes'});
      await expect(tabla.getByRole('columnheader')).toHaveText(['Eje y polos', 'Posición', 'Margen']);
      const sonido = tabla.getByRole('row', {name: /Sonido/});
      await expect(sonido.getByRole('rowheader')).toContainText('Plazas con música / Plazas tranquilas');
      const valores = sonido.getByRole('cell');
      await expect(valores.nth(0)).toHaveAccessibleName(/^41,7\s*%$/);
      await expect(valores.nth(1)).toHaveAccessibleName(/^25\s*% – 58,3\s*%$/);
      if (width / base <= 20) {
        await expect(valores.nth(0).getByText('Posición')).toBeVisible();
        await expect(valores.nth(1).getByText('Margen')).toBeVisible();
      }
      await expect(tabla.getByRole('row', {name: /Fiestas/})).toContainText('Faltan respuestas');
      await comprobarLineas(pagina);
    } finally { await pagina.close(); }
  }
}
