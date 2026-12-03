import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { comprobarReflujo, relacionContraste } from './accesibilidad.mjs';

const carpeta = new URL('./capturas/X-303/', import.meta.url);

export async function probarProgreso(navegador, origen, etapa) {
  if (etapa) await mkdir(carpeta, {recursive: true});
  for (const [tema, colorScheme] of [['claro','light'], ['oscuro','dark']]) {
    const pagina = await navegador.newPage({colorScheme, locale: 'es', reducedMotion: 'reduce'});
    try {
      await pagina.goto(origen + '/#pueblo-4');
      const paso = pagina.locator('#paso');
      await expect(paso.locator('i.activo')).toHaveCount(4);
      await expect(paso.locator('i')).toHaveCount(9);
      await expect(paso.locator('.progreso')).toHaveAttribute('aria-hidden', 'true');
      await pagina.evaluate(() => document.fonts.ready);
      for (const [actual, total] of [[4,9], [1,20], [16,32], [30,60], [59,60]]) {
        // Solo simulamos la longitud del indicador. Seguimos en el pueblo ficticio.
        if (total !== 9) await paso.evaluate((nodo, [actual, total]) => {
          const barra = nodo.querySelector('.progreso');
          while (barra.childElementCount < total) barra.append(barra.lastElementChild.cloneNode());
          Array.from(barra.children).forEach((i, n) => i.classList.toggle('activo', n < actual));
          nodo.querySelector('span').textContent = `Caso ${actual} de ${total}`;
        }, [actual, total]);
        await expect(pagina.locator('h1')).toHaveAccessibleDescription(new RegExp(`^Caso ${actual} de ${total} `));
        for (const [tamano, width] of [['movil',320], ['escritorio',1366]]) {
          await pagina.setViewportSize({width, height: 800});
          for (const forcedColors of ['none','active']) {
            await pagina.emulateMedia({forcedColors, colorScheme});
            for (const zoom of [100,200]) {
              const {fondo, tinta, ancho, hueco, fraccion} = await paso.evaluate((nodo, zoom) => {
                document.documentElement.style.fontSize = zoom + '%';
                const barra = nodo.querySelector('.progreso');
                const activo = barra.firstElementChild;
                const pendiente = barra.querySelector('i:not(.activo)');
                const inicio = activo.getBoundingClientRect().left;
                const cambio = pendiente.getBoundingClientRect().left;
                const final = barra.lastElementChild.getBoundingClientRect().right;
                const estilo = getComputedStyle(pendiente);
                return {
                  fondo: getComputedStyle(document.body).backgroundColor,
                  tinta: getComputedStyle(activo).backgroundColor,
                  ancho: pendiente.clientWidth, hueco: estilo.borderLeftWidth,
                  fraccion: (cambio - inicio) / (final - inicio),
                };
              }, zoom);
              if (etapa && zoom === 100 && ((total === 9 && forcedColors === 'active') || (actual === 30 && forcedColors === 'none'))) {
                const nombre = `${etapa}-paso-${total}-${tamano}-${tema}.png`;
                await pagina.locator('.pregunta-caso').screenshot({path: fileURLToPath(new URL(nombre, carpeta))});
              }
              if (etapa === 'antes') continue;
              await comprobarReflujo(pagina);
              assert.ok(relacionContraste(fondo, tinta) >= 3, 'Se distingue la parte marcada del fondo');
              assert.ok(ancho >= 3, 'Quedan al menos tres píxeles por paso sin contar los bordes');
              if (total > 9) {
                assert.equal(hueco, '0px');
                assert.ok(Math.abs(fraccion - actual / total) < .005, 'La barra representa el paso actual');
              }
            }
          }
        }
      }
    } finally { await pagina.close(); }
  }
}
