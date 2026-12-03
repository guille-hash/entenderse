import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { apartado, hayCitas, linea } from '../../app/src/pasajes.ts';
import { comprobarReflujo } from './accesibilidad.mjs';
import { vigilar } from './recorrido.mjs';
import { guardarSesionDePrueba } from './registro.mjs';
import { leerSesion } from './tarjeta.mjs';

const carpeta = new URL('./capturas/X-313/', import.meta.url);
const palabras = 'Me viene bien poder ir antes de comer.';

// C-206 solo cita hoy en «Lo que te define». Probar también los otros tres apartados.
function probarCitas() {
  const secciones = ['define', 'abiertos', 'preguntas', 'comoLeer'];
  for (const id of secciones) {
    const lectura = Object.fromEntries(secciones.map(s => [s, {titulo:'', explicacion:'', lineas:[]}]));
    assert.equal(hayCitas(lectura), false);
    const cita = {id:'palabras-CA-002', texto:'<b>ejemplo</b>'};
    lectura[id].lineas.push(cita);
    assert.equal(hayCitas(lectura), true);
    const html = id === 'comoLeer' ? linea(cita) : apartado(lectura[id], {preguntas:id === 'preguntas'});
    assert.ok(html.includes(`<${id === 'preguntas' ? 'li' : 'p'} class="cita-personal" dir="auto">&lt;b&gt;ejemplo`));
  }
}

export async function prepararInformeFirme(p, invertir = false) {
  const sesion = await leerSesion(p);
  const r = sesion.registro;
  r.importancias = {B01:1,B02:.5,B03:.5};
  r.orientaciones.D03 = invertir ? 'invertida' : 'directa';
  r.respuestas = [...'ab?abbaab'].map((letra, i) => {
    const casoId = 'CA-00' + (i + 1);
    const opcionId = casoId + '-' + letra;
    return {casoId, casoVersion:1, ...(letra === '?' ? {tipo:'no-claro'}
      : i === 1 ? {tipo:'libre', texto:palabras, parecidaA:[opcionId], propuestaIA:false}
        : {tipo:'opcion', opcionId})};
  });
  await guardarSesionDePrueba(p, sesion);
  return sesion;
}

export async function probarRespaldo(navegador, origen, tamano, tema, etapa) {
  if (etapa) await mkdir(carpeta, {recursive:true});
  probarCitas();
  const movil = tamano === 'movil';
  const p = await navegador.newPage({viewport:movil ? {width:360,height:800} : {width:1366,height:900},
    hasTouch:movil, colorScheme:tema === 'claro' ? 'light' : 'dark', reducedMotion:'reduce', locale:'es'});
  const foto = async (estado, desde) => {
    if (!etapa) return;
    await desde.evaluate(n => window.scrollBy(0, n.getBoundingClientRect().y - (n.matches('.afirmacion') ? 12 : 28)));
    await p.screenshot({path:fileURLToPath(new URL([estado,tamano,tema].join('-') + '.jpg', carpeta)),
      type:'jpeg', quality:88, animations:'disabled'});
  };
  const actualizar = async sesion => {
    await guardarSesionDePrueba(p, sesion);
    await p.evaluate(() => dispatchEvent(new Event('focus')));
  };
  try {
    const peticiones = [];
    const finCarga = etapa === 'antes' ? null : await vigilar(p.context(), origen, peticiones);
    await p.goto(origen + '/#informe');
    await expect(p.locator('#responder-informe')).toBeVisible();
    const sesion = await prepararInformeFirme(p, movil);
    await p.reload();
    const define = p.locator('.pasaje').first();
    await expect(define.locator('.afirmacion')).toHaveCount(3);
    await p.evaluate(() => document.fonts.ready);
    await foto(etapa, define);
    if (etapa === 'antes') return;
    finCarga();
    await p.context().setOffline(true);
    const bases = define.locator('.respaldo');
    await expect(bases).toHaveCount(3);
    await expect(define.locator('details[open]')).toHaveCount(0);
    assert.deepEqual(await p.locator('[id]').evaluateAll(ns => {
      const ids = ns.map(n => n.id);
      return ids.filter((id,i) => ids.indexOf(id) !== i);
    }), []);
    const resumen = p.locator('#respaldo-D01');
    const horas = bases.filter({has:resumen});
    await expect(resumen).toContainText(/2 respuestas.*1 duda/);
    if (movil) await resumen.tap();
    else await resumen.press('Space');
    await expect(horas.getByRole('table')).toHaveAccessibleName(/Horarios.*2 respuestas/);
    await expect(horas.locator('dd')).toHaveText(['12,5 %','0 % – 25 %']);
    await expect(horas).not.toContainText(palabras);
    await foto('abierto', movil ? define.locator('.afirmacion').first() : define);
    await p.emulateMedia({media:'print'});
    await expect(horas).toBeHidden();
    await expect(p.locator('.cita-personal')).toBeHidden();
    await expect(p.locator('.mapa-impreso [data-eje=D01]')).toContainText('12,5');
    await p.emulateMedia({media:'screen'});
    for (const [id,n] of [['D01',2],['D02',3],['D03',4]]) {
      const detalle = bases.filter({has:p.locator('#respaldo-' + id)});
      if (id !== 'D01') await detalle.locator('summary').press('Enter');
      await expect(detalle.getByRole('rowheader')).toHaveCount(n);
      if (id === 'D03') await expect(detalle.locator('table')).toContainText(/Peso 0,5/);
      const valores = await detalle.locator('dd').allInnerTexts();
      const filas = await detalle.locator('tbody').innerText();
      const enlace = detalle.getByRole('link');
      await enlace.press('Enter');
      await p.locator('#abrir-desglose').press('Space');
      assert.deepEqual(await p.locator('dd').allInnerTexts(), valores);
      assert.equal(await p.locator('tbody').innerText(), filas);
      await p.goBack();
      await expect(enlace).toBeFocused();
    }
    assert.deepEqual(await leerSesion(p), sesion);
    await p.setViewportSize({width:320,height:740});
    await p.selectOption('#idioma','eu');
    await p.evaluate(() => document.documentElement.style.fontSize = '200%');
    await resumen.press('Enter');
    await comprobarReflujo(p);
    // La lectura abierta se actualiza. Cuando deja de haber afirmación, desaparece.
    sesion.registro.respuestas[0].opcionId = 'CA-001-b';
    await actualizar(sesion);
    await expect(horas.locator('dd')).toHaveText(['25 %','25 % – 25 %']);
    await expect(resumen).toBeFocused();
    await expect(horas.getByRole('table')).toBeVisible();
    sesion.registro.respuestas[0].opcionId = 'CA-001-d';
    await actualizar(sesion);
    await expect(resumen).toHaveCount(0);
    await expect(p.locator('#titulo')).toBeFocused();
    assert.deepEqual(peticiones, []);
  } finally { await p.close(); }
}
