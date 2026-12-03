/**
 * Plantillas fijas del informe de criterio sin IA (C-206 parte 2, spec/metodo.md §4.2).
 *
 * Las cuatro secciones personales (spec/producto-v2.md §6.3) salen del resultado del motor, de los polos
 * de cada eje y de las respuestas de la persona, con los textos de `content/textos/informe.json`. Ningún
 * texto depende del nombre de un polo ni de su lado: invertir un eje (sus polos y los valores de sus
 * opciones) deja el informe igual. La IA (C-301) puede reescribir estas secciones; estas plantillas son su
 * respaldo y el informe de quien no la use.
 */
import type { ArchivoCasos, ArchivoEjes, Caso, Eje, Registro, Resultado } from '../../data/schemas/contrato.ts';
import { NIVEL, REMUESTREOS, respuestasVigentes } from './motor.ts';
import type { Apartado, LineaTexto } from './plantillas.ts';
import { rellenar } from './plantillas.ts';
import { aportes, decisionesDe, MINIMO_RESPUESTAS_EJE, posicionPorDecisiones } from './posicion.ts';
import { IMPORTANCIA_POR_DEFECTO } from './comparacion.ts';

/** Textos que usan estas plantillas; `content/textos/informe.json` tiene que traerlos todos. */
export const TEXTOS_INFORME = [
  'informe.titulo',
  'informe.intro',
  'informe.autoria-plantilla',
  'informe.seccion-frase',
  'informe.frase-defiendes',
  'informe.frase-importa',
  'informe.frase-no-quieres',
  'informe.frase-y',
  'informe.sin-frase',
  'informe.frase-mixta',
  'informe.seccion-define',
  'informe.seccion-define-explica',
  'informe.define-eje',
  'informe.define-opcion',
  'informe.define-palabras',
  'informe.sin-define',
  'informe.sin-firmes',
  'informe.seccion-abiertos',
  'informe.seccion-abiertos-explica',
  'informe.abierto',
  'informe.unidad-caso',
  'informe.unidad-casos',
  'informe.sin-abiertos',
  'informe.seccion-preguntas',
  'informe.seccion-preguntas-explica',
  'informe.pregunta-acercarte',
  'informe.pregunta-decidirte',
  'informe.pregunta-escuchar',
  'informe.pregunta-general-1',
  'informe.pregunta-general-2',
  'informe.pregunta-general-3',
  'informe.como-leer',
  'informe.como-leer-metodo',
  'informe.como-leer-limites',
  'informe.como-leer-fechas',
] as const;

/** Como mucho, cuántos ejes firmes entran en «Lo que te define», y cuántas opciones por eje. */
export const MAXIMO_EJES_DEFINE = 3;
export const MAXIMO_OPCIONES_EJE = 2;
/** Sin intervalo calculado (sin remuestreo), un eje es firme desde esta distancia al centro. */
export const FIRMEZA_SIN_MARGEN = 1;

export interface EntradaInforme {
  resultado: Resultado;
  ejes: ArchivoEjes;
  casos: ArchivoCasos;
  registro: Registro;
  /** Textos por id, en la lengua de la persona (ver `textosPorId`). */
  textos: Readonly<Record<string, string>>;
  versionDatos: string;
  /** Fecha de los datos ya escrita para la persona («2-dic-2026»). */
  fechaDatos: string;
}

export interface InformeRedactado {
  titulo: string;
  intro: string;
  autoria: string;
  frase: { titulo: string; texto: string };
  define: Apartado;
  abiertos: Apartado;
  preguntas: Apartado;
  comoLeer: { titulo: string; lineas: LineaTexto[] };
  /**
   * Con qué se juzgó la firmeza de cada eje (CC-005), en el orden del resultado. Solo cifras: ninguna
   * respuesta ni texto de la persona. La web lo usa para explicar por qué un punto lejos del centro
   * puede no salir como firme.
   */
  firmeza: FirmezaEje[];
}

