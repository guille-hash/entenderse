import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';

const capturas = fileURLToPath(new URL('./capturas/X-217/', import.meta.url));

export async function probarFocoInicial(navegador, origen, tamano, tema, etapa) {
  const movil = tamano === 'movil';
  const contexto = await navegador.newContext({
    viewport: movil ? {width: 360, height: 800} : {width: 1366, height: 900},
    colorScheme: tema === 'claro' ? 'light' : 'dark', reducedMotion: 'reduce', locale: 'es-ES',
    isMobile: movil, hasTouch: movil,
  });
  try {
    // Retiene solo la primera apertura, justo antes de que la aplicación pueda leer el registro.
    await contexto.addInitScript(() => {
      const abrir = IDBFactory.prototype.open;
      IDBFactory.prototype.open = function (...args) {
        const solicitud = abrir.apply(this, args);
        if (args[0] === 'entenderse-ejemplo') {
          IDBFactory.prototype.open = abrir;
          solicitud.addEventListener('success', evento => {
            evento.stopImmediatePropagation();
            window.continuarApertura = () => solicitud.onsuccess(evento);
          }, {once: true});
        }
        return solicitud;
      };
    });
    for (const activarAntes of [false, true]) {
      const pagina = await contexto.newPage();
      await pagina.goto(origen + '/#caso-1');
      await pagina.waitForFunction(() => typeof window.continuarApertura === 'function');
      const titulo = pagina.getByRole('heading', {level: 1});
      const salto = pagina.getByRole('link', {name: 'Ir al contenido', exact: true});
      await expect(titulo).toHaveText('Pueblo de ejemplo · Entenderse');
      await pagina.keyboard.press('Tab');
      if (etapa && !activarAntes) {
        await mkdir(capturas, {recursive: true});
        await pagina.evaluate(() => document.fonts.ready);
        await pagina.screenshot({path: join(capturas, `${etapa}-${tamano}-${tema}.jpg`),
          clip: {x: 0, y: 0, width: pagina.viewportSize().width, height: 230}, type: 'jpeg', quality: 87});
      }
      await expect(salto).toBeFocused();
      if (activarAntes) {
        await pagina.keyboard.press('Enter');
        await expect(titulo).toBeFocused();
      }
      await pagina.evaluate(() => window.continuarApertura());
      await expect(titulo).toHaveText('¿Qué horario propondrías?');
      if (!activarAntes) {
        await expect(salto).toBeFocused();
        await pagina.keyboard.press('Enter');
      }
      await expect(titulo).toBeFocused();
      await expect(pagina).toHaveURL(origen + '/#caso-1');
      await pagina.close();
    }
  } finally { await contexto.close(); }
}
