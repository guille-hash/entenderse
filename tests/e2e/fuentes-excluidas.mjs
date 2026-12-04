// X-249. La copia para el navegador solo cambia datos ficticios, fuera de app/dist.
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import enunciados from '../../data/ejemplo/enunciados.json' with {type:'json'};
import posiciones from '../../data/ejemplo/posiciones.json' with {type:'json'};
import { conDatos } from './limites-ejes.mjs';
import { comprobarReflujo } from './accesibilidad.mjs';
import { leerSesion } from './tarjeta.mjs';

const carpeta = new URL('./capturas/X-249/', import.meta.url);
const excluido = 'Este enunciado queda fuera del cálculo.';
const personal = 'Las preguntas de este eje quedan fuera del porcentaje de coincidencia.';

async function probar(navegador, origen, tamano, tema, etapa) {
  const movil = tamano === 'movil';
  const p = await navegador.newPage({viewport:{width:movil ? 360 : 1366, height:800},
    hasTouch:movil, colorScheme:tema === 'claro' ? 'light' : 'dark', locale:'es', reducedMotion:'reduce'});
  try {
    await p.goto(origen + '/#comparacion-ejemplo');
    await expect(p.locator('#ver-todas')).toBeVisible();
    await expect(p.locator('[data-eje-fuentes]')).toHaveCount(0);
    await p.evaluate(() => document.fonts.ready);
    const sesion = await leerSesion(p), red = [];
    p.on('request', r => { if (r.method() !== 'GET' || r.url() !== origen + '/marca.svg') red.push(r.url()); });
    await p.context().setOffline(true);
    const abrir = async id => {
      const control = p.locator('#' + id);
      if (movil) await control.tap();
      else await control.press('Enter');
    };
    await abrir('ver-todas');
    await abrir('sigla-D');
    await abrir('leer-D-D02');
    const sonido = p.locator('#fuentes-D-D02');
    const filas = sonido.locator('li');
    await expect(filas).toHaveCount(3);
    const foto = async nombre => {
      if (!etapa) return;
      const archivo = new URL([nombre,tamano,tema].join('-') + '.jpg', carpeta);
      await p.locator('#ficha-D').screenshot({path:fileURLToPath(archivo), quality:85, animations:'disabled'});
    };
    await foto(etapa);
    if (etapa === 'antes') return;
    await expect(sonido.getByText(excluido)).toHaveCount(1);
    await expect(filas.first()).toContainText(excluido);
    await expect(filas.first()).toContainText('±1');
    await expect(sonido).not.toContainText(personal);
    await expect(sonido).not.toContainText('Actas de ejemplo');
    await abrir('leer-D-D04');
    await expect(p.locator('#fuentes-D-D04')).toContainText(personal);
    await expect(p.locator('#fuentes-D-D04 li')).toContainText('±0');
    if (etapa) {
      await abrir('leer-D-D02');
      await p.locator('#leer-D-D04').focus();
      await foto('personal');
      await abrir('leer-D-D02');
    }
    await abrir('sigla-A');
    await abrir('leer-A-D02');
    const gamma = p.locator('#fuentes-A-D02 li').first();
    await expect(gamma).toContainText(excluido);
    await expect(gamma).toContainText('-1 en la escala');
    await abrir('sigla-B');
    await abrir('leer-B-D02');
    const alfa = p.locator('#fuentes-B-D02 li').first();
    await expect(alfa).toContainText(excluido);
    await expect(alfa).toContainText('±0,5');
    await abrir('leer-B-D04');
    await expect(p.locator('#fuentes-B-D04')).toContainText(personal);
    await expect(p.locator('#fuentes-B-D04 li')).toHaveCount(0);
    await comprobarReflujo(p);
    if (movil) {
      await p.setViewportSize({width:320,height:740});
      await p.emulateMedia({forcedColors:'active'});
      await p.evaluate(() => document.documentElement.style.fontSize = '200%');
      await comprobarReflujo(p);
    }
    await abrir('abrir-ficha-D');
    const posiciones = p.locator('.dossier section').first();
    await expect(posiciones.getByText(excluido)).toHaveCount(1);
    await abrir('elegir-fuente');
    await p.locator('.preguntas-ficha summary').filter({hasText:'Sonido'}).press('Enter');
    await p.locator('[data-fuente-caso="CA-004"]').press('Enter');
    await p.locator('.otras-fichas summary').press('Enter');
    await p.locator('[data-otra-ficha="ALFA"]').press('Enter');
    const par = posiciones.locator('li').first();
    await expect(par.getByText(excluido)).toHaveCount(1);
    await expect(par).not.toContainText('hacia «');
    await expect(par.locator('dd').first()).toContainText('±1');
    await expect(par.locator('dd').last()).toContainText('±0,5');
    await expect(posiciones.locator('li').last()).toContainText('hacia «');
    await expect(p.locator('.dossier section').last()).toContainText('Actas de ejemplo');
    await expect(p.locator('.dossier section').last().getByText(excluido)).toHaveCount(1);
    await comprobarReflujo(p);
    assert.deepEqual(await leerSesion(p), sesion);
    assert.deepEqual(red, []);
  } finally { await p.close(); }
}

export async function probarFuentesExcluidas(navegador, etapa) {
  if (etapa) await mkdir(carpeta, {recursive:true});
  const datos = structuredClone({enunciados,posiciones});
  datos.enunciados.enunciados.find(e => e.id === 'EN004').aptoProyeccion = false;
  datos.enunciados.enunciados.push({id:'EN010',temaId:'T04',ejeId:'D04',direccion:1,
    origen:'nuevo',fuentes:[],texto:'El pueblo debería celebrar una fiesta de invierno.'});
  const base = posiciones.posiciones.find(p => p.candidaturaId === 'BETA' && p.canal === 'programa');
  datos.posiciones.posiciones.push({...base, enunciadoId:'EN010', valor:0, margen:0});
  await conDatos(datos, async origen => {
    for (const tamano of ['movil','escritorio']) for (const tema of ['claro','oscuro']) {
      await probar(navegador, origen, tamano, tema, etapa);
    }
  });
}
