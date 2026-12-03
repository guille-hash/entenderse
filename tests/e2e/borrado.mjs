import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { leerSesion } from './tarjeta.mjs';

const carpeta = fileURLToPath(new URL('./capturas/X-211/', import.meta.url));
const palabras = 'Abrir la biblioteca dos tardes.';

export async function borrarBaseDelEjemplo(pagina, retenerConexion = false) {
  const huboBloqueo = await pagina.evaluate(async retener => {
    const nombre = 'entenderse-ejemplo';
    // Solo en la regresión. Esta conexión se suelta al recibir el aviso real de IndexedDB.
    const testigo = retener ? await new Promise((resolve, reject) => {
      const abrir = indexedDB.open(nombre);
      abrir.onsuccess = () => resolve(abrir.result);
      abrir.onerror = () => reject(abrir.error);
    }) : null;
    const solicitud = indexedDB.deleteDatabase(nombre);
    let bloqueada = false;
    let limite;
    try {
      await new Promise((resolve, reject) => {
        limite = setTimeout(() => reject(new Error('El borrado de IndexedDB no terminó en 5 s')), 5000);
        // Al navegar puede haber una lectura en curso. "blocked" deja el borrado pendiente.
        solicitud.onblocked = () => { bloqueada = true; testigo?.close(); };
        solicitud.onsuccess = () => resolve();
        solicitud.onerror = () => reject(solicitud.error);
      });
      return bloqueada;
    } finally {
      clearTimeout(limite);
      testigo?.close();
    }
  }, retenerConexion);
  if (retenerConexion) assert.equal(huboBloqueo, true);
  assert.deepEqual(await pagina.evaluate(() => indexedDB.databases()), []);
}

async function guardarPalabras(pagina, destino = '¿Qué turno pedirías para el equipo?') {
  await pagina.getByRole('radio', { name: 'Lo diría de otra forma' }).check();
  await pagina.getByRole('textbox').fill(palabras);
  await pagina.locator('[name="parecida"][value="CA-001-a"]').check();
  await pagina.getByRole('button', { name: 'Continuar', exact: true }).click();
  await expect(pagina.getByRole('heading', { level: 1 })).toHaveText(destino);
}

function opcionesDePagina(tamano, tema) {
  const movil = tamano === 'movil';
  return {
    viewport: movil ? { width: 360, height: 800 } : { width: 1366, height: 900 },
    isMobile: movil, hasTouch: movil, colorScheme: tema === 'claro' ? 'light' : 'dark',
    locale: 'es', reducedMotion: 'reduce',
  };
}

