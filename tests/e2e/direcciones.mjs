import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, expect } from '@playwright/test';
import { comprobarAnchoSelector, comprobarReflujo, relacionContraste } from './accesibilidad.mjs';
import { guardarLaminas } from './laminas-direcciones.mjs';
import { comprobarSistema, comprobarSistemaEstrecho } from './sistema.mjs';

const diseno = resolve(fileURLToPath(new URL('../../design/', import.meta.url)));
const maquetas = join(diseno, 'direcciones');
const carpetaCapturas = join(maquetas, 'capturas');
const capturar = process.argv.includes('--capturas');
const capturarSistema = process.argv.includes('--capturas-sistema');
const creditoFoto = 'Imagen generada con IA · escena ficticia';
const direcciones = ['cuaderno', 'pregunta', 'atlas'];
const tamanos = {movil:{width:360,height:800}, escritorio:{width:1366,height:900}};
const tipos = new Map(Object.entries({'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.woff2':'font/woff2','.webp':'image/webp','.jpg':'image/jpeg'}));

function servirMaquetas(peticion, respuesta) {
  const ruta = new URL(peticion.url, 'http://localhost').pathname;
  const archivo = resolve(diseno, '.' + decodeURIComponent(ruta === '/' ? '/direcciones/index.html' : ruta));
  if (!archivo.startsWith(diseno + sep)) {
    respuesta.writeHead(404).end();
    return;
  }
  readFile(archivo).then(bytes => {
    respuesta.writeHead(200, {'Content-Type': tipos.get(extname(archivo)) ?? 'application/octet-stream'}).end(bytes);
  }).catch(() => respuesta.writeHead(404).end());
}

async function comprobarContrasteReticula(pagina) {
  const [linea, fondo] = await pagina.locator('.campo').evaluate(campo => {
    const gradiente = getComputedStyle(campo).backgroundImage;
    const tinta = gradiente.match(/rgb\(\d+,\s*\d+,\s*\d+\)/)?.[0];
    return [tinta, getComputedStyle(campo.closest('.resumen')).backgroundColor];
  });
  assert.ok(relacionContraste(linea, fondo) >= 3, 'La retícula debe distinguir las cinco zonas');
}

async function comprobarFoto(seccion, visible) {
  const imagen = seccion.locator('img[src="imagen/parada.webp"]');
  const credito = seccion.locator('figcaption').getByText(creditoFoto, {exact:true});
  await expect(imagen).toHaveCount(1);
  await expect(credito).toHaveCount(1);
  if (!visible) {
    await expect(imagen).toBeHidden();
    await expect(credito).toBeHidden();
    return;
  }
  await expect(imagen).toBeVisible();
  await expect(credito).toBeVisible();
  await expect(imagen).toHaveAccessibleDescription(creditoFoto);
  await expect(imagen).toHaveAttribute('data-procedencia', 'ia');
  const colores = await credito.evaluate(n => [getComputedStyle(n).color, getComputedStyle(document.body).backgroundColor]);
  assert.ok(relacionContraste(...colores) >= 4.5, 'El crédito de la imagen debe leerse sobre el papel');
}

