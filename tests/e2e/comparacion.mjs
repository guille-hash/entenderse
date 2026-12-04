import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import muestra from '../../data/ejemplo/registro.json' with { type: 'json' };
import resultado from '../../data/ejemplo/resultado.json' with { type: 'json' };
import { comprobarReflujo } from './accesibilidad.mjs';
import { guardarSesionDePrueba } from './registro.mjs';
import { leerSesion } from './tarjeta.mjs';

const carpeta = fileURLToPath(new URL('./capturas/X-204/', import.meta.url));
const siglas = /\b(?:ALFA|BETA|GAMMA|DELTA)\b/i;

async function comprobarCiegas(pagina) {
  const contenido = pagina.locator('main');
  assert.doesNotMatch(await contenido.evaluate(main => main.outerHTML), siglas);
  assert.doesNotMatch(await contenido.ariaSnapshot(), siglas);
}

export async function probarIntercambio(navegador, origen) {
  const contexto = await navegador.newContext({viewport: {width: 320, height: 740}, locale: 'es'});
  try {
    const lectora = await contexto.newPage();
    const cdp = await contexto.newCDPSession(lectora);
    await cdp.send('Page.setFontSizes', {fontSizes: {standard: 32}});
    await lectora.goto(origen + '/#comparacion');
    await expect(lectora.locator('#titulo')).toHaveText('Tu comparación a ciegas');
    const sesion = await leerSesion(lectora);
    sesion.registro.respuestas = muestra.respuestas;
    sesion.registro.importancias = muestra.importancias;
    // Tras el intercambio, BETA pasa de primera a última si faltan respuestas,
    // con independencia de las letras que el navegador asigne a GAMMA y DELTA.
    const parcial = {ALFA: 'Z', BETA: 'B'};
    sesion.registro.ciegas = {letras: parcial};
    await guardarSesionDePrueba(lectora, sesion);
    await lectora.reload();
    const tarjetas = lectora.locator('.propuesta');
    await expect(tarjetas).toHaveCount(4);
    const completada = await leerSesion(lectora);
    const letras = completada.registro.ciegas.letras;
    assert.equal(letras.ALFA, parcial.ALFA);
    assert.equal(letras.BETA, parcial.BETA);
    assert.equal(new Set(Object.values(letras)).size, 4);
    for (const letra of Object.values(letras)) assert.match(letra, /^[A-Z]$/);
    const contenido = () => tarjetas.evaluateAll(fichas => fichas.map(f =>
      [...f.querySelectorAll('.lectura-propuesta > p, .lectura-propuesta > ul')].map(n => n.textContent)));
    const antes = await contenido();
    assert.ok(antes.every(lineas => lineas.length > 0));
    const orden = () => tarjetas.locator('h2').allTextContents();
    const titulosAntes = await orden();
    await lectora.locator('#ver-B').press('Enter');
    await lectora.locator('#sigla-B').press('Enter');
    const inicial = lectora.locator('#fuentes-B-D02');
    await inicial.locator('summary').press('Space');
    await expect(inicial.locator('li')).toHaveCount(3);
    const fuentesAntes = await inicial.innerText();
    [letras.ALFA, letras.BETA] = [letras.BETA, letras.ALFA];
    await guardarSesionDePrueba(lectora, completada);
    await lectora.reload();
    await expect(tarjetas.nth(0).locator('h2')).toHaveText(titulosAntes[1]);
    await expect(tarjetas.nth(1).locator('h2')).toHaveText(titulosAntes[0]);
    assert.deepEqual(await contenido(), antes);
    await comprobarCiegas(lectora);
    await comprobarReflujo(lectora);

    const primera = lectora.getByRole('article', {name: 'Propuesta ' + letras.BETA});
    await primera.getByRole('button').click();
    const ficha = primera.locator('.fuentes-propuesta > summary');
    await ficha.press('Enter');
    const sonido = primera.locator('[data-eje-fuentes=D02]');
    await sonido.locator('summary').press('Space');
    await expect(sonido.locator('li')).toHaveCount(3);
    assert.equal(await sonido.innerText(), fuentesAntes);
    await expect(sonido.locator('summary')).toBeInViewport();
    await comprobarReflujo(lectora);
    const editora = await contexto.newPage();
    await editora.goto(origen + '/#caso-1');
    await editora.getByRole('radio', {name: 'No lo tengo claro'}).check();
    await editora.getByRole('button', {name: 'Continuar', exact: true}).click();
    await expect(lectora.locator('.aviso-comparacion')).toContainText('Ninguna candidatura');
    await expect(tarjetas.last().locator('h2')).toHaveText('Propuesta Z');
    await expect(ficha).toHaveText('Fuentes de BETA');
    await expect(sonido.locator('summary')).toBeFocused();
    await expect(sonido.locator('summary')).toBeInViewport();
    await expect(sonido.locator('li').first()).toBeVisible();
    assert.equal(await sonido.innerText(), fuentesAntes);
    await expect(lectora.locator('.fuentes-propuesta')).toHaveCount(1);
    await comprobarReflujo(lectora);

    // Aunque falten porcentajes, contrastar dos fuentes requiere haber revelado ambas.
    await lectora.locator('#ver-todas').click();
    await primera.locator('a').press('Enter');
    await lectora.locator('#elegir-fuente').press('Enter');
    await lectora.locator('.preguntas-ficha details summary').first().press('Enter');
    await lectora.locator('[data-fuente-caso="CA-001"]').press('Enter');
    await lectora.locator('.otras-fichas summary').press('Enter');
    const opciones = lectora.locator('[data-otra-ficha]');
    assert.deepEqual(await opciones.evaluateAll(bs => bs.map(b => b.dataset.otraFicha)),
      Object.keys(letras).filter(id => id !== 'BETA').sort((a,b) => letras[a].localeCompare(letras[b])));
    await comprobarReflujo(lectora);
    await lectora.locator('[data-otra-ficha="ALFA"]').press('Enter');
    await expect(lectora.locator('#pregunta-fuente')).toBeFocused();
    await expect(lectora.locator('#pregunta-fuente')).toBeInViewport();
    await expect(lectora.locator('.dos-fuentes dt')).toHaveText(['BETA','ALFA','BETA','ALFA']);
    await lectora.emulateMedia({forcedColors:'active'});
    await comprobarReflujo(lectora);
    await editora.goto(origen + '/#datos');
    await editora.locator('#borrar-todo').click();
    await editora.getByRole('button',{name:'Sí, borrar todo'}).click();
    await expect(lectora).toHaveURL(/#comparacion$/);
    await comprobarCiegas(lectora);
  } finally { await contexto.close(); }
}

export async function probarLetraNueva(navegador, origen, tamano, tema, etapa) {
  const anteriores = {ALFA: 'A', BETA: 'B', GAMMA: 'C'};
  const nuevas = [];
  for (const semilla of [0, 0xffffffff]) {
    const pagina = await navegador.newPage({
      viewport: tamano === 'movil' ? {width: 320, height: 740} : {width: 1366, height: 900},
      colorScheme: tema === 'claro' ? 'light' : 'dark', locale: 'es', reducedMotion: 'reduce',
    });
    try {
      await pagina.addInitScript(valor => {
        const generar = crypto.getRandomValues.bind(crypto);
        crypto.getRandomValues = datos => datos instanceof Uint32Array ? datos.fill(valor) : generar(datos);
      }, semilla);
      await pagina.goto(origen + '/#comparacion');
      await expect(pagina.locator('#titulo')).toHaveText('Tu comparación a ciegas');
      const sesion = await leerSesion(pagina);
      sesion.registro.ciegas = {letras: anteriores};
      sesion.registro.respuestas = muestra.respuestas;
      sesion.registro.importancias = muestra.importancias;
      await guardarSesionDePrueba(pagina, sesion);
      await pagina.reload();
      await expect(pagina.locator('.propuesta')).toHaveCount(4);
      const {letras} = (await leerSesion(pagina)).registro.ciegas;
      const {DELTA, ...conservadas} = letras;
      assert.deepEqual(conservadas, anteriores);
      assert.match(DELTA, /^[D-Z]$/);
      const tarjeta = pagina.getByRole('article', {name: 'Propuesta ' + DELTA});
      await expect(tarjeta).toBeVisible();
      await comprobarCiegas(pagina);
      if (etapa && semilla === 0xffffffff) {
        const destino = fileURLToPath(new URL('./capturas/X-223/', import.meta.url));
        await mkdir(destino, {recursive: true});
        await pagina.evaluate(() => document.fonts.ready);
        await tarjeta.screenshot({path: join(destino, [etapa, tamano, tema].join('-') + '.jpg'), type: 'jpeg', quality: 87});
      }
      await pagina.reload();
      await expect(tarjeta).toBeVisible();
      assert.deepEqual((await leerSesion(pagina)).registro.ciegas.letras, letras);
      nuevas.push(DELTA);
    } finally { await pagina.close(); }
  }
  assert.notEqual(nuevas[0], nuevas[1], 'La nueva propuesta debe poder recibir distintas letras libres');
}

export async function probarComparacion(navegador, origen, tamano, tema, capturar) {
  const movil = tamano === 'movil';
  const contexto = await navegador.newContext({
    viewport: movil ? {width: 360, height: 800} : {width: 1366, height: 900},
    colorScheme: tema === 'claro' ? 'light' : 'dark', hasTouch: movil, locale: 'es', reducedMotion: 'reduce',
  });
  const pagina = await contexto.newPage();
  const capturarApertura = process.argv.includes('--capturas-apertura');
  const apertura = async nombre => {
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.evaluate(() => window.scrollTo(0, 0));
    const aviso = pagina.locator('.aviso-comparacion');
    await expect(aviso).toBeInViewport({ratio:1});
    const lectura = await pagina.locator('main').ariaSnapshot();
    const mensaje = lectura.indexOf(await aviso.locator(':scope > p').innerText());
    const metodo = lectura.indexOf('Cómo leer esta comparación');
    assert.ok(mensaje >= 0 && metodo > mensaje);
    if (nombre !== 'duda') assert.ok(lectura.indexOf('Ver la sigla') > metodo);
    if (!capturarApertura) return;
    const destino = fileURLToPath(new URL('./capturas/X-243/', import.meta.url));
    await mkdir(destino, {recursive:true});
    console.log(tamano, tema, nombre, await aviso.boundingBox());
    await pagina.screenshot({path:join(destino, ['despues',nombre,tamano,tema].join('-') + '.jpg'),
      type:'jpeg',quality:88,animations:'disabled'});
  };
  const captura = async (nombre, elemento) => {
    await comprobarReflujo(pagina);
    if (!capturar) return;
    await mkdir(carpeta, {recursive: true});
    await (elemento ?? pagina).screenshot({path: join(carpeta, [nombre, tamano, tema].join('-') + '.jpg'),
      type: 'jpeg', quality: 85, animations: 'disabled'});
  };
  try {
    if (capturar || capturarApertura) {
      // Las cuatro series de imágenes muestran exactamente el mismo reparto y el mismo orden de opciones.
      await pagina.addInitScript(() => { Math.random = () => .75; });
      await pagina.goto(origen);
      await expect(pagina.getByRole('link', {name: 'Empezar'})).toBeVisible();
      const sesion = await leerSesion(pagina);
      sesion.registro.ciegas = {letras: {ALFA: 'C', BETA: 'B', GAMMA: 'D', DELTA: 'A'}};
      await guardarSesionDePrueba(pagina, sesion);
      await pagina.reload();
      await expect(pagina.getByRole('link', {name: 'Empezar'})).toBeVisible();
    }
    await pagina.goto(origen + '/#ejemplo');
    await pagina.getByRole('link', {name: 'Ver la comparación de ejemplo'}).click();
    await expect(pagina.getByRole('heading', {level: 1})).toBeFocused();
    await expect(pagina.locator('.propuesta')).toHaveCount(4);
    await comprobarCiegas(pagina);
    await expect(pagina.locator('.aviso-comparacion')).toContainText('Empate entre A, B y D');
    await apertura('empate');
    const letras = muestra.ciegas.letras;
    const orden = ['BETA', 'ALFA', 'GAMMA', 'DELTA'];
    await expect(pagina.locator('.propuesta h2')).toHaveText(orden.map(id => 'Propuesta ' + letras[id]));
    for (const c of resultado.comparacion.candidaturas) {
      const articulo = pagina.getByRole('article', {name: 'Propuesta ' + letras[c.candidaturaId]});
      if (c.apta) {
        await expect(articulo).toContainText('Coincidencia con tus respuestas: ' + Math.round(c.coincidencia) + ' %');
        await expect(articulo).toContainText('con un margen de ' + Math.round(c.intervalo[0]) + ' % a ' + Math.round(c.intervalo[1]) + ' %');
        await expect(articulo.locator('.marca-punto')).toHaveCount(1);
        assert.ok(Math.abs(parseFloat(await articulo.locator('.marca-punto').getAttribute('cx')) - c.coincidencia) < 1e-8);
      } else {
        await expect(articulo.locator('.marca-punto')).toHaveCount(0);
        await expect(articulo).toContainText('2 casos en común');
        assert.doesNotMatch(await articulo.innerText(), /%/);
      }
    }
    const formas = await pagina.locator('.propuesta').evaluateAll(tarjetas => tarjetas.map(t => {
      const caja = t.getBoundingClientRect(), estilo = getComputedStyle(t);
      return [Math.round(caja.width), Math.round(caja.height), estilo.color, estilo.backgroundColor, estilo.fontFamily];
    }));
    assert.ok(formas.every(medidas => JSON.stringify(medidas) === JSON.stringify(formas[0])));
    await captura('a-ciegas');
    const primera = pagina.getByRole('article', {name: 'Propuesta D'});
    await captura('tarjeta', primera);
    const puentes = pagina.locator('section').filter({has: pagina.getByRole('heading', {name: 'Puentes', exact: true})});
    await expect(puentes.locator('li')).toHaveText(['Biblioteca, en 1 caso.', 'Plazas, en 2 casos.', 'Parques, en 2 casos.']);
    await expect(pagina.getByRole('heading', {name: 'Tu criterio propio'})).toBeVisible();
    await expect(pagina.getByRole('heading', {name: 'Coincidencias con quien está lejos'})).toBeVisible();
    await captura('puentes', puentes);

    const registroPrevio = await leerSesion(pagina);
    const historial = () => pagina.evaluate(() => [location.href, document.title, history.length, history.state]);
    const anterior = await historial();
    const solicitudes = [];
    pagina.on('request', req => solicitudes.push(req.url()));
    await contexto.setOffline(true);
    const ver = primera.getByRole('button', {name: 'Ver la sigla Propuesta D'});
    if (movil) await ver.tap();
    else { await ver.focus(); await pagina.keyboard.press('Enter'); }
    const fuente = primera.locator('.fuentes-propuesta > summary');
    await expect(fuente).toBeFocused();
    await expect(fuente).toHaveText('Fuentes de BETA');
    await expect(pagina.locator('.fuentes-propuesta')).toHaveCount(1);
    assert.doesNotMatch(await pagina.locator('main').innerHTML(), /\b(?:ALFA|GAMMA|DELTA)\b/i);
    await captura('una-sigla', primera);
    await pagina.keyboard.press('Enter');
    const grupos = primera.getByRole('group', {name:'Posiciones declaradas'}).locator('summary');
    await expect(grupos).toHaveText(['Horarios', 'Sonido', 'Jardines']);
    await expect(grupos.first()).toHaveAccessibleDescription('Fuentes de BETA');
    await expect(primera.locator('time')).toHaveCount(0);
    const capturarIndice = async nombre => {
      if (!process.argv.includes('--capturas-indice-fuentes')) return;
      await pagina.evaluate(() => document.fonts.ready);
      const inicio = nombre === 'indice' ? primera : fuente;
      await inicio.evaluate(n => window.scrollBy(0,n.getBoundingClientRect().top - 16));
      await pagina.screenshot({path:join(carpeta,'..','X-246', [nombre,tamano,tema].join('-')+'.jpg'),
        type:'jpeg',quality:88,animations:'disabled'});
    };
    await capturarIndice('indice');
    if (movil) await grupos.first().tap();
    else await grupos.first().press('Space');
    await expect(primera.locator('time')).toHaveCount(3);
    await expect(primera.locator('time').first()).toHaveAttribute('datetime', '2026-12-01');
    await expect(primera.getByText('Validada por una persona').first()).toBeVisible();
    if (!movil) {
      const [uno, dos] = await pagina.locator('.identidad').evaluateAll(nodos => nodos.map(n => n.getBoundingClientRect().top));
      assert.ok(Math.abs(dos - uno) < 1, 'Abrir fuentes desplaza la sigla contigua');
    }
    await capturarIndice('horarios');
    await grupos.nth(1).press('Enter');
    await expect(primera.getByText('Pendiente de validación humana').first()).toBeVisible();
    await expect(primera.locator('time')).toHaveCount(6);
    await grupos.nth(1).press('Enter');
    await fuente.scrollIntoViewIfNeeded();
    await captura('fuentes');
    await fuente.press('Enter');
    await pagina.getByRole('button', {name: 'Ver todas las siglas'}).click();
    await expect(pagina.locator('.fuentes-propuesta > summary')).toHaveText(orden.map(id => 'Fuentes de ' + id));
    await expect(pagina.locator('.fuentes-propuesta > summary').nth(1)).toBeFocused();
    await expect(pagina.locator('.identidad li')).toHaveCount(6);
    await captura('todas-las-siglas', pagina.locator('.propuestas'));
    await pagina.locator('#sigla-C').press('Enter');
    const jardin = pagina.locator('#fuentes-C-D03');
    await jardin.locator('summary').press('Enter');
    await expect(jardin.locator('p')).toHaveText('Sin posición documentada.');
    assert.deepEqual(await historial(), anterior);
    assert.deepEqual(await leerSesion(pagina), registroPrevio);
    assert.deepEqual(solicitudes, []);
    await contexto.setOffline(false);
    await pagina.reload();
    await expect(pagina.locator('.propuesta')).toHaveCount(4);
    await comprobarCiegas(pagina);

    // Recorrido propio por los enlaces y formularios de la web. Primero una duda, después falta de cobertura.
    await pagina.goto(origen + '/#mapa');
    await pagina.getByRole('link', {name: 'Comparar mis respuestas'}).click();
    const aviso = pagina.locator('.aviso-comparacion');
    await expect(aviso).toContainText('Aún no hay ninguna respuesta');
    await expect(pagina.locator('.propuesta')).toHaveCount(0);
    await expect(pagina.locator('#responder-pueblo')).toBeInViewport();
    assert.doesNotMatch(await pagina.locator('.entradilla').innerText(), /orden|letra/);
    await captura('sin-respuestas');
    await pagina.getByRole('link', {name: 'Responder los casos que faltan'}).click();
    await pagina.getByRole('radio', {name: 'No lo tengo claro'}).check();
    await pagina.getByRole('button', {name: 'Continuar', exact: true}).click();
    await expect(pagina).toHaveURL(/#pueblo-2$/);
    await pagina.goto(origen + '/#comparacion');
    await expect(aviso).toContainText('Dudar es una respuesta válida');
    await apertura('duda');
    await expect(pagina.locator('#responder-pueblo')).toHaveAttribute('href', '#pueblo-2');
    assert.doesNotMatch(await pagina.locator('.entradilla').innerText(), /orden|letra/);
    await expect(pagina.locator('.propuesta')).toHaveCount(0);
    await captura('duda');
    await pagina.getByRole('link', {name: 'Responder los casos que faltan'}).click();
    await pagina.locator('input[type="radio"][value="CA-002-b"]').check();
    await pagina.getByRole('button', {name: 'Continuar', exact: true}).click();
    await expect(pagina).toHaveURL(/#pueblo-3$/);
    await pagina.goto(origen + '/#comparacion');
    await expect(pagina.locator('.propuesta')).toHaveCount(4);
    await expect(aviso).toContainText('Ninguna candidatura tiene posiciones documentadas en suficientes casos');
    await apertura('limite');
    assert.doesNotMatch(await pagina.locator('.propuestas').innerText(), /%/);
    await captura('cobertura');
    await pagina.getByRole('link', {name: 'Responder los casos que faltan'}).click();
    await expect(pagina).toHaveURL(/#pueblo-3$/);
    // Revisar también el primer caso, que la persona había contestado con una duda.
    await pagina.getByRole('link', {name: 'Volver al caso anterior', exact: true}).click();
    await pagina.getByRole('link', {name: 'Volver al caso anterior', exact: true}).click();
    for (const [i, opcion] of ['b', 'b', 'c', 'c', 'b', 'd', 'c', 'c', 'b'].entries()) {
      const id = 'CA-' + String(i + 1).padStart(3, '0');
      const elegida = pagina.locator('input[type="radio"][value="' + id + '-' + opcion + '"]');
      await elegida.check();
      if ([2, 5, 6, 7, 8].includes(i)) await captura(id, pagina.locator('.columna-caso'));
      await pagina.getByRole('button', {name: 'Continuar', exact: true}).click();
    }
    await expect(pagina.locator('#titulo')).toHaveText('Lo que más te importa');
    await pagina.getByRole('button', {name: 'Ver mi mapa'}).click();
    await pagina.getByRole('link', {name: 'Comparar mis respuestas'}).click();
    await expect(pagina.locator('.propuesta .marca-punto')).toHaveCount(3);
    await comprobarCiegas(pagina);
    const propia = await leerSesion(pagina);
    assert.deepEqual(propia.registro.importancias, registroPrevio.registro.importancias);
    assert.equal(propia.registro.respuestas.length, 9);
    assert.deepEqual(propia.registro.ciegas, registroPrevio.registro.ciegas);
    await pagina.getByRole('button', {name: 'Ver todas las siglas'}).click();
    for (const [id, letra] of Object.entries(propia.registro.ciegas.letras)) {
      await expect(pagina.getByRole('article', {name: 'Propuesta ' + letra}).locator('.fuentes-propuesta > summary')).toHaveText('Fuentes de ' + id);
    }
    assert.deepEqual(await leerSesion(pagina), propia);
  } finally { await contexto.close(); }
}
