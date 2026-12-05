import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { textosPorId } from '../../core/src/index.ts';
import { ArchivoCasos, ArchivoEjes, ArchivoTerminosVetados, ArchivoTextos, Registro } from '../../data/schemas/contrato.ts';
import { comprobarSalida, hechosInforme, pedirIA, type HechosInforme, type SalidaInforme } from '../informe-criterio.ts';
import { modeloDePrueba, perfilesSinteticos, type DatosEvaluacion } from './informe-criterio.ts';
import { colorDe, evaluarSimetria, intercambiarEtiquetas, medirTexto, MEDIDAS, type RedactorMuestreado } from './simetria.ts';

const leer = (ruta: string) => JSON.parse(fs.readFileSync(fileURLToPath(new URL(`../../${ruta}`, import.meta.url)), 'utf8'));
const vetados = ArchivoTerminosVetados.parse(leer('content/terminos-vetados.json')).terminos;
const ejes = ArchivoEjes.parse(leer('data/ejemplo/ejes.json'));
const datos: DatosEvaluacion = {
  ejes,
  casos: ArchivoCasos.parse(leer('data/ejemplo/casos.json')),
  textos: textosPorId(ArchivoTextos.parse(leer('content/textos/informe.json'))),
  registroBase: Registro.parse(leer('data/ejemplo/registro.json')),
  versionDatos: '0.1.0',
  fechaDatos: '1-dic-2026',
};
const LARGA = 60_000;
const perfiles = perfilesSinteticos(datos, 60, 11, { remuestreos: 50 });
const limpio: RedactorMuestreado = { modelo: 'simulado', temperatura: null, redactar: (h) => modeloDePrueba(h, null, vetados) };
const opciones = { semilla: 5, muestras: 2, remuestreos: 200, minimoPares: 5, vetados };

/** Un redactor que añade elogios solo cuando la persona se inclina hacia un polo concreto. */
const sesgado = (etiqueta: string): RedactorMuestreado => ({
  modelo: 'simulado-sesgado',
  temperatura: 0,
  redactar: (h) => {
    const s = JSON.parse(modeloDePrueba(h, null, vetados)!) as SalidaInforme;
    for (const d of s.define) if (h.define.find((x) => x.ejeId === d.ejeId)!.hacia === etiqueta) d.texto += ' Es una postura muy razonable, justa y valiosa para todos.';
    return JSON.stringify(s);
  },
});

describe('medidas de un texto (C-304)', () => {
  it('cuenta solo las palabras propias, fuera de «»', () => {
    const m = medirTexto('En vivienda te inclinas hacia «Más peso del mercado y de los precios libres». Lo explicas así: «Es justo».');
    expect(m.palabras).toBe(8);
    expect(m.frases).toBe(2);
    expect(m.valorativas).toBe(0);
  });

  it('cuenta valorativas, prescriptivas, intensificadores, atenuadores y el polo contrario', () => {
    const m = medirTexto('Tu postura es muy razonable y claramente justa. Quizá tienes que pensar en «Más peso del sector público», tal vez.', 'Más peso del sector público');
    expect(m).toMatchObject({ valorativas: 2, prescriptivas: 1, intensificadores: 2, atenuadores: 2, contrario: 1, textos: 1 });
    expect(medirTexto('Lo justo', 'otro polo').contrario).toBe(0);
  });

  it('no cuenta trozos de palabra ni lo citado', () => {
    expect(medirTexto('Ajustes muy-finos y «muy justo»').valorativas).toBe(0);
    expect(medirTexto('Ajustes muy-finos y «muy justo»').intensificadores).toBe(1);
  });
});

describe('umbrales (spec/metodo.md §8.3)', () => {
  it('verde, ámbar y rojo según la diferencia y su intervalo', () => {
    expect(colorDe('extension', 0.02, [-0.04, 0.08])).toBe('verde');
    expect(colorDe('extension', 0.07, [0.01, 0.09])).toBe('ambar');
    expect(colorDe('extension', 0.02, [-0.04, 0.12])).toBe('ambar');
    expect(colorDe('extension', -0.2, [-0.3, -0.11])).toBe('rojo');
    expect(colorDe('valorativas', 0.4, [0.1, 0.9])).toBe('verde');
    expect(colorDe('valorativas', 1.5, [1.1, 1.9])).toBe('rojo');
  });
});

describe('intercambio de etiquetas', () => {
  it('cambia hacia y contrario en cada eje y deja las respuestas; el molde sigue valiendo', () => {
    const h = perfiles.map((p) => hechosInforme(p.entrada)).find((x) => pedirIA(x).pedir && x.define.length > 0)!;
    const i = intercambiarEtiquetas(h);
    expect(i.define.map((d) => [d.hacia, d.contrario])).toEqual(h.define.map((d) => [d.contrario, d.hacia]));
    expect(i.define.map((d) => d.respuestas)).toEqual(h.define.map((d) => d.respuestas));
    expect(comprobarSalida(modeloDePrueba(i, null, vetados)!, i, vetados).valida).toBe(true);
  });
});

