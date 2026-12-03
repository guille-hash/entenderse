import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { comprobarAnchoSelector, comprobarReflujo } from './accesibilidad.mjs';

const carpeta = new URL('./capturas/X-303/', import.meta.url);

// Opción inventada de longitud parecida a las del borrador de España.
// La razón y el coste se deben leer completos y ambos deben activar el radio.
export async function probarOpcionLarga(navegador, origen, etapa) {
  if (etapa) await mkdir(carpeta, {recursive: true});
  const decision = 'Abrir la biblioteca a las siete y cerrar a las tres.';
  const motivos = 'Así puedes ir a leer antes de entrar a trabajar. Aunque quien sale de clase por la tarde encontrará la biblioteca cerrada.';
  for (const [tema, colorScheme] of [['claro','light'], ['oscuro','dark']]) {
    const pagina = await navegador.newPage({colorScheme, locale: 'es', reducedMotion: 'reduce'});
    try {
      await pagina.goto(origen + '/#caso-1');
      const opcion = pagina.locator('.opcion:has([value="CA-001-a"])');
      const radio = opcion.getByRole('radio');
      await opcion.evaluate((fila, {decision, motivos}) => {
        fila.querySelector('strong').textContent = decision;
        fila.querySelector('small').textContent = motivos;
        document.documentElement.style.fontSize = '200%';
      }, {decision, motivos});
      await pagina.evaluate(() => document.fonts.ready);
      for (const [tamano, width] of [['movil',320], ['escritorio',480]]) {
        await pagina.setViewportSize({width, height:740});
        if (etapa) await opcion.screenshot({path: fileURLToPath(new URL(`${etapa}-opcion-${tamano}-${tema}.png`, carpeta))});
        if (etapa === 'antes') continue;
        await comprobarReflujo(pagina);
        await expect(radio).toHaveAccessibleName(decision + ' ' + motivos);
        const caja = await opcion.boundingBox();
        const texto = await opcion.locator('small').boundingBox();
        const control = await radio.boundingBox();
        assert.ok(caja.height <= 740, 'La decisión, la razón y el coste caben en una pantalla');
        assert.ok(texto.x <= control.x + 1 && texto.y > control.y + control.height);
      }
      await opcion.locator('small').click();
      await expect(radio).toBeChecked();
    } finally { await pagina.close(); }
  }
}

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
