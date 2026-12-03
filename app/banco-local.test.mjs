import { expect, it } from 'vitest';
import { almacenDelBanco, BancoIncompatible, exigirBanco } from './src/banco-local.ts';
import { avisoDeCopia, crearCopia, ErrorCopia } from './src/copia.ts';
import {
  anotarPesos, anotarRespuesta, anotarTurno, casos, datosDelPueblo, hayRespuestasAntiguas,
  muestra, perfil, prepararSesion, propuestasConCobertura, respuestaDelCaso,
} from './src/datos.ts';
import ejemplo from '../data/ejemplo/registro.json';

// Cambia solo la marca. Coinciden las versiones, los casos y todas las opciones.
const marcado = (archivo, datosDeEjemplo) => ({ ...archivo, meta: { ...archivo.meta, datosDeEjemplo } });

it('conserva el nombre del pueblo y separa los bancos en ambos sentidos', () => {
  const otro = marcado(casos, false);
  expect(almacenDelBanco(casos)).toBe('entenderse-ejemplo');
  expect(almacenDelBanco(otro)).toBe('entenderse-espana');
  for (const banco of [casos, otro]) {
    const marca = banco.meta.datosDeEjemplo;
    exigirBanco(banco, marcado(ejemplo, marca));
    for (const valor of [!marca, undefined, null, 0, 1, 'true', 'false']) {
      expect(() => exigirBanco(banco, marcado(ejemplo, valor))).toThrow(BancoIncompatible);
    }
    expect(() => exigirBanco(banco, {})).toThrow(BancoIncompatible);
  }
});

it('no migra, muestra, recalcula ni reescribe respuestas ajenas', async () => {
  const registro = marcado(ejemplo, false);
  const sesion = { ...prepararSesion(), registro };
  const antes = structuredClone(sesion);
  for (const accion of [
    () => prepararSesion(sesion), () => muestra(registro), () => perfil(registro),
    () => respuestaDelCaso(casos.casos[0], registro), () => hayRespuestasAntiguas(registro),
    () => anotarRespuesta(sesion, registro.respuestas[0], 'es'), () => anotarTurno(sesion, '', 'es'),
    () => anotarPesos(sesion, {}, 'es'),
  ]) expect(accion).toThrow(BancoIncompatible);
  expect(avisoDeCopia(sesion)).toBe('formato-ejemplo');
  await expect(crearCopia(sesion, '')).rejects.toThrow(ErrorCopia);
  expect(sesion).toEqual(antes);
});

it('controla cada fuente antes de comparar o estimar la cobertura máxima', () => {
  for (const clave of ['candidaturas', 'posiciones', 'enunciados']) {
    const datos = { ...datosDelPueblo, [clave]: marcado(datosDelPueblo[clave], false) };
    expect(() => perfil(ejemplo, datos)).toThrow(BancoIncompatible);
    expect(() => propuestasConCobertura(datos)).toThrow(BancoIncompatible);
  }
});
