import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  ArchivoCasos,
  Caso,
  ESQUEMA_POR_TIPO,
  Fuente,
  Meta,
  Posicion,
  Registro,
  Validacion,
  VERSION_CONTRATO,
  type ArchivoEjes,
  type ArchivoLegislatura,
} from '../../data/schemas/contrato.ts';
import { esquemasJson } from '../../data/schemas/exportar.ts';
import { comprobarIntegridad, type Conjunto } from '../../data/schemas/integridad.ts';
import { huellaCampo, RUTA_APROBADA, sinNombres } from '../../factory/migrar-29n.ts';

// Contrato de datos (C-101): todo archivo de datos valida contra su esquema y cuadra con los demás.
const RAIZ = fileURLToPath(new URL('../../', import.meta.url));
const relativa = (ruta: string) => path.relative(RAIZ, ruta).split(path.sep).join('/');
const leer = (ruta: string): unknown => JSON.parse(fs.readFileSync(ruta, 'utf8'));
const jsonEn = (dir: string) =>
  fs.existsSync(path.join(RAIZ, dir))
    ? fs
        .readdirSync(path.join(RAIZ, dir))
        .filter((f) => f.endsWith('.json'))
        .map((f) => path.join(RAIZ, dir, f))
    : [];

const EJEMPLO = jsonEn('data/ejemplo');
const REALES = [
  ...jsonEn('data'),
  ...jsonEn('content/casos'),
  ...jsonEn('content/textos'),
  ...(fs.existsSync(path.join(RAIZ, 'content/terminos-vetados.json')) ? [path.join(RAIZ, 'content/terminos-vetados.json')] : []),
];

interface Validado {
  ruta: string;
  tipo?: keyof typeof ESQUEMA_POR_TIPO;
  datos?: unknown;
  meta?: Meta;
  problemas: string[];
}

function validar(ruta: string): Validado {
  const datos = leer(ruta) as { meta?: unknown };
  const meta = Meta.safeParse(datos?.meta);
  if (!meta.success) return { ruta, problemas: [`${relativa(ruta)}: falta la cabecera «meta» o no es válida`] };
  const r = ESQUEMA_POR_TIPO[meta.data.tipo].safeParse(datos);
  if (!r.success) {
    return { ruta, problemas: r.error.issues.map((i) => `${relativa(ruta)}: ${i.path.join('.') || '(raíz)'}: ${i.message}`) };
  }
  return { ruta, tipo: meta.data.tipo, datos: r.data, meta: meta.data, problemas: [] };
}

const CLAVE: Partial<Record<keyof typeof ESQUEMA_POR_TIPO, keyof Conjunto>> = {
  ejes: 'ejes',
  candidaturas: 'candidaturas',
  enunciados: 'enunciados',
  posiciones: 'posiciones',
  casos: 'casos',
  situaciones: 'situaciones',
  textos: 'textos',
  fuentes: 'fuentes',
  legislatura: 'legislatura',
  'terminos-vetados': 'terminosVetados',
  medidas: 'medidas',
  opiniones: 'opiniones',
};

/** Junta los archivos validados en un conjunto; los casos y los textos de varios archivos se suman. */
function conjunto(validados: Validado[]): Conjunto {
  const c: Record<string, unknown> = {};
  for (const v of validados) {
    const clave = v.tipo ? CLAVE[v.tipo] : undefined;
    if (!clave) continue;
    const previo = c[clave] as { casos?: unknown[]; textos?: unknown[] } | undefined;
    const nuevo = v.datos as { casos?: unknown[]; textos?: unknown[] };
    if (previo && clave === 'casos') previo.casos = [...(previo.casos ?? []), ...(nuevo.casos ?? [])];
    else if (previo && clave === 'textos') previo.textos = [...(previo.textos ?? []), ...(nuevo.textos ?? [])];
    else if (previo) throw new Error(`Dos archivos de tipo ${v.tipo}`);
    else c[clave] = structuredClone(nuevo);
  }
  return c as Conjunto;
}

