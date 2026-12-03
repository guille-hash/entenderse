import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';

// Estas pruebas verifican el guion inicial de app/index.html. Necesita a.salto y #titulo en el HTML estático.
const capturas = fileURLToPath(new URL('./capturas/X-217/', import.meta.url));

export function retenerSiguienteApertura() {
  const abrir = IDBFactory.prototype.open;
  IDBFactory.prototype.open = function (...args) {
    const solicitud = abrir.apply(this, args);
    if (args[0] === 'entenderse-ejemplo') {
      IDBFactory.prototype.open = abrir;
      solicitud.addEventListener('success', evento => {
        evento.stopImmediatePropagation();
        window.continuarApertura = () => solicitud.dispatchEvent(new Event('success'));
      }, {once: true});
    }
    return solicitud;
  };
}

export async function probarFocoInicial(navegador, origen, tamano, tema, etapa) {
  const movil = tamano === 'movil';
  const contexto = await navegador.newContext({
    viewport: movil ? {width: 360, height: 800} : {width: 1366, height: 900},
    colorScheme: tema === 'claro' ? 'light' : 'dark', reducedMotion: 'reduce', locale: 'es-ES',
    isMobile: movil, hasTouch: movil,
  });
  try {
    // Retiene solo la primera apertura, justo antes de que la aplicación pueda leer el registro.
    await contexto.addInitScript(retenerSiguienteApertura);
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

async function saltarDuranteLaDescarga(pagina, destino) {
  let modulo;
  await pagina.route('**/assets/*.js', ruta => { modulo = ruta; }, {times: 1});
  await pagina.goto(destino, {waitUntil: 'commit'});
  await expect.poll(() => Boolean(modulo), {message: 'La descarga del módulo debe estar retenida'}).toBe(true);
  const titulo = pagina.getByRole('heading', {level: 1});
  await expect(titulo).toHaveText('Pueblo de ejemplo · Entenderse');
  const entradas = await pagina.evaluate(() => history.length);
  await pagina.keyboard.press('Tab');
  const salto = pagina.getByRole('link', {name: 'Ir al contenido'});
  await expect(salto).toBeFocused();
  await expect(salto).toHaveAttribute('href', new URL(destino).hash);
  await pagina.keyboard.press('Enter');
  await expect(titulo).toBeFocused();
  await expect(pagina).toHaveURL(destino);
  expect(await pagina.evaluate(() => history.length)).toBe(entradas);
  await modulo.continue();
}

export async function probarSaltoAntesDelModulo(navegador, origen, tamano, tema, capturar) {
  const movil = tamano === 'movil';
  const pagina = await navegador.newPage({
    viewport: movil ? {width: 360, height: 800} : {width: 1366, height: 900},
    colorScheme: tema === 'claro' ? 'light' : 'dark', reducedMotion: 'reduce', locale: 'es-ES',
    isMobile: movil, hasTouch: movil,
  });
  try {
    const procedencia = origen + '/marca.svg';
    const destino = origen + '/?lang=eu#caso-1';
    if (capturar) await pagina.addInitScript(() => { Math.random = () => .75; });
    await pagina.goto(procedencia);
    await saltarDuranteLaDescarga(pagina, destino);
    const titulo = pagina.getByRole('heading', {level: 1});
    await expect(titulo).toHaveText('¿Qué horario propondrías?');
    await expect(titulo).toBeFocused();
    await expect(pagina).toHaveURL(destino);
    if (capturar) {
      const carpeta = fileURLToPath(new URL('./capturas/X-218/', import.meta.url));
      await mkdir(carpeta, {recursive: true});
      await pagina.evaluate(() => document.fonts.ready);
      await pagina.screenshot({path: join(carpeta, `despues-${tamano}-${tema}.jpg`), type: 'jpeg', quality: 86});
    }
    await pagina.goBack();
    await expect(pagina).toHaveURL(procedencia);
    await pagina.goForward();
    await expect(pagina).toHaveURL(destino);
    await expect(titulo).toHaveText('¿Qué horario propondrías?');
    expect(await pagina.evaluate(() => navigation.canGoForward)).toBe(false);
  } finally { await pagina.close(); }
}

export async function probarEntradaAlAncla(navegador, origen) {
  const pagina = await navegador.newPage();
  try {
    // Una entrada directa en el ancla desde otro documento debe abrir la portada de esta web.
    await pagina.goto(origen + '/marca.svg');
    await pagina.goto(origen + '/?lang=gl#contenido');
    const titulo = pagina.getByRole('heading', {level: 1});
    await expect(titulo).toHaveText('Pueblo de ejemplo');
    await expect(pagina).toHaveURL(origen + '/?lang=gl');
    await pagina.goBack();
    await expect(pagina).toHaveURL(origen + '/marca.svg');

    // Un navegador sin la API de navegación también vuelve al origen con un solo Atrás.
    await pagina.addInitScript(() => Object.defineProperty(window, 'navigation', {value: undefined}));
    const destino = origen + '/?lang=gl#ejemplo';
    await saltarDuranteLaDescarga(pagina, destino);
    await expect(titulo).toHaveText('El mapa de una persona ficticia');
    await expect(titulo).toBeFocused();
    await expect(pagina).toHaveURL(destino);
    await pagina.goBack();
    await expect(pagina).toHaveURL(origen + '/marca.svg');
    await pagina.goForward();
    await expect(pagina).toHaveURL(destino);
    await expect(titulo).toHaveText('El mapa de una persona ficticia');

    // El enlace debe seguir al caso también al navegar dentro del mismo documento.
    await pagina.getByRole('link', {name: 'Volver a la portada'}).click();
    await pagina.getByRole('link', {name: 'Comezar'}).click();
    await expect(titulo).toHaveText('¿Qué horario propondrías?');
    const salto = pagina.getByRole('link', {name: 'Ir al contenido'});
    await expect(salto).toHaveAttribute('href', '#caso-1');
    await salto.focus();
    const entradas = await pagina.evaluate(() => history.length);
    const [otra] = await Promise.all([
      pagina.context().waitForEvent('page', {timeout: 5000}),
      salto.click({modifiers: ['ControlOrMeta']}),
    ]);
    try {
      const caso = origen + '/?lang=gl#caso-1';
      await expect(otra.getByRole('heading', {level: 1})).toHaveText('¿Qué horario propondrías?');
      await expect(otra).toHaveURL(caso);
      await expect(pagina).toHaveURL(caso);
      await expect(salto).toBeFocused();
      expect(await pagina.evaluate(() => history.length)).toBe(entradas);
    } finally { await otra.close(); }
  } finally { await pagina.close(); }
}

export async function probarRecargaDelAncla(navegador, origen, tamano, tema, capturar) {
  const movil = tamano === 'movil';
  const pagina = await navegador.newPage({
    viewport: movil ? {width: 360, height: 800} : {width: 1366, height: 900},
    colorScheme: tema === 'claro' ? 'light' : 'dark', reducedMotion: 'reduce', locale: 'es-ES',
    isMobile: movil, hasTouch: movil,
  });
  try {
    const portada = origen + '/?lang=gl';
    const caso = portada + '#caso-2';
    await pagina.goto(caso);
    const titulo = pagina.locator('#titulo');
    await expect(titulo).toHaveText('¿Qué turno pedirías para el equipo?');
    await pagina.evaluate(() => { location.hash = 'contenido'; });
    await expect(titulo).toHaveText('Pueblo de ejemplo');
    await pagina.reload();
    await expect(titulo).toHaveText('Pueblo de ejemplo');
    await expect(pagina).toHaveURL(portada);
    await expect(titulo).toBeFocused();
    if (capturar) {
      const carpeta = fileURLToPath(new URL('./capturas/X-220/', import.meta.url));
      await mkdir(carpeta, {recursive: true});
      await pagina.evaluate(() => document.fonts.ready);
      await pagina.screenshot({path: join(carpeta, `despues-${tamano}-${tema}.jpg`), type: 'jpeg', quality: 86});
    }
    await pagina.goBack();
    await expect(pagina).toHaveURL(caso);
    await expect(titulo).toHaveText('¿Qué turno pedirías para el equipo?');
    await pagina.goForward();
    await expect(pagina).toHaveURL(portada);
    await expect(titulo).toHaveText('Pueblo de ejemplo');
  } finally { await pagina.close(); }
}