/**
 * Juicio de firmeza de un eje (CC-005). Las comprobaciones se hacen en este orden y el juicio nombra la
 * primera que impide la firmeza:
 * - `sin-posicion`: el eje no es informable (menos de `MINIMO_RESPUESTAS_EJE` respuestas);
 * - `pocas-decisiones`: hay respuestas repetidas y, contando cada decisión una vez, no llegan al mínimo;
 * - `centro-mapa`: el margen del mapa llega al centro (o, sin margen, el punto queda a menos de
 *   `FIRMEZA_SIN_MARGEN` de él);
 * - `cambia-de-lado`: contando cada decisión una vez, el punto cae al otro lado del centro;
 * - `centro-decisiones`: contando cada decisión una vez, el margen (o la distancia) llega al centro;
 * - `define`: firme y en «Lo que te define»;
 * - `firme-fuera`: firme, pero fuera de los `MAXIMO_EJES_DEFINE` que se muestran.
 */
export type JuicioFirmeza =
  | 'sin-posicion'
  | 'pocas-decisiones'
  | 'centro-mapa'
  | 'cambia-de-lado'
  | 'centro-decisiones'
  | 'define'
  | 'firme-fuera';

export interface FirmezaEje {
  ejeId: string;
  /**
   * Decisiones distintas con respuesta válida en el eje (las repetidas cuentan una vez), también sin
   * posición: una sola respuesta da 1. Dudas, saltos y respuestas a versiones caducadas no cuentan.
   */
  decisiones: number;
  /** Si alguna decisión se respondió más de una vez. */
  agrupadas: boolean;
  /**
   * De dónde son `valor` e `intervalo`: `mapa` (los del resultado) o `decisiones` (contando cada
   * decisión una vez). Con `centro-mapa` y `sin-posicion`, del mapa; con `pocas-decisiones`,
   * `cambia-de-lado` y `centro-decisiones`, de las decisiones; si es firme, de las decisiones si se
   * agruparon y, si no, del mapa.
   */
  segun: 'mapa' | 'decisiones';
  /**
   * Cómo se midió la cercanía al centro: `margen` (el intervalo) o `distancia` (sin remuestreo, el
   * punto frente a `FIRMEZA_SIN_MARGEN`; entonces `intervalo` es null).
   */
  medida: 'margen' | 'distancia';
  valor: number | null;
  intervalo: [number, number] | null;
  juicio: JuicioFirmeza;
}

interface EjeFirme {
  eje: Eje;
  /** Polo hacia el que se inclina la persona y el contrario. */
  polo: string;
  contrario: string;
  signo: 1 | -1;
  peso: number;
  distancia: number;
}

/** Un eje es firme si tiene posición y su margen no cruza el centro (o, sin margen, si está lejos de él). */
function esFirme(p: Resultado['ejes'][number]): boolean {
  if (!p.informable || p.valor === null || p.valor === 0) return false;
  if (p.intervalo === null) return Math.abs(p.valor) >= FIRMEZA_SIN_MARGEN;
  const [desde, hasta] = p.intervalo;
  return desde > 0 || hasta < 0;
}

/**
 * Firmeza con decisiones repetidas (C-205): si la persona respondió a dos o más casos de una misma decisión
 * (hermanos idénticos o casos con el mismo `decisionId`, CC-004), el eje solo es
 * firme si además lo es contando cada decisión una vez, con al menos dos decisiones distintas y del
 * mismo lado. Repetir una elección en otra escena no es una prueba nueva. Sin decisiones repetidas
 * no cambia nada. El intervalo agrupado usa la semilla del resultado y los remuestreos y el nivel por defecto del motor.
 */
