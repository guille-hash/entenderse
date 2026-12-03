import { afterAll, beforeAll, expect, it, vi } from 'vitest';
import interfaz from '../content/textos/interfaz.json' with { type: 'json' };
import { prepararRotulos } from './rotulos.ts';
import { leerTextosRecorrido } from './textos-recorrido.ts';

let explicarFirmeza;
beforeAll(async () => {
  vi.stubGlobal('__ROTULOS_ENTENDERSE__', prepararRotulos(interfaz.textos));
  vi.stubGlobal('__TEXTOS_RECORRIDO__', leerTextosRecorrido().map(t =>
    t.id === 'firmeza.pregunta' ? {...t, gl:'Cando destaca unha posición?'} : t));
  ({explicarFirmeza} = await import('./src/firmeza.ts'));
});
afterAll(() => vi.unstubAllGlobals());

const eje = {id:'D01', nombre:'Horarios', recuento:'3 respuestas', invertir:false,
  primero:'A', segundo:'B', punto:.9, banda:[.8,1]};
const juicio = {ejeId:'D01', decisiones:2, agrupadas:true, segun:'decisiones', medida:'margen',
  valor:1, intervalo:[.5,1.5], juicio:'define'};

function leer(j = {}, e = {}, lang = 'es') {
  const {detalle, notas, regla} = explicarFirmeza({firmeza:[{...juicio,...j}]}, [{...eje,...e}], lang);
  return {detalle, papel:notas.get(eje.id), regla};
}

it('invierte juntas las dos bandas y las etiquetas, sin invertir el juicio', () => {
  const directo = leer(), invertido = leer({}, {invertir:true, punto:.1, banda:[0,.2], primero:'B', segundo:'A'});
  for (const [resultado, polo, valor, banda] of [[directo,'A','75','62,5'], [invertido,'B','25','12,5']]) {
    expect(resultado.detalle).toContain(polo + ' (0');
    expect(resultado.detalle).toContain('cx="' + valor + '%"');
    for (const html of [resultado.detalle, resultado.papel]) {
      expect(html).toContain('posiciones firmes que destaca');
      expect(html).toContain('Cada decisión una vez');
      expect(html).toContain(banda);
    }
  }
});

it.each([
  ['centro-mapa', 'mapa', 'El margen del mapa', 1],
  ['centro-decisiones', 'decisiones', 'una vez, el margen incluye', 2],
  ['cambia-de-lado', 'decisiones', 'pasa al otro lado', 2],
  ['firme-fuera', 'decisiones', 'destaca otras 3', 2],
])('explica %s en ambos soportes según el juicio, incluso si se redondean las cifras', (juicio, segun, frase, barras) => {
  const {detalle, papel} = leer({juicio,segun});
  expect(detalle.match(/<svg /g)).toHaveLength(barras);
  for (const html of [detalle, papel]) {
    expect(html).toContain(frase);
    expect(html).not.toMatch(/\{\w+\}/);
  }
});

it('con una sola decisión conserva el mapa si existe y nunca da el margen de esa decisión', () => {
  const sin = leer({juicio:'sin-posicion', decisiones:1, segun:'mapa'}, {punto:null, banda:null});
  expect(sin.detalle).toContain('Faltan respuestas');
  expect(sin.detalle).not.toContain('<svg');
  const poca = leer({juicio:'pocas-decisiones', decisiones:1});
  expect(poca.detalle.match(/<svg /g)).toHaveLength(1);
  expect(poca.papel).toContain('Falta otra distinta');
  for (const r of [sin, poca]) {
    expect(r.papel).toContain('1 decisión');
    expect(r.papel).not.toContain('62,5');
  }
});

it.each(['mapa','decisiones'])('sin remuestreo explica la distancia en %s, con traducción parcial', segun => {
  const r = leer({medida:'distancia', segun, juicio:'centro-' + segun, intervalo:null},
    {banda:null, nombre:'<b>texto</b>'}, 'gl');
  expect(r.detalle).toContain('lang="gl">Cando destaca');
  expect(r.regla).toMatch(/lang="es".*25.*75/);
  expect(r.detalle).toContain('&lt;b&gt;texto&lt;/b&gt;');
  for (const html of [r.detalle,r.papel]) expect(html).toContain('queda cerca del centro');
  expect(r.detalle).not.toContain('class="franja"');
});
