import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { ArchivoCasos, ArchivoTerminosVetados, ArchivoTextos, type TerminoVetado } from '../../data/schemas/contrato.ts';
import { buscar, comprobarVetados, contiene, textosDeCasos, textosDeInterfaz } from '../../factory/vetados.ts';

// Términos vetados (C-108, D-022): ni el banco de casos ni los textos de la interfaz los usan.
const RAIZ = fileURLToPath(new URL('../../', import.meta.url));
const leer = (ruta: string): unknown => JSON.parse(fs.readFileSync(path.join(RAIZ, ruta), 'utf8'));
const jsonEn = (dir: string) => (fs.existsSync(path.join(RAIZ, dir)) ? fs.readdirSync(path.join(RAIZ, dir)).filter((f) => f.endsWith('.json')).map((f) => `${dir}/${f}`) : []);
const LISTA_REAL = 'content/terminos-vetados.json';

const termino = (t: Partial<TerminoVetado>): TerminoVetado => ({
  id: 'TV-900',
  termino: 'Faro',
  variantes: [],
  tipo: 'lema',
  candidaturas: [],
  alcance: 'todo',
  fuente: { titulo: 'Prueba', url: 'https://example.org', fechaConsulta: '2026-12-02' },
  ...t,
});

describe('comprobador de términos vetados', () => {
  it('compara palabras enteras, sin mayúsculas ni tildes', () => {
    expect(contiene('El FARO del puerto', 'faro')).toBe(true);
    expect(contiene('Los faroles del puerto', 'faro')).toBe(false);
    expect(contiene('Una canción', 'cancion')).toBe(true);
    expect(contiene('Lista «Alfa-Beta» unida', 'alfa beta')).toBe(true);
  });

  it('alcance «todo»: en cualquier texto; también las variantes', () => {
    const t = termino({ alcance: 'todo', variantes: ['faros'] });
    expect(buscar('Hay dos faros en la costa.', 'texto', 'x', [t])).toHaveLength(1);
    expect(buscar('Faro', 'boton', 'x', [t])).toHaveLength(1);
  });

  it('alcance «principal»: solo en botones, títulos y lemas', () => {
    const t = termino({ alcance: 'principal' });
    expect(buscar('Mira el faro del puerto.', 'texto', 'x', [t])).toHaveLength(0);
    expect(buscar('Faro', 'boton', 'x', [t])).toHaveLength(1);
    expect(buscar('El faro', 'titulo', 'x', [t])).toHaveLength(1);
  });
});

describe('datos de ejemplo frente a su propia lista', () => {
  it('ni los casos ni los textos del ejemplo usan sus términos vetados', () => {
    const lista = ArchivoTerminosVetados.parse(leer('data/ejemplo/terminos-vetados.json'));
    const textos = [...textosDeCasos(ArchivoCasos.parse(leer('data/ejemplo/casos.json'))), ...textosDeInterfaz(ArchivoTextos.parse(leer('data/ejemplo/textos.json')))];
    expect(comprobarVetados(lista, textos)).toEqual([]);
  });
});

describe.runIf(fs.existsSync(path.join(RAIZ, LISTA_REAL)))('banco, textos y ejemplo frente a la lista real', () => {
  const lista = () => ArchivoTerminosVetados.parse(leer(LISTA_REAL));

  it('el banco de casos y los textos de la interfaz no usan términos vetados', () => {
    const textos = [
      ...jsonEn('content/casos').flatMap((f) => textosDeCasos(ArchivoCasos.parse(leer(f)))),
      ...jsonEn('content/textos').flatMap((f) => textosDeInterfaz(ArchivoTextos.parse(leer(f)))),
    ];
    expect(comprobarVetados(lista(), textos)).toEqual([]);
  });

  it('los datos de ejemplo no nombran nada real', () => {
    const textos = [...textosDeCasos(ArchivoCasos.parse(leer('data/ejemplo/casos.json'))), ...textosDeInterfaz(ArchivoTextos.parse(leer('data/ejemplo/textos.json')))];
    expect(comprobarVetados(lista(), textos)).toEqual([]);
  });
});
