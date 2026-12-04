import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { build, preview } from 'vite';
import moldes from '../../content/textos/comparacion.json' with {type:'json'};
import candidaturas from '../../data/ejemplo/candidaturas.json' with {type:'json'};
import legislatura from '../../data/ejemplo/legislatura.json' with {type:'json'};
import posiciones from '../../data/ejemplo/posiciones.json' with { type:'json' };
import registro from '../../data/ejemplo/registro.json' with { type:'json' };
import { comprobarReflujo } from './accesibilidad.mjs';
import { guardarSesionDePrueba } from './registro.mjs';
import { leerSesion } from './tarjeta.mjs';

const raiz = fileURLToPath(new URL('../../', import.meta.url));
const carpeta = join(raiz, 'tests/e2e/capturas/X-239');
const mezclados = join(raiz, 'tests/e2e/capturas/X-240');
const cita = join(raiz, 'tests/e2e/capturas/X-241');
const regla = moldes.textos.find(f => f.id === 'comparacion.cita-unica').es;
const siglas = /ALFA|BETA|GAMMA|DELTA|F-000\d|EN00\d|Cita de prueba|\{\w+\}/;

// A4 con los márgenes de @page informe. Las cuatro fichas del pueblo, con y sin
// porcentaje, deben ocupar la misma superficie y caber juntas después del aviso.
async function comprobarHoja(p) {
  const ventana = p.viewportSize();
  const px = mm => mm * 96 / 25.4;
  await p.setViewportSize({width:Math.round(px(210 - 32)),height:Math.round(px(297 - 31))});
  const rectangulos = await p.locator('.anexo').evaluate(async anexo => {
    await document.fonts.ready;
    const inicio = anexo.getBoundingClientRect().top;
    return [...anexo.querySelectorAll('.propuesta')].map(ficha => {
      const {width,height,bottom} = ficha.getBoundingClientRect();
      return {width,height,fin:bottom-inicio};
    });
  });
  await p.setViewportSize(ventana);
  assert.equal(rectangulos.length,4);
  for (const {width,height,fin} of rectangulos) {
    assert.ok(Math.abs(width-rectangulos[0].width)<1 && Math.abs(height-rectangulos[0].height)<1);
    assert.ok(fin <= px(297 - 31), 'La ficha pasa a otra hoja A4: ' + fin + ' px desde el título del anexo');
  }
}

// Trece propuestas ficticias sin porcentaje. Solo los tres motivos adicionales
// de G se simulan en el DOM, porque el pueblo solo tiene tres ejes comparables.
async function comprobarAnexoLargo(navegador, origen, pdf) {
  const px = mm => Math.round(mm * 96 / 25.4);
  const p = await navegador.newPage({viewport:{width:px(178),height:px(266)},locale:'es'});
  const lista = p.locator('.anexo .propuestas');
  try {
    await p.goto(origen + '/#informe-ejemplo');
    await p.emulateMedia({media:'print'});
    await expect(p.locator('.anexo .metodo-impreso + .propuestas')).toBeVisible();
    await comprobarRegla(p.locator('.anexo'));
    await expect(lista.locator('h3')).toHaveText([...'ABCDEFGHIJKLM'].map(l => 'Propuesta ' + l));
    assert.doesNotMatch(await lista.innerHTML(), siglas);
    assert.doesNotMatch(await lista.innerText(), /%|PRUEBA/i);
    await p.evaluate(() => document.fonts.ready);
    const medidas = await lista.evaluate(n => {
      const motivos = n.children[6].querySelector('.limites-ejes');
      for (let i = motivos.children.length; i < 4; i++) {
        const motivo = motivos.firstElementChild.cloneNode(true);
        motivo.querySelector('dt').textContent = 'Eje de prueba ' + i;
        motivos.append(motivo);
      }
      return [...n.children].map(f => {
        const {width,height} = f.getBoundingClientRect();
        return {width,height,desborda:f.scrollWidth > f.clientWidth || f.scrollHeight > f.clientHeight};
      });
    });
    assert.equal(medidas.length,13);
    for (const {width,height,desborda} of medidas) {
      assert.ok(Math.abs(width-medidas[0].width)<1 && Math.abs(height-medidas[0].height)<1);
      assert.ok(!desborda && height < px(266));
    }
    if (pdf) {
      console.log('Alto de cada una de las 13 fichas en píxeles', medidas[0].height);
      await p.pdf({path:join(pdf,'trece.pdf'),format:'A4',tagged:true});
      await lista.evaluate(n => n.after(n.previousElementSibling));
      await p.pdf({path:join(pdf,'metodo-al-final.pdf'),format:'A4',tagged:true});
    }
  } finally { await p.close(); }
}

