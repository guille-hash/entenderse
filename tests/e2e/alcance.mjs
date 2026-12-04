import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { build, preview } from 'vite';
import datos from '../../data/ejemplo/posiciones.json' with { type: 'json' };
import moldes from '../../content/textos/comparacion.json' with { type: 'json' };
import { moldesWeb } from '../../app/textos-recorrido.ts';
import { comprobarReflujo } from './accesibilidad.mjs';
import { leerSesion } from './tarjeta.mjs';

const carpeta = fileURLToPath(new URL('./capturas/X-232/', import.meta.url));
const raiz = resolve(fileURLToPath(new URL('../../', import.meta.url)));
const identidades = /ALFA|BETA|GAMMA|DELTA|\{\w+\}/i;

// Retirar un enunciado del primer eje a todas, o a todas salvo una.
// En la de cuatro, la cuarta lista recibe las mismas posturas que la tercera.
// Los ensayos pasan por el motor sin cambiar los archivos del pueblo ni la web compilada.
async function ensayo(aptas, probar) {
  const posiciones = aptas <= 1
    ? datos.posiciones.filter(p => p.enunciadoId !== 'EN003' || (aptas === 1 && p.candidaturaId === 'BETA'))
    : datos.posiciones.filter(p => p.candidaturaId !== 'DELTA')
      .concat(datos.posiciones.filter(p => p.candidaturaId === 'GAMMA').map(p => ({...p, candidaturaId:'DELTA'})));
  // Catálogo deliberadamente parcial. No se traduce el molde para varias propuestas.
  const parciales = {'comparacion.alcance': '{aptas} / {total}', 'criterio-propio.explicacion-una': 'Bakarra',
    'comparacion.cita-unica': 'Aipua <b> &'};
  const textos = moldesWeb(moldes.textos).map(t => ({...t, eu: parciales[t.id]}));
  const outDir = await mkdtemp(join(raiz, '.prueba-idiomas-alcance-'));
  assert.equal(dirname(outDir), raiz);
  const config = {configFile: join(raiz, 'app', 'vite.config.mjs'), build:{outDir}, logLevel:'error'};
  let servidor;
  try {
    await build({...config, define:{__TEXTOS_COMPARACION__:JSON.stringify({...moldes, textos})},
      plugins:[{name:'cobertura-ficticia', enforce:'pre', load(id) {
      if (id.endsWith('/data/ejemplo/posiciones.json')) return JSON.stringify({...datos, posiciones});
    }}]});
    servidor = await preview({...config, preview:{host:'127.0.0.1', port:0}});
    await probar('http://127.0.0.1:' + servidor.httpServer.address().port);
  } finally {
    await servidor?.close();
    await rm(outDir, {recursive:true, force:true});
  }
}

