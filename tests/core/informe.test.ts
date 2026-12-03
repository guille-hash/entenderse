import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { calcular, redactarInforme, TEXTOS_INFORME, textosPorId, type EntradaInforme, type InformeRedactado } from '../../core/src/index.ts';
import { ArchivoCasos, ArchivoEjes, ArchivoTextos, Registro } from '../../data/schemas/contrato.ts';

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
    expect(i.frase.texto).toBe(`Defiendes «${d01.polos.menos2.etiqueta}», te importa sobre todo «Servicios» y no quieres «${d02.polos.menos2.etiqueta}».`);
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
});
