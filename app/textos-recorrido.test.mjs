import { expect, it } from 'vitest';
import comparacion from '../content/textos/comparacion.json';
import { leerTextosRecorrido, moldesWeb, reunirTextosRecorrido, sinNotas } from './textos-recorrido.ts';

it('exige cada texto del recorrido, también los que antes tenían una copia local', () => {
  const fichas = leerTextosRecorrido();
  for (const { id } of fichas) {
    expect(() => reunirTextosRecorrido(fichas.filter(f => f.id !== id))).toThrow('Falta el texto del recorrido ' + id);
  }
  expect(() => reunirTextosRecorrido([...fichas, fichas[0]])).toThrow('Texto repetido');
  expect(() => reunirTextosRecorrido(fichas.with(0, {...fichas[0], es:' '}))).toThrow(fichas[0].id);
});

it('omite solo las notas de traducción sin modificar los catálogos', () => {
  const fichas = [...leerTextosRecorrido(), ...comparacion.textos];
  const copia = structuredClone(fichas);
  const sin = sinNotas(fichas);
  expect(fichas).toEqual(copia);
  for (const f of copia) delete f.contexto;
  expect(sin).toEqual(copia);
});

it('aparta la frase repetida solo de los dos moldes y solo si existe la regla aparte', () => {
  const frase = 'Una misma cita de la misma fuente cuenta una sola vez, aunque respalde varios enunciados.';
  const anterior = ['comparacion.alcance','comparacion.no-apta','otro'].map(id =>
    ({id, es:'Inicio. ' + frase + ' Final.', ca:'Traducció de prova.'}));
  const regla = {id:'comparacion.cita-unica', es:frase};
  expect(moldesWeb(anterior)).toEqual(anterior);
  const actual = moldesWeb([...anterior,regla]);
  expect(actual).toEqual([{...anterior[0],es:'Inicio. Final.'},{...anterior[1],es:'Inicio. Final.'},anterior[2],regla]);
  expect(moldesWeb(actual)).toEqual(actual);
  expect(anterior[0].es).toContain(frase);
});
