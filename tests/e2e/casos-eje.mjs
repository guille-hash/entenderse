import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { comprobarReflujo } from './accesibilidad.mjs';
import { guardarSesionDePrueba } from './registro.mjs';
import { leerSesion } from './tarjeta.mjs';

const carpeta = fileURLToPath(new URL('./capturas/X-227/', import.meta.url));

export async function probarCasosEje(navegador, origen, tamano, tema, etapa) {
  const movil = tamano === 'movil';
  const contexto = await navegador.newContext({
    viewport: movil ? {width: 360, height: 800} : {width: 1366, height: 900},
    colorScheme: tema === 'claro' ? 'light' : 'dark', locale: 'es-ES',
    hasTouch: movil, isMobile: movil, reducedMotion: 'reduce',
  });
  const p = await contexto.newPage();
  const captura = async nombre => {
    await comprobarReflujo(p);
    if (!etapa) return;
    await p.evaluate(() => document.fonts.ready);
    await mkdir(carpeta, {recursive: true});
    await p.screenshot({path: join(carpeta, [etapa, nombre, tamano, tema].join('-') + '.jpg'),
      type: 'jpeg', fullPage: true, quality: 87, animations: 'disabled'});
  };
  try {
    await p.addInitScript(invertir => { Math.random = () => invertir ? .75 : .25; }, tema === 'oscuro' || etapa === 'antes' || etapa === 'despues');
    await p.goto(origen + '/#ejemplo');
    await expect(p.locator('.leyenda')).toBeVisible();
    await captura('mapa');
    if (etapa === 'antes') return;
    const inicial = await leerSesion(p);
    const visitas = [];
    p.on('request', r => { if (r.url() !== origen + '/marca.svg' || r.method() !== 'GET') visitas.push(r.url()); });
    const ir = hash => p.evaluate(ruta => { location.hash = ruta; }, hash);
    const activar = nodo => movil ? nodo.tap() : nodo.press('Enter');
    const titulo = p.locator('#titulo');
    const guardar = p.getByRole('button', {name: 'Guardar y volver'});
    const detalle = p.locator('.casos-eje');
    const numero = p.locator('.valores-eje dd').first();
    const horarios = p.getByRole('link', {name: 'Ver casos Horarios'});
    await activar(horarios);
    await expect(titulo).toBeFocused();
    await expect(titulo).toHaveText('Horarios');
    await expect(detalle.locator('a')).toHaveCount(0);
    await expect(p.locator('#caso-CA-002 .opcion-confirmada')).toHaveCount(2);
    await expect(numero).toHaveText(/50\s*%/);
    await captura('ejemplo');
    await activar(p.locator('[href="#ejemplo"]'));
    await expect(horarios).toBeFocused();
    await activar(p.getByRole('link', {name: 'Ver casos Fiestas'}));
    await expect(detalle.locator('.nota-caso')).toHaveText(['No lo tengo claro', 'Caso saltado']);
    await expect(numero).toHaveCount(0);
    assert.deepEqual(await leerSesion(p), inicial);

    const otra = await p.context().newPage();
    await otra.goto(origen + '/#mapa-D03');
    await expect(otra.locator('#titulo')).toHaveText('Jardines');
    await expect(otra).toHaveTitle('Casos y mapa · Entenderse');
    await otra.locator('#abrir-CA-009').focus();
    await p.bringToFront();
    await p.context().setOffline(true);
    await ir('mapa');
    await activar(p.getByRole('link', {name: 'Ver casos Jardines'}));
    await expect(detalle.locator('.nota-caso')).toHaveText(Array(3).fill('Sin responder'));
    const noveno = p.getByRole('link', {name: /Abrir el caso El pueblo puede plantar árboles/});
    await activar(noveno);
    await expect(titulo).toHaveText('¿Qué plantarías?');
    await expect(p).toHaveTitle('Caso 9 de 9 · Entenderse');
    await expect(p.getByRole('radio', {checked: true})).toHaveCount(0);
    const radio = id => p.locator(`[name=eleccion][value="${id}"]`);
    await radio('CA-009-d').check();
    await activar(guardar);
    await expect(noveno).toBeFocused();
    await expect(p.locator('#caso-CA-009 .opcion-confirmada')).toContainText('bosque');
    await expect(otra.locator('#caso-CA-009 .opcion-confirmada')).toContainText('bosque');
    assert.equal(await otra.evaluate(() => document.activeElement.id), 'abrir-CA-009');
    const confirmada = await leerSesion(p);
    assert.deepEqual(confirmada.registro.respuestas.map(r => r.casoId), ['CA-009']);
    await activar(noveno);
    await expect(radio('CA-009-d')).toBeChecked();
    assert.deepEqual(await p.locator('.opcion input').evaluateAll(inputs => inputs.map(i => i.value)),
      inicial.orden['CA-009']);
    await captura('editar');
    await radio('CA-009-b').check();
    await activar(p.getByRole('link', {name: 'Volver sin guardar'}));
    await expect(titulo).toHaveText('Jardines');
    await expect(noveno).toBeFocused();
    assert.deepEqual(await leerSesion(p), confirmada);

    // Una sola de las dos opciones parecidas cuenta, con peso parcial, en Jardines.
    await ir('revisar-6');
    await radio('libre').check();
    const privada = 'Palabras privadas del festival';
    await p.locator('textarea').fill(privada);
    for (const id of ['CA-006-b', 'CA-006-d']) await p.locator(`[name=parecida][value="${id}"]`).check();
    await activar(guardar);
    await expect(titulo).toHaveText('Sonido');
    const festival = p.locator('#caso-CA-006');
    await expect(festival.locator('.opcion-confirmada')).toHaveCount(2);
    assert.ok(!(await p.content()).includes(privada));
    await ir('mapa-D03');
    await expect(festival.locator('.opcion-confirmada')).toHaveCount(1);
    await expect(festival).toContainText('polideportivo');
    await expect(festival).toContainText('menos peso');
    assert.ok(!(await p.content()).includes(privada));
    const invertido = inicial.registro.orientaciones.D03 === 'invertida';
    await expect(numero).toHaveText(invertido ? /^15\s*%/ : /^85\s*%/);
    await expect(otra.locator('#caso-CA-006')).toBeVisible();
    await captura('personal');
    if (movil) {
      await p.setViewportSize({width: 320, height: 740});
      await p.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      await comprobarReflujo(p);
    }
    await activar(p.locator('#origen-CA-006'));
    await activar(p.locator('#abrir-CA-006'));
    await expect(p.locator('textarea')).toHaveValue(privada);
    await activar(p.locator('#saltar'));
    await expect(titulo).toHaveText('Sonido');
    await expect(p.locator('#abrir-CA-006')).toBeFocused();
    await expect(otra.locator('#caso-CA-006')).toHaveCount(0);
    await expect(otra.locator('.marca-punto')).toHaveCount(0);
    const anterior = await leerSesion(p);
    anterior.registro.situaciones = ['turnos-noche'];
    anterior.registro.importancias = {B02: 1.5};
    anterior.registro.respuestas.find(r => r.casoId === 'CA-009').casoVersion++;
    await guardarSesionDePrueba(p, anterior);
    await ir('mapa-D03');
    await expect(p.locator('#caso-CA-009')).toContainText('versión anterior');
    await expect(p.locator('#caso-CA-009 .opcion-confirmada')).toHaveCount(0);
    await activar(noveno);
    await expect(p.locator('#aviso-version')).toBeVisible();
    await expect(p.locator('#aviso-version')).toContainText('o saltas el caso');
    await activar(p.getByRole('link', {name: 'Volver sin guardar'}));
    await expect(titulo).toHaveText('Jardines');
    await expect(noveno).toBeFocused();
    assert.deepEqual(await leerSesion(p), anterior);
    for (const tipo of ['opcion', 'saltar']) {
      if (tipo === 'saltar') {
        await guardarSesionDePrueba(p, anterior);
        await p.evaluate(() => window.dispatchEvent(new Event('focus')));
        await expect(p.locator('#caso-CA-009')).toContainText('versión anterior');
      }
      await activar(noveno);
      await expect(p.locator('#aviso-version')).toBeVisible();
      if (tipo === 'opcion') await radio('CA-009-b').check();
      await activar(tipo === 'opcion' ? guardar : p.locator('#saltar'));
      await expect(noveno).toBeFocused();
      await expect(p.locator('.uso-eje')).toHaveText(tipo === 'opcion' ? '1 respuesta' : '0 respuestas');
      const { registro, orden } = await leerSesion(p);
      const respuestas = registro.respuestas.filter(r => r.casoId === 'CA-009');
      assert.equal(respuestas.length, 1);
      assert.equal(respuestas[0].casoVersion, confirmada.registro.respuestas[0].casoVersion);
      assert.equal(respuestas[0].tipo, tipo);
      if (tipo === 'opcion') assert.equal(respuestas[0].opcionId, 'CA-009-b');
      assert.deepEqual(registro.situaciones, anterior.registro.situaciones);
      assert.deepEqual(registro.importancias, anterior.registro.importancias);
      assert.deepEqual(orden, anterior.orden);
    }
    await ir('mapa-D04');
    await expect(detalle.locator('a')).toHaveCount(0);
    await expect(p.locator('.metodo-eje')).toContainText('solo lectura');
    await ir('datos');
    await p.locator('#borrar-todo').click();
    await p.getByRole('button', {name: 'Sí, borrar todo'}).click();
    await expect(otra.locator('.casos-eje .nota-caso')).toHaveText(Array(3).fill('Sin responder'));
    await otra.close();
    assert.deepEqual(visitas, []);
  } finally { await contexto.close(); }
}
