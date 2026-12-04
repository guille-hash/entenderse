import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { expect } from '@playwright/test';
import ejemplo from '../../data/ejemplo/casos.json' with {type: 'json'};
import ejes from '../../data/ejemplo/ejes.json' with {type: 'json'};
import enunciados from '../../data/ejemplo/enunciados.json' with {type: 'json'};
import situaciones from '../../data/ejemplo/situaciones.json' with {type: 'json'};
import { ArchivoCasos } from '../../data/schemas/contrato.ts';
import { comprobarReflujo } from './accesibilidad.mjs';
import { visorParejas } from './visor-parejas.mjs';

function bancoDePrueba() {
  const casos = structuredClone(ejemplo.casos.slice(0, 2));
  const a = structuredClone(ejemplo.casos[3]);
  a.hermanoId = 'CA-005';
  const b = {...structuredClone(a), id: a.hermanoId, hermanoId: a.id,
    escena: 'Vives en la plaza. Un grupo de vecinos quiere tocar música allí los viernes.'};
  for (const o of b.opciones) o.id = o.id.replace(a.id, b.id);
  casos.push(a, b);
  return {...ejes, casos, enunciados: enunciados.enunciados, situaciones: situaciones.situaciones};
}

function probarMarcas(banco, orden) {
  const leer = casos => ArchivoCasos.parse({...ejemplo, casos}).casos;
  const montar = casos => visorParejas({...banco, casos: leer(casos)}, orden);
  const casos = structuredClone(banco.casos);
  const literal = montar(casos);
  assert.match(literal, /Una versión · 1 grupo/);
  assert.doesNotMatch(montar(casos.slice(0,2)), /<details id="decisiones"/);
  casos[2].decisionId = 'SONIDO';
  assert.equal(montar(casos), literal);
  casos[3].decisionId = 'OTRA';
  assert.throws(() => montar(casos), /otra decisión/);
  delete casos[3].decisionId;
  delete casos[2].decisionId;
  casos[0].decisionId = 'HORARIO';
  assert.equal(montar(casos), literal);
  for (const cambio of [{decisionId: ''}, {decisionId: 'a'}, {decisionId: 7}, {decisionId: 'A'.repeat(41)},
    {datoAjeno: true}, {hermanoId: casos[0].id}]) {
    assert.throws(() => leer([{...casos[0], ...cambio}]));
  }
  casos[1].decisionId = 'HORARIO';
  const html = montar(casos);
  assert.doesNotMatch(html, / · Propuesto</);
  casos[0].decisionId = casos[1].decisionId = 'OTRO-NOMBRE';
  assert.equal(montar(casos), html);
  casos[2].decisionId = casos[0].decisionId;
  assert.throws(() => montar(casos), /dos ejes|y aquí del eje/);
  // La marca de uno reúne a los dos si son idénticos. Si cambian, solo al marcado.
  casos[2].ejeId = casos[3].ejeId = casos[0].ejeId;
  const cuatro = montar(casos).split('<details id="decisiones">')[1].split('</details>')[0];
  assert.match(cuatro, /1 grupo</);
  assert.match(cuatro, /<small>CA-005</);
  casos[3].pregunta += ' ¿Por qué?';
  const tres = montar(casos).split('<details id="decisiones">')[1].split('</details>')[0];
  assert.match(tres, /1 grupo</);
  assert.match(tres, /id="grupo-CA-004" href="#CA-004"/);
  assert.doesNotMatch(tres, /<small>CA-005</);
  return html;
}

