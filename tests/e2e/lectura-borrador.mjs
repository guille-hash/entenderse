// Ensayo manual sobre los textos públicos, sin conectar el borrador al motor.
// Tras compilar: node tests/e2e/lectura-borrador.mjs <commit del banco>
import { execFileSync } from 'node:child_process';
import { chromium } from '@playwright/test';
import { preview } from 'vite';

const sha = process.argv[2] ?? '';
if (!/^[a-f0-9]{7,40}$/.test(sha)) throw new Error('Falta el commit del borrador.');
const git = (...args) => execFileSync('git', args, {encoding: 'utf8'}).trim();
const archivos = git('ls-tree', '-r', '--name-only', sha, 'content/casos/borrador').split(/\r?\n/)
  .filter(f => /\/ola1-D\d\d\.json$/.test(f));
const casos = archivos.flatMap(f => JSON.parse(git('show', sha + ':' + f)).casos);
if (!casos.length) throw new Error('No hay casos en borrador.');
for (const grupo of [casos.filter(c => c.expres), casos]) {
  const palabras = grupo.reduce((n,c) => n + [c.escena, c.pregunta,
    ...c.opciones.flatMap(o => [o.texto, o.razon, o.precio])].join(' ').trim().split(/\s+/).length, 0);
  console.log({casos: grupo.length, palabras, minutos: Math.round(palabras / 150 + grupo.length / 4)});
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
