import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { generador } from '../../core/src/azar.ts';
import { comprobarIntegridad } from '../../data/schemas/integridad.ts';
import {
  calcular,
  CANALES_VOTADO,
  contratoCompatible,
  numeroRomano,
  VERSION_CONTRATO_MOTOR,
  type Caso,
  type EntradaMotor,
  type Registro,
  type Respuesta,
} from '../../core/src/index.ts';
import {
  ArchivoCandidaturas,
  ArchivoCasos,
  ArchivoEjes,
  ArchivoEnunciados,
  ArchivoFuentes,
  ArchivoPosiciones,
  Posicion,
  Registro as EsquemaRegistro,
  Resultado as EsquemaResultado,
  VERSION_CONTRATO,
} from '../../data/schemas/contrato.ts';
import { type Par, casosConRespaldoDistinto, comparar, distanciaEuclidea, distanciaPrincipal, documentosDeFuentes, ordenDecisiones, pesosPorDeclaracion, pesosPorTema, porcentajeAcuerdos, solapan, respaldosPorCaso, valoresPorCaso } from '../../core/src/comparacion.ts';
import { CANALES_DECLARADO } from '../../core/src/motor.ts';
import { resultadoDeEjemplo } from '../../scripts/ejemplo-resultado.ts';

// Motor v0 (C-102): cálculos a mano y pruebas de control F7 sobre data/ejemplo/.
const leer = (archivo: string) => JSON.parse(fs.readFileSync(fileURLToPath(new URL(`../../data/ejemplo/${archivo}`, import.meta.url)), 'utf8'));
const ejes = ArchivoEjes.parse(leer('ejes.json'));
const casos = ArchivoCasos.parse(leer('casos.json'));
const candidaturas = ArchivoCandidaturas.parse(leer('candidaturas.json'));
const enunciados = ArchivoEnunciados.parse(leer('enunciados.json'));
const posiciones = ArchivoPosiciones.parse(leer('posiciones.json'));
const fuentes = ArchivoFuentes.parse(leer('fuentes.json'));
const registroEjemplo = EsquemaRegistro.parse(leer('registro.json'));
const datos = { candidaturas, enunciados, posiciones };

const registro = (respuestas: Respuesta[], importancias: Record<string, number> = { B01: 1, B02: 1, B03: 1 }): Registro => ({
  ...registroEjemplo,
  respuestas,
  importancias,
});
const elegir = (opciones: string[]): Respuesta[] => opciones.map((opcionId) => ({ tipo: 'opcion', casoId: opcionId.slice(0, 6), casoVersion: 1, opcionId }));
const entrada = (r: Registro): EntradaMotor => ({ ejes, casos, registro: r, candidaturas: datos });
const comparacionDe = (res: ReturnType<typeof calcular>, id: string) => res.comparacion!.candidaturas.find((c) => c.candidaturaId === id)!;

// La persona de las cuentas a mano: −1, +1, −2 en D01; −1, +1, 0 en D02; −2, +2, −1 en D03.
const MANO = elegir(['CA-001-b', 'CA-002-c', 'CA-003-a', 'CA-004-b', 'CA-005-c', 'CA-006-c', 'CA-007-a', 'CA-008-d', 'CA-009-b']);

describe('motor: cálculos a mano', () => {
  const res = calcular(entrada(registro(MANO, { B01: 2, B02: 1, B03: 1 })), { remuestreos: 0 });

  it('posición por eje: media de las respuestas; con menos de dos, no se informa', () => {
    const eje = (id: string) => res.ejes.find((e) => e.ejeId === id)!;
    expect(eje('D01').valor).toBeCloseTo(-2 / 3, 12);
    expect(eje('D02').valor).toBeCloseTo(0, 12);
    expect(eje('D03').valor).toBeCloseTo(-1 / 3, 12);
    expect(eje('D04')).toMatchObject({ informable: false, valor: null, respuestas: 0 });
  });

  it('valor de cada lista en cada caso: media de sus anclas en la dirección del eje', () => {
    const v = valoresPorCaso(casos.casos, enunciados.enunciados, posiciones.posiciones, { canales: CANALES_DECLARADO, soloValidadas: false });
    // CA-004 ancla EN004 (dirección −1) y EN005 (+1). Gamma: −1 → +1 y 2 → +2; media 1,5.
    expect(v.get('GAMMA')!.get('CA-004')).toBe(1.5);
    // Si Alfa no documentara EN009, en CA-008 solo contaría EN008 (−1 → −1). Un vacío no es un 0.
    const sinEn009 = posiciones.posiciones.map((p) =>
      p.candidaturaId === 'ALFA' && p.enunciadoId === 'EN009' ? { ...p, valor: null, margen: null, confianza: 'sin-evidencia' as const } : p,
    );
    const vacio = valoresPorCaso(casos.casos, enunciados.enunciados, sinEn009, { canales: CANALES_DECLARADO, soloValidadas: false });
    expect(vacio.get('ALFA')!.get('CA-008')).toBe(-1);
    expect(vacio.get('ALFA')!.get('CA-009')).toBe(-1);
    // Delta solo documenta EN001 y EN004.
    expect([...v.get('DELTA')!.keys()].sort()).toEqual(['CA-001', 'CA-004']);
  });

  it('coincidencia: distancia por tema ponderada por el bloque y por declaración (Beta 68,29 %, Alfa 64,35 %, Gamma 31,08 %)', () => {
    // Peso de cada caso (C-204, motor 0.10.0): respaldos CA-001 {EN001,EN002}, CA-002 {EN002}, CA-003 {EN003} → ¾, ½, 1;
    // CA-004 {EN004,EN005}, CA-005 {EN006}, CA-006 {EN005,EN006} → ¾, ½, ½; CA-007 {EN007,EN008}, CA-008 y CA-009
    // {EN008,EN009} → ⅔, 5/12, 5/12 (EN008 respalda tres casos y EN009 dos). Pesos de tema: T01 2; T02 y T03 0,5.
    // Beta: distancias T01 (2,0,1), T02 (1,2,0), T03 (3,1,2) → T01 2,5/2,25 = 10/9, T02 1,75/1,75 = 1, T03 3,25/1,5 = 13/6.
    // D = (2·10/9 + 0,5·1 + 0,5·13/6) / 3 = 137/108; coincidencia = 100·(1 − D/4). Sin pesos era 7/6 (70,83 %).
    expect(comparacionDe(res, 'BETA').coincidencia).toBeCloseTo(100 * (1 - 137 / 108 / 4), 9);
    // Alfa: (1,3,1), (0,5,3,1,5), (1,3,0) → T01 13/9, T02 1,5, T03 23/18; D = 77/54 (sin pesos, 14,5/9: 59,72 %).
    expect(comparacionDe(res, 'ALFA').coincidencia).toBeCloseTo(100 * (1 - 77 / 54 / 4), 9);
    // Gamma: (3,1,4), (2,5,1,2), (4,0,3) → T01 3, T02 27/14, T03 47/18; D = 521/189 (sin pesos, 22,25/9: 38,19 %).
    expect(comparacionDe(res, 'GAMMA').coincidencia).toBeCloseTo(100 * (1 - 521 / 189 / 4), 9);
  });

  it('cobertura mínima: Delta no llega a tres casos en tres ejes y no recibe porcentaje', () => {
    expect(comparacionDe(res, 'DELTA')).toMatchObject({ apta: false, coincidencia: null, puestos: null, casosComunes: 2, ejesComparables: 0 });
    expect(comparacionDe(res, 'BETA')).toMatchObject({ apta: true, casosComunes: 9, ejesComparables: 3 });
  });

  it('contraste: euclídea por ejes y porcentaje de acuerdos; si el primero cambia, hay empate', () => {
    // Con los pesos por declaración (C-204, motor 0.10.0), Alfa pasa a ser la primera en los dos métodos de contraste:
    // euclídea por ejes 0,95 frente a 1,13 de Beta; acuerdos con peso 43/12 de 5,5 (65 %) frente a 19/6 (58 %).
    expect(comparacionDe(res, 'BETA').puestos).toEqual({ principal: 1, euclidea: 2, acuerdos: 2 });
    expect(comparacionDe(res, 'ALFA').puestos).toEqual({ principal: 2, euclidea: 1, acuerdos: 1 });
    expect(comparacionDe(res, 'GAMMA').puestos).toEqual({ principal: 3, euclidea: 3, acuerdos: 3 });
    expect(res.comparacion).toMatchObject({ empate: true, empatadas: ['ALFA', 'BETA'] });
  });

  it('criterio propio, coincidencias con la más lejana y puentes', () => {
    // Frente a Beta, la más cercana, te separas dos puntos o más en CA-007 (3) y en CA-001, CA-005 y CA-009 (2).
    expect(res.criterioPropio.map((x) => [x.casoId, x.distancia])).toEqual([['CA-007', 3], ['CA-001', 2], ['CA-005', 2], ['CA-009', 2]]);
    // Con Gamma, la más lejana, coincides (un punto o menos) en CA-002, CA-005 y CA-008.
    expect(res.coincidenciasLejanas).toEqual([
      { casoId: 'CA-002', candidaturaId: 'GAMMA' },
      { casoId: 'CA-005', candidaturaId: 'GAMMA' },
      { casoId: 'CA-008', candidaturaId: 'GAMMA' },
    ]);
    expect(res.puentes).toEqual([
      { temaId: 'T01', casos: ['CA-002'] },
      { temaId: 'T02', casos: ['CA-005'] },
      { temaId: 'T03', casos: ['CA-008'] },
    ]);
  });

  it('«Lo diría de otra forma» entre dos opciones vale su punto medio; «no lo tengo claro» no mueve la posición', () => {
    const r = calcular(
      entrada(
        registro([
          { tipo: 'libre', casoId: 'CA-001', casoVersion: 1, texto: 'Depende.', parecidaA: ['CA-001-a', 'CA-001-d'], propuestaIA: false },
          { tipo: 'opcion', casoId: 'CA-002', casoVersion: 1, opcionId: 'CA-002-d' },
          { tipo: 'no-claro', casoId: 'CA-003', casoVersion: 1 },
        ]),
      ),
      { remuestreos: 0 },
    );
    expect(r.ejes.find((e) => e.ejeId === 'D01')).toMatchObject({ valor: 1, respuestas: 2, noClaro: 1 });
  });

  it('el eje secundario de una opción aporta con su peso', () => {
    const r = calcular(entrada(registro(elegir(['CA-006-b', 'CA-007-d']))), { remuestreos: 0 });
    // D03: CA-006-b aporta −1 con peso 0,5 y CA-007-d aporta +2 con peso 1 → (−0,5 + 2) / 1,5 = 1.
    expect(r.ejes.find((e) => e.ejeId === 'D03')).toMatchObject({ valor: 1, respuestas: 2 });
  });
});

