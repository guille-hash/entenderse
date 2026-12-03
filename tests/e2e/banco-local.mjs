import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import muestra from '../../data/ejemplo/registro.json' with { type: 'json' };
import { comprobarReflujo } from './accesibilidad.mjs';
import { guardarSesionDePrueba } from './registro.mjs';
import { leerSesion } from './tarjeta.mjs';
import { descargar } from './tus-datos.mjs';

const carpeta = fileURLToPath(new URL('./capturas/X-229/', import.meta.url));

export async function probarBancoLocal(navegador, origen, tamano, tema, capturar) {
  const movil = tamano === 'movil';
  const contexto = await navegador.newContext({
    viewport: movil ? {width: 360, height: 800} : {width: 1366, height: 900},
    colorScheme: tema === 'claro' ? 'light' : 'dark', locale: 'es', reducedMotion: 'reduce',
    hasTouch: movil, isMobile: movil,
  });
  const caso = await contexto.newPage();
  const datos = await contexto.newPage();
  const errores = [];
  for (const p of [caso, datos]) p.on('pageerror', e => errores.push(e.message));
  try {
    await caso.goto(origen + '/#caso-1');
    await caso.locator('input[value="CA-001-a"][type="radio"]').check();
    const inicial = await leerSesion(caso);
    await datos.goto(origen + '/#datos');
    await datos.locator('#borrar-todo').click();
    await expect(datos.getByRole('dialog')).toBeVisible();

    // Misma cabecera antigua, once respuestas con los mismos números.
    // Se sustituye el registro DESPUÉS de abrir el diálogo y el caso.
    const ajena = { ...inicial, registro: structuredClone(muestra) };
    ajena.registro.meta.datosDeEjemplo = false;
    await guardarSesionDePrueba(datos, ajena);
    await datos.locator('#confirmar-datos').click();
    await expect(datos.locator('#error-copia')).not.toBeEmpty();
    await expect(datos.locator('#cancelar-datos')).toBeFocused();
    await caso.getByRole('button', {name: 'Continuar', exact: true}).click();
    await expect(caso.locator('#fallo-guardado')).toBeVisible();
    await caso.locator('#usar-temporal').click();
    await expect(caso.locator('#estado-conexion')).toContainText('Los dejamos intactos');
    assert.deepEqual(await leerSesion(caso), ajena);

    await datos.reload();
    await expect(datos.locator('#estado-conexion')).toContainText('Los dejamos intactos');
    await expect(datos.locator('#borrar-todo, #abrir-copia')).toHaveCount(0);
    await expect(datos.locator('#descargar-copia')).toBeVisible();
    await datos.evaluate(() => document.fonts.ready);
    await comprobarReflujo(datos);
    if (capturar) {
      await mkdir(carpeta, {recursive: true});
      await datos.screenshot({path: join(carpeta, `registro-${tamano}-${tema}.jpg`), type: 'jpeg',
        quality: 87, fullPage: true, animations: 'disabled'});
    }
    await datos.getByRole('link', {name: 'Ver mi mapa'}).click();
    await expect(datos.locator('#titulo')).toHaveText('Tu mapa');
    await expect(datos.locator('.ejes .marca-punto')).toHaveCount(0);
    assert.deepEqual(await leerSesion(datos), ajena);
    assert.deepEqual(await datos.evaluate(async () => (await indexedDB.databases()).map(b => b.name)),
      ['entenderse-ejemplo']);

    // Una notificación en el canal reservado a España no borra la respuesta temporal.
    await caso.evaluate(() => new Promise(resolve => {
      const canal = new BroadcastChannel('entenderse-espana');
      const testigo = new BroadcastChannel(canal.name);
      testigo.onmessage = () => { testigo.close(); canal.close(); resolve(); };
      canal.postMessage('borrado');
    }));
    await caso.evaluate(() => { location.hash = 'caso-1'; });
    await expect(caso.locator('input[value="CA-001-a"][type="radio"]')).toBeChecked();
    await caso.getByRole('link', {name: 'Tus datos'}).click();
    const copia = JSON.parse((await descargar(caso, false)).toString());
    assert.equal(copia.registro.meta.datosDeEjemplo, true);
    assert.deepEqual(copia.registro.respuestas.map(r => r.opcionId), ['CA-001-a']);
    assert.deepEqual(await leerSesion(caso), ajena);
    delete ajena.registro.meta.datosDeEjemplo;
    await guardarSesionDePrueba(datos, ajena);
    await datos.reload();
    await expect(datos.locator('#estado-conexion')).toContainText('Los dejamos intactos');
    assert.deepEqual(await leerSesion(datos, false), ajena);
    await guardarSesionDePrueba(datos, inicial);
    await datos.reload();
    await expect(datos.locator('#titulo')).toHaveText('Tu mapa');
    await expect(datos.locator('#estado-conexion')).toBeEmpty();
    assert.deepEqual(await leerSesion(datos), inicial);
    assert.deepEqual(errores, []);
  } finally { await contexto.close(); }
}
