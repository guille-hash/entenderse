import { expect, it } from 'vitest';
import comparacion from '../content/textos/comparacion.json';
import { leerTextosRecorrido, reunirTextosRecorrido, sinNotas } from './textos-recorrido.ts';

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
