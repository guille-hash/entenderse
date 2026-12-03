import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { comprobarAnchoSelector, comprobarReflujo } from './accesibilidad.mjs';

const carpeta = new URL('./capturas/X-303/', import.meta.url);

// Aquí se amplía el texto sin cambiar los puntos de corte de @media.
// lectura-ampliada.mjs prueba por separado el tamaño predeterminado del navegador.
export async function probarReflujoIntermedio(navegador, origen, etapa) {
  if (etapa) await mkdir(carpeta, {recursive: true});
  for (const [tema, colorScheme] of [['claro','light'], ['oscuro','dark']]) {
    const pagina = await navegador.newPage({colorScheme, locale:'es-ES', reducedMotion:'reduce'});
    const captura = async nombre => {
      if (!etapa) return;
      await pagina.screenshot({path:fileURLToPath(new URL(`${etapa}-${nombre}-${tema}.jpg`, carpeta)),
        quality:87, type:'jpeg', animations:'disabled'});
    };
    try {
      await pagina.addInitScript(() => { Math.random = () => .75; });
      await pagina.goto(origen + '/?lang=ca#ejemplo');
      await pagina.locator('.lectura summary').press('Enter');
      const tabla = pagina.getByRole('table');
      await expect(tabla).toBeVisible();
      await pagina.evaluate(() => document.fonts.ready);
      for (const [base, espaciado] of [[100,true], [150,false], [200,false], [200,true]]) {
        await pagina.evaluate(([base, espaciado]) => {
          const hoja = new CSSStyleSheet();
          hoja.replaceSync('html {font-size:' + base + '%}' + (espaciado ?
            '* {line-height:1.5 !important; letter-spacing:.12em !important; word-spacing:.16em !important} p {margin-block-end:2em !important}' : ''));
          document.adoptedStyleSheets = [hoja];
        }, [base, espaciado]);
        for (const width of [320, 321, 360, 576, 577, 737, 920, 1366]) {
          await pagina.setViewportSize({width, height:740});
          if (etapa && base === 200 && !espaciado) {
            if (width === 577) {
              await pagina.evaluate(() => window.scrollTo(0, 0));
              await captura('cabecera-escritorio');
            }
            if (width === 360) {
              await tabla.evaluate(t => window.scrollTo(0, t.getBoundingClientRect().top + scrollY - 12));
              await captura('tabla-movil');
            }
          }
          if (etapa === 'antes') continue;
          await comprobarReflujo(pagina);
          await expect(tabla.getByRole('columnheader')).toHaveCount(3);
          for (const id of ['idioma', 'tema']) {
            await comprobarAnchoSelector(pagina.locator('#' + id), `${id} a ${width} px con letra al ${base} %`);
          }
          // Un control puede caber y, aun así, ocultar el texto del de al lado.
          const solapes = await pagina.locator('.marca, .preferencias label > *').evaluateAll(nodos => {
            const cajas = nodos.map(n => n.getBoundingClientRect());
            return cajas.some((a, i) => cajas.slice(i+1).some(b =>
              a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top));
          });
          assert.equal(solapes, false, `Cabecera a ${width} px con letra al ${base} %`);
        }
      }
      await pagina.evaluate(() => { document.adoptedStyleSheets = []; });
      for (const [tamano, width, height] of [['movil',320,256], ['escritorio',1100,320]]) {
        await pagina.setViewportSize({width, height});
        await pagina.locator('.marca').press('Enter');
        await pagina.locator('#ir-largo').press('Enter');
        const titulo = pagina.locator('#titulo');
        await expect(pagina.locator('.escena')).toBeVisible();
        await expect(titulo).toBeFocused();
        await captura('caso-' + tamano);
        if (etapa === 'antes') continue;
        await expect(titulo).toBeInViewport();
        await expect(pagina.locator('.escena')).toBeInViewport({ratio: 1});
        const contexto = await pagina.locator('.metadatos, .escena').allInnerTexts();
        await expect(titulo).toHaveAccessibleDescription(contexto.join(' ').replace(/\s+/g, ' ').trim());
        await pagina.keyboard.press('Tab');
        await expect(pagina.getByRole('radio').first()).toBeFocused();
        await pagina.locator('.salto').press('Enter');
        await expect(titulo).toBeFocused();
        await expect(pagina.locator('.escena')).toBeInViewport({ratio: 1});
      }
    } finally { await pagina.close(); }
  }
}