async function probar(navegador, origen, aptas, tamano, tema, etapa, pdf, orden) {
  const p = await navegador.newPage({viewport:tamano === 'movil' ? {width:360,height:800} : {width:1366,height:900},
    colorScheme:tema === 'claro' ? 'light' : 'dark', reducedMotion:'reduce', locale:'es'});
  try {
    await p.goto(origen + '/#comparacion-ejemplo');
    await expect(p.locator('.propuesta')).toHaveCount(4);
    await expect(p.locator('.propuesta .marca-punto')).toHaveCount(aptas);
    await p.evaluate(() => document.fonts.ready);
    const sesion = await leerSesion(p);
    const principal = p.locator('main');
    const alcance = p.locator('.alcance');
    const criterio = p.locator('.apartado-comparacion').first();
    const apertura = p.locator('.apertura-mapa');
    if (orden && aptas < 2) {
      const destino = join(raiz, 'tests/e2e/capturas/X-242');
      await mkdir(destino, {recursive:true});
      await apertura.screenshot({path:join(destino, [orden,aptas,tamano,tema].join('-') + '.jpg'), type:'jpeg', quality:88});
      if (orden === 'antes') return;
    }
    if (etapa) {
      await mkdir(carpeta, {recursive:true});
      const imagen = nombre => ({path:join(carpeta, [etapa,nombre,tamano,tema].join('-') + '.jpg'),
        type:'jpeg', quality:86, animations:'disabled'});
      await p.locator('.apertura-mapa').evaluate(n => n.scrollIntoView());
      await p.screenshot(imagen(aptas === 1 ? 'una' : 'varias'));
      if (aptas === 1) await criterio.screenshot(imagen('criterio'));
    }
    if (etapa === 'antes') return;
    await p.context().setOffline(true);
    assert.doesNotMatch(await principal.innerHTML(), identidades);
    const explicacion = await apertura.locator('.entradilla').innerText();
    assert.match(explicacion, /No es una recomendación de voto/);
    if (aptas < 2) {
      assert.match(explicacion, /el orden no indica cercanía/);
      assert.match(explicacion, /por orden de letra/);
      assert.doesNotMatch(await principal.innerText(), /de más a menos coincidencia/);
    } else {
      assert.match(explicacion, /de más a menos coincidencia/);
    }
    if (aptas === 4) {
      await expect(alcance).toHaveCount(0);
      await expect(p.locator('.cita-unica')).toHaveCount(0);
      assert.doesNotMatch(await principal.innerText(), /una misma cita/i);
      assert.doesNotMatch(explicacion, /sin porcentaje/);
      await p.locator('#abrir-informe').press('Enter');
      await p.emulateMedia({media:'print'});
      await expect(p.locator('.comparacion-impresa h2 + p')).toHaveText(explicacion);
      await expect(p.locator('.anexo .marca-punto')).toHaveCount(4);
      return;
    }
    const texto = 'Hay porcentaje para ' + aptas + ' de 4 propuestas';
    if (aptas) await expect(alcance).toContainText(texto);
    else {
      await expect(alcance).toHaveCount(0);
      await expect(p.locator('.aviso-comparacion')).toContainText('aunque respondas a todos los casos');
      await expect(p.locator('.propuesta h2')).toHaveText([...'ABCD'].map(l => 'Propuesta ' + l));
      assert.doesNotMatch(await principal.innerText(), /%/);
    }
    if (aptas === 1) {
      await expect(criterio).toContainText('única propuesta con porcentaje');
      await expect(p.locator('.apartado-comparacion')).toHaveCount(1);
      assert.doesNotMatch(await principal.ariaSnapshot(), /más cercana|más lejana/);
      await p.selectOption('#idioma', 'eu');
      await expect(alcance.locator('[lang="eu"]')).toHaveText('1 / 4');
      await expect(criterio.locator('p [lang="eu"]')).toHaveText('Bakarra');
      await expect(p.locator('.cita-unica [lang="eu"]')).toHaveText('Aipua <b> &');
      await expect(p.locator('.cita-unica b')).toHaveCount(0);
      assert.doesNotMatch(await principal.innerText(), /una misma cita/i);
      await p.selectOption('#idioma', 'es');
    }
    const mensaje = await alcance.allTextContents();
    await p.locator('#ver-todas').press('Enter');
    await expect(p.locator('.fuentes-propuesta > summary')).toHaveCount(4);
    await p.locator('#abrir-informe').press('Enter');
    await p.emulateMedia({media:'print'});
    await expect(p.locator('.anexo .alcance')).toHaveText(mensaje);
    await expect(p.locator('.comparacion-impresa h2 + p')).toHaveText(explicacion);
    assert.doesNotMatch(await principal.innerText(), identidades);
    if (aptas === 1) assert.doesNotMatch(await principal.innerText(), /más cercana|más lejana/);
    if (pdf) await p.pdf({format:'A4', tagged:true, outline:true, path:join(pdf, aptas + '.pdf')});
    assert.deepEqual(await leerSesion(p), sesion);
    await p.emulateMedia({media:'screen'});
    await p.locator('#comparar-informe').click();
    await expect(apertura.locator('.entradilla')).toHaveText(explicacion);
    await expect(alcance).toHaveText(mensaje);
    await p.setViewportSize({width:320,height:740});
    await p.evaluate(() => document.documentElement.style.fontSize = '200%');
    await comprobarReflujo(p);
  } finally { await p.close(); }
}

export async function probarAlcance(navegador, origen, etapa, pdf, orden) {
  const recorrer = async (url, n) => {
    for (const tamano of ['movil','escritorio']) {
      for (const tema of ['claro','oscuro']) {
        if (!etapa && !orden && (tema !== 'oscuro' || tamano !== 'movil')) continue;
        await probar(navegador, url, n, tamano, tema, n ? etapa : undefined,
          tema === 'oscuro' && tamano === 'movil' ? pdf : undefined, orden);
      }
    }
  };
  if (etapa || pdf) await recorrer(origen, 3);
  await ensayo(0, url => recorrer(url, 0));
  await ensayo(1, url => recorrer(url, 1));
  if (etapa !== 'antes') await ensayo(4, url => probar(navegador, url, 4, 'movil', 'claro'));
}
