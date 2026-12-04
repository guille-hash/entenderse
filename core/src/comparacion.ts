/**
 * Comparación con las candidaturas (C-102; spec/metodo.md §3 y §4).
 *
 * - Valor de una candidatura en un caso: media de sus posiciones en los enunciados que
 *   anclan el caso, en la dirección del eje del caso. Un vacío no es un 0: sin posición
 *   documentada, la candidatura no tiene valor en ese caso.
 * - Base común: casos de ejes comparables con respuesta de la persona y valor de la candidatura.
 * - Método principal: distancia media dentro de cada tema, ponderada por la importancia
 *   del bloque, en una escala de 0 a 4, como porcentaje de coincidencia con su intervalo.
 * - Contraste: distancia euclídea media por ejes y porcentaje simple de acuerdos.
 * - Empate: si el primer puesto cambia entre métodos o los intervalos se solapan.
 */
import type { Caso, ComparacionCandidatura, Enunciado, Posicion } from '../../data/schemas/contrato.ts';
import { cuantil, generador } from './azar.ts';

export type Canal = Posicion['canal'];

export const ESCALA = 4;
/** Cobertura mínima: tres casos por eje en tres ejes comparables (como en el manual del 29-N). */
export const MINIMO_CASOS_POR_EJE = 3;
export const MINIMO_EJES_COMPARABLES = 3;
/** «Del mismo lado»: una diferencia de un punto o menos. */
export const UMBRAL_ACUERDO = 1;
/** «Te separas»: una diferencia de dos puntos o más. */
export const UMBRAL_SEPARACION = 2;
/** Importancia de un bloque que la persona no ha movido: la web y el motor la leen igual (`?? 1`). */
export const IMPORTANCIA_POR_DEFECTO = 1;
const TOLERANCIA = 1e-9;

export interface OpcionesValores {
  canales: readonly Canal[];
  soloValidadas: boolean;
  /** Si se da, solo cuentan los votos de estas legislaturas. */
  legislaturas?: readonly string[];
  /**
   * Documento de cada fuente que lo comparte con otra (`Fuente.documento`, motor 0.8.0): fuenteId → fuente que
   * representa el documento. La misma cita literal en dos fuentes del mismo documento es una sola declaración. Las
   * fuentes que no están son su propio documento.
   */
  documentoDe?: ReadonlyMap<string, string>;
}

/** Fuente → documento, a partir de las fuentes que declaran `documento` (C-204). */
export function documentosDeFuentes(fuentes: readonly { id: string; documento?: string | undefined }[]): Map<string, string> {
  return new Map(fuentes.filter((f) => f.documento !== undefined).map((f) => [f.id, f.documento as string]));
}

/**
 * Forma comparable de una cita literal (C-204, motor 0.7.0): Unicode NFC, espacios colapsados y
 * recortados y sin la puntuación ni los espacios del final (punto, comillas de cierre, puntos
 * suspensivos…). Dos citas que solo difieren en eso son el mismo fragmento (auditoría de paráfrasis del
 * 4-dic). Si no queda texto, cuenta como sin cita.
 */
export function normalizarCita(cita: string | undefined): string | undefined {
  const texto = cita?.normalize('NFC').replace(/\s+/gu, ' ').trim().replace(/[\s\p{P}]+$/u, '');
  return texto ? texto : undefined;
}

/** Número de una legislatura en romanos (XV → 15); 0 si falta o no es válido. */
export function numeroRomano(romano: string | undefined): number {
  if (!romano || !/^[IVXLC]+$/.test(romano)) return 0;
  const valor: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100 };
  let total = 0;
  for (let i = 0; i < romano.length; i += 1) {
    const actual = valor[romano[i] as string] as number;
    const siguiente = valor[romano[i + 1] ?? ''] ?? 0;
    total += actual < siguiente ? -actual : actual;
  }
  return total;
}