async function probarExpres(pagina, banco, sufijo) {
  const ver = async nombre => {
    await comprobarReflujo(pagina);
    if (!sufijo) return;
    const carpeta = 'tests/e2e/capturas/X-248';
    mkdirSync(carpeta, {recursive:true});
    await pagina.screenshot({path:join(carpeta, nombre + '-' + sufijo + '.jpg'), type:'jpeg',quality:86, fullPage:true});
  };
  const abrir = pagina.locator('#expres > summary');
  const horarios = pagina.locator('#leer-expres-D01');
  const sonido = pagina.locator('#leer-expres-D02');
  await expect(horarios).toBeHidden();
  await abrir.press('Space');
  await expect(horarios).toContainText('2 casos · 2 decisiones');
  await expect(sonido).toContainText('2 casos · 1 decisión');
  await ver('indice');
  await horarios.press('Enter');
  const eje = pagina.locator('article:visible');
  await expect(eje).toBeFocused();
  await expect(eje).toHaveAccessibleName('Horarios');
  await expect(eje).toContainText(banco.ejes[0].definicion);
  const polos = eje.locator('.polos-expres li');
  assert.deepEqual((await polos.allTextContents()).sort(), ['Abrir tarde','Abrir temprano']);
  const preguntas = eje.locator('.pregunta-expres');
  await expect(preguntas.locator(':scope > summary')).toHaveText(banco.casos.slice(0,2).map(c => c.id + ' ' + c.pregunta));
  await expect(eje.locator('.lista-opciones:visible,dd:visible')).toHaveCount(0);
  await ver('preguntas');
  const turno = preguntas.nth(1);
  await turno.locator(':scope > summary').press('Space');
  await expect(turno.locator('.escena')).toHaveText(banco.casos[1].escena);
  await expect(turno.locator('.lista-opciones:visible strong')).toHaveText(
    await pagina.locator('#CA-001 [aria-label="CA-002"] .lista-opciones strong').allTextContents());
  await expect(turno.locator('dd:visible')).toHaveCount(0);
  await ver('opciones');
  await turno.getByText(/Otra escena de CA-002/).press('Space');
  await expect(turno.getByText(banco.casos[1].variantes[0].escena)).toBeVisible();
  await turno.locator('.asignaciones > summary').press('Space');
  await expect(turno.locator('dd:visible')).toHaveCount(4);
  await comprobarReflujo(pagina);
  const volver = eje.getByRole('link', {name:'Volver al exprés'});
  await volver.last().press('Enter');
  await expect(horarios).toBeFocused();
  await sonido.press('Enter');
  await expect(eje).toBeFocused();
  await expect(eje).toContainText('una sola vez cada decisión repetida');
  await volver.first().press('Enter');
  await expect(sonido).toBeFocused();
  await abrir.press('Space');
}

