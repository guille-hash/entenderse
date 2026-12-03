import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { Registro } from '../../data/schemas/contrato.ts';
import { comprobarReflujo } from './accesibilidad.mjs';

const carpeta = fileURLToPath(new URL('./capturas/X-202/', import.meta.url));
const palabras = 'Abriría dos tardes y alternaría el turno de mañana cada semana.';
const casilla = (pagina, id) => pagina.locator(`input[name="parecida"][value="${id}"]`);
const radio = (pagina, id) => pagina.locator(`input[name="eleccion"][value="${id}"]`);
const orden = pagina => pagina.locator('.opcion input').evaluateAll(campos => campos.map(campo => campo.value));

export async function leerSesion(pagina, validar = true) {
  const sesion = await pagina.evaluate(() => new Promise((resolve, reject) => {
    const abrir = indexedDB.open('entenderse-ejemplo');
    abrir.onerror = () => reject(abrir.error);
    abrir.onsuccess = () => {
      const base = abrir.result;
      const lectura = base.transaction('sesiones').objectStore('sesiones').get('biblioteca');
      lectura.transaction.oncomplete = () => { base.close(); resolve(lectura.result); };
      lectura.transaction.onabort = () => { base.close(); reject(lectura.transaction.error); };
    };
  }));
  if (validar) Registro.parse(sesion.registro);
  return sesion;
}

export async function probarRespuestaLibre(pagina, origen, activar, tamano, tema, capturar) {
  async function pantalla(nombre) {
    await comprobarReflujo(pagina);
    if (!capturar) return;
    await mkdir(carpeta, {recursive:true});
    await pagina.screenshot({path:join(carpeta, `${nombre}-${tamano}-${tema}.jpg`),
      fullPage:true, animations:'disabled', type:'jpeg', quality:87});
  }
  const continuar = pagina.getByRole('button', {name:'Continuar', exact:true});
  const texto = pagina.getByRole('textbox', {name:'Tu respuesta, en tus palabras'});
  const ordenInicial = await orden(pagina);
  const nuevasPeticiones = [];
  const registrar = peticion => {
    if (peticion.url() !== origen + '/marca.svg' || peticion.method() !== 'GET') nuevasPeticiones.push(peticion.url());
  };
  pagina.on('request', registrar);
  await expect(texto).toBeHidden();
  await pantalla('tarjeta');
  await activar(continuar);
  await expect(pagina.getByRole('heading', {level:1})).toHaveText('¿Qué horario propondrías?');
  await activar(pagina.getByRole('radio', {name:'Lo diría de otra forma'}));
  await expect(texto).toBeVisible();
  await expect(texto).toHaveJSProperty('spellcheck', false);
  await expect(pagina.getByRole('checkbox', {checked:true})).toHaveCount(0);
  assert.deepEqual(await pagina.getByRole('checkbox').evaluateAll(campos => campos.map(c => c.value)), ordenInicial);
  await texto.fill('   ');
  await activar(continuar);
  await expect(texto).toBeFocused();
  await expect(texto).toHaveAttribute('maxlength','1000');
  await texto.fill(palabras);
  await activar(continuar);
  await expect(pagina.getByRole('checkbox').first()).toBeFocused();
  await activar(casilla(pagina,'CA-001-a'));
  await activar(casilla(pagina,'CA-001-d'));
  await expect(casilla(pagina,'CA-001-c')).toBeDisabled();
  await activar(casilla(pagina,'CA-001-d'));
  await expect(casilla(pagina,'CA-001-c')).toBeEnabled();
  await activar(casilla(pagina,'CA-001-c'));
  await pantalla('en-mis-palabras');
  await pagina.getByRole('combobox', {name:'Idioma'}).selectOption('gl');
  await expect(texto).toHaveValue(palabras);
  await expect(casilla(pagina,'CA-001-a')).toBeChecked();
  await expect(casilla(pagina,'CA-001-c')).toBeChecked();
  await pagina.getByRole('combobox', {name:'Idioma'}).selectOption('es');
  await activar(continuar);
  await expect(pagina.getByText('Caso 2 de 2')).toBeVisible();
  await pantalla('segundo-caso');
  pagina.off('request', registrar);
  assert.deepEqual(nuevasPeticiones, [], 'Escribir, situar y confirmar una respuesta funciona sin red');
  const guardada = (await leerSesion(pagina)).registro.respuestas[0];
  assert.equal(guardada.texto, palabras);
  assert.deepEqual([...guardada.parecidaA].sort(), ['CA-001-a','CA-001-c']);
  assert.equal(guardada.propuestaIA, false);

  await pagina.goto(origen);
  const retomar = pagina.getByRole('link', {name:/^Seguir por el caso 2 Biblioteca/});
  await expect(retomar).toHaveAttribute('href','#caso-2');
  await pantalla('retomar');
  await activar(retomar);
  await activar(pagina.getByRole('link', {name:'Volver al caso anterior'}));
  await expect(texto).toHaveValue(palabras);
  await expect(casilla(pagina,'CA-001-c')).toBeChecked();
  assert.deepEqual(await orden(pagina), ordenInicial);
}

