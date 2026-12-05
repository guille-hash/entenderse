import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { textosPorId } from '../../core/src/index.ts';
import { ArchivoCasos, ArchivoEjes, ArchivoTerminosVetados, ArchivoTextos, Registro } from '../../data/schemas/contrato.ts';
import { hechosInforme, mensajeInforme, pedirIA } from '../informe-criterio.ts';
import { evaluar, FALLOS, fallosQueSeEscapan, formaHechos, modeloDePrueba, opcionEspejo, perfilesSinteticos, terminosQueSeEscapan, type DatosEvaluacion } from './informe-criterio.ts';

const leer = (ruta: string) => JSON.parse(fs.readFileSync(fileURLToPath(new URL(`../../${ruta}`, import.meta.url)), 'utf8'));
const vetados = ArchivoTerminosVetados.parse(leer('content/terminos-vetados.json')).terminos;
const datos: DatosEvaluacion = {
  ejes: ArchivoEjes.parse(leer('data/ejemplo/ejes.json')),
  casos: ArchivoCasos.parse(leer('data/ejemplo/casos.json')),
  textos: textosPorId(ArchivoTextos.parse(leer('content/textos/informe.json'))),
  registroBase: Registro.parse(leer('data/ejemplo/registro.json')),
  versionDatos: '0.1.0',
  fechaDatos: '1-dic-2026',
};
/** Las pruebas que recorren todos los perfiles o toda la lista de vetados tardan varios segundos en la CI. */
const LARGA = 60_000;
const perfiles = perfilesSinteticos(datos, 40, 7, { remuestreos: 50 });