describe('motor: pruebas de control (F7)', () => {
  it('persona que no tiene nada claro: no recibe comparación', () => {
    const nada = casos.casos.map((k): Respuesta => ({ tipo: 'no-claro', casoId: k.id, casoVersion: 1 }));
    const r = calcular(entrada(registro(nada)));
    expect(r.comparacion).toBeNull();
    expect(r.sinComparacion).toBe('nada-claro');
    expect(r.ejes.every((e) => !e.informable)).toBe(true);
  });

  it('sin respuestas, o solo «saltar»: tampoco hay comparación', () => {
    expect(calcular(entrada(registro([]))).sinComparacion).toBe('sin-respuestas');
    expect(calcular(entrada(registro([{ tipo: 'saltar', casoId: 'CA-001', casoVersion: 1 }]))).sinComparacion).toBe('sin-respuestas');
  });

  it('autoafinidad: cada lista con cobertura sale primera con sus propias respuestas', () => {
    const v = valoresPorCaso(casos.casos, enunciados.enunciados, posiciones.posiciones, { canales: CANALES_DECLARADO, soloValidadas: false });
    for (const id of ['ALFA', 'BETA', 'GAMMA']) {
      const suyos = v.get(id)!;
      const respuestas: Respuesta[] = [];
      for (const k of casos.casos) {
        const valor = suyos.get(k.id);
        if (valor === undefined) continue;
        const mejor = [...k.opciones].sort((a, b) => Math.abs(a.valor.principal - valor) - Math.abs(b.valor.principal - valor) || a.id.localeCompare(b.id))[0]!;
        respuestas.push({ tipo: 'opcion', casoId: k.id, casoVersion: 1, opcionId: mejor.id });
      }
      const r = calcular(entrada(registro(respuestas)), { remuestreos: 0 });
      expect(comparacionDe(r, id).puestos?.principal, id).toBe(1);
    }
  });

  it('simetría: invertir las respuestas invierte el perfil y su intervalo', () => {
    const espejo = (k: Caso, id: string) => {
      const o = k.opciones.find((x) => x.id === id)!;
      return k.opciones.find(
        (x) =>
          x.valor.principal === -o.valor.principal &&
          (x.valor.secundario?.ejeId ?? '') === (o.valor.secundario?.ejeId ?? '') &&
          (x.valor.secundario?.valor ?? 0) === -(o.valor.secundario?.valor ?? 0) &&
          (x.valor.secundario?.peso ?? 0) === (o.valor.secundario?.peso ?? 0),
      );
    };
    const azar = generador(7);
    const simetricos = casos.casos.filter((k) => k.opciones.every((o) => espejo(k, o.id)));
    expect(simetricos.length).toBeGreaterThanOrEqual(8);
    for (let ronda = 0; ronda < 20; ronda += 1) {
      const ida = simetricos.map((k) => k.opciones[Math.floor(azar() * k.opciones.length)]!.id);
      const vuelta = ida.map((id) => espejo(simetricos.find((k) => id.startsWith(k.id))!, id)!.id);
      const a = calcular(entrada(registro(elegir(ida))), { remuestreos: 300 });
      const b = calcular(entrada(registro(elegir(vuelta))), { remuestreos: 300 });
      a.ejes.forEach((e, i) => {
        const f = b.ejes[i]!;
        if (e.valor === null) return expect(f.valor).toBeNull();
        expect(f.valor).toBeCloseTo(-e.valor, 12);
        expect(f.intervalo![0]).toBeCloseTo(-e.intervalo![1], 12);
        expect(f.intervalo![1]).toBeCloseTo(-e.intervalo![0], 12);
      });
    }
  });

  it('votante aleatorio: 100.000 perfiles, reparto de primeros puestos publicado en spec/metodo.md', { timeout: 120_000 }, () => {
    const informe = votanteAleatorio(100_000, 2026);
    expect(Object.values(informe).reduce((s, n) => s + n, 0)).toBe(100_000);
    // Determinista: con la misma semilla, el mismo reparto.
    expect(votanteAleatorio(2_000, 2026)).toEqual(votanteAleatorio(2_000, 2026));
    // Delta, sin cobertura, nunca sale primera.
    expect(informe.DELTA ?? 0).toBe(0);
  });
});

/** Reparto de primeros puestos (método principal) entre perfiles con respuestas al azar e importancias iguales. */
export function votanteAleatorio(perfiles: number, semilla: number): Record<string, number> {
  const azar = generador(semilla);
  const cuenta: Record<string, number> = {};
  for (let i = 0; i < perfiles; i += 1) {
    const respuestas = casos.casos.map((k): Respuesta => ({ tipo: 'opcion', casoId: k.id, casoVersion: 1, opcionId: k.opciones[Math.floor(azar() * k.opciones.length)]!.id }));
    const r = calcular(entrada(registro(respuestas)), { remuestreos: 0 });
    const primeras = r.comparacion!.candidaturas.filter((c) => c.puestos?.principal === 1).map((c) => c.candidaturaId);
    const clave = primeras.length === 1 ? primeras[0]! : 'empate';
    cuenta[clave] = (cuenta[clave] ?? 0) + 1;
  }
  return cuenta;
}

describe('motor: contrato, determinismo y opciones', () => {
  it('el resultado cumple el contrato y declara sus versiones', () => {
    const r = calcular(entrada(registroEjemplo));
    expect(EsquemaResultado.safeParse(r).success).toBe(true);
    expect(VERSION_CONTRATO_MOTOR).toBe(VERSION_CONTRATO);
    expect(r.meta.datosDeEjemplo).toBe(true);
  });

  it('es determinista: misma entrada y semilla, mismo resultado; otra semilla solo mueve los intervalos', () => {
    const a = calcular(entrada(registro(MANO)));
    expect(calcular(entrada(registro(MANO)))).toEqual(a);
    const b = calcular(entrada(registro(MANO)), { semilla: 1 });
    expect(b.ejes.map((e) => e.valor)).toEqual(a.ejes.map((e) => e.valor));
    expect(b.comparacion!.candidaturas.map((c) => c.coincidencia)).toEqual(a.comparacion!.candidaturas.map((c) => c.coincidencia));
  });

  it('el intervalo contiene la estimación y respeta la escala', () => {
    const r = calcular(entrada(registro(MANO)));
    for (const e of r.ejes.filter((x) => x.informable)) {
      expect(e.intervalo![0]).toBeLessThanOrEqual(e.valor! + 1e-9);
      expect(e.intervalo![1]).toBeGreaterThanOrEqual(e.valor! - 1e-9);
      expect(e.intervalo![0]).toBeGreaterThanOrEqual(-2);
      expect(e.intervalo![1]).toBeLessThanOrEqual(2);
    }
    for (const c of r.comparacion!.candidaturas.filter((x) => x.apta)) {
      expect(c.intervalo![0]).toBeGreaterThanOrEqual(0);
      expect(c.intervalo![1]).toBeLessThanOrEqual(100);
    }
  });

  it('lo votado usa solo el canal de votos: aquí nadie llega a la cobertura', () => {
    const r = calcular(entrada(registro(MANO)), { canales: CANALES_VOTADO });
    expect(r.sinComparacion).toBe('cobertura-insuficiente');
    expect(r.comparacion!.candidaturas.every((c) => !c.apta)).toBe(true);
  });

  it('solo validadas (lanzamiento, D-017): lo pendiente de validación no cuenta', () => {
    const r = calcular(entrada(registro(MANO)), { soloValidadas: true });
    expect(r.comparacion!.candidaturas.every((c) => !c.apta)).toBe(true);
  });

  it('una respuesta de una versión anterior del caso no cuenta', () => {
    const vieja: Respuesta[] = [{ tipo: 'opcion', casoId: 'CA-001', casoVersion: 9, opcionId: 'CA-001-a' }];
    expect(calcular(entrada(registro(vieja))).sinComparacion).toBe('sin-respuestas');
  });

  it('una respuesta con una opción que no existe no cuenta y no rompe el cálculo', () => {
    const r = calcular(entrada(registro([{ tipo: 'opcion', casoId: 'CA-001', casoVersion: 1, opcionId: 'CA-001-e' }])));
    expect(r.sinComparacion).toBe('sin-respuestas');
  });

  it('solo validadas: cuenta la validación del politólogo, no la del panel ni la del abogado', () => {
    const conRol = (rol: 'politologo' | 'panel' | 'abogado') => ({
      ...posiciones,
      posiciones: posiciones.posiciones.map((p) => ({ ...p, procedencia: { codificacion: 'ia' as const, validacion: { estado: 'validada' as const, rol, fecha: '2026-12-02' } } })),
    });
    const con = (rol: 'politologo' | 'panel' | 'abogado') =>
      calcular({ ejes, casos, registro: registro(MANO), candidaturas: { candidaturas, enunciados, posiciones: conRol(rol) } }, { soloValidadas: true, remuestreos: 0 });
    expect(con('politologo').comparacion!.candidaturas.some((x) => x.apta)).toBe(true);
    expect(con('panel').comparacion!.candidaturas.some((x) => x.apta)).toBe(false);
    expect(con('abogado').comparacion!.candidaturas.some((x) => x.apta)).toBe(false);
  });

  it('intercambio de etiquetas: cambiar el nombre de dos listas solo intercambia sus resultados (revisión de Codex del PR #14)', () => {
    const respuestas = elegir(['CA-001-a', 'CA-002-a', 'CA-003-c', 'CA-004-b', 'CA-005-d', 'CA-006-a', 'CA-007-b', 'CA-008-b', 'CA-009-b']);
    const cambio: Record<string, string> = { ALFA: 'GAMMA', GAMMA: 'ALFA' };
    const cambiadas = { ...posiciones, posiciones: posiciones.posiciones.map((p) => ({ ...p, candidaturaId: cambio[p.candidaturaId] ?? p.candidaturaId })) };
    const a = calcular(entrada(registro(respuestas)));
    const b = calcular({ ejes, casos, registro: registro(respuestas), candidaturas: { candidaturas, enunciados, posiciones: cambiadas } });
    for (const x of a.comparacion!.candidaturas) {
      const y = b.comparacion!.candidaturas.find((z) => z.candidaturaId === (cambio[x.candidaturaId] ?? x.candidaturaId))!;
      expect({ ...y, candidaturaId: x.candidaturaId }).toEqual(x);
    }
    expect(b.comparacion!.empate).toBe(a.comparacion!.empate);
    expect([...b.comparacion!.empatadas].map((id) => cambio[id] ?? id).sort()).toEqual(a.comparacion!.empatadas);
  });

  it('el orden en que se responde no cambia nada, tampoco los intervalos ni el empate', () => {
    const a = calcular(entrada(registro(MANO)));
    const b = calcular(entrada(registro([...MANO].reverse())));
    expect(b).toEqual(a);
  });

  it('dos listas idénticas empatadas reciben las mismas lecturas, se llamen como se llamen', () => {
    const gemela = (id: string) => ({
      candidaturas: { ...candidaturas, candidaturas: [...candidaturas.candidaturas, { ...candidaturas.candidaturas.find((x) => x.id === 'BETA')!, id, nombre: `Lista ${id}`, siglas: id }] },
      enunciados,
      posiciones: { ...posiciones, posiciones: [...posiciones.posiciones, ...posiciones.posiciones.filter((p) => p.candidaturaId === 'BETA').map((p) => ({ ...p, candidaturaId: id }))] },
    });
    for (const id of ['AAA', 'ZZZ']) {
      const r = calcular({ ejes, casos, registro: registro(MANO), candidaturas: gemela(id) }, { remuestreos: 0 });
      const deBeta = r.criterioPropio.filter((x) => x.candidaturaId === 'BETA').map((x) => x.casoId);
      const deGemela = r.criterioPropio.filter((x) => x.candidaturaId === id).map((x) => x.casoId);
      expect(deGemela).toEqual(deBeta);
      expect(deBeta.length).toBeGreaterThan(0);
    }
  });

  it('el contexto personal no mueve nada', () => {
    const con = calcular(entrada({ ...registro(MANO), situaciones: ['turnos-noche'] }));
    const sin = calcular(entrada({ ...registro(MANO), situaciones: [] }));
    expect(con).toEqual(sin);
  });

  it('data/ejemplo/resultado.json está al día (npm run ejemplo)', () => {
    const actual = fs.readFileSync(fileURLToPath(new URL('../../data/ejemplo/resultado.json', import.meta.url)), 'utf8');
    expect(actual).toBe(resultadoDeEjemplo());
  });
});

