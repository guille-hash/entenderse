import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import casos from '../../data/ejemplo/casos.json' with { type: 'json' };
import { comprobarReflujo } from './accesibilidad.mjs';
import { borrarBaseDelEjemplo } from './borrado.mjs';
import { retenerSiguienteApertura } from './foco-inicial.mjs';
import { guardarSesionDePrueba } from './registro.mjs';
import { interrumpirSiguienteGuardado, leerSesion } from './tarjeta.mjs';

const carpeta = fileURLToPath(new URL('./capturas/X-207/', import.meta.url));
const caso = casos.casos.find(c => c.id === 'CA-002');
const noche = caso.variantes.find(v => v.situacionId === 'turnos-noche');

export async function probarSelectorTurno(navegador, origen, tamano, tema, etapa) {
  const movil = tamano === 'movil';
  const pagina = await navegador.newPage({
    viewport: movil ? {width: 320, height: 740} : {width: 1366, height: 900},
    colorScheme: tema === 'claro' ? 'light' : 'dark', hasTouch: movil, isMobile: movil,
    locale: 'es', reducedMotion: 'reduce',
  });
  const capturar = async nombre => {
    await comprobarReflujo(pagina);
    if (!etapa) return;
    await mkdir(carpeta, {recursive: true});
    await pagina.screenshot({path: join(carpeta, [etapa, nombre, tamano, tema].join('-') + '.jpg'),
      type: 'jpeg', quality: 87, fullPage: true, animations: 'disabled'});
  };
  try {
    await pagina.addInitScript(() => { Math.random = () => .75; });
    await pagina.goto(origen);
    await expect(pagina.getByRole('link', {name: 'Empezar'})).toBeVisible();
    if (etapa === 'antes') {
      await expect(pagina.getByRole('link', {name: 'Tu situación'})).toHaveCount(0);
      await capturar('entrada-situacion');
      await pagina.goto(origen + '/#caso-2');
      await expect(pagina.locator('.escena')).toHaveText(caso.escena);
      await capturar('otra-perspectiva');
      return;
    }

    await capturar('entrada-situacion');
    const solicitudes = [];
    pagina.on('request', peticion => {
      if (peticion.url() !== origen + '/marca.svg' || peticion.method() !== 'GET' || peticion.postData() !== null) {
        solicitudes.push([peticion.method(), peticion.url()]);
      }
    });
    await pagina.context().setOffline(true);
    await pagina.getByRole('link', {name: 'Tu situación'}).click();
    await expect(pagina.getByRole('heading', {name: 'Tu situación'})).toBeFocused();
    await expect(pagina.getByRole('radio', {checked: true})).toHaveCount(0);
    const deNoche = pagina.getByRole('radio', {name: 'Trabajo de noche'});
    await deNoche.check();
    await capturar('selector-turno');
    await pagina.locator('#idioma').selectOption('eu');
    await expect(deNoche).toBeChecked();
    assert.deepEqual((await leerSesion(pagina)).registro.situaciones, []);
    await pagina.locator('#idioma').selectOption('es');
    await pagina.getByRole('button', {name: 'Seguir con los casos'}).press('Enter');
    await expect(pagina).toHaveURL(/#caso-1$/);
    await pagina.locator('[name="eleccion"][value="CA-001-a"]').check();
    await pagina.getByRole('button', {name: 'Continuar', exact: true}).click();
    await expect(pagina.locator('.escena')).toHaveText(noche.escena);
    const opcion = pagina.locator('[name="eleccion"][value="CA-002-d"]');
    await opcion.check();
    const antesDeLeer = await leerSesion(pagina);
    assert.deepEqual(antesDeLeer.registro.situaciones, ['turnos-noche']);
    const leer = pagina.locator('summary', {hasText: 'Ver el caso desde el otro lado'});
    await leer.press('Enter');
    const otra = pagina.locator('details[open]');
    await expect(otra.getByText(caso.escena, {exact: true})).toBeVisible();
    await expect(otra.getByRole('listitem')).toHaveCount(caso.opciones.length);
    await expect(otra.getByRole('radio')).toHaveCount(0);
    await expect(opcion).toBeChecked();
    assert.deepEqual(await leerSesion(pagina), antesDeLeer);
    await capturar('otra-perspectiva');
    await pagina.getByRole('button', {name: 'Ver mi mapa'}).click();
    await expect(pagina).toHaveURL(/#mapa$/);
    const respuesta = (await leerSesion(pagina)).registro.respuestas.find(r => r.casoId === caso.id);
    assert.equal(respuesta.opcionId, 'CA-002-d');
    await expect(pagina.locator('[data-eje="D01"] .marca-punto')).toHaveCount(1);
    const mapa = await pagina.locator('[data-eje]').allTextContents();
    await pagina.getByRole('link', {name: 'Volver a la portada'}).click();
    await pagina.getByRole('link', {name: 'Tu situación'}).click();
    await expect(deNoche).toBeChecked();
    await pagina.getByRole('radio', {name: 'Prefiero no decirlo'}).check();
    await pagina.getByRole('link', {name: 'Saltar este paso'}).click();
    await expect(pagina).toHaveURL(/#mapa$/);
    assert.deepEqual((await leerSesion(pagina)).registro.situaciones, ['turnos-noche']);
    await pagina.getByRole('link', {name: 'Volver a la portada'}).click();
    await pagina.getByRole('link', {name: 'Tu situación'}).click();
    await pagina.getByRole('radio', {name: 'Prefiero no decirlo'}).check();
    await pagina.getByRole('button', {name: 'Ver mi mapa'}).click();
    await expect(pagina).toHaveURL(/#mapa$/);
    await expect(pagina.locator('[data-eje]')).toHaveText(mapa);
    assert.deepEqual((await leerSesion(pagina)).registro.situaciones, []);
    await pagina.evaluate(() => { location.hash = 'caso-2'; });
    await expect(opcion).toBeChecked();
    await expect(pagina.locator('.escena')).toHaveText(caso.escena);
    await leer.click();
    await expect(otra.getByText(noche.escena, {exact: true})).toBeVisible();
    assert.deepEqual(solicitudes, []);
  } finally { await pagina.close(); }
}

export async function probarTurnosEntrePestanas(navegador, origen) {
  const contexto = await navegador.newContext({locale: 'es'});
  const primera = await contexto.newPage();
  const segunda = await contexto.newPage();
  const tarjeta = await contexto.newPage();
  const opcion = (p, nombre) => p.getByRole('radio', {name: nombre});
  const seguir = p => p.getByRole('button', {name: 'Seguir con los casos'});
  try {
    await primera.goto(origen + '/#situacion');
    await expect(primera.locator('h1')).toHaveText('Tu situación');
    const previa = await leerSesion(primera);
    previa.registro.situaciones = ['otro-grupo'];
    await guardarSesionDePrueba(primera, previa);
    await segunda.goto(origen + '/#situacion');
    await tarjeta.goto(origen + '/#caso-2');
    await expect(tarjeta.locator('.escena')).toHaveText(caso.escena);
    const panel = tarjeta.locator('details.otra-perspectiva');
    await panel.locator('summary').click();
    await contexto.setOffline(true);
    await opcion(primera, 'Trabajo de noche').check();
    await opcion(segunda, 'Trabajo de día').check();
    await seguir(segunda).click();
    await expect(segunda).toHaveURL(/#caso-1$/);
    await seguir(primera).click();
    await expect(primera.locator('#turno-cambiado')).toBeFocused();
    assert.deepEqual((await leerSesion(primera)).registro.situaciones, ['otro-grupo', 'turnos-dia']);
    await expect(opcion(primera, 'Trabajo de noche')).toBeChecked();
    await segunda.getByRole('button', {name: 'Saltar', exact: true}).click();
    await expect(segunda).toHaveURL(/#caso-2$/);
    await seguir(primera).click();
    await expect(primera).toHaveURL(/#caso-2$/);
    await expect(tarjeta.locator('.escena')).toHaveText(noche.escena);
    await expect(panel.getByText(caso.escena, {exact: true})).toBeVisible();
    await expect(segunda.locator('.escena')).toHaveText(noche.escena);
    const actual = await leerSesion(primera);
    assert.deepEqual(actual.registro.situaciones, ['otro-grupo', 'turnos-noche']);
    assert.equal(actual.registro.respuestas[0].tipo, 'saltar');

    await primera.goto(origen + '/#situacion');
    await expect(opcion(primera, 'Trabajo de noche')).toBeChecked();
    await opcion(primera, 'Trabajo de día').check();
    await interrumpirSiguienteGuardado(primera);
    await seguir(primera).click();
    await expect(primera.getByRole('alert')).toContainText('volver a intentarlo');
    await expect(seguir(primera)).toBeFocused();
    assert.deepEqual((await leerSesion(primera)).registro.situaciones, actual.registro.situaciones);
    await seguir(primera).press('Enter');
    await expect(primera.locator('.escena')).toHaveText(caso.escena);
    await expect(tarjeta.locator('.escena')).toHaveText(caso.escena);
    assert.deepEqual((await leerSesion(primera)).registro.situaciones, ['otro-grupo', 'turnos-dia']);
    await primera.goto(origen + '/#situacion');
    await opcion(primera, 'Trabajo de noche').check();
    await interrumpirSiguienteGuardado(primera);
    await seguir(primera).click();
    await primera.getByRole('button', {name: 'Continuar solo en esta pestaña'}).click();
    await expect(primera.locator('.escena')).toHaveText(noche.escena);
    await expect(primera.getByRole('status')).toContainText('esta pestaña');
    assert.deepEqual((await leerSesion(primera)).registro.situaciones, ['otro-grupo', 'turnos-dia']);
    await expect(tarjeta.locator('.escena')).toHaveText(caso.escena);
  } finally { await contexto.close(); }
}

export async function probarTurnoDuranteNavegacion(navegador, origen) {
  const pagina = await navegador.newPage();
  try {
    await pagina.goto(origen + '/#situacion');
    await pagina.getByRole('radio', {name: 'Trabajo de noche'}).check();
    await pagina.evaluate(retenerSiguienteApertura);
    await pagina.locator('#elegir-turno').evaluate(f => f.requestSubmit());
    await pagina.waitForFunction(() => typeof window.continuarApertura === 'function');
    await pagina.goto(origen + '/#caso-2');
    await expect(pagina.locator('.escena')).toHaveText(caso.escena);
    await pagina.evaluate(() => window.continuarApertura());
    await expect(pagina.locator('.escena')).toHaveText(noche.escena);
    await expect(pagina).toHaveURL(/#caso-2$/);

    await pagina.goto(origen + '/#situacion');
    await expect(pagina.getByRole('radio', {name: 'Trabajo de noche'})).toBeChecked();
    await pagina.getByRole('radio', {name: 'Trabajo de día'}).check();
    await borrarBaseDelEjemplo(pagina);
    const seguir = pagina.getByRole('button', {name: 'Seguir con los casos'});
    await seguir.click();
    await expect(pagina.locator('#turno-cambiado')).toBeFocused();
    assert.deepEqual((await leerSesion(pagina)).registro.situaciones, []);
    await seguir.click();
    await expect(pagina).toHaveURL(/#caso-1$/);
    assert.deepEqual((await leerSesion(pagina)).registro.situaciones, ['turnos-dia']);
  } finally { await pagina.close(); }
}
