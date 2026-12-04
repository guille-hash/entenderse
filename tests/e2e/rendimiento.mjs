// Ensayo local de X-303. Compila la web antes de ejecutarlo.
import { fileURLToPath } from 'node:url';
import { chromium, expect } from '@playwright/test';
import { preview } from 'vite';
import { prepararInformeFirme } from './respaldo.mjs';

const configFile = fileURLToPath(new URL('../../app/vite.config.mjs', import.meta.url));
const servidor = await preview({configFile, preview:{host:'127.0.0.1', port:0}});
const origen = 'http://127.0.0.1:' + servidor.httpServer.address().port;
const tareas = {
  'tarjeta-ejemplo': async p => {
    const [archivo] = await Promise.all([p.waitForEvent('download'), p.locator('#guardar-postal-texto').tap()]);
    expect(archivo.suggestedFilename()).toBe('entenderse-perfil.txt');
  },
  'comparacion-ejemplo': async p => {
    await p.locator('#ver-C').tap();
    await expect(p.locator('#sigla-C')).toBeFocused();
  },
  'mapa-D03': async p => {
    await p.locator('#abrir-CA-009').tap();
    await expect(p.getByRole('radio').first()).toBeVisible();
  },
  'ejemplo-D01': async p => {
    await p.locator('#abrir-desglose').tap();
    await expect(p.getByRole('cell').first()).toBeVisible();
  },
  glosario: async p => {
    await p.locator('summary').first().tap();
    await expect(p.locator('#def-caso')).toBeVisible();
  },
  metodo: async p => {
    await p.locator('#barra-apertura').tap();
    await expect(p.locator('#resultado-metodo circle')).toHaveAttribute('cx', '62.5%');
  },
  inicio: async p => {
    await p.locator('#ir-corto').tap();
    const opcion = p.getByRole('radio').first();
    await opcion.tap();
    await expect(opcion).toBeChecked();
  },
  ejemplo: async p => {
    await p.locator('.lectura summary').tap();
    await expect(p.getByRole('table')).toBeVisible();
  },
  datos: async p => {
    await p.locator('#borrar-todo').tap();
    await expect(p.getByRole('dialog')).toBeVisible();
  },
  'informe-ejemplo': async p => {
    await p.locator('#comparar-informe').tap();
    await expect(p.locator('#ver-todas')).toBeVisible();
  },
  informe: async p => {
    await p.locator('#respaldo-D01').tap();
    await expect(p.getByRole('table', {name:/Horarios/})).toBeVisible();
  },
};

let navegador;
try {
  navegador = await chromium.launch({channel:process.env.ENTENDERSE_CANAL_CHROMIUM || undefined});
  console.log(`Chromium ${navegador.version()}, ${process.platform}, CPU ×4, 150 ms, 1,6 Mbit/s`);
  for (const [ruta, actuar] of Object.entries(tareas)) {
    const tiempos = [];
    for (let i = 0; i < 5; i++) {
      const p = await navegador.newPage({viewport:{width:360, height:800}, isMobile:true,
        hasTouch:true, locale:'es-ES', reducedMotion:'reduce', serviceWorkers:'block'});
      try {
        if (ruta === 'informe') {
          await p.goto(origen);
          await expect(p.locator('#ir-corto')).toBeVisible();
          await prepararInformeFirme(p);
          await p.goto('about:blank');
        }
        const cdp = await p.context().newCDPSession(p);
        await cdp.send('Network.enable');
        await cdp.send('Network.setCacheDisabled', {cacheDisabled:true});
        await cdp.send('Network.emulateNetworkConditions', {offline:false, latency:150,
          downloadThroughput:200000, uploadThroughput:93750, connectionType:'cellular4g'});
        await cdp.send('Emulation.setCPUThrottlingRate', {rate:4});
        await p.goto(origen + '/#' + ruta, {waitUntil:'commit'});
        await actuar(p);
        tiempos.push(await p.evaluate(() => Math.round(performance.now())));
      } finally { await p.close(); }
    }
    const mediana = [...tiempos].sort((a, b) => a - b)[2];
    console.log(`${ruta} · ${tiempos.join(', ')} ms · mediana ${mediana} ms`);
    if (mediana >= 2000) process.exitCode = 1;
  }
} finally {
  if (navegador) await navegador.close();
  await servidor.close();
}