describe('contrato de datos: data/ejemplo/', () => {
  const validados = EJEMPLO.map(validar);

  it('tiene un archivo de cada tipo de datos y todos validan', () => {
    expect(validados.flatMap((v) => v.problemas)).toEqual([]);
    const tipos = new Set(validados.map((v) => v.tipo));
    for (const tipo of Object.keys(CLAVE)) expect(tipos, `falta data/ejemplo de tipo ${tipo}`).toContain(tipo);
    expect(tipos).toContain('registro');
  });

  it('está marcado como ejemplo y con la versión del contrato', () => {
    for (const v of validados) {
      expect(v.meta?.datosDeEjemplo, relativa(v.ruta)).toBe(true);
      expect(v.meta?.contrato, relativa(v.ruta)).toBe(VERSION_CONTRATO);
    }
  });

  it('cuadra entre archivos', () => {
    expect(comprobarIntegridad(conjunto(validados))).toEqual([]);
  });

  it('tiene lo que el motor necesita para comparar: tres ejes comparables con tres casos cada uno', () => {
    const c = conjunto(validados);
    const comparables = (c.ejes?.ejes ?? []).filter((e) => e.uso === 'comparable').map((e) => e.id);
    expect(comparables.length).toBeGreaterThanOrEqual(3);
    for (const eje of comparables) expect((c.casos?.casos ?? []).filter((k) => k.ejeId === eje).length, eje).toBeGreaterThanOrEqual(3);
  });
});

describe('contrato de datos: datos reales y contenidos', () => {
  it('validan, no están marcados como ejemplo y cuadran entre sí', () => {
    const validados = REALES.map(validar);
    expect(validados.flatMap((v) => v.problemas)).toEqual([]);
    for (const v of validados) expect(v.meta?.datosDeEjemplo, relativa(v.ruta)).toBe(false);
    // Registros y resultados de personas nunca entran en el repo: viven en su dispositivo.
    for (const v of validados) expect(['registro', 'resultado'], relativa(v.ruta)).not.toContain(v.tipo);
    expect(comprobarIntegridad(conjunto(validados))).toEqual([]);
  });

  it('ningún JSON de data/ ni de content/, en ninguna subcarpeta, es de una persona ni nombra a nadie', () => {
    const todos = (dir: string): string[] =>
      fs.existsSync(path.join(RAIZ, dir))
        ? fs.readdirSync(path.join(RAIZ, dir), { withFileTypes: true }).flatMap((e) =>
            e.isDirectory() ? (dir === 'data' && ['ejemplo', 'schemas'].includes(e.name) ? [] : todos(`${dir}/${e.name}`)) : e.name.endsWith('.json') ? [`${dir}/${e.name}`] : [],
          )
        : [];
    for (const ruta of [...todos('data'), ...todos('content')]) {
      const texto = fs.readFileSync(path.join(RAIZ, ruta), 'utf8');
      const tipo = (JSON.parse(texto) as { meta?: { tipo?: string } }).meta?.tipo;
      expect(['registro', 'resultado'], ruta).not.toContain(tipo);
      // Ningún nombre de persona tras un tratamiento (D-025): las fuentes se citan sin nombres.
      expect(texto.match(/\b(?:Sr|Sra|Señor|Señora)\.?\s+[A-ZÁÉÍÓÚÑ]/u)?.[0] ?? null, ruta).toBeNull();
    }
  });

  it('todo el texto publicado en data/ ya pasó por el filtro de nombres (D-025, C-118)', () => {
    // Solo se informa de dónde está cada resto (archivo, registro y campo), nunca del texto: la CI es pública.
    const restos: string[] = [];
    const recorrer = (valor: unknown, ruta: string) => {
      if (typeof valor === 'string') {
        if (sinNombres(valor) !== valor) restos.push(ruta);
      } else if (Array.isArray(valor)) valor.forEach((v, i) => recorrer(v, `${ruta}[${(v as { id?: unknown } | null)?.id ?? i}]`));
      else if (valor && typeof valor === 'object')
        for (const [clave, v] of Object.entries(valor)) if (!['url', 'id', 'fuenteId', 'sha256'].includes(clave)) recorrer(v, `${ruta}.${clave}`);
    };
    for (const archivo of fs.readdirSync(path.join(RAIZ, 'data')).filter((n) => n.endsWith('.json'))) {
      recorrer(JSON.parse(fs.readFileSync(path.join(RAIZ, 'data', archivo), 'utf8')), archivo);
    }
    expect(restos).toEqual([]);
  });

  it('los registros señalados en las revisiones llevan el nombre omitido, con una comprobación independiente del filtro', () => {
    // Revisión de Codex del PR #27 y auditoría de Claude con una lista que no se publica. Se comprueba por
    // identificador y sin imprimir el texto si falla.
    const registro = (archivo: string, clave: string, id: string) =>
      (leer(path.join(RAIZ, 'data', archivo)) as Record<string, { id: string }[]>)[clave]?.find((r) => r.id === id) as Record<string, unknown> | undefined;
    const medidas = ['A-FA-1-147-05', 'A-VOX-1-012-05', 'A-VOX-1-013-01', 'A-VOX-1-056-05', 'A-VOX-1-058-02', 'A-PODEMOS-1-028-07', 'A-BNG-1-031-06'];
    for (const id of medidas) expect(String(registro('medidas.json', 'medidas', id)?.resumen ?? '').includes('[nombre omitido]'), id).toBe(true);
    const enContra = (registro('enunciados.json', 'enunciados', 'AF083')?.argumentos as { enContra?: string } | undefined)?.enContra ?? '';
    expect(enContra.includes('[nombre omitido]'), 'AF083').toBe(true);
  });

  it('cada campo de la revisión privada aprobada está en data/ tal como se aprobó (cuarta revisión del PR #28)', () => {
    // La aprobación pública guarda la huella del campo ya suprimido: se comprueba contra data/ sin el paquete
    // privado, y una supresión cambiada o recortada no pasa aunque deje el marcador. Sin imprimir textos.
    const aprobada = leer(path.join(RAIZ, RUTA_APROBADA)) as { lugares: Record<string, string> };
    const archivos = Object.fromEntries(fs.readdirSync(path.join(RAIZ, 'data')).filter((n) => n.endsWith('.json')).map((n) => [n, leer(path.join(RAIZ, 'data', n))]));
    expect(Object.keys(aprobada.lugares).length).toBeGreaterThan(0);
    for (const [lugar, huella] of Object.entries(aprobada.lugares)) expect(huellaCampo(archivos, lugar) === huella, lugar).toBe(true);
  });
});

