import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { calcular, decisionesDe as decisionesPublicas, redactarInforme, TEXTOS_INFORME, textosPorId, type EntradaInforme, type InformeRedactado } from '../../core/src/index.ts';
import { decisionesDe, posicionPorDecisiones } from '../../core/src/posicion.ts';
import { ArchivoCasos, ArchivoEjes, ArchivoTextos, Registro } from '../../data/schemas/contrato.ts';
import { comprobarIntegridad } from '../../data/schemas/integridad.ts';

const leer = (ruta: string) => JSON.parse(fs.readFileSync(fileURLToPath(new URL(`../../${ruta}`, import.meta.url)), 'utf8'));
const archivoTextos = ArchivoTextos.parse(leer('content/textos/informe.json'));
const textos = textosPorId(archivoTextos);
const ejes = ArchivoEjes.parse(leer('data/ejemplo/ejes.json'));
const casos = ArchivoCasos.parse(leer('data/ejemplo/casos.json'));
const registro = Registro.parse(leer('data/ejemplo/registro.json'));

type Respuestas = Registro['respuestas'];
const r = (casoId: string, opcionId: string, minuto = 0): Respuestas[number] => ({
  tipo: 'opcion',
  casoId,
  casoVersion: 1,
  opcionId,
  momento: `2026-12-01T10:${String(minuto).padStart(2, '0')}:00Z`,
});
const duda = (casoId: string, minuto = 0): Respuestas[number] => ({ tipo: 'no-claro', casoId, casoVersion: 1, momento: `2026-12-01T11:${String(minuto).padStart(2, '0')}:00Z` });

const entrada = (respuestas: Respuestas, extra: Partial<Registro> = {}, e: ArchivoEjes = ejes, c: ArchivoCasos = casos): EntradaInforme => {
  const reg = { ...registro, ...extra, respuestas };
  return { resultado: calcular({ ejes: e, casos: c, registro: reg }), ejes: e, casos: c, registro: reg, textos, versionDatos: '0.1.0', fechaDatos: '1-dic-2026' };
};
const todo = (i: InformeRedactado) =>
  [i.titulo, i.intro, i.autoria, i.frase.titulo, i.frase.texto, ...[i.define, i.abiertos, i.preguntas].flatMap((a) => [a.titulo, a.explicacion, ...a.lineas.map((l) => l.texto)]), i.comoLeer.titulo, ...i.comoLeer.lineas.map((l) => l.texto)].join('\n');

// Casos de un eje y sus opciones más extremas, leídos del banco para no fijar ids a mano.
const casosDe = (ejeId: string) => casos.casos.filter((c) => c.ejeId === ejeId);
const extremo = (c: ArchivoCasos['casos'][number], signo: 1 | -1) =>
  [...c.opciones].sort((a, b) => signo * (b.valor.principal - a.valor.principal))[0]!.id;
const firmeEn = (ejeId: string, signo: 1 | -1, desde = 0) => casosDe(ejeId).map((c, i) => r(c.id, extremo(c, signo), desde + i));

