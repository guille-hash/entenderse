import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import muestra from '../../data/ejemplo/registro.json' with { type: 'json' };
import { comprobarReflujo } from './accesibilidad.mjs';
import { guardarSesionDePrueba } from './registro.mjs';
import { leerSesion } from './tarjeta.mjs';

const carpeta = new URL('./capturas/X-228/', import.meta.url);
const identidades = /ALFA|BETA|GAMMA|DELTA|Turnos que roten|\{\w+\}/i;
const sinOpcion = 'Faltan opciones elegidas en casos donde se conoce la posición';

export async function probarCobertura(navegador, origen, tamano, tema, etapa) {
  const pagina = await navegador.newPage({
    viewport: tamano === 'movil' ? {width: 360, height: 800} : {width: 1366, height: 900},
    colorScheme: tema === 'claro' ? 'light' : 'dark', hasTouch: tamano === 'movil', locale: 'es', reducedMotion: 'reduce',
  });
  const captura = async (nombre, zona) => {
    await comprobarReflujo(pagina);
    if (!etapa || (etapa === 'opciones' && nombre !== 'sin-respuestas')) return;
    if (etapa === 'catalogo' && !['sin-fuentes','sin-respuestas'].includes(nombre)) return;
    await mkdir(carpeta, {recursive: true});
    await pagina.evaluate(() => document.fonts.ready);
    const ruta = new URL([etapa, nombre, tamano, tema].join('-') + '.jpg', carpeta);
    await zona.screenshot({path: fileURLToPath(ruta), type: 'jpeg', quality: 87, animations: 'disabled'});
  };
  try {
    await pagina.goto(origen + '/#comparacion');
    await expect(pagina.locator('#titulo')).toBeVisible();
    const sesion = await leerSesion(pagina);
    sesion.registro = structuredClone(muestra);
    const ultima = sesion.registro.respuestas[8];
    sesion.registro.respuestas[8] = {tipo: 'no-claro', casoId: ultima.casoId, casoVersion: ultima.casoVersion};
    const actualizar = async () => {
      await guardarSesionDePrueba(pagina, sesion);
      await pagina.evaluate(() => window.dispatchEvent(new Event('focus')));
    };
    await actualizar();
    const tarjetas = pagina.locator('.propuesta');
    const aviso = pagina.locator('.aviso-comparacion');
    const propuesta = letra => pagina.getByRole('article', {name: 'Propuesta ' + letra});
    await expect(tarjetas).toHaveCount(4);
    if (etapa === 'antes-regreso' || etapa === 'despues') {
      await pagina.goto(origen + '/#revisar-9');
      await pagina.getByRole('link', {name: 'Volver sin guardar'}).press('Enter');
      await expect(pagina.locator('#titulo')).toHaveText('Jardines');
      await captura('foco', pagina);
      await pagina.goto(origen + '/#informe-ejemplo');
      await expect(pagina.locator('#imprimir-informe')).toBeVisible();
      await captura('informe', pagina);
      if (etapa === 'antes-regreso') return;
      await pagina.goto(origen + '/#comparacion');
      await expect(tarjetas).toHaveCount(4);
    }
    await captura('aviso', aviso);
    await captura('sin-fuentes', propuesta('C'));
    if (etapa === 'antes') return;
    await pagina.evaluate(() => document.fonts.ready);
    const registro = await leerSesion(pagina);
    const peticiones = [];
    pagina.on('request', r => { if (r.url() !== origen + '/marca.svg' || r.method() !== 'GET') peticiones.push(r.url()); });
    await pagina.context().setOffline(true);
    await expect(aviso).toContainText('3 de 4 propuestas');
    await expect(pagina.locator('.entradilla')).toContainText('el orden no indica cercanía');
    await expect(pagina.locator('.alcance')).toHaveCount(0);
    await expect(propuesta('C')).toContainText('Faltan posiciones documentadas');
    await expect(propuesta('C')).toContainText('Ejes con ese mínimo: 0 de 3.');
    for (const letra of ['A', 'B', 'D']) {
      await expect(propuesta(letra)).toContainText(sinOpcion);
      await expect(propuesta(letra)).toContainText('8 casos en común');
      await expect(propuesta(letra)).toContainText('Ejes con ese mínimo: 2 de 3.');
    }
    assert.doesNotMatch(await pagina.locator('.propuestas').innerText(), /%|todavía/);
    assert.doesNotMatch(await pagina.locator('main').innerHTML(), identidades);
    await captura('sin-respuestas', propuesta('B'));
    const activar = elemento => tamano === 'movil' ? elemento.tap() : elemento.press('Enter');
    const detalle = pagina.locator('#cobertura-ejes');
    await expect(detalle.locator('summary')).toHaveText('Tus respuestas por eje');
    const jardines = detalle.getByRole('link', {name:'Jardines 2 de 3'});
    await activar(detalle.locator('summary'));
    await expect(detalle.locator('a')).toHaveText(['Horarios 3 de 3', 'Sonido 3 de 3', 'Jardines 2 de 3']);
    await captura('por-eje', aviso);
    await activar(jardines);
    await expect(pagina.locator('#titulo')).toBeFocused();
    await expect(pagina.locator('#caso-CA-009')).toContainText('No lo tengo claro');
    await pagina.goBack();
    await expect(jardines).toBeFocused();
    assert.deepEqual(await leerSesion(pagina), registro);

    // La respuesta libre cuenta una vez. El caso del festival también aporta al mapa de Jardines,
    // pero pertenece a Sonido. Una versión antigua o un salto dejan de contar.
    sesion.registro.respuestas[5].opcionId = 'CA-006-b';
    sesion.registro.respuestas[0].casoVersion++;
    sesion.registro.respuestas[3] = {tipo: 'saltar', casoId: 'CA-004', casoVersion: 1};
    await actualizar();
    await expect(detalle.locator('a')).toHaveText(['Horarios 2 de 3', 'Sonido 2 de 3', 'Jardines 2 de 3']);
    await expect(jardines).toBeFocused();
    if (tamano === 'movil') {
      await pagina.setViewportSize({width:320, height:740});
      await pagina.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      await comprobarReflujo(pagina);
    }
    // El anexo impreso debe contar lo mismo aunque se hayan revelado las siglas.
    const mensaje = await aviso.locator(':scope > p').innerText();
    await activar(pagina.locator('#ver-todas'));
    await activar(pagina.locator('#abrir-informe'));
    await pagina.emulateMedia({media: 'print'});
    const anexo = pagina.locator('.anexo');
    await expect(anexo.locator('.aviso-comparacion')).toHaveText(mensaje);
    await expect(anexo).toContainText('Faltan posiciones documentadas');
    await expect(anexo).toContainText(sinOpcion);
    await expect(anexo.locator('.propuesta').filter({hasText: 'Ejes con ese mínimo: 0 de 3.'})).toHaveCount(4);
    assert.doesNotMatch(await anexo.innerHTML(), identidades);
    await pagina.emulateMedia({media: 'screen'});
    await activar(pagina.locator('#comparar-informe'));
    const metodo = pagina.locator('#leer-comparacion');
    await metodo.press('Enter');
    await expect(pagina.locator('#metodo-comparacion')).toHaveJSProperty('open', true);
    await comprobarReflujo(pagina);
    sesion.registro.respuestas = structuredClone(muestra.respuestas);
    await actualizar();
    await expect(tarjetas.locator('.marca-punto')).toHaveCount(3);
    await expect(pagina.locator('#metodo-comparacion')).toHaveJSProperty('open', true);
    await expect(metodo).toBeFocused();
    await metodo.press('Enter');
    await expect(pagina.locator('.entradilla')).toContainText('de más a menos coincidencia');
    await expect(pagina.locator('.alcance')).toContainText('Hay porcentaje para 3 de 4 propuestas');
    const alcance = await pagina.locator('.alcance').innerText();
    await expect(propuesta('C')).toContainText('Faltan posiciones documentadas');
    await expect(detalle).toHaveCount(0);
    assert.doesNotMatch(await pagina.locator('main').innerHTML(), identidades);
    const letras = await tarjetas.locator('h2').allTextContents();
    await activar(pagina.locator('#ver-todas'));
    await expect(tarjetas.locator('.fuentes-propuesta > summary')).toHaveCount(4);
    await activar(pagina.locator('#abrir-informe'));
    await pagina.emulateMedia({media: 'print'});
    await expect(anexo.locator('.marca-punto')).toHaveCount(3);
    await expect(anexo.locator('.alcance')).toHaveText(alcance);
    await expect(anexo.locator('.propuesta h3')).toHaveText(letras);
    assert.doesNotMatch(await anexo.innerHTML(), identidades);
    assert.deepEqual(peticiones, []);
  } finally { await pagina.close(); }
}
