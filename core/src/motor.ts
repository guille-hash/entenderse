/**
 * Motor v0 de Entenderse (C-102). Junta la posición por eje y la comparación, y
 * prepara las lecturas del informe: criterio propio, coincidencias con las
 * propuestas lejanas y puentes. Método completo en spec/metodo.md.
 *
 * Determinista: misma entrada y misma semilla, mismo resultado. No usa la hora del
 * sistema: la fecha del resultado es la del registro de la persona.
 */
import type {
  ArchivoCandidaturas,
  ArchivoCasos,
  ArchivoEjes,
  ArchivoEnunciados,
  ArchivoFuentes,
  ArchivoPosiciones,
  Caso,
  Registro,
  Respuesta,
  Resultado,
} from '../../data/schemas/contrato.ts';
import { comparar, documentosDeFuentes, respaldosPorCaso, UMBRAL_ACUERDO, UMBRAL_SEPARACION, valoresPorCaso, type Canal } from './comparacion.ts';
import { aportes, decisionesDe, posiciones } from './posicion.ts';

export const VERSION_MOTOR = '0.10.0' as const;
/** Versión del contrato de datos que espera el motor (data/schemas/contrato.ts). */
export const VERSION_CONTRATO_MOTOR = '0.3.0' as const;
/** Semilla fija del remuestreo: el día de las elecciones, 29-11-2026. */
export const SEMILLA = 29112026;
export const REMUESTREOS = 2000;
export const NIVEL = 0.9;
/** Prioridad de canales para lo declarado: síntesis del manual, programa y declaraciones. */
export const CANALES_DECLARADO: readonly Canal[] = ['sintesis', 'programa', 'declaraciones'];
export const CANALES_VOTADO: readonly Canal[] = ['votos'];
const TOLERANCIA = 1e-9;

export interface DatosCandidaturas {
  candidaturas: ArchivoCandidaturas;
  enunciados: ArchivoEnunciados;
  posiciones: ArchivoPosiciones;
  /**
   * Fuentes (C-204, motor 0.8.0): si se dan, la cita única une la misma cita literal de dos fuentes del mismo
   * documento (`Fuente.documento`). Sin ellas, cada fuente es su propio documento.
   */
  fuentes?: ArchivoFuentes;
  /** Candidaturas de referencia (P-009); si falta, todas. */
  referencia?: readonly string[];
}

export interface EntradaMotor {
  ejes: ArchivoEjes;
  casos: ArchivoCasos;
  registro: Registro;
  candidaturas?: DatosCandidaturas;
}

export interface OpcionesMotor {
  semilla?: number;
  /** Remuestreos para los intervalos; 0 los desactiva (pruebas masivas). */
  remuestreos?: number;
  nivel?: number;
  /** Canales por orden de preferencia: lo declarado (por defecto) o lo votado. */
  canales?: readonly Canal[];
  /** Solo posiciones validadas por una persona (lanzamiento, D-017); en la beta, también las pendientes (P-022). */
  soloValidadas?: boolean;
  /**
   * Legislaturas cuyos votos cuentan en el canal «votos» (C-210). Si falta, cuentan todas; para «lo votado en esta
   * legislatura», pasa solo la de `data/legislatura.json`. Un voto histórico nunca cuenta como declarado.
   */
  legislaturas?: readonly string[];
}

/**
 * ¿Valida un archivo de la versión `contrato` con el contrato del motor? Misma versión mayor y, mientras la mayor
 * sea 0 (antes del lanzamiento), también la misma menor: en 0.x una menor puede romper la compatibilidad
 * (spec/contrato-datos.md §5).
 */
export function contratoCompatible(contrato: string, delMotor: string = VERSION_CONTRATO_MOTOR): boolean {
  const [mayor, menor] = contrato.split('.');
  const [mayorMotor, menorMotor] = delMotor.split('.');
  return mayor === mayorMotor && (mayor !== '0' || menor === menorMotor);
}

