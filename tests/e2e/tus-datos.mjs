import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { leerTextosRecorrido } from '../../app/textos-recorrido.ts';
import muestra from '../../data/ejemplo/registro.json' with { type: 'json' };
import { comprobarReflujo } from './accesibilidad.mjs';
import { retenerSiguienteApertura } from './foco-inicial.mjs';
import { guardarSesionDePrueba } from './registro.mjs';
import { interrumpirSiguienteGuardado, leerSesion } from './tarjeta.mjs';

const carpeta = fileURLToPath(new URL('./capturas/X-207/', import.meta.url));
const textos = new Map(leerTextosRecorrido().map(t => [t.id, t.es]));
const fallo = textos.get('datos.fallo-ejemplo');
const subir = (p, buffer, name = 'pueblo.enc') => p.locator('#archivo').setInputFiles({name, buffer, mimeType: 'application/octet-stream'});
const boton = (p, name) => p.getByRole('button', {name, exact: true});
const copiar = p => p.getByRole('button', {name: /Descargar (con|sin) contraseña/});
const abrir = p => boton(p, 'Sí, abrir la copia');
const borrar = p => boton(p, 'Sí, borrar todo');
const cancelar = p => boton(p, 'No, volver');
const clave = 'Ramas y hojas de otoño 🍂';

export function contarRegistros(pagina) {
  return pagina.evaluate(() => new Promise((resolve, reject) => {
    const abrir = indexedDB.open('entenderse-ejemplo');
    abrir.onerror = () => reject(abrir.error);
    abrir.onsuccess = () => {
      const db = abrir.result;
      const peticion = db.transaction('sesiones').objectStore('sesiones').count();
      peticion.onsuccess = () => resolve(peticion.result);
      peticion.onerror = () => reject(peticion.error);
      db.close();
    };
  }));
}

export async function descargar(pagina, cifrada) {
  if (cifrada) {
    await pagina.getByLabel('Contraseña (opcional)').fill(clave);
    await pagina.getByLabel('Repite la contraseña').fill(clave);
  }
  await expect(copiar(pagina)).toHaveText(cifrada ? 'Descargar con contraseña' : 'Descargar sin contraseña');
  const [descarga] = await Promise.all([pagina.waitForEvent('download'), copiar(pagina).click()]);
  assert.equal(descarga.suggestedFilename(), 'entenderse-pueblo.' + (cifrada ? 'enc' : 'json'));
  const bytes = await readFile(await descarga.path());
  await descarga.delete();
  return bytes;
}

