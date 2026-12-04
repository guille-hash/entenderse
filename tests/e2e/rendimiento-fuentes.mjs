// X-246 y X-303. Solo datos de prueba. Mide los controles tras cargar la web.
import assert from 'node:assert/strict';
import { chromium, expect } from '@playwright/test';
import { conDatos } from './limites-ejes.mjs';
import candidaturas from '../../data/ejemplo/candidaturas.json' with {type:'json'};
import ejes from '../../data/ejemplo/ejes.json' with {type:'json'};
import enunciados from '../../data/ejemplo/enunciados.json' with {type:'json'};
import legislatura from '../../data/ejemplo/legislatura.json' with {type:'json'};
import posiciones from '../../data/ejemplo/posiciones.json' with {type:'json'};
import registro from '../../data/ejemplo/registro.json' with {type:'json'};

function inventar(totalEjes) {
  const datos = structuredClone({candidaturas, ejes, enunciados, legislatura, posiciones, registro});
  for (const letra of 'EFGHIJKLM') {
    const id = 'PRUEBA' + letra;
    datos.candidaturas.candidaturas.push({...candidaturas.candidaturas[0], id, nombre:id, siglas:id});
    datos.legislatura.referencia.push(id);
    datos.registro.ciegas.letras[id] = letra;
  }
  for (let i = 5; i <= totalEjes; i++) {
    const id = 'D' + String(i).padStart(2,'0');
    datos.ejes.ejes.push({...ejes.ejes[3], id, nombre:'Eje de prueba ' + i});
    datos.ejes.temas[3].ejes.push(id);
  }
  for (let n = 10; n <= 240; n++) {
    const id = 'EN' + String(n).padStart(3,'0');
    const e = enunciados.enunciados[(n - 1) % 9];
    const ejeId = totalEjes === 3 ? e.ejeId : datos.ejes.ejes[(n - 1) % totalEjes].id;
    const temaId = datos.ejes.temas.find(t => t.ejes.includes(ejeId)).id;
    datos.enunciados.enunciados.push({...e, id, ejeId, temaId, texto:e.texto + ' (prueba ' + n + ')'});
  }
  datos.posiciones.posiciones = datos.legislatura.referencia.flatMap(candidaturaId =>
    datos.enunciados.enunciados.slice(0,72).map(e => ({...posiciones.posiciones[0], candidaturaId, enunciadoId:e.id})));
  return datos;
}

async function medir(p, origen) {
  const cdp = await p.context().newCDPSession(p);
  await cdp.send('Emulation.setCPUThrottlingRate', {rate:4});
  await p.goto(origen + '/#comparacion-ejemplo');
  await expect(p.locator('#ver-todas')).toBeVisible();
  await p.evaluate(() => document.fonts.ready);
  await p.context().setOffline(true);
  return p.evaluate(async () => {
    const cuadros = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    const pulsar = async control => {
      const inicio = performance.now();
      control.click();
      await cuadros();
      return Math.round(performance.now() - inicio);
    };
    await cuadros();
    const revelar = await pulsar(document.querySelector('#ver-todas'));
    const filas = () => document.querySelectorAll('.identidad li').length;
    const ocultas = filas();
    const [uno, dos] = document.querySelectorAll('.fuentes-propuesta > summary');
    const distancia = () => Math.round(dos.getBoundingClientRect().top - uno.getBoundingClientRect().top);
    const abrir = await pulsar(uno);
    const distanciaPx = distancia();
    const eje = uno.parentElement.querySelector('[data-eje-fuentes] > summary');
    const leer = eje ? await pulsar(eje) : null;
    return {revelar, ocultas, abrir, distanciaPx, leer, filas:filas(), distanciaFinalPx:distancia()};
  });
}

const navegador = await chromium.launch({channel:process.env.ENTENDERSE_CANAL_CHROMIUM || undefined});
try {
  console.log('Chromium', navegador.version(), 'CPU ×4. Tiempos en ms hasta el segundo cuadro.');
  for (const total of [3,10]) {
    const datos = inventar(total);
    await conDatos(datos, async origen => {
      const muestras = [];
      for (const width of [360,360,360,360,360,1366]) {
        const p = await navegador.newPage({viewport:{width,height:800}, locale:'es-ES', reducedMotion:'reduce'});
        try {
          const m = await medir(p, origen);
          muestras.push({width, ...m});
          if (m.leer !== null) {
            const ficha = p.locator('.fuentes-propuesta').first();
            await expect(ficha.locator('[data-eje-fuentes]')).toHaveCount(total);
            const filas = datos.enunciados.enunciados.slice(0,72).filter(e => e.ejeId === 'D01').length;
            await expect(p.locator('.identidad li')).toHaveCount(filas);
            assert.equal(m.ocultas, 0);
            if (width === 1366) assert.equal(m.distanciaFinalPx, 0);
          } else assert.equal(m.ocultas, 936);
        } finally { await p.close(); }
      }
      console.log(total, 'ejes');
      console.table(muestras);
    });
  }
} finally { await navegador.close(); }