/** Valor de cada candidatura en cada caso y los enunciados que lo respaldan. */
export interface ValorRespaldado {
  valor: number;
  /**
   * Una etiqueta por cada declaración que forma el valor, ordenadas: el enunciado de id menor cuya posición
   * la cita (C-204), aunque no sea ancla de este caso. Sin citas repetidas, los enunciados que lo forman.
   */
  respaldos: string[];
}

/** Valor de cada candidatura en cada caso: candidatura → caso → valor en el eje del caso. */
export function valoresPorCaso(
  casos: readonly Caso[],
  enunciados: readonly Enunciado[],
  posiciones: readonly Posicion[],
  opciones: OpcionesValores,
): Map<string, Map<string, number>> {
  const salida = new Map<string, Map<string, number>>();
  for (const [id, valores] of valoresRespaldados(casos, enunciados, posiciones, opciones)) {
    salida.set(id, new Map([...valores].map(([caso, v]) => [caso, v.valor])));
  }
  return salida;
}

/** Enunciados que respaldan el valor de cada candidatura en cada caso (CC-002): candidatura → caso → enunciados. */
export function respaldosPorCaso(
  casos: readonly Caso[],
  enunciados: readonly Enunciado[],
  posiciones: readonly Posicion[],
  opciones: OpcionesValores,
): Map<string, Map<string, string[]>> {
  const salida = new Map<string, Map<string, string[]>>();
  for (const [id, valores] of valoresRespaldados(casos, enunciados, posiciones, opciones)) {
    salida.set(id, new Map([...valores].map(([caso, v]) => [caso, v.respaldos])));
  }
  return salida;
}

/**
 * Declaración de cada posición elegida (C-204, motor 0.9.0): clave `candidatura\0enunciado` → identificador de su
 * declaración. Une, dentro de cada candidatura, la misma cita literal del mismo documento (`normalizarCita` y
 * `documentoDe`) y el mismo código `declaracion` (paráfrasis revisada), encadenando las dos reglas. El identificador es la
 * clave menor del conjunto, así que no depende del orden. Las posiciones deben ser una por candidatura y enunciado (las
 * elegidas); la integridad usa la misma función para comprobar los signos de cada declaración.
 */
export function declaracionesDe(elegidas: Iterable<Posicion>, documentoDe?: ReadonlyMap<string, string>): Map<string, string> {
  const lista = [...elegidas];
  const padre = new Map<string, string>();
  const raiz = (x: string): string => {
    let r = x;
    while (padre.get(r) !== r) r = padre.get(r) as string;
    padre.set(x, r);
    return r;
  };
  const primeroCon = new Map<string, string>();
  for (const p of lista) {
    const propio = `${p.candidaturaId}\u0000${p.enunciadoId}`;
    padre.set(propio, padre.get(propio) ?? propio);
    const texto = normalizarCita(p.cita?.cita);
    const claves: string[] = [];
    if (texto) claves.push(`${p.candidaturaId}\u0000cita\u0000${documentoDe?.get(p.cita!.fuenteId) ?? p.cita!.fuenteId}\u0000${texto}`);
    if (p.declaracion !== undefined) claves.push(`${p.candidaturaId}\u0000declaracion\u0000${p.declaracion}`);
    for (const k of claves) {
      const otro = primeroCon.get(k);
      if (otro === undefined) {
        primeroCon.set(k, propio);
        continue;
      }
      const ra = raiz(otro);
      const rb = raiz(propio);
      if (ra !== rb) padre.set(ra < rb ? rb : ra, ra < rb ? ra : rb);
    }
  }
  return new Map(lista.map((p) => [`${p.candidaturaId}\u0000${p.enunciadoId}`, raiz(`${p.candidaturaId}\u0000${p.enunciadoId}`)]));
}

