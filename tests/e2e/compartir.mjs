import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import registroEjemplo from '../../data/ejemplo/registro.json' with {type: 'json'};
import { comprobarReflujo } from './accesibilidad.mjs';
import { guardarSesionDePrueba } from './registro.mjs';
import { leerSesion } from './tarjeta.mjs';

const carpeta = fileURLToPath(new URL('./capturas/X-305/', import.meta.url));
const carpetaLectura = fileURLToPath(new URL('./capturas/X-310/', import.meta.url));
const carpetaProcedencia = fileURLToPath(new URL('./capturas/X-225/', import.meta.url));
const carpetaConsulta = fileURLToPath(new URL('./capturas/X-244/', import.meta.url));
const carpetaTexto = fileURLToPath(new URL('./capturas/X-315/', import.meta.url));
const prohibido = /\b(?:ALFA|BETA|GAMMA|DELTA)\b|Propuesta [A-Z]\b|coincidencia con tus respuestas|empate entre|mi texto privado/i;
const opciones = (tamano, tema) => ({
  viewport: tamano === 'movil' ? {width: 360, height: 800} : {width: 1366, height: 900},
  colorScheme: tema === 'claro' ? 'light' : 'dark', hasTouch: tamano === 'movil', reducedMotion: 'reduce', locale: 'es',
});

async function captura(pagina, nombre, tamano, tema, elemento = pagina, destino = carpeta) {
  await comprobarReflujo(pagina);
  await mkdir(destino, {recursive: true});
  await elemento.screenshot({path: join(destino, `${nombre}-${tamano}-${tema}.jpg`), type: 'jpeg', quality: 86, animations: 'disabled'});
}

// Las capturas de Playwright no incluyen la pestaña. Transcribimos su título
// encima de la página solo para la foto, sin sustituir el encabezado.
async function capturarTitulo(pagina, tamano, tema, etapa) {
  const rotulo = await pagina.evaluateHandle(() => {
    const p = document.createElement('p');
    p.textContent = 'Título de la pestaña · ' + document.title;
    Object.assign(p.style, {padding: '1rem', textAlign: 'center', borderBottom: '1px dashed currentColor'});
    document.body.prepend(p);
    window.scrollTo(0, 0);
    return p;
  });
  try {
    await captura(pagina, etapa, tamano, tema, pagina, fileURLToPath(new URL('./capturas/X-230/', import.meta.url)));
  } finally {
    await rotulo.evaluate(p => p.remove());
    await rotulo.dispose();
  }
}

export async function capturarEntrada(navegador, origen, tamano, tema, etapa, procedencia = false) {
  const pagina = await navegador.newPage(opciones(tamano, tema));
  try {
    await pagina.goto(origen + '/#comparacion-ejemplo');
    const propuesta = pagina.getByRole('article', {name: 'Propuesta D'});
    await propuesta.getByRole('button').click();
    const fuente = propuesta.locator('.fuentes-propuesta > summary');
    await fuente.press('Enter');
    await expect(propuesta.locator('.fuentes-propuesta')).toHaveJSProperty('open', true);
    if (procedencia) await propuesta.locator('[data-eje-fuentes] summary').first().press('Enter');
    const inicio = procedencia ? propuesta.locator('details li').nth(2) : fuente;
    await inicio.evaluate(n => n.scrollIntoView({block: 'start'}));
    await captura(pagina, etapa + '-fuentes', tamano, tema, pagina, procedencia ? carpetaProcedencia : carpeta);
  } finally { await pagina.close(); }
}

// Portada del enlace. La ilustración, el texto y las fuentes proceden de la pantalla de inicio.
export async function generarPortadaSocial(navegador, origen) {
  const pagina = await navegador.newPage({viewport: {width: 1200, height: 630}, colorScheme: 'light', reducedMotion: 'reduce'});
  try {
    await pagina.goto(origen);
    await expect(pagina.getByRole('link', {name: 'Empezar'})).toBeVisible();
    await pagina.evaluate(async () => {
      const entrada = document.querySelector('.entrada');
      entrada.prepend(document.querySelector('.marca'));
      entrada.querySelector('.entradilla').textContent = document.querySelector('meta[name="description"]').content;
      entrada.querySelectorAll('.dato-local, .recorridos, .acciones, .guia-inicio').forEach(n => n.remove());
      document.body.replaceChildren(document.querySelector('main'));
      Object.assign(document.querySelector('main').style, {height: '630px', paddingBlock: '0'});
      Object.assign(entrada.querySelector('h1').style, {marginTop: '1.5rem'});
      await document.fonts.ready;
    });
    await pagina.screenshot({path: fileURLToPath(new URL('../../app/public/vista-previa.png', import.meta.url))});
  } finally { await pagina.close(); }
}