describe('motor: correcciones de método de la auditoría X-106 (C-210)', () => {
  const declarado = (enunciadosUsados: typeof enunciados.enunciados, posicionesUsadas: typeof posiciones.posiciones) =>
    valoresPorCaso(casos.casos, enunciadosUsados, posicionesUsadas, { canales: CANALES_DECLARADO, soloValidadas: false });
  const descartar = (...ids: string[]) => enunciados.enunciados.map((e) => (ids.includes(e.id) ? { ...e, aptoProyeccion: false } : e));

  it('un enunciado que el método descarta no sirve de ancla; el apto sigue contando (CC-001)', () => {
    // CA-004 ancla EN004 (dirección −1) y EN005 (+1). Gamma: −1 en EN004 y 2 en EN005.
    expect(declarado(descartar('EN004'), posiciones.posiciones).get('GAMMA')!.get('CA-004')).toBe(2);
    expect(declarado(descartar('EN005'), posiciones.posiciones).get('GAMMA')!.get('CA-004')).toBe(1);
    // Delta solo documenta EN001 y EN004: sin EN004, CA-004 no le aporta ningún caso.
    expect(declarado(descartar('EN004'), posiciones.posiciones).get('DELTA')!.has('CA-004')).toBe(false);
    // Marcarlo explícitamente apto es lo mismo que no marcarlo.
    const aptos = enunciados.enunciados.map((e) => ({ ...e, aptoProyeccion: true }));
    expect(declarado(aptos, posiciones.posiciones)).toEqual(declarado(enunciados.enunciados, posiciones.posiciones));
  });

  it('la regla de aptitud no depende de las etiquetas: intercambiar dos listas intercambia sus valores', () => {
    const cambiar = (id: string) => (id === 'ALFA' ? 'GAMMA' : id === 'GAMMA' ? 'ALFA' : id);
    const cambiadas = posiciones.posiciones.map((p) => ({ ...p, candidaturaId: cambiar(p.candidaturaId) }));
    const original = declarado(descartar('EN004', 'EN008'), posiciones.posiciones);
    const intercambio = declarado(descartar('EN004', 'EN008'), cambiadas);
    expect(intercambio.get('ALFA')).toEqual(original.get('GAMMA'));
    expect(intercambio.get('GAMMA')).toEqual(original.get('ALFA'));
  });

  it('una postura sostenida solo por votos no cuenta como declarada, con cualquier signo', () => {
    const cita = { fuenteId: 'F-0004' };
    const procedencia = posiciones.posiciones[0]!.procedencia;
    for (const valor of [-1, 1]) {
      // Épsilon no tiene ninguna otra posición: solo un voto histórico sobre EN001 (CA-001).
      const voto = { candidaturaId: 'EPSILON', enunciadoId: 'EN001', canal: 'votos' as const, legislatura: 'XV', valor, margen: 1, confianza: 'media' as const, cita, procedencia };
      const conVoto = [...posiciones.posiciones, voto];
      expect(declarado(enunciados.enunciados, conVoto).has('EPSILON')).toBe(false);
      const votado = valoresPorCaso(casos.casos, enunciados.enunciados, conVoto, { canales: CANALES_VOTADO, soloValidadas: false });
      // EN001 tiene dirección −1 en D01.
      expect(votado.get('EPSILON')!.get('CA-001')).toBe(-valor);
    }
  });

  it('el voto histórico se distingue del de la legislatura en curso; una celda vacía no aporta nada', () => {
    const cita = { fuenteId: 'F-0004' };
    const procedencia = posiciones.posiciones[0]!.procedencia;
    const historico = { candidaturaId: 'EPSILON', enunciadoId: 'EN001', canal: 'votos' as const, legislatura: 'XV', valor: 1, margen: 1, confianza: 'media' as const, cita, procedencia };
    const vacia = { candidaturaId: 'EPSILON', enunciadoId: 'EN002', canal: 'votos' as const, legislatura: 'XVI', valor: null, margen: null, confianza: 'sin-evidencia' as const, procedencia };
    const conVotos = [...posiciones.posiciones, historico, vacia];
    const opciones = (legislaturas?: string[]) => ({ canales: CANALES_VOTADO, soloValidadas: false, ...(legislaturas ? { legislaturas } : {}) });
    expect(valoresPorCaso(casos.casos, enunciados.enunciados, conVotos, opciones()).get('EPSILON')!.get('CA-001')).toBe(-1);
    expect(valoresPorCaso(casos.casos, enunciados.enunciados, conVotos, opciones(['XVI'])).has('EPSILON')).toBe(false);
    // El voto de ejemplo de Beta es de la XVI: sigue contando al pedir solo la legislatura en curso.
    expect(valoresPorCaso(casos.casos, enunciados.enunciados, conVotos, opciones(['XVI'])).get('BETA')!.has('CA-004')).toBe(true);
    expect(valoresPorCaso(casos.casos, enunciados.enunciados, conVotos, opciones(['XV'])).has('BETA')).toBe(false);
  });
  it('votos sucesivos: cuenta el de la legislatura más reciente, sea cual sea el orden de las filas', () => {
    expect([numeroRomano('IX'), numeroRomano('XIV'), numeroRomano('XV'), numeroRomano('XVI'), numeroRomano(undefined)]).toEqual([9, 14, 15, 16, 0]);
    const original = posiciones.posiciones.find((p) => p.candidaturaId === 'BETA' && p.enunciadoId === 'EN004' && p.canal === 'votos')!;
    const otras = posiciones.posiciones.filter((p) => p !== original);
    const xv = { ...original, legislatura: 'XV', valor: 1 };
    const xvi = { ...original, legislatura: 'XVI', valor: -1 };
    const opciones = { canales: CANALES_VOTADO, soloValidadas: false, legislaturas: ['XV', 'XVI'] };
    const soloXvi = valoresPorCaso(casos.casos, enunciados.enunciados, [...otras, xvi], opciones).get('BETA')!.get('CA-004');
    expect(soloXvi).toBeDefined();
    for (const orden of [[xv, xvi], [xvi, xv]]) {
      expect(valoresPorCaso(casos.casos, enunciados.enunciados, [...otras, ...orden], opciones).get('BETA')!.get('CA-004')).toBe(soloXvi);
    }
    // Pidiendo solo la XV, cuenta el voto de la XV, que tiene el signo contrario.
    expect(valoresPorCaso(casos.casos, enunciados.enunciados, [...otras, xvi, xv], { ...opciones, legislaturas: ['XV'] }).get('BETA')!.get('CA-004')).toBe(-soloXvi!);
  });

  it('una abstención en la legislatura más reciente deja la postura desconocida y no hereda el voto anterior', () => {
    const original = posiciones.posiciones.find((p) => p.candidaturaId === 'BETA' && p.enunciadoId === 'EN004' && p.canal === 'votos')!;
    const otras = posiciones.posiciones.filter((p) => p !== original);
    const xv = { ...original, legislatura: 'XV', valor: 1 };
    const abstencion = { ...original, legislatura: 'XVI', valor: null, margen: null, confianza: 'sin-evidencia' as const };
    const valor = (filas: typeof posiciones.posiciones, legislaturas: string[]) =>
      valoresPorCaso(casos.casos, enunciados.enunciados, filas, { canales: CANALES_VOTADO, soloValidadas: false, legislaturas }).get('BETA')?.get('CA-004');
    for (const orden of [[xv, abstencion], [abstencion, xv]]) {
      const filas = [...otras, ...orden];
      expect(valor(filas, ['XVI'])).toBeUndefined();
      expect(valor(filas, ['XV', 'XVI'])).toBeUndefined();
      expect(valor(filas, ['XV'])).toBeDefined();
    }
  });

  it('el motor no compara con evidencias de otro contrato (paquete anterior a C-210)', () => {
    expect(contratoCompatible(VERSION_CONTRATO_MOTOR)).toBe(true);
    expect(contratoCompatible('0.3.7')).toBe(true);
    expect(contratoCompatible('0.2.0')).toBe(false);
    expect(contratoCompatible('1.3.0')).toBe(false);
    expect(contratoCompatible('1.4.0', '1.3.0')).toBe(true);
    for (const viejo of ['posiciones', 'enunciados', 'candidaturas'] as const) {
      const archivo = { ...datos[viejo], meta: { ...datos[viejo].meta, contrato: '0.2.0' } };
      const r = registro(MANO);
      expect(() => calcular({ ...entrada(r), candidaturas: { ...datos, [viejo]: archivo } }, { remuestreos: 0 })).toThrow(/otro contrato/);
    }
    // Sin candidaturas (la web sin comparación), el motor sigue calculando la posición de la persona.
    expect(calcular({ ejes, casos, registro: registro(MANO) }, { remuestreos: 0 }).comparacion).toBeNull();
  });
});