async function comprobarRegla(zona) {
  await expect(zona.locator('.cita-unica [lang="es"]')).toHaveText(regla);
  const texto = await zona.innerText();
  assert.equal(texto.match(/una misma cita/gi)?.length, 1);
  assert.ok(texto.indexOf(regla) < texto.indexOf('Propuesta '));
}

async function probar(navegador, origen, tamano, tema, capturas, pdf, etapa) {
  const movil = tamano === 'movil';
  const p = await navegador.newPage({viewport:movil ? {width:360,height:800} : {width:1366,height:900},
    colorScheme:tema === 'claro' ? 'light' : 'dark', hasTouch:movil, reducedMotion:'reduce', locale:'es'});
  try {
    await p.goto(origen + '/#comparacion');
    await expect(p.locator('#titulo')).toBeVisible();
    const sesion = await leerSesion(p);
    sesion.registro = {...structuredClone(registro), meta:sesion.registro.meta, orientaciones:sesion.registro.orientaciones};
    async function actualizar() {
      await guardarSesionDePrueba(p, sesion);
      await p.evaluate(() => window.dispatchEvent(new Event('focus')));
    }
    await actualizar();
    const b = p.getByRole('article', {name:'Propuesta B'});
    await expect(b).toContainText('9 casos en común');
    await expect(b).toContainText('Ejes con ese mínimo: 2 de 3.');
    await p.evaluate(() => document.fonts.ready);
    const red = [];
    p.on('request', r => { if (r.url() !== origen + '/marca.svg' || r.method() !== 'GET') red.push(r.url()); });
    await p.context().setOffline(true);
    const foto = async nombre => {
      if (capturas) await b.screenshot({path:join(carpeta, [nombre,tamano,tema].join('-') + '.jpg'),
        type:'jpeg',quality:88,animations:'disabled'});
    };
    const c = p.getByRole('article', {name:'Propuesta C'});
    await comprobarRegla(p.locator('main'));
    if (etapa) {
      for (const [nombre, zona] of [['inicio',p.locator('.apertura-mapa')],['ficha',c]]) {
        await zona.screenshot({path:join(cita,[etapa,nombre,tamano,tema].join('-') + '.jpg'),
          type:'jpeg',quality:88,animations:'disabled'});
      }
    }
    const motivos = c.locator('.limites-ejes');
    await expect(motivos.locator('dt')).toHaveText(['Horarios · Jardines', 'Sonido']);
    await expect(motivos.locator('dd')).toHaveText([
      'Menos de 3 casos en común por eje.', '3 casos en común, solo 2 con respaldo distinto.',
    ]);
    if (capturas) await c.screenshot({path:join(mezclados, ['despues',tamano,tema].join('-') + '.jpg'),
      type:'jpeg',quality:88,animations:'disabled'});
    const causas = await motivos.innerText();
    const limites = b.locator('.limites-ejes');
    await expect(limites.locator('dt')).toHaveText(['Jardines']);
    await expect(limites.locator('dd')).toHaveText(['3 casos en común, solo 2 con respaldo distinto.']);
    await expect(p.locator('.limites-ejes')).toHaveCount(2);
    await expect(p.locator('.entradilla')).toContainText('de más a menos coincidencia');
    assert.doesNotMatch(await p.locator('main').innerHTML(), siglas);
    assert.doesNotMatch(await b.innerText(), /%/);
    await foto('respaldos');
    const web = await limites.innerText();
    const activar = async id => movil ? p.locator(id).tap() : p.locator(id).press('Enter');
    await activar('#ver-todas');
    await activar('#abrir-informe');
    await p.emulateMedia({media:'print'});
    const impreso = p.locator('.anexo .propuesta[aria-labelledby="propuesta-B"] .limites-ejes');
    await expect(impreso).toBeVisible();
    await expect(p.locator('.comparacion-impresa h2 + p')).toContainText('de más a menos coincidencia');
    assert.equal(await impreso.innerText(), web);
    assert.equal(await p.locator('.anexo .propuesta[aria-labelledby="propuesta-C"] .limites-ejes').innerText(), causas);
    assert.doesNotMatch(await p.locator('.anexo').innerHTML(), siglas);
    await comprobarRegla(p.locator('.anexo'));
    if (!movil) await comprobarHoja(p);
    if (pdf && !movil && tema === 'claro') await p.pdf({path:join(pdf,'respaldos.pdf'),format:'A4',tagged:true});
    await p.emulateMedia({media:'screen'});
    await activar('#comparar-informe');
    assert.deepEqual(await leerSesion(p), sesion);
    await p.locator('#ver-B').focus();
    sesion.registro.respuestas[8] = {casoId:'CA-009',casoVersion:1,tipo:'saltar'};
    await actualizar();
    await expect(limites.locator('dt')).toHaveText(['Jardines']);
    await expect(limites.locator('dd')).toHaveText(['Menos de 3 casos en común por eje.']);
    await expect(p.locator('#ver-B')).toBeFocused();
    await expect(p.locator('.limites-ejes')).toHaveCount(4);
    await comprobarRegla(p.locator('main'));
    await foto('casos');
    await activar('#abrir-informe');
    await p.emulateMedia({media:'print'});
    await expect(impreso).toBeVisible();
    await expect(impreso).toContainText('Menos de 3 casos en común');
    await comprobarRegla(p.locator('.anexo'));
    if (!movil) await comprobarHoja(p);
    if (pdf && !movil && tema === 'claro') await p.pdf({path:join(pdf,'casos.pdf'),format:'A4',tagged:true});
    await p.emulateMedia({media:'screen'});
    await activar('#comparar-informe');
    await expect(b).toBeVisible();
    await p.emulateMedia({forcedColors:'active'});
    await p.setViewportSize({width:320,height:740});
    await p.evaluate(() => document.documentElement.style.fontSize = '200%');
    await comprobarReflujo(p);
    assert.doesNotMatch(await p.locator('main').innerHTML(), siglas);
    assert.deepEqual(red, []);
  } finally { await p.close(); }
}

