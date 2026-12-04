import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, expect } from '@playwright/test';
import { preview } from 'vite';
import terminos from '../../content/terminos-vetados.json' with { type: 'json' };
import { comprobarVetados } from '../../factory/vetados.ts';
import { comprobarReflujo, relacionContraste } from './accesibilidad.mjs';
import { probarAyudas } from './ayudas.mjs';
import { probarBancoLocal } from './banco-local.mjs';
import { probarComparacion, probarIntercambio, probarLetraNueva } from './comparacion.mjs';
import { capturarEntrada, generarPortadaSocial, probarFichaYPostal, probarPrivacidadPostal } from './compartir.mjs';
import { probarBorradoConBorrador, probarBorradoDelNavegador, probarSaltarTrasBorrado, probarSaltoConRespuestaNueva } from './borrado.mjs';
import { probarEntradaAlAncla, probarFocoInicial, probarRecargaDelAncla, probarSaltoAntesDelModulo } from './foco-inicial.mjs';
import { capturarApariencia, capturarAvisos, comprobarPorcentajes, probarCatalogoParcial } from './idiomas.mjs';
import { capturarLecturaAmpliada, probarLecturaAmpliada } from './lectura-ampliada.mjs';
import { probarOpcionLarga, probarReflujoIntermedio } from './reflujo.mjs';
import { probarProgreso } from './progreso.mjs';
import { probarParejas } from './probar-parejas.mjs';
import { probarAlcance } from './alcance.mjs';
import { probarImportancia, probarPesosEntrePestanas } from './importancia.mjs';
import { probarInforme } from './informe.mjs';
import { probarRespaldo } from './respaldo.mjs';
import { probarFirmeza } from './firmeza.mjs';
import { probarGlosario } from './glosario.mjs';
import { probarMetodo } from './metodo.mjs';
import { probarCasosEje } from './casos-eje.mjs';
import { probarCobertura } from './cobertura.mjs';
import { probarLimites } from './limites-ejes.mjs';
import { probarFuentesExcluidas } from './fuentes-excluidas.mjs';
import { probarConexionTemporal, probarLlegada, probarPausa } from './llegada.mjs';
import { probarExtremos, probarPlanoEjemplo, probarPlanoPersonal } from './mapa.mjs';
import { probarMapaAmplio } from './mapa-amplio.mjs';
import { capturarMapaEntrePestanas, probarMapaEntrePestanas, probarVueltaSinCanal } from './pestanas.mjs';
import { comprobarVigilancia, probarRecorridoSinIA } from './recorrido.mjs';
import { capturarAvisoRegistro, probarFechasRegistro, probarRegistroAnterior } from './registro.mjs';
import { probarSituacionGuardada } from './situacion.mjs';
import { probarSelectorTurno, probarTurnosEntrePestanas, probarTurnoDuranteNavegacion } from './elegir-turno.mjs';
import { probarArchivosInvalidos, probarBorradoEntrePestanas, probarConfirmacionTrasBorrado, probarCopias, probarCopiaTemporal, probarSegundoBorrado } from './tus-datos.mjs';
import { probarDosPestanas, probarFalloDeGuardado, probarRespuestaLibre, probarSaltoSinSubmitter, probarVersionYOrden } from './tarjeta.mjs';

const capturar = process.argv.includes('--capturas');
const capturarTarjeta = process.argv.includes('--capturas-tarjeta');
const capturarMapa = process.argv.includes('--capturas-mapa');
const capturarPolos = process.argv.includes('--capturas-polos');
const carpeta = fileURLToPath(new URL('./capturas/X-103/', import.meta.url));
const carpetaMapa = fileURLToPath(new URL('./capturas/X-203/', import.meta.url));
const carpetaPolos = fileURLToPath(new URL('./capturas/X-111/', import.meta.url));
const configFile = fileURLToPath(new URL('../../app/vite.config.mjs', import.meta.url));
const problemas = [];
const aviso = 'Datos de ejemplo: nada de esto es real.';

