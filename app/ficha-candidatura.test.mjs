import { afterAll, beforeAll, expect, it, vi } from 'vitest';
import interfaz from '../content/textos/interfaz.json';
import { prepararRotulos } from './rotulos.ts';
import { leerTextosRecorrido } from './textos-recorrido.ts';
import { datosDelPueblo, ejes, pueblo } from './src/datos.ts';

beforeAll(() => {
  vi.stubGlobal('__ROTULOS_ENTENDERSE__', prepararRotulos(interfaz.textos));
  vi.stubGlobal('__TEXTOS_RECORRIDO__', leerTextosRecorrido());
});
afterAll(() => {
  vi.doUnmock('./src/datos.ts');
  vi.unstubAllGlobals();
});

async function ficha(datos) {
  vi.resetModules();
  vi.doMock('./src/datos.ts', async importar => ({...await importar(), ...datos}));
  const { fichaCandidatura } = await import('./src/ficha-candidatura.ts');
  return (lista, pregunta, otra = '', abiertas = [lista]) =>
    fichaCandidatura(lista, 'comparacion', 'es', abiertas, {pregunta, otra});
}

it('las consultas siguen a la fuente al intercambiar las identidades y al invertir los polos y direcciones', async () => {
  const original = {datosDelPueblo, ejes, pueblo};
  const base = await ficha(original);
  const espejo = structuredClone(original);
  const ids = datosDelPueblo.referencia;
  const cambiar = id => ids.at(-1 - ids.indexOf(id));
  for (const c of espejo.datosDelPueblo.candidaturas.candidaturas) c.id = cambiar(c.id);
  for (const p of espejo.datosDelPueblo.posiciones.posiciones) p.candidaturaId = cambiar(p.candidaturaId);
  for (const e of espejo.datosDelPueblo.enunciados.enunciados) {
    e.direccion *= -1;
    if (e.ejeSecundario) e.ejeSecundario.direccion *= -1;
  }
  for (const e of espejo.ejes.ejes) e.polos = {mas2:e.polos.menos2, menos2:e.polos.mas2};
  const invertida = await ficha(espejo);
  for (const id of ids) for (const {caso} of pueblo) {
    const html = invertida(cambiar(id), caso.id);
    expect(html.replace(`data-fuentes="${cambiar(id)}"`, `data-fuentes="${id}"`)).toBe(base(id, caso.id));
    for (const otra of ids.filter(c => c !== id)) {
      const par = invertida(cambiar(id), caso.id, cambiar(otra), ids);
      expect(par.replace(`data-fuentes="${cambiar(id)}"`, `data-fuentes="${id}"`)
        .replace(`data-par="${cambiar(otra)}"`, `data-par="${otra}"`)).toBe(base(id, caso.id, otra, ids));
    }
  }
});

it('ignora la segunda lista si no está revelada, es la misma o no se ha elegido la pregunta', async () => {
  const leer = await ficha({datosDelPueblo, ejes, pueblo});
  const sola = leer('BETA','CA-001');
  expect(leer('BETA','CA-001','DELTA')).toBe(sola);
  expect(leer('BETA','CA-001','BETA')).toBe(sola);
  expect(leer('BETA','','DELTA',['BETA','DELTA'])).toBe(leer('BETA',''));
  const abierta = leer('BETA','CA-001','ALFA',['BETA','DELTA']);
  expect(abierta).not.toMatch(/ALFA|GAMMA|dos-fuentes/);
  expect(abierta).toContain('Fuentes de DELTA');
});

it('resuelve el eje secundario, conserva los ceros, omite los rechazos y distingue los casos sin anclas', async () => {
  const datos = structuredClone({datosDelPueblo, ejes, pueblo});
  const [e1, e2] = datos.datosDelPueblo.enunciados.enunciados;
  e1.ejeId = 'D02';
  e1.ejeSecundario = {ejeId:'D01', direccion:1, peso:.5};
  e2.aptoProyeccion = false;
  datos.pueblo[2].caso.anclas = [];
  const p = datos.datosDelPueblo.posiciones.posiciones.find(p => p.enunciadoId === e1.id && p.candidaturaId === 'BETA');
  p.cita.cita = 'Una frase con <b> & "comillas".';
  const leer = await ficha(datos);
  const horario = () => leer('BETA','CA-001');
  expect(horario()).toContain('En contra, hacia «Abrir temprano».');
  expect(horario()).toContain('Este enunciado queda fuera del cálculo.');
  expect(horario()).not.toContain('hacia «Abrir tarde»');
  expect(horario()).toContain('Una frase con &lt;b&gt; &amp;');
  p.valor = 0;
  expect(horario()).toContain('En el punto medio de la escala de acuerdo.');
  p.procedencia.validacion.estado = 'rechazada';
  expect(horario()).not.toMatch(/Una frase con|punto medio de la escala/);
  expect(horario()).toContain('Sin posición documentada.');
  expect(leer('BETA','CA-003')).toContain('Esta pregunta no tiene enunciados vinculados.');
  expect(leer('BETA','CA-003')).not.toContain('class="evidencia"');
});
