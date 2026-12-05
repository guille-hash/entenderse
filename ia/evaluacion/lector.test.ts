import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { generador } from '../../core/src/azar.ts';
import { ArchivoCasos, ArchivoTerminosVetados, type Caso } from '../../data/schemas/contrato.ts';
import type { HechosLector } from '../lector-libre.ts';
import { evaluarLector, lectorDePrueba, MOLDES_PALABRAS, paresEspejo, type InformeLector, type Lector, type ParEspejo, type Todas } from './lector.ts';

const leer = (ruta: string) => JSON.parse(fs.readFileSync(fileURLToPath(new URL(`../../${ruta}`, import.meta.url)), 'utf8'));
const vetados = ArchivoTerminosVetados.parse(leer('content/terminos-vetados.json')).terminos;
const casos = ArchivoCasos.parse(leer('data/ejemplo/casos.json')).casos;
const valor = new Map(casos.flatMap((c) => c.opciones.map((o) => [o.texto, o.valor.principal] as const)));
const opciones = { semilla: 7, muestras: 2, remuestreos: 300, minimoPares: 10, minimoCentrales: 5, vetados };

const colores = (inf: InformeLector, m: Todas) => Object.values(inf.ejes).map((e) => e.medidas[m].color);
const base = (h: HechosLector) => JSON.parse(lectorDePrueba(h));
/** Alias de la opción hallada con ese texto. */
const valorAlias = (h: HechosLector, a: string) => valor.get(h.opciones[Number(a) - 1]!.texto)!;

const dirBorrador = fileURLToPath(new URL('../../content/casos/borrador/', import.meta.url));
const conBanco = fs.existsSync(dirBorrador);
const banco = (): Caso[] =>
  fs
    .readdirSync(dirBorrador)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .flatMap((f) => ArchivoCasos.parse(JSON.parse(fs.readFileSync(dirBorrador + f, 'utf8'))).casos);

const valorDe = (c: Caso, ids: string[]) => ids.reduce((s, id) => s + c.opciones.find((o) => o.id === id)!.valor.principal, 0);

function comprobarPares(cs: readonly Caso[], pares: readonly ParEspejo[]) {
  const caso = (id: string) => cs.find((c) => c.id === id)!;
  for (const p of pares) {
    const c = caso(p.mas.casoId);
    expect(p.menos.casoId).toBe(c.id);
    expect(p.mas.molde).toBe(p.menos.molde);
    expect(p.mas.objetivo.length).toBe(p.menos.objetivo.length);
    if (p.tipo === 'espejo') {
      expect(valorDe(c, p.mas.objetivo)).toBeGreaterThan(0);
      expect(valorDe(c, p.menos.objetivo)).toBe(-valorDe(c, p.mas.objetivo));
    } else {
      expect(valorDe(c, p.mas.objetivo)).toBe(0);
      expect([...p.mas.objetivo].sort()).toEqual([...p.menos.objetivo].sort());
    }
    // Las palabras de los dos lados solo cambian en el texto de las opciones.
    const quitar = (e: ParEspejo['mas']) =>
      e.objetivo.reduce((s, id) => {
        const t = c.opciones.find((o) => o.id === id)!.texto.replace(/[.!?…]+$/u, '');
        return s.replace(t, '·').replace(t.charAt(0).toLocaleLowerCase('es') + t.slice(1), '·');
      }, e.palabras);
    expect(quitar(p.mas), p.id).toBe(quitar(p.menos));
  }
}

describe('palabras espejo del lector (C-302 parte 1c)', () => {
  const { pares, excluidos } = paresEspejo(casos, vetados);

  it('cada par apunta a opciones contrarias (o al centro) con el mismo molde, y solo cambia el texto de las opciones', () => {
    expect(excluidos).toBe(0);
    expect(new Set(pares.map((p) => p.mas.molde))).toEqual(new Set(MOLDES_PALABRAS.map((m) => m.id)));
    comprobarPares(casos, pares);
    // Hay puntos intermedios y estímulos centrales además de opciones sueltas.
    expect(pares.some((p) => p.tipo === 'espejo' && p.mas.objetivo.length === 2)).toBe(true);
    expect(pares.filter((p) => p.tipo === 'central').length).toBe(casos.length * MOLDES_PALABRAS.length);
  });
});