async function descargar(pagina) {
  const [descarga] = await Promise.all([pagina.waitForEvent('download'), pagina.locator('#guardar-postal').click()]);
  assert.equal(descarga.suggestedFilename(), 'entenderse-perfil.png');
  const png = await readFile(await descarga.path());
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(png.readUInt32BE(16), 1080);
  assert.ok(png.readUInt32BE(20) > 630);
  return png;
}

export async function comprobarTarjetaTxt(pagina, tacto = false) {
  const boton = pagina.locator('#guardar-postal-texto');
  const [descarga] = await Promise.all([pagina.waitForEvent('download'), tacto ? boton.tap() : boton.press('Space')]);
  assert.equal(descarga.suggestedFilename(), 'entenderse-perfil.txt');
  const texto = new TextDecoder('utf-8', {fatal:true}).decode(await readFile(await descarga.path()));
  const tarjeta = pagina.locator('.postal');
  const sinEspacios = s => s.replace(/\s/gu, '');
  const esperado = await tarjeta.evaluate(n => {
    const copia = n.cloneNode(true);
    for (const dd of copia.querySelectorAll('dd')) dd.textContent = '(' + dd.textContent + ')';
    return copia.textContent;
  });
  assert.equal(sinEspacios(texto), sinEspacios(esperado), 'El TXT debe reproducir solo la tarjeta visible');
  assert.doesNotMatch(texto, prohibido);
  assert.equal(texto.trim().split('\n\n').length, 3 + await tarjeta.locator('.eje-postal').count());
  if (!tacto) await expect(boton).toBeFocused();
  await expect(pagina.locator('#error-postal')).toBeEmpty();
  return texto;
}

// Mide lo que se dibuja en la descarga, incluyendo la transformación del lienzo y cualquier compresión de la letra.
export async function comprobarLecturaPng(pagina) {
  const {esperado, escalas} = await pagina.locator('.postal').evaluate(postal => {
    const copia = postal.cloneNode(true);
    // El lienzo pinta por filas. En el HTML cada término precede a su valor para los lectores de pantalla.
    for (const par of copia.querySelectorAll('.polos')) par.replaceChildren(...par.querySelectorAll('dt'), ...par.querySelectorAll('dd'));
    const escalas = [...postal.querySelectorAll('.polos')].map(par => [...par.querySelectorAll('dd')].map(valor => ({
      texto: valor.textContent, y: valor.getBoundingClientRect().top,
    })));
    return {esperado: copia.textContent, escalas};
  });
  await pagina.evaluate(() => {
    window.lineasPng = [];
    const pintar = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function(texto, x, y, maximo) {
      const m = this.measureText(texto), matriz = this.getTransform();
      const ajuste = maximo !== undefined && m.width > maximo ? maximo / m.width : 1;
      const px = Number(/([\d.]+)px/.exec(this.font)[1]);
      const alto = this.canvas.height, ancho = this.canvas.width;
      const izquierda = (x - m.actualBoundingBoxLeft * ajuste) * matriz.a + matriz.e;
      const derecha = (x + m.actualBoundingBoxRight * ajuste) * matriz.a + matriz.e;
      const arriba = (y - m.actualBoundingBoxAscent) * matriz.d + matriz.f;
      const abajo = (y + m.actualBoundingBoxDescent) * matriz.d + matriz.f;
      window.lineasPng.push({texto, x, y, lado: this.textAlign, letra: px * Math.min(matriz.a * ajuste, matriz.d) * 320 / ancho,
        cabe: izquierda >= 0 && derecha <= ancho && arriba >= 0 && abajo <= alto});
      return pintar.apply(this, arguments);
    };
  });
  const png = await descargar(pagina);
  const lineas = await pagina.evaluate(() => window.lineasPng);
  const ultimaAltura = new Map();
  for (const {texto, letra, cabe, y, lado} of lineas) {
    assert.ok(letra >= 16, `«${texto}» se leería a ${letra.toFixed(1)} px en un móvil de 320 px`);
    assert.ok(cabe, `Hay tinta fuera del PNG en «${texto}»`);
    assert.ok(y >= (ultimaAltura.get(lado) ?? -Infinity) + 16, `La línea «${texto}» pisa la anterior en el PNG`);
    ultimaAltura.set(lado, y);
  }
  const porcentajes = escalas.flat().map(valor => valor.texto);
  const cifras = lineas.filter(linea => porcentajes.includes(linea.texto));
  assert.deepEqual(cifras.map(linea => linea.texto), porcentajes);
  escalas.forEach(([primero, segundo], i) => {
    assert.equal(primero.y, segundo.y, 'Ambos porcentajes comparten fila en la página');
    const [izq, der] = cifras.slice(2 * i, 2 * i + 2);
    assert.equal(izq.y, der.y, 'Ambos porcentajes comparten fila en la descarga');
    assert.ok(izq.x < der.x && izq.lado === 'left' && der.lado === 'right');
  });
  // El navegador y el PNG pueden envolver la misma frase en puntos distintos.
  const sinEspacios = texto => texto.normalize('NFC').replace(/\s/gu, '');
  assert.equal(sinEspacios(lineas.map(l => l.texto).join('')), sinEspacios(esperado));
  return png;
}