export async function probarParejas(navegador, capturar = false, capturarGrupos = false, capturarExpres = false) {
  const banco = bancoDePrueba();
  const orden = '01a2b3c4';
  const html = visorParejas(banco, orden);
  const conMarcas = probarMarcas(banco, orden);
  assert.match(html, /<details id="iguales" open>/);
  assert.doesNotMatch(html, /href="#leer-iguales"/);
  assert.equal(probarMarcas(banco, orden.toUpperCase()), conMarcas);
  assert.equal(visorParejas(banco, orden.toUpperCase()), html);
  const ids = texto => [...texto.matchAll(/<dt><small>(CA-\d+-\w)/g)].map(m => m[1]);
  assert.notDeepEqual(ids(visorParejas(banco, '01a2b3c5')), ids(html));
  assert.throws(() => visorParejas(banco, '../fuera'), /código de orden/);
  const sinNombres = visorParejas({...banco, situaciones: []}, orden);
  assert.match(sinNombres, /Otra escena de CA-002<\/summary>/);
  assert.ok(!sinNombres.includes('turnos-noche'));
  const espejo = structuredClone(banco);
  for (const {polos} of espejo.ejes) [polos.mas2, polos.menos2] = [polos.menos2, polos.mas2];
  for (const c of espejo.casos) for (const {valor} of c.opciones.reverse()) {
    valor.principal *= -1;
    if (valor.secundario) valor.secundario.valor *= -1;
  }
  assert.equal(visorParejas(espejo, orden), html);
  assert.equal(probarMarcas(espejo, orden), conMarcas);
  const parcial = structuredClone(banco);
  for (const c of parcial.casos) c.expres = false;
  assert.doesNotMatch(visorParejas(parcial, orden), /<details id="expres">/);
  parcial.casos[0].expres = parcial.casos[3].expres = true;
  assert.throws(() => visorParejas(parcial, orden), /Versión exprés/);
  // La marca del hermano fuera del exprés también agrupa al de la misma pregunta.
  parcial.casos[2].ejeId = parcial.casos[3].ejeId = 'D01';
  parcial.casos[0].decisionId = parcial.casos[2].decisionId = 'HORARIO';
  const cruzado = visorParejas(parcial, orden);
  assert.match(cruzado, /2 casos · 1 decisión/);
  assert.deepEqual(Array.from(cruzado.matchAll(/class="pregunta-expres".*\n\s*<summary><small>([^<]+)/g), m => m[1]), ['CA-001','CA-005']);
  const cambio = structuredClone(banco);
  cambio.casos[3].opciones[0].valor.principal = .5;
  const distinto = visorParejas(cambio, orden);
  assert.ok(!distinto.includes('En ambas escenas') && distinto.includes('25 % del recorrido'));
  assert.throws(() => visorParejas({...banco, casos: banco.casos.slice(1)}, orden), /Revisar pareja/);
  cambio.casos[0].pregunta = '<b>Lectura</b>';
  cambio.casos[1].variantes.push({...cambio.casos[1].variantes[0], situacionId: 'otra'});
  cambio.situaciones[1].texto = '<b>Noche</b>';
  const variantes = visorParejas(cambio, orden);
  assert.ok(variantes.includes('&lt;b&gt;Lectura&lt;/b&gt;'));
  assert.match(variantes, /Otra escena de CA-002 · 1 de 2 · &lt;b&gt;Noche&lt;\/b&gt;/);
  assert.match(variantes, /Otra escena de CA-002 · 2 de 2<\/summary>/);

  const destino = 'tests/e2e/capturas/X-235';
  const grupos = 'tests/e2e/capturas/X-238';
  if (capturar) mkdirSync(destino, {recursive: true});
  if (capturarGrupos) mkdirSync(grupos, {recursive: true});
  mkdirSync('test-results', {recursive: true});
  const carpeta = mkdtempSync('test-results/parejas-');
  const archivo = join(carpeta, 'casos.html');
  writeFileSync(archivo, html);
  const url = pathToFileURL(archivo).href;
  const pagina = await navegador.newPage({locale: 'es', javaScriptEnabled: false});
  const problemas = [];
  pagina.on('request', r => { if (r.url() !== url && !r.url().startsWith('data:')) problemas.push(r.url()); });
  pagina.on('console', m => { if (m.type() === 'error') problemas.push(m.text()); });
  try {
    await pagina.context().setOffline(true);
    for (const [tamano, width] of [['movil', 360], ['escritorio', 1366]]) for (const tema of ['claro','oscuro']) {
      await pagina.setViewportSize({width, height: 800});
      await pagina.goto(url);
      await pagina.locator('#tema').selectOption(tema);
      await expect(pagina.locator('html')).toHaveCSS('color-scheme', tema === 'claro' ? 'light' : 'dark');
      const ver = async nombre => {
        await comprobarReflujo(pagina);
        if (capturar) await pagina.screenshot({path: join(destino, [nombre,tamano,tema].join('-') + '.jpg'),
          fullPage: true, type: 'jpeg', quality: 84});
      };
      await expect(pagina.locator('article:visible,form,script,input,textarea')).toHaveCount(0);
      await expect(pagina.locator('.aviso')).toContainText('Orden de las opciones · ' + orden);
      await ver('indice');
      await probarExpres(pagina, banco, capturarExpres && tamano + '-' + tema);
      await pagina.locator('#indice-CA-001').press('Enter');
      const par = pagina.locator('article:visible');
      await expect(par).toBeFocused();
      await expect(par.locator('.escenas .lista-opciones li')).toHaveCount(8);
      await expect(par.locator('dd:visible')).toHaveCount(0);
      await expect(par.locator('summary').first()).toHaveText('Otra escena de CA-002 · Trabajo de noche');
      await ver('distintas');
      await par.locator('summary').first().press('Space');
      await expect(par.getByText(banco.casos[1].variantes[0].escena)).toBeVisible();
      await par.getByRole('link', {name: /Siguiente/}).press('Enter');
      await expect(par).toHaveId('CA-004');
      await expect(par.locator('.comunes li')).toHaveCount(4);
      await par.locator('summary').press('Space');
      await expect(par.locator('dt:visible')).toHaveCount(4);
      await ver('comunes');
      await par.getByRole('link', {name: 'Índice'}).last().press('Enter');
      await expect(pagina.locator('#indice-CA-004')).toBeFocused();
    }
    await pagina.setViewportSize({width: 320, height: 740});
    await pagina.goto('about:blank');
    await pagina.goto(url);
    await pagina.evaluate(() => document.documentElement.style.fontSize = '200%');
    await probarExpres(pagina, banco);
    await comprobarReflujo(pagina);
    await pagina.locator('#indice-CA-004').press('Enter');
    await comprobarReflujo(pagina);
    writeFileSync(archivo, conMarcas);
    for (const [tamano,width] of [['movil',360],['escritorio',1366],['letra-doble',320]]) for (const tema of ['claro','oscuro']) {
      await pagina.goto('about:blank');
      await pagina.setViewportSize({width, height:800});
      await pagina.goto(url);
      await pagina.locator('#tema').selectOption(tema);
      if (width === 320) await pagina.evaluate(() => document.documentElement.style.fontSize = '200%');
      const comparar = pagina.locator('#decisiones');
      const capturarComparacion = async nombre => {
        if (!capturarGrupos || width === 320) return;
        const clip = await comparar.evaluate(n => {
          const r = n.getBoundingClientRect();
          return {x:0, y:scrollY + r.top - 16, width:innerWidth, height:r.height + 32};
        });
        await pagina.screenshot({path:join(grupos, `${nombre}-${tamano}-${tema}.jpg`), fullPage:true, clip, type:'jpeg',quality:88});
      };
      const abrir = comparar.locator(':scope > summary');
      const enlace = pagina.locator('#grupo-CA-001');
      const repetidas = comparar.locator('#iguales > summary');
      const literal = pagina.locator('#grupo-CA-004');
      await expect(abrir).toHaveText('Comparar preguntas · 2 grupos');
      await expect(enlace).toBeHidden();
      if (capturarGrupos && width !== 320) {
        await pagina.evaluate(() => document.fonts.ready);
        await pagina.screenshot({path:join(grupos, `indice-${tamano}-${tema}.jpg`), fullPage:true, type:'jpeg',quality:88});
      }
      await abrir.press('Space');
      await expect(comparar.getByRole('heading', {level:2})).toHaveText(['Varias versiones · 1 grupo', 'Una versión · 1 grupo']);
      await expect(literal).toBeHidden();
      await expect(comparar.locator('.dos > p')).toHaveCount(2);
      await comprobarReflujo(pagina);
      await capturarComparacion('preguntas');
      await enlace.press('Enter');
      const par = pagina.locator('article:visible');
      await expect(par).toBeFocused();
      await expect(par.locator('dd:visible')).toHaveCount(0);
      await comprobarReflujo(pagina);
      if (capturarGrupos && width !== 320) {
        await pagina.screenshot({path:join(grupos, `pareja-${tamano}-${tema}.jpg`), type:'jpeg',quality:88});
      }
      const vueltas = par.getByRole('link', {name:'Volver al grupo 1'});
      await expect(vueltas).toHaveCount(2);
      await (tema === 'claro' ? vueltas.first() : vueltas.last()).press('Enter');
      await expect(enlace).toBeFocused();
      await comparar.getByRole('link', {name:'Ir a «Una versión»'}).press('Enter');
      await expect(repetidas).toBeFocused();
      await pagina.keyboard.press('Space');
      await expect(literal).toBeVisible();
      await expect(comparar.locator('h3 small, li small')).toHaveText(['Grupo 1', 'Grupo 2 · CA-004 · CA-005']);
      await expect(literal).toContainText('Grupo 2');
      await comprobarReflujo(pagina);
      await capturarComparacion('iguales');
      await literal.press('Enter');
      await expect(par).toBeFocused();
      await expect(par.locator('.comunes li')).toHaveCount(4);
      await par.getByRole('link', {name:'Volver al grupo 2'}).first().press('Enter');
      await expect(literal).toBeFocused();
      await repetidas.press('Space');
      await expect(literal).toBeHidden();
      await abrir.press('Space');
      await expect(enlace).toBeHidden();
    }
    assert.deepEqual(problemas, []);
  } finally {
    await pagina.close();
    unlinkSync(archivo);
    rmdirSync(carpeta);
  }
}
