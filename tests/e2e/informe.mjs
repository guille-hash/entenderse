import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { comprobarReflujo } from './accesibilidad.mjs';
import { guardarSesionDePrueba } from './registro.mjs';
import { leerSesion } from './tarjeta.mjs';

const carpeta = new URL('./capturas/X-301/', import.meta.url);
const destino = nombre => fileURLToPath(new URL(nombre, carpeta));
const palabras = 'Abriría pronto para que se pueda estudiar antes de trabajar.';

async function comprobarImpresionPersonal(p, tamano, tema) {
  const inicial = await leerSesion(p);
  const permiso = p.getByRole('checkbox', {name:'Incluir mis propias palabras en esta impresión'});
  const imprimir = p.locator('#imprimir-informe');
  const foto = async estado => {
    if (!process.argv.includes('--capturas-citas')) return;
    const carpeta = new URL('./capturas/X-312/', import.meta.url);
    await mkdir(carpeta, {recursive:true});
    await p.locator('.imprimir').scrollIntoViewIfNeeded();
    await p.screenshot({path:fileURLToPath(new URL([estado,tamano,tema].join('-')+'.jpg',carpeta)),
      type:'jpeg', quality:87, animations:'disabled'});
  };
  const enPapel = async incluir => {
    // También si se imprime desde el navegador, sin pasar por el botón.
    await p.emulateMedia({media:'print'});
    const texto = await p.locator('main').innerText();
    assert.equal(texto.includes(palabras), incluir);
    assert.equal(texto.includes('con tus razones y tus palabras'), incluir);
    assert.match(texto, /Turno de mañana/);
    assert.doesNotMatch(texto, /ALFA|BETA|GAMMA|DELTA|Incluir mis propias palabras/i);
    await expect(p.locator('.mapa-impreso')).toBeVisible();
    await expect(p.locator('.anexo')).toBeVisible();
    await p.emulateMedia({media:'screen'});
    await expect(p.locator('.cita-personal')).toBeVisible();
  };
  await expect(permiso).not.toBeChecked();
  await expect(permiso).toHaveAccessibleDescription(/sin contraseña/);
  await foto('despues');
  await enPapel(false);
  await imprimir.focus();
  await p.keyboard.press('Shift+Tab');
  await expect(permiso).toBeFocused();
  await p.keyboard.press('Space');
  await foto('incluir');
  await enPapel(true);
  await permiso.uncheck();
  await enPapel(false);
  await permiso.check();
  if (tamano === 'escritorio' && tema === 'oscuro') {
    await p.emulateMedia({media:null});
    await p.pdf({format:'A4', tagged:true});
  } else {
    await p.evaluate(() => dispatchEvent(new Event('afterprint')));
  }
  await expect(permiso).not.toBeChecked();
  await enPapel(false);
  await permiso.check();
  await p.evaluate(() => dispatchEvent(new Event('pagehide')));
  await expect(permiso).not.toBeChecked();
  assert.deepEqual(await leerSesion(p), inicial);
}