/**
 * Las evidencias de las candidaturas (enunciados y posiciones) tienen que ser del contrato del motor: un paquete
 * anterior a la 0.3.0 contaría votos como declaraciones y enunciados descartados como anclas (C-210). El motor se
 * niega a comparar con ellas en lugar de dar un resultado que diga 0.3.0. El registro de la persona no se comprueba:
 * sus respuestas guardadas siguen valiendo mientras sus casos conserven la versión.
 */
export function comprobarEvidencias(datos: DatosCandidaturas): void {
  const archivos = [datos.candidaturas.meta, datos.enunciados.meta, datos.posiciones.meta, ...(datos.fuentes ? [datos.fuentes.meta] : [])];
  const viejos = archivos.filter((m) => !contratoCompatible(m.contrato)).map((m) => `${m.tipo} (contrato ${m.contrato})`);
  if (viejos.length > 0) {
    throw new Error(`Evidencias de otro contrato: ${viejos.join(', ')}; el motor ${VERSION_MOTOR} espera el contrato ${VERSION_CONTRATO_MOTOR}. Regenera los datos con la fábrica.`);
  }
}

/** Respuestas que valen: de un caso que existe y de su versión actual. */
export function respuestasVigentes(respuestas: readonly Respuesta[], casos: ReadonlyMap<string, Caso>): Respuesta[] {
  return respuestas.filter((r) => {
    const caso = casos.get(r.casoId);
    if (!caso || caso.version !== r.casoVersion) return false;
    const opciones = r.tipo === 'opcion' ? [r.opcionId] : r.tipo === 'libre' ? r.parecidaA : [];
    return opciones.every((id) => caso.opciones.some((o) => o.id === id));
  });
}