describe('contrato de datos: reglas añadidas tras la revisión independiente', () => {
  const procedencia = { codificacion: 'ia', validacion: { estado: 'pendiente' } };
  const cita = { fuenteId: 'F-0001' };
  const posicion = { candidaturaId: 'ALFA', enunciadoId: 'EN001', canal: 'programa', valor: 1, margen: 1, confianza: 'media', cita, procedencia };

  it('una IA no valida: solo politólogo, panel o abogado', () => {
    expect(Validacion.safeParse({ estado: 'validada', rol: 'claude', fecha: '2026-12-02' }).success).toBe(false);
    expect(Validacion.safeParse({ estado: 'validada', rol: 'panel', fecha: '2026-12-02' }).success).toBe(true);
  });

  it('una abstención en una votación es null, nunca 0', () => {
    expect(Posicion.safeParse({ ...posicion, canal: 'votos', valor: 0 }).success).toBe(false);
  });

  it('las URL de las fuentes son http o https', () => {
    const fuente = { id: 'F-0009', titulo: 'Prueba', tipo: 'otra', fechaConsulta: '2026-12-02' };
    expect(Fuente.safeParse({ ...fuente, url: 'https://example.org' }).success).toBe(true);
    expect(Fuente.safeParse({ ...fuente, url: 'javascript:alert(1)' }).success).toBe(false);
  });

  it('la integridad comprueba el tema y las anclas del caso', () => {
    const roto = conjunto(EJEMPLO.map(validar));
    roto.casos!.casos[0]!.temaId = 'T02';
    roto.casos!.casos[1]!.anclas = ['EN004'];
    const problemas = comprobarIntegridad(roto).join('\n');
    expect(problemas).toMatch(/su tema T02 no incluye su eje D01/);
    expect(problemas).toMatch(/el ancla EN004 no es del eje D01/);
  });
});

describe('contrato de datos: JSON Schema', () => {
  it('data/schemas/json/ está al día con el contrato (npm run esquemas)', () => {
    const dir = path.join(RAIZ, 'data/schemas/json');
    const esperados = esquemasJson();
    const presentes = fs.readdirSync(dir).filter((f) => f.endsWith('.schema.json'));
    expect(presentes.sort()).toEqual(Object.keys(esperados).sort());
    for (const [archivo, contenido] of Object.entries(esperados)) {
      expect(fs.readFileSync(path.join(dir, archivo), 'utf8'), `${archivo} desfasado: ejecuta npm run esquemas`).toBe(contenido);
    }
  });
});

