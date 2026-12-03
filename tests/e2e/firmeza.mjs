import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { build, preview } from 'vite';
import * as motor from '../../core/src/index.ts';
import archivo from '../../data/ejemplo/casos.json' with { type: 'json' };
import { comprobarReflujo } from './accesibilidad.mjs';
import { prepararInformeFirme } from './respaldo.mjs';
import { guardarSesionDePrueba } from './registro.mjs';
import { leerSesion } from './tarjeta.mjs';

const raiz = fileURLToPath(new URL('../../', import.meta.url));
const carpeta = join(raiz, 'tests/e2e/capturas/X-314');
// La misma revisión del motor entrega el juicio y exporta decisionesDe (CC-005).
const conJuicios = Object.hasOwn(motor, 'decisionesDe');

async function probar(navegador, origen, tamano, tema, etapa, pdf) {
  const movil = tamano === 'movil';
  const p = await navegador.newPage({viewport:movil ? {width:360,height:800} : {width:1366,height:900},
    colorScheme:tema === 'claro' ? 'light' : 'dark', hasTouch:movil, reducedMotion:'reduce', locale:'es'});
  const foto = async (nombre, desde) => {
    if (!etapa) return;
    await desde.evaluate(n => window.scrollBy(0, n.getBoundingClientRect().y - 20));
    await p.screenshot({path:join(carpeta, [nombre,tamano,tema].join('-') + '.jpg'), type:'jpeg', quality:88});
  };
  try {
    await p.goto(origen + '/#informe');
    await expect(p.locator('#responder-informe')).toBeVisible();
    const sesion = await prepararInformeFirme(p, movil);
    const cambiar = async letras => {
      sesion.registro.respuestas = [...letras].map((letra, i) => {
        const casoId = 'CA-00' + (i + 1);
        return {casoId, casoVersion:1, tipo:'opcion', opcionId:casoId + '-' + letra};
      });
      await guardarSesionDePrueba(p, sesion);
      await p.evaluate(() => window.dispatchEvent(new Event('focus')));
    };
    await cambiar('dd');
    const define = p.locator('.pasaje').first();
    await expect(define).toContainText('ninguna posición destaca');
    await p.evaluate(() => document.fonts.ready);
    if (etapa === 'antes') return await foto('antes', define);
    await p.context().setOffline(true);
    const pregunta = p.locator('#explicar-firmeza');
    const detalle = define.locator('details.firmeza');
    await expect(detalle).not.toHaveAttribute('open');
    if (movil) await pregunta.tap();
    else await pregunta.press('Space');
    await expect(detalle).toContainText('2 decisiones distintas');
    const horarios = detalle.locator('[data-juicio=D01]');
    if (!conJuicios) {
      await expect(detalle.getByRole('list')).toHaveCount(0);
      await foto('regla', define);
      await p.emulateMedia({media:'print'});
      await expect(p.locator('.mapa-impreso')).toContainText('2 decisiones distintas');
      return;
    }
    await expect(horarios).toContainText('1 decisión');
    await expect(horarios).toContainText('Falta otra distinta');
    await expect(horarios.locator('.barra-firmeza')).toHaveCount(1);
    await expect(detalle.locator('[data-juicio=D02]')).toHaveCount(0);
    await foto('una', pregunta);
    // Entre los ocho perfiles donde solo el margen del mapa llega al centro.
    await cambiar('bdc');
    await expect(horarios).toContainText('El margen del mapa incluye el centro.');
    await expect(horarios.locator('.barra-firmeza')).toHaveCount(1);
    await expect(horarios).toContainText('66,7');
    await cambiar(movil ? 'ddc' : 'aab');
    await expect(horarios).toContainText('2 decisiones distintas');
    await expect(horarios).toContainText('posiciones firmes que destaca el informe');
    await expect(horarios.locator('.barra-firmeza')).toHaveCount(2);
    const cifras = horarios.locator('.cifras-firmeza');
    await expect(cifras.first()).toContainText(movil ? '91,7' : '8,3');
    await expect(cifras.last()).toContainText(movil ? '87,5' : '12,5');
    await expect(horarios).toBeVisible();
    if (!movil) await expect(pregunta).toBeFocused();
    const grupo = await cifras.last().textContent();
    const razon = await horarios.locator('p').textContent();
    await foto('dos', pregunta);
    await p.emulateMedia({media:'print'});
    await expect(detalle).toBeHidden();
    const impreso = p.locator('.mapa-impreso [data-eje=D01]');
    await expect(impreso).toContainText(razon);
    await expect(impreso.locator('.cifras-firmeza')).toHaveText(grupo);
    if (pdf && tema === 'claro') await p.pdf({path:join(pdf,tamano+'.pdf'),format:'A4',tagged:true});
    assert.deepEqual(await leerSesion(p), sesion);
    await p.emulateMedia({media:'screen',forcedColors:'active'});
    await p.setViewportSize({width:320,height:740});
    await p.evaluate(() => document.documentElement.style.fontSize = '200%');
    await comprobarReflujo(p);
  } finally { await p.close(); }
}

export async function probarFirmeza(navegador, etapa, pdf) {
  if (etapa) await mkdir(carpeta, {recursive:true});
  // Solo en la compilación de prueba, los dos primeros horarios son una decisión.
  const casos = archivo.casos.map((c,i) => i < 2 ? {...c, decisionId:'D01-X'} : c);
  const outDir = await mkdtemp(join(raiz, '.prueba-idiomas-firmeza-'));
  const config = {configFile:join(raiz,'app/vite.config.mjs'), build:{outDir}, logLevel:'error'};
  let servidor;
  try {
    await build({...config, plugins:[{name:'decision-ficticia', enforce:'pre', load(id) {
      if (id.endsWith('/data/ejemplo/casos.json')) return JSON.stringify({...archivo, casos});
    }}]});
    servidor = await preview({...config, preview:{host:'127.0.0.1',port:0}});
    const origen = 'http://127.0.0.1:' + servidor.httpServer.address().port;
    for (const tamano of ['movil','escritorio']) {
      for (const tema of etapa ? ['claro','oscuro'] : ['oscuro']) {
        await probar(navegador, origen, tamano, tema, etapa, pdf);
      }
    }
  } finally {
    await servidor?.close();
    await rm(outDir, {recursive:true,force:true});
  }
}