function firmePorDecisiones(
  p: Resultado['ejes'][number],
  respuestas: readonly Registro['respuestas'][number][],
  casos: ReadonlyMap<string, Caso>,
  decisionDe: ReadonlyMap<string, string>,
  semilla: number,
): Omit<FirmezaEje, 'juicio'> & { juicio: Exclude<JuicioFirmeza, 'define' | 'firme-fuera'> | 'firme' } {
  const conMargen = p.informable && p.intervalo !== null;
  const g = posicionPorDecisiones(p.ejeId, respuestas, casos, decisionDe, {
    semilla,
    remuestreos: conMargen ? REMUESTREOS : 0,
    nivel: NIVEL,
  });
  const comun = { ejeId: p.ejeId, decisiones: g.decisiones, agrupadas: g.agrupadas, medida: conMargen ? ('margen' as const) : ('distancia' as const) };
  const mapa = { ...comun, segun: 'mapa' as const, valor: p.valor, intervalo: p.intervalo };
  const agrupado = { ...comun, segun: 'decisiones' as const, valor: g.valor, intervalo: g.intervalo };
  if (!p.informable) return { ...mapa, juicio: 'sin-posicion' };
  if (g.agrupadas && (g.decisiones < MINIMO_RESPUESTAS_EJE || g.valor === null)) return { ...agrupado, juicio: 'pocas-decisiones' };
  if (!esFirme(p)) return { ...mapa, juicio: 'centro-mapa' };
  if (!g.agrupadas) return { ...mapa, juicio: 'firme' };
  const valor = g.valor as number;
  if (valor !== 0 && Math.sign(valor) !== Math.sign(p.valor as number)) return { ...agrupado, juicio: 'cambia-de-lado' };
  return { ...agrupado, juicio: esFirme({ ...p, valor, intervalo: g.intervalo }) ? 'firme' : 'centro-decisiones' };
}

const importanciaDe = (importancias: Registro['importancias'], bloqueId: string) => importancias[bloqueId] ?? IMPORTANCIA_POR_DEFECTO;

/**
 * El bloque con más importancia, solo si hay dos o más, la persona le dio más que a todos los demás
 * (lo no movido cuenta 1) y ese máximo lo declaró ella expresamente y es positivo: un bloque que nunca
 * tocó, aunque quede arriba al rebajar los otros, no se le atribuye.
 */
function bloqueMasImportante(ejes: ArchivoEjes, importancias: Registro['importancias']): string | null {
  if (ejes.bloques.length < 2) return null;
  const valores = ejes.bloques.map((b) => ({ id: b.id, nombre: b.nombre, valor: importanciaDe(importancias, b.id) }));
  const maximo = Math.max(...valores.map((v) => v.valor));
  const arriba = valores.filter((v) => v.valor === maximo);
  if (arriba.length !== 1) return null;
  const unico = arriba[0] as (typeof valores)[number];
  const declarado = importancias[unico.id];
  return declarado !== undefined && declarado > 0 ? unico.nombre : null;
}

const capitalizar = (s: string) => s.charAt(0).toLocaleUpperCase('es') + s.slice(1);