async function comprobarRotulosVisibles(pagina, esperados = []) {
  const rotulos = pagina.getByRole('heading').or(pagina.getByRole('button'))
    .or(pagina.getByRole('link')).or(pagina.locator('summary:visible, select:visible option, .eje .polos > span'));
  const textos = await rotulos.evaluateAll(nodos => nodos.map(nodo => ({
    donde: location.hash + '/' + nodo.localName,
    tipo: nodo.matches('h1,h2,h3,h4,h5,h6,[role="heading"], .eje .polos > span') ? 'titulo' : 'boton',
    texto: nodo instanceof HTMLOptionElement ? nodo.label : nodo.innerText,
  })));
  const hallazgos = comprobarVetados(terminos, textos).map(h => [h.donde, h.terminoId]);
  assert.deepEqual(hallazgos, esperados, 'Revisión de los rótulos del pueblo de ejemplo');
}

async function pantalla(pagina, nombre, tamano, tema) {
  await expect(pagina.getByText(aviso, { exact: true })).toBeVisible();
  await pagina.evaluate(() => document.fonts.ready);
  await comprobarReflujo(pagina);
  await comprobarRotulosVisibles(pagina);
  if (capturar) {
    await pagina.screenshot({path: join(carpeta, `${nombre}-${tamano}-${tema}.jpg`), fullPage: true,
      animations: 'disabled', type: 'jpeg', quality: 87});
  }
}

