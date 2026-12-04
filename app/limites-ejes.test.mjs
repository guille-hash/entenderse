import { afterAll, beforeAll, expect, it, vi } from 'vitest';
import interfaz from '../content/textos/interfaz.json';
import moldes from '../content/textos/comparacion.json';
import registro from '../data/ejemplo/registro.json';
import { prepararRotulos } from './rotulos.ts';
import { datosDelPueblo, perfil } from './src/datos.ts';
import { leerTextosRecorrido, moldesWeb } from './textos-recorrido.ts';

let comparacionImpresa;
beforeAll(async () => {
  vi.stubGlobal('__ROTULOS_ENTENDERSE__', prepararRotulos(interfaz.textos));
  vi.stubGlobal('__TEXTOS_COMPARACION__', {...moldes, textos:moldesWeb(moldes.textos)});
  vi.stubGlobal('__TEXTOS_RECORRIDO__', leerTextosRecorrido().map(t => t.id === 'cobertura.pocos-casos'
    ? {...t, gl:'Menos de {minimo} casos en común por eixe.'} : t));
  ({comparacionImpresa} = await import('./src/comparacion.ts'));
});
afterAll(() => vi.unstubAllGlobals());

it('conserva la regla de cobertura al cambiar de lengua, de letras y de número de fichas', () => {
  const otro = structuredClone(registro);
  [otro.ciegas.letras.ALFA, otro.ciegas.letras.DELTA] = [otro.ciegas.letras.DELTA, otro.ciegas.letras.ALFA];
  for (const respuestas of [[], registro.respuestas.slice(0, 3), registro.respuestas]) {
    const resultado = perfil({...registro,respuestas}, datosDelPueblo);
    for (const r of [registro,otro]) for (const idioma of ['es','ca','gl','eu']) {
      const html = comparacionImpresa(resultado,r,false,idioma);
      if (!respuestas.length) {
        expect(html).not.toMatch(/cita-unica|una misma cita|de más a menos coincidencia/i);
      } else {
        expect(html.match(/class="cita-unica"/g)).toHaveLength(1);
        expect(html.indexOf('class="cita-unica"')).toBeLessThan(html.indexOf('class="propuestas"'));
        if (idioma === 'es') expect(html.match(/una misma cita/gi)).toHaveLength(1);
      }
    }
  }
});

it('lee resultados anteriores a CC-006 con los totales y sin inventar ejes ni causas', () => {
  const resultado = perfil(registro, datosDelPueblo);
  for (const c of resultado.comparacion.candidaturas) delete c.coberturaPorEje;
  const papel = comparacionImpresa(resultado, registro, true, 'es');
  expect(papel.replace(/<[^>]*>/g, '')).toMatch(/2\scasos en común/);
  expect(papel).toContain('Ejes con ese mínimo');
  expect(papel).not.toContain('limites-ejes');
});

it('sin tarjetas o con una sola conserva el aviso sobre el voto sin anunciar un orden', () => {
  const banco = {...datosDelPueblo, referencia:['BETA']};
  for (const respuestas of [[], registro.respuestas]) {
    const r = {...registro, respuestas};
    const resultado = perfil(r, banco);
    const html = comparacionImpresa(resultado, r, false, 'es');
    expect(html.match(/<article /g) ?? []).toHaveLength(respuestas.length ? 1 : 0);
    expect(html).toContain('ni te dice a quién votar');
    expect(html).not.toMatch(/por orden de letra|de más a menos coincidencia|menos de dos/i);
  }
});

it('solo distingue las dos cifras si los casos llegan al mínimo pero los respaldos no', () => {
  const resultado = perfil(registro, datosDelPueblo);
  // Dos ejes con pocos casos separados por otro con tres casos y dos respaldos.
  for (const c of resultado.comparacion.candidaturas) c.coberturaPorEje = [
    {ejeId:'D02', casos:0, conRespaldo:0}, {ejeId:'D03', casos:3, conRespaldo:2},
    {ejeId:'D01', casos:1, conRespaldo:1}, {ejeId:'D04', casos:0, conRespaldo:0},
  ];
  const leer = r => {
    const html = comparacionImpresa(resultado, r, true, 'gl');
    const limites = html.match(/<dl class="limites-ejes">[\s\S]*?<\/dl>/g);
    expect(limites).toHaveLength(1);
    return limites[0];
  };
  const limite = leer(registro);
  expect(limite).toContain('lang="es">Sonido</span> · <span lang="es">Horarios');
  expect(limite.match(/Menos de/g)).toHaveLength(1);
  expect(limite).toContain('lang="gl">Menos de 3 casos en común por eixe.');
  expect(limite).toContain('lang="es">Jardines');
  expect(limite).toContain('lang="es">3 casos en común, solo 2 con respaldo distinto.');
  expect(limite).not.toMatch(/0|1|ALFA|DELTA|Fiestas|%|\{\w+\}/);
  const otro = structuredClone(registro);
  [otro.ciegas.letras.ALFA, otro.ciegas.letras.DELTA] = [otro.ciegas.letras.DELTA, otro.ciegas.letras.ALFA];
  expect(leer(otro)).toBe(limite);
});

it('deja cada recuento junto a su eje en el orden del motor', () => {
  const resultado = perfil(registro, datosDelPueblo);
  resultado.comparacion.candidaturas.find(c => !c.apta).coberturaPorEje = [
    {ejeId:'D03', casos:4, conRespaldo:2}, {ejeId:'D02', casos:1, conRespaldo:1}, {ejeId:'D01', casos:3, conRespaldo:1},
  ];
  const html = comparacionImpresa(resultado, registro, true, 'es');
  const texto = html.match(/<dl class="limites-ejes">[\s\S]*?<\/dl>/)[0].replace(/<[^>]*>/g, ' ').trim().replace(/\s+/g, ' ');
  expect(texto).toBe('Jardines 4 casos en común, solo 2 con respaldo distinto. Sonido Menos de 3 casos en común por eje. Horarios 3 casos en común, solo 1 con respaldo distinto.');
});