describe('motor: casos con respaldo distinto (CC-002, C-204)', () => {
  it('con mapa de respaldos, un caso ausente no tiene respaldo; sin mapa, cada caso es el suyo (revisión de Codex del #95)', () => {
    const persona = new Map<string, { valor: number; temaId: string; ejeId: string }>();
    const suyos = new Map<string, number>();
    for (const eje of ['E1', 'E2', 'E3'])
      for (let k = 1; k <= 3; k += 1) {
        persona.set(`${eje}-${k}`, { valor: 0.5, temaId: `T-${eje}`, ejeId: eje });
        suyos.set(`${eje}-${k}`, 0);
      }
    const args = [persona, new Map([['A', suyos]]), ['A'], new Map<string, string>(), new Map<string, number>(), { semilla: 1, remuestreos: 0, nivel: 0.9 }] as const;
    expect(comparar(...args).candidaturas[0]!.apta).toBe(true);
    const vacio = comparar(...args, new Map([['A', new Map<string, readonly string[]>()]])).candidaturas[0]!;
    expect(vacio.apta).toBe(false);
    expect(vacio.ejesComparables).toBe(0);
    expect(vacio.casosComunes).toBe(9);
    expect(comparar(...args, new Map()).candidaturas[0]!.apta).toBe(false);
  });

  it('emparejamiento: {a,b,c},{d},{d} da dos; {a,b},{a},{c} da tres', () => {
    expect(casosConRespaldoDistinto([['a', 'b', 'c'], ['d'], ['d']])).toBe(2);
    expect(casosConRespaldoDistinto([['a', 'b'], ['a'], ['c']])).toBe(3);
    expect(casosConRespaldoDistinto([])).toBe(0);
    expect(casosConRespaldoDistinto([[], ['a']])).toBe(1);
  });

  it('el emparejamiento no depende del orden de los casos ni de los nombres de los enunciados', () => {
    const azar = generador(7);
    for (let k = 0; k < 300; k += 1) {
      const casosAzar = Array.from({ length: 1 + Math.floor(azar() * 6) }, () =>
        [...new Set(Array.from({ length: Math.floor(azar() * 4) }, () => 'e' + Math.floor(azar() * 5)))],
      );
      const base = casosConRespaldoDistinto(casosAzar);
      const invertido = casosConRespaldoDistinto([...casosAzar].reverse().map((r) => [...r].reverse()));
      const renombrado = casosConRespaldoDistinto(casosAzar.map((r) => r.map((e) => 'z' + (9 - Number(e.slice(1))))));
      expect(invertido).toBe(base);
      expect(renombrado).toBe(base);
      // Nunca más casos que enunciados distintos, ni más que casos.
      expect(base).toBeLessThanOrEqual(Math.min(casosAzar.length, new Set(casosAzar.flat()).size));
    }
  });

  it('coincide con la búsqueda exhaustiva y cuenta {x},{x},{y},{z} como tres (revisión independiente del #95)', () => {
    expect(casosConRespaldoDistinto([['x'], ['x'], ['y'], ['z']])).toBe(3);
    // Fuerza bruta: el mayor número de casos con un enunciado distinto cada uno.
    const exhaustiva = (listas: string[][], i = 0, usados = new Set<string>()): number => {
      if (i === listas.length) return 0;
      let mejor = exhaustiva(listas, i + 1, usados);
      for (const e of listas[i]!) if (!usados.has(e)) mejor = Math.max(mejor, 1 + exhaustiva(listas, i + 1, new Set([...usados, e])));
      return mejor;
    };
    const azar = generador(11);
    for (let k = 0; k < 500; k += 1) {
      const listas = Array.from({ length: 1 + Math.floor(azar() * 6) }, () =>
        [...new Set(Array.from({ length: Math.floor(azar() * 4) }, () => 'e' + Math.floor(azar() * 5)))],
      );
      expect(casosConRespaldoDistinto(listas)).toBe(exhaustiva(listas));
    }
  });

  it('respaldos: los enunciados con posición admitida que forman cada valor', () => {
    const r = respaldosPorCaso(casos.casos, enunciados.enunciados, posiciones.posiciones, { canales: CANALES_DECLARADO, soloValidadas: false });
    expect(r.get('BETA')!.get('CA-008')).toEqual(['EN008', 'EN009']);
    expect(r.get('DELTA')!.get('CA-001')).toEqual(['EN001']);
  });

  it('una sola declaración no da cobertura a varias escenas: sin EN009, Alfa se queda sin porcentaje', () => {
    // Con EN008 solo, D03 de Alfa respalda CA-007 (EN007 o EN008), CA-008 y CA-009 (EN008): dos casos distintos.
    const sinEn009 = posiciones.posiciones.map((p) =>
      p.candidaturaId === 'ALFA' && p.enunciadoId === 'EN009' ? { ...p, valor: null, margen: null, confianza: 'sin-evidencia' as const } : p,
    );
    const res = calcular({ ...entrada(registro(MANO)), candidaturas: { ...datos, posiciones: { ...posiciones, posiciones: sinEn009 } } }, { remuestreos: 0 });
    expect(comparacionDe(res, 'ALFA')).toMatchObject({ apta: false, coincidencia: null, casosComunes: 9, ejesComparables: 2 });
    // Las demás conservan su cobertura y su porcentaje: la regla mira a cada lista por separado (los puestos sí cambian).
    const antes = calcular(entrada(registro(MANO)), { remuestreos: 0 });
    for (const id of ['BETA', 'GAMMA', 'DELTA']) expect({ ...comparacionDe(res, id), puestos: null }).toEqual({ ...comparacionDe(antes, id), puestos: null });
    expect(comparacionDe(antes, 'ALFA')).toMatchObject({ apta: true, ejesComparables: 3 });
  });

  describe('desglose de cobertura por eje (CC-006)', () => {
    const sinEn009 = posiciones.posiciones.map((p) =>
      p.candidaturaId === 'ALFA' && p.enunciadoId === 'EN009' ? { ...p, valor: null, margen: null, confianza: 'sin-evidencia' as const } : p,
    );
    const conHueco = (r: Respuesta[]) => calcular({ ...entrada(registro(r)), candidaturas: { ...datos, posiciones: { ...posiciones, posiciones: sinEn009 } } }, { remuestreos: 0 });
    const comparables = ejes.ejes.filter((e) => e.uso === 'comparable').map((e) => e.id);

    it('dice qué eje no llega: tres casos en común en D03 y solo dos con respaldo distinto', () => {
      const alfa = comparacionDe(conHueco(MANO), 'ALFA');
      expect(alfa.coberturaPorEje).toEqual([
        { ejeId: 'D01', casos: 3, conRespaldo: 3 },
        { ejeId: 'D02', casos: 3, conRespaldo: 3 },
        { ejeId: 'D03', casos: 3, conRespaldo: 2 },
      ]);
    });

    it('lista todos los ejes comparables en el orden del mapa, con ceros, y cuadra con los totales', () => {
      const res = conHueco(MANO);
      for (const c of res.comparacion!.candidaturas) {
        expect(c.coberturaPorEje!.map((e) => e.ejeId)).toEqual(comparables);
        expect(c.coberturaPorEje!.reduce((s, e) => s + e.casos, 0)).toBe(c.casosComunes);
        expect(c.coberturaPorEje!.filter((e) => e.conRespaldo >= 3).length).toBe(c.ejesComparables);
        for (const e of c.coberturaPorEje!) expect(e.conRespaldo).toBeLessThanOrEqual(e.casos);
      }
      // Delta solo documenta EN001 y EN004: dos casos en común y un eje a cero.
      const delta = comparacionDe(res, 'DELTA');
      expect(delta.casosComunes).toBe(2);
      expect(delta.coberturaPorEje!.some((e) => e.casos === 0 && e.conRespaldo === 0)).toBe(true);
    });

    it('una respuesta que falta no cuenta en su eje', () => {
      const alfa = comparacionDe(conHueco(MANO.filter((r) => r.casoId !== 'CA-009')), 'ALFA');
      expect(alfa.coberturaPorEje!.find((e) => e.ejeId === 'D03')).toEqual({ ejeId: 'D03', casos: 2, conRespaldo: 2 });
      expect(alfa.casosComunes).toBe(8);
    });

    it('no depende de las siglas: cambiar el nombre de dos listas intercambia sus desgloses', () => {
      const cambio = (id: string) => (id === 'ALFA' ? 'GAMMA' : id === 'GAMMA' ? 'ALFA' : id);
      const cambiadas = sinEn009.map((p) => ({ ...p, candidaturaId: cambio(p.candidaturaId) }));
      const res = calcular({ ...entrada(registro(MANO)), candidaturas: { ...datos, posiciones: { ...posiciones, posiciones: cambiadas } } }, { remuestreos: 0 });
      const original = conHueco(MANO);
      expect(comparacionDe(res, 'GAMMA').coberturaPorEje).toEqual(comparacionDe(original, 'ALFA').coberturaPorEje);
      expect(comparacionDe(res, 'ALFA').coberturaPorEje).toEqual(comparacionDe(original, 'GAMMA').coberturaPorEje);
    });

    it('sigue el orden del archivo de ejes, no el alfabético, y un eje repetido no cuenta dos veces', () => {
      const alReves = { ...ejes, ejes: [...ejes.ejes].reverse() };
      const res = calcular({ ...entrada(registro(MANO)), ejes: alReves }, { remuestreos: 0 });
      expect(comparacionDe(res, 'ALFA').coberturaPorEje!.map((e) => e.ejeId)).toEqual([...comparables].reverse());
      const repetido = { ...ejes, ejes: [...ejes.ejes, ejes.ejes.find((e) => e.id === 'D01')!] };
      const seis = calcular({ ...entrada(registro(MANO.slice(0, 6))), ejes: repetido }, { remuestreos: 0 });
      expect(comparacionDe(seis, 'ALFA')).toMatchObject({ apta: false, ejesComparables: 2 });
      expect(comparacionDe(seis, 'ALFA').coberturaPorEje!.map((e) => e.ejeId)).toEqual(comparables);
    });

    it('el ejemplo de CC-006: la misma cita en EN008 y EN009 de Alfa, también con los polos invertidos', () => {
      const frase = 'Ampliaremos el horario de la biblioteca municipal.';
      const lista = posiciones.posiciones.map((p) =>
        p.candidaturaId === 'ALFA' && (p.enunciadoId === 'EN008' || p.enunciadoId === 'EN009') ? { ...p, cita: { ...p.cita!, cita: frase } } : p,
      );
      const con = (r: Respuesta[], e = enunciados, l = lista) =>
        comparacionDe(calcular({ ...entrada(registro(r)), candidaturas: { ...datos, enunciados: e, posiciones: { ...posiciones, posiciones: l } } }, { remuestreos: 0 }), 'ALFA');
      const directo = con(MANO);
      expect(directo.coberturaPorEje!.find((e) => e.ejeId === 'D03')).toEqual({ ejeId: 'D03', casos: 3, conRespaldo: 2 });
      expect(con(MANO.filter((r) => r.casoId !== 'CA-009')).coberturaPorEje!.find((e) => e.ejeId === 'D03')).toEqual({ ejeId: 'D03', casos: 2, conRespaldo: 2 });
      const inv = { ...enunciados, enunciados: enunciados.enunciados.map((e) => ({ ...e, direccion: (-e.direccion) as typeof e.direccion })) };
      const invertido = con(MANO, inv, lista.map((p) => ({ ...p, valor: p.valor === null ? null : -p.valor })));
      expect(invertido.coberturaPorEje).toEqual(directo.coberturaPorEje);
    });

    it('contrato: un resultado sin el desglose sigue validando y el desglose no admite más que recuentos', () => {
      const res = calcular(entrada(registro(MANO)), { remuestreos: 0 });
      const completo = EsquemaResultado.parse(res);
      const cambiar = (f: (c: Record<string, unknown>) => Record<string, unknown>) => ({
        ...completo,
        comparacion: { ...completo.comparacion!, candidaturas: completo.comparacion!.candidaturas.map((c) => f({ ...c })) },
      });
      const sin = cambiar((c) => { delete c.coberturaPorEje; return c; });
      expect(EsquemaResultado.safeParse(sin).success).toBe(true);
      const fila = { ejeId: 'D01', casos: 1, conRespaldo: 1 };
      for (const mala of [{ ...fila, fuenteId: 'F-0001' }, { ...fila, casos: -1 }, { ...fila, conRespaldo: null }]) {
        expect(EsquemaResultado.safeParse(cambiar((c) => ({ ...c, coberturaPorEje: [mala] }))).success).toBe(false);
      }
    });

    it('en `comparar`, un eje con casos que falte en la lista va al final y el desglose sigue sumando', () => {
      const persona = new Map([
        ['CA-004', { valor: 1, temaId: 'T02', ejeId: 'D02' }],
        ['CA-001', { valor: -1, temaId: 'T01', ejeId: 'D01' }],
      ]);
      const valores = new Map([['ALFA', new Map([['CA-001', 0], ['CA-004', 0]])]]);
      const c = comparar(persona, valores, ['ALFA'], new Map([['T01', 'B01'], ['T02', 'B02']]), new Map(), { semilla: 1, remuestreos: 0, nivel: 0.9 }, undefined, ['D03', 'D02']);
      expect(c.candidaturas[0]!.coberturaPorEje).toEqual([
        { ejeId: 'D03', casos: 0, conRespaldo: 0 },
        { ejeId: 'D02', casos: 1, conRespaldo: 1 },
        { ejeId: 'D01', casos: 1, conRespaldo: 1 },
      ]);
    });

    it('sin la lista de ejes, `comparar` da solo los ejes con casos en común, por identificador', () => {
      const persona = new Map([
        ['CA-004', { valor: 1, temaId: 'T02', ejeId: 'D02' }],
        ['CA-001', { valor: -1, temaId: 'T01', ejeId: 'D01' }],
      ]);
      const valores = new Map([['ALFA', new Map([['CA-001', 0], ['CA-004', 0]])]]);
      const c = comparar(persona, valores, ['ALFA'], new Map([['T01', 'B01'], ['T02', 'B02']]), new Map(), { semilla: 1, remuestreos: 0, nivel: 0.9 });
      expect(c.candidaturas[0]!.coberturaPorEje).toEqual([
        { ejeId: 'D01', casos: 1, conRespaldo: 1 },
        { ejeId: 'D02', casos: 1, conRespaldo: 1 },
      ]);
    });
  });

  describe('identidad de declaraciones (C-204): la misma cita de la misma fuente bajo dos enunciados', () => {
    const op = { canales: CANALES_DECLARADO, soloValidadas: false };
    const conCita = (lista: typeof posiciones.posiciones, cambios: Record<string, { fuenteId?: string; cita: string; valor?: number }>, candidatura: string) =>
      lista.map((p) => {
        const c = p.candidaturaId === candidatura ? cambios[p.enunciadoId] : undefined;
        return c ? { ...p, valor: c.valor ?? p.valor, cita: { ...p.cita!, fuenteId: c.fuenteId ?? p.cita!.fuenteId, cita: c.cita } } : p;
      });
    const frase = 'Ampliaremos el horario de la biblioteca municipal.';

    it('cuenta como un solo respaldo aunque cambien los espacios: Alfa se queda sin porcentaje, como sin EN009', () => {
      const lista = conCita(posiciones.posiciones, { EN008: { cita: frase }, EN009: { cita: `  ${frase.replace(' ', '   ')}\n` } }, 'ALFA');
      const r = respaldosPorCaso(casos.casos, enunciados.enunciados, lista, op).get('ALFA')!;
      expect([r.get('CA-008'), r.get('CA-009')]).toEqual([['EN008'], ['EN008']]);
      const res = calcular({ ...entrada(registro(MANO)), candidaturas: { ...datos, posiciones: { ...posiciones, posiciones: lista } } }, { remuestreos: 0 });
      expect(comparacionDe(res, 'ALFA')).toMatchObject({ apta: false, coincidencia: null, casosComunes: 9, ejesComparables: 2 });
      // Los valores no cambian si las dos codificaciones coinciden.
      expect(valoresPorCaso(casos.casos, enunciados.enunciados, lista, op).get('ALFA')).toEqual(valoresPorCaso(casos.casos, enunciados.enunciados, posiciones.posiciones, op).get('ALFA'));
    });

    it('también si solo cambia la puntuación del final (motor 0.7.0), pero no la de dentro', () => {
      const sinPunto = frase.slice(0, -1);
      for (const otra of [sinPunto, `${sinPunto}…»`, `${frase} `]) {
        const lista = conCita(posiciones.posiciones, { EN008: { cita: frase }, EN009: { cita: otra } }, 'ALFA');
        expect(respaldosPorCaso(casos.casos, enunciados.enunciados, lista, op).get('ALFA')!.get('CA-009')).toEqual(['EN008']);
      }
      const dentro = conCita(posiciones.posiciones, { EN008: { cita: frase }, EN009: { cita: frase.replace(' de la', ', de la') } }, 'ALFA');
      expect(respaldosPorCaso(casos.casos, enunciados.enunciados, dentro, op).get('ALFA')!.get('CA-008')).toEqual(['EN008', 'EN009']);
      // Solo puntuación: queda sin texto, su propia declaración, como una posición sin cita.
      const vacia = conCita(posiciones.posiciones, { EN008: { cita: '…' }, EN009: { cita: '.' } }, 'ALFA');
      expect(respaldosPorCaso(casos.casos, enunciados.enunciados, vacia, op).get('ALFA')!.get('CA-008')).toEqual(['EN008', 'EN009']);
    });

    it('el mismo texto en otra fuente, o sin texto de cita, son declaraciones distintas', () => {
      const otraFuente = conCita(posiciones.posiciones, { EN008: { cita: frase }, EN009: { cita: frase, fuenteId: 'F-0002' } }, 'ALFA');
      const res = calcular({ ...entrada(registro(MANO)), candidaturas: { ...datos, posiciones: { ...posiciones, posiciones: otraFuente } } }, { remuestreos: 0 });
      expect(comparacionDe(res, 'ALFA')).toMatchObject({ apta: true, ejesComparables: 3 });
      expect(respaldosPorCaso(casos.casos, enunciados.enunciados, posiciones.posiciones, op).get('ALFA')!.get('CA-008')).toEqual(['EN008', 'EN009']);
    });

    it('la misma cita en dos fuentes del mismo documento es una declaración (motor 0.8.0); sin el campo, dos', () => {
      const lista = conCita(posiciones.posiciones, { EN008: { cita: frase }, EN009: { cita: frase, fuenteId: 'F-0002' } }, 'ALFA');
      const mismoDocumento = { ...fuentes, fuentes: fuentes.fuentes.map((f) => (f.id === 'F-0002' ? { ...f, documento: 'F-0001' } : f)) };
      expect(comprobarIntegridad({ fuentes: mismoDocumento })).toEqual([]);
      const documentoDe = documentosDeFuentes(mismoDocumento.fuentes);
      expect(respaldosPorCaso(casos.casos, enunciados.enunciados, lista, { ...op, documentoDe }).get('ALFA')!.get('CA-008')).toEqual(['EN008']);
      expect(respaldosPorCaso(casos.casos, enunciados.enunciados, lista, { ...op, documentoDe: documentosDeFuentes(fuentes.fuentes) }).get('ALFA')!.get('CA-008')).toEqual(['EN008', 'EN009']);
      // Por calcular: con las fuentes, igual que si las dos citas fueran de la misma fuente; sin ellas, como dos fuentes.
      const misma = conCita(posiciones.posiciones, { EN008: { cita: frase }, EN009: { cita: frase } }, 'ALFA');
      const con = (pos: typeof lista, f?: typeof fuentes) =>
        comparacionDe(calcular({ ...entrada(registro(MANO)), candidaturas: { ...datos, posiciones: { ...posiciones, posiciones: pos }, ...(f ? { fuentes: f } : {}) } }, { remuestreos: 0 }), 'ALFA');
      expect(con(lista, mismoDocumento)).toEqual(con(misma));
      expect(con(lista)).toEqual(con(lista, fuentes));
      expect(con(lista)).not.toEqual(con(misma));
    });

    it('el documento de una fuente existe, no es ella misma y no remite a otro', () => {
      const con = (cambios: Record<string, string>) => ({ ...fuentes, fuentes: fuentes.fuentes.map((f) => (cambios[f.id] ? { ...f, documento: cambios[f.id] } : f)) });
      expect(comprobarIntegridad({ fuentes: con({ 'F-0002': 'F-9999' }) }).join()).toMatch(/no existe el documento F-9999/);
      expect(comprobarIntegridad({ fuentes: con({ 'F-0002': 'F-0002' }) }).join()).toMatch(/ella misma/);
      expect(comprobarIntegridad({ fuentes: con({ 'F-0002': 'F-0001', 'F-0001': 'F-0003' }) }).join()).toMatch(/remite a su vez/);
    });

    it('la misma cita en otra candidatura es otra declaración: no cambia los respaldos de Alfa (revisión independiente)', () => {
      // En Beta, EN007 (id menor) y EN009 citan el mismo texto y la misma fuente que EN008 y EN009 de Alfa.
      const comun = { fuenteId: 'F-0001', cita: frase };
      const lista = conCita(conCita(posiciones.posiciones, { EN008: comun, EN009: comun }, 'ALFA'), { EN007: comun, EN009: comun }, 'BETA');
      const r = respaldosPorCaso(casos.casos, enunciados.enunciados, lista, op);
      expect([r.get('ALFA')!.get('CA-007'), r.get('ALFA')!.get('CA-008')]).toEqual([['EN007', 'EN008'], ['EN008']]);
      expect(r.get('BETA')!.get('CA-008')).toEqual(['EN007', 'EN008']);
    });

    it('dentro de un caso, una declaración pesa una vez: media de sus anclas y luego media de declaraciones', () => {
      const tres = { ...casos, casos: casos.casos.map((c) => (c.id === 'CA-008' ? { ...c, anclas: ['EN007', 'EN008', 'EN009'] } : c)) };
      // Beta: EN007 aporta (−1)·(−1) = 1; EN008 y EN009, la misma cita codificada +1 y −1.
      const lista = conCita(posiciones.posiciones, { EN008: { cita: frase }, EN009: { cita: frase, valor: -1 } }, 'BETA');
      const v = valoresPorCaso(tres.casos, enunciados.enunciados, lista, op).get('BETA')!.get('CA-008')!;
      expect(v).toBeCloseTo((1 + (1 - 1) / 2) / 2, 12);
      expect(respaldosPorCaso(tres.casos, enunciados.enunciados, lista, op).get('BETA')!.get('CA-008')).toEqual(['EN007', 'EN008']);
      // No depende del orden de las posiciones ni de las anclas.
      const alReves = { ...tres, casos: tres.casos.map((c) => ({ ...c, anclas: [...c.anclas].reverse() })) };
      expect(valoresPorCaso(alReves.casos, enunciados.enunciados, [...lista].reverse(), op).get('BETA')!.get('CA-008')).toBeCloseTo(v, 12);
      expect(respaldosPorCaso(alReves.casos, enunciados.enunciados, [...lista].reverse(), op).get('BETA')!.get('CA-008')).toEqual(['EN007', 'EN008']);
    });

    it('un ancla repetida no cambia el valor del caso y la integridad la rechaza (revisión de Codex del #102)', () => {
      const tres = { ...casos, casos: casos.casos.map((c) => (c.id === 'CA-008' ? { ...c, anclas: ['EN007', 'EN008', 'EN009'] } : c)) };
      const lista = conCita(posiciones.posiciones, { EN008: { cita: frase }, EN009: { cita: frase, valor: -1 } }, 'BETA');
      const v = valoresPorCaso(tres.casos, enunciados.enunciados, lista, op).get('BETA')!.get('CA-008')!;
      for (const repetida of ['EN007', 'EN008', 'EN009']) {
        const conRepetida = tres.casos.map((c) => (c.id === 'CA-008' ? { ...c, anclas: [...c.anclas, repetida] } : c));
        expect(valoresPorCaso(conRepetida, enunciados.enunciados, lista, op).get('BETA')!.get('CA-008')).toBeCloseTo(v, 12);
        expect(comprobarIntegridad({ casos: { ...casos, casos: conRepetida } })).toContain('Caso CA-008: un ancla repetida');
      }
      expect(comprobarIntegridad({ casos: tres })).not.toContain('Caso CA-008: un ancla repetida');
    });

    it('intercambio de etiquetas: invertir direcciones y valores conserva respaldos y cobertura', () => {
      const lista = conCita(posiciones.posiciones, { EN008: { cita: frase }, EN009: { cita: frase } }, 'ALFA');
      const inv = { ...enunciados, enunciados: enunciados.enunciados.map((e) => ({ ...e, direccion: (-e.direccion) as typeof e.direccion })) };
      const a = respaldosPorCaso(casos.casos, enunciados.enunciados, lista, op).get('ALFA');
      const b = respaldosPorCaso(casos.casos, inv.enunciados, lista.map((p) => ({ ...p, valor: p.valor === null ? null : -p.valor })), op).get('ALFA');
      expect(b).toEqual(a);
    });
  });

  describe('paráfrasis (C-204, motor 0.9.0): la misma declaración con citas distintas', () => {
    const op = { canales: CANALES_DECLARADO, soloValidadas: false };
    const conDeclaracion = (lista: typeof posiciones.posiciones, cambios: Record<string, { declaracion?: string; cita?: string; valor?: number }>, candidatura: string) =>
      lista.map((p) => {
        const c = p.candidaturaId === candidatura ? cambios[p.enunciadoId] : undefined;
        if (!c) return p;
        return {
          ...p,
          valor: c.valor ?? p.valor,
          ...(c.declaracion ? { declaracion: c.declaracion } : {}),
          ...(c.cita ? { cita: { ...p.cita!, cita: c.cita } } : {}),
        };
      });
    const res = (lista: typeof posiciones.posiciones) =>
      comparacionDe(calcular({ ...entrada(registro(MANO)), candidaturas: { ...datos, posiciones: { ...posiciones, posiciones: lista } } }, { remuestreos: 0 }), 'ALFA');

    it('dos citas distintas con la misma declaración cuentan como un respaldo, igual que la misma cita literal', () => {
      const parafrasis = conDeclaracion(posiciones.posiciones, { EN008: { declaracion: 'DEC-0001', cita: 'Abriremos la biblioteca por la tarde.' }, EN009: { declaracion: 'DEC-0001', cita: 'La biblioteca abrirá también de tarde.' } }, 'ALFA');
      const literal = conDeclaracion(posiciones.posiciones, { EN008: { cita: 'Abriremos la biblioteca por la tarde.' }, EN009: { cita: 'Abriremos la biblioteca por la tarde.' } }, 'ALFA');
      const sin = conDeclaracion(posiciones.posiciones, { EN008: { cita: 'Abriremos la biblioteca por la tarde.' }, EN009: { cita: 'La biblioteca abrirá también de tarde.' } }, 'ALFA');
      expect(respaldosPorCaso(casos.casos, enunciados.enunciados, parafrasis, op).get('ALFA')!.get('CA-008')).toEqual(['EN008']);
      expect(respaldosPorCaso(casos.casos, enunciados.enunciados, sin, op).get('ALFA')!.get('CA-008')).toEqual(['EN008', 'EN009']);
      expect(res(parafrasis)).toEqual(res(literal));
      expect(res(parafrasis)).toMatchObject({ apta: false, coincidencia: null });
      expect(res(sin)).toMatchObject({ apta: true });
      expect(comprobarIntegridad({ enunciados, posiciones: { ...posiciones, posiciones: parafrasis } })).toEqual([]);
    });

    it('la declaración y la cita literal se encadenan: EN007 y EN008 por declaración, EN008 y EN009 por cita', () => {
      const frase = 'Ampliaremos el horario de la biblioteca municipal.';
      const tres = { ...casos, casos: casos.casos.map((c) => (c.id === 'CA-008' ? { ...c, anclas: ['EN007', 'EN008', 'EN009'] } : c)) };
      // Alfa: EN007 aporta (−1)·1 = −1, EN008 y EN009 aportan 1·(−1) = −1: todo en el mismo sentido.
      const lista = conDeclaracion(posiciones.posiciones, { EN007: { declaracion: 'DEC-0002', cita: 'Otra forma de decirlo.' }, EN008: { declaracion: 'DEC-0002', cita: frase }, EN009: { cita: frase } }, 'ALFA');
      expect(respaldosPorCaso(tres.casos, enunciados.enunciados, lista, op).get('ALFA')!.get('CA-008')).toEqual(['EN007']);
      // No depende del orden de las posiciones.
      expect(respaldosPorCaso(tres.casos, enunciados.enunciados, [...lista].reverse(), op).get('ALFA')!.get('CA-008')).toEqual(['EN007']);
    });

    it('el mismo código en otra candidatura es otra declaración', () => {
      const lista = conDeclaracion(conDeclaracion(posiciones.posiciones, { EN008: { declaracion: 'DEC-0003' } }, 'ALFA'), { EN009: { declaracion: 'DEC-0003' } }, 'BETA');
      const r = respaldosPorCaso(casos.casos, enunciados.enunciados, lista, op);
      expect(r.get('ALFA')).toEqual(respaldosPorCaso(casos.casos, enunciados.enunciados, posiciones.posiciones, op).get('ALFA'));
      expect(r.get('BETA')).toEqual(respaldosPorCaso(casos.casos, enunciados.enunciados, posiciones.posiciones, op).get('BETA'));
    });

    it('la integridad rechaza una declaración de un solo enunciado y la que empuja en sentidos opuestos en un eje', () => {
      const sola = conDeclaracion(posiciones.posiciones, { EN008: { declaracion: 'DEC-0004' } }, 'ALFA');
      expect(comprobarIntegridad({ enunciados, posiciones: { ...posiciones, posiciones: sola } })).toContain('Declaración ALFA/DEC-0004: la lleva un solo enunciado (se omite el campo)');
      // EN008 y EN009 tienen la misma dirección: valores de signo contrario empujan en sentidos opuestos en D03.
      const opuesta = conDeclaracion(posiciones.posiciones, { EN008: { declaracion: 'DEC-0005' }, EN009: { declaracion: 'DEC-0005', valor: 1 } }, 'ALFA');
      expect(comprobarIntegridad({ enunciados, posiciones: { ...posiciones, posiciones: opuesta } })).toContain('Declaración ALFA (EN008, EN009): empuja en sentidos opuestos en el eje D03');
      // EN007 tiene la dirección contraria: el mismo valor en EN007 y EN008 también empuja en sentidos opuestos; valores contrarios, no.
      const mismoValor = conDeclaracion(posiciones.posiciones, { EN007: { declaracion: 'DEC-0006', valor: -1 }, EN008: { declaracion: 'DEC-0006' } }, 'ALFA');
      expect(comprobarIntegridad({ enunciados, posiciones: { ...posiciones, posiciones: mismoValor } }).join()).toMatch(/ALFA \(EN007, EN008\): empuja en sentidos opuestos/);
      const coherente = conDeclaracion(posiciones.posiciones, { EN007: { declaracion: 'DEC-0006' }, EN008: { declaracion: 'DEC-0006' } }, 'ALFA');
      expect(comprobarIntegridad({ enunciados, posiciones: { ...posiciones, posiciones: coherente } })).toEqual([]);
      // Un enunciado no apto no es ancla: no cuenta para los signos.
      const noApto = { ...enunciados, enunciados: enunciados.enunciados.map((e) => (e.id === 'EN009' ? { ...e, aptoProyeccion: false } : e)) };
      expect(comprobarIntegridad({ enunciados: noApto, posiciones: { ...posiciones, posiciones: opuesta } })).toEqual([]);
    });

    it('la integridad usa la misma unión que el motor: una cadena de declaración y cita literal con signos opuestos se rechaza (revisión independiente)', () => {
      // EN007 y EN008 comparten DEC-0010 (aportes −1 y −1); EN008 y EN009 la cita literal, con EN009 a +1 (aporte +1).
      const cadena = conDeclaracion(posiciones.posiciones, { EN007: { declaracion: 'DEC-0010', cita: 'Otra.' }, EN008: { declaracion: 'DEC-0010', cita: 'Frase.' }, EN009: { cita: 'Frase.', valor: 1 } }, 'ALFA');
      expect(comprobarIntegridad({ enunciados, posiciones: { ...posiciones, posiciones: cadena } })).toContain('Declaración ALFA (EN007, EN008, EN009): empuja en sentidos opuestos en el eje D03');
      // Solo la cita literal, sin código, también: la regla vale para toda declaración.
      const literal = conDeclaracion(posiciones.posiciones, { EN008: { cita: 'Frase.' }, EN009: { cita: 'Frase.', valor: 1 } }, 'ALFA');
      expect(comprobarIntegridad({ enunciados, posiciones: { ...posiciones, posiciones: literal } })).toContain('Declaración ALFA (EN008, EN009): empuja en sentidos opuestos en el eje D03');
      // Con un eje secundario, los signos opuestos solo en ese eje también se rechazan.
      const conSecundario = { ...enunciados, enunciados: enunciados.enunciados.map((e) => (e.id === 'EN009' ? { ...e, ejeId: 'D01', ejeSecundario: { ejeId: 'D03', direccion: 1 as const, peso: 0.5 } } : e)) };
      expect(comprobarIntegridad({ enunciados: conSecundario, posiciones: { ...posiciones, posiciones: literal } }).join()).toMatch(/\(EN008, EN009\): empuja en sentidos opuestos en el eje D03/);
    });

    it('la declaración tiene que estar en la posición que el motor usa en lo declarado (revisión independiente)', () => {
      const base = posiciones.posiciones.find((p) => p.candidaturaId === 'ALFA' && p.enunciadoId === 'EN008')!;
      // Otra posición de ALFA/EN008 en «declaraciones», que pierde frente a «programa»: el motor no la usa.
      const lista = [
        ...conDeclaracion(posiciones.posiciones, { EN009: { declaracion: 'DEC-0011' } }, 'ALFA'),
        { ...base, canal: 'declaraciones' as const, declaracion: 'DEC-0011' },
      ];
      expect(comprobarIntegridad({ enunciados, posiciones: { ...posiciones, posiciones: lista } })).toContain(
        'Declaración ALFA/DEC-0011: está en la posición ALFA/EN008/declaraciones, que el motor no usa en lo declarado',
      );
      expect(respaldosPorCaso(casos.casos, enunciados.enunciados, lista, op).get('ALFA')!.get('CA-008')).toEqual(['EN008', 'EN009']);
    });

    it('un aporte 0 no empuja: diluye la media, pero no se rechaza', () => {
      const cero = conDeclaracion(posiciones.posiciones, { EN008: { declaracion: 'DEC-0012' }, EN009: { declaracion: 'DEC-0012', valor: 0 } }, 'ALFA');
      expect(comprobarIntegridad({ enunciados, posiciones: { ...posiciones, posiciones: cero } })).toEqual([]);
    });

    it('el contrato solo admite la declaración en posiciones declaradas con valor y con la forma DEC-####', () => {
      const base = posiciones.posiciones.find((p) => p.candidaturaId === 'ALFA' && p.enunciadoId === 'EN008')!;
      expect(Posicion.safeParse({ ...base, declaracion: 'DEC-0007' }).success).toBe(true);
      expect(Posicion.safeParse({ ...base, declaracion: 'DEC-7' }).success).toBe(false);
      expect(Posicion.safeParse({ ...base, valor: null, margen: null, confianza: 'sin-evidencia', declaracion: 'DEC-0007' }).success).toBe(false);
      expect(Posicion.safeParse({ ...base, canal: 'votos', legislatura: 'XV', declaracion: 'DEC-0007' }).success).toBe(false);
    });

    it('intercambio de etiquetas: invertir solo las direcciones o solo los valores no cambia respaldos ni avisos', () => {
      const inv = { ...enunciados, enunciados: enunciados.enunciados.map((e) => ({ ...e, direccion: (-e.direccion) as typeof e.direccion })) };
      const negar = (l: typeof posiciones.posiciones) => l.map((p) => ({ ...p, valor: p.valor === null ? null : -p.valor }));
      for (const [lista, esperado] of [
        [conDeclaracion(posiciones.posiciones, { EN008: { declaracion: 'DEC-0008', cita: 'Una.' }, EN009: { declaracion: 'DEC-0008', cita: 'Otra.' } }, 'ALFA'), []],
        [conDeclaracion(posiciones.posiciones, { EN008: { declaracion: 'DEC-0008' }, EN009: { declaracion: 'DEC-0008', valor: 1 } }, 'ALFA'), ['Declaración ALFA (EN008, EN009): empuja en sentidos opuestos en el eje D03']],
      ] as const) {
        const directo = respaldosPorCaso(casos.casos, enunciados.enunciados, lista, op).get('ALFA');
        expect(respaldosPorCaso(casos.casos, inv.enunciados, lista, op).get('ALFA')).toEqual(directo);
        expect(respaldosPorCaso(casos.casos, enunciados.enunciados, negar(lista), op).get('ALFA')).toEqual(directo);
        expect(comprobarIntegridad({ enunciados, posiciones: { ...posiciones, posiciones: lista } })).toEqual(esperado);
        expect(comprobarIntegridad({ enunciados: inv, posiciones: { ...posiciones, posiciones: lista } })).toEqual(esperado);
        expect(comprobarIntegridad({ enunciados, posiciones: { ...posiciones, posiciones: negar(lista) } })).toEqual(esperado);
      }
    });

    it('una paráfrasis pesa una vez en el valor del caso: media de la declaración y luego media de declaraciones', () => {
      const tres = { ...casos, casos: casos.casos.map((c) => (c.id === 'CA-008' ? { ...c, anclas: ['EN007', 'EN008', 'EN009'] } : c)) };
      // Beta: EN007 aporta (−1)·(−1) = 1; EN008 y EN009 comparten DEC-0013 con citas distintas y aportan 1 y 2.
      const lista = conDeclaracion(posiciones.posiciones, { EN008: { declaracion: 'DEC-0013', cita: 'Una.' }, EN009: { declaracion: 'DEC-0013', cita: 'Otra.', valor: 2 } }, 'BETA');
      expect(valoresPorCaso(tres.casos, enunciados.enunciados, lista, op).get('BETA')!.get('CA-008')).toBeCloseTo((1 + (1 + 2) / 2) / 2, 12);
    });
  });
});