async function recorrido(navegador, origen, tamano, tema) {
  const movil = tamano === 'movil';
  const contexto = await navegador.newContext({
    viewport: movil ? {width: 360, height: 800} : {width: 1366, height: 900},
    colorScheme: tema === 'claro' ? 'light' : 'dark', isMobile: movil, hasTouch: movil,
    locale: 'es-ES', reducedMotion: 'reduce', serviceWorkers: 'block',
  });
  const peticiones = [];
  await contexto.route(/./, ruta => {
    const req = ruta.request();
    const url = new URL(req.url());
    // Chromium puede volver a solicitar el icono en cada navegación por fragmento si la prueba desactiva la caché.
    const icono = url.origin === origen && url.pathname === '/marca.svg' && !url.search && req.method() === 'GET';
    if (icono) return ruta.continue();
    peticiones.push(req.resourceType() + ' ' + url.pathname + url.search);
    if (new URL(req.url()).origin !== origen || req.method() !== 'GET' ||
        !['document', 'stylesheet', 'font', 'script', 'image'].includes(req.resourceType())) {
      problemas.push(`Petición inesperada ${req.method()} ${req.resourceType()} ${req.url()}`);
      return ruta.abort();
    }
    return ruta.continue();
  });
  const pagina = await contexto.newPage();
  pagina.on('pageerror', err => problemas.push(err.message));
  pagina.on('console', msg => { if (msg.type() === 'error') problemas.push(msg.text()); });
  pagina.on('websocket', ws => problemas.push('WebSocket ' + ws.url()));
  if (capturar || capturarTarjeta || capturarMapa) {
    // Mismo orden y orientación para comparar los cuatro juegos de capturas.
    await pagina.addInitScript(() => {
      let semilla = 251;
      Math.random = () => (semilla = semilla * 48271 % 2147483647) / 2147483647;
    });
  }
  const activar = elemento => movil ? elemento.tap() : elemento.click();
  const titulo = pagina.getByRole('heading', { level: 1 });
  const boton = nombre => pagina.getByRole('button', { name: nombre, exact: true });
  const enlace = nombre => pagina.getByRole('link', { name: nombre, exact: true });
  const tabla = pagina.getByRole('table');
  const capturaMapa = async nombre => {
    await comprobarReflujo(pagina);
    await comprobarRotulosVisibles(pagina);
    if (capturarMapa) {
      await pagina.evaluate(() => document.fonts.ready);
      await pagina.screenshot({path:join(carpetaMapa, `${nombre}-${tamano}-${tema}.jpg`),
        type:'jpeg', quality:87, fullPage:true, animations:'disabled'});
    }
  };
  try {
    const documento = await pagina.goto(origen + '/');
    const politica = documento.headers()['content-security-policy'];
    const saltoInicial = pagina.locator('script:not([src])');
    await expect(saltoInicial).toHaveCount(1);
    const huella = createHash('sha256').update(await saltoInicial.textContent()).digest('base64');
    for (const directiva of ["default-src 'none'", `script-src 'self' 'sha256-${huella}'`, "style-src 'self'", "connect-src 'none'", "form-action 'none'", "frame-ancestors 'none'"]) {
      assert.ok(politica.split(';').map(d => d.trim()).includes(directiva), directiva);
    }
    assert.ok(!/unsafe-|https?:|data:/.test(politica));
    const meta = await pagina.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
    assert.equal(meta, politica.split('; frame-ancestors')[0]);
    await expect(titulo).toHaveText('Pueblo de ejemplo');
    const temaControl = pagina.getByRole('combobox', { name: 'Apariencia', exact: true });
    const colores = () => pagina.locator('body').evaluate(n => [getComputedStyle(n).color, getComputedStyle(n).backgroundColor]);
    const inicial = await colores();
    assert.ok(relacionContraste(...inicial) >= 4.5);
    await temaControl.selectOption(tema === 'claro' ? 'oscuro' : 'claro');
    assert.notEqual((await colores())[1], inicial[1]);
    await temaControl.selectOption('sistema');
    assert.deepEqual(await colores(), inicial);
    await pantalla(pagina, 'portada', tamano, tema);
    if (!movil) {
      await pagina.reload();
      await pagina.keyboard.press('Tab');
      await expect(enlace('Ir al contenido')).toBeFocused();
      await pagina.keyboard.press('Enter');
      await expect(titulo).toBeFocused();
    }
    await activar(enlace('Empezar'));
    await expect(titulo).toBeFocused();
    await expect(titulo).toHaveText('¿Qué horario propondrías?');
    await expect(pagina.locator('input:checked')).toHaveCount(0);
    await expect(pagina.locator('.opcion')).toHaveCount(4);
    await pantalla(pagina, 'caso-1', tamano, tema);
    const orden = await pagina.locator('.opcion input').evaluateAll(inputs => inputs.map(i => i.value));
    await probarRespuestaLibre(pagina, origen, activar, tamano, tema, capturarTarjeta);

    const primero = pagina.locator('.opcion input[value="CA-001-a"]');
    if (movil) await primero.tap();
    else { await primero.focus(); await pagina.keyboard.press('Space'); }
    await expect(primero).toBeChecked();
    const recursos = peticiones.length;
    await pagina.getByRole('combobox', {name:'Idioma'}).selectOption('ca');
    await expect(primero).toBeChecked();
    await expect(pagina.getByText('Texto disponible en castellano')).toBeVisible();
    await activar(boton('Continuar'));
    await expect(titulo).toHaveText('¿Qué turno pedirías para el equipo?');
    await expect(pagina.locator('input:checked')).toHaveCount(0);
    await pagina.getByRole('combobox', {name:'Idioma'}).selectOption('es');
    await pantalla(pagina, 'caso-2', tamano, tema);
    await activar(enlace('Volver al caso anterior'));
    await expect(primero).toBeChecked();
    assert.deepEqual(await pagina.locator('.opcion input').evaluateAll(inputs => inputs.map(i => i.value)), orden);
    await activar(boton('Continuar'));
    await activar(pagina.locator('.opcion input[value="CA-002-d"]'));
    await activar(boton('Ver mi mapa'));
    await expect(titulo).toHaveText('Tu mapa');
    const horarios = pagina.locator('[data-eje="D01"]');
    await expect(horarios.getByText('2 respuestas')).toBeVisible();
    await expect(horarios.locator('circle')).toHaveAttribute('cx', '50%');
    await expect(pagina.locator('.marca-punto')).toHaveCount(1);
    await pantalla(pagina, 'mi-mapa', tamano, tema);
    await activar(pagina.locator('summary'));
    await expect(tabla.getByRole('row', {name:/Horarios/})).toContainText(/50\s*%/);
    await expect(tabla.getByRole('row', {name:/Fiestas/})).toContainText('Faltan respuestas');
    await comprobarReflujo(pagina);
    await activar(pagina.locator('summary'));
    await probarPlanoPersonal(pagina, activar, capturaMapa);
    await activar(enlace('Volver a los casos de la biblioteca'));
    await activar(pagina.getByRole('radio', {name:'No lo tengo claro'}));
    await activar(boton('Continuar'));
    await activar(boton('Saltar'));
    await expect(pagina.locator('.marca-punto')).toHaveCount(0);
    await expect(horarios.getByText('0 respuestas · 1 duda')).toBeVisible();
    await expect(pagina.getByText(/Para situar el punto/)).toBeVisible();
    await expect(pagina.getByText(/hacen falta posiciones en Horarios y Sonido/)).toBeVisible();
    await expect(pagina.locator('.punto-plano')).toHaveCount(0);
    await capturaMapa('vacio');
    await activar(enlace('Volver a la portada'));
    await activar(enlace('Ver un mapa de ejemplo'));
    await expect(titulo).toHaveText('El mapa de una persona ficticia');
    await expect(pagina.locator('.marca-punto')).toHaveCount(3);
    const sonido = pagina.locator('[data-eje="D02"]');
    await expect(sonido.locator('.polos > span').first()).toHaveText(/^Plazas con música \(0\s*%\)$/);
    const x = parseFloat(await sonido.locator('circle').getAttribute('cx'));
    assert.ok(Math.abs(x - 100 * 5 / 12) < .001, 'El eje invertido conserva la fracción del motor');
    const [seccionJardin] = await pagina.locator('[data-eje="D03"] .polos span').allTextContents();
    await pantalla(pagina, 'ejemplo', tamano, tema);
    if (capturarPolos) {
      await mkdir(carpetaPolos, {recursive: true});
      await sonido.screenshot({path: join(carpetaPolos, `polos-${tamano}-${tema}.jpg`), type: 'jpeg', quality: 87, animations: 'disabled'});
    }
    await probarPlanoEjemplo(pagina, capturaMapa);
    await pagina.goBack();
    await expect(titulo).toHaveText('Pueblo de ejemplo');
    await pagina.goForward();
    await expect(titulo).toHaveText('El mapa de una persona ficticia');
    await expect(pagina.locator('[data-eje="D03"] .polos span').first()).toHaveText(seccionJardin);
    assert.deepEqual(peticiones.slice(recursos), [], 'Recursos nuevos durante el recorrido');
    assert.deepEqual(await contexto.cookies(), []);
    assert.deepEqual(await pagina.evaluate(() => [localStorage.length, sessionStorage.length]), [0, 0]);
  } finally { await contexto.close(); }
}