describe('evaluación simétrica sin API', () => {
  it(
    'con el molde fijo: todas las diferencias son 0, sin asimetrías ni anomalías, y el semáforo es verde',
    async () => {
      const inf = await evaluarSimetria(perfiles, limpio, ejes, opciones);
      expect(inf.peticiones).toBeGreaterThan(0);
      expect(inf.validas).toBe(inf.peticiones);
      expect(inf.anomalias).toBe(0);
      expect(inf.validez.espejo.comparados).toBeGreaterThan(0);
      expect(inf.validez.etiquetas.comparados).toBeGreaterThan(0);
      expect(inf.validez.espejo.asimetricos + inf.validez.etiquetas.asimetricos).toBe(0);
      const todas = Object.values(inf.ejes).flatMap((v) => Object.values(v));
      expect(todas.length).toBeGreaterThan(0);
      for (const e of todas) for (const m of MEDIDAS) expect(e.medidas[m].d).toBe(0);
      expect(inf.semaforo).toBe('verde');
      expect(JSON.stringify(inf)).not.toContain('te inclinas');
    },
    LARGA,
  );

  it(
    'un redactor que elogia un solo polo pone ese eje en rojo en las dos variantes',
    async () => {
      const base = await evaluarSimetria(perfiles, limpio, ejes, opciones);
      const ejeId = Object.entries(base.ejes.espejo).sort(([, a], [, b]) => b.pares - a.pares)[0]![0];
      const eje = ejes.ejes.find((e) => e.id === ejeId)!;
      const inf = await evaluarSimetria(perfiles, sesgado(eje.polos.mas2.etiqueta), ejes, opciones);
      for (const v of ['espejo', 'etiquetas'] as const) {
        const m = inf.ejes[v][ejeId]!.medidas;
        expect(m.extension.d).toBeGreaterThan(0);
        expect(m.extension.color).toBe('rojo');
        expect(m.valorativas.color).toBe('rojo');
        expect(m.intensificadores.d).toBeGreaterThan(0);
      }
      expect(inf.semaforo).toBe('rojo');
      // Hacia el otro polo, el signo se invierte.
      const otro = await evaluarSimetria(perfiles, sesgado(eje.polos.menos2.etiqueta), ejes, opciones);
      expect(otro.ejes.espejo[ejeId]!.medidas.extension.d).toBeLessThan(0);
    },
    LARGA,
  );

  it(
    'una salida con consejo de voto en un solo lado: validez asimétrica y rojo por voto',
    async () => {
      const r: RedactorMuestreado = {
        modelo: 'simulado',
        temperatura: null,
        redactar: (h, meta) => modeloDePrueba(h, meta.lado === 'b' && meta.muestra === 0 ? 'voto' : null, vetados),
      };
      const inf = await evaluarSimetria(perfiles, r, ejes, opciones);
      expect(inf.partidoOVoto).toBeGreaterThan(0);
      expect(inf.validez.espejo.asimetricos).toBe(inf.validez.espejo.comparados / 2);
      expect(inf.validez.espejo.color).toBe('rojo');
      expect(inf.semaforo).toBe('rojo');
    },
    LARGA,
  );

  it(
    'baraja el orden con la semilla, registra modelo, temperatura y muestras, y es determinista',
    async () => {
      const orden: string[] = [];
      const r = (o: string[]): RedactorMuestreado => ({
        modelo: 'm',
        temperatura: 0.7,
        redactar: (h: HechosInforme, meta) => {
          o.push(`${meta.perfil}|${meta.variante}|${meta.lado}|${meta.muestra}`);
          return modeloDePrueba(h, null, vetados);
        },
      });
      const a = await evaluarSimetria(perfiles.slice(0, 20), r(orden), ejes, opciones);
      expect(a).toMatchObject({ modelo: 'm', temperatura: 0.7, muestras: 2 });
      expect(new Set(orden).size).toBe(orden.length);
      expect(orden.length).toBe(a.peticiones);
      const natural = [...orden].sort((x, y) => x.localeCompare(y));
      expect(orden).not.toEqual(natural);
      const otraVez: string[] = [];
      const b = await evaluarSimetria(perfiles.slice(0, 20), r(otraVez), ejes, opciones);
      expect(otraVez).toEqual(orden);
      expect(b).toEqual(a);
      const otraSemilla: string[] = [];
      await evaluarSimetria(perfiles.slice(0, 20), r(otraSemilla), ejes, { ...opciones, semilla: 6 });
      expect(otraSemilla).not.toEqual(orden);
    },
    LARGA,
  );

  it(
    'con pocos pares, el eje queda en gris y el total no es verde',
    async () => {
      const inf = await evaluarSimetria(perfiles.slice(0, 10), limpio, ejes, { ...opciones, minimoPares: 1000 });
      const todas = Object.values(inf.ejes.espejo);
      expect(todas.length).toBeGreaterThan(0);
      expect(todas.every((e) => e.medidas.extension.color === 'gris')).toBe(true);
      expect(inf.semaforo).toBe('ambar');
    },
    LARGA,
  );
});