function valoresRespaldados(
  casos: readonly Caso[],
  enunciados: readonly Enunciado[],
  posiciones: readonly Posicion[],
  opciones: OpcionesValores,
): Map<string, Map<string, ValorRespaldado>> {
  const porEnunciado = new Map(enunciados.map((e) => [e.id, e]));
  const elegida = new Map<string, Posicion>();
  const prioridad = (canal: Canal) => {
    const i = opciones.canales.indexOf(canal);
    return i === -1 ? Number.POSITIVE_INFINITY : i;
  };
  const admitida = (p: Posicion) =>
    p.procedencia.validacion.estado !== 'rechazada' &&
    // En el lanzamiento solo cuentan las posiciones que validó o corrigió el politólogo (D-017; spec/metodo.md §3.1).
    !(opciones.soloValidadas && !(['validada', 'corregida'].includes(p.procedencia.validacion.estado) && p.procedencia.validacion.rol === 'politologo')) &&
    prioridad(p.canal) !== Number.POSITIVE_INFINITY &&
    !(p.canal === 'votos' && opciones.legislaturas && !opciones.legislaturas.includes(p.legislatura ?? ''));
  // Votos: primero se elige la legislatura más reciente entre los admitidos, sea cual sea el orden de las filas,
  // y solo después se mira el valor. Una abstención en ella deja la postura desconocida y no hereda el voto
  // de una legislatura anterior (C-210). Dos votos de la misma legislatura los rechaza la integridad.
  const ultimoVoto = new Map<string, Posicion>();
  for (const p of posiciones) {
    if (p.canal !== 'votos' || !admitida(p)) continue;
    const clave = `${p.candidaturaId}\u0000${p.enunciadoId}`;
    const previo = ultimoVoto.get(clave);
    if (!previo || numeroRomano(p.legislatura) > numeroRomano(previo.legislatura)) ultimoVoto.set(clave, p);
  }
  for (const p of posiciones) {
    if (p.valor === null || !admitida(p)) continue;
    const clave = `${p.candidaturaId}\u0000${p.enunciadoId}`;
    if (p.canal === 'votos' && ultimoVoto.get(clave) !== p) continue;
    const previa = elegida.get(clave);
    if (!previa || prioridad(p.canal) < prioridad(previa.canal)) elegida.set(clave, p);
  }
  // Identidad de declaraciones (C-204; desde el motor 0.7.0, sin la puntuación del final; desde el 0.8.0, por documento;
  // desde el 0.9.0, también por `Posicion.declaracion`): dos enunciados cuya posición elegida cita el mismo fragmento literal
  // del mismo documento, o que la fábrica marca con la misma declaración (paráfrasis revisada), son una sola declaración de
  // la candidatura. Las dos reglas se encadenan (unión de conjuntos). Cuentan como un solo respaldo (el enunciado de id
  // menor la representa en todos los casos) y, dentro de un caso, pesan una vez.
  const declaracion = declaracionesDe(elegida.values(), opciones.documentoDe);
  const representante = new Map<string, string>();
  for (const p of elegida.values()) {
    const d = declaracion.get(`${p.candidaturaId}\u0000${p.enunciadoId}`) as string;
    const previo = representante.get(d);
    if (previo === undefined || p.enunciadoId < previo) representante.set(d, p.enunciadoId);
  }
  const candidaturas = new Set([...elegida.values()].map((p) => p.candidaturaId));
  const salida = new Map<string, Map<string, ValorRespaldado>>();
  for (const candidatura of candidaturas) {
    const valores = new Map<string, ValorRespaldado>();
    for (const caso of casos) {
      // Por declaración: suma y número de anclas que la citan en este caso.
      const porDeclaracion = new Map<string, { suma: number; n: number }>();
      // Un ancla repetida cuenta una vez: la integridad la rechaza y el cálculo no depende de ello.
      for (const ancla of new Set(caso.anclas)) {
        const e = porEnunciado.get(ancla);
        const p = elegida.get(`${candidatura}\u0000${ancla}`);
        // Un enunciado que el método descarta para proyectar posturas no sirve de ancla (CC-001).
        if (!e || e.aptoProyeccion === false || !p || p.valor === null) continue;
        const direccion = e.ejeId === caso.ejeId ? e.direccion : e.ejeSecundario?.ejeId === caso.ejeId ? e.ejeSecundario.direccion : 0;
        if (direccion === 0) continue;
        const d = declaracion.get(`${candidatura}\u0000${ancla}`) as string;
        const acumulado = porDeclaracion.get(d) ?? { suma: 0, n: 0 };
        acumulado.suma += direccion * p.valor;
        acumulado.n += 1;
        porDeclaracion.set(d, acumulado);
      }
      if (porDeclaracion.size === 0) continue;
      // Cada declaración aporta la media de sus anclas; el caso, la media de sus declaraciones.
      const medias = [...porDeclaracion.values()].map((x) => x.suma / x.n);
      const respaldos = [...new Set([...porDeclaracion.keys()].map((d) => representante.get(d) as string))].sort();
      valores.set(caso.id, { valor: medias.reduce((s, x) => s + x, 0) / medias.length, respaldos });
    }
    salida.set(candidatura, valores);
  }
  return salida;
}