/** Las cuatro secciones personales y «Cómo leer este informe», con plantillas fijas. */
export function redactarInforme(entrada: EntradaInforme): InformeRedactado {
  const t = (id: (typeof TEXTOS_INFORME)[number], valores: Readonly<Record<string, string | number>> = {}) => {
    const plantilla = entrada.textos[id];
    if (plantilla === undefined) throw new Error(`Falta el texto ${id}`);
    return rellenar(plantilla, valores);
  };
  const casos = new Map(entrada.casos.casos.map((c) => [c.id, c]));
  const nombres = new Map(entrada.ejes.temas.map((x) => [x.id, x.nombre]));
  const nombreTema = (id: string) => {
    const n = nombres.get(id);
    if (n === undefined) throw new Error(`El tema ${id} no está en el archivo de ejes`);
    return n;
  };
  const hayPosicion = entrada.resultado.ejes.some((p) => p.informable);
  const vigentes = respuestasVigentes(entrada.registro.respuestas, casos);
  const ejePorId = new Map(entrada.ejes.ejes.map((e) => [e.id, e]));
  const importancias = entrada.registro.importancias;

  // Peso de cada eje: la mayor importancia de los bloques de sus temas (sin mover, la de partida).
  const pesoEje = (ejeId: string) =>
    Math.max(0, ...entrada.ejes.temas.filter((x) => x.ejes.includes(ejeId)).map((x) => importanciaDe(importancias, x.bloqueId)));

  const decisionDe = decisionesDe(entrada.casos.casos);
  const juicios = entrada.resultado.ejes.map((p) => firmePorDecisiones(p, vigentes, casos, decisionDe, entrada.resultado.semilla));
  const firmes: EjeFirme[] = entrada.resultado.ejes
    .filter((_, i) => juicios[i]!.juicio === 'firme')
    .map((p) => {
      const eje = ejePorId.get(p.ejeId);
      if (!eje) throw new Error(`El eje ${p.ejeId} no está en el archivo de ejes`);
      const signo = (p.valor as number) > 0 ? 1 : -1;
      return {
        eje,
        signo,
        polo: signo > 0 ? eje.polos.mas2.etiqueta : eje.polos.menos2.etiqueta,
        contrario: signo > 0 ? eje.polos.menos2.etiqueta : eje.polos.mas2.etiqueta,
        peso: pesoEje(eje.id),
        distancia: Math.abs(p.valor as number),
      } satisfies EjeFirme;
    })
    .sort((a, b) => b.peso - a.peso || b.distancia - a.distancia || a.eje.id.localeCompare(b.eje.id));
  const definen = firmes.slice(0, MAXIMO_EJES_DEFINE);
  const [primero, segundo] = definen;

  // 1. Tu pensamiento en una frase: «Te inclinas hacia…, te importa… y te alejas de…», con lo que haya (P-045).
  const bloque = bloqueMasImportante(entrada.ejes, importancias);
  const partes: string[] = [];
  if (primero) partes.push(t('informe.frase-defiendes', { polo: primero.polo }));
  if (bloque) partes.push(t('informe.frase-importa', { bloque }));
  if (segundo) partes.push(t('informe.frase-no-quieres', { polo: segundo.contrario }));
  const y = t('informe.frase-y');
  const frase =
    partes.length === 0
      ? t(hayPosicion ? 'informe.frase-mixta' : 'informe.sin-frase')
      : capitalizar(partes.length === 1 ? (partes[0] as string) : `${partes.slice(0, -1).join(', ')} ${y} ${partes.at(-1) as string}`) + '.';

  // 2. Lo que te define: los ejes firmes, con las opciones que eligió hacia ese lado y sus palabras.
  const lineasDefine: LineaTexto[] = [];
  for (const f of definen) {
    lineasDefine.push({ id: `define-${f.eje.id}`, texto: t('informe.define-eje', { eje: f.eje.nombre, polo: f.polo }) });
    const haciaSuLado = vigentes
      .filter((r) => r.tipo === 'opcion' || r.tipo === 'libre')
      // Solo el eje principal del caso: un aporte secundario no define otro eje.
      .filter((r) => casos.get(r.casoId)?.ejeId === f.eje.id)
      .filter((r) => aportes(r, casos.get(r.casoId) as Caso).some((a) => a.ejeId === f.eje.id && Math.sign(a.valor) === f.signo))
      .sort((a, b) => a.casoId.localeCompare(b.casoId));
    // Dos casos hermanos pueden compartir opción y razón: una cita repetida no ocupa otro hueco (revisión de Codex del #81).
    const citas = new Map<string, LineaTexto>();
    for (const r of haciaSuLado) {
      if (citas.size === MAXIMO_OPCIONES_EJE) break;
      const caso = casos.get(r.casoId) as Caso;
      let linea: LineaTexto;
      if (r.tipo === 'opcion') {
        const o = caso.opciones.find((x) => x.id === r.opcionId) as Caso['opciones'][number];
        linea = { id: `opcion-${caso.id}`, texto: t('informe.define-opcion', { opcion: o.texto.replace(/[.]$/, ''), razon: o.razon.replace(/[.]$/, '') }) };
      } else if (r.tipo === 'libre') {
        linea = { id: `palabras-${caso.id}`, texto: t('informe.define-palabras', { texto: r.texto }) };
      } else continue;
      if (!citas.has(linea.texto)) citas.set(linea.texto, linea);
    }
    lineasDefine.push(...citas.values());
  }
  if (lineasDefine.length === 0)
    lineasDefine.push(hayPosicion ? { id: 'sin-firmes', texto: t('informe.sin-firmes') } : { id: 'sin-define', texto: t('informe.sin-define') });

  // 3. Tus temas abiertos: los temas con «No lo tengo claro», de más a menos casos.
  const dudas = new Map<string, number>();
  for (const r of vigentes) {
    if (r.tipo !== 'no-claro') continue;
    const temaId = (casos.get(r.casoId) as Caso).temaId;
    dudas.set(temaId, (dudas.get(temaId) ?? 0) + 1);
  }
  const abiertos = [...dudas.entries()].sort(([a, n], [b, m]) => m - n || a.localeCompare(b));
  const lineasAbiertos: LineaTexto[] =
    abiertos.length === 0
      ? [{ id: 'sin-abiertos', texto: t('informe.sin-abiertos') }]
      : abiertos.map(([temaId, n]) => ({
          id: `abierto-${temaId}`,
          texto: t('informe.abierto', { tema: nombreTema(temaId), n, unidad: t(n === 1 ? 'informe.unidad-caso' : 'informe.unidad-casos') }),
        }));

  // 4. Para seguir pensando: tres preguntas, primero las que salen de sus respuestas y luego las generales.
  const preguntas: LineaTexto[] = [];
  if (primero) preguntas.push({ id: 'pregunta-acercarte', texto: t('informe.pregunta-acercarte', { eje: primero.eje.nombre, polo: primero.contrario }) });
  const primerAbierto = abiertos[0];
  if (primerAbierto) preguntas.push({ id: 'pregunta-decidirte', texto: t('informe.pregunta-decidirte', { tema: nombreTema(primerAbierto[0]) }) });
  // Con un solo eje firme, la tercera es general: dos preguntas sobre el mismo polo no aportan.
  if (segundo) preguntas.push({ id: 'pregunta-escuchar', texto: t('informe.pregunta-escuchar', { polo: segundo.contrario }) });
  const generales = ['informe.pregunta-general-1', 'informe.pregunta-general-2', 'informe.pregunta-general-3'] as const;
  for (const id of generales) {
    if (preguntas.length >= 3) break;
    preguntas.push({ id: id.replace('informe.', ''), texto: t(id) });
  }

  return {
    titulo: t('informe.titulo'),
    intro: t('informe.intro'),
    autoria: t('informe.autoria-plantilla'),
    frase: { titulo: t('informe.seccion-frase'), texto: frase },
    define: { titulo: t('informe.seccion-define'), explicacion: t('informe.seccion-define-explica'), lineas: lineasDefine },
    abiertos: { titulo: t('informe.seccion-abiertos'), explicacion: t('informe.seccion-abiertos-explica'), lineas: lineasAbiertos },
    preguntas: { titulo: t('informe.seccion-preguntas'), explicacion: t('informe.seccion-preguntas-explica'), lineas: preguntas },
    comoLeer: {
      titulo: t('informe.como-leer'),
      lineas: [
        { id: 'metodo', texto: t('informe.como-leer-metodo') },
        { id: 'limites', texto: t('informe.como-leer-limites') },
        { id: 'fechas', texto: t('informe.como-leer-fechas', { versionDatos: entrada.versionDatos, fechaDatos: entrada.fechaDatos }) },
      ],
    },
    firmeza: juicios.map((j) => ({
      ...j,
      juicio: j.juicio !== 'firme' ? j.juicio : definen.some((f) => f.eje.id === j.ejeId) ? 'define' : 'firme-fuera',
    })),
  };
}
