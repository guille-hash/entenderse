// Ensayo manual sobre los textos públicos, sin conectar el borrador al motor.
// Tras compilar: node tests/e2e/lectura-borrador.mjs <commit del banco>
import { chromium } from '@playwright/test';
import { preview } from 'vite';
import { duracion } from '../../app/src/duracion.ts';
import { leerBorrador } from './leer-borrador.mjs';

const {casos} = leerBorrador(process.argv[2]);
for (const grupo of [casos.filter(c => c.expres), casos]) {
  console.log({casos: grupo.length, ...duracion(grupo)});
}

const servidor = await preview({configFile: 'app/vite.config.mjs', preview: {host: '127.0.0.1', port: 0}});
let navegador;
try {
  navegador = await chromium.launch({channel: process.env.ENTENDERSE_CANAL_CHROMIUM || undefined});
  console.log('Chromium', navegador.version());
  const pagina = await navegador.newPage({locale: 'es', reducedMotion: 'reduce'});
  await pagina.goto('http://127.0.0.1:' + servidor.httpServer.address().port + '/#pueblo-4');
  await pagina.locator('.opcion').first().waitFor();
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.context().setOffline(true);
  for (const [width, height, letra] of [[360,800,100], [1366,900,100], [360,800,200], [320,740,200]]) {
    await pagina.setViewportSize({width, height});
    const medidas = await pagina.evaluate(({casos, letra}) => {
      document.documentElement.style.fontSize = letra + '%';
      const paso = document.querySelector('#paso');
      paso.querySelector('span').textContent = 'Caso 30 de 60';
      paso.querySelector('.progreso').innerHTML = '<i class="activo"></i>'.repeat(30) + '<i></i>'.repeat(30);
      const lista = document.querySelector('.opciones');
      const modelo = lista.firstElementChild;
      const acciones = document.querySelector('#responder .acciones');
      return casos.map(c => {
        document.getElementById('escena').textContent = c.escena;
        document.querySelector('h1 span').textContent = c.pregunta;
        lista.replaceChildren(...c.opciones.map(o => {
          const fila = modelo.cloneNode(true);
          fila.querySelector('strong').textContent = o.texto;
          fila.querySelector('small').textContent = o.razon + ' ' + o.precio;
          return fila;
        }));
        return {
          alto: Math.ceil(acciones.getBoundingClientRect().bottom - paso.getBoundingClientRect().top),
          opciones: Array.from(lista.children, o => Math.ceil(o.getBoundingClientRect().height)),
          fuera: document.documentElement.scrollWidth > innerWidth,
        };
      });
    }, {casos, letra});
    const altos = medidas.map(m => m.alto).sort((a,b) => a - b);
    const opciones = medidas.flatMap(m => m.opciones);
    const mitad = Math.floor(altos.length / 2);
    console.log({width, height, letra, medianaCaso: (altos[mitad] + altos.at(-mitad-1)) / 2,
      opciones: opciones.length, maxima: Math.max(...opciones),
      masAltasQueLaPantalla: opciones.filter(o => o > height).length, desbordan: medidas.filter(m => m.fuera).length});
  }
} finally {
  await navegador?.close();
  await servidor.close();
}