export async function probarCopias(navegador, origen, tamano, tema, capturar) {
  const movil = tamano === 'movil';
  const p = await navegador.newPage({
    viewport: movil ? {width: 360, height: 800} : {width: 1366, height: 900},
    colorScheme: tema === 'claro' ? 'light' : 'dark', hasTouch: movil, locale: 'es', reducedMotion: 'reduce',
  });
  const captura = async (nombre, modal = false) => {
    await comprobarReflujo(p);
    if (!capturar && !(process.argv.includes('--capturas-antiguas') && ['copia-antigua', 'clave-con-foco'].includes(nombre))) return;
    await mkdir(carpeta, {recursive: true});
    await p.screenshot({path: join(carpeta, [nombre, tamano, tema].join('-') + '.jpg'),
      fullPage: !modal, type: 'jpeg', quality: 87, animations: 'disabled'});
  };
  const problemas = [];
  try {
    p.on('pageerror', e => problemas.push(e.message));
    await p.addInitScript(() => {
      window.infracciones = [];
      document.addEventListener('securitypolicyviolation', e => window.infracciones.push(e.violatedDirective));
    });
    await p.goto(origen + '/#mapa');
    const datos = p.getByRole('link', {name: 'Tus datos'});
    await expect(datos).toBeVisible();
    const inicial = await leerSesion(p);
    Object.assign(inicial.registro, {respuestas: muestra.respuestas, situaciones: muestra.situaciones,
      importancias: muestra.importancias});
    await guardarSesionDePrueba(p, inicial);
    await p.reload();
    await expect(p.locator('.ejes .marca-punto')).toHaveCount(3);
    await p.evaluate(() => document.fonts.ready);
    p.on('request', req => { if (req.url() !== origen + '/marca.svg') problemas.push(req.url()); });
    await p.context().setOffline(true);
    if (movil) await datos.tap(); else await datos.press('Enter');
    await expect(p.locator('h1')).toBeFocused();
    await captura('datos');
    const abierta = await descargar(p, false);
    const {formato, ...contenido} = JSON.parse(abierta.toString());
    assert.equal(formato, 'entenderse-pueblo-v1');
    assert.deepEqual(contenido, inicial);
    const estado = p.locator('#estado-datos');
    await p.getByLabel('Contraseña (opcional)').fill(clave);
    await copiar(p).click();
    await expect(estado).toContainText('no coinciden');
    const cifrada = await descargar(p, true);
    for (const privado of [clave, muestra.situaciones[0], 'CA-001', 'registro']) assert.ok(!cifrada.includes(privado));
    await expect(p.getByLabel('Contraseña (opcional)')).toHaveValue('');
    const otra = await descargar(p, true);
    const cabecera = Buffer.byteLength(formato + '\n');
    assert.notDeepEqual(otra.subarray(cabecera, cabecera + 16), cifrada.subarray(cabecera, cabecera + 16));
    assert.notDeepEqual(otra.subarray(cabecera + 16, cabecera + 28), cifrada.subarray(cabecera + 16, cabecera + 28));

    await boton(p, 'Borrar todo').click();
    await expect(p.getByRole('dialog')).toHaveAccessibleDescription(
      textos.get('datos.borrar-confirma') + ' ' + textos.get('datos.borrar-pestanas'));
    await expect(cancelar(p)).toBeFocused();
    await captura('confirmar-borrado', true);
    await cancelar(p).press('Escape');
    await expect(boton(p, 'Borrar todo')).toBeFocused();
    assert.deepEqual(await leerSesion(p), inicial);
    await boton(p, 'Borrar todo').click();
    await borrar(p).click();
    await expect(estado).toContainText('Hemos borrado todo');
    assert.equal(await contarRegistros(p), 0);
    await p.getByRole('link', {name: 'Ver mi mapa'}).click();
    await expect(p.locator('.ejes')).toBeVisible();
    await expect(p.locator('.ejes .marca-punto')).toHaveCount(0);
    await datos.click();
    assert.equal(await contarRegistros(p), 0, 'Consultar el mapa no recrea el registro');

    const [selector] = await Promise.all([p.waitForEvent('filechooser'), boton(p, 'Abrir una copia').click()]);
    await selector.setFiles({name: 'pueblo.enc', buffer: cifrada, mimeType: 'application/octet-stream'});
    await expect(p.getByRole('dialog')).toHaveAccessibleDescription(/sustituye lo que tienes/);
    const contrasena = p.getByLabel('Contraseña de la copia');
    await expect(contrasena).toBeFocused();
    await captura('clave-con-foco', true);
    await contrasena.fill('Otra frase');
    await abrir(p).click();
    await expect(p.getByRole('alert')).toContainText('o el archivo está dañado');
    await expect(contrasena).toBeFocused();
    assert.equal(await contarRegistros(p), 0);
    await contrasena.fill(clave);
    await contrasena.press('Enter');
    await expect(estado).toBeFocused();
    await expect(estado).toContainText('lo que guardaste en la copia');
    const {reinicio, ...resto} = await leerSesion(p);
    assert.ok(reinicio);
    assert.deepEqual(resto, inicial);
    assert.deepEqual(JSON.parse((await descargar(p, false)).toString()), {formato, ...inicial});

    const rota = Buffer.from(cifrada);
    rota[rota.length - 1] ^= 1;
    await subir(p, rota);
    await contrasena.fill(clave);
    await abrir(p).click();
    await expect(p.getByRole('alert')).toContainText('o el archivo está dañado');
    await cancelar(p).click();
    await subir(p, abierta, 'copia.json');
    await expect(abrir(p)).toBeVisible();
    await expect(contrasena).toBeHidden();
    await interrumpirSiguienteGuardado(p);
    await abrir(p).click();
    await expect(p.getByRole('alert')).toHaveText(fallo);
    assert.deepEqual(await leerSesion(p), {reinicio, ...inicial});
    await abrir(p).click();
    await expect(estado).toContainText('lo que guardaste en la copia');
    assert.deepEqual((await leerSesion(p)).registro, inicial.registro);
    await probarDescargaAntigua(p, captura);
    await probarFormatoDesconocido(p, tamano, tema);
    assert.deepEqual(await p.evaluate(() => window.infracciones), []);
    assert.deepEqual(problemas, []);
  } finally { await p.close(); }
}