/**
 * Casos con respaldo distinto (CC-002): el mayor número de casos a los que se puede asignar
 * un enunciado distinto de entre los que respaldan su valor (emparejamiento máximo, Kuhn).
 * Dos escenas apoyadas en una sola declaración cuentan una vez. El resultado no depende del
 * orden de los casos ni de los identificadores.
 */
export function casosConRespaldoDistinto(respaldos: readonly (readonly string[])[]): number {
  const duenoDe = new Map<string, number>();
  const intentar = (caso: number, vistos: Set<string>): boolean => {
    for (const e of respaldos[caso] as readonly string[]) {
      if (vistos.has(e)) continue;
      vistos.add(e);
      const dueno = duenoDe.get(e);
      if (dueno === undefined || intentar(dueno, vistos)) {
        duenoDe.set(e, caso);
        return true;
      }
    }
    return false;
  };
  let total = 0;
  for (let i = 0; i < respaldos.length; i += 1) if (intentar(i, new Set())) total += 1;
  return total;
}

/** Un caso de la base común: lo que respondió la persona y el valor de la candidatura. */
export interface Par {
  casoId: string;
  temaId: string;
  ejeId: string;
  persona: number;
  candidatura: number;
  /**
   * Declaraciones que respaldan el valor de la candidatura en este caso (`respaldosPorCaso`; C-204, motor 0.10.0). Con
   * ellas, cada media reparte el peso por declaración dentro de su unidad (`pesosEnGrupos`). Si faltan, el caso pesa 1.
   */
  respaldos?: readonly string[];
}

/**
 * Peso de cada caso de un grupo según sus declaraciones (C-204, motor 0.10.0): cada caso reparte su unidad a partes
 * iguales entre las declaraciones que respaldan su valor, y cada declaración divide su parte entre los casos del grupo que
 * respalda. Así una declaración aporta en el grupo como mucho el peso de un caso, la respalde una escena o varias; un
 * caso cuyas declaraciones no respaldan otro del grupo pesa 1, y sin declaraciones compartidas todo pesa 1. Un caso sin
 * respaldos pesa 1. No depende del orden de los casos ni de las etiquetas.
 */
export function pesosPorDeclaracion(respaldos: readonly (readonly string[])[]): number[] {
  const casosDe = new Map<string, number>();
  for (const r of respaldos) for (const d of new Set(r)) casosDe.set(d, (casosDe.get(d) ?? 0) + 1);
  return respaldos.map((r) => {
    const propias = [...new Set(r)];
    if (propias.length === 0) return 1;
    return propias.reduce((s, d) => s + 1 / (casosDe.get(d) as number), 0) / propias.length;
  });
}

/**
 * Pesos por declaración dentro de cada grupo (`clave`: el tema, el eje o uno solo), calculados sobre la base completa
 * `pares`: el peso de un caso solo depende de los casos con los que se promedia. En el remuestreo se usan los mismos.
 */