export async function probarInforme(navegador, origen, tamano, tema, etapa) {
  if (etapa) await mkdir(carpeta, {recursive:true});
  const movil = tamano === 'movil';
  const p = await navegador.newPage({colorScheme:tema === 'claro' ? 'light' : 'dark',
    viewport:movil ? {width:360,height:800} : {width:1366,height:900}, reducedMotion:'reduce', locale:'es-ES'});
  const capturar = async (nombre, fullPage = true) => {
    await comprobarReflujo(p);
    if (etapa) await p.screenshot({path:destino([etapa,nombre,tamano,tema].join('-')+'.jpg'),
      type:'jpeg', quality:87, fullPage, animations:'disabled'});
  };
  const titulo = p.locator('#titulo');
  const imprimir = p.getByRole('button', {name:'Imprimir o guardar en PDF'});
  const leer = p.getByRole('link', {name:'Leer el informe'});
  try {
    await p.addInitScript(() => { Math.random = () => .75; window.print = () => { window.impreso = true; }; });
    await p.goto(origen + '/#ejemplo');
    await expect(titulo).toHaveText('El mapa de una persona ficticia');
    await p.locator('main .acciones').scrollIntoViewIfNeeded();
    await capturar('mapa', false);
    if (etapa === 'antes') return;
    const inicial = await leerSesion(p);
    await leer.press('Enter');
    await expect(titulo).toHaveText('El informe de una persona ficticia');
    await expect(titulo).toBeFocused();
    const informe = p.locator('[data-autoria="plantilla"]');
    await expect(informe.locator('.entradilla')).toContainText(/no te dice qué pensar ni a quién votar/i);
    await expect(informe.locator('ol li')).toHaveCount(3);
    await expect(informe).toContainText('«Fiestas»');
    await expect(p.locator('#imprimir-palabras')).toHaveCount(0);
    await expect(p.locator('.anexo')).toBeHidden();
    await capturar('ejemplo');
    await p.locator('#comparar-informe').click();
    await expect(p.locator('.propuesta h2')).toHaveCount(4);
    const propuestas = await p.locator('.propuesta h2').allInnerTexts();
    await p.locator('#ver-todas').click();
    await expect(p.locator('.fuentes-propuesta > summary')).toHaveCount(4);
    await leer.click();
    await imprimir.press('Enter');
    assert.equal(await p.evaluate(() => window.impreso), true);
    await p.emulateMedia({media:'print'});
    await expect(p.locator('.anexo')).toBeVisible();
    await expect(p.locator('#imprimir-informe')).toBeHidden();
    assert.deepEqual(await p.locator('.propuesta h3').allInnerTexts(), propuestas);
    const impreso = await p.locator('main').innerText();
    assert.match(impreso, /no te dice qué pensar ni a quién votar/i);
    for (const s of ['Datos de ejemplo','Puentes','Tu criterio propio','Fiestas','Margen de incertidumbre','plantillas fijas']) {
      assert.ok(impreso.includes(s), s);
    }
    assert.doesNotMatch(impreso, /ALFA|BETA|GAMMA|DELTA|\{\w+\}/i);
    await p.evaluate(() => document.fonts.ready);
    if (!movil && tema === 'oscuro') {
      const pdf = await p.pdf({format:'A4', tagged:true, outline:true,
        ...(etapa ? {path:destino('ejemplo.pdf')} : {})});
      assert.equal(pdf.toString('ascii',0,5), '%PDF-');
      assert.ok(pdf.includes('/StructTreeRoot'));
    }
    await p.emulateMedia({media:'screen'});
    assert.deepEqual(await leerSesion(p), inicial);

    await p.goto(origen + '/#informe');
    await expect(titulo).toHaveText('Tu informe de criterio');
    await expect(p.locator('#responder-informe')).toBeVisible();
    await expect(imprimir).toHaveCount(0);
    await capturar('sin-respuestas');
    const sesion = structuredClone(inicial);
    const actualizar = async () => {
      await guardarSesionDePrueba(p, sesion);
      await p.evaluate(() => window.dispatchEvent(new Event('focus')));
    };
    const respuesta = (n, datos) => ({casoId:'CA-00'+n, casoVersion:1, ...datos});
    sesion.registro.respuestas = [respuesta(3, {tipo:'no-claro'})];
    await actualizar();
    await expect(informe).toContainText('1 caso con «No lo tengo claro»');
    await p.emulateMedia({media:'print'});
    await expect(p.locator('.anexo .aviso-comparacion')).toContainText('Dudar es una respuesta válida');
    await expect(p.locator('.anexo .propuesta')).toHaveCount(0);
    await p.emulateMedia({media:'screen'});
    const libre = respuesta(1, {tipo:'libre', texto:palabras, parecidaA:['CA-001-a'], propuestaIA:false});
    sesion.registro.respuestas.push(libre, respuesta(2, {tipo:'opcion', opcionId:'CA-002-a'}));
    sesion.registro.importancias = {B01:0.5, B02:0.5};
    await actualizar();
    await expect(informe).toContainText(palabras);
    await expect(informe.locator('.frase')).not.toContainText('Celebraciones');
    await expect(imprimir).toHaveAccessibleDescription(/comparación a ciegas.*sin contraseña/);
    await capturar('personal');

    await p.context().setOffline(true);
    await comprobarImpresionPersonal(p, tamano, tema);
    await p.locator('#imprimir-palabras').check();
    await imprimir.focus();
    libre.texto = 'Lectura <em>en casa</em> & {tema} ' + 'a'.repeat(950);
    await actualizar();
    await expect(informe.locator('.cita-personal')).toContainText(libre.texto);
    await expect(informe.locator('em')).toHaveCount(0);
    await expect(imprimir).toBeFocused();
    await expect(p.locator('#imprimir-palabras')).not.toBeChecked();
    await p.emulateMedia({media:'print'});
    await expect(informe.locator('.cita-personal')).toBeHidden();
    await p.emulateMedia({media:'screen'});
    await p.selectOption('#idioma','eu');
    await expect(informe).toHaveAttribute('lang', 'es');
    await p.setViewportSize({width:320, height:740});
    await p.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    await comprobarReflujo(p);
    assert.doesNotMatch(p.url() + ' ' + await p.title(), /Lectura|en casa/);
    libre.casoVersion++;
    await actualizar();
    await expect(p.locator('main')).toContainText('versión anterior');
    await expect(p.locator('.cita-personal')).toHaveCount(0);
    await expect(p.locator('#imprimir-palabras')).toHaveCount(0);
  } finally { await p.close(); }
}