describe('contrato de datos: reglas del producto', () => {
  const procedencia = { codificacion: 'ia', validacion: { estado: 'pendiente' } };
  const posicion = { candidaturaId: 'ALFA', enunciadoId: 'EN001', canal: 'programa', procedencia };

  it('un vacío no es un 0: sin valor no hay margen ni confianza', () => {
    expect(Posicion.safeParse({ ...posicion, valor: null, margen: null, confianza: 'sin-evidencia' }).success).toBe(true);
    expect(Posicion.safeParse({ ...posicion, valor: null, margen: 1, confianza: 'sin-evidencia' }).success).toBe(false);
    expect(Posicion.safeParse({ ...posicion, valor: null, margen: null, confianza: 'media' }).success).toBe(false);
  });

  it('una posición documentada lleva margen, cita y confianza', () => {
    const cita = { fuenteId: 'F-0001' };
    expect(Posicion.safeParse({ ...posicion, valor: 1, margen: 1, confianza: 'media', cita }).success).toBe(true);
    expect(Posicion.safeParse({ ...posicion, valor: 1, margen: 1, confianza: 'media' }).success).toBe(false);
    expect(Posicion.safeParse({ ...posicion, valor: 1, margen: 1, confianza: 'sin-evidencia', cita }).success).toBe(false);
  });

  it('el voto vale como mucho ±1', () => {
    const cita = { fuenteId: 'F-0004' };
    expect(Posicion.safeParse({ ...posicion, canal: 'votos', legislatura: 'XV', valor: -1, margen: 1, confianza: 'media', cita }).success).toBe(true);
    expect(Posicion.safeParse({ ...posicion, canal: 'votos', legislatura: 'XV', valor: 2, margen: 1, confianza: 'alta', cita }).success).toBe(false);
  });

  it('un voto lleva su legislatura, y solo el voto la lleva (C-210)', () => {
    const cita = { fuenteId: 'F-0004' };
    const voto = { ...posicion, canal: 'votos', valor: 1, margen: 1, confianza: 'media', cita };
    expect(Posicion.safeParse(voto).success).toBe(false);
    expect(Posicion.safeParse({ ...voto, legislatura: 'XVI' }).success).toBe(true);
    expect(Posicion.safeParse({ ...voto, legislatura: '16' }).success).toBe(false);
    // Solo la grafía romana canónica: XIIII o IIX no son otra forma de escribir una legislatura.
    for (const valida of ['I', 'IV', 'IX', 'XIV', 'XV', 'XVI', 'XL', 'LXXXIX']) expect(Posicion.safeParse({ ...voto, legislatura: valida }).success).toBe(true);
    for (const rara of ['XIIII', 'IIX', 'VV', 'XVX', 'IIII', '', 'xv']) expect(Posicion.safeParse({ ...voto, legislatura: rara }).success).toBe(false);
    expect(Posicion.safeParse({ ...posicion, legislatura: 'XV' }).success).toBe(false);
  });

  it('una validación hecha dice qué rol la hizo y cuándo', () => {
    expect(Validacion.safeParse({ estado: 'validada' }).success).toBe(false);
    expect(Validacion.safeParse({ estado: 'validada', rol: 'politologo', fecha: '2026-12-01' }).success).toBe(true);
  });

  const ejemplo = (ArchivoCasos.parse(leer(path.join(RAIZ, 'data/ejemplo/casos.json'))) as ArchivoCasos).casos;
  const caso = ejemplo.find((k) => k.variantes?.length)!;

  it('un caso tiene de 4 a 5 opciones, todas suyas', () => {
    expect(Caso.safeParse({ ...caso, opciones: caso.opciones.slice(0, 3) }).success).toBe(false);
    const ajena = { ...caso.opciones[0]!, id: 'CA-999-a' };
    expect(Caso.safeParse({ ...caso, opciones: [ajena, ...caso.opciones.slice(1)] }).success).toBe(false);
  });

  it('las variantes de «Tu situación» usan los mismos ID de opción', () => {
    const variante = { ...caso.variantes![0]!, opciones: [{ id: `${caso.id}-e`, texto: 'Una opción nueva.' }] };
    expect(Caso.safeParse({ ...caso, variantes: [variante] }).success).toBe(false);
  });

  it('el registro de la persona: una respuesta por caso y con opciones de ese caso', () => {
    const registro = leer(path.join(RAIZ, 'data/ejemplo/registro.json')) as Registro;
    expect(Registro.safeParse(registro).success).toBe(true);
    const repetida = { ...registro, respuestas: [...registro.respuestas, registro.respuestas[0]!] };
    expect(Registro.safeParse(repetida).success).toBe(false);
    const ajena = { ...registro, respuestas: [{ tipo: 'opcion', casoId: 'CA-001', casoVersion: 1, opcionId: 'CA-002-a' }] };
    expect(Registro.safeParse(ajena).success).toBe(false);
  });

  it('la integridad rechaza dos hermanos idénticos con decisiones distintas y acepta un mismo ID en el mismo eje (CC-004)', () => {
    const base = conjunto(EJEMPLO.map(validar));
    const [k1, k2] = base.casos!.casos.filter((k) => k.ejeId === 'D01');
    const mismaFirma = (c: NonNullable<typeof base.casos>) => {
      const a = c.casos.find((k) => k.id === k1!.id)!, b = c.casos.find((k) => k.id === k2!.id)!;
      b.pregunta = a.pregunta;
      b.opciones = structuredClone(a.opciones).reverse();
      return [a, b] as const;
    };
    const conflicto = structuredClone(base);
    const [a, b] = mismaFirma(conflicto.casos!);
    a.decisionId = 'D01-A';
    b.decisionId = 'D01-B';
    expect(comprobarIntegridad(conflicto).join(' | ')).toMatch(/marca otra decisión/);
    const iguales = structuredClone(base);
    for (const k of iguales.casos!.casos) if (k.ejeId === 'D01') k.decisionId = 'D01-UNA';
    expect(comprobarIntegridad(iguales).join(' | ')).not.toMatch(/decisión/);
  });

  it('la integridad detecta referencias rotas, hermanos cojos, exprés corta y escaños de más', () => {
    const base = conjunto(EJEMPLO.map(validar));
    const roto = structuredClone(base);
    roto.casos!.casos[0]!.ejeId = 'D09';
    roto.casos!.casos[1]!.hermanoId = 'CA-003';
    roto.casos!.casos[2]!.decisionId = 'MISMA';
    roto.casos!.casos.find((k) => k.ejeId !== roto.casos!.casos[2]!.ejeId && k.id !== 'CA-001')!.decisionId = 'MISMA';
    for (const k of roto.casos!.casos) if (k.ejeId === 'D04') k.expres = false;
    (roto.legislatura as ArchivoLegislatura).escanosTotales = 1;
    const problemas = comprobarIntegridad(roto).join('\n');
    expect(problemas).toMatch(/Caso CA-001: no existe el eje D09/);
    expect(problemas).toMatch(/no lo tiene como hermano/);
    expect(problemas).toMatch(/la decisión MISMA es del eje/);
    expect(problemas).toMatch(/Versión exprés: el eje D04/);
    expect(problemas).toMatch(/escaños repartidos de 1/);
    const sinEjes = structuredClone(base);
    (sinEjes.ejes as ArchivoEjes).temas[0]!.bloqueId = 'B09';
    expect(comprobarIntegridad(sinEjes).join('\n')).toMatch(/no existe el bloque B09/);
  });

  it('un voto se identifica por su legislatura: votos sucesivos no son duplicados; dos de la misma, sí (C-210)', () => {
    const base = conjunto(EJEMPLO.map(validar));
    const voto = base.posiciones!.posiciones.find((p) => p.canal === 'votos' && p.legislatura === 'XVI')!;
    const sucesivos = structuredClone(base);
    sucesivos.posiciones!.posiciones.push({ ...structuredClone(voto), legislatura: 'XV', valor: -1 });
    expect(comprobarIntegridad(sucesivos).join('\n')).not.toMatch(/repetida/);
    const repetidos = structuredClone(base);
    repetidos.posiciones!.posiciones.push({ ...structuredClone(voto), valor: -1 });
    expect(comprobarIntegridad(repetidos).join('\n')).toMatch(/\/votos\/XVI repetida/);
  });
});