async function recorrido(contexto, origen, direccion, tamano, tema) {
  const pagina = await contexto.newPage();
  const problemas = [];
  pagina.on('pageerror', error => problemas.push(error.message));
  pagina.on('console', mensaje => {
    if (mensaje.type() === 'error') problemas.push(mensaje.text());
  });
  await pagina.route('**/*', ruta => {
    const peticion = ruta.request();
    if (new URL(peticion.url()).origin !== origen || peticion.method() !== 'GET' || ['fetch','xhr'].includes(peticion.resourceType())) {
      problemas.push(`Petición inesperada ${peticion.resourceType()}`);
      return ruta.abort();
    }
    return ruta.continue();
  });
  // Las imágenes de las tres direcciones muestran la misma permutación para compararlas.
  await pagina.addInitScript(() => {
    let semilla = 71;
    Math.random = () => {
      semilla = (semilla * 48271) % 2147483647;
      return semilla / 2147483647;
    };
  });
  async function comprobarPantalla(id) {
    await pagina.mouse.move(0,0);
    await expect(pagina.locator(`#${id}`)).toBeVisible();
    await comprobarReflujo(pagina);
    if (capturar) {
      const archivo = `${direccion}-${id}-${tamano}-${tema}.jpg`;
      await pagina.screenshot({path:join(carpetaCapturas,archivo),fullPage:true,animations:'disabled',type:'jpeg',quality:86});
    }
  }
  try {
    if (direccion === 'cuaderno') {
      await pagina.goto(origen + '/direcciones/index.html');
      const ficha = pagina.getByRole('article').filter({has: pagina.getByRole('heading', {name:'Cuaderno de campo'})});
      await expect(ficha.getByText(/imagen generada con IA.*escena ficticia/)).toBeVisible();
      const miniatura = ficha.getByRole('link', {name:'Abrir Cuaderno de campo'});
      await expect(miniatura).toHaveAccessibleDescription(/imagen generada con IA.*escena ficticia/);
      await miniatura.click();
    } else await pagina.goto(`${origen}/direcciones/${direccion}.html`);
    await comprobarPantalla('portada');
    if (direccion === 'cuaderno') await comprobarFoto(pagina.locator('#portada'), true);
    const selector = pagina.getByRole('combobox', {name:'Tema'});
    const fondoInicial = await pagina.locator('body').evaluate(nodo => getComputedStyle(nodo).backgroundColor);
    await selector.selectOption(tema === 'claro' ? 'oscuro' : 'claro');
    assert.notEqual(await pagina.locator('body').evaluate(nodo => getComputedStyle(nodo).backgroundColor), fondoInicial);
    await selector.selectOption('auto');
    await pagina.getByRole('link', {name:'Probar un caso',exact:true}).click();
    await comprobarPantalla('caso');
    if (direccion === 'cuaderno') await comprobarFoto(pagina.locator('#caso'), tamano === 'escritorio');
    await expect(pagina.locator('#opciones input')).toHaveCount(4);
    await expect(pagina.locator('input:checked')).toHaveCount(0);
    await pagina.getByRole('radio',{name:/Alargar el horario/}).check();
    await pagina.getByRole('radio',{name:'Lo diría de otra forma'}).check();
    const palabras = pagina.getByLabel('Tu respuesta, en tus palabras');
    await expect(palabras).toHaveJSProperty('spellcheck', false);
    await palabras.fill('Texto de prueba local');
    await pagina.getByRole('radio',{name:'No lo tengo claro'}).check();
    await expect(pagina.getByLabel('Tu respuesta, en tus palabras')).toBeHidden();
    await pagina.getByRole('link',{name:'Ver el mapa de ejemplo',exact:true}).click();
    await comprobarPantalla('mapa');
    await comprobarContrasteReticula(pagina);
    await expect(pagina.locator('.eje')).toHaveCount(4);
    await expect(pagina.getByText('Este resumen comprime el perfil.',{exact:false})).toBeVisible();
    await pagina.locator('.lectura summary').focus();
    await pagina.keyboard.press('Enter');
    await expect(pagina.getByRole('table')).toBeVisible();
    await expect(pagina.locator('.lectura tbody tr')).toHaveCount(4);
    await comprobarReflujo(pagina);
    await pagina.getByRole('link',{name:'Volver al caso'}).click();
    await pagina.getByRole('link',{name:'Saltar el caso'}).click();
    await expect(pagina.locator('#tit-mapa')).toBeFocused();
    await pagina.goBack();
    await expect(pagina.locator('#caso')).toBeVisible();
    assert.deepEqual(problemas, []);
  } finally { await pagina.close(); }
}