export function calcular(entrada: EntradaMotor, opciones: OpcionesMotor = {}): Resultado {
  const semilla = opciones.semilla ?? SEMILLA;
  const remuestreos = opciones.remuestreos ?? REMUESTREOS;
  const nivel = opciones.nivel ?? NIVEL;
  const casos = new Map(entrada.casos.casos.map((c) => [c.id, c]));
  const respuestas = respuestasVigentes(entrada.registro.respuestas, casos);
  const ejes = posiciones(entrada.ejes.ejes, respuestas, casos, { semilla, remuestreos, nivel });

  const datos = entrada.candidaturas;
  if (datos) comprobarEvidencias(datos);
  const ejemplo = [entrada.ejes.meta, entrada.casos.meta, entrada.registro.meta, datos?.candidaturas.meta, datos?.posiciones.meta].some((m) => m?.datosDeEjemplo === true);
  const resultado: Resultado = {
    meta: {
      tipo: 'resultado',
      version: VERSION_MOTOR,
      contrato: VERSION_CONTRATO_MOTOR,
      fecha: entrada.registro.meta.fecha,
      generadoPor: 'core: calcular()',
      datosDeEjemplo: ejemplo,
    },
    versiones: {
      motor: VERSION_MOTOR,
      contrato: VERSION_CONTRATO_MOTOR,
      banco: entrada.casos.meta.version,
      datos: datos?.posiciones.meta.version ?? entrada.ejes.meta.version,
    },
    semilla,
    ejes,
    comparacion: null,
    criterioPropio: [],
    coincidenciasLejanas: [],
    puentes: [],
  };

  const usables = respuestas.filter((r) => r.tipo === 'opcion' || r.tipo === 'libre');
  if (usables.length === 0) {
    resultado.sinComparacion = respuestas.some((r) => r.tipo === 'no-claro') ? 'nada-claro' : 'sin-respuestas';
    return resultado;
  }
  if (!datos) return resultado;

  // Lo que respondió la persona en cada caso de un eje comparable (solo el eje del caso).
  const ejesEnOrden = [...new Set(entrada.ejes.ejes.filter((e) => e.uso === 'comparable').map((e) => e.id))];
  const comparables = new Set(ejesEnOrden);
  const persona = new Map<string, { valor: number; temaId: string; ejeId: string }>();
  for (const r of usables) {
    const caso = casos.get(r.casoId) as Caso;
    if (!comparables.has(caso.ejeId)) continue;
    const principal = aportes(r, caso).find((a) => a.ejeId === caso.ejeId);
    if (principal) persona.set(caso.id, { valor: principal.valor, temaId: caso.temaId, ejeId: caso.ejeId });
  }

  const opcionesValores = {
    canales: opciones.canales ?? CANALES_DECLARADO,
    soloValidadas: opciones.soloValidadas ?? false,
    ...(opciones.legislaturas ? { legislaturas: opciones.legislaturas } : {}),
    ...(datos.fuentes ? { documentoDe: documentosDeFuentes(datos.fuentes.fuentes) } : {}),
  };
  const valores = valoresPorCaso(entrada.casos.casos, datos.enunciados.enunciados, datos.posiciones.posiciones, opcionesValores);
  // Tres casos por eje con enunciados distintos: una sola declaración no cubre varias escenas (CC-002).
  const respaldos = respaldosPorCaso(entrada.casos.casos, datos.enunciados.enunciados, datos.posiciones.posiciones, opcionesValores);
  const referencia = datos.referencia ?? datos.candidaturas.candidaturas.map((c) => c.id);
  const candidaturas = [...referencia].sort();
  const bloqueDe = new Map(entrada.ejes.temas.map((t) => [t.id, t.bloqueId]));
  const importancia = new Map(Object.entries(entrada.registro.importancias));
  const c = comparar(persona, valores, candidaturas, bloqueDe, importancia, { semilla, remuestreos, nivel }, respaldos, ejesEnOrden, decisionesDe(entrada.casos.casos));
  resultado.comparacion = { candidaturas: c.candidaturas, empate: c.empate, empatadas: c.empatadas };

  const aptas = c.candidaturas.filter((x) => x.apta && x.coincidencia !== null);
  if (aptas.length === 0) {
    resultado.sinComparacion = 'cobertura-insuficiente';
    return resultado;
  }

  // Lecturas: criterio propio frente a las más cercanas; coincidencias y puentes con las más lejanas.
  // Si varias empatan en el máximo (o en el mínimo), cuentan todas: el resultado no depende de sus identificadores.
  const coincidencias0 = aptas.map((x) => x.coincidencia as number);
  const maximo = Math.max(...coincidencias0);
  const minimo = Math.min(...coincidencias0);
  const cercanas = aptas.filter((x) => (x.coincidencia as number) >= maximo - TOLERANCIA);
  resultado.criterioPropio = cercanas
    .flatMap((cercana) =>
      (c.pares.get(cercana.candidaturaId) ?? []).map((p) => ({ casoId: p.casoId, candidaturaId: cercana.candidaturaId, distancia: Math.abs(p.persona - p.candidatura) })),
    )
    .filter((x) => x.distancia >= UMBRAL_SEPARACION - TOLERANCIA)
    .sort((a, b) => b.distancia - a.distancia || a.casoId.localeCompare(b.casoId) || a.candidaturaId.localeCompare(b.candidaturaId));

  if (minimo < maximo - TOLERANCIA) {
    const lejanas = aptas.filter((x) => (x.coincidencia as number) <= minimo + TOLERANCIA);
    const casosDe = new Map(entrada.casos.casos.map((k) => [k.id, k.temaId]));
    const coincidencias: { casoId: string; candidaturaId: string }[] = [];
    for (const l of lejanas) {
      for (const p of c.pares.get(l.candidaturaId) ?? []) {
        if (Math.abs(p.persona - p.candidatura) <= UMBRAL_ACUERDO + TOLERANCIA) coincidencias.push({ casoId: p.casoId, candidaturaId: l.candidaturaId });
      }
    }
    coincidencias.sort((a, b) => a.casoId.localeCompare(b.casoId) || a.candidaturaId.localeCompare(b.candidaturaId));
    resultado.coincidenciasLejanas = coincidencias;
    const porTema = new Map<string, Set<string>>();
    for (const x of coincidencias) {
      const tema = casosDe.get(x.casoId) as string;
      porTema.set(tema, new Set([...(porTema.get(tema) ?? []), x.casoId]));
    }
    resultado.puentes = [...porTema.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([temaId, s]) => ({ temaId, casos: [...s].sort() }));
  }
  return resultado;
}