export async function capturarPngAbierto(navegador, png, tamano, tema, etapa) {
  const pagina = await navegador.newPage({...opciones(tamano, tema),
    viewport: tamano === 'movil' ? {width: 320, height: 740} : {width: 1366, height: 900}});
  try {
    await pagina.evaluate(async base64 => {
      const img = document.createElement('img');
      img.src = 'data:image/png;base64,' + base64;
      img.style.cssText = 'display:block;max-width:100%;margin:auto';
      document.body.style.margin = '0';
      document.body.append(img);
      await img.decode();
    }, png.toString('base64'));
    const img = pagina.locator('img');
    assert.equal(Math.round((await img.boundingBox()).width), tamano === 'movil' ? 320 : 1080);
    await mkdir(carpetaLectura, {recursive: true});
    const ruta = join(carpetaLectura, [etapa, tamano, tema].join('-') + '.png');
    if (tamano === 'escritorio') await writeFile(ruta, png);
    else await img.screenshot({path: ruta});
  } finally { await pagina.close(); }
}

export async function probarFichaYPostal(navegador, origen, tamano, tema, capturar, capturarPng) {
  const pagina = await navegador.newPage(opciones(tamano, tema));
  const fallos = [];
  pagina.on('pageerror', err => fallos.push(err.message));
  try {
    await pagina.addInitScript(() => { Math.random = () => .75; });
    await pagina.goto(origen + '/#ficha-ejemplo-D');
    await expect(pagina.getByRole('heading', {level: 1})).toHaveText('La comparación de una persona ficticia');
    await expect(pagina).toHaveURL(/#comparacion-ejemplo$/);
    await expect(pagina.locator('[href^="#ficha"]')).toHaveCount(0);
    const meta = () => pagina.locator('meta[property^="og:"], meta[name^="twitter:"]').evaluateAll(
      campos => campos.map(c => [c.getAttribute('property') ?? c.name, c.content]));
    const previos = await meta();
    const sesion = await leerSesion(pagina);
    await pagina.evaluate(() => document.fonts.ready);
    const peticiones = [];
    pagina.on('request', req => {
      if (/^https?:/.test(req.url()) && (req.url() !== origen + '/marca.svg' || req.method() !== 'GET')) peticiones.push(req.url());
    });
    await pagina.context().setOffline(true);
    const abrir = async (letra, sigla) => {
      const propuesta = pagina.getByRole('article', {name: 'Propuesta ' + letra});
      await propuesta.getByRole('button').click();
      await propuesta.locator('.fuentes-propuesta > summary').press('Enter');
      const grupos = propuesta.locator('[data-eje-fuentes]');
      await expect(grupos).toHaveCount(3);
      for (const grupo of await grupos.all()) {
        await grupo.locator('summary').press('Enter');
        await expect(grupo.locator(':scope > ul, :scope > p')).toBeVisible();
      }
      const estados = await propuesta.locator('details li > small:last-child').allTextContents();
      const enlace = propuesta.getByRole('link', {name: 'Abrir la ficha de ' + sigla});
      await enlace.focus();
      await pagina.keyboard.press('Enter');
      await expect(pagina.locator('#titulo')).toBeFocused();
      await expect(pagina).toHaveTitle('Fuentes · Entenderse');
      await expect(pagina.locator('.dossier section').first().locator('.evidencia > small:last-child')).toHaveText(estados);
    };
    await abrir('D', 'BETA');
    await expect(pagina.locator('#titulo')).toHaveText('Ficha de Lista Beta');
    if (process.argv.includes('--capturas-titulos')) await capturarTitulo(pagina, tamano, tema, 'despues');
    const declaradas = pagina.getByRole('heading', {name: 'Posiciones declaradas'}).locator('..');
    const elegir = pagina.locator('#elegir-fuente');
    const pregunta = pagina.locator('#pregunta-fuente');
    const foto = async (nombre, completa = false) => {
      if (!process.argv.includes('--capturas-consulta')) return;
      await mkdir(carpetaConsulta, {recursive:true});
      await pagina.screenshot({path:join(carpetaConsulta, [nombre,tamano,tema].join('-') + '.jpg'),
        fullPage:completa, quality:86, animations:'disabled'});
    };
    const historial = () => pagina.evaluate(() => [location.href, history.length, history.state, document.title]);
    const consultar = async (grupo, caso, antes) => {
      const previo = await historial();
      const activar = control => tamano === 'movil' ? control.tap() : control.press('Enter');
      await activar(elegir);
      const control = pagina.locator(`[data-fuente-caso="${caso}"]`);
      if (!await control.isVisible()) await activar(pagina.getByText(grupo, {exact:true}).first());
      await comprobarReflujo(pagina);
      if (antes && process.argv.includes('--capturas-consulta')) {
        await pagina.locator('#titulo').evaluate(e => e.scrollIntoView({block:'start'}));
        await foto('preguntas');
      }
      await activar(control);
      await expect(control).toHaveAttribute('aria-current','true');
      await expect(pregunta).toBeFocused();
      await expect(pregunta).toBeInViewport();
      await comprobarReflujo(pagina);
      assert.deepEqual(await historial(), previo);
    };
    await expect(declaradas.locator('li')).toHaveCount(9);
    await expect(declaradas.locator('time')).toHaveCount(9);
    await expect(declaradas.locator('li').first()).toContainText('Programa de ejemplo de la Lista Beta · p. 3');
    await expect(declaradas.getByText('Pendiente de validación humana', {exact: false}).first()).toBeVisible();
    await expect(declaradas.locator('small').filter({hasText: 'Codificación con IA · Pendiente de validación humana'})).toHaveCount(6);
    await expect(declaradas.locator('small').filter({hasText: 'Codificación con IA · Validada por una persona'})).toHaveCount(3);
    const votos = pagina.getByRole('heading', {name: 'Historial de votaciones'}).locator('..');
    await expect(votos).toContainText('Votación de la legislatura XVI');
    await expect(votos).toContainText('Actas de ejemplo del pleno · pleno 3');
    assert.doesNotMatch(await declaradas.innerText(), /Actas de ejemplo/);
    await expect(votos.locator('time')).toHaveAttribute('datetime', '2026-12-01');
    if (capturar) {
      await captura(pagina, 'ficha', tamano, tema);
      await captura(pagina, 'votacion', tamano, tema, votos);
    }
    await foto('despues');
    await consultar('Sonido', 'CA-004', true);
    await expect(pagina.locator('[data-otra-ficha]')).toHaveCount(0);
    await expect(pregunta).toHaveAccessibleDescription('Un grupo de vecinos quiere tocar música los viernes en la plaza.');
    await expect(declaradas.locator('.evidencia p')).toHaveText([
      'Programa · A favor, hacia «Plazas tranquilas».', 'Programa · A favor, hacia «Plazas con música».']);
    await expect(declaradas.locator('time')).toHaveCount(2);
    await expect(votos.locator('time')).toHaveAttribute('datetime', '2026-12-01');
    await expect(votos).not.toContainText('hacia «');
    await foto('dos-polos', true);
    await consultar('Sonido', 'CA-005');
    await expect(declaradas.locator('li')).toHaveCount(1);
    await expect(declaradas).toContainText('En contra, hacia «Plazas tranquilas».');
    await expect(votos).toContainText('No consta ninguna votación para esta pregunta.');
    await pagina.getByRole('button',{name:'Ver la ficha completa'}).press('Space');
    await expect(elegir).toBeFocused();
    await expect(declaradas.locator('time')).toHaveCount(9);
    await expect(votos).toContainText('Actas de ejemplo del pleno · pleno 3');
    await pagina.goBack();
    await expect(pagina.locator('#abrir-ficha-D')).toBeFocused();
    await abrir('C', 'DELTA');
    await expect(declaradas.getByText('Sin posición documentada.', {exact: true})).toHaveCount(7);
    await expect(declaradas.locator('time')).toHaveCount(2);
    await expect(votos).toContainText('El ejemplo no recoge votaciones');
    await consultar('Horarios', 'CA-001');
    await expect(declaradas.locator('li')).toHaveCount(2);
    await expect(declaradas.locator('time')).toHaveCount(1);
    await expect(declaradas.locator('li').last()).toContainText('Sin posición documentada.');
    await foto('una-fuente', true);
    const contraste = async nombre => {
      if (!process.argv.includes('--capturas-contraste')) return;
      const carpeta = fileURLToPath(new URL('./capturas/X-245/', import.meta.url));
      await mkdir(carpeta, {recursive:true});
      await pagina.screenshot({path:join(carpeta, [nombre,tamano,tema].join('-') + '.jpg'),
        fullPage:true, quality:86, animations:'disabled'});
    };
    const previa = await historial();
    const elegirOtra = pagina.locator('.otras-fichas summary');
    await elegirOtra.press('Enter');
    await expect(pagina.locator('[data-otra-ficha]')).toHaveText(['Fuentes de BETA']);
    await contraste('elegir');
    const otra = pagina.locator('[data-otra-ficha="BETA"]');
    if (tamano === 'movil') await otra.tap();
    else await otra.press('Enter');
    await expect(pregunta).toBeFocused();
    await expect(pregunta).toHaveAccessibleDescription(/^Fuentes de DELTA y BETA /);
    await expect(declaradas.locator('dt')).toHaveText(['DELTA','BETA','DELTA','BETA']);
    await expect(declaradas.locator('time')).toHaveCount(3);
    await expect(declaradas.locator('dd').nth(2)).toHaveText('Sin posición documentada.');
    const [primera, segunda] = await declaradas.locator('dl').first().locator('div:has(> dt)').evaluateAll(
      tarjetas => tarjetas.map(t => t.getBoundingClientRect().toJSON()));
    assert.ok(Math.abs(primera.width - segunda.width) < 1);
    assert.ok(tamano === 'movil' ? primera.bottom < segunda.top
      : primera.right < segunda.left && primera.top === segunda.top && primera.height === segunda.height);
    assert.doesNotMatch(await pagina.locator('main').evaluate(e => e.outerHTML), /ALFA|GAMMA|%/);
    await comprobarReflujo(pagina);
    await contraste('horarios');
    await consultar('Sonido','CA-004');
    await expect(votos.locator('dt')).toHaveText(['DELTA','BETA']);
    await expect(votos.locator('dd').first()).toHaveText('Sin votación documentada.');
    await expect(votos.locator('dd').last()).toContainText('Actas de ejemplo del pleno');
    await expect(declaradas).not.toContainText('Actas de ejemplo');
    await contraste('sonido');
    assert.deepEqual(await historial(), previa);
    await pagina.locator('#idioma').selectOption('eu');
    await expect(pagina.locator('#titulo')).toHaveText('Fuentes de DELTA y BETA');
    await expect(votos.locator('time')).toHaveCount(1);
    await pagina.locator('#idioma').selectOption('es');
    await pagina.getByRole('button',{name:'Ver solo la ficha de DELTA'}).press('Space');
    await expect(pregunta).toBeFocused();
    await expect(pagina.locator('[data-fuente-caso="CA-004"]')).toHaveAttribute('aria-current','true');
    await expect(votos.locator('time')).toHaveCount(0);
    if (tamano === 'movil') {
      const ventana = pagina.viewportSize();
      await pagina.setViewportSize({width:320, height:600});
      await pagina.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      await consultar('Horarios','CA-002');
      await expect(declaradas.locator('.evidencia')).toHaveCount(0);
      await pagina.evaluate(() => { document.documentElement.style.fontSize = ''; });
      await pagina.setViewportSize(ventana);
    }
    await pagina.getByRole('link', {name: 'Volver a la comparación'}).first().click();
    await expect(pagina.locator('#abrir-ficha-C')).toBeFocused();
    await expect(pagina.locator('.fuentes-propuesta')).toHaveCount(2);
    await pagina.getByRole('link', {name: 'Ver la tarjeta para compartir'}).click();
    const postal = pagina.locator('.postal');
    await expect(postal.getByRole('heading', {level: 2})).toHaveText('Mapa de una persona ficticia');
    await expect(postal.locator('.eje-postal')).toHaveCount(4);
    await expect(postal.locator('.eje-postal').last()).toContainText('Faltan respuestas');
    await expect(postal.locator('.eje-postal').nth(1)).toContainText(/Posición 41,7\s*% · Margen 25\s*% – 58,3\s*%/);
    await expect(postal.locator('.puentes-postal li')).toHaveText(['Biblioteca, en 1 caso.', 'Plazas, en 2 casos.', 'Parques, en 2 casos.']);
    assert.doesNotMatch(await postal.evaluate(n => n.outerHTML), prohibido);
    assert.doesNotMatch(await postal.ariaSnapshot(), prohibido);
    await expect(pagina.locator('#guardar-postal-texto')).toHaveAccessibleName('Guardar texto TXT');
    await expect(pagina.getByRole('group', {name: 'Tarjeta para compartir'})).toHaveAccessibleDescription(/sin contraseña, aunque borres tus respuestas/);
    const antesTexto = await historial();
    if (process.argv.includes('--capturas-tarjeta-texto')) {
      await pagina.mouse.move(0, 0);
      await pagina.evaluate(() => scrollTo(0, 0));
      await captura(pagina, 'despues', tamano, tema, pagina, carpetaTexto);
    }
    const texto = await comprobarTarjetaTxt(pagina, tamano === 'movil');
    assert.match(texto, /Sonido\nPlazas con música \(0\s*%\)\nPlazas tranquilas \(100\s*%\)\nPosición 41,7/);
    assert.deepEqual(await historial(), antesTexto);
    if (process.argv.includes('--capturas-tarjeta-texto') && tamano === 'movil' && tema === 'claro') {
      await writeFile(join(carpetaTexto, 'ejemplo.txt'), texto);
    }
    if (capturar) {
      await captura(pagina, 'guardar', tamano, tema);
      await captura(pagina, 'tarjeta', tamano, tema, postal);
    }
    const png = await comprobarLecturaPng(pagina);
    if (capturarPng) await capturarPngAbierto(navegador, png, tamano, tema, 'despues');
    if (capturar && tamano === 'movil') await writeFile(join(carpeta, 'imagen-' + tema + '.png'), png);
    assert.deepEqual(await meta(), previos);
    assert.deepEqual(await leerSesion(pagina), sesion);
    assert.deepEqual(peticiones, []);
    assert.deepEqual(fallos, []);
  } finally { await pagina.close(); }
}

export async function probarPrivacidadPostal(navegador, origen) {
  const pagina = await navegador.newPage({viewport: {width: 320, height: 740}});
  try {
    const cdp = await pagina.context().newCDPSession(pagina);
    await cdp.send('Page.setFontSizes', {fontSizes: {standard: 32}});
    await pagina.addInitScript(() => {
      window.textosDelPng = [];
      const pintar = CanvasRenderingContext2D.prototype.fillText;
      CanvasRenderingContext2D.prototype.fillText = function(texto, ...args) {
        window.textosDelPng.push(texto);
        return pintar.call(this, texto, ...args);
      };
    });
    await pagina.goto(origen + '/#mapa');
    await pagina.getByRole('link', {name: 'Ver la tarjeta para compartir'}).click();
    await expect(pagina.getByText(/hacen falta al menos dos respuestas/)).toBeVisible();
    await expect(pagina.locator('#guardar-postal')).toHaveCount(0);
    await expect(pagina.locator('#guardar-postal-texto')).toHaveCount(0);
    const sesion = await leerSesion(pagina);
    sesion.registro.respuestas = structuredClone(registroEjemplo.respuestas);
    sesion.registro.importancias = registroEjemplo.importancias;
    await guardarSesionDePrueba(pagina, sesion);
    await pagina.reload();
    await expect(pagina.locator('#nombre-postal')).toHaveText('Mi mapa del pueblo');
    await comprobarReflujo(pagina);
    const original = await descargar(pagina);
    const texto = await comprobarTarjetaTxt(pagina);
    const lectura = await pagina.evaluate(() => window.textosDelPng.join(' ').replace(/\s+/gu, ' '));
    assert.match(lectura, /Pueblo ficticio · Datos del 1 de diciembre de 2026/);
    assert.match(lectura, /Puentes.*Biblioteca, en 1 caso.*Parques, en 2 casos/);
    assert.match(lectura, /Plazas con música Plazas tranquilas 0 % 100 %.*41,7 %/);
    assert.doesNotMatch(lectura, prohibido);
    const letras = sesion.registro.ciegas.letras;
    [letras.ALFA, letras.BETA] = [letras.BETA, letras.ALFA];
    sesion.registro.respuestas.find(r => r.tipo === 'libre').texto = 'Mi texto privado sobre ALFA.';
    await guardarSesionDePrueba(pagina, sesion);
    await pagina.reload();
    await expect(pagina.locator('#nombre-postal')).toHaveText('Mi mapa del pueblo');
    assert.ok(original.equals(await descargar(pagina)), 'La permutación de las letras y las palabras privadas conservan el PNG entero');
    assert.equal(await comprobarTarjetaTxt(pagina), texto);

    // El texto funciona sin Canvas. Un fallo al crear el archivo avisa sin repetir datos del perfil.
    await pagina.evaluate(() => {
      window.contextoPostal = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = () => null;
      const crear = URL.createObjectURL;
      URL.createObjectURL = () => { URL.createObjectURL = crear; throw new Error('Fallo de prueba'); };
    });
    await pagina.locator('#guardar-postal-texto').press('Enter');
    await expect(pagina.locator('#error-postal')).toHaveText('No se ha podido guardar el texto. Puedes volver a intentarlo.');
    await comprobarReflujo(pagina);
    assert.equal(await comprobarTarjetaTxt(pagina), texto);
    await pagina.evaluate(() => { HTMLCanvasElement.prototype.getContext = window.contextoPostal; });

    // Recuperación tras un fallo del codificador sin salir de la vista.
    await pagina.evaluate(() => {
      const codificar = HTMLCanvasElement.prototype.toBlob;
      HTMLCanvasElement.prototype.toBlob = function(fn) { HTMLCanvasElement.prototype.toBlob = codificar; fn(null); };
    });
    await pagina.locator('#guardar-postal').click();
    await expect(pagina.locator('#error-postal')).toBeVisible();
    assert.ok(original.equals(await descargar(pagina)));

    // La siguiente activación debe recoger un perfil parcial y, después, su borrado.
    sesion.registro.respuestas = sesion.registro.respuestas.slice(0, 2);
    await guardarSesionDePrueba(pagina, sesion);
    await pagina.evaluate(() => dispatchEvent(new Event('focus')));
    await expect(pagina.locator('.eje-postal circle')).toHaveCount(1);
    await expect(pagina.locator('.puentes-postal p')).toContainText('aún no hay puentes');
    assert.ok(!original.equals(await descargar(pagina)));
    assert.notEqual(await comprobarTarjetaTxt(pagina), texto);
    sesion.registro.respuestas = [];
    await guardarSesionDePrueba(pagina, sesion);
    await pagina.evaluate(() => dispatchEvent(new Event('focus')));
    await expect(pagina.locator('#guardar-postal')).toHaveCount(0);
    await expect(pagina.locator('#guardar-postal-texto')).toHaveCount(0);
    await expect(pagina.locator('#titulo')).toBeFocused();
    await comprobarReflujo(pagina);
  } finally { await pagina.close(); }

  const estatica = await navegador.newPage({javaScriptEnabled: false});
  try {
    await estatica.goto(origen + '/?lang=gl#ficha-D');
    const contenido = propiedad => estatica.locator(`meta[property="${propiedad}"]`).getAttribute('content');
    assert.equal(await contenido('og:title'), 'Pueblo de ejemplo · Entenderse');
    assert.equal(await contenido('og:description'), await estatica.locator('meta[name="description"]').getAttribute('content'));
    assert.equal(await estatica.locator('meta[name="robots"]').getAttribute('content'), 'noindex');
    const imagen = new URL(await contenido('og:image'), origen);
    assert.equal(imagen.pathname + imagen.search + imagen.hash, '/vista-previa.png');
    const portada = await estatica.request.get(origen + imagen.pathname);
    assert.equal(portada.headers()['content-type'], 'image/png');
    const png = await portada.body();
    assert.equal(png.readUInt32BE(16), 1200);
    assert.equal(png.readUInt32BE(20), 630);
  } finally { await estatica.close(); }
}
