import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { comprobarReflujo, relacionContraste } from './accesibilidad.mjs';
import { pagina as render } from '../../design/sistema/crear-muestra.mjs';
import { ejesMuestra, muestra } from '../../design/sistema/muestra-es.mjs';

const capturas = fileURLToPath(new URL('./capturas/X-201/', import.meta.url));
const capturasRevision = fileURLToPath(new URL('./capturas/X-208/', import.meta.url));
const capturarRevision = process.argv.includes('--capturas-mapa-sistema');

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
      ['trama de las tiras', estilo('.tira-continua pattern path').stroke, mineral, 3],
      ['márgenes del plano', estilo('.margenes-plano').stroke, estilo('.fondo-plano').fill, 3],
      ['punto del plano', estilo('.punto-plano').fill, estilo('.fondo-plano').fill, 3],
    ];
  });
  for (const [uso, tinta, fondo, minimo] of pares) {
    assert.ok(relacionContraste(tinta, fondo) >= minimo, `Contraste insuficiente en ${uso}`);
  }
}

async function graficos(pagina) {
  const filas = pagina.locator('.lectura tbody tr');
  const fraccion = valor => (valor - 1) / 4;
  const porcentaje = valor => muestra.mapa.formato.format(fraccion(valor));
  await expect(filas).toHaveCount(ejesMuestra.length);
  for (const [i, eje] of ejesMuestra.entries()) {
    const fila = filas.nth(i);
    const tira = pagina.locator('.eje').nth(i);
    await expect(fila.getByRole('rowheader')).toContainText(eje.titulo);
    const celdas = fila.getByRole('cell');
    assert.deepEqual(await celdas.allTextContents(),
      [porcentaje(eje.punto), `${porcentaje(eje.desde)} – ${porcentaje(eje.hasta)}`, eje.fiabilidad]);
    assert.deepEqual(await tira.locator('.polos span').allTextContents(), eje.polos);
    const medidas = await tira.locator('.tira-continua').evaluate(nodo => {
      const rect = nodo.getBoundingClientRect();
      const p = nodo.querySelector('.marca-punto').getBoundingClientRect();
      const b = nodo.querySelector('.franja').getBoundingClientRect();
      return [b.left, p.left + p.width / 2, b.right].map(x => (x - rect.left) / rect.width);
    });
    for (const [j, valor] of [eje.desde, eje.punto, eje.hasta].entries()) {
      assert.ok(Math.abs(fraccion(valor) - medidas[j]) < .001, `La tira de ${eje.titulo} difiere de su tabla`);
    }
  }
  const valores = await pagina.locator('.plano-continuo').evaluate(svg => {
    const caja = selector => svg.querySelector(selector).getBoundingClientRect();
    const campo = caja('.fondo-plano'), punto = caja('.punto-plano');
    const x = caja('.margen-x'), y = caja('.margen-y');
    const horizontal = pixel => (pixel - campo.left) / campo.width;
    const vertical = pixel => (campo.bottom - pixel) / campo.height;
    return [horizontal(punto.left + punto.width / 2), vertical(punto.top + punto.height / 2),
      horizontal(x.left), horizontal(x.right), vertical(y.bottom), vertical(y.top)];
  });
  const [x, y] = ejesMuestra;
  [x.punto, y.punto, x.desde, x.hasta, y.desde, y.hasta].forEach((valor, i) => {
    assert.ok(Math.abs(valores[i] - fraccion(valor)) < .001, 'El plano debe proyectar los dos ejes y sus márgenes');
  });
  const lectura = (await pagina.locator('.plano').ariaSnapshot()).replace(/\s+/g, ' ');
  assert.match(lectura, /En horizontal, de izquierda a derecha\. El eje «Economía y mercado» va de «Más competencia» a «Más regulación»\..*37,5\s*%.*10\s*%.*50\s*%/);
  assert.match(lectura, /En vertical, de abajo arriba\. El eje «Transición energética» va de «Cambio gradual» a «Cambio rápido»\..*75\s*%/);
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
  if (capturar || capturarRevision) await pagina.addInitScript(() => {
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
    const movil = tamano === 'movil';
    if (movil) {
      const tinta = await empezar.evaluate(n => getComputedStyle(n).webkitTapHighlightColor);
      const [rojo, verde, azul] = tinta.match(/[\d.]+/g).map(Number);
      assert.ok(rojo === verde && verde === azul, 'La indicación táctil usa el gris de la interfaz');
      await empezar.tap();
    }
    else {
      await empezar.hover();
      const hover = await empezar.evaluate(n => [getComputedStyle(n).color, getComputedStyle(n).backgroundColor]);
      assert.ok(relacionContraste(...hover) >= 4.5, 'La acción debe seguir siendo legible al pasar el puntero');
      await expect(empezar).toHaveCSS('text-decoration-line', 'underline');
      await empezar.focus();
      await pagina.keyboard.press('Enter');
    }
    await expect(pagina.locator('#caso')).toBeFocused();
    await pagina.keyboard.press('Tab');
    const seleccionado = pagina.locator('.opcion:has(input:focus-visible)');
    await expect(seleccionado).toHaveCount(1);
    const foco = await seleccionado.evaluate(n => [getComputedStyle(n).outlineWidth, getComputedStyle(n).outlineColor,
      getComputedStyle(document.body).backgroundColor]);
    assert.ok(parseFloat(foco[0]) >= 2 && relacionContraste(foco[1], foco[2]) >= 3);
    await pagina.keyboard.press('Space');
    await expect(pagina.locator('.opciones input:checked')).toHaveCount(1);
    const siguiente = pagina.locator('.opcion').filter({has: pagina.locator('input:not(:checked)')}).first();
    if (movil) await siguiente.tap();
    else {
      await siguiente.hover();
      const fondoElegido = await pagina.locator('.opcion:has(input:checked)').evaluate(n => getComputedStyle(n).backgroundColor);
      assert.notEqual(await siguiente.evaluate(n => getComputedStyle(n).backgroundColor), fondoElegido);
    }
    const activar = control => movil ? control.tap() : control.click();
    await activar(pagina.getByRole('radio', {name: muestra.caso.otra}));
    const palabras = pagina.getByLabel(muestra.caso.palabras);
    await expect(palabras).toHaveJSProperty('spellcheck', false);
    await palabras.fill('Ejemplo local');
    await activar(pagina.getByRole('radio', {name: muestra.caso.duda}));
    await expect(pagina.getByLabel(muestra.caso.palabras)).toBeHidden();
    await activar(pagina.getByRole('link', {name: muestra.caso.saltar}));
    await expect(pagina.locator('#mapa')).toBeFocused();
    await expect(pagina.getByText(muestra.mapa.aviso)).toBeVisible();
    await expect(pagina.locator('.franja').first()).toHaveCSS('animation-name', 'none');
    await pagina.locator('.lectura summary').focus();
    await pagina.keyboard.press('Enter');
    await expect(pagina.getByRole('table')).toBeVisible();
    await graficos(pagina);
    await comprobarReflujo(pagina);
    if (capturarRevision) {
      await mkdir(capturasRevision, {recursive: true});
      await pagina.locator('.lectura summary').blur();
      await pagina.screenshot({path: join(capturasRevision, `mapa-${tamano}-${tema}.jpg`),
        fullPage: true, animations: 'disabled', type: 'jpeg', quality: 87});
    }
    assert.deepEqual(problemas, []);
  } finally { await pagina.close(); }
}

async function comprobarExtremosYRespaldo(pagina, origen) {
  const ejes = [
    {...ejesMuestra[0], polos: ejesMuestra[0].polos.toReversed(), desde: 1, punto: 1, hasta: 1},
    {...ejesMuestra[1], polos: ejesMuestra[1].polos.toReversed(), desde: null, punto: 5, hasta: null},
    {...ejesMuestra[2], informable: false},
    {...ejesMuestra[3], punto: null},
  ];
  await pagina.route('**/sistema/index.html', ruta => ruta.fulfill({
    contentType: 'text/html; charset=utf-8', body: render(muestra, ejes),
  }));
  // El navegador descarta las reglas que requieren una función CSS que desconoce.
  await pagina.route('**/sistema/*.css', async ruta => {
    const respuesta = await ruta.fetch();
    const css = (await respuesta.text()).replaceAll(':has(', ':sin-soporte(').replaceAll('light-dark(', 'sin-soporte(');
    await ruta.fulfill({response: respuesta, body: css});
  });
  await pagina.emulateMedia({forcedColors: 'none', colorScheme: 'dark'});
  await pagina.goto(`${origen}/sistema/index.html`);
  const colorPapel = await pagina.locator('body').evaluate(n => getComputedStyle(n).backgroundColor);
  await contraste(pagina);
  await pagina.emulateMedia({colorScheme: 'light'});
  assert.notEqual(await pagina.locator('body').evaluate(n => getComputedStyle(n).backgroundColor), colorPapel);
  await contraste(pagina);
  await pagina.getByRole('link', {name: muestra.portada.accion, exact: true}).focus();
  await pagina.keyboard.press('Enter');
  await pagina.keyboard.press('Tab');
  const foco = pagina.locator('.opcion input:focus-visible');
  await expect(foco).toBeFocused();
  await expect(foco).toHaveCSS('outline-style', 'solid');
  await pagina.getByRole('radio', {name: muestra.caso.otra}).check();
  await expect(pagina.getByLabel(muestra.caso.palabras)).toBeVisible();
  await pagina.locator('.lectura summary').click();
  const tiras = pagina.locator('.eje');
  await expect(tiras.nth(0).locator('.marca-punto')).toHaveAttribute('cx', '0%');
  await expect(tiras.nth(0).locator('.extremo')).toHaveAttribute('x1', '0%');
  await expect(tiras.nth(1).locator('.marca-punto')).toHaveAttribute('cx', '100%');
  await expect(tiras.nth(1).locator('.franja, .extremo')).toHaveCount(0);
  await expect(tiras.nth(1)).toContainText(muestra.mapa.avisoSinMargen);
  const filas = pagina.locator('.lectura tbody tr');
  await expect(filas.nth(0).getByRole('cell')).toHaveText([/^0\s*%$/, /^0\s*% – 0\s*%$/, ejes[0].fiabilidad]);
  await expect(filas.nth(1).getByRole('cell')).toHaveText([/^100\s*%$/, muestra.mapa.sinMargen, ejes[1].fiabilidad]);
  for (const i of [2, 3]) {
    await expect(tiras.nth(i).locator('.marca-punto')).toHaveCount(0);
    await expect(filas.nth(i).getByRole('cell')).toHaveText(muestra.mapa.sinDatos);
  }
  const plano = pagina.locator('.plano-continuo');
  await expect(plano.locator('.punto-plano')).toHaveAttribute('cx', '0');
  await expect(plano.locator('.punto-plano')).toHaveAttribute('cy', '0');
  await expect(plano.locator('.margen-x')).toHaveAttribute('x1', '0');
  await expect(plano.locator('.margen-x')).toHaveAttribute('x2', '0');
  await expect(plano.locator('.margen-y')).toHaveCount(0);
  const lecturaInvertida = await pagina.locator('.plano').ariaSnapshot();
  assert.match(lecturaInvertida, /En horizontal, de izquierda a derecha\. El eje «Economía y mercado» va de «Más regulación» a «Más competencia»/);
  assert.match(lecturaInvertida, /En vertical, de abajo arriba\. El eje «Transición energética» va de «Cambio rápido» a «Cambio gradual»/);
  await comprobarReflujo(pagina);
  ejes[1] = {...ejes[1], punto: null};
  await pagina.reload();
  await expect(pagina.locator('.resumen .sin-datos')).toHaveText(muestra.mapa.sinDatos);
  await expect(plano).toHaveCount(0);
}

async function comprobarSistemaEstrecho(navegador, origen) {
  assert.equal(await readFile(new URL('../../design/sistema/index.html', import.meta.url), 'utf8'), render(muestra, ejesMuestra),
    'Regenera el HTML de la muestra después de modificar sus componentes o su catálogo');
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
    const lineas = await pagina.getByRole('columnheader').evaluateAll(cabeceras => cabeceras.slice(1).map(cabecera => {
      const rango = document.createRange();
      rango.selectNodeContents(cabecera);
      return rango.getClientRects().length;
    }));
    assert.deepEqual(lineas, [1, 1, 1], 'Las palabras «Posición», «Margen» y «Fiabilidad» se leen enteras a 320 px');
    await comprobarReflujo(pagina);
    await pagina.emulateMedia({forcedColors: 'active'});
    await contraste(pagina);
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
    await comprobarExtremosYRespaldo(pagina, origen);
  } finally { await contexto.close(); }
}

export { comprobarSistema, comprobarSistemaEstrecho };