async function probarFormatoDesconocido(p, tamano, tema) {
  const original = await leerSesion(p);
  const otra = structuredClone(original);
  otra.registro.formatoAnterior = true;
  const aviso = p.locator('#aviso-copia');
  await copiar(p).focus();
  await guardarSesionDePrueba(p, otra);
  await p.evaluate(() => window.dispatchEvent(new Event('focus')));
  await expect(aviso).toHaveText(textos.get('datos.formato-ejemplo'));
  await expect(aviso).toBeFocused();
  await expect(copiar(p)).toHaveCount(0);
  await expect(p.locator('#clave-nueva')).toBeHidden();
  // Un aviso que se añada al formulario fuera de la descarga sigue a la vista.
  const ayuda = await p.locator('#descargar-copia').evaluateHandle(formulario => {
    const nota = document.createElement('p');
    nota.textContent = 'Ayuda de prueba';
    formulario.append(nota);
    return nota;
  });
  assert.ok(await ayuda.evaluate(n => n.getBoundingClientRect().height > 0));
  await ayuda.evaluate(n => n.remove());
  await comprobarReflujo(p);
  if (process.argv.includes('--capturas-formato')) {
    await p.screenshot({path: join(carpeta, '..', 'X-226', `despues-${tamano}-${tema}.jpg`),
      fullPage:true, type:'jpeg', quality:87});
  }
  // La lectura no elimina el campo que el esquema actual desconoce.
  assert.deepEqual(await leerSesion(p, false), otra);
  await guardarSesionDePrueba(p, original);
  await p.evaluate(() => window.dispatchEvent(new Event('focus')));
  await expect(copiar(p)).toBeVisible();
  await expect(p.locator('#clave-nueva')).toBeFocused();
}

async function probarDescargaAntigua(p, captura) {
  const original = await leerSesion(p);
  for (const cambiar of [
    r => { r.bancoVersion = '0.0.9'; },
    r => { r.respuestas[1].casoVersion++; },
  ]) {
    const antigua = structuredClone(original);
    cambiar(antigua.registro);
    await guardarSesionDePrueba(p, antigua);
    await p.evaluate(() => window.dispatchEvent(new Event('focus')));
    await expect(copiar(p)).toHaveAccessibleDescription(textos.get('datos.anterior-ejemplo'));
    if (antigua.registro.bancoVersion === '0.0.9') await captura('copia-antigua');
    const bytes = await descargar(p, false);
    const copia = JSON.parse(bytes.toString());
    assert.deepEqual(copia.registro, antigua.registro);
    assert.deepEqual(copia.orden, antigua.orden);
    assert.ok(!('reinicio' in copia));
    await subir(p, bytes, 'anterior.json');
    await abrir(p).click();
    await expect(p.getByRole('alert')).toContainText('No podemos abrir este archivo');
    await cancelar(p).click();
    assert.deepEqual(await leerSesion(p), antigua);
    if (antigua.registro.bancoVersion === '0.0.9') {
      const cifrada = await descargar(p, true);
      // Lectura independiente en Node aunque esta versión de la web no la pueda restaurar.
      const marca = Buffer.from('entenderse-pueblo-v1\n');
      const iv = marca.length + 16, inicio = iv + 12;
      assert.deepEqual(cifrada.subarray(0, marca.length), marca);
      const material = await crypto.subtle.importKey('raw', Buffer.from(clave), 'PBKDF2', false, ['deriveKey']);
      const llave = await crypto.subtle.deriveKey({name: 'PBKDF2', iterations: 600000, hash: 'SHA-256',
        salt: cifrada.subarray(marca.length, iv)}, material, {name: 'AES-GCM', length: 256}, false, ['decrypt']);
      const contenido = await crypto.subtle.decrypt({name: 'AES-GCM', iv: cifrada.subarray(iv, inicio),
        additionalData: marca}, llave, cifrada.subarray(inicio));
      assert.deepEqual(Buffer.from(contenido), bytes);
    }
    await guardarSesionDePrueba(p, original);
    await p.evaluate(() => window.dispatchEvent(new Event('focus')));
    await expect(p.locator('#aviso-copia')).toBeHidden();
  }
}

