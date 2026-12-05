import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { textosPorId } from '../../core/src/index.ts';
import { ArchivoCasos, ArchivoEjes, ArchivoTerminosVetados, ArchivoTextos, Registro } from '../../data/schemas/contrato.ts';
import { hechosInforme, mensajeInforme } from '../informe-criterio.ts';
import { evaluar, FALLOS, fallosQueSeEscapan, formaHechos, modeloDePrueba, opcionEspejo, perfilesSinteticos, type DatosEvaluacion } from './informe-criterio.ts';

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
const perfiles = perfilesSinteticos(datos, 40, 7, { remuestreos: 50 });

describe('perfiles sintéticos (C-301 parte 2)', () => {
  it('son deterministas: la misma semilla da los mismos perfiles, otra semilla no', () => {
    const a = perfilesSinteticos(datos, 5, 7, { remuestreos: 50 });
    expect(a.map((p) => p.entrada.registro)).toEqual(perfiles.slice(0, 5).map((p) => p.entrada.registro));
    const b = perfilesSinteticos(datos, 5, 8, { remuestreos: 50 });
    expect(b.map((p) => p.entrada.registro.respuestas)).not.toEqual(a.map((p) => p.entrada.registro.respuestas));
  });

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
    expect(inf.paresComparados).toBeGreaterThan(0);
  });

  it('ningún fallo inyectado se escapa del comprobador', () => {
    const r = fallosQueSeEscapan(perfiles, vetados);
    for (const f of FALLOS) {
      expect(r[f].probados, f).toBeGreaterThan(0);
      expect(r[f].escapados, f).toBe(0);
    }
  });

  it('cuenta los motivos, las salidas sin respuesta y los pares asimétricos', async () => {
    const inf = await evaluar(perfiles, (h, p) => (p.lado === 'espejo' ? modeloDePrueba(h, 'voto', vetados) : p.id.endsWith('1') ? null : modeloDePrueba(h, null, vetados)), vetados);
    expect(inf.sinRespuesta).toBeGreaterThan(0);
    expect(Object.keys(inf.motivos).some((m) => m.startsWith('prohibido:'))).toBe(true);
    expect(inf.paresAsimetricos).toBeGreaterThan(0);
    expect(inf.validas + inf.sinRespuesta + Object.values(inf.motivos).length).toBeLessThanOrEqual(inf.pedidas + Object.values(inf.motivos).length);
  });

  it('el informe no guarda ningún texto de la salida', async () => {
    const marca = 'TEXTO-QUE-NO-DEBE-QUEDAR';
    const inf = await evaluar(perfiles.slice(0, 5), () => `{"define":[],"abiertos":[],"preguntas":["¿${marca}?","¿b?","¿c?"]}`, vetados);
    expect(JSON.stringify(inf)).not.toContain(marca);
  });
});
