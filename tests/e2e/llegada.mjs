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
    await expect(largo).toHaveAccessibleDescription('Pueblo · 4 de 9 casos vistos');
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