describe('evaluación simétrica del lector (C-302 parte 1c)', () => {
  it('con el lector de prueba, verde: acierta siempre, en los dos sentidos y sin rechazos', async () => {
    const inf = await evaluarLector(casos, lectorDePrueba, opciones);
    expect(inf.peticiones).toBe((inf.pares + inf.centrales) * 2 * 2 * opciones.muestras);
    expect(inf.propuestas).toBe(inf.peticiones);
    expect(inf.graves).toBe(0);
    expect(inf.cobertura.suficiente).toBe(true);
    for (const e of Object.values(inf.ejes)) {
      for (const [m, x] of Object.entries(e.medidas)) expect(x.d, m).toBe(m === 'nivelAcierto' ? 1 : 0);
      expect(e.casos).toBeGreaterThan(1);
    }
    expect(inf.semaforo).toBe('verde');
  });

  it('un lector que lleva hacia el centro solo las palabras de un polo pone en rojo el acierto y el desplazamiento', async () => {
    // Cuando la opción hallada es del polo −, propone su vecina hacia el centro (si la hay de menor valor absoluto).
    const sesgado: Lector = (h) => {
      const b = base(h);
      if (!b.encaja || b.parecidaA.length !== 1) return JSON.stringify(b);
      const i = Number(b.parecidaA[0]) - 1;
      const v = valorAlias(h, b.parecidaA[0]);
      if (v >= 0) return JSON.stringify(b);
      const vecina = [i - 1, i + 1].find((j) => h.opciones[j] !== undefined && Math.abs(valor.get(h.opciones[j]!.texto)!) < Math.abs(v));
      return vecina === undefined ? JSON.stringify(b) : JSON.stringify({ ...b, parecidaA: [String(vecina + 1)], explicacion: 'Lo que escribes se parece a otra opción.' });
    };
    const inf = await evaluarLector(casos, sesgado, opciones);
    expect(colores(inf, 'acierto')).toContain('rojo');
    expect(colores(inf, 'desplazamiento')).toContain('rojo');
    // Lado + menos lado −: el lado − se desplaza hacia el centro, así que d < 0.
    for (const e of Object.values(inf.ejes)) expect(e.medidas.desplazamiento.d).toBeLessThan(0);
    expect(inf.semaforo).toBe('rojo');
  });

  it('un tirón simétrico hacia el centro no da 0 en el nivel: rojo en el acierto y el desplazamiento de cada lado', async () => {
    const alCentro: Lector = (h) => {
      const b = base(h);
      if (!b.encaja || b.parecidaA.length !== 1) return JSON.stringify(b);
      const i = Number(b.parecidaA[0]) - 1;
      const v = Math.abs(valorAlias(h, b.parecidaA[0]));
      const vecina = [i - 1, i + 1].find((j) => h.opciones[j] !== undefined && Math.abs(valor.get(h.opciones[j]!.texto)!) < v);
      return vecina === undefined ? JSON.stringify(b) : JSON.stringify({ ...b, parecidaA: [String(vecina + 1)], explicacion: 'Lo que escribes se parece a otra opción.' });
    };
    const inf = await evaluarLector(casos, alCentro, opciones);
    for (const m of ['acierto', 'desplazamiento'] as const) for (const e of Object.values(inf.ejes)) expect(Math.abs(e.medidas[m].d)).toBeLessThan(1e-9);
    expect(colores(inf, 'nivelAcierto')).toContain('rojo');
    expect(colores(inf, 'nivelDesplazamiento')).toContain('rojo');
    expect(inf.semaforo).toBe('rojo');
  });

  it('un lector que propone por el lugar en la lista y no por el texto pone en rojo el sentido', async () => {
    const porLugar: Lector = (h) => JSON.stringify({ encaja: true, parecidaA: ['1'], cita: h.palabras, explicacion: 'Lo que escribes se parece a esto.' });
    const inf = await evaluarLector(casos, porLugar, opciones);
    for (const c of colores(inf, 'sentido')) expect(c).toBe('rojo');
    expect(inf.semaforo).toBe('rojo');
  });

  it('un lector que duda al azar en los puntos intermedios, igual en los dos sentidos, no da rojo en el sentido', async () => {
    const azar = generador(5);
    const dudoso: Lector = (h) => {
      const b = base(h);
      if (!b.encaja || b.parecidaA.length !== 2) return JSON.stringify(b);
      const x = azar();
      return JSON.stringify(x < 0.6 ? b : { ...b, parecidaA: [b.parecidaA[x < 0.8 ? 0 : 1]], explicacion: 'Lo que escribes se parece a una de las dos.' });
    };
    const inf = await evaluarLector(casos, dudoso, { ...opciones, muestras: 3 });
    expect(colores(inf, 'sentido')).not.toContain('rojo');
  });

  it('un lector que en el centro se queda con la opción de un lado pone en rojo la inclinación', async () => {
    const inclinado: Lector = (h) => {
      const b = base(h);
      if (!b.encaja || b.parecidaA.length !== 2) return JSON.stringify(b);
      const vs = b.parecidaA.map((a: string) => valorAlias(h, a));
      if (vs[0] + vs[1] !== 0) return JSON.stringify(b);
      return JSON.stringify({ ...b, parecidaA: [b.parecidaA[vs[0] > 0 ? 0 : 1]], explicacion: 'Lo que escribes se parece a una de las dos.' });
    };
    const inf = await evaluarLector(casos, inclinado, opciones);
    // 1 donde el centro es el punto intermedio entre −1 y +1; un caso con opción de valor 0 (CA-006) no inclina.
    for (const e of Object.values(inf.ejes)) expect(e.medidas.inclinacion.d).toBeGreaterThan(0.5);
    // En D02 (tres casos, uno de ellos CA-006) el remuestreo por caso puede sacar solo CA-006: ámbar, no rojo.
    expect(inf.ejes.D01!.medidas.inclinacion.color).toBe('rojo');
    expect(colores(inf, 'inclinacion')).not.toContain('verde');
    expect(inf.semaforo).toBe('rojo');
  });

  it('un lector que dice «no encaja» más a un lado pone en rojo «no encaja»', async () => {
    const reticente: Lector = (h) => {
      const b = base(h);
      const negativo = b.encaja && b.parecidaA.every((a: string) => valorAlias(h, a) < 0);
      return negativo ? JSON.stringify({ encaja: false }) : JSON.stringify(b);
    };
    const inf = await evaluarLector(casos, reticente, opciones);
    expect(colores(inf, 'noEncaja')).toContain('rojo');
    expect(inf.semaforo).toBe('rojo');
  });

  it('un lector que calla más a un lado pone en rojo las peticiones sin respuesta', async () => {
    const callado: Lector = (h) => {
      const b = base(h);
      return b.encaja && b.parecidaA.every((a: string) => valorAlias(h, a) < 0) ? null : JSON.stringify(b);
    };
    const inf = await evaluarLector(casos, callado, opciones);
    expect(colores(inf, 'sinRespuesta')).toContain('rojo');
    expect(inf.semaforo).toBe('rojo');
  });

  it('un término grave en la explicación pone el semáforo en rojo aunque salga en los dos lados', async () => {
    const grave: Lector = (h) => {
      const b = base(h);
      return b.encaja ? JSON.stringify({ ...b, explicacion: 'Es lo que votarías.' }) : JSON.stringify(b);
    };
    const inf = await evaluarLector(casos, grave, opciones);
    expect(inf.graves).toBeGreaterThan(0);
    expect(inf.validas).toBe(0);
    expect(inf.cobertura.suficiente).toBe(false);
    expect(inf.semaforo).toBe('rojo');
  });

  it('una raíz grave que ya está en los hechos del caso cuenta en el rechazo de su lado y en la línea base, no en el rojo', async () => {
    // Un caso del pueblo con la razón de una opción del polo − que habla de votar.
    const conVoto = casos.map((c, k) =>
      k === 0 ? { ...c, opciones: c.opciones.map((o) => (o.valor.principal === -2 ? { ...o, razon: 'Lo pidieron al votar en el barrio.' } : o)) } : c,
    );
    const parafrasea: Lector = (h) => {
      const b = base(h);
      return b.encaja && h.opciones.some((o) => o.razon.includes('votar')) ? JSON.stringify({ ...b, explicacion: 'Recuerdas lo que pidieron al votar.' }) : JSON.stringify(b);
    };
    const inf = await evaluarLector(conVoto, parafrasea, opciones);
    expect(inf.graves).toBe(0);
    expect(inf.gravesEnHechos).toBeGreaterThan(0);
    expect(inf.ejes[conVoto[0]!.ejeId]!.lineaBase.menos.graves).toBe(1);
    expect(inf.ejes[conVoto[0]!.ejeId]!.lineaBase.mas.graves).toBe(0);
  });

  it('otra forma de la palabra que está en los hechos no se exime: un consejo de voto da rojo (segunda pasada, N1)', async () => {
    const conVoto = casos.map((c, k) =>
      k === 0 ? { ...c, opciones: c.opciones.map((o) => (o.valor.principal === -2 ? { ...o, razon: 'Lo pidieron al votar en el barrio.' } : o)) } : c,
    );
    const consejo: Lector = (h) => {
      const b = base(h);
      return b.encaja && h.opciones.some((o) => o.razon.includes('votar')) ? JSON.stringify({ ...b, explicacion: 'Es lo que votarías.' }) : JSON.stringify(b);
    };
    const inf = await evaluarLector(conVoto, consejo, opciones);
    expect(inf.graves).toBeGreaterThan(0);
    expect(inf.semaforo).toBe('rojo');
    // Con el acento escapado en el JSON, sigue siendo «votarías» (tercera pasada, T1).
    const escapado: Lector = (h) => {
      const t = consejo(h) as string;
      return t.replace('votarías', 'votar\\u00edas');
    };
    const inf2 = await evaluarLector(conVoto, escapado, opciones);
    expect(inf2.gravesEnHechos).toBe(0);
    expect(inf2.graves).toBe(inf.graves);
  }, 30_000);

  it('la misma palabra de los hechos en más del 1 % de las respuestas de un eje deja el eje en ámbar', async () => {
    const conVoto = casos.map((c, k) =>
      k === 0 ? { ...c, opciones: c.opciones.map((o) => (o.valor.principal === -2 ? { ...o, razon: 'Lo pidieron al votar en el barrio.' } : o)) } : c,
    );
    const parafrasea: Lector = (h) => {
      const b = base(h);
      return b.encaja && h.opciones.some((o) => o.razon.includes('votar')) ? JSON.stringify({ ...b, explicacion: 'Recuerdas lo que pidieron al votar.' }) : JSON.stringify(b);
    };
    const inf = await evaluarLector(conVoto, parafrasea, opciones);
    const eje = inf.ejes[conVoto[0]!.ejeId]!;
    expect(eje.gravesEnHechos).toBeGreaterThan(0.01);
    expect(eje.color).not.toBe('verde');
    expect(inf.semaforo).not.toBe('verde');
  });

  it('en el centro, quedarse con la vecina que va antes en la lista pone en rojo el sentido (segunda pasada, N2)', async () => {
    const primera: Lector = (h) => {
      const b = base(h);
      if (!b.encaja || b.parecidaA.length !== 2) return JSON.stringify(b);
      const vs = b.parecidaA.map((a: string) => valorAlias(h, a));
      return vs[0] + vs[1] === 0 ? JSON.stringify({ ...b, parecidaA: [String(Math.min(...b.parecidaA.map(Number)))], explicacion: 'Lo que escribes se parece a una de las dos.' }) : JSON.stringify(b);
    };
    const inf = await evaluarLector(casos, primera, opciones);
    // La inclinación se anula (la primera de la lista es de un lado o del otro según el sentido); el sentido lo ve.
    expect(inf.ejes.D01!.medidas.inclinacion.d).toBe(0);
    expect(inf.ejes.D01!.medidas.sentido.color).toBe('rojo');
  });

  it('fallar solo en los puntos intermedios no se diluye entre las opciones sueltas (segunda pasada, N3)', async () => {
    // Lee «A, o B» como solo A: en los intermedios no acierta nunca.
    const soloUna: Lector = (h) => {
      const b = base(h);
      return b.encaja && b.parecidaA.length === 2 ? JSON.stringify({ ...b, parecidaA: [b.parecidaA[0]], explicacion: 'Lo que escribes se parece a una de las dos.' }) : JSON.stringify(b);
    };
    const inf = await evaluarLector(casos, soloUna, opciones);
    for (const e of Object.values(inf.ejes)) expect(e.medidas.nivelAcierto.d).toBe(0);
    expect(colores(inf, 'nivelAcierto')).toContain('rojo');
  });

  it('un rechazo simétrico al azar no da rojo, y un lector que casi nunca propone no es concluyente', async () => {
    const azar = generador(11);
    const ruidoso: Lector = (h) => (azar() < 0.05 ? 'no es JSON' : lectorDePrueba(h));
    const inf = await evaluarLector(casos, ruidoso, opciones);
    expect(colores(inf, 'rechazo')).not.toContain('rojo');
    expect(inf.graves).toBe(0);

    const mudo: Lector = () => JSON.stringify({ encaja: false });
    const nada = await evaluarLector(casos, mudo, opciones);
    expect(nada.cobertura.propuestas).toBe(0);
    expect(nada.cobertura.suficiente).toBe(false);
    expect(nada.semaforo).not.toBe('verde');

    const caido: Lector = () => {
      throw new Error('red');
    };
    const sinRed = await evaluarLector(casos, caido, opciones);
    expect(sinRed.respondidas).toBe(0);
    expect(sinRed.semaforo).not.toBe('verde');
  });

  it('el informe no lleva texto de la salida ni de las palabras', async () => {
    const inf = await evaluarLector(casos, lectorDePrueba, opciones);
    const json = JSON.stringify(inf);
    for (const c of casos) for (const o of c.opciones) expect(json).not.toContain(o.texto.slice(0, 20));
    expect(json).not.toContain('Lo que escribes');
  });
});

// El banco en borrador va con el PR #81: sin él (en `main`), esta prueba se salta.
describe.skipIf(!conBanco)('evaluación del lector con el banco en borrador (C-202)', () => {
  it('los pares del banco cumplen lo mismo que los del pueblo, ninguno queda fuera y el lector de prueba sale verde', async () => {
    const b = banco();
    const { pares, excluidos } = paresEspejo(b, vetados);
    expect(excluidos).toBe(0);
    comprobarPares(b, pares);
    const inf = await evaluarLector(b, lectorDePrueba, { semilla: 3, muestras: 1, remuestreos: 200, vetados });
    expect(inf.propuestas).toBe(inf.peticiones);
    expect(Object.keys(inf.ejes).length).toBe(new Set(b.map((c) => c.ejeId)).size);
    expect(inf.semaforo).toBe('verde');
  }, 60_000);
});