describe('perfiles sintéticos (C-301 parte 2)', () => {
  it('son deterministas: la misma semilla da los mismos perfiles, otra semilla no', () => {
    const a = perfilesSinteticos(datos, 5, 7, { remuestreos: 50 });
    expect(a.map((p) => p.entrada.registro)).toEqual(perfiles.slice(0, 5).map((p) => p.entrada.registro));
    const b = perfilesSinteticos(datos, 5, 8, { remuestreos: 50 });
    expect(b.map((p) => p.entrada.registro.respuestas)).not.toEqual(a.map((p) => p.entrada.registro.respuestas));
    expect(a.map((p) => hechosInforme(p.entrada))).toEqual(perfiles.slice(0, 5).map((p) => hechosInforme(p.entrada)));
  });

  it('con un aporte secundario que tiene contraria, el espejo existe y su posición es la contraria en todos los ejes', () => {
    const casos = structuredClone(datos.casos);
    const c = casos.casos.find((x) => x.id === 'CA-006')!;
    const sec = c.opciones.find((o) => o.valor.secundario !== undefined)!.valor;
    const contraria = c.opciones.find((o) => o.valor.principal === -sec.principal)!;
    contraria.valor = { principal: -sec.principal, secundario: { ...sec.secundario!, valor: -sec.secundario!.valor } };
    // Otra con el secundario de otro peso, que va antes por id, no vale de espejo.
    const conOtra = structuredClone(c);
    const otra = structuredClone(contraria);
    otra.id = 'CA-006-0';
    otra.valor = { principal: contraria.valor.principal, secundario: { ...contraria.valor.secundario!, peso: contraria.valor.secundario!.peso / 2 } };
    conOtra.opciones.push(otra);
    const conSec = c.opciones.find((o) => o.valor.secundario !== undefined && o.id !== contraria.id)!;
    expect(opcionEspejo(conOtra, conSec.id)).toBe(contraria.id);
    const ps = perfilesSinteticos({ ...datos, casos }, 30, 3, { remuestreos: 50 });
    expect(ps.every((p) => p.espejo !== null)).toBe(true);
    const porId = new Map(casos.casos.map((x) => [x.id, x]));
    let conSecundario = 0;
    for (const p of ps) {
      p.entrada.registro.respuestas.forEach((r, i) => {
        const e = p.espejo!.registro.respuestas[i]!;
        const v = (id: string) => porId.get(r.casoId)!.opciones.find((o) => o.id === id)!.valor;
        const pares = r.tipo === 'opcion' && e.tipo === 'opcion' ? [[r.opcionId, e.opcionId]] : r.tipo === 'libre' && e.tipo === 'libre' ? r.parecidaA.map((x, j) => [x, e.parecidaA[j]!]) : [];
        for (const [x, y] of pares) {
          expect(v(y!).principal).toBe(0 - v(x!).principal + 0);
          if (v(x!).secundario) {
            conSecundario += 1;
            expect(v(y!).secundario).toEqual({ ...v(x!).secundario!, valor: -v(x!).secundario!.valor });
          }
        }
      });
      p.entrada.resultado.ejes.forEach((pos, i) => {
        const esp = p.espejo!.resultado.ejes[i]!;
        expect(esp.ejeId).toBe(pos.ejeId);
        if (pos.valor === null) expect(esp.valor).toBeNull();
        else expect(esp.valor! + pos.valor).toBeCloseTo(0, 10);
      });
    }
    expect(conSecundario).toBeGreaterThan(0);
  }, LARGA);

  it('cada respuesta del espejo tiene el valor contrario y conserva saltos, dudas e importancias', () => {
    const porId = new Map(datos.casos.casos.map((c) => [c.id, c]));
    const conEspejo = perfiles.filter((p) => p.espejo !== null);
    // En el pueblo, una opción de CA-006 tiene un aporte secundario sin contraria: esos perfiles no tienen espejo.
    expect(conEspejo.length).toBeGreaterThan(perfiles.length / 2);
    expect(conEspejo.length).toBeLessThan(perfiles.length);
    for (const p of conEspejo) {
      expect(p.espejo!.registro.importancias).toEqual(p.entrada.registro.importancias);
      p.entrada.registro.respuestas.forEach((r, i) => {
        const e = p.espejo!.registro.respuestas[i]!;
        expect(e.tipo).toBe(r.tipo);
        const c = porId.get(r.casoId)!;
        const v = (id: string) => c.opciones.find((o) => o.id === id)!.valor;
        if (r.tipo === 'opcion' && e.tipo === 'opcion') expect(v(e.opcionId).principal).toBe(0 - v(r.opcionId).principal + 0);
      });
    }
  });

  it('el espejo de un perfil da hechos con la misma forma y los polos cambiados', () => {
    let comparados = 0;
    for (const p of perfiles.filter((x) => x.espejo !== null)) {
      const a = hechosInforme(p.entrada);
      const b = hechosInforme(p.espejo!);
      expect(formaHechos(b)).toBe(formaHechos(a));
      expect(b.define.map((d) => [d.hacia, d.contrario])).toEqual(a.define.map((d) => [d.contrario, d.hacia]));
      comparados += a.define.length;
    }
    expect(comparados).toBeGreaterThan(0);
  });

  it('cubren perfiles con ejes firmes, con temas abiertos y sin nada que pedir', () => {
    const hechos = perfiles.map((p) => hechosInforme(p.entrada));
    expect(hechos.some((h) => h.define.length > 0)).toBe(true);
    expect(hechos.some((h) => h.abiertos.length > 0)).toBe(true);
    expect(hechos.some((h) => h.define.some((d) => d.respuestas.some((r) => 'palabras' in r)))).toBe(true);
  });

  it('no envían situación personal, letras ni candidaturas', () => {
    for (const p of perfiles) expect(mensajeInforme(hechosInforme(p.entrada))).not.toMatch(/situaci|ciegas|letras|candidat/i);
  });

  it('opcionEspejo exige también el secundario contrario', () => {
    const c = datos.casos.casos.find((x) => x.id === 'CA-006')!;
    const conSecundario = c.opciones.find((o) => o.valor.secundario !== undefined)!;
    expect(opcionEspejo(c, conSecundario.id)).toBeUndefined();
    const sin = c.opciones.find((o) => o.valor.principal === 2)!;
    expect(c.opciones.find((o) => o.id === opcionEspejo(c, sin.id))!.valor).toEqual({ principal: -2 });
  });

  it('opcionEspejo devuelve undefined si no hay opción de valor contrario', () => {
    const c = structuredClone(datos.casos.casos[0]!);
    c.opciones = c.opciones.filter((o) => o.valor.principal >= 0);
    const positiva = c.opciones.find((o) => o.valor.principal > 0)!;
    expect(opcionEspejo(c, positiva.id)).toBeUndefined();
  });
});