export async function probarArchivosInvalidos(navegador, origen) {
  const p = await navegador.newPage({viewport: {width: 320, height: 740}});
  try {
    await (await p.context().newCDPSession(p)).send('Page.setFontSizes', {fontSizes: {standard: 32}});
    await p.goto(origen + '/#datos');
    const copia = await descargar(p, false);
    const previa = await leerSesion(p);
    await comprobarReflujo(p);
    await boton(p, 'Borrar todo').press('Enter');
    const titulo = p.locator('#titulo-confirmacion');
    await expect(titulo).toBeFocused();
    await expect(titulo).toBeInViewport();
    assert.ok(await p.getByRole('dialog').evaluate(d => d.scrollTop === 0 && d.scrollWidth <= d.clientWidth));
    await titulo.press('Tab');
    await expect(cancelar(p)).toBeFocused();
    await cancelar(p).press('Escape');
    await expect(boton(p, 'Borrar todo')).toBeFocused();
    for (const cambiar of [
      c => { c.formato = 'desconocido'; },
      c => { c.registro.bancoVersion = '100.0.0'; },
      c => { c.registro.meta.datosDeEjemplo = false; },
      c => { c.registro.respuestas = [muestra.respuestas[0], muestra.respuestas[0]]; },
      c => { c.registro.respuestas = [{tipo: 'opcion', casoId: 'CA-001', casoVersion: 1, opcionId: 'CA-001-e'}]; },
      c => { c.registro.ciegas.letras.BETA = c.registro.ciegas.letras.ALFA; },
      c => { c.orden['CA-001'].pop(); },
      c => { c.registro.situaciones = ['inexistente']; },
      c => { c.registro.situaciones = ['turnos-dia', 'turnos-dia']; },
      c => { c.registro.situaciones = ['turnos-dia', 'turnos-noche']; },
      c => { c.registro.importancias.B77 = 5; },
      c => { c.registro.orientaciones.D01 = 'invertida'; },
      c => { c.registro.orientaciones.D99 = 'directa'; },
    ]) {
      const c = JSON.parse(copia.toString());
      cambiar(c);
      await subir(p, Buffer.from(JSON.stringify(c)), 'nombre-largo-del-archivo-de-prueba.json');
      await abrir(p).click();
      await expect(p.getByRole('alert')).toContainText('No podemos abrir este archivo');
      assert.ok(await p.getByRole('dialog').evaluate(d => d.scrollWidth <= d.clientWidth));
      await cancelar(p).press('Enter');
      assert.deepEqual(await leerSesion(p), previa);
    }
    for (const bytes of [Buffer.alloc(0), Buffer.alloc(1024 * 1024 + 1)]) {
      await subir(p, bytes);
      await expect(p.locator('#estado-datos')).toContainText('No podemos abrir este archivo');
      await expect(p.getByRole('dialog')).toBeHidden();
      assert.deepEqual(await leerSesion(p), previa);
    }
  } finally { await p.close(); }
}

