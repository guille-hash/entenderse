import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { comprobarReflujo, relacionContraste } from './accesibilidad.mjs';
import { ejes } from '../../design/direcciones/contenido-es.mjs';
import { plano, tablaEjes, tira } from '../../design/sistema/componentes.mjs';
import { pagina as render } from '../../design/sistema/crear-muestra.mjs';
import { muestra } from '../../design/sistema/muestra-es.mjs';

const capturas = fileURLToPath(new URL('./capturas/X-201/', import.meta.url));

async function contraste(pagina) {
  const pares = await pagina.evaluate(() => {
    const estilo = s => getComputedStyle(document.querySelector(s));
    const papel = estilo('body').backgroundColor;
    const mineral = estilo('.atlas').backgroundColor;
    const boton = estilo('.boton');
    return [
      ['texto secundario', estilo('.entradilla').color, papel, 4.5],
      ['texto de la acción', boton.color, boton.backgroundColor, 4.5],
      ['texto del billete', estilo('.talon').color, estilo('.billete').backgroundColor, 4.5],
      ['texto del mapa', estilo('.polo-y').color, mineral, 4.5],
      ['borde de respuesta', estilo('.opcion').borderTopColor, papel, 3],
      ['banda de las tiras', estilo('.tira .banda').borderTopColor, mineral, 3],
      ['retícula y trama del plano', estilo('.campo .banda').borderTopColor, estilo('.campo').backgroundColor, 3],
      ['punto del plano', estilo('.campo .punto').backgroundColor, estilo('.campo').backgroundColor, 3],
    ];
  });
  for (const [uso, tinta, fondo, minimo] of pares) {
    assert.ok(relacionContraste(tinta, fondo) >= minimo, `Contraste insuficiente en ${uso}`);
  }
}

async function graficos(pagina) {
  const filas = pagina.locator('.lectura tbody tr');
  await expect(filas).toHaveCount(ejes.length);
  for (const [i, eje] of ejes.entries()) {
    const fila = filas.nth(i);
    const tira = pagina.locator('.eje').nth(i);
    await expect(fila.getByRole('rowheader')).toContainText(eje.titulo);
    const celdas = fila.getByRole('cell');
    assert.deepEqual(await celdas.allTextContents(), [String(eje.punto), `${eje.desde}–${eje.hasta}`, eje.fiabilidad]);
    assert.deepEqual(await tira.locator('.polos span').allTextContents(), eje.polos);
    const medidas = await tira.locator('.tira').evaluate(nodo => {
      const rect = nodo.getBoundingClientRect();
      const p = nodo.querySelector('.punto').getBoundingClientRect();
      const b = nodo.querySelector('.banda').getBoundingClientRect();
      return [b.left, p.left + p.width / 2, b.right].map(x => (x - rect.left) / rect.width);
    });
    for (const [j, zona] of [eje.desde, eje.punto, eje.hasta].entries()) {
      assert.ok(Math.abs((zona - .5) / 5 - medidas[j]) < .01, `La tira de ${eje.titulo} difiere de su tabla`);
    }
  }
  const plano = pagina.locator('.campo');
  const valores = await plano.evaluate(campo => {
    const w = campo.clientWidth;
    const h = campo.clientHeight;
    const p = campo.querySelector('.punto');
    const b = campo.querySelector('.banda');
    // La caja de relleno del campo es el sistema de coordenadas de la proyección.
    return [p.offsetLeft / w, 1 - p.offsetTop / h, b.offsetLeft / w, (b.offsetLeft + b.offsetWidth) / w,
      1 - (b.offsetTop + b.offsetHeight) / h, 1 - b.offsetTop / h];
  });
  const [x, y] = ejes;
  [x.punto, y.punto, x.desde, x.hasta, y.desde, y.hasta].forEach((zona, i) => {
    assert.ok(Math.abs(valores[i] - (zona - .5) / 5) < .012, 'El plano debe proyectar los dos ejes y sus márgenes');
  });
  await expect(pagina.locator('.plano figcaption')).toContainText(y.titulo);
}