function pesosEnGrupos(pares: readonly Par[], clave: (p: Par) => string): number[] {
  const grupos = new Map<string, number[]>();
  pares.forEach((p, i) => {
    const grupo = grupos.get(clave(p));
    if (grupo) grupo.push(i);
    else grupos.set(clave(p), [i]);
  });
  const salida = pares.map(() => 1);
  for (const indices of grupos.values()) {
    const pesos = pesosPorDeclaracion(indices.map((i) => (pares[i] as Par).respaldos ?? []));
    indices.forEach((i, k) => {
      salida[i] = pesos[k] as number;
    });
  }
  return salida;
}

/** Peso de cada tema: la importancia de su bloque, repartida entre los temas del bloque presentes. */
function pesosDeTemas(temasPresentes: ReadonlySet<string>, bloqueDe: ReadonlyMap<string, string>, importancia: ReadonlyMap<string, number>) {
  const temasPorBloque = new Map<string, number>();
  for (const t of temasPresentes) {
    const b = bloqueDe.get(t) ?? '';
    temasPorBloque.set(b, (temasPorBloque.get(b) ?? 0) + 1);
  }
  const pesos = new Map<string, number>();
  for (const t of temasPresentes) {
    const b = bloqueDe.get(t) ?? '';
    pesos.set(t, (importancia.get(b) ?? IMPORTANCIA_POR_DEFECTO) / (temasPorBloque.get(b) as number));
  }
  const total = [...pesos.values()].reduce((s, p) => s + p, 0);
  if (total <= 0) for (const t of temasPresentes) pesos.set(t, 1);
  return pesos;
}

/** Pesos por declaración de cada par dentro de su tema, los que usa `distanciaPrincipal` (C-204, motor 0.10.0). */
export const pesosPorTema = (pares: readonly Par[]): number[] => pesosEnGrupos(pares, (p) => p.temaId);

/**
 * Distancia del método principal (0 a 4) sobre una lista de pares. `pesosPares` son los de `pesosPorTema(pares)`; se pasan
 * ya calculados en el remuestreo, porque siempre son los de la base completa, y si faltan se calculan aquí.
 */
export function distanciaPrincipal(
  pares: readonly Par[],
  bloqueDe: ReadonlyMap<string, string>,
  importancia: ReadonlyMap<string, number>,
  indices?: readonly number[],
  pesosPares?: readonly number[],
): number {
  const porTema = new Map<string, { suma: number; n: number }>();
  const n = indices ? indices.length : pares.length;
  // Pesos por declaración dentro de cada tema, sobre la base completa (C-204, motor 0.10.0).
  const peso = pesosPares ?? pesosPorTema(pares);
  for (let i = 0; i < n; i += 1) {
    const k = indices ? (indices[i] as number) : i;
    const p = pares[k] as Par;
    const t = porTema.get(p.temaId) ?? { suma: 0, n: 0 };
    const w = peso[k] as number;
    t.suma += w * Math.abs(p.persona - p.candidatura);
    t.n += w;
    porTema.set(p.temaId, t);
  }
  const pesos = pesosDeTemas(new Set(porTema.keys()), bloqueDe, importancia);
  let suma = 0;
  let total = 0;
  for (const [tema, { suma: s, n: k }] of porTema) {
    const w = pesos.get(tema) as number;
    suma += w * (s / k);
    total += w;
  }
  return suma / total;
}

export const aCoincidencia = (distancia: number) => 100 * (1 - distancia / ESCALA);

/**
 * Distancia euclídea media por ejes (raíz de la media de los cuadrados de las diferencias de medias por eje). Cada media de
 * eje reparte el peso por declaración dentro del eje (C-204, motor 0.10.0).
 */
export function distanciaEuclidea(pares: readonly Par[]): number {
  const porEje = new Map<string, { p: number; c: number; n: number }>();
  const peso = pesosEnGrupos(pares, (p) => p.ejeId);
  for (const [i, x] of pares.entries()) {
    const e = porEje.get(x.ejeId) ?? { p: 0, c: 0, n: 0 };
    const w = peso[i] as number;
    e.p += w * x.persona;
    e.c += w * x.candidatura;
    e.n += w;
    porEje.set(x.ejeId, e);
  }
  let suma = 0;
  for (const { p, c, n } of porEje.values()) suma += (p / n - c / n) ** 2;
  return Math.sqrt(suma / porEje.size);
}

