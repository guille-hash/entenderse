import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { leerTextosRecorrido } from '../../app/textos-recorrido.ts';
import { comprobarReflujo } from './accesibilidad.mjs';
import { guardarSesionDePrueba } from './registro.mjs';
import { leerSesion } from './tarjeta.mjs';

const carpeta = fileURLToPath(new URL('./capturas/X-207/', import.meta.url));
const enlace = (p, name) => p.getByRole('link', {name, exact: true});
const boton = (p, name) => p.getByRole('button', {name, exact: true});
const saltos = leerTextosRecorrido().find(t => t.id === 'vacio.saltos').es;

export async function probarPausa(navegador, origen, tamano, tema, etapa) {
  const movil = tamano === 'movil';
  const contexto = await navegador.newContext({
    viewport: movil ? {width: 360, height: 800} : {width: 1366, height: 900},
    colorScheme: tema === 'claro' ? 'light' : 'dark', hasTouch: movil, locale: 'es', reducedMotion: 'reduce',
  });
  try {
    const p = await contexto.newPage();
    const otra = await contexto.newPage();
    const corto = p.locator('#ir-corto');
    const largo = p.locator('#ir-largo');
    const captura = async nombre => {
      if (!etapa) return;
      const destino = fileURLToPath(new URL('./capturas/X-231/', import.meta.url));
      await mkdir(destino, {recursive: true});
      await p.evaluate(() => window.scrollTo(0, 0));
      await p.screenshot({path: join(destino, [etapa, nombre, tamano, tema].join('-') + '.jpg'),
        type: 'jpeg', quality: 85, fullPage: true, animations: 'disabled'});
    };
    await p.goto(origen);
    await corto.focus();
    await otra.goto(origen + '/#caso-2');
    await otra.locator('input[value="no-claro"]').check();
    await Promise.all([p, otra].map(pagina => pagina.evaluate(() => document.fonts.ready)));
    await contexto.setOffline(true);
    await boton(otra, 'Ver mi mapa').click();
    await expect(corto).toHaveText('Seguir por el caso 1');
    await expect(corto).toBeFocused();
    const previa = (await leerSesion(p)).registro.respuestas[0];
    await otra.close();
    await captura('pausa');
    if (etapa !== 'antes') {
      await expect(corto).toHaveAccessibleName('Seguir por el caso 1 Biblioteca · 1 de 2 casos vistos');
      await expect(corto).toHaveAccessibleDescription('Queda cerca de un minuto');
      await expect(largo).toHaveAccessibleName('Seguir por el caso 1 Pueblo · 1 de 9 casos vistos');
      await expect(largo).toHaveAccessibleDescription('Quedan unos 7 min');
    }
    // El primer caso quedó pendiente. Al confirmarlo, el segundo conserva incluso su fecha.
    await (movil ? corto.tap() : corto.press('Enter'));
    await p.locator('input[type=radio][value="CA-001-a"]').check();
    await boton(p, 'Continuar').click();
    await expect(p).toHaveURL(etapa === 'antes' ? /#caso-2$/ : /#mapa$/);
    assert.deepEqual((await leerSesion(p)).registro.respuestas[0], previa);
    await p.locator('.marca').click();
    await expect(largo).toHaveAttribute('href', '#pueblo-3');
    await expect(corto).toHaveAccessibleDescription('Biblioteca · 2 de 2 casos vistos');
    await captura('biblioteca');
    if (etapa === 'antes') return;
    await expect(largo).toHaveAccessibleDescription('Pueblo · 2 de 9 casos vistos Quedan unos 6 min');
    if (!movil) assert.equal((await corto.boundingBox()).height, (await largo.boundingBox()).height);
    await p.setViewportSize({width: 320, height: 740});
    await p.evaluate(() => document.documentElement.style.fontSize = '200%');
    await comprobarReflujo(p);
    await p.evaluate(() => { location.hash = 'plaza-2'; });
    await boton(p, 'Saltar').click();
    await expect(p).toHaveURL(/#mapa$/);
    const salto = (await leerSesion(p)).registro.respuestas.at(-1);
    await p.locator('a[href="#plaza-1"]').click();
    await boton(p, 'Saltar').click();
    await expect(p).toHaveURL(/#mapa$/);
    assert.deepEqual((await leerSesion(p)).registro.respuestas.at(-2), salto);
  } finally { await contexto.close(); }
}

export async function probarLlegada(navegador, origen, tamano, tema, capturar) {
  const movil = tamano === 'movil';
  const contexto = await navegador.newContext({
    viewport: movil ? {width: 360, height: 800} : {width: 1366, height: 900},
    colorScheme: tema === 'claro' ? 'light' : 'dark', hasTouch: movil, locale: 'es', reducedMotion: 'reduce',
  });
  const activar = control => movil ? control.tap() : control.press('Enter');
  const captura = async (p, nombre) => {
    await comprobarReflujo(p);
    if (!capturar) return;
    await mkdir(carpeta, {recursive: true});
    await p.evaluate(async () => { await document.fonts.ready; window.scrollTo(0, 0); });
    await p.screenshot({path: join(carpeta, ['despues', nombre, tamano, tema].join('-') + '.jpg'),
      fullPage: nombre === 'portada', type: 'jpeg', quality: 85, animations: 'disabled'});
  };
  const errores = [];
  contexto.on('weberror', e => errores.push(e.error().message));
  try {
    const mapa = await contexto.newPage();
    const p = await contexto.newPage();
    await mapa.goto(origen + '/#mapa');
    const estado = mapa.locator('.estado-mapa');
    const seguir = mapa.locator('[data-lectura="seguir-mapa"]');
    await expect(estado).toContainText('Aún no has respondido');
    await expect(seguir).toHaveAttribute('href', '#pueblo-1');
    await captura(mapa, 'sin-respuestas');
    await seguir.focus();
    await p.goto(origen + '/#caso-999');
    await expect(p.locator('h1')).toHaveText('Esta página no existe.');
    await activar(enlace(p, 'Volver a la portada'));
    const largo = p.locator('[data-lectura="pueblo"]');
    await expect(enlace(p, 'Empezar')).toHaveAccessibleDescription('Biblioteca · 2 casos · unos 2 min');
    await expect(largo).toHaveAccessibleDescription('Pueblo · 9 casos · unos 8 min');
    await captura(p, 'portada');
    await activar(p.locator('.guia-inicio summary'));
    await expect(p.getByText(/No es una encuesta/)).toBeVisible();
    await expect(p.getByText(/Ninguna respuesta sale/)).toBeVisible();
    await comprobarReflujo(p);
    await p.evaluate(() => document.fonts.ready);
    contexto.on('request', r => {
      if (r.url() !== origen + '/marca.svg' || r.method() !== 'GET') errores.push(r.url());
    });
    await activar(largo);
    await expect(p).toHaveURL(/#pueblo-1$/);
    await activar(boton(p, 'Saltar'));
    await expect(estado).toContainText(saltos);
    await expect(seguir).toHaveAttribute('href', '#pueblo-2');
    await expect(seguir).toBeFocused();
    await expect(mapa.locator('.ejes')).not.toContainText('duda');
    await activar(enlace(p, 'Volver al caso anterior'));
    const dudar = async (numero, destino = 'Continuar') => {
      await expect(p.locator('.opcion input').first()).toHaveAttribute('value', new RegExp('^CA-00' + numero + '-'));
      await p.locator('input[value="no-claro"]').check();
      await activar(boton(p, destino));
    };
    await dudar(1);
    await dudar(2);
    await expect(mapa.locator('[data-eje="D01"]')).toContainText('0 respuestas · 2 dudas');
    await expect(estado).toContainText('No lo tengo claro');
    await expect(mapa.locator('.leyenda')).toBeHidden();
    await expect(seguir).toBeFocused();
    await expect(p).toHaveURL(/#pueblo-3$/);
    await activar(p.locator('.marca'));
    await activar(enlace(p, 'Ver mi mapa'));
    await expect(p.locator('.estado-mapa')).toContainText('No lo tengo claro');
    await captura(p, 'dudas');

    await contexto.setOffline(true);
    await expect(p.locator('#estado-conexion')).toContainText('se guarda en este navegador');
    await activar(enlace(p, 'Responder los casos de la plaza'));
    await dudar(4);
    await dudar(5, 'Ver mi mapa');
    await activar(enlace(p, 'Volver a la portada'));
    await expect(largo).toHaveAccessibleDescription('Pueblo · 4 de 9 casos vistos Quedan unos 4 min');
    await expect(largo).toHaveText('Seguir por el caso 3');
    const anteriores = (await leerSesion(p)).registro.respuestas;
    await activar(largo);
    for (const numero of [3, 6, 7, 8, 9]) await dudar(numero);
    await expect(p.locator('h1')).toHaveText('Lo que más te importa');
    await activar(boton(p, 'Ver mi mapa'));
    await expect(p.locator('.estado-mapa')).toContainText('No lo tengo claro');
    const respuestas = (await leerSesion(p)).registro.respuestas;
    assert.equal(respuestas.length, 9);
    assert.ok(respuestas.every(r => r.tipo === 'no-claro'));
    assert.deepEqual(respuestas.slice(0, 4), anteriores, 'No se vuelven a confirmar los casos compartidos');
    await expect(seguir).toHaveText('Revisar los casos del pueblo');
    await expect(seguir).toHaveAttribute('href', '#pueblo-1');
    await expect(seguir).toBeFocused();
    await expect(mapa.locator('.marca-punto, .punto-plano')).toHaveCount(0);
    await activar(enlace(p, 'Comparar mis respuestas'));
    await expect(p.locator('.aviso-comparacion')).toContainText('Dudar es una respuesta válida');
    await expect(p.locator('.propuesta')).toHaveCount(0);
    await activar(enlace(p, 'Ver la tarjeta para compartir'));
    await expect(p.locator('h1')).toHaveText('Tarjeta para compartir');
    await expect(p.locator('#guardar-postal')).toHaveCount(0);
    await activar(p.locator('.marca'));
    await expect(largo).toHaveText('Revisar los casos del pueblo');
    await expect(largo).toHaveAttribute('href', '#pueblo-1');
    await expect(largo).toHaveAccessibleDescription('Pueblo · 9 de 9 casos vistos');
    // Si las versiones ya no sirven, el mapa explica la ausencia sin contar las dudas antiguas.
    const antigua = await leerSesion(p);
    for (const r of antigua.registro.respuestas) r.casoVersion++;
    const actualizar = async pagina => {
      await guardarSesionDePrueba(p, antigua);
      await pagina.evaluate(() => window.dispatchEvent(new Event('focus')));
    };
    await actualizar(mapa);
    await expect(estado).toContainText('versión anterior');
    await expect(mapa.locator('.ejes')).not.toContainText('duda');
    assert.deepEqual((await leerSesion(mapa)).registro.respuestas, antigua.registro.respuestas);
    antigua.registro.respuestas[0] = {...respuestas[0], tipo: 'saltar'};
    await actualizar(mapa);
    await expect(estado).toContainText(saltos);
    await expect(estado).toContainText('versión anterior');
    antigua.registro.respuestas[1] = respuestas[1];
    await actualizar(mapa);
    await expect(estado).toContainText('No lo tengo claro');
    await expect(estado).toContainText('versión anterior');
    for (const i of [0, 1]) antigua.registro.respuestas[i] = {
      ...respuestas[i], tipo: 'opcion', opcionId: respuestas[i].casoId + '-a',
    };
    await actualizar(mapa);
    await expect(mapa.locator('[data-eje="D01"] .marca-punto')).toHaveCount(1);
    await expect(estado).toContainText('versión anterior');
    await expect(estado).not.toContainText('No lo tengo claro');
    await captura(mapa, 'version');

    // Mismo número de casos pendientes, distinta extensión. Una versión antigua sigue pendiente.
    for (const [ids, minutos] of [[['CA-003', 'CA-005', 'CA-009'], 2], [['CA-001', 'CA-002', 'CA-006'], 3]]) {
      antigua.registro.respuestas = respuestas.map(r => ids.includes(r.casoId) ? {...r, casoVersion: r.casoVersion + 1} : r);
      await actualizar(p);
      await expect(p.locator('#largo')).toHaveText('Pueblo · 6 de 9 casos vistos');
      await expect(p.locator('#tiempo-largo')).toHaveText(`Quedan unos ${minutos} min`);
      assert.deepEqual((await leerSesion(p)).registro.respuestas, antigua.registro.respuestas);
    }

    // Desde un enlace al último caso se vuelve al primer hueco antes de pedir los pesos.
    antigua.registro.respuestas = respuestas.filter(r => !['CA-003', 'CA-009'].includes(r.casoId));
    await actualizar(p);
    await expect(largo).toHaveAttribute('href', '#pueblo-3');
    await p.evaluate(() => { location.hash = 'pueblo-9'; });
    await dudar(9);
    await expect(p).toHaveURL(/#pueblo-3$/);
    await dudar(3);
    await expect(p.locator('h1')).toHaveText('Lo que más te importa');
    assert.equal((await leerSesion(p)).registro.respuestas.length, 9);
    assert.deepEqual(errores, []);
  } finally { await contexto.close(); }
}

export async function probarConexionTemporal(navegador, origen) {
  const p = await navegador.newPage({viewport: {width: 320, height: 740}});
  try {
    await p.addInitScript(() => Object.defineProperty(window, 'indexedDB', {value: undefined}));
    await p.goto(origen);
    await p.locator('.guia-inicio summary').click();
    await expect(p.locator('main')).not.toContainText('se guardan solo en este navegador');
    await enlace(p, 'Empezar').click();
    await p.locator('input[value="libre"]').check();
    const texto = p.getByRole('textbox');
    await texto.fill('Una tarde a la semana.');
    for (const sinRed of [true, false]) {
      await p.context().setOffline(sinRed);
      const aviso = p.locator('#estado-conexion');
      await expect(aviso).toContainText(sinRed ? 'perderás los cambios hechos solo aquí' : 'hasta que cierres o recargues');
      await expect(texto).toBeFocused();
      await expect(texto).toHaveValue('Una tarde a la semana.');
      await comprobarReflujo(p);
    }
  } finally { await p.close(); }
}
