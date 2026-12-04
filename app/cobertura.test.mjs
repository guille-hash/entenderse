import { expect, it, vi } from 'vitest';
import interfaz from '../content/textos/interfaz.json';
import moldes from '../content/textos/comparacion.json';
import registro from '../data/ejemplo/registro.json';
import { prepararRotulos } from './rotulos.ts';
import { datosDelPueblo, perfil, propuestasConCobertura, pueblo } from './src/datos.ts';
import { leerTextosRecorrido, moldesWeb } from './textos-recorrido.ts';

it('toda opción del recorrido aporta al eje de su caso, incluida la primera usada para medir la cobertura', () => {
  for (const {caso} of pueblo) {
    for (const opcion of caso.opciones) {
      const respuestas = [{tipo: 'opcion', casoId: caso.id, casoVersion: caso.version, opcionId: opcion.id}];
      const {ejes} = perfil({...registro, respuestas});
      expect(Number.isFinite(opcion.valor.principal), opcion.id).toBe(true);
      expect(ejes.find(e => e.ejeId === caso.ejeId).respuestas, opcion.id).toBe(1);
    }
  }
});

it('el límite sigue a la documentación al intercambiar las etiquetas y los polos', () => {
  const datos = structuredClone(datosDelPueblo);
  const aptas = propuestasConCobertura(datos);
  expect(aptas).toEqual(new Set(['ALFA', 'BETA', 'GAMMA']));
  for (const id of aptas) {
    const intercambiadas = structuredClone(datos);
    const cambiar = nombre => nombre === id ? 'DELTA' : nombre === 'DELTA' ? id : nombre;
    for (const p of intercambiadas.posiciones.posiciones) {
      p.candidaturaId = cambiar(p.candidaturaId);
      if (p.valor !== null) p.valor = -p.valor;
    }
    expect(propuestasConCobertura(intercambiadas)).toEqual(new Set([...aptas].map(cambiar)));
  }
  expect(datos).toEqual(datosDelPueblo);
});

it('sin posiciones suficientes en un eje no invita a responder más ni promete porcentajes', async () => {
  const datos = structuredClone(datosDelPueblo);
  // EN003 es el único anclaje del tercer caso de Horarios. Ni un voto ni una
  // codificación rechazada equivalen a una posición declarada.
  for (const p of datos.posiciones.posiciones.filter(p => p.enunciadoId === 'EN003')) {
    if (p.candidaturaId === 'ALFA') p.procedencia.validacion.estado = 'rechazada';
    else if (p.candidaturaId === 'BETA') Object.assign(p, {canal: 'votos', legislatura: 'XV'});
    else p.valor = null;
  }
  expect(propuestasConCobertura(datos).size).toBe(0);
  vi.stubGlobal('__ROTULOS_ENTENDERSE__', prepararRotulos(interfaz.textos));
  vi.stubGlobal('__TEXTOS_RECORRIDO__', leerTextosRecorrido());
  vi.stubGlobal('__TEXTOS_COMPARACION__', {...moldes, textos:moldesWeb(moldes.textos)});
  vi.doMock('./src/datos.ts', async importar => ({...await importar(), datosDelPueblo: datos}));
  try {
    const { comparacion, comparacionImpresa } = await import('./src/comparacion.ts');
    const parcial = {...registro, respuestas: registro.respuestas.slice(0, 2)};
    for (const r of [parcial, registro]) {
      const web = comparacion(r, false, 'es', new Set());
      expect(web).toContain('href="#mapa"');
      for (const html of [web, comparacionImpresa(perfil(r, datos), r, false, 'es')]) {
        expect(html).toContain('Ninguna candidatura llega al mínimo');
        expect(html.match(/Faltan posiciones documentadas/g)).toHaveLength(4);
        expect(html).not.toMatch(/Si respondes más|responder-pueblo|todavía|ALFA|BETA|GAMMA|DELTA|\d\s*%|\{\w+\}/);
      }
    }
  } finally {
    vi.doUnmock('./src/datos.ts');
    vi.unstubAllGlobals();
  }
});