async function comprobarReflujoEstrecho(navegador, origen, fuentes) {
  const contexto = await navegador.newContext({viewport: {width: 320, height: 740}, javaScriptEnabled: false});
  try {
    if (fuentes !== 'web') await contexto.route('**/fuentes/**', ruta => ruta.abort());
    const pagina = await contexto.newPage();
    for (const direccion of direcciones) {
      await pagina.goto(`${origen}/direcciones/${direccion}.html`);
      if (fuentes === 'sustituta ancha') {
        // Verdana en Windows y DejaVu Sans en Ubuntu reproducen el ancho de la barra del PR #15.
        await pagina.evaluate(() => document.documentElement.style.setProperty(
          '--sans', '"Source Sans", Verdana, "DejaVu Sans", system-ui, sans-serif',
        ));
      }
      for (const [paso, enlace] of [['portada', null], ['caso', 'Probar un caso'], ['mapa', 'Saltar el caso']]) {
        if (enlace) await pagina.getByRole('link', {name: enlace, exact: true}).click();
        await expect(pagina.locator('#' + paso)).toBeVisible();
        await comprobarReflujo(pagina);
        if (direccion === 'cuaderno' && paso !== 'mapa') await comprobarFoto(pagina.locator('#' + paso), paso === 'portada');
      }
      const estados = await pagina.evaluate(() => [...new Set(
        Array.from(document.fonts, cara => cara.status).filter(estado => estado !== 'unloaded'),
      )]);
      assert.deepEqual(estados, [fuentes === 'web' ? 'loaded' : 'error'],
        `Las fuentes solicitadas en ${direccion} deben corresponder al escenario «${fuentes}»`);
      await comprobarAnchoSelector(pagina.locator('#tema'), `Tema en ${direccion} con fuente ${fuentes}`);
    }
    if (fuentes === 'web') {
      await pagina.setViewportSize(tamanos.escritorio);
      await pagina.goto(origen + '/direcciones/cuaderno.html#caso');
      await comprobarFoto(pagina.locator('#caso'), true);
    }
  } finally { await contexto.close(); }
}

async function probar() {
  const servidor = createServer(servirMaquetas);
  await new Promise((ok,fallo) => servidor.once('error',fallo).listen(0,'127.0.0.1',ok));
  let navegador;
  try {
    const origen = `http://127.0.0.1:${servidor.address().port}`;
    navegador = await chromium.launch({channel:process.env.ENTENDERSE_CANAL_CHROMIUM || undefined});
    if (capturar) await mkdir(carpetaCapturas,{recursive:true});
    for (const [tamano,viewport] of Object.entries(tamanos)) {
      for (const [tema,colorScheme] of [['claro','light'],['oscuro','dark']]) {
        const esMovil = tamano === 'movil';
        const contexto = await navegador.newContext({viewport,colorScheme,isMobile:esMovil,hasTouch:esMovil,locale:'es-ES',reducedMotion:'reduce'});
        for (const direccion of direcciones) await recorrido(contexto,origen,direccion,tamano,tema);
        await comprobarSistema(contexto, origen, tamano, tema, capturarSistema);
        await contexto.close();
        console.log(`${tamano}, tema ${tema}: nueve pantallas y la muestra X-201 comprobadas.`);
      }
    }
    await guardarLaminas(navegador, { soloComprobar: !capturar });
    for (const fuentes of ['web', 'sistema', 'sustituta ancha']) {
      await comprobarReflujoEstrecho(navegador, origen, fuentes);
      console.log(`A 320 px con fuente ${fuentes}: portada, caso y mapa de las tres direcciones comprobados.`);
    }
    await comprobarSistemaEstrecho(navegador, origen);
    console.log('Reflujo a 320 px y navegación sin JavaScript correctos.');
  } finally {
    if (navegador) await navegador.close();
    await new Promise(ok => servidor.close(ok));
  }
}

await probar();
