import { describe, expect, it } from 'vitest';
import { revisarRotulos } from './revisar-rotulos.mjs';

const lista = {terminos: [{id: 'prueba', termino: 'Palabra de prueba', variantes: [], alcance: 'principal'}]};

function revisar(catalogo, ejes = []) {
  return revisarRotulos(lista, {casos: []}, {ejes}, {textos: []}, catalogo);
}

describe('Rótulos del prototipo', () => {
  it.each(['es', 'ca', 'eu', 'gl'])('revisa las nuevas acciones en %s como títulos', idioma => {
    const ficha = {es: 'Tema', [idioma]: 'Palabra de prueba'};
    expect(revisar({botonNuevo: ficha, entrada: ficha})).toEqual([{donde: 'app/botonNuevo.' + idioma, motivo: 'prueba'}]);
  });

  it('admite traducciones parciales y el cambio de orden o repetición de un campo', () => {
    expect(revisar({paso: {es: 'Caso {actual} de {total}', ca: '{total} · {actual} ({actual})'}})).toEqual([]);
  });

  it('localiza los campos perdidos, añadidos o mal escritos en las tres lenguas opcionales', () => {
    expect(revisar({paso: {
      es: 'Caso {actual} de {total}', ca: 'Cas {actual}', eu: '{actuala}. kasua {total}etik', gl: '{actual} de {total} {',
    }})).toEqual([
      {donde: 'app/paso.ca', motivo: 'falta {total}'},
      {donde: 'app/paso.eu', motivo: 'falta {actual}'},
      {donde: 'app/paso.eu', motivo: 'sobra {actuala}'},
      {donde: 'app/paso.gl', motivo: 'campo entre llaves no válido (usa letras ASCII, dígitos o guion bajo)'},
    ]);
  });

  it('admite tildes en la frase e identifica los campos con caracteres fuera de ASCII', () => {
    expect(revisar({fecha: {es: 'Año {ano_2}', ca: 'Any {ano_2}'}})).toEqual([]);
    for (const idioma of ['es', 'ca']) {
      expect(revisar({fecha: {es: 'Año', [idioma]: 'Año {año}'}})).toEqual([
        {donde: 'app/fecha.' + idioma, motivo: 'campo entre llaves no válido (usa letras ASCII, dígitos o guion bajo)'},
      ]);
    }
  });

  it.each([
    ['Palabra de prueba', 'prueba'],
    ['PROGRESISMO', 'palabra de bloque en el polo (progresismo)'],
    ['Conservadurismos', 'palabra de bloque en el polo (conservadurismos)'],
    ['Liberal-progresista', 'palabra de bloque en el polo (progresista)'],
    ['Conservadoras', 'palabra de bloque en el polo (conservadoras)'],
    ['Ampliación progresiva', null], ['Conservar los jardines', null], ['Tramos conservados', null],
  ])('mantiene el juicio sobre «%s» en ambos polos', (etiqueta, motivo) => {
    for (const lado of ['menos2', 'mas2']) {
      const polos = {menos2: {etiqueta: 'Abrir temprano'}, mas2: {etiqueta: 'Abrir tarde'}};
      polos[lado].etiqueta = etiqueta;
      const problemas = revisar({}, [{id: 'D01', nombre: 'Horarios', polos}]);
      expect(problemas).toEqual(motivo ? [{donde: 'D01.' + lado + '.etiqueta', motivo}] : []);
    }
  });
});
