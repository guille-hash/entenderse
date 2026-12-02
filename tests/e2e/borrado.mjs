import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { leerSesion } from './tarjeta.mjs';

const carpeta = fileURLToPath(new URL('./capturas/X-211/', import.meta.url));
const palabras = 'Abrir la biblioteca dos tardes.';

async function borrarBaseDelEjemplo(pagina) {
  await pagina.evaluate(() => new Promise((resolve, reject) => {
    const solicitud = indexedDB.deleteDatabase('entenderse-ejemplo');
    solicitud.onsuccess = () => resolve();
    solicitud.onerror = () => reject(solicitud.error);
    solicitud.onblocked = () => reject(new Error('La base de prueba sigue abierta'));
  }));
  assert.deepEqual(await pagina.evaluate(() => indexedDB.databases()), []);
}

async function guardarPalabras(pagina) {
  await pagina.getByRole('radio', { name: 'Lo diría de otra forma' }).check();
  await pagina.getByRole('textbox').fill(palabras);
  await pagina.locator('[name="parecida"][value="CA-001-a"]').check();
  await pagina.getByRole('button', { name: 'Continuar', exact: true }).click();
  await expect(pagina.getByRole('heading', { level: 1 })).toHaveText('¿Qué turno pedirías para el equipo?');
}

export async function probarBorradoDelNavegador(navegador, origen, tamano, tema, capturar) {
  const movil = tamano === 'movil';
  const pagina = await navegador.newPage({
    viewport: movil ? { width: 360, height: 800 } : { width: 1366, height: 900 },
    isMobile: movil, hasTouch: movil, colorScheme: tema === 'claro' ? 'light' : 'dark',
    locale: 'es', reducedMotion: 'reduce',
  });
  async function captura(nombre, inicio) {
    if (!capturar) return;
    await mkdir(carpeta, { recursive: true });
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.locator(inicio).evaluate(nodo => nodo.scrollIntoView());
    await pagina.screenshot({ path: join(carpeta, [nombre, tamano, tema].join('-') + '.jpg'),
      type: 'jpeg', quality: 87, animations: 'disabled' });
  }
  try {
    if (capturar) await pagina.addInitScript(() => { Math.random = () => .75; });
    await pagina.goto(origen + '/#caso-1');
    await guardarPalabras(pagina);
    await pagina.locator('[name="eleccion"][value="CA-002-d"]').check();
    await pagina.context().setOffline(true);
    await borrarBaseDelEjemplo(pagina);
    await pagina.getByRole('button', { name: 'Ver mi mapa', exact: true }).click();
    const horarios = pagina.locator('[data-eje="D01"]');
    await expect(horarios.getByText('1 respuesta', { exact: true })).toBeVisible();
    await expect(horarios.locator('circle')).toHaveCount(0);
    await captura('despues', '.apertura-mapa');

    await pagina.context().setOffline(false);
    await pagina.reload();
    await expect(horarios.getByText('1 respuesta', { exact: true })).toBeVisible();
    const registro = (await leerSesion(pagina)).registro;
    assert.deepEqual(registro.respuestas.map(r => [r.casoId, r.tipo, r.opcionId]), [['CA-002', 'opcion', 'CA-002-d']]);
    await pagina.getByRole('link', { name: 'Volver a los casos de la biblioteca' }).click();
    await expect(pagina.getByRole('radio', { checked: true })).toHaveCount(0);
    await expect(pagina.locator('textarea')).toHaveValue('');

    // Esta vez «Continuar» se pulsa sobre una respuesta que la propia tarjeta había recuperado.
    await guardarPalabras(pagina);
    await pagina.getByRole('link', { name: 'Volver al caso anterior' }).click();
    await expect(pagina.getByRole('textbox')).toHaveValue(palabras);
    await borrarBaseDelEjemplo(pagina);
    await pagina.getByRole('button', { name: 'Continuar', exact: true }).click();
    const aviso = pagina.getByText('La respuesta guardada ha cambiado.', { exact: false });
    await expect(aviso).toBeFocused();
    await expect(pagina.getByRole('radio', { checked: true })).toHaveCount(0);
    await expect(pagina.locator('textarea')).toHaveValue('');
    assert.deepEqual((await leerSesion(pagina)).registro.respuestas, []);
    await captura('aviso', '.columna-caso');
    await pagina.keyboard.press('Tab');
    await expect(pagina.getByRole('radio').first()).toBeFocused();
    await pagina.keyboard.press('ArrowLeft');
    await expect(pagina.getByRole('radio', { name: 'No lo tengo claro' })).toBeChecked();
    await expect(aviso).toBeHidden();
    await pagina.keyboard.press('Tab');
    await expect(pagina.getByRole('button', { name: 'Continuar', exact: true })).toBeFocused();
    await pagina.keyboard.press('Enter');
    await expect(pagina.getByRole('heading', { level: 1 })).toHaveText('¿Qué turno pedirías para el equipo?');
    assert.deepEqual((await leerSesion(pagina)).registro.respuestas.map(r => [r.casoId, r.tipo]), [['CA-001', 'no-claro']]);
  } finally { await pagina.close(); }
}