describe('peso de una declaración en varios casos (C-204, motor 0.10.0)', () => {
  it('cada caso reparte su peso entre sus declaraciones y cada declaración lo divide entre sus casos', () => {
    // Ejemplos de spec/metodo.md §3.2.
    expect(pesosPorDeclaracion([['d'], ['d'], ['e']])).toEqual([0.5, 0.5, 1]);
    expect(pesosPorDeclaracion([['a', 'd'], ['d']])).toEqual([0.75, 0.5]);
    // Sin declaraciones compartidas, todos pesan 1; un caso sin respaldos, también.
    expect(pesosPorDeclaracion([['a'], ['b', 'c'], []])).toEqual([1, 1, 1]);
    // Una etiqueta repetida dentro de un caso cuenta una vez.
    expect(pesosPorDeclaracion([['d', 'd'], ['d']])).toEqual([0.5, 0.5]);
  });

  it('ninguna declaración aporta más que un caso, y el reparto no depende del orden ni de las etiquetas', () => {
    const azar = generador(204);
    for (let prueba = 0; prueba < 200; prueba += 1) {
      const etiquetas = ['a', 'b', 'c', 'd', 'e'];
      const respaldos = Array.from({ length: 1 + Math.floor(azar() * 7) }, () => etiquetas.filter(() => azar() < 0.4));
      const pesos = pesosPorDeclaracion(respaldos);
      // Cada declaración aporta como mucho un caso: Σ 1/(|respaldos del caso|·casos de la declaración) ≤ 1.
      for (const d of etiquetas) {
        const casosDeD = respaldos.filter((r) => r.includes(d)).length;
        const aporte = respaldos.reduce((s, r) => (r.includes(d) ? s + 1 / (new Set(r).size * casosDeD) : s), 0);
        expect(aporte).toBeLessThanOrEqual(1 + 1e-12);
      }
      // Y el peso de cada caso es la suma de lo que le aportan sus declaraciones.
      respaldos.forEach((r, i) => {
        const propias = [...new Set(r)];
        const suma = propias.reduce((s, d) => s + 1 / (propias.length * respaldos.filter((x) => x.includes(d)).length), 0);
        expect(pesos[i]).toBeCloseTo(propias.length === 0 ? 1 : suma, 12);
      });
      for (const p of pesos) expect(p).toBeGreaterThan(0);
      expect(pesos.every((p) => p <= 1)).toBe(true);
      // Orden inverso y etiquetas cambiadas: los mismos pesos, en su caso.
      const cambio = new Map(etiquetas.map((e, i) => [e, etiquetas[(i + 2) % etiquetas.length] as string]));
      expect(pesosPorDeclaracion([...respaldos].reverse()).reverse()).toEqual(pesos);
      expect(pesosPorDeclaracion(respaldos.map((r) => r.map((e) => cambio.get(e) as string)))).toEqual(pesos);
    }
  });

  it('dos márgenes que se tocan con una diferencia de redondeo se solapan', () => {
    expect(solapan([50, 60.000000000000014], [60.00000000000002, 70])).toBe(true);
    expect(solapan([60.00000000000002, 70], [50, 60.000000000000014])).toBe(true);
    expect(solapan([50, 60], [60.001, 70])).toBe(false);
    expect(solapan(null, [0, 1])).toBe(false);
  });

  it('el peso se reparte dentro de la unidad que se promedia: tema, eje o toda la base (revisión de la parte 6)', () => {
    const bloque = new Map([['T', 'B1'], ['U', 'B2']]);
    const par = (casoId: string, temaId: string, persona: number, candidatura: number, respaldos: string[]): Par => ({
      casoId, temaId, ejeId: temaId === 'T' ? 'E1' : 'E2', persona, candidatura, respaldos,
    });
    const sinR = (ps: Par[]) => ps.map(({ respaldos: _r, ...x }) => x);
    // Ensayo A: todo el tema T descansa en «a». Dentro de T, «a» no se repite frente a otra: la distancia principal y la
    // euclídea no cambian (el peso del tema lo fija la importancia del bloque); los acuerdos, sobre toda la base, sí.
    const a = [par('K1', 'T', 2, -2, ['a']), par('K2', 'T', -2, -2, ['a']), par('K3', 'U', 2, -2, ['c'])];
    expect(distanciaPrincipal(a, bloque, new Map())).toBe(distanciaPrincipal(sinR(a), bloque, new Map()));
    expect(distanciaEuclidea(a)).toBe(distanciaEuclidea(sinR(a)));
    expect(porcentajeAcuerdos(sinR(a))).toBeCloseTo(100 / 3, 12);
    expect(porcentajeAcuerdos(a)).toBeCloseTo(25, 12); // K1 y K2 pesan ½: acuerdo ½ de un peso total de 2.
    // Ensayo B: «b» respalda K2 en T y K3 en U. En cada tema aparece una vez: la coincidencia de T no cambia por un
    // caso de otro tema.
    const b = [par('K1', 'T', 2, -2, ['a']), par('K2', 'T', -2, -2, ['b']), par('K3', 'U', 2, -2, ['b'])];
    expect(distanciaPrincipal(b, bloque, new Map())).toBe(distanciaPrincipal(sinR(b), bloque, new Map()));
    const persona = new Map(b.map((x) => [x.casoId, { valor: x.persona, temaId: x.temaId, ejeId: x.ejeId }]));
    const valores = new Map([['X', new Map(b.map((x) => [x.casoId, x.candidatura]))]]);
    const opciones = { semilla: 1, remuestreos: 0, nivel: 0.9 };
    const conB = comparar(persona, valores, ['X'], bloque, new Map(), opciones, new Map([['X', new Map(b.map((x) => [x.casoId, x.respaldos!]))]]));
    const sinB = comparar(persona, valores, ['X'], bloque, new Map(), opciones);
    expect(conB.candidaturas[0]!.porTema).toEqual(sinB.candidaturas[0]!.porTema);
  });

  it('sin declaraciones compartidas la comparación es la misma que sin respaldos; con una compartida, cuenta una vez', () => {
    const persona = new Map(
      ['K1', 'K2', 'K3', 'K4'].map((id, i) => [id, { valor: [2, 2, -2, 0][i] as number, temaId: 'T1', ejeId: 'E1' }]),
    );
    const valores = new Map([['X', new Map([['K1', -2], ['K2', -2], ['K3', -2], ['K4', 0]])]]);
    const bloque = new Map([['T1', 'B1']]);
    const opciones = { semilla: 1, remuestreos: 0, nivel: 0.9 };
    const distintos = new Map([['X', new Map([['K1', ['a']], ['K2', ['b']], ['K3', ['c']], ['K4', ['d']]])]]);
    // Un solo eje: no hay porcentaje global (cobertura), pero sí la coincidencia del tema, con la misma media ponderada.
    const tema = (c: ReturnType<typeof comparar>) => c.candidaturas[0]!.porTema[0]!.coincidencia;
    const sin = comparar(persona, valores, ['X'], bloque, new Map(), opciones);
    const con = comparar(persona, valores, ['X'], bloque, new Map(), opciones, distintos);
    expect(tema(con)).toBe(tema(sin));
    expect(distanciaPrincipal(con.pares.get('X')!, bloque, new Map())).toBe(distanciaPrincipal(sin.pares.get('X')!, bloque, new Map()));
    // Distancias 4, 4, 0, 0: media 2 → 50 %. Si K1 y K2 se apoyan en la misma declaración, pesan ½ cada una:
    // (½·4 + ½·4 + 0 + 0) / 3 = 4/3 → 66,67 %. La declaración compartida pesa como un caso, no como dos.
    expect(tema(sin)).toBe(50);
    const compartida = new Map([['X', new Map([['K1', ['a']], ['K2', ['a']], ['K3', ['c']], ['K4', ['d']]])]]);
    const una = comparar(persona, valores, ['X'], bloque, new Map(), opciones, compartida);
    expect(tema(una)).toBeCloseTo(100 * (1 - 4 / 3 / 4), 12);
    expect(distanciaPrincipal(una.pares.get('X')!, bloque, new Map())).toBeCloseTo(4 / 3, 12);
    expect(pesosPorDeclaracion(una.pares.get('X')!.map((p) => p.respaldos ?? []))).toEqual([0.5, 0.5, 1, 1]);
    // Los pesos precalculados de la base completa (los del remuestreo) dan la misma distancia, también en una muestra.
    const paresX = una.pares.get('X')!;
    expect(pesosPorTema(paresX)).toEqual([0.5, 0.5, 1, 1]);
    for (const indices of [undefined, [0, 0, 2], [1, 3, 3]]) {
      expect(distanciaPrincipal(paresX, bloque, new Map(), indices, pesosPorTema(paresX))).toBe(distanciaPrincipal(paresX, bloque, new Map(), indices));
    }
    // El porcentaje de acuerdos también: acuerdos en K3 y K4 (peso 2) de un peso total de 3.
    expect(porcentajeAcuerdos(una.pares.get('X')!)).toBeCloseTo(200 / 3, 12);
    // Los recuentos siguen siendo de casos.
    expect(una.candidaturas[0]!.casosComunes).toBe(4);
    expect(una.candidaturas[0]!.porTema[0]!.casos).toBe(4);
  });
});

