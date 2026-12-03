import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { comprobarReflujo } from './accesibilidad.mjs';

const carpeta = new URL('./capturas/X-236/', import.meta.url);

// Ensayo tipográfico en el DOM del pueblo. El punto y sus intervalos siguen siendo ficticios.
function alargar(invertir) {
  const polos = ['Más tiempo para las actividades de la mañana', 'Más tiempo para las actividades de la tarde'];
  if (invertir) polos.reverse();
  const eje = document.querySelector('.eje');
  const titulo = 'Horarios de las instalaciones del pueblo';
  eje.querySelector('h3').textContent = titulo;
  document.querySelector('.sentidos dd').textContent = titulo;
  for (const [i, texto] of polos.entries()) {
    eje.querySelector('.polos').children[i].textContent = texto + (i ? ' (100 %)' : ' (0 %)');
    document.querySelector('.plano .polos').children[i].textContent = texto;
  }
}

function medir() {
  const cajas = selector => [...document.querySelectorAll(selector)].map(n => n.getBoundingClientRect());
  const ejes = cajas('.eje');
  const desniveles = [];
  for (const selector of ['.tira-continua', '.pie-eje']) {
    const elementos = cajas(selector);
    for (let i = 1; i < ejes.length; i++) {
      if (ejes[i - 1].top === ejes[i].top) desniveles.push(Math.abs(elementos[i].top - elementos[i - 1].top));
    }
  }
  const cortes = [];
  for (const n of document.querySelectorAll('.polos > span')) {
    const texto = n.firstChild;
    for (const palabra of texto.data.matchAll(/\p{L}+/gu)) {
      const rango = new Range();
      rango.setStart(texto, palabra.index);
      rango.setEnd(texto, palabra.index + palabra[0].length);
      if (rango.getClientRects().length > 1) cortes.push(palabra[0]);
    }
  }
  return { desnivel: Math.max(0, ...desniveles), cortes };
}

// Medida local opcional. Solo cambia el texto visible de las tiras después de las capturas.
// No se conectan ni se calculan respuestas de España.
async function medirRotulos(p) {
  const { ejes } = JSON.parse(await readFile(new URL('../../data/ejes.json', import.meta.url), 'utf8'));
  await p.evaluate(ejes => {
    const lista = document.querySelector('.ejes');
    const original = lista.firstElementChild.outerHTML;
    lista.replaceChildren();
    for (const eje of ejes) {
      lista.insertAdjacentHTML('beforeend', original.replaceAll('D01', eje.id));
      const tira = lista.lastElementChild;
      tira.querySelector('h3').textContent = eje.nombre;
      const polos = [eje.polos.menos2.etiqueta, eje.polos.mas2.etiqueta];
      if (matchMedia('(prefers-color-scheme: dark)').matches) polos.reverse();
      for (const [i, texto] of polos.entries()) {
        tira.querySelector('.polos').children[i].textContent = texto + (i ? ' (100 %)' : ' (0 %)');
        if (eje.id === 'D02') document.querySelector('.plano .polos').children[i].textContent = texto;
      }
    }
  }, ejes);
  for (const base of [100, 150, 200]) {
    await p.evaluate(base => { document.documentElement.style.fontSize = base + '%'; }, base);
    for (const width of [320, 360, 480, 768, 820, 920, 1024, 1366]) {
      await p.setViewportSize({ width, height: 740 });
      await comprobarReflujo(p);
      const { desnivel, cortes } = await p.evaluate(medir);
      const alto = Math.round((await p.locator('.ejes').boundingBox()).height);
      console.log({ width, base, alto, desnivel, cortes });
    }
  }
}

export async function probarMapaAmplio(navegador, origen, etapa) {
  if (etapa) await mkdir(carpeta, { recursive: true });
  for (const [tema, colorScheme] of [['claro', 'light'], ['oscuro', 'dark']]) {
    const p = await navegador.newPage({ colorScheme, locale: 'es-ES', reducedMotion: 'reduce' });
    const guardar = async (nombre, elemento) => {
      const path = fileURLToPath(new URL(`${etapa}-${nombre}-${tema}.jpg`, carpeta));
      await elemento.screenshot({ path, animations: 'disabled', type: 'jpeg', quality: 87 });
    };
    try {
      await p.addInitScript(() => { Math.random = () => .75; });
      await p.goto(origen + '/#ejemplo');
      const tabla = p.locator('.lectura summary');
      await expect(tabla).toBeVisible();
      await p.evaluate(() => document.fonts.ready);
      await p.context().setOffline(true);
      if (etapa) {
        for (const [nombre, width] of [['movil',360], ['escritorio',1366]]) {
          await p.setViewportSize({ width, height: 800 });
          await p.locator('.perfil').evaluate(n => n.scrollIntoView());
          await guardar('tabla-' + nombre, p);
        }
      }
      if (etapa !== 'antes') {
        await p.locator('.leyenda a').last().focus();
        await p.keyboard.press('Tab');
        await expect(tabla).toBeFocused();
        await p.keyboard.press('Space');
        await expect(p.getByRole('rowheader')).toHaveCount(4);
        await p.keyboard.press('Enter');
        await p.keyboard.press('Tab');
        await expect(p.locator('.pie-eje a').first()).toBeFocused();
        await p.locator('.pie-eje a').first().blur();
      }
      await p.evaluate(alargar, tema === 'oscuro');
      for (const [width, base] of [[768,100], [920,100], [1366,150], [360,200], [320,150], [320,200]]) {
        await p.setViewportSize({ width, height: 740 });
        await p.evaluate(base => { document.documentElement.style.fontSize = base + '%'; }, base);
        await comprobarReflujo(p);
        if (etapa && width === 768) await guardar('tiras-escritorio', p.locator('.ejes'));
        if (etapa && width === 320 && base === 200) await guardar('plano-movil', p.locator('.plano'));
        const medidas = await p.evaluate(medir);
        if (etapa === 'antes') console.log({ width, base, ...medidas });
        else assert.deepEqual(medidas, { desnivel: 0, cortes: [] }, `${width} px, letra al ${base} %`);
      }
      if (process.argv.includes('--medir-rotulos')) await medirRotulos(p);
    } finally { await p.close(); }
  }
}