export async function probarDosPestanas(navegador, origen) {
  const contexto = await navegador.newContext({viewport:{width:320,height:740}});
  try {
    const primera = await contexto.newPage();
    const segunda = await contexto.newPage();
    await Promise.all([primera.goto(origen + '/#caso-1'), segunda.goto(origen + '/#caso-2')]);
    await radio(primera,'libre').check();
    await primera.getByRole('textbox').fill('  Abrir con horario de mañana & tarde.  ');
    await casilla(primera,'CA-001-a').check();
    await casilla(primera,'CA-001-d').check();
    await comprobarReflujo(primera);
    const antes = await leerSesion(primera);
    await radio(segunda,'CA-002-d').check();
    await Promise.all([primera.getByRole('button',{name:'Continuar',exact:true}).click(),
      segunda.getByRole('button',{name:'Ver mi mapa'}).click()]);
    await Promise.all([primera.waitForURL(/#(?:caso-2|mapa)$/), segunda.waitForURL('**/#mapa')]);
    // El orden de las transacciones determina si quedaba un caso al guardar el primero.
    const ids = (await leerSesion(primera)).registro.respuestas.map(r => r.casoId);
    assert.deepEqual([...ids].sort(), ['CA-001', 'CA-002']);
    assert.equal(new URL(primera.url()).hash, ids[0] === 'CA-001' ? '#caso-2' : '#mapa');
    await primera.close();
    await segunda.close();

    const vuelta = await contexto.newPage();
    await vuelta.goto(origen);
    await vuelta.getByRole('link',{name:'Ver mi mapa',exact:true}).click();
    await expect(vuelta.locator('[data-eje="D01"] circle')).toHaveAttribute('cx','75%');
    const despues = await leerSesion(vuelta);
    assert.equal(despues.registro.respuestas.length, 2);
    assert.deepEqual(despues.registro.orientaciones, antes.registro.orientaciones);
    assert.deepEqual(despues.orden, antes.orden);
    await vuelta.getByRole('link',{name:'Volver a los casos de la biblioteca'}).click();
    await expect(vuelta.getByRole('textbox')).toHaveValue('Abrir con horario de mañana & tarde.');
    await casilla(vuelta,'CA-001-a').uncheck();
    await vuelta.getByRole('button',{name:'Continuar',exact:true}).click();
    await vuelta.getByRole('button',{name:'Ver mi mapa'}).click();
    await expect(vuelta.locator('[data-eje="D01"] circle')).toHaveAttribute('cx','100%');
    await vuelta.getByRole('link',{name:'Volver a los casos de la biblioteca'}).click();
    await vuelta.getByRole('button',{name:'Saltar',exact:true}).click();
    await vuelta.waitForURL('**/#caso-2');
    const saltada = (await leerSesion(vuelta)).registro.respuestas.find(r => r.casoId === 'CA-001');
    assert.equal(saltada.tipo, 'saltar');
    assert.ok(!('texto' in saltada) && !('parecidaA' in saltada));
  } finally { await contexto.close(); }
}

export async function probarVersionYOrden(navegador, origen) {
  const ordenes = [];
  for (const azar of [0, .99]) {
    const pagina = await navegador.newPage();
    try {
      await pagina.addInitScript(valor => { Math.random = () => valor; }, azar);
      await pagina.goto(origen + '/#caso-1');
      await expect(radio(pagina,'CA-001-a')).toBeVisible();
      ordenes.push(await orden(pagina));
      if (azar !== 0) continue;
      await radio(pagina,'CA-001-b').check();
      await pagina.getByRole('button',{name:'Continuar',exact:true}).click();
      await radio(pagina,'no-claro').check();
      await pagina.getByRole('button',{name:'Ver mi mapa'}).click();
      await pagina.waitForURL('**/#mapa');
      await pagina.evaluate(() => new Promise((resolve, reject) => {
        const abrir = indexedDB.open('entenderse-ejemplo');
        abrir.onsuccess = () => {
          const base = abrir.result;
          const transaccion = base.transaction('sesiones','readwrite');
          const almacen = transaccion.objectStore('sesiones');
          const leer = almacen.get('biblioteca');
          leer.onsuccess = () => {
            const sesion = leer.result;
            sesion.registro.respuestas.find(r => r.casoId === 'CA-001').casoVersion++;
            sesion.orden['CA-001'] = ['opcion-antigua'];
            // Una sesión de X-202 solo conoce los dos casos de la biblioteca.
            delete sesion.orden['CA-004'];
            delete sesion.orden['CA-005'];
            almacen.put(sesion,'biblioteca');
          };
          transaccion.onabort = () => reject(transaccion.error);
          transaccion.oncomplete = () => { base.close(); resolve(); };
        };
        abrir.onerror = () => reject(abrir.error);
      }));
      await pagina.goto(origen);
      await pagina.getByRole('link',{name:/^Seguir por el caso 1 Biblioteca/}).click();
      await expect(pagina.getByRole('heading',{level:1})).toHaveText('¿Qué horario propondrías?');
      await expect(pagina.getByRole('radio',{checked:true})).toHaveCount(0);
      assert.deepEqual((await orden(pagina)).sort(), ['CA-001-a','CA-001-b','CA-001-c','CA-001-d']);
      const actualizada = await leerSesion(pagina);
      for (const id of ['CA-004','CA-005']) {
        assert.deepEqual(actualizada.orden[id].sort(), ['a','b','c','d'].map(letra => id+'-'+letra));
      }
      await pagina.getByRole('button',{name:'Saltar',exact:true}).click();
      await expect(pagina).toHaveURL(/#mapa$/);
      await pagina.goto(origen + '/#caso-2');
      await expect(radio(pagina,'no-claro')).toBeChecked();
    } finally { await pagina.close(); }
  }
  assert.notDeepEqual(ordenes[0], ordenes[1], 'Dos sorteos distintos cambian el orden de las opciones');
}

// Interrumpe una transacción real después de que put tenga éxito para probar su confirmación.
export async function interrumpirSiguienteGuardado(pagina) {
  await pagina.evaluate(() => {
    const poner = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (...args) {
      IDBObjectStore.prototype.put = poner;
      const solicitud = poner.apply(this, args);
      solicitud.onsuccess = () => this.transaction.abort();
      return solicitud;
    };
  });
}

export async function probarSaltoSinSubmitter(navegador, origen, tamano, tema, etapa) {
  const movil = tamano === 'movil';
  const pagina = await navegador.newPage({viewport: movil ? {width: 320, height: 740} : {width: 1366, height: 900},
    colorScheme: tema === 'claro' ? 'light' : 'dark', hasTouch: movil, isMobile: movil, reducedMotion: 'reduce', locale: 'es'});
  try {
    await pagina.addInitScript(esMovil => {
      if (esMovil) Object.defineProperty(SubmitEvent.prototype, 'submitter', {get: () => null});
      else delete SubmitEvent.prototype.submitter;
      Math.random = () => .75;
    }, movil);
    await pagina.goto(origen + '/#caso-1');
    await radio(pagina, 'libre').check();
    const texto = pagina.getByRole('textbox');
    await texto.fill(palabras);
    await casilla(pagina, 'CA-001-a').check();
    const saltar = pagina.getByRole('button', {name: 'Saltar', exact: true});
    if (movil) await saltar.tap();
    else await saltar.press('Space');
    await radio(pagina, 'CA-002-d').check();
    await pagina.getByRole('button', {name: 'Ver mi mapa'}).press('Enter');
    await expect(pagina.getByRole('heading', {level: 1})).toHaveText('Tu mapa');
    const respuestas = (await leerSesion(pagina)).registro.respuestas;
    const primera = respuestas.find(r => r.casoId === 'CA-001');
    assert.equal(respuestas.find(r => r.casoId === 'CA-002').opcionId, 'CA-002-d');
    const eje = pagina.locator('[data-eje="D01"]');
    if (etapa === 'antes') {
      assert.equal(primera.texto, palabras);
      await expect(eje).toContainText('2 respuestas');
      await expect(eje.locator('circle')).toHaveAttribute('cx', '50%');
    } else {
      assert.equal(primera.tipo, 'saltar');
      assert.ok(!('texto' in primera) && !('parecidaA' in primera) && !('opcionId' in primera));
      await expect(eje).toContainText('1 respuesta');
      await expect(eje.locator('circle')).toHaveCount(0);
    }
    if (etapa) {
      const destino = fileURLToPath(new URL('./capturas/X-216/', import.meta.url));
      await mkdir(destino, {recursive: true});
      await comprobarReflujo(pagina);
      await pagina.locator('.apertura-mapa').evaluate(n => window.scrollTo(0, window.scrollY + n.getBoundingClientRect().top - 12));
      await pagina.screenshot({path: join(destino, [etapa, tamano, tema].join('-') + '.jpg'),
        type: 'jpeg', quality: 87, animations: 'disabled'});
    }
    await pagina.getByRole('link', {name: 'Volver a los casos de la biblioteca'}).click();
    if (etapa === 'antes') {
      await expect(texto).toHaveValue(palabras);
      return;
    }
    await expect(pagina.getByRole('radio', {checked: true})).toHaveCount(0);
    await radio(pagina, 'libre').check();
    await expect(texto).toHaveValue('');
    await texto.fill('Otro borrador de prueba.');
    await pagina.getByRole('button', {name: 'Continuar', exact: true}).click();
    await expect(pagina.getByRole('checkbox').first()).toBeFocused();
    await interrumpirSiguienteGuardado(pagina);
    await saltar.press('Enter');
    await expect(pagina.getByRole('alert')).toContainText('no ha podido guardar');
    await expect(saltar).toBeFocused();
    await saltar.press('Enter');
    await expect(radio(pagina, 'CA-002-d')).toBeChecked();
    assert.equal((await leerSesion(pagina)).registro.respuestas.find(r => r.casoId === 'CA-001').tipo, 'saltar');
  } finally { await pagina.close(); }
}

export async function probarFalloDeGuardado(navegador, origen) {
  const contexto = await navegador.newContext();
  try {
    const pagina = await contexto.newPage();
    const otra = await contexto.newPage();
    await otra.goto(origen);
    await pagina.goto(origen + '/#caso-1');
    await radio(pagina,'no-claro').check();
    await interrumpirSiguienteGuardado(pagina);
    const continuar = pagina.getByRole('button',{name:'Continuar',exact:true});
    await continuar.click();
    await expect(pagina.getByRole('alert')).toContainText('no ha podido guardar');
    await expect(radio(pagina,'no-claro')).toBeChecked();
    await expect(continuar).toBeFocused();
    assert.deepEqual((await leerSesion(pagina)).registro.respuestas, []);
    await expect(otra.getByRole('link',{name:'Empezar'})).toBeVisible();
    await continuar.click();
    await pagina.waitForURL('**/#caso-2');
    await interrumpirSiguienteGuardado(pagina);
    await pagina.getByRole('button',{name:'Saltar',exact:true}).click();
    await pagina.getByRole('button',{name:'Continuar solo en esta pestaña'}).click();
    await expect(pagina.getByRole('status')).toContainText('hasta que cierres o recargues');
    await expect(pagina.locator('[data-eje="D01"]')).toContainText('0 respuestas · 1 duda');
    await otra.getByRole('link',{name:/^Seguir por el caso 2 Biblioteca/}).click();
    await radio(otra,'CA-002-a').check();
    await otra.getByRole('button',{name:'Ver mi mapa'}).click();
    await expect(otra.locator('[data-eje="D01"]')).toContainText('1 respuesta · 1 duda');
    await pagina.evaluate(() => window.dispatchEvent(new Event('focus')));
    await expect(pagina.locator('[data-eje="D01"]')).toContainText('0 respuestas · 1 duda');
    await pagina.goto(origen);
    await expect(pagina.getByRole('link',{name:'Ver mi mapa',exact:true})).toBeVisible();
    assert.equal((await leerSesion(pagina)).registro.respuestas[0].tipo,'no-claro');
  } finally { await contexto.close(); }

  const sinAlmacen = await navegador.newPage();
  try {
    await sinAlmacen.addInitScript(() => Object.defineProperty(window, 'indexedDB', {get() {
      throw new DOMException('Almacenamiento desactivado', 'SecurityError');
    }}));
    await sinAlmacen.goto(origen + '/#caso-1');
    await expect(sinAlmacen.getByRole('status')).toBeVisible();
    await radio(sinAlmacen,'CA-001-a').check();
    await sinAlmacen.getByRole('button',{name:'Continuar',exact:true}).click();
    await radio(sinAlmacen,'CA-002-a').check();
    await sinAlmacen.getByRole('button',{name:'Ver mi mapa'}).click();
    await expect(sinAlmacen.locator('[data-eje="D01"] circle')).toHaveAttribute('cx','0%');
  } finally { await sinAlmacen.close(); }
}