async function entradasDirectas(navegador, origen) {
  const contexto = await navegador.newContext({viewport:{width:320,height:740}, reducedMotion:'reduce'});
  const pagina = await contexto.newPage();
  try {
    for (const [lang, boton, oral] of [['ca-valencia','Començar','ca'],['eu','Hasi','eu'],['gl','Comezar','gl'],['xx','Empezar','es']]) {
      await pagina.goto(`${origen}/?lang=${lang}#inicio`);
      await expect(pagina.getByRole('link', { name:boton, exact:true }).locator('span')).toHaveAttribute('lang', oral);
      await expect(pagina.locator('h1 span')).toHaveAttribute('lang', 'es');
      await comprobarReflujo(pagina);
      await comprobarRotulosVisibles(pagina);
    }
    await pagina.goto(origen + '/#mapa');
    await expect(pagina.locator('.marca-punto')).toHaveCount(0);
    await pagina.locator('summary').click();
    await comprobarReflujo(pagina);
    // Control de la prueba en pantalla, con el selector cerrado y una opción sin seleccionar.
    await pagina.locator('#tema option[value="oscuro"]').evaluate(opcion => { opcion.label = 'Juntos'; });
    await pagina.locator('[data-eje="D01"] .polos > span').first().evaluate(polo => { polo.textContent = 'Sumar'; });
    await comprobarRotulosVisibles(pagina, [['#mapa/option', 'TV-046'], ['#mapa/span', 'TV-030']]);
    await pagina.reload();
    await pagina.goto(origen + '/#caso-2');
    await expect(pagina.getByText(aviso)).toBeVisible();
    await comprobarReflujo(pagina);
    await pagina.emulateMedia({forcedColors:'active'});
    await pagina.goto(origen + '/#ejemplo');
    await expect(pagina.locator('.marca-punto')).toHaveCount(3);
    await pagina.locator('summary').click();
    await comprobarReflujo(pagina);
    const estilos = await pagina.locator('.tira-continua').first().evaluate(svg => [
      getComputedStyle(svg.querySelector('circle')).fill, getComputedStyle(svg.closest('main')).backgroundColor,
    ]);
    assert.ok(relacionContraste(...estilos) >= 3);
    const contrastePlano = await pagina.locator('.plano-continuo').evaluate(svg => [
      getComputedStyle(svg.querySelector('.punto-plano')).fill, getComputedStyle(svg.querySelector('.fondo-plano')).fill,
    ]);
    assert.ok(relacionContraste(...contrastePlano) >= 3);
    await expect(pagina.locator('.margenes-plano')).toHaveCSS('animation-name','none');
  } finally { await contexto.close(); }
  const sinJs = await navegador.newContext({javaScriptEnabled:false, viewport:{width:320,height:740}});
  try {
    const estatica = await sinJs.newPage();
    await estatica.goto(origen);
    await expect(estatica.getByText(/Datos de ejemplo. Activa JavaScript/)).toBeVisible();
    await estatica.keyboard.press('Tab');
    await expect(estatica.getByRole('link', {name: 'Ir al contenido'})).toBeFocused();
    await estatica.keyboard.press('Enter');
    await expect(estatica.getByRole('main')).toBeFocused();
    await comprobarReflujo(estatica);
  } finally { await sinJs.close(); }
}