describe('informe sin IA (C-206 parte 2)', () => {
  it('el catálogo trae todos los textos que usan las plantillas', () => {
    for (const id of TEXTOS_INFORME) expect(textos[id], id).toBeTruthy();
  });

  it('sin respuestas: frase, define y abiertos dicen que falta, y salen las tres preguntas generales', () => {
    const i = redactarInforme(entrada([], { importancias: { B01: 1, B02: 1, B03: 1 } }));
    expect(i.frase.texto).toBe(textos['informe.sin-frase']);
    expect(i.define.lineas.map((l) => l.id)).toEqual(['sin-define']);
    expect(i.abiertos.lineas.map((l) => l.id)).toEqual(['sin-abiertos']);
    expect(i.preguntas.lineas.map((l) => l.id)).toEqual(['pregunta-general-1', 'pregunta-general-2', 'pregunta-general-3']);
  });

  it('con dos ejes firmes y un bloque destacado, la frase sigue el molde completo', () => {
    const resp = [...firmeEn('D01', -1), ...firmeEn('D02', 1, 10)];
    const i = redactarInforme(entrada(resp, { importancias: { B01: 3, B02: 1, B03: 1 } }));
    const [d01, d02] = [ejes.ejes[0]!, ejes.ejes[1]!];
    expect(i.frase.texto).toBe(`Te inclinas hacia «${d01.polos.menos2.etiqueta}», te importa sobre todo «Servicios» y te alejas de «${d02.polos.menos2.etiqueta}».`);
    expect(i.define.lineas.filter((l) => l.id.startsWith('define-')).map((l) => l.id)).toEqual(['define-D01', 'define-D02']);
    expect(i.preguntas.lineas).toHaveLength(3);
  });

  it('la importancia solo se nombra si un bloque supera a todos los demás', () => {
    const resp = firmeEn('D01', 1);
    expect(redactarInforme(entrada(resp, { importancias: { B01: 2, B02: 2, B03: 1 } })).frase.texto).not.toContain('te importa');
    expect(redactarInforme(entrada(resp, { importancias: { B01: 1, B02: 1, B03: 1 } })).frase.texto).not.toContain('te importa');
  });

  it('los temas abiertos van de más a menos dudas y alimentan una pregunta', () => {
    const resp = [...casosDe('D02').map((c, i) => duda(c.id, i)), duda(casosDe('D01')[0]!.id, 9)];
    const i = redactarInforme(entrada(resp));
    expect(i.abiertos.lineas.map((l) => l.id)).toEqual(['abierto-T02', 'abierto-T01']);
    expect(i.abiertos.lineas[1]!.texto).toContain('1 caso con');
    expect(i.preguntas.lineas.map((l) => l.id)).toContain('pregunta-decidirte');
  });

  it('intercambio de etiquetas: invertir un eje (polos y valores) no cambia el informe', () => {
    const invertido: ArchivoEjes = structuredClone(ejes);
    for (const e of invertido.ejes) e.polos = { menos2: e.polos.mas2, mas2: e.polos.menos2 };
    const casosInv: ArchivoCasos = structuredClone(casos);
    for (const c of casosInv.casos)
      for (const o of c.opciones) {
        o.valor.principal = -o.valor.principal;
        if (o.valor.secundario) o.valor.secundario.valor = -o.valor.secundario.valor;
      }
    for (const resp of [[...firmeEn('D01', -1), ...firmeEn('D03', 1, 10)], firmeEn('D02', 1), registro.respuestas]) {
      const extra = { importancias: { B01: 1, B02: 3, B03: 1 } };
      expect(todo(redactarInforme(entrada(resp, extra, invertido, casosInv)))).toBe(todo(redactarInforme(entrada(resp, extra))));
    }
  });

  it('perfiles espejo: el lado contrario da el mismo molde con los polos cambiados', () => {
    const a = redactarInforme(entrada(firmeEn('D01', -1)));
    const b = redactarInforme(entrada(firmeEn('D01', 1)));
    const [menos, mas] = [ejes.ejes[0]!.polos.menos2.etiqueta, ejes.ejes[0]!.polos.mas2.etiqueta];
    const cambiar = (s: string) => s.replaceAll(`«${menos}»`, '§').replaceAll(`«${mas}»`, `«${menos}»`).replaceAll('§', `«${mas}»`);
    expect(cambiar(a.frase.texto)).toBe(b.frase.texto);
    expect(a.preguntas.lineas.map((l) => cambiar(l.texto))).toEqual(b.preguntas.lineas.map((l) => l.texto));
    expect(a.define.lineas.map((l) => l.id.replace(/-CA-\d+$/, ''))).toEqual(b.define.lineas.map((l) => l.id.replace(/-CA-\d+$/, '')));
  });

  it('el orden de las respuestas no cambia nada', () => {
    const resp = [...firmeEn('D01', 1), ...firmeEn('D02', -1, 10), duda(casosDe('D03')[0]!.id)];
    expect(todo(redactarInforme(entrada([...resp].reverse())))).toBe(todo(redactarInforme(entrada(resp))));
  });

  it('no deja huecos ni usa etiquetas de grado, y nunca habla de candidaturas', () => {
    for (const resp of [[], registro.respuestas, [...firmeEn('D01', 1), ...firmeEn('D02', 1, 10), ...firmeEn('D03', -1, 20)]]) {
      const texto = todo(redactarInforme(entrada(resp, { importancias: { B01: 1, B02: 1, B03: 4 } })));
      expect(texto).not.toMatch(/\{[a-zA-Z]+\}/);
      expect(texto).not.toMatch(/moderad|radical|extrem|votar a|partido/i);
    }
  });
it('lo que la persona no movió pesa como en la web y el motor (1), y solo se nombra un bloque si supera a los demás', () => {
    const resp = [...firmeEn('D01', 1), ...firmeEn('D04', 1, 10)];
    const parcial = redactarInforme(entrada(resp, { importancias: { B03: 0.5 } }));
    const completo = redactarInforme(entrada(resp, { importancias: { B01: 1, B02: 1, B03: 0.5 } }));
    expect(todo(parcial)).toBe(todo(completo));
    expect(parcial.define.lineas[0]!.id).toBe('define-D01');
    expect(redactarInforme(entrada(resp, { importancias: { B01: 2 } })).frase.texto).toContain('«Servicios»');
    const unBloque: ArchivoEjes = { ...ejes, bloques: [ejes.bloques[0]!], temas: ejes.temas.map((x) => ({ ...x, bloqueId: ejes.bloques[0]!.id })) };
    expect(redactarInforme(entrada(resp, { importancias: {} }, unBloque)).frase.texto).not.toContain('te importa');
  });

  it('no atribuye la máxima importancia a un bloque que la persona nunca movió (revisión de Codex del #69)', () => {
    const resp = [...firmeEn('D01', 1), ...firmeEn('D04', 1, 10)];
    for (const importancias of [{ B01: 0.5, B02: 0.5 }, { B01: 0, B02: 0 }, { B02: 0 }]) {
      expect(redactarInforme(entrada(resp, { importancias })).frase.texto, JSON.stringify(importancias)).not.toContain('te importa');
    }
    // Declarado expresamente y positivo, sí.
    expect(redactarInforme(entrada(resp, { importancias: { B01: 0.5, B02: 0.5, B03: 1 } })).frase.texto).toContain('te importa');
    expect(redactarInforme(entrada(resp, { importancias: { B01: 0, B02: 0, B03: 0 } })).frase.texto).not.toContain('te importa');
  });

  it('con posición pero ningún eje firme no dice que falten respuestas', () => {
    const i = redactarInforme(entrada(registro.respuestas, { importancias: {} }));
    expect(i.frase.texto).toBe(textos['informe.frase-mixta']);
    expect(i.define.lineas.map((l) => l.id)).toEqual(['sin-firmes']);
  });

  it('un aporte secundario no entra en «Lo que te define» de otro eje, y los ids no se repiten', () => {
    const conSecundario = casos.casos.find((c) => c.opciones.some((o) => o.valor.secundario))!;
    const o = conSecundario.opciones.find((x) => x.valor.secundario)!;
    const otro = o.valor.secundario!.ejeId;
    const signo = o.valor.secundario!.valor > 0 ? 1 : -1;
    const i = redactarInforme(entrada([r(conSecundario.id, o.id, 50), ...firmeEn(otro, signo as 1 | -1)]));
    const ids = i.define.lineas.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).not.toContain(`opcion-${conSecundario.id}`);
  });

  it('dos hermanos con la misma opción y razón dan una sola cita, y el hueco pasa al siguiente caso (revisión de Codex del #81)', () => {
    const copia: ArchivoCasos = structuredClone(casos);
    const [a, b] = copia.casos.filter((c) => c.ejeId === 'D01');
    const oa = a!.opciones.find((o) => o.id === extremo(a!, -1))!;
    const ob = b!.opciones.find((o) => o.id === extremo(b!, -1))!;
    Object.assign(ob, { texto: oa.texto, razon: oa.razon });
    const resp = casosDe('D01').map((c, i) => r(c.id, extremo(c, -1), i));
    const citas = redactarInforme(entrada(resp, {}, ejes, copia)).define.lineas.filter((l) => l.id.startsWith('opcion-'));
    expect(citas.map((l) => l.id)).toEqual(['opcion-CA-001', 'opcion-CA-003']);
    expect(new Set(citas.map((l) => l.texto)).size).toBe(citas.length);
  });

  describe('firmeza con decisiones repetidas (C-205, revisión de firmeza de Codex)', () => {
    // CA-002 repite la decisión de CA-001: misma pregunta y mismas opciones; solo cambia la escena.
    const repetida: ArchivoCasos = structuredClone(casos);
    const [c1, c2] = repetida.casos.filter((c) => c.ejeId === 'D01') as [ArchivoCasos['casos'][number], ArchivoCasos['casos'][number]];
    c2.pregunta = c1.pregunta;
    c2.opciones.forEach((o, k) => Object.assign(o, { texto: c1.opciones[k]!.texto, razon: c1.opciones[k]!.razon, precio: c1.opciones[k]!.precio, valor: structuredClone(c1.opciones[k]!.valor) }));
    const define = (resp: Respuestas, c: ArchivoCasos) => redactarInforme(entrada(resp, {}, ejes, c)).define.lineas.map((l) => l.id);

    it('repetir una sola decisión en dos escenas no da una inclinación clara; dos escenas distintas, sí', () => {
      for (const signo of [1, -1] as const) {
        const resp = [r('CA-001', extremo(c1, signo), 0), r('CA-002', extremo(c2, signo), 1)];
        expect(define(resp, repetida)).not.toContain('define-D01');
        expect(define(resp, casos)).toContain('define-D01');
      }
    });

    it('con dos decisiones distintas del mismo lado sigue siendo firme, en los dos sentidos', () => {
      for (const signo of [1, -1] as const) {
        const resp = casosDe('D01').map((c, i) => r(c.id, extremo(repetida.casos.find((x) => x.id === c.id)!, signo), i));
        expect(define(resp, repetida)).toContain('define-D01');
      }
    });

    it('reordenar las opciones de un hermano en el archivo no convierte la decisión repetida en dos (revisión de Codex del #95)', () => {
      for (const signo of [1, -1] as const) {
        // Primero se eligen las respuestas por ID; después se invierte el orden de las opciones del segundo hermano.
        const resp = [r('CA-001', extremo(c1, signo), 0), r('CA-002', extremo(c2, signo), 1)];
        const invertida: ArchivoCasos = structuredClone(repetida);
        const segundo = invertida.casos.find((c) => c.id === c2.id)!;
        segundo.opciones = [...segundo.opciones].reverse();
        expect(define(resp, invertida)).not.toContain('define-D01');
      }
    });

    it('con el mismo decisionId, dos escenas con otra pregunta cuentan como una decisión; con IDs distintos, como dos (CC-004)', () => {
      const ca002 = casos.casos.find((c) => c.id === 'CA-002')!;
      const marcar = (base: ArchivoCasos, ids: Record<string, string>) => {
        const copia: ArchivoCasos = structuredClone(base);
        for (const c of copia.casos) if (ids[c.id]) c.decisionId = ids[c.id];
        return copia;
      };
      for (const signo of [1, -1] as const) {
        const resp = [r('CA-001', extremo(c1, signo), 0), r('CA-002', extremo(ca002, signo), 1)];
        expect(define(resp, casos)).toContain('define-D01'); // control: sin marcas, dos decisiones
        expect(define(resp, marcar(casos, { 'CA-001': 'D01-HORARIO', 'CA-002': 'D01-HORARIO' }))).not.toContain('define-D01');
        expect(define(resp, marcar(casos, { 'CA-001': 'D01-A', 'CA-002': 'D01-B' }))).toContain('define-D01');
      }
    });

    it('marcar solo uno de dos hermanos idénticos no los separa (revisión independiente del #97)', () => {
      for (const signo of [1, -1] as const) {
        const resp = [r('CA-001', extremo(c1, signo), 0), r('CA-002', extremo(c2, signo), 1)];
        for (const id of ['CA-001', 'CA-002']) {
          const parcial: ArchivoCasos = structuredClone(repetida);
          parcial.casos.find((c) => c.id === id)!.decisionId = 'D01-X';
          expect(define(resp, parcial)).not.toContain('define-D01');
        }
      }
    });

    it('tres o más casos con el mismo decisionId son una sola decisión, en cualquier orden de respuesta (CC-004)', () => {
      const delEje = casosDe('D01');
      expect(delEje.length).toBeGreaterThanOrEqual(3);
      for (const signo of [1, -1] as const) {
        const resp = delEje.map((c, i) => r(c.id, extremo(c, signo), i));
        expect(define(resp, casos)).toContain('define-D01');
        const todas: ArchivoCasos = structuredClone(casos);
        for (const c of todas.casos) if (c.ejeId === 'D01') c.decisionId = 'D01-UNA';
        expect(define(resp, todas)).not.toContain('define-D01');
        expect(define([...resp].reverse(), todas)).not.toContain('define-D01');
      }
    });

    it('renombrar una decisión no cambia su margen ni su valor, en los dos polos y en cualquier orden (revisión de Codex del #97)', () => {
      // Cuatro decisiones, como en el ensayo de Codex: dos sin marca, una marcada con dos casos y otra
      // marcada con uno. Con dos decisiones el remuestreo es simétrico y no delataría el fallo.
      const [a, b, c] = casosDe('D01') as [ArchivoCasos['casos'][number], ArchivoCasos['casos'][number], ArchivoCasos['casos'][number]];
      const copiar = (base: typeof a, id: string) => ({ ...structuredClone(base), id, hermanoId: undefined });
      const extra = [copiar(a, 'CA-091'), copiar(b, 'CA-092')];
      const marcar = (nombre: string) =>
        [a, b, c, ...extra].map((x) => {
          const y = { ...structuredClone(x), hermanoId: undefined };
          if (y.id === 'CA-003' || y.id === 'CA-091') y.decisionId = nombre;
          if (y.id === 'CA-092') y.decisionId = 'D01-M';
          return y;
        });
      const opciones = { semilla: 7, remuestreos: 2000, nivel: 0.9 };
      const medir = (resp: Respuestas, lista: ReturnType<typeof marcar>) =>
        posicionPorDecisiones('D01', resp, new Map(lista.map((x) => [x.id, x])), decisionesDe(lista), opciones);
      for (const signo of [1, -1] as const) {
        // Valores distintos por decisión, para que el orden del remuestreo importe.
        const resp = [r('CA-001', extremo(a, signo), 0), r('CA-002', b.opciones[1]!.id, 1), r('CA-003', extremo(c, signo), 2), r('CA-091', a.opciones[1]!.id, 3), r('CA-092', extremo(b, -signo as 1 | -1), 4)];
        const base = medir(resp, marcar('D01-A'));
        expect(base.agrupadas).toBe(true);
        expect(base.decisiones).toBe(4);
        for (const nombre of ['D01-Z', 'D01-0', 'A']) {
          expect(medir(resp, marcar(nombre))).toEqual(base);
          expect(medir([...resp].reverse(), marcar(nombre))).toEqual(base);
        }
      }
    });

    it('sin remuestreo, la regla agrupada también se aplica', () => {
      const resp = [r('CA-001', extremo(c1, 1), 0), r('CA-002', extremo(c2, 1), 1)];
      const reg = { ...registro, respuestas: resp };
      const sinMargen = { ...entrada(resp, {}, ejes, repetida), resultado: calcular({ ejes, casos: repetida, registro: reg }, { remuestreos: 0 }) };
      expect(redactarInforme(sinMargen).define.lineas.map((l) => l.id)).not.toContain('define-D01');
    });
  });

  it('con un solo eje firme la tercera pregunta es general', () => {
    const i = redactarInforme(entrada(firmeEn('D01', 1)));
    expect(i.preguntas.lineas.map((l) => l.id)).toEqual(['pregunta-acercarte', 'pregunta-general-1', 'pregunta-general-2']);
  });

  it('espejo con dos ejes: la frase y las preguntas solo cambian los polos', () => {
    const a = redactarInforme(entrada([...firmeEn('D01', -1), ...firmeEn('D02', 1, 10)]));
    const b = redactarInforme(entrada([...firmeEn('D01', 1), ...firmeEn('D02', -1, 10)]));
    const pares = [ejes.ejes[0]!, ejes.ejes[1]!].map((e) => [e.polos.menos2.etiqueta, e.polos.mas2.etiqueta] as const);
    const cambiar = (s: string) => pares.reduce((x, [m, n]) => x.replaceAll(`«${m}»`, '§').replaceAll(`«${n}»`, `«${m}»`).replaceAll('§', `«${n}»`), s);
    expect(cambiar(a.frase.texto)).toBe(b.frase.texto);
    expect(a.preguntas.lineas.map((l) => cambiar(l.texto))).toEqual(b.preguntas.lineas.map((l) => l.texto));
    expect(a.define.lineas.map((l) => cambiar(l.texto).replace(/Elegiste.*/, ''))).toEqual(b.define.lineas.map((l) => l.texto.replace(/Elegiste.*/, '')));
  });
});