export async function probarLimites(navegador, capturas = false, pdf, etapa) {
  if (etapa) await mkdir(cita, {recursive:true});
  if (capturas) await mkdir(carpeta, {recursive:true});
  if (capturas) await mkdir(mezclados, {recursive:true});
  // Únicamente la compilación de prueba repite la cita. El cálculo lo hace el motor instalado.
  const copia = structuredClone(posiciones);
  const sonido = copia.posiciones.find(p => p.candidaturaId === 'DELTA' && p.enunciadoId === 'EN004');
  for (const p of copia.posiciones) {
    if (p.candidaturaId === 'ALFA' && ['EN008','EN009'].includes(p.enunciadoId)) p.cita.cita = 'Cita de prueba';
    // C tiene pocos casos en Horarios y Jardines. En medio, Sonido llega a tres pero repite una cita.
    if (p.candidaturaId === 'DELTA' && ['EN005','EN006'].includes(p.enunciadoId)) {
      Object.assign(p, sonido, {enunciadoId:p.enunciadoId, cita:{...sonido.cita, cita:'Cita de prueba'}});
    }
  }
  await conDatos({posiciones:copia}, async origen => {
    for (const tamano of ['movil','escritorio']) {
      for (const tema of capturas || etapa ? ['claro','oscuro'] : ['claro']) {
        await probar(navegador, origen, tamano, tema, capturas, pdf, etapa);
      }
    }
  });
  const datos = structuredClone({posiciones:copia, registro, candidaturas, legislatura});
  datos.registro.respuestas[8] = {casoId:'CA-009',casoVersion:1,tipo:'saltar'};
  const modelo = candidaturas.candidaturas.find(c => c.id === 'GAMMA');
  for (const letra of 'EFGHIJKLM') {
    const id = 'PRUEBA' + letra;
    datos.candidaturas.candidaturas.push({...modelo,id,nombre:id,siglas:id});
    datos.legislatura.referencia.push(id);
    datos.registro.ciegas.letras[id] = letra;
    datos.posiciones.posiciones.push(...copia.posiciones.filter(p => p.candidaturaId === modelo.id)
      .map(p => ({...p,candidaturaId:id})));
  }
  await conDatos(datos, origen => comprobarAnexoLargo(navegador,origen,pdf));
}

export async function conDatos(datos, probar) {
  const outDir = await mkdtemp(join(raiz,'.prueba-idiomas-limites-'));
  const config = {configFile:join(raiz,'app/vite.config.mjs'), build:{outDir}, logLevel:'error'};
  let servidor;
  try {
    await build({...config, plugins:[{name:'datos-limites',enforce:'pre',load(id) {
      for (const nombre of Object.keys(datos)) {
        if (id.endsWith('/data/ejemplo/' + nombre + '.json')) return JSON.stringify(datos[nombre]);
      }
    }}]});
    servidor = await preview({...config, preview:{host:'127.0.0.1',port:0}});
    await probar('http://127.0.0.1:' + servidor.httpServer.address().port);
  } finally {
    await servidor?.close();
    await rm(outDir, {recursive:true,force:true});
  }
}