async function comprobarSistema(contexto, origen, tamano, tema, capturar) {
  const pagina = await contexto.newPage();
  const problemas = [];
  pagina.on('pageerror', e => problemas.push(e.message));
  pagina.on('console', m => { if (m.type() === 'error') problemas.push(m.text()); });
  pagina.on('websocket', () => problemas.push('WebSocket inesperado'));
  await pagina.route('**/*', ruta => {
    const r = ruta.request();
    if (new URL(r.url()).origin !== origen || r.method() !== 'GET' || ['fetch', 'xhr', 'ping', 'eventsource'].includes(r.resourceType())) {
      problemas.push(`Petición inesperada ${r.method()} ${r.resourceType()}`);
      return ruta.abort();
    }
    return ruta.continue();
  });
  // Las cuatro capturas representan una misma visita, con el mismo orden de respuestas.
  if (capturar) await pagina.addInitScript(() => {
    let n = 71;
    Math.random = () => ((n = n * 48271 % 2147483647) / 2147483647);
  });
  try {
    await pagina.goto(`${origen}/sistema/index.html`);
    await pagina.evaluate(() => document.fonts.ready);
    await expect(pagina.getByRole('heading', {level: 1})).toHaveText(muestra.portada.titulo);
    await expect(pagina.locator('input:checked')).toHaveCount(0);
    assert.deepEqual(await pagina.locator('[data-barajar] input').evaluateAll(inputs => inputs.map(i => i.value).sort()),
      muestra.caso.opciones.map(([id]) => id).sort());
    await comprobarReflujo(pagina);
    await contraste(pagina);
    if (capturar) {
      await mkdir(capturas, {recursive: true});
      await pagina.screenshot({path: join(capturas, `${tamano}-${tema}.jpg`), fullPage: true, animations: 'disabled', type: 'jpeg', quality: 87});
    }
    const selector = pagina.getByRole('combobox', {name: muestra.tema});
    const fondos = () => pagina.locator('body, .atlas').evaluateAll(nodos => nodos.map(n => getComputedStyle(n).backgroundColor));
    const inicial = await fondos();
    await selector.selectOption(tema === 'claro' ? 'oscuro' : 'claro');
    (await fondos()).forEach((fondo, i) => assert.notEqual(fondo, inicial[i]));
    await selector.selectOption('auto');
    assert.deepEqual(await fondos(), inicial);
    const empezar = pagina.getByRole('link', {name: muestra.portada.accion, exact: true});
    await empezar.hover();
    const hover = await empezar.evaluate(n => [getComputedStyle(n).color, getComputedStyle(n).backgroundColor]);
    assert.ok(relacionContraste(...hover) >= 4.5, 'La acción debe seguir siendo legible al pasar el puntero');
    await empezar.focus();
    await pagina.keyboard.press('Enter');
    await expect(pagina.locator('#caso')).toBeFocused();
    await pagina.keyboard.press('Tab');
    const seleccionado = pagina.locator('.opcion:has(input:focus-visible)');
    await expect(seleccionado).toHaveCount(1);
    const foco = await seleccionado.evaluate(n => [getComputedStyle(n).outlineWidth, getComputedStyle(n).outlineColor,
      getComputedStyle(document.body).backgroundColor]);
    assert.ok(parseFloat(foco[0]) >= 2 && relacionContraste(foco[1], foco[2]) >= 3);
    await pagina.keyboard.press('Space');
    await expect(pagina.locator('.opciones input:checked')).toHaveCount(1);
    await pagina.getByRole('radio', {name: muestra.caso.otra}).check();
    await pagina.getByLabel(muestra.caso.palabras).fill('Ejemplo local');
    await pagina.getByRole('radio', {name: muestra.caso.duda}).check();
    await expect(pagina.getByLabel(muestra.caso.palabras)).toBeHidden();
    await pagina.getByRole('link', {name: muestra.caso.saltar}).click();
    await expect(pagina.locator('#mapa')).toBeFocused();
    await expect(pagina.getByText(muestra.mapa.aviso)).toBeVisible();
    assert.equal(await pagina.locator('.tira .banda').first().evaluate(n => getComputedStyle(n).animationName), 'none');
    await pagina.locator('.lectura summary').focus();
    await pagina.keyboard.press('Enter');
    await expect(pagina.getByRole('table')).toBeVisible();
    await graficos(pagina);
    await comprobarReflujo(pagina);
    assert.deepEqual(problemas, []);
  } finally { await pagina.close(); }
}

async function comprobarSistemaEstrecho(navegador, origen) {
  assert.equal(await readFile(new URL('../../design/sistema/index.html', import.meta.url), 'utf8'), render(muestra, ejes),
    'Regenera el HTML de la muestra después de modificar sus componentes o su catálogo');
  const vacio = {...ejes[0], desde: null, punto: null, hasta: null};
  assert.ok(!tira(vacio, muestra.mapa).includes('class="punto"'));
  assert.ok(plano(ejes[0], vacio, muestra.mapa).includes(muestra.mapa.sinDatos));
  assert.ok(tablaEjes([vacio], muestra.mapa).includes(muestra.mapa.sinDatos));
  const contexto = await navegador.newContext({viewport: {width: 320, height: 740}, javaScriptEnabled: false});
  try {
    const pagina = await contexto.newPage();
    await pagina.goto(`${origen}/sistema/index.html`);
    await pagina.keyboard.press('Tab');
    await expect(pagina.locator('.salto')).toBeFocused();
    await pagina.keyboard.press('Enter');
    await expect(pagina.getByRole('heading', {level: 1})).toBeFocused();
    await expect(pagina.getByRole('combobox')).toHaveCount(0);
    await pagina.getByRole('link', {name: muestra.portada.accion, exact: true}).click();
    await pagina.getByRole('radio', {name: muestra.caso.otra}).check();
    await expect(pagina.getByLabel(muestra.caso.palabras)).toBeVisible();
    await pagina.getByRole('link', {name: muestra.caso.saltar}).click();
    await pagina.locator('summary').click();
    await expect(pagina.getByRole('table')).toBeVisible();
    await comprobarReflujo(pagina);
    await pagina.emulateMedia({forcedColors: 'active'});
    const grafico = await pagina.locator('.campo').evaluate(n => [
      getComputedStyle(n).backgroundImage, getComputedStyle(n.querySelector('.banda')).borderTopStyle,
      getComputedStyle(n.querySelector('.punto')).backgroundColor, getComputedStyle(n).backgroundColor,
    ]);
    assert.ok(grafico[0].includes('linear-gradient') && grafico[1] === 'dashed');
    assert.ok(relacionContraste(grafico[2], grafico[3]) >= 3, 'El modo de contraste forzado conserva la posición');
    // Alargar cada cadena descubre recortes de las traducciones sin inventar traducciones de producto.
    await pagina.evaluate(() => {
      const textos = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (textos.nextNode()) {
        const nodo = textos.currentNode;
        const cadena = nodo.textContent.trim();
        if (cadena) nodo.textContent += ' ' + cadena.slice(0, Math.ceil(cadena.length * .3));
      }
    });
    await comprobarReflujo(pagina);
  } finally { await contexto.close(); }
}

export { comprobarSistema, comprobarSistemaEstrecho };
