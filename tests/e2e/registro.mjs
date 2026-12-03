import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import casos from '../../data/ejemplo/casos.json' with { type: 'json' };
import muestra from '../../data/ejemplo/registro.json' with { type: 'json' };
import { leerSesion } from './tarjeta.mjs';

const aviso = 'Al entrar, tu navegador guarda la fecha, el orden de las opciones, la orientación del mapa y las letras de las propuestas. Guarda cada respuesta cuando la confirmas.';

function comprobarMeta(meta, fecha) {
  assert.deepEqual(meta, {
    tipo: 'registro', version: '0.1.0', contrato: casos.meta.contrato, fecha,
    generadoPor: 'Entenderse (navegador)', datosDeEjemplo: casos.meta.datosDeEjemplo,
  });
}

export async function probarFechasRegistro(navegador, origen) {
  for (const [zona, apertura, fechaInicial, confirmacion, fechaGuardada] of [
    ['Europe/Madrid', '2026-12-31T22:55Z', '2026-12-31', '2026-12-31T23:05Z', '2027-01-01'],
    ['Atlantic/Canary', '2026-12-31T22:55Z', '2026-12-31', '2026-12-31T23:05Z', '2026-12-31'],
    ['Europe/Madrid', '2026-06-30T22:05Z', '2026-07-01', '2026-06-30T22:15Z', '2026-07-01'],
    ['Atlantic/Canary', '2026-06-30T22:55Z', '2026-06-30', '2026-06-30T23:05Z', '2026-07-01'],
  ]) {
    const pagina = await navegador.newPage({ timezoneId: zona });
    try {
      await pagina.clock.setFixedTime(new Date(apertura));
      await pagina.goto(origen);
      await expect(pagina.getByRole('contentinfo').locator('p')).toHaveText(aviso);
      const inicial = await leerSesion(pagina);
      comprobarMeta(inicial.registro.meta, fechaInicial);
      assert.deepEqual(inicial.registro.respuestas, []);
      assert.equal(inicial.orden['CA-001'].length, 4);
      await pagina.getByRole('link', { name: 'Empezar' }).click();
      await pagina.clock.setFixedTime(new Date(confirmacion));
      await pagina.getByRole('radio', { name: 'No lo tengo claro' }).check();
      await pagina.getByRole('button', { name: 'Continuar', exact: true }).click();
      await expect(pagina.locator('#titulo')).toHaveText('¿Qué turno pedirías para el equipo?');
      const confirmada = await leerSesion(pagina);
      comprobarMeta(confirmada.registro.meta, fechaGuardada);
      assert.equal(confirmada.registro.respuestas[0].momento, new Date(confirmacion).toISOString());
      await pagina.clock.setFixedTime(new Date('2027-01-10T12:00Z'));
      await pagina.reload();
      await expect(pagina.locator('#titulo')).toHaveText('¿Qué turno pedirías para el equipo?');
      assert.deepEqual(await leerSesion(pagina), confirmada, 'Solo consultar conserva la fecha y el registro completo');
      await pagina.getByRole('button', { name: 'Saltar', exact: true }).click();
      await expect(pagina.locator('#titulo')).toHaveText('Tu mapa');
      const segunda = await leerSesion(pagina);
      comprobarMeta(segunda.registro.meta, '2027-01-10');
      assert.deepEqual(segunda.registro.respuestas[0], confirmada.registro.respuestas[0]);
      assert.equal(segunda.registro.respuestas[1].tipo, 'saltar');
    } finally { await pagina.close(); }
  }
}

export async function guardarSesionDePrueba(pagina, sesion) {
  await pagina.evaluate(datos => new Promise((resolve, reject) => {
    const abrir = indexedDB.open('entenderse-ejemplo');
    abrir.onerror = () => reject(abrir.error);
    abrir.onsuccess = () => {
      const base = abrir.result;
      const transaccion = base.transaction('sesiones', 'readwrite');
      transaccion.objectStore('sesiones').put(datos, 'biblioteca');
      transaccion.oncomplete = () => { base.close(); resolve(); };
      transaccion.onabort = () => { base.close(); reject(transaccion.error); };
    };
  }), sesion);
}

export async function probarRegistroAnterior(navegador, origen) {
  const pagina = await navegador.newPage({ timezoneId: 'Europe/Madrid' });
  try {
    await pagina.clock.setFixedTime(new Date('2027-01-10T12:00Z'));
    await pagina.goto(origen);
    await expect(pagina.getByRole('link', { name: 'Empezar' })).toBeVisible();
    const anterior = await leerSesion(pagina);
    anterior.registro.meta = { ...muestra.meta, fecha: '2026-12-28' };
    anterior.registro.idioma = 'gl';
    anterior.registro.respuestas = [
      { tipo: 'libre', casoId: 'CA-001', casoVersion: 1, texto: 'Abrir dos tardes.', parecidaA: ['CA-001-a'], propuestaIA: false },
      { tipo: 'no-claro', casoId: 'CA-002', casoVersion: 1 },
    ];
    for (const conMomento of [false, true]) {
      if (conMomento) {
        anterior.registro.respuestas[0].momento = '2026-12-31T23:05:00Z';
        anterior.registro.respuestas[1].momento = '2027-01-01T00:30:00+02:00';
      }
      await guardarSesionDePrueba(pagina, anterior);
      await pagina.reload();
      await expect(pagina.getByRole('link', { name: 'Ver mi mapa', exact: true })).toBeVisible();
      const actual = await leerSesion(pagina);
      comprobarMeta(actual.registro.meta, conMomento ? '2027-01-01' : '2026-12-28');
      assert.deepEqual(actual, { ...anterior, registro: { ...anterior.registro, meta: actual.registro.meta } });
    }
  } finally { await pagina.close(); }
}

export async function capturarAvisoRegistro(navegador, origen, etapa = 'despues') {
  const carpeta = fileURLToPath(new URL('./capturas/X-214/', import.meta.url));
  await mkdir(carpeta, { recursive: true });
  for (const [tamano, width, height] of [['movil', 360, 800], ['escritorio', 1366, 900]]) {
    for (const [tema, colorScheme] of [['claro', 'light'], ['oscuro', 'dark']]) {
      const pagina = await navegador.newPage({ viewport: { width, height }, colorScheme, locale: 'es', reducedMotion: 'reduce' });
      try {
        await pagina.goto(origen);
        const pie = pagina.getByRole('contentinfo');
        await expect(pie).toContainText(etapa === 'antes' ? 'Al continuar, tu respuesta se guarda en este navegador.' : aviso);
        await pagina.evaluate(() => document.fonts.ready);
        await pagina.screenshot({ path: join(carpeta, [etapa, tamano, tema].join('-') + '.jpg'),
          type: 'jpeg', quality: 87, fullPage: true, animations: 'disabled' });
      } finally { await pagina.close(); }
    }
  }
}