describe('con qué se juzgó la firmeza (CC-005)', () => {
  const juicios = (resp: Respuestas, c: ArchivoCasos = casos, e: ArchivoEjes = ejes) =>
    Object.fromEntries(redactarInforme(entrada(resp, {}, e, c)).firmeza.map((f) => [f.ejeId, f]));

  it('la API pública expone la misma regla de decisiones que usa el informe', () => {
    expect(decisionesPublicas).toBe(decisionesDe);
  });

  it('sin respuestas, todos los ejes salen sin posición, en el orden del resultado y sin datos personales', () => {
    const i = redactarInforme(entrada([]));
    expect(i.firmeza.map((f) => f.ejeId)).toEqual(ejes.ejes.map((e) => e.id));
    expect(i.firmeza.every((f) => f.juicio === 'sin-posicion' && f.decisiones === 0 && !f.agrupadas)).toBe(true);
    for (const f of i.firmeza) expect(Object.keys(f).sort()).toEqual(['agrupadas', 'decisiones', 'ejeId', 'intervalo', 'juicio', 'medida', 'segun', 'valor']);
  });

  it('sin decisiones repetidas, valor e intervalo son los del mapa y «define» coincide con «Lo que te define»', () => {
    const resp = [...firmeEn('D01', -1), ...firmeEn('D02', 1, 10)];
    const e = entrada(resp);
    const i = redactarInforme(e);
    for (const f of i.firmeza) {
      const p = e.resultado.ejes.find((x) => x.ejeId === f.ejeId)!;
      expect([f.valor, f.intervalo, f.agrupadas, f.segun]).toEqual([p.valor, p.intervalo, false, 'mapa']);
    }
    const definidos = i.firmeza.filter((f) => f.juicio === 'define').map((f) => `define-${f.ejeId}`);
    expect(definidos.sort()).toEqual(i.define.lineas.filter((l) => l.id.startsWith('define-')).map((l) => l.id).sort());
    expect(juicios(resp).D01!.decisiones).toBe(casosDe('D01').length);
  });

  it('un eje firme que no cabe entre los tres de «Lo que te define» sale como firme-fuera', () => {
    const resp = ['D01', 'D02', 'D03', 'D04'].flatMap((id, k) => firmeEn(id, k % 2 ? 1 : -1, k * 10));
    const i = redactarInforme(entrada(resp));
    const cuenta = (j: string) => i.firmeza.filter((f) => f.juicio === j).length;
    expect(cuenta('define')).toBe(3);
    expect(cuenta('firme-fuera')).toBe(1);
  });

  it('una decisión repetida en dos escenas: agrupada, una sola decisión y pocas-decisiones, en los dos polos', () => {
    const repetida: ArchivoCasos = structuredClone(casos);
    for (const c of repetida.casos) if (c.id === 'CA-001' || c.id === 'CA-002') c.decisionId = 'D01-UNA';
    const [c1, c2] = casosDe('D01');
    for (const signo of [1, -1] as const) {
      const f = juicios([r(c1!.id, extremo(c1!, signo), 0), r(c2!.id, extremo(c2!, signo), 1)], repetida).D01!;
      expect([f.agrupadas, f.decisiones, f.juicio]).toEqual([true, 1, 'pocas-decisiones']);
      // Con el tercer caso hay dos decisiones: el juicio usa el valor y el margen agrupados.
      const c3 = casosDe('D01')[2]!;
      const g = juicios([r(c1!.id, extremo(c1!, signo), 0), r(c2!.id, extremo(c2!, signo), 1), r(c3.id, extremo(c3, signo), 2)], repetida).D01!;
      expect([g.agrupadas, g.decisiones]).toEqual([true, 2]);
      expect(Math.sign(g.valor!)).toBe(signo);
      expect(g.juicio).toBe('define');
      expect(g.intervalo).not.toBeNull();
      expect([g.segun, g.medida]).toEqual(['decisiones', 'margen']);
    }
  });

  it('respuestas a los dos lados sin decisiones repetidas: el margen del mapa llega al centro (centro-mapa), en los dos polos', () => {
    const [c1, c2, c3] = casosDe('D01') as [ArchivoCasos['casos'][number], ArchivoCasos['casos'][number], ArchivoCasos['casos'][number]];
    for (const signo of [1, -1] as const) {
      const centro = (c: typeof c1) => [...c.opciones].sort((a, b) => signo * (b.valor.principal - a.valor.principal))[2]!.id;
      const f = juicios([r(c1.id, extremo(c1, signo), 0), r(c2.id, extremo(c2, (-signo) as 1 | -1), 1), r(c3.id, centro(c3), 2)]).D01!;
      expect([f.agrupadas, f.decisiones, f.juicio, f.segun, f.medida]).toEqual([false, 3, 'centro-mapa', 'mapa', 'margen']);
    }
  });

  it('agrupado firme pero mapa no firme: centro-mapa con la distancia del mapa, porque la regla exige las dos cosas (revisión independiente del #99)', () => {
    // Sin remuestreo: dos respuestas «entre dos opciones» (valor 0) de una misma decisión y un extremo.
    // El mapa da 2/3 (< FIRMEZA_SIN_MARGEN) y el agrupado, (0 + 2) / 2 = 1: falla el mapa y el juicio lo
    // dice con sus cifras (revisión de Codex del #99: antes se entregaba el valor agrupado).
    const marcada: ArchivoCasos = structuredClone(casos);
    for (const c of marcada.casos) if (c.id === 'CA-001' || c.id === 'CA-002') c.decisionId = 'D01-UNA';
    const [c1, c2, c3] = casosDe('D01') as [ArchivoCasos['casos'][number], ArchivoCasos['casos'][number], ArchivoCasos['casos'][number]];
    const entre = (c: typeof c1, minuto: number): Respuestas[number] => {
      const v = (o: (typeof c.opciones)[number]) => Math.abs(o.valor.principal) === 1;
      return { tipo: 'libre', casoId: c.id, casoVersion: 1, momento: `2026-12-01T12:${String(minuto).padStart(2, '0')}:00Z`, texto: 'Depende.', parecidaA: c.opciones.filter(v).map((o) => o.id), propuestaIA: false };
    };
    for (const signo of [1, -1] as const) {
      const resp = [entre(c1, 0), entre(c2, 1), r(c3.id, extremo(c3, signo), 2)];
      const reg = { ...registro, respuestas: resp };
      const e = { ...entrada(resp, {}, ejes, marcada), resultado: calcular({ ejes, casos: marcada, registro: reg }, { remuestreos: 0 }) };
      const f = redactarInforme(e).firmeza.find((x) => x.ejeId === 'D01')!;
      expect(e.resultado.ejes.find((p) => p.ejeId === 'D01')!.valor).toBeCloseTo((2 * signo) / 3, 10);
      expect([f.agrupadas, f.decisiones, f.juicio, f.segun, f.medida, f.intervalo]).toEqual([true, 2, 'centro-mapa', 'mapa', 'distancia', null]);
      expect(f.valor).toBeCloseTo((2 * signo) / 3, 10);
    }
  });

  it('una sola respuesta válida cuenta una decisión sin dar posición; dudas y versiones caducadas, cero (revisión de Codex del #99)', () => {
    const c = casosDe('D02')[0]!;
    const f = juicios([r(c.id, extremo(c, 1))]).D02!;
    expect([f.juicio, f.decisiones, f.agrupadas, f.valor, f.intervalo]).toEqual(['sin-posicion', 1, false, null, null]);
    expect(juicios([duda(c.id)]).D02!.decisiones).toBe(0);
    expect(juicios([{ ...r(c.id, extremo(c, 1)), casoVersion: c.version + 1 }]).D02!.decisiones).toBe(0);
  });

  // Banco sintético de un solo eje: 24 copias de un caso de D01; las 18 primeras son una misma decisión
  // marcada y las seis últimas, decisiones distintas (cambia la pregunta). Pasa esquema e integridad.
  const sintetico = (): ArchivoCasos => {
    const banco: ArchivoCasos = structuredClone(casos);
    const modelo = casosDe('D01')[2]!;
    banco.casos = Array.from({ length: 24 }, (_, i) => {
      const c = structuredClone(modelo);
      const id = `CA-${101 + i}`;
      for (const o of c.opciones) o.id = o.id.replace(modelo.id, id);
      c.id = id;
      delete c.hermanoId;
      delete c.decisionId;
      if (i < 18) c.decisionId = 'MISMA';
      else c.pregunta = `Variante ${i - 17}. ${c.pregunta}`;
      return c;
    });
    return ArchivoCasos.parse(banco);
  };

  it('un grupo grande en un extremo y seis decisiones al otro: cambia-de-lado aunque ningún margen cruce el centro, con cualquier tamaño y en los dos polos (revisión de Codex del #99)', () => {
    const banco = sintetico();
    expect(comprobarIntegridad({ casos: banco, ejes })).toEqual([]);
    const fuera = ([a, b]: [number, number]) => a > 0 || b < 0;
    for (const signo of [1, -1] as const) {
      const vistos = new Set<string>();
      // Del grupo de 2 al de 18: con el mapa firme, el juicio es siempre el cambio de lado; si no, el mapa.
      for (let grupo = 2; grupo <= 18; grupo++) {
        const resp = banco.casos
          .filter((_, i) => i < grupo || i >= 18)
          .map((c, i) => r(c.id, extremo(c, i < grupo ? signo : (-signo as 1 | -1)), i));
        const e = entrada(resp, {}, ejes, banco);
        const p = e.resultado.ejes.find((x) => x.ejeId === 'D01')!;
        const f = redactarInforme(e).firmeza.find((x) => x.ejeId === 'D01')!;
        expect(f.decisiones).toBe(7);
        expect(f.agrupadas).toBe(true);
        const mapaFirme = fuera(p.intervalo!) && Math.sign(p.valor!) === signo;
        expect(f.juicio, `grupo de ${grupo}`).toBe(mapaFirme ? 'cambia-de-lado' : 'centro-mapa');
        expect(f.segun).toBe(mapaFirme ? 'decisiones' : 'mapa');
        // Con el cambio de lado, las cifras son las agrupadas: una decisión a un lado y seis al otro.
        if (mapaFirme) expect(Math.sign(f.valor!)).toBe(-signo);
        else expect([f.valor, f.intervalo]).toEqual([p.valor, p.intervalo]);
        vistos.add(f.juicio);
        if (grupo === 18) {
          // Ninguno de los dos márgenes llega al centro: solo el signo impide la firmeza.
          expect([mapaFirme, fuera(f.intervalo!)]).toEqual([true, true]);
        }
        expect(redactarInforme(e).define.lineas.some((l) => l.id === 'define-D01')).toBe(false);
      }
      expect([...vistos].sort()).toEqual(['cambia-de-lado', 'centro-mapa']);
    }
  });

  it('mapa firme y decisiones del mismo lado con el margen agrupado en el centro: centro-decisiones', () => {
    const banco = sintetico();
    // 18 respuestas del grupo a un extremo, dos sueltas iguales y una al otro: el mapa es firme y, contando
    // cada decisión una vez (tres decisiones hacia un extremo y una hacia el otro), no.
    for (const signo of [1, -1] as const) {
      const resp = [
        ...banco.casos.slice(0, 18).map((c, i) => r(c.id, extremo(c, signo), i)),
        r(banco.casos[18]!.id, extremo(banco.casos[18]!, signo), 18),
        r(banco.casos[19]!.id, extremo(banco.casos[19]!, signo), 19),
        r(banco.casos[20]!.id, extremo(banco.casos[20]!, (-signo) as 1 | -1), 20),
      ];
      const e = entrada(resp, {}, ejes, banco);
      const f = redactarInforme(e).firmeza.find((x) => x.ejeId === 'D01')!;
      expect(f.decisiones).toBe(4);
      expect([f.juicio, f.segun]).toEqual(['centro-decisiones', 'decisiones']);
      expect(Math.sign(f.valor!)).toBe(signo);
      expect(f.intervalo![0] <= 0 && f.intervalo![1] >= 0).toBe(true);
    }
  });

  it('intercambio de etiquetas: invertir polos y valores conserva los juicios y cambia el signo', () => {
    const invertido: ArchivoEjes = structuredClone(ejes);
    for (const e of invertido.ejes) e.polos = { menos2: e.polos.mas2, mas2: e.polos.menos2 };
    const casosInv: ArchivoCasos = structuredClone(casos);
    for (const c of casosInv.casos)
      for (const o of c.opciones) {
        o.valor.principal = -o.valor.principal;
        if (o.valor.secundario) o.valor.secundario.valor = -o.valor.secundario.valor;
      }
    for (const resp of [[...firmeEn('D01', -1), ...firmeEn('D03', 1, 10)], registro.respuestas]) {
      const a = redactarInforme(entrada(resp)).firmeza;
      const b = redactarInforme(entrada(resp, {}, invertido, casosInv)).firmeza;
      expect(b.map((f) => [f.ejeId, f.juicio, f.decisiones, f.agrupadas, f.segun, f.medida])).toEqual(a.map((f) => [f.ejeId, f.juicio, f.decisiones, f.agrupadas, f.segun, f.medida]));
      for (const [k, f] of b.entries()) if (f.valor !== null) expect(f.valor).toBeCloseTo(-a[k]!.valor!, 10);
    }
  });
});