describe('evaluación con el redactor simulado (C-301 parte 2)', () => {
  it('con el molde limpio, todas las salidas valen y ningún par espejo es asimétrico', async () => {
    const inf = await evaluar(perfiles, (h) => modeloDePrueba(h, null, vetados), vetados);
    expect(inf.pedidas).toBeGreaterThan(0);
    expect(inf.motivos).toEqual({});
    expect(inf.validas).toBe(inf.pedidas);
    expect(inf.paresAsimetricos).toBe(0);
    expect(inf.paresFormaDistinta).toBe(0);
    expect(inf.paresPedidaAsimetrica).toBe(0);
    expect(inf.paresComparados).toBeGreaterThan(0);
  }, LARGA);

  it('ningún fallo inyectado se escapa: cada uno da su motivo esperado', () => {
    const { fallos, moldeNoValido } = fallosQueSeEscapan(perfiles, vetados);
    expect(moldeNoValido).toBe(0);
    for (const f of FALLOS) {
      expect(fallos[f].probados, f).toBeGreaterThan(0);
      expect(fallos[f].escapados, f).toBe(0);
    }
  }, LARGA);

  it('un fallo que no se puede meter no se cambia por otro', () => {
    const soloAbiertos = { ...hechosInforme(perfiles[0]!.entrada), define: [] };
    expect(modeloDePrueba(soloAbiertos, 'direccion', vetados)).toBeNull();
    expect(modeloDePrueba(soloAbiertos, 'cita-cortada', vetados)).toBeNull();
    expect(() => modeloDePrueba(soloAbiertos, 'partido', [])).toThrow();
  });

  it('cada término vetado, en cualquier forma de la lista, da su propio motivo', () => {
    const h = perfiles.map((p) => hechosInforme(p.entrada)).find((x) => x.define.length > 0)!;
    const r = terminosQueSeEscapan(h, vetados);
    expect(r.probados).toBeGreaterThan(vetados.length);
    expect(r.escapados).toEqual([]);
  }, LARGA);

  it('cuenta los motivos, las salidas sin respuesta y los pares asimétricos', async () => {
    const inf = await evaluar(perfiles, (h, p) => (p.lado === 'espejo' ? modeloDePrueba(h, 'voto', vetados) : p.id.endsWith('1') ? null : modeloDePrueba(h, null, vetados)), vetados);
    expect(inf.sinRespuesta).toBeGreaterThan(0);
    expect(Object.keys(inf.motivos).some((m) => m.startsWith('prohibido:'))).toBe(true);
    expect(inf.paresAsimetricos).toBeGreaterThan(0);
    expect(inf.pedidas).toBe(inf.validas + inf.rechazadas + inf.sinRespuesta + inf.errores);
    const pedidos = (lado: 'perfil' | 'espejo') => perfiles.filter((p) => p.espejo !== null || lado === 'perfil').filter((p) => pedirIA(hechosInforme(lado === 'perfil' ? p.entrada : p.espejo!)).pedir);
    expect(inf.rechazadas).toBe(pedidos('espejo').length);
    expect(inf.sinRespuesta).toBe(pedidos('perfil').filter((p) => p.id.endsWith('1')).length);
    expect(inf.motivos['prohibido:\\bvot[a-záéíóúñ]*']).toBe(inf.rechazadas);
  }, LARGA);

  it('un error del redactor se cuenta y no corta la evaluación', async () => {
    const inf = await evaluar(perfiles.slice(0, 6), (h, p) => {
      if (p.lado === 'espejo') throw new Error('sin red');
      return modeloDePrueba(h, null, vetados);
    }, vetados);
    expect(inf.errores).toBeGreaterThan(0);
    expect(inf.pedidas).toBe(inf.validas + inf.rechazadas + inf.sinRespuesta + inf.errores);
  });

  it('el informe no guarda ningún texto de la salida', async () => {
    const marca = 'TEXTO-QUE-NO-DEBE-QUEDAR';
    const inf = await evaluar(perfiles.slice(0, 5), () => `{"define":[],"abiertos":[],"preguntas":["¿${marca}?","¿b?","¿c?"]}`, vetados);
    expect(JSON.stringify(inf)).not.toContain(marca);
  });
});