export async function probarBorradoDelNavegador(navegador, origen, tamano, tema, capturar) {
  const pagina = await navegador.newPage(opcionesDePagina(tamano, tema));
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
    await guardarPalabras(pagina, 'Tu mapa');
    assert.deepEqual((await leerSesion(pagina)).registro.respuestas[0], registro.respuestas[0]);
    await pagina.getByRole('link', { name: 'Volver a los casos de la biblioteca' }).click();
    await expect(pagina.getByRole('textbox')).toHaveValue(palabras);
    await borrarBaseDelEjemplo(pagina, tamano === 'movil' && tema === 'oscuro');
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

export async function probarBorradoConBorrador(navegador, origen, tamano, tema, etapa) {
  const contexto = await navegador.newContext(opcionesDePagina(tamano, tema));
  try {
    if (etapa) await contexto.addInitScript(() => { Math.random = () => .75; });
    const editora = await contexto.newPage();
    await editora.goto(origen + '/#caso-1');
    await guardarPalabras(editora);
    await editora.getByRole('link', { name: 'Volver al caso anterior' }).click();
    await expect(editora.getByRole('textbox')).toHaveValue(palabras);
    await editora.locator('[name="parecida"][value="CA-001-d"]').check();

    const mapa = await contexto.newPage();
    await mapa.goto(origen + '/#mapa');
    const horarios = mapa.locator('[data-eje="D01"]');
    await expect(horarios.getByText('1 respuesta', { exact: true })).toBeVisible();
    const lectora = await contexto.newPage();
    await lectora.goto(origen + '/#caso-1');
    await expect(lectora.getByRole('textbox')).toHaveValue(palabras);
    await contexto.setOffline(true);
    const devtools = await contexto.newCDPSession(lectora);
    await devtools.send('Storage.clearDataForOrigin', { origin: origen, storageTypes: 'indexeddb' });
    await devtools.detach();

    await lectora.evaluate(() => window.dispatchEvent(new Event('focus')));
    await expect(lectora.getByRole('radio', { checked: true })).toHaveCount(0);
    await expect(lectora.locator('textarea')).toHaveValue('');
    await mapa.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })));
    await expect(horarios.getByText('0 respuestas', { exact: true })).toBeVisible();
    await editora.locator('#idioma').selectOption('ca');
    const continuar = editora.getByRole('button', { name: 'Continuar', exact: true });
    await continuar.click();
    const aviso = editora.locator('#aviso-cambio');
    if (etapa === 'antes') {
      await expect(editora.locator('#titulo')).toHaveText('¿Qué turno pedirías para el equipo?');
      assert.equal((await leerSesion(editora)).registro.respuestas[0].texto, palabras);
      await expect(horarios.getByText('1 respuesta', { exact: true })).toBeVisible();
    } else {
      await expect(aviso).toBeFocused();
      await expect(aviso).toContainText('borrador');
      await expect(editora.getByRole('textbox')).toHaveValue(palabras);
      await expect(editora.getByRole('checkbox', { checked: true })).toHaveCount(2);
      assert.deepEqual((await leerSesion(editora)).registro.respuestas, []);
      await expect(horarios.getByText('0 respuestas', { exact: true })).toBeVisible();
    }

    if (etapa) {
      const destino = fileURLToPath(new URL('./capturas/X-213/', import.meta.url));
      await mkdir(destino, { recursive: true });
      await editora.evaluate(() => document.fonts.ready);
      await editora.locator('.columna-caso').evaluate(nodo => nodo.scrollIntoView());
      await editora.screenshot({ path: join(destino, [etapa, tamano, tema].join('-') + '.jpg'),
        fullPage: etapa === 'despues', type: 'jpeg', quality: 87, animations: 'disabled' });
    }
    if (etapa === 'antes') return;

    await editora.locator('#idioma').selectOption('es');
    await expect(aviso).toBeVisible();
    if (tamano === 'movil') await continuar.tap();
    else { await continuar.focus(); await editora.keyboard.press('Enter'); }
    await expect(editora.locator('#titulo')).toHaveText('¿Qué turno pedirías para el equipo?');
    await expect(lectora.getByRole('textbox')).toHaveValue(palabras);
    await expect(horarios.getByText('1 respuesta', { exact: true })).toBeVisible();
    await contexto.setOffline(false);
    await lectora.reload();
    await expect(lectora.getByRole('checkbox', { checked: true })).toHaveCount(2);
    const { respuestas } = (await leerSesion(lectora)).registro;
    assert.equal(respuestas.length, 1);
    assert.equal(respuestas[0].texto, palabras);
    assert.deepEqual([...respuestas[0].parecidaA].sort(), ['CA-001-a', 'CA-001-d']);
  } finally { await contexto.close(); }
}