describe('remuestreo por decisión (C-205, ensayo X-205 de Codex)', () => {
  // Desde el motor 0.10.0 los pesos por declaración son fracciones: dos sumas iguales pueden diferir en el último bit.
  const redondear = (x: number | null) => (x === null ? null : Math.round(x * 1e9) / 1e9);
  // Un hermano idéntico para cada caso comparable: misma pregunta y opciones, solo cambia el id.
  const comparablesIds = new Set(ejes.ejes.filter((e) => e.uso === 'comparable').map((e) => e.id));
  const simples = casos.casos.filter((c) => comparablesIds.has(c.ejeId)).map((c) => structuredClone(c));
  const gemelos: Caso[] = simples.map((c) => {
    const id = c.id.replace('CA-0', 'CA-1');
    const { variantes: _v, ...resto } = c;
    return { ...resto, id, hermanoId: c.id, expres: false, opciones: c.opciones.map((o) => ({ ...o, id: o.id.replace(c.id, id) })) };
  });
  for (const c of simples) {
    delete (c as { variantes?: unknown }).variantes;
    c.hermanoId = c.id.replace('CA-0', 'CA-1');
  }
  const otros = casos.casos.filter((c) => !comparablesIds.has(c.ejeId));
  const banco = ArchivoCasos.parse({ ...casos, casos: [...otros, ...simples, ...gemelos] });
  const responder = (mascara: number, doble: boolean): Registro =>
    EsquemaRegistro.parse({
      ...registroEjemplo,
      situaciones: [],
      importancias: {},
      respuestas: (doble ? [...simples, ...gemelos] : simples).map((c, i) => ({
        tipo: 'opcion',
        casoId: c.id,
        casoVersion: c.version,
        opcionId: c.opciones.find((o) => o.valor.principal === ((mascara >> (i % simples.length)) & 1 ? 2 : -2))!.id,
      })),
    });
  const comparacion = (mascara: number, doble: boolean) =>
    calcular({ ejes, casos: banco, registro: responder(mascara, doble), candidaturas: datos }).comparacion!;

  it('el banco de prueba es válido y cada pareja es una sola decisión', () => {
    expect(simples).toHaveLength(9);
    expect(comprobarIntegridad({ ejes, casos: banco, ...datos })).toEqual([]);
  });

  it('responder dos veces lo mismo no cambia porcentajes, márgenes ni empates', () => {
    // El perfil 12 perdía el empate por margen al duplicar sus respuestas con el sorteo por caso (motor 0.5.0).
    for (const mascara of [0, 12, 85, 170, 255, 300, 511]) {
      const una = comparacion(mascara, false);
      const dos = comparacion(mascara, true);
      const cifras = (c: typeof una) => c.candidaturas.map((x) => [x.candidaturaId, x.apta, redondear(x.coincidencia), x.intervalo?.map(redondear) ?? null, x.puestos]);
      expect(cifras(dos)).toEqual(cifras(una));
      expect([dos.empate, dos.empatadas]).toEqual([una.empate, una.empatadas]);
    }
  });

  it('contestar la otra escena de una decisión, sola o con su pareja, no cambia cifras ni empates (revisión de Codex del #114)', () => {
    // Codex: perfil 56 contestando CA-104 en vez de CA-004 empataba ALFA y BETA; completar las parejas lo deshacía.
    const respuestasDe = (mascara: number, lista: Caso[]): Registro =>
      EsquemaRegistro.parse({
        ...registroEjemplo,
        situaciones: [],
        importancias: {},
        respuestas: lista.map((c) => {
          const i = simples.findIndex((x) => x.id === c.id || x.hermanoId === c.id);
          return {
            tipo: 'opcion',
            casoId: c.id,
            casoVersion: c.version,
            opcionId: c.opciones.find((o) => o.valor.principal === ((mascara >> i) & 1 ? 2 : -2))!.id,
          };
        }),
      });
    const cifras = (mascara: number, lista: Caso[]) => {
      const c = calcular({ ejes, casos: banco, registro: respuestasDe(mascara, lista), candidaturas: datos }).comparacion!;
      return [c.candidaturas.map((x) => [x.candidaturaId, x.apta, redondear(x.coincidencia), x.intervalo?.map(redondear) ?? null, x.puestos]), c.empate, c.empatadas];
    };
    for (const mascara of [12, 56, 72, 255]) {
      const base = cifras(mascara, simples);
      for (let k = 0; k < simples.length; k += 1) {
        const sustituida = simples.map((c, i) => (i === k ? gemelos[i]! : c));
        expect(cifras(mascara, sustituida)).toEqual(base);
        // Con el hermano posterior respondido primero, completar las parejas tampoco cambia nada.
        expect(cifras(mascara, [...sustituida, ...simples.filter((_, i) => i === k), ...gemelos.filter((_, i) => i !== k)])).toEqual(base);
      }
    }
  });

  it('el orden de cada decisión es su menor caso en todo el banco, no el caso respondido ni la marca', () => {
    expect(ordenDecisiones(new Map([['CA-104', 'CA-004'], ['CA-004', 'CA-004'], ['CA-009', 'decision:D01:Z']]))).toEqual(
      new Map([['CA-004', 'CA-004'], ['decision:D01:Z', 'CA-009']]),
    );
    expect(ordenDecisiones(undefined).size).toBe(0);
  });

  it('sin decisiones repetidas, el sorteo es el mismo que por caso (revisión independiente)', () => {
    const entrada = { ejes, casos, registro: registroEjemplo, candidaturas: datos };
    const sin = calcular(entrada).comparacion!.candidaturas;
    expect(sin.some((c) => c.intervalo !== null)).toBe(true);
    // Mismo resultado con un mapa en que cada caso es su propia decisión, llamando a comparar directamente.
    const persona = new Map(simples.map((c, k) => [c.id, { valor: k % 3 === 0 ? 2 : -1, temaId: c.temaId, ejeId: c.ejeId }] as const));
    const valores = new Map([['X', new Map([...persona.keys()].map((id, i) => [id, (i % 5) - 2]))]]);
    const ejesTodos = new Set([...persona.values()].map((p) => p.ejeId));
    const op = { semilla: 5, remuestreos: 200, nivel: 0.9 };
    const r = comparar(persona, valores, ['X'], new Map(), new Map(), op, undefined, [...ejesTodos]);
    const s = comparar(persona, valores, ['X'], new Map(), new Map(), op, undefined, [...ejesTodos], new Map([...persona.keys()].map((id) => [id, id])));
    expect(r.candidaturas[0]!.intervalo).not.toBeNull();
    expect(s.candidaturas).toEqual(r.candidaturas);
  });

  it('agrupa también por decisionId, sin depender del nombre de la marca', () => {
    // Los gemelos cambian la pregunta: solo la marca CC-004 los une con su caso.
    const marcar = (nombre: (i: number) => string) =>
      ArchivoCasos.parse({
        ...banco,
        casos: [
          ...otros,
          ...simples.map((c, i) => ({ ...c, decisionId: nombre(i) })),
          ...gemelos.map((c, i) => ({ ...c, pregunta: c.pregunta + ' En otra escena.', decisionId: nombre(i) })),
        ],
      });
    const conMarca = (b: ReturnType<typeof marcar>, doble: boolean) =>
      calcular({ ejes, casos: b, registro: responder(12, doble), candidaturas: datos }).comparacion!;
    const a = marcar((i) => `R${i}`);
    const z = marcar((i) => `Z${8 - i}`);
    const cifras = (c: ReturnType<typeof conMarca>) => c.candidaturas.map((x) => [x.candidaturaId, x.coincidencia, x.intervalo, x.puestos]);
    expect(cifras(conMarca(z, true))).toEqual(cifras(conMarca(a, true)));
    expect(cifras(conMarca(a, true))).toEqual(cifras(conMarca(a, false)));
  });

});
