import { expect, it } from 'vitest';
import { casoEnSituacion, casos } from './src/datos.ts';

const original = casos.casos.find(caso => caso.id === 'CA-002');

it('presenta los campos de la variante sin modificar las opciones puntuables del banco', () => {
  const caso = structuredClone(original);
  const noche = caso.variantes.find(v => v.situacionId === 'turnos-noche');
  noche.pregunta = '¿Qué turno pedirías si trabajas de noche?';
  noche.opciones = [
    {id: 'CA-002-d', texto: 'Abrir de noche y descansar entre semana.'},
    {id: 'CA-002-a', razon: 'Una razón de prueba.', precio: 'Un coste de prueba.'},
  ];
  const antes = structuredClone(caso);
  const lectura = casoEnSituacion(caso, ['turnos-noche']);
  expect([lectura.id, lectura.version, lectura.escena, lectura.pregunta]).toEqual([caso.id, caso.version, noche.escena, noche.pregunta]);
  expect(lectura.opciones.map(o => [o.id, o.valor])).toEqual(caso.opciones.map(o => [o.id, o.valor]));
  expect(lectura.opciones[0]).toEqual({...caso.opciones[0], ...noche.opciones[1]});
  expect(lectura.opciones[3]).toEqual({...caso.opciones[3], ...noche.opciones[0]});
  expect(caso).toEqual(antes);
});

it('usa la escena común si faltan coincidencias o encajan dos perspectivas', () => {
  const caso = structuredClone(original);
  caso.variantes.push({situacionId: 'turnos-dia', escena: 'Una escena de día.'});
  for (const situaciones of [undefined, [], ['otro-turno'], ['turnos-dia', 'turnos-noche'], ['turnos-noche', 'turnos-dia']]) {
    expect(casoEnSituacion(caso, situaciones)).toBe(caso);
  }
  const dia = casoEnSituacion(caso, ['turnos-dia']);
  expect(dia.escena).toBe('Una escena de día.');
  expect(dia.pregunta).toBe(caso.pregunta);
  expect(dia.opciones).toEqual(caso.opciones);
});