if (capturar) await mkdir(carpeta, {recursive:true});
if (capturarMapa) await mkdir(carpetaMapa, {recursive:true});
const servidor = await preview({configFile, preview:{host:'127.0.0.1', port:0}});
let navegador;
try {
  const origen = `http://127.0.0.1:${servidor.httpServer.address().port}`;
  navegador = await chromium.launch({channel:process.env.ENTENDERSE_CANAL_CHROMIUM || undefined});
  if (process.argv.includes('--portada-social')) await generarPortadaSocial(navegador, origen);
  for (const tamano of ['movil','escritorio']) {
    for (const tema of ['claro','oscuro']) {
      await recorrido(navegador, origen, tamano, tema);
      await probarLlegada(navegador, origen, tamano, tema, process.argv.includes('--capturas-llegada'));
      await probarPausa(navegador, origen, tamano, tema, process.argv.includes('--capturas-pausa') ? 'despues' : undefined);
      await probarRecorridoSinIA(navegador, origen, tamano, tema, process.argv.includes('--capturas-recorrido'));
      await probarComparacion(navegador, origen, tamano, tema, process.argv.includes('--capturas-comparacion'));
      await probarImportancia(navegador, origen, tamano, tema, process.argv.includes('--capturas-importancia'));
      await probarInforme(navegador, origen, tamano, tema, process.argv.includes('--capturas-informe') ? 'despues' : undefined);
      await probarRespaldo(navegador, origen, tamano, tema, process.argv.includes('--capturas-respaldo') ? 'despues' : undefined);
      await probarGlosario(navegador, origen, tamano, tema, process.argv.includes('--capturas-glosario') ? 'despues' : undefined);
      await probarMetodo(navegador, origen, tamano, tema, process.argv.includes('--capturas-metodo') ? 'despues' : undefined);
      await probarCasosEje(navegador, origen, tamano, tema, process.argv.includes('--capturas-eje') ? 'despues' : undefined,
        process.argv.includes('--capturas-desglose') ? 'despues' : undefined);
      await probarCobertura(navegador, origen, tamano, tema, process.argv.includes('--capturas-cobertura') ? 'despues'
        : process.argv.includes('--capturas-catalogo') ? 'catalogo'
        : process.argv.includes('--capturas-opciones') ? 'opciones' : undefined);
      await probarCopias(navegador, origen, tamano, tema, process.argv.includes('--capturas-datos'));
      await probarSegundoBorrado(navegador, origen, tamano, tema, process.argv.includes('--capturas-segundo-borrado') ? 'despues' : undefined);
      await probarBancoLocal(navegador, origen, tamano, tema, process.argv.includes('--capturas-banco'));
      const capturarPostal = process.argv.includes('--capturas-postal');
      await probarFichaYPostal(navegador, origen, tamano, tema, capturarPostal, process.argv.includes('--capturas-lectura-png'));
      if (capturarPostal) await capturarEntrada(navegador, origen, tamano, tema, 'despues');
      if (process.argv.includes('--capturas-procedencia')) await capturarEntrada(navegador, origen, tamano, tema, 'despues', true);
      const capturarSituacion = process.argv.includes('--capturas-situacion');
      const capturarTurno = process.argv.includes('--capturas-turno');
      if (capturarTurno || (tamano === 'movil' && tema === 'claro')) {
        await probarSelectorTurno(navegador, origen, tamano, tema, capturarTurno ? 'despues' : undefined);
      }
      if (capturarSituacion || (tamano === 'movil' && tema === 'claro')) {
        await probarSituacionGuardada(navegador, origen, tamano, tema, capturarSituacion ? 'despues' : undefined);
      }
      const capturarLetra = process.argv.includes('--capturas-letra');
      if (capturarLetra || (tamano === 'movil' && tema === 'claro')) {
        await probarLetraNueva(navegador, origen, tamano, tema, capturarLetra ? 'despues' : undefined);
      }
      await probarFocoInicial(navegador, origen, tamano, tema, process.argv.includes('--capturas-foco') ? 'despues' : undefined);
      await probarSaltoAntesDelModulo(navegador, origen, tamano, tema, process.argv.includes('--capturas-enlace'));
      await probarRecargaDelAncla(navegador, origen, tamano, tema, process.argv.includes('--capturas-historial'));
      await probarSaltoSinSubmitter(navegador, origen, tamano, tema, process.argv.includes('--capturas-salto') ? 'despues' : undefined);
      await probarBorradoDelNavegador(navegador, origen, tamano, tema, process.argv.includes('--capturas-borrado'));
      await probarBorradoConBorrador(navegador, origen, tamano, tema, process.argv.includes('--capturas-borrador') ? 'despues' : undefined);
      await probarSaltarTrasBorrado(navegador, origen, tamano, tema, process.argv.includes('--capturas-salto-borrado') ? 'despues' : undefined);
      console.log(`${tamano}, tema ${tema}: portada, dos casos y dos mapas comprobados.`);
    }
  }
  await entradasDirectas(navegador, origen);
  await comprobarVigilancia(navegador, origen);
  await probarConexionTemporal(navegador, origen);
  await probarIntercambio(navegador, origen);
  await probarPrivacidadPostal(navegador, origen);
  await probarEntradaAlAncla(navegador, origen);
  await probarSaltoConRespuestaNueva(navegador, origen);
  await probarAyudas(navegador, origen, process.argv.includes('--capturas-ayudas') ? 'despues' : undefined);
  await comprobarPorcentajes(navegador, origen, process.argv.includes('--capturas-idiomas') ? 'despues' : undefined);
  await probarCatalogoParcial(navegador);
  await probarFirmeza(navegador, process.argv.includes('--capturas-firmeza') ? 'despues' : undefined);
  await probarFuentesExcluidas(navegador, process.argv.includes('--capturas-excluidas') ? 'despues' : undefined);
  await probarLimites(navegador, process.argv.includes('--capturas-limites'), undefined,
    process.argv.includes('--capturas-cita') ? 'despues' : undefined);
  await probarAlcance(navegador, origen, process.argv.includes('--capturas-alcance') ? 'despues' : undefined,
    undefined, process.argv.includes('--capturas-orden') ? 'despues' : undefined);
  if (process.argv.includes('--capturas-apariencia')) await capturarApariencia(navegador, origen, 'despues');
  if (process.argv.includes('--capturas-validacion')) await capturarAvisos(navegador, origen, 'despues');
  if (process.argv.includes('--capturas-casillas')) await capturarAvisos(navegador, origen, 'despues', 'parecidas');
  await probarExtremos(navegador, origen);
  await probarMapaAmplio(navegador, origen, process.argv.includes('--capturas-mapa-amplio') ? 'despues' : undefined);
  await probarDosPestanas(navegador, origen);
  await probarTurnosEntrePestanas(navegador, origen);
  await probarPesosEntrePestanas(navegador, origen);
  await probarArchivosInvalidos(navegador, origen);
  await probarBorradoEntrePestanas(navegador, origen);
  await probarConfirmacionTrasBorrado(navegador, origen);
  await probarCopiaTemporal(navegador, origen);
  await probarTurnoDuranteNavegacion(navegador, origen);
  await probarMapaEntrePestanas(navegador, origen);
  await probarVueltaSinCanal(navegador, origen);
  await probarVersionYOrden(navegador, origen);
  await probarFalloDeGuardado(navegador, origen);
  await probarFechasRegistro(navegador, origen);
  await probarRegistroAnterior(navegador, origen);
  if (process.argv.includes('--capturas-registro')) await capturarAvisoRegistro(navegador, origen);
  await probarLecturaAmpliada(navegador, origen);
  await probarReflujoIntermedio(navegador, origen, process.argv.includes('--capturas-reflujo') ? 'despues' : undefined);
  await probarProgreso(navegador, origen, process.argv.includes('--capturas-progreso') ? 'despues' : undefined);
  await probarParejas(navegador, process.argv.includes('--capturas-parejas'),
    process.argv.includes('--capturas-grupos'), process.argv.includes('--capturas-expres'));
  await probarOpcionLarga(navegador, origen, process.argv.includes('--capturas-opcion-larga') ? 'despues' : undefined);
  if (process.argv.includes('--capturas-lectura')) await capturarLecturaAmpliada(navegador, origen);
  if (process.argv.includes('--capturas-pestanas')) await capturarMapaEntrePestanas(navegador, origen);
  assert.deepEqual(problemas, []);
  console.log('Correctos CSP, red local, teclado y toque, temas, idiomas, entradas directas y reflujo a 320 px.');
  console.log('Guardado comprobado al reabrir, entre pestañas, al cambiar la versión del caso y al interrumpir una escritura.');
  console.log('Fecha del registro comprobada en Madrid y Canarias, también al recuperar sesiones anteriores.');
  console.log('Borrado del navegador comprobado con una respuesta editada y con una respuesta ya marcada.');
  console.log('Mapa comprobado con los ejes invertidos, perfiles incompletos, dos perfiles espejo y márgenes puntuales.');
} finally {
  if (navegador) await navegador.close();
  await servidor.close();
}