export async function probarSaltarTrasBorrado(navegador, origen, tamano, tema, etapa) {
  for (const editar of [false, true]) {
    const pagina = await navegador.newPage(opcionesDePagina(tamano, tema));
    try {
      if (etapa) await pagina.addInitScript(() => { Math.random = () => .75; });
      await pagina.goto(origen + '/#caso-1');
      await guardarPalabras(pagina);
      await pagina.getByRole('link', {name: 'Volver al caso anterior'}).click();
      await expect(pagina.getByRole('textbox')).toHaveValue(palabras);
      if (editar) await pagina.getByRole('textbox').fill('Una tarde para el club de lectura.');
      await pagina.context().setOffline(true);
      await borrarBaseDelEjemplo(pagina);
      const saltar = pagina.getByRole('button', {name: 'Saltar'});
      if (tamano === 'movil') await saltar.tap();
      else { await saltar.focus(); await pagina.keyboard.press('Enter'); }

      if (etapa === 'antes') {
        await expect(pagina.locator('#aviso-cambio')).toBeFocused();
        assert.deepEqual((await leerSesion(pagina)).registro.respuestas, []);
      } else {
        await expect(pagina.locator('#titulo')).toHaveText('¿Qué turno pedirías para el equipo?');
        await expect(pagina.locator('#titulo')).toBeFocused();
        const {respuestas} = (await leerSesion(pagina)).registro;
        assert.equal(respuestas.length, 1);
        assert.equal(respuestas[0].casoId, 'CA-001');
        assert.equal(respuestas[0].tipo, 'saltar');
        assert.deepEqual(Object.keys(respuestas[0]).sort(), ['casoId', 'casoVersion', 'momento', 'tipo']);
      }
      if (editar && etapa) {
        const destino = fileURLToPath(new URL('./capturas/X-219/', import.meta.url));
        await mkdir(destino, {recursive: true});
        await pagina.evaluate(() => document.fonts.ready);
        await pagina.locator('.columna-caso').evaluate(nodo => nodo.scrollIntoView());
        await pagina.screenshot({path: join(destino, `${etapa}-${tamano}-${tema}.jpg`), type: 'jpeg', quality: 87});
      }
    } finally { await pagina.close(); }
  }
}

export async function probarSaltoConRespuestaNueva(navegador, origen) {
  const contexto = await navegador.newContext({locale: 'es'});
  try {
    const editora = await contexto.newPage();
    await editora.goto(origen + '/#caso-1');
    await guardarPalabras(editora);
    await editora.getByRole('link', {name: 'Volver al caso anterior'}).click();
    await editora.getByRole('textbox').fill('Mi borrador de horarios.');
    const otra = await contexto.newPage();
    await otra.goto(origen + '/#caso-1');
    await otra.locator('[name="eleccion"][value="CA-001-d"]').check();
    await otra.getByRole('button', {name: 'Continuar'}).click();
    await expect(otra.locator('#titulo')).toHaveText('¿Qué turno pedirías para el equipo?');
    const guardada = (await leerSesion(otra)).registro.respuestas;

    await editora.getByRole('button', {name: 'Saltar'}).click();
    const aviso = editora.locator('#aviso-cambio');
    await expect(aviso).toBeFocused();
    await expect(aviso).toContainText('La respuesta guardada ha cambiado.');
    await expect(editora.locator('[name="eleccion"][value="CA-001-d"]')).toBeChecked();
    await expect(editora.locator('textarea')).toHaveValue('');
    assert.deepEqual((await leerSesion(editora)).registro.respuestas, guardada);

    await editora.getByRole('button', {name: 'Saltar'}).click();
    await expect(editora.locator('#titulo')).toHaveText('¿Qué turno pedirías para el equipo?');
    await expect(editora.locator('#titulo')).toBeFocused();
    assert.deepEqual((await leerSesion(otra)).registro.respuestas.map(r => [r.casoId, r.tipo]), [['CA-001', 'saltar']]);

    // La última tarjeta lleva al mapa incluso si se borró la base mientras se consultaba.
    const segunda = editora.locator('[name="eleccion"][value="CA-002-d"]');
    await segunda.check();
    await editora.getByRole('button', {name: 'Ver mi mapa', exact: true}).click();
    await expect(editora).toHaveURL(origen + '/#mapa');
    await editora.goBack();
    await expect(segunda).toBeChecked();
    await contexto.setOffline(true);
    await borrarBaseDelEjemplo(editora);
    await editora.getByRole('button', {name: 'Saltar'}).focus();
    await editora.keyboard.press('Enter');
    await expect(editora).toHaveURL(origen + '/#mapa');
    await expect(editora.locator('#titulo')).toBeFocused();
    assert.deepEqual((await leerSesion(editora)).registro.respuestas.map(r => [r.casoId, r.tipo]), [['CA-002', 'saltar']]);
  } finally { await contexto.close(); }
}