/**
 * Porcentaje simple de acuerdos: peso de los casos del mismo lado (diferencia de un punto o menos) sobre el peso total,
 * con el peso por declaración sobre toda la base (C-204, motor 0.10.0).
 */
export function porcentajeAcuerdos(pares: readonly Par[]): number {
  let acuerdo = 0;
  let total = 0;
  const peso = pesosEnGrupos(pares, () => '');
  for (const [i, x] of pares.entries()) {
    const w = peso[i] as number;
    total += w;
    if (Math.abs(x.persona - x.candidatura) <= UMBRAL_ACUERDO + TOLERANCIA) acuerdo += w;
  }
  return (100 * acuerdo) / total;
}

/** Si dos márgenes se solapan, con la misma tolerancia que los puestos (C-204, motor 0.10.0: pesos fraccionarios). */
export function solapan(a: readonly [number, number] | null | undefined, b: readonly [number, number] | null | undefined): boolean {
  return !!a && !!b && a[0] <= b[1] + TOLERANCIA && b[0] <= a[1] + TOLERANCIA;
}

/** Puesto con empates compartidos (1, 2, 2, 4): `mejor` dice si un valor es mejor que otro. */
function puestos(valores: ReadonlyMap<string, number>, mayorEsMejor: boolean): Map<string, number> {
  const salida = new Map<string, number>();
  for (const [id, v] of valores) {
    let mejores = 0;
    for (const w of valores.values()) if (mayorEsMejor ? w > v + TOLERANCIA : w < v - TOLERANCIA) mejores += 1;
    salida.set(id, mejores + 1);
  }
  return salida;
}

/**
 * Orden fijo de cada decisión en el sorteo (C-205): el menor identificador de caso que la repite en todo el
 * banco, respondido o no. No depende de qué hermano se respondiera ni del nombre de la marca `decisionId`.
 */
export function ordenDecisiones(decisionDe?: ReadonlyMap<string, string>): Map<string, string> {
  const salida = new Map<string, string>();
  for (const [casoId, clave] of decisionDe ?? []) {
    const actual = salida.get(clave);
    if (actual === undefined || casoId.localeCompare(actual) < 0) salida.set(clave, casoId);
  }
  return salida;
}

export interface OpcionesComparacion {
  semilla: number;
  remuestreos: number;
  nivel: number;
}

export interface Comparacion {
  candidaturas: ComparacionCandidatura[];
  empate: boolean;
  empatadas: string[];
  pares: Map<string, Par[]>;
}

