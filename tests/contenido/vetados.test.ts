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
      ...[...jsonEn('content/casos'), ...jsonEn('content/casos/borrador')].flatMap((f) => textosDeCasos(ArchivoCasos.parse(leer(f)))),
      ...jsonEn('content/textos').flatMap((f) => textosDeInterfaz(ArchivoTextos.parse(leer(f)))),
    ];
    expect(comprobarVetados(lista(), textos)).toEqual([]);
  });

  it('intercambiar expresiones de lados opuestos no cambia el juicio en ningún uso (C-119, auditoría X-107)', () => {
    const pares: [string, string][] = [
      ['Lo progresista', 'Lo conservador'],
      ['Las progresistas', 'Las conservadoras'],
      ['El texto menciona a Cs.', 'El texto menciona a IU.'],
      ['El grupo analiza el pin parental.', 'El grupo analiza el veto parental.'],
    ];
    for (const tipo of ['titulo', 'boton', 'texto']) {
      for (const [a, b] of pares) {
        expect(buscar(a, tipo, 'x', lista().terminos).length > 0, `${tipo}: ${a} / ${b}`).toBe(buscar(b, tipo, 'x', lista().terminos).length > 0);
      }
    }
  });

  it('las candidaturas proclamadas sin ficha se vetan como botón, y los controles corrientes no (C-119)', () => {
    const t = lista().terminos;
    for (const boton of ['Por un mundo más justo', 'Escaños en Blanco', 'Teruel Existe', 'Soria ¡Ya!', 'Alhora', 'Puede', 'Frente Obrero', 'PACMA']) {
      expect(buscar(boton, 'boton', 'x', t).length, boton).toBeGreaterThan(0);
    }
    for (const boton of ['No, gracias', 'Aportar mis respuestas', 'Siguiente caso']) expect(buscar(boton, 'boton', 'x', t), boton).toEqual([]);
    // En la prosa, las expresiones corrientes siguen permitidas; los nombres propios, no.
    expect(buscar('Quieren un mundo más justo para sus hijos.', 'texto', 'x', t)).toEqual([]);
    expect(buscar('Mide el pH del agua.', 'texto', 'x', t)).toEqual([]);
    expect(buscar('Lo apoya Frente Obrero.', 'texto', 'x', t).length).toBeGreaterThan(0);
  });

  it('la sigla oficial sola también da aviso como botón; las que chocan con palabras, solo ahí (C-119, revisión de Codex del PR #39)', () => {
    const t = lista().terminos;
    // Grafías exactas de las cabeceras de proclamación del BOE-A-2026-23103 (consulta del 2-dic-2026).
    for (const sigla of ['FIA', 'F.I.A.', 'P. ALANTRE', 'LIB', 'D.R.G', 'A.H.I.', 'SY', 'CNV', 'VLC', 'RRB', '3e', 'SA UNIÓ']) {
      expect(buscar(sigla, 'boton', 'x', t).length, sigla).toBeGreaterThan(0);
    }
    // Uso corriente junto al uso como rótulo: en la prosa no se paran.
    for (const frase of ['No se fía de nadie.', 'Está ahí al lado.', 'Vuelo a VLC el lunes.', 'Sa unió és forta.', 'Lib. 2, cap. 4.']) {
      expect(buscar(frase, 'texto', 'x', t), frase).toEqual([]);
    }
    // Las que no chocan con nada se vetan en cualquier texto.
    for (const frase of ['Lo apoya CNV.', 'Lo apoya RRB.', 'Lo apoya D.R.G.']) expect(buscar(frase, 'texto', 'x', t).length, frase).toBeGreaterThan(0);
    // Decisión explícita: la cifra «29» no se veta, para no parar fechas ni recuentos; el nombre sí.
    for (const tipo of ['boton', 'titulo', 'texto']) expect(buscar('29', tipo, 'x', t), tipo).toEqual([]);
    expect(buscar('Las elecciones del 29 de noviembre', 'titulo', 'x', t)).toEqual([]);
    expect(buscar('Alternativa Malagueña', 'boton', 'x', t).length).toBeGreaterThan(0);
    // Excepción de §2, explícita: las siglas que son palabras de la interfaz traducida no se vetan; sus nombres, sí.
    for (const sigla of ['FA', 'EU', 'Més']) expect(buscar(sigla, 'boton', 'x', t), sigla).toEqual([]);
    expect(buscar('Frente Amplio', 'boton', 'x', t).length).toBeGreaterThan(0);
  });

  it('los datos de ejemplo no nombran nada real', () => {
    const textos = [...textosDeCasos(ArchivoCasos.parse(leer('data/ejemplo/casos.json'))), ...textosDeInterfaz(ArchivoTextos.parse(leer('data/ejemplo/textos.json')))];
    expect(comprobarVetados(lista(), textos)).toEqual([]);
  });
});