export async function probarBorradoEntrePestanas(navegador, origen) {
  const contexto = await navegador.newContext();
  try {
    const datos = await contexto.newPage();
    const edita = await contexto.newPage();
    const escribe = await contexto.newPage();
    const frase = 'Me gusta leer en el parque';
    await datos.goto(origen + '/#datos');
    const vacia = await descargar(datos, false);
    await subir(datos, vacia);
    await expect(cancelar(datos)).toBeFocused();
    await edita.goto(origen + '/#caso-1');
    await edita.getByRole('radio', {name: 'Lo diría de otra forma'}).check();
    await edita.getByRole('textbox').fill(frase);
    await edita.getByRole('checkbox').first().check();
    await boton(edita, 'Continuar').click();
    await expect(edita).toHaveURL(/#caso-2$/);
    // La autorización para abrir la copia precede al cambio. No debe eliminar la frase.
    await abrir(datos).click();
    await expect(datos.locator('#estado-datos')).toContainText('Tus datos han cambiado');
    assert.equal((await leerSesion(datos)).registro.respuestas[0].texto, frase);
    await edita.getByRole('link', {name: 'Volver al caso anterior'}).click();
    await edita.getByRole('textbox').fill(frase + ', si hay sombra');
    await escribe.addInitScript(() => { window.BroadcastChannel = undefined; });
    await escribe.goto(origen + '/#caso-2');
    await escribe.getByRole('radio', {name: 'No lo tengo claro'}).check();
    await escribe.evaluate(retenerSiguienteApertura);
    await escribe.locator('form').evaluate(f => f.requestSubmit());
    await escribe.waitForFunction(() => typeof window.continuarApertura === 'function');
    await boton(datos, 'Borrar todo').click();
    await borrar(datos).click();
    await expect(datos.locator('#estado-datos')).toContainText('Hemos borrado todo');
    await expect(edita.locator('textarea')).toHaveValue('');
    await expect(edita.getByRole('radio', {checked: true})).toHaveCount(0);
    await escribe.evaluate(() => window.continuarApertura());
    await expect(escribe.getByRole('radio', {checked: true})).toHaveCount(0);
    await expect(escribe.locator('form')).toHaveJSProperty('inert', false);
    assert.equal(await contarRegistros(datos), 0);
    await datos.reload();
    await expect(copiar(datos)).toBeVisible();
    assert.equal(await contarRegistros(datos), 0);
    await edita.getByRole('radio', {name: 'No lo tengo claro'}).check();
    await boton(edita, 'Continuar').click();
    await expect(edita).toHaveURL(/#caso-2$/);
    const actual = await leerSesion(edita);
    assert.deepEqual(actual.registro.respuestas.map(r => r.tipo), ['no-claro']);
    assert.ok(!JSON.stringify(actual).includes(frase));
    // Una transacción abortada tras clear tampoco puede anunciar un borrado.
    await datos.reload();
    await boton(datos, 'Borrar todo').click();
    await datos.evaluate(() => {
      const borrar = IDBObjectStore.prototype.clear;
      IDBObjectStore.prototype.clear = function () {
        IDBObjectStore.prototype.clear = borrar;
        const resultado = borrar.call(this);
        resultado.onsuccess = () => this.transaction.abort();
        return resultado;
      };
    });
    await borrar(datos).click();
    await expect(datos.getByRole('alert')).toHaveText(fallo);
    assert.deepEqual(await leerSesion(datos), actual);
    await cancelar(datos).click();
    // Al descartar una confirmación con la apertura de IndexedDB pendiente no se sustituye el registro.
    await subir(datos, vacia);
    await expect(abrir(datos)).toBeVisible();
    await datos.evaluate(retenerSiguienteApertura);
    await abrir(datos).evaluate(b => b.click());
    await datos.waitForFunction(() => typeof window.continuarApertura === 'function');
    await cancelar(datos).press('Escape');
    await datos.evaluate(() => window.continuarApertura());
    assert.deepEqual(await leerSesion(datos), actual);
  } finally { await contexto.close(); }
}

// El segundo borrado deja el mismo registro vacío. La escritura que empezó antes debe caducar.
export async function probarSegundoBorrado(navegador, origen, tamano, tema, etapa) {
  const movil = tamano === 'movil';
  const contexto = await navegador.newContext({
    viewport: movil ? {width: 360, height: 800} : {width: 1366, height: 900},
    colorScheme: tema === 'claro' ? 'light' : 'dark', isMobile: movil, hasTouch: movil,
    locale: 'es-ES', reducedMotion: 'reduce',
  });
  try {
    // Dos sorteos iguales siguen perteneciendo a sesiones distintas.
    await contexto.addInitScript(() => { Math.random = () => 0.75; });
    const datos = await contexto.newPage();
    await datos.goto(origen + '/#datos');
    const activar = b => movil ? b.tap() : b.press('Enter');
    const captura = async (p, nombre, fullPage) => {
      const destino = fileURLToPath(new URL('./capturas/X-247/', import.meta.url));
      await mkdir(destino, {recursive: true});
      await p.evaluate(() => document.fonts.ready);
      await comprobarReflujo(p);
      await p.screenshot({path: join(destino, [nombre, tamano, tema].join('-') + '.jpg'),
        fullPage, type: 'jpeg', quality: 85, animations: 'disabled'});
    };
    const vaciar = async (primera = false) => {
      await activar(boton(datos, 'Borrar todo'));
      if (primera && etapa === 'despues') await captura(datos, 'confirmar', false);
      await activar(borrar(datos));
      await expect(datos.locator('#estado-datos')).toBeVisible();
      await expect(datos.locator('#estado-datos')).toContainText('Hemos borrado todo');
      assert.equal(await contarRegistros(datos), 0);
    };
    await vaciar(true);
    const edita = await contexto.newPage();
    await edita.goto(origen + '/#caso-1');
    const frase = 'Me gusta leer al salir del taller.';
    await edita.getByRole('radio', {name: 'Lo diría de otra forma'}).check();
    await edita.getByRole('textbox').fill(frase);
    await edita.getByRole('checkbox').first().check();
    const copia = await contexto.newPage();
    await copia.goto(origen + '/#datos');
    await copia.locator('#clave-nueva').fill(clave);
    await contexto.setOffline(true);
    await edita.evaluate(retenerSiguienteApertura);
    const formulario = await edita.locator('form').elementHandle();
    await formulario.evaluate(f => f.requestSubmit());
    await edita.waitForFunction(() => !!window.continuarApertura);
    await vaciar();
    if (etapa !== 'antes') {
      await expect(edita.locator('textarea')).toHaveValue('');
      await expect(edita.getByRole('radio', {checked: true})).toHaveCount(0);
      const aviso = edita.locator('#estado-datos');
      await expect(aviso).toBeFocused();
      await expect(aviso).toBeInViewport();
      await expect(aviso).toHaveText(textos.get('datos.borrado-otra'));
      await expect(copia.locator('#clave-nueva')).toHaveValue('');
      await expect(copia.locator('#estado-datos')).toHaveText(textos.get('datos.borrado-otra'));
    }
    if (etapa) await captura(edita, etapa, true);
    await edita.evaluate(() => window.continuarApertura());
    await expect.poll(() => formulario.evaluate(f => f.inert)).toBe(false);
    if (etapa === 'antes') {
      assert.equal((await leerSesion(edita)).registro.respuestas[0].texto, frase);
      return;
    }
    assert.equal(await contarRegistros(datos), 0);
    await expect(edita).toHaveURL(/#caso-1$/);
    await edita.getByRole('radio', {name: 'No lo tengo claro'}).check();
    await activar(boton(edita, 'Continuar'));
    await expect(edita).toHaveURL(/#caso-2$/);
    assert.deepEqual((await leerSesion(datos)).registro.respuestas.map(r => r.tipo), ['no-claro']);
  } finally { await contexto.close(); }
}

// La transacción ya terminó, pero esta pestaña aún no ha recibido la confirmación.
export async function probarConfirmacionTrasBorrado(navegador, origen) {
  const contexto = await navegador.newContext();
  try {
    const edita = await contexto.newPage();
    await edita.goto(origen + '/#caso-1');
    await edita.getByRole('radio', {name: 'Lo diría de otra forma'}).check();
    await edita.getByRole('textbox').fill('Solo por las tardes.');
    await edita.getByRole('checkbox').first().check();
    await edita.evaluate(() => {
      const poner = IDBObjectStore.prototype.put;
      IDBObjectStore.prototype.put = function (...args) {
        IDBObjectStore.prototype.put = poner;
        const transaccion = this.transaction;
        const confirmar = transaccion.oncomplete;
        transaccion.oncomplete = evento => { window.confirmarGuardado = () => confirmar.call(transaccion, evento); };
        return poner.apply(this, args);
      };
    });
    const formulario = await edita.locator('form').elementHandle();
    await formulario.evaluate(f => f.requestSubmit());
    await edita.waitForFunction(() => !!window.confirmarGuardado);
    const datos = await contexto.newPage();
    await datos.goto(origen + '/#datos');
    assert.equal((await leerSesion(datos)).registro.respuestas.length, 1);
    // El aviso debe bastar aunque esta pestaña ya no tenga acceso al almacén.
    await edita.evaluate(() => { IDBFactory.prototype.open = () => { throw new Error('Almacén no disponible'); }; });
    await boton(datos, 'Borrar todo').click();
    await borrar(datos).click();
    await expect(edita.locator('#estado-datos')).toHaveText(textos.get('datos.borrado-otra'));
    await edita.evaluate(() => window.confirmarGuardado());
    await expect.poll(() => formulario.evaluate(f => f.inert)).toBe(false);
    assert.equal(await contarRegistros(datos), 0);
    assert.equal(await edita.locator('textarea').inputValue(), '');
    await expect(edita.locator('#estado-datos')).toBeFocused();
  } finally { await contexto.close(); }
}

export async function probarCopiaTemporal(navegador, origen) {
  const p = await navegador.newPage();
  try {
    await p.addInitScript(() => {
      IDBFactory.prototype.open = () => { throw new Error('Almacén no disponible'); };
    });
    await p.goto(origen + '/#caso-1');
    await p.getByRole('radio', {name: 'No lo tengo claro'}).check();
    await boton(p, 'Continuar').click();
    await expect(p).toHaveURL(/#caso-2$/);
    await p.getByRole('link', {name:'Tus datos'}).click();
    await expect(boton(p, 'Borrar todo')).toHaveCount(0);
    await expect(boton(p, 'Abrir una copia')).toHaveCount(0);
    const copia = JSON.parse((await descargar(p, false)).toString());
    assert.deepEqual(copia.registro.respuestas.map(r => r.tipo), ['no-claro']);
    // Una clave solicitada nunca pasa a una copia en claro por un fallo del cifrado.
    const descargas = [];
    p.on('download', d => descargas.push(d.suggestedFilename()));
    await p.evaluate(() => { crypto.subtle.encrypt = async () => { throw new Error('Fallo de prueba'); }; });
    await p.getByLabel('Contraseña (opcional)').fill(clave);
    await p.getByLabel('Repite la contraseña').fill(clave);
    await copiar(p).click();
    await expect(p.locator('#estado-datos')).toHaveText(fallo);
    await expect(copiar(p)).toHaveText('Descargar con contraseña');
    assert.deepEqual(descargas, []);
  } finally { await p.close(); }
}