export function comparar(
  persona: ReadonlyMap<string, { valor: number; temaId: string; ejeId: string }>,
  valores: ReadonlyMap<string, ReadonlyMap<string, number>>,
  candidaturas: readonly string[],
  bloqueDe: ReadonlyMap<string, string>,
  importancia: ReadonlyMap<string, number>,
  opciones: OpcionesComparacion,
  /** Enunciados que respaldan cada valor (CC-002). Si se dan, un eje solo es comparable con tres casos de respaldo distinto. */
  respaldos?: ReadonlyMap<string, ReadonlyMap<string, readonly string[]>>,
  /**
   * Ejes comparables en el orden del mapa (CC-006). Si se dan, el desglose de cobertura los lista todos,
   * con ceros; si no, solo los ejes con algún caso en común, por identificador. Un eje con casos en común
   * que no esté en la lista se añade al final, por identificador: el desglose siempre suma `casosComunes`.
   */
  ejesEnOrden?: readonly string[],
  /**
   * Clave de la decisión de cada caso (`decisionesDe`, C-205). Si se da, el remuestreo sortea decisiones
   * completas: los casos que repiten una decisión entran o salen juntos, en el lugar de su menor caso en el
   * banco (por eso el mapa debe cubrir todo el banco). La decisión ocupa el mismo lugar conteste la persona
   * una escena u otra; las cifras solo se conservan con escenas equivalentes. Repetir igual todas las
   * decisiones no estrecha el margen solo si siguen siendo aptas las mismas propuestas: una escena nueva puede
   * dar porcentaje a otra (revisión del #119). Repetir solo algunas puede moverlo, porque cada escena pesa en
   * la muestra (P-049). Sin repetidas, el sorteo es el mismo que por caso (ensayo X-205 de Codex).
   */
  decisionDe?: ReadonlyMap<string, string>,
): Comparacion {
  const pares = new Map<string, Par[]>();
  const resultados: ComparacionCandidatura[] = [];
  const principal = new Map<string, number>();
  const euclidea = new Map<string, number>();
  const acuerdos = new Map<string, number>();

  // Muestras comunes: se sortean una vez sobre las decisiones de la persona, con la semilla del cálculo.
  // Cada decisión es un grupo de casos (los que la repiten), ordenado por el menor caso de esa decisión en
  // todo el banco, haya respondido la persona ese caso o su hermano (revisión de Codex del #114). Sin
  // repetidas, cada grupo es un caso y el sorteo coincide con el de un caso por extracción.
  const ordenDe = ordenDecisiones(decisionDe);
  const casosPersona = [...persona.keys()].sort((a, b) => a.localeCompare(b));
  const grupos = new Map<string, { orden: string; indices: number[] }>();
  casosPersona.forEach((casoId, i) => {
    const clave = decisionDe?.get(casoId) ?? casoId;
    const g = grupos.get(clave) ?? { orden: ordenDe.get(clave) ?? casoId, indices: [] };
    g.indices.push(i);
    grupos.set(clave, g);
  });
  const unidades = [...grupos.values()].sort((a, b) => a.orden.localeCompare(b.orden)).map((g) => g.indices);
  const muestras: number[][] = [];
  if (opciones.remuestreos > 0 && unidades.length > 0) {
    const azar = generador(opciones.semilla);
    for (let r = 0; r < opciones.remuestreos; r += 1) {
      const muestra: number[] = [];
      for (let i = 0; i < unidades.length; i += 1) muestra.push(...(unidades[Math.floor(azar() * unidades.length)] as number[]));
      muestras.push(muestra);
    }
  }

  for (const id of candidaturas) {
    const suyos = valores.get(id) ?? new Map<string, number>();
    const lista: Par[] = [];
    // Orden fijo por caso: el remuestreo no depende del orden en que se respondió.
    for (const [casoId, p] of [...persona].sort(([a], [b]) => a.localeCompare(b))) {
      const c = suyos.get(casoId);
      if (c !== undefined) lista.push({ casoId, temaId: p.temaId, ejeId: p.ejeId, persona: p.valor, candidatura: c });
    }
    // Con respaldos, cada media reparte el peso por declaración dentro de su unidad (C-204, motor 0.10.0).
    if (respaldos) for (const x of lista) x.respaldos = respaldos.get(id)?.get(x.casoId) ?? [];
    pares.set(id, lista);
    // Cobertura por eje: casos en común o, con respaldos, casos con un enunciado distinto cada uno (CC-002).
    const porEje = new Map<string, (readonly string[])[]>();
    for (const x of lista) {
      // Sin mapa, cada caso es su propio respaldo; con mapa, un caso ausente no tiene respaldo.
      const r = respaldos ? (respaldos.get(id)?.get(x.casoId) ?? []) : [x.casoId];
      porEje.set(x.ejeId, [...(porEje.get(x.ejeId) ?? []), r]);
    }
    // Desglose por eje (CC-006): solo recuentos, sin enunciados ni fuentes, para decir qué eje no llega al mínimo.
    const presentes = [...porEje.keys()].sort((a, b) => a.localeCompare(b));
    const ordenEjes = ejesEnOrden ? [...new Set([...ejesEnOrden, ...presentes])] : presentes;
    const coberturaPorEje = ordenEjes.map((ejeId) => {
      const r = porEje.get(ejeId) ?? [];
      return { ejeId, casos: r.length, conRespaldo: casosConRespaldoDistinto(r) };
    });
    const ejesComparables = coberturaPorEje.filter((e) => e.conRespaldo >= MINIMO_CASOS_POR_EJE).length;
    const apta = ejesComparables >= MINIMO_EJES_COMPARABLES;

    const porTemaMapa = new Map<string, { suma: number; n: number; casos: number }>();
    const pesoEnTema = pesosEnGrupos(lista, (p) => p.temaId);
    for (const [i, x] of lista.entries()) {
      const t = porTemaMapa.get(x.temaId) ?? { suma: 0, n: 0, casos: 0 };
      const w = pesoEnTema[i] as number;
      t.suma += w * Math.abs(x.persona - x.candidatura);
      t.n += w;
      t.casos += 1;
      porTemaMapa.set(x.temaId, t);
    }
    const porTema = [...porTemaMapa.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([temaId, { suma, n, casos }]) => ({ temaId, coincidencia: aCoincidencia(suma / n), casos }));

    if (!apta) {
      resultados.push({ candidaturaId: id, apta, coincidencia: null, intervalo: null, casosComunes: lista.length, ejesComparables, coberturaPorEje, porTema, puestos: null });
      continue;
    }
    const pesosLista = pesosPorTema(lista);
    const distancia = distanciaPrincipal(lista, bloqueDe, importancia, undefined, pesosLista);
    // Las mismas muestras de casos para todas las candidaturas: el intervalo no depende de su nombre (intercambio de etiquetas).
    let intervalo: [number, number] | null = null;
    if (muestras.length > 0) {
      const posicion = new Map(lista.map((p, i) => [p.casoId, i]));
      const valoresMuestra: number[] = [];
      for (const muestra of muestras) {
        const indices = muestra.map((k) => posicion.get(casosPersona[k] as string)).filter((x): x is number => x !== undefined);
        if (indices.length > 0) valoresMuestra.push(aCoincidencia(distanciaPrincipal(lista, bloqueDe, importancia, indices, pesosLista)));
      }
      valoresMuestra.sort((a, b) => a - b);
      const cola = (1 - opciones.nivel) / 2;
      if (valoresMuestra.length > 0) intervalo = [cuantil(valoresMuestra, cola), cuantil(valoresMuestra, 1 - cola)];
    }
    principal.set(id, aCoincidencia(distancia));
    euclidea.set(id, distanciaEuclidea(lista));
    acuerdos.set(id, porcentajeAcuerdos(lista));
    resultados.push({ candidaturaId: id, apta, coincidencia: aCoincidencia(distancia), intervalo, casosComunes: lista.length, ejesComparables, coberturaPorEje, porTema, puestos: null });
  }

  const rPrincipal = puestos(principal, true);
  const rEuclidea = puestos(euclidea, false);
  const rAcuerdos = puestos(acuerdos, true);
  for (const r of resultados) {
    if (!r.apta) continue;
    r.puestos = { principal: rPrincipal.get(r.candidaturaId) as number, euclidea: rEuclidea.get(r.candidaturaId) as number, acuerdos: rAcuerdos.get(r.candidaturaId) as number };
  }

  // Empate: primeros de cualquier método, más quien solape su intervalo con el primero del principal.
  const aptas = resultados.filter((r) => r.apta);
  const empatadas = new Set<string>();
  if (aptas.length > 1) {
    for (const r of aptas) if (r.puestos && (r.puestos.principal === 1 || r.puestos.euclidea === 1 || r.puestos.acuerdos === 1)) empatadas.add(r.candidaturaId);
    const primeras = aptas.filter((r) => r.puestos?.principal === 1);
    for (const p of primeras) {
      if (!p.intervalo) continue;
      for (const r of aptas) {
        if (solapan(r.intervalo, p.intervalo)) empatadas.add(r.candidaturaId);
      }
    }
  }
  const lista = [...empatadas].sort();
  return { candidaturas: resultados, empate: lista.length > 1, empatadas: lista.length > 1 ? lista : [], pares };
}
