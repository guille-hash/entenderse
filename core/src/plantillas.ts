/**
 * Plantillas fijas de la comparación a ciegas (C-206): nunca las escribe la IA (spec/producto-v2.md §6.3).
 *
 * Texto determinista a partir del resultado del motor y de los textos de `content/textos/comparacion.json`.
 * El molde es el mismo para todas las candidaturas: cada tarjeta se llama por su letra, y ningún texto
 * depende del identificador de la candidatura. Así, intercambiar dos etiquetas solo intercambia sus tarjetas.
 */
import type { ArchivoTextos, Resultado } from '../../data/schemas/contrato.ts';
import { generador, semillaDe } from './azar.ts';
import { MINIMO_CASOS_POR_EJE, MINIMO_EJES_COMPARABLES } from './comparacion.ts';

/** Textos que usan estas plantillas; `content/textos/comparacion.json` tiene que traerlos todos. */
export const TEXTOS_COMPARACION = [
  'comparacion.titulo',
  'comparacion.explicacion',
  'comparacion.alcance',
  'comparacion.cita-unica',
  'comparacion.propuesta',
  'comparacion.coincidencia',
  'comparacion.coincidencia-sin-margen',
  'comparacion.cobertura',
  'comparacion.no-apta',
  'comparacion.tema',
  'comparacion.tema-sin-datos',
  'comparacion.tema-sin-porcentaje',
  'comparacion.empate-margen',
  'comparacion.empate-metodos',
  'comparacion.empate-ambos',
  'comparacion.empate-igualdad',
  'comparacion.ver-sigla',
  'comparacion.ver-todas',
  'comparacion.ver-aviso',
  'sin-comparacion.nada-claro',
  'sin-comparacion.cobertura-insuficiente',
  'sin-comparacion.sin-respuestas',
  'criterio-propio.titulo',
  'criterio-propio.explicacion',
  'criterio-propio.explicacion-una',
  'criterio-propio.caso',
  'lejanas.titulo',
  'lejanas.explicacion',
  'lejanas.caso',
  'puentes.titulo',
  'puentes.explicacion',
  'puentes.tema',
  'como-leer.titulo',
  'como-leer.metodo',
  'como-leer.margen',
  'como-leer.limites',
  'como-leer.fuentes',
  'unidad.caso',
  'unidad.casos',
  'unidad.eje',
  'unidad.ejes',
  'lista.y',
] as const;

export interface LineaTexto {
  id: string;
  texto: string;
}

export interface TarjetaCiega {
  letra: string;
  /** La web la oculta hasta que la persona revela la sigla. */
  candidaturaId: string;
  apta: boolean;
  titulo: string;
  lineas: LineaTexto[];
  temas: LineaTexto[];
}

export interface Apartado {
  titulo: string;
  explicacion: string;
  lineas: LineaTexto[];
}

export interface ComparacionRedactada {
  titulo: string;
  explicacion: string;
  /** Aptas de más a menos coincidencia (a igual valor, por letra); después, las no aptas por letra. */
  tarjetas: TarjetaCiega[];
  /**
   * Cuántas propuestas tienen porcentaje, si no son todas (revisión de Codex del PR #81): sin ella,
   * «la más cercana» parecería ordenar también las que no se pueden comparar. Nula si son todas o ninguna.
   */
  alcance: string | null;
  /**
   * La regla de la cita única, una sola vez antes de las tarjetas (propuesta de Codex en X-239): aparece si
   * alguna propuesta no tiene porcentaje, también si no lo tiene ninguna. Nula si todas lo tienen.
   */
  citaUnica: string | null;
  empate: string | null;
  sinComparacion: string | null;
  botones: { verSigla: string; verTodas: string; aviso: string };
  criterioPropio: Apartado | null;
  lejanas: Apartado | null;
  puentes: Apartado | null;
  comoLeer: { titulo: string; lineas: LineaTexto[] };
}

export interface EntradaRedaccion {
  resultado: Resultado;
  /** Textos por id, en la lengua de la persona (ver `textosPorId`). */
  textos: Readonly<Record<string, string>>;
  /** Letra de cada candidatura (ver `asignarLetras`). */
  letras: Readonly<Record<string, string>>;
  /** Nombre de cada tema, por id. */
  temas: Readonly<Record<string, string>>;
  /** Título de cada caso, por id. */
  casos: Readonly<Record<string, string>>;
  versionDatos: string;
  /** Fecha de los datos ya escrita para la persona («2-dic-2026»). */
  fechaDatos: string;
}

/** Lenguas de la web (D-009). */
export type Lengua = 'es' | 'ca' | 'eu' | 'gl';

/** Textos por id en una lengua; lo que falta en ella sale en castellano. */
export function textosPorId(archivo: ArchivoTextos, idioma: Lengua = 'es'): Record<string, string> {
  return Object.fromEntries(archivo.textos.map((t) => [t.id, t[idioma] ?? t.es]));
}

/** Cambia cada {clave} por su valor. Lanza si falta alguno: un texto a medias nunca llega a la pantalla. */
export function rellenar(plantilla: string, valores: Readonly<Record<string, string | number>>): string {
  return plantilla.replace(/\{([a-zA-Z]+)\}/g, (_, clave: string) => {
    const valor = valores[clave];
    if (valor === undefined) throw new Error(`Falta {${clave}} en «${plantilla}»`);
    return String(valor);
  });
}

/**
 * Letras al azar para cada candidatura, fijas para cada persona: dependen solo de su semilla y del conjunto
 * de candidaturas, nunca del orden en que lleguen ni del nombre de cada una.
 */
export function asignarLetras(candidaturas: readonly string[], semilla: number): Record<string, string> {
  const ids = [...new Set(candidaturas)].sort((a, b) => a.localeCompare(b));
  if (ids.length > 26) throw new Error('Más de 26 candidaturas: no caben en las letras de la A a la Z');
  const azar = generador(semillaDe(semilla, 'letras'));
  const orden = ids.map((_, i) => i);
  for (let i = orden.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [orden[i], orden[j]] = [orden[j]!, orden[i]!];
  }
  return Object.fromEntries(orden.map((indice, puesto) => [ids[indice]!, String.fromCharCode(65 + puesto)]));
}

const NBSP = ' ';

/**
 * Por qué hay empate, sacado del resultado como lo decide el motor (spec/metodo.md §4): los márgenes calculados de
 * la primera se solapan con los de otra, las tres formas de medir no coinciden en cuál va primera, o las dos cosas.
 * Si comparten la puntuación sin márgenes calculados, se dice eso y no se habla de márgenes.
 */
export function causaDelEmpate(
  resultado: Resultado,
): 'comparacion.empate-margen' | 'comparacion.empate-metodos' | 'comparacion.empate-ambos' | 'comparacion.empate-igualdad' {
  const aptas = (resultado.comparacion?.candidaturas ?? []).filter((c) => c.apta && c.puestos);
  const primeras = (metodo: 'principal' | 'euclidea' | 'acuerdos') =>
    aptas
      .filter((c) => c.puestos![metodo] === 1)
      .map((c) => c.candidaturaId)
      .sort()
      .join('|');
  const porMetodos = primeras('principal') !== primeras('euclidea') || primeras('principal') !== primeras('acuerdos');
  const delPrincipal = aptas.filter((c) => c.puestos!.principal === 1);
  const solapa = (a: (typeof aptas)[number], b: (typeof aptas)[number]) =>
    // La misma tolerancia que el motor al decidir el empate (C-204, motor 0.10.0: pesos fraccionarios).
    !!a.intervalo && !!b.intervalo && a.intervalo[0] <= b.intervalo[1] + 1e-9 && b.intervalo[0] <= a.intervalo[1] + 1e-9;
  // Solo cuenta el solapamiento de márgenes calculados: sin remuestreo, los intervalos son nulos.
  const porMargen = delPrincipal.some((p) => aptas.some((r) => r.candidaturaId !== p.candidaturaId && solapa(p, r)));
  if (porMargen && porMetodos) return 'comparacion.empate-ambos';
  if (porMargen) return 'comparacion.empate-margen';
  return porMetodos ? 'comparacion.empate-metodos' : 'comparacion.empate-igualdad';
}

export function redactarComparacion(entrada: EntradaRedaccion): ComparacionRedactada {
  const { resultado, textos, letras } = entrada;
  const t = (id: (typeof TEXTOS_COMPARACION)[number]) => {
    const texto = textos[id];
    if (texto === undefined) throw new Error(`Falta el texto ${id}`);
    return texto;
  };
  const letra = (id: string) => {
    const l = letras[id];
    if (l === undefined) throw new Error(`La candidatura ${id} no tiene letra`);
    return l;
  };
  const nombre = (mapa: Readonly<Record<string, string>>, id: string, que: string) => {
    const n = mapa[id];
    if (n === undefined) throw new Error(`Falta el nombre de ${que} ${id}`);
    return n;
  };
  const porcentaje = (x: number) => `${Math.round(x)}${NBSP}%`;
  const contar = (n: number, singular: string, plural: string) => `${n}${NBSP}${n === 1 ? singular : plural}`;
  const casos = (n: number) => contar(n, t('unidad.caso'), t('unidad.casos'));
  const ejes = (n: number) => contar(n, t('unidad.eje'), t('unidad.ejes'));
  const lista = (elementos: string[]) =>
    elementos.length < 2 ? elementos.join('') : `${elementos.slice(0, -1).join(', ')} ${t('lista.y')} ${elementos.at(-1)}`;
  const porLetra = (a: { letra: string }, b: { letra: string }) => a.letra.localeCompare(b.letra);

  const tarjetas: TarjetaCiega[] = (resultado.comparacion?.candidaturas ?? []).map((c) => {
    const l = letra(c.candidaturaId);
    const lineas: LineaTexto[] = [];
    if (c.apta && c.coincidencia !== null) {
      lineas.push(
        c.intervalo
          ? {
              id: 'comparacion.coincidencia',
              texto: rellenar(t('comparacion.coincidencia'), {
                valor: porcentaje(c.coincidencia),
                desde: porcentaje(c.intervalo[0]),
                hasta: porcentaje(c.intervalo[1]),
              }),
            }
          : { id: 'comparacion.coincidencia-sin-margen', texto: rellenar(t('comparacion.coincidencia-sin-margen'), { valor: porcentaje(c.coincidencia) }) },
      );
      lineas.push({
        id: 'comparacion.cobertura',
        texto: rellenar(t('comparacion.cobertura'), { casos: casos(c.casosComunes), ejes: ejes(c.ejesComparables), minimoCasos: casos(MINIMO_CASOS_POR_EJE) }),
      });
    } else {
      // El mínimo es de casos en cada eje: se dicen aparte los casos en común y los ejes que ya llegan.
      lineas.push({
        id: 'comparacion.no-apta',
        texto: rellenar(t('comparacion.no-apta'), {
          minimoCasos: casos(MINIMO_CASOS_POR_EJE),
          minimoEjes: ejes(MINIMO_EJES_COMPARABLES),
          casos: casos(c.casosComunes),
          listos: c.ejesComparables,
          necesarios: MINIMO_EJES_COMPARABLES,
        }),
      });
    }
    const apta = c.apta && c.coincidencia !== null;
    const temas = [...c.porTema]
      .sort((a, b) => a.temaId.localeCompare(b.temaId))
      .flatMap((tm): LineaTexto[] => {
        const tema = nombre(entrada.temas, tm.temaId, 'el tema');
        if (tm.casos === 0) return apta ? [{ id: 'comparacion.tema-sin-datos', texto: rellenar(t('comparacion.tema-sin-datos'), { tema }) }] : [];
        // Sin cobertura global no hay porcentaje, tampoco por tema (spec/metodo.md §3.2): solo los casos en común.
        if (!apta || tm.coincidencia === null) {
          return [{ id: 'comparacion.tema-sin-porcentaje', texto: rellenar(t('comparacion.tema-sin-porcentaje'), { tema, casos: casos(tm.casos) }) }];
        }
        return [{ id: 'comparacion.tema', texto: rellenar(t('comparacion.tema'), { tema, valor: porcentaje(tm.coincidencia), casos: casos(tm.casos) }) }];
      });
    return { letra: l, candidaturaId: c.candidaturaId, apta, titulo: rellenar(t('comparacion.propuesta'), { letra: l }), lineas, temas };
  });
  const valorDe = new Map((resultado.comparacion?.candidaturas ?? []).map((c) => [c.candidaturaId, c.coincidencia ?? -1]));
  tarjetas.sort((a, b) => {
    if (a.apta !== b.apta) return a.apta ? -1 : 1;
    const diferencia = a.apta ? valorDe.get(b.candidaturaId)! - valorDe.get(a.candidaturaId)! : 0;
    return diferencia !== 0 ? diferencia : porLetra(a, b);
  });

  const empatadas = resultado.comparacion?.empate ? resultado.comparacion.empatadas.map(letra).sort((a, b) => a.localeCompare(b)) : [];
  const empate = empatadas.length > 1 ? rellenar(t(causaDelEmpate(resultado)), { letras: lista(empatadas) }) : null;
  const aptas = tarjetas.filter((x) => x.apta).length;
  const alcance = aptas > 0 && aptas < tarjetas.length ? rellenar(t('comparacion.alcance'), { aptas, total: tarjetas.length }) : null;
  const citaUnica = tarjetas.some((x) => !x.apta) ? t('comparacion.cita-unica') : null;
  const apartado = (
    titulo: (typeof TEXTOS_COMPARACION)[number],
    explicacion: (typeof TEXTOS_COMPARACION)[number],
    lineas: LineaTexto[],
  ): Apartado | null => (lineas.length ? { titulo: t(titulo), explicacion: t(explicacion), lineas } : null);
  const lineaCaso = (id: 'criterio-propio.caso' | 'lejanas.caso') => (x: { casoId: string; candidaturaId: string }) => ({
    id,
    texto: rellenar(t(id), { caso: nombre(entrada.casos, x.casoId, 'el caso'), letra: letra(x.candidaturaId) }),
  });
  const ordenCaso = (a: { casoId: string; candidaturaId: string }, b: { casoId: string; candidaturaId: string }) =>
    a.casoId.localeCompare(b.casoId) || letra(a.candidaturaId).localeCompare(letra(b.candidaturaId));

  return {
    titulo: t('comparacion.titulo'),
    explicacion: t('comparacion.explicacion'),
    tarjetas,
    alcance,
    citaUnica,
    empate,
    sinComparacion: resultado.sinComparacion ? t(`sin-comparacion.${resultado.sinComparacion}` as const) : null,
    botones: { verSigla: t('comparacion.ver-sigla'), verTodas: t('comparacion.ver-todas'), aviso: t('comparacion.ver-aviso') },
    criterioPropio: apartado(
      'criterio-propio.titulo',
      // Con una sola propuesta con porcentaje no hay «más cercana»: es la única que se puede comparar.
      aptas === 1 ? 'criterio-propio.explicacion-una' : 'criterio-propio.explicacion',
      [...resultado.criterioPropio].sort(ordenCaso).map(lineaCaso('criterio-propio.caso'))),
    lejanas: apartado('lejanas.titulo', 'lejanas.explicacion', [...resultado.coincidenciasLejanas].sort(ordenCaso).map(lineaCaso('lejanas.caso'))),
    puentes: apartado(
      'puentes.titulo',
      'puentes.explicacion',
      [...resultado.puentes]
        .sort((a, b) => a.temaId.localeCompare(b.temaId))
        .map((p) => ({ id: 'puentes.tema', texto: rellenar(t('puentes.tema'), { tema: nombre(entrada.temas, p.temaId, 'el tema'), casos: casos(p.casos.length) }) })),
    ),
    comoLeer: {
      titulo: t('como-leer.titulo'),
      lineas: [
        { id: 'como-leer.metodo', texto: t('como-leer.metodo') },
        { id: 'como-leer.margen', texto: t('como-leer.margen') },
        { id: 'como-leer.limites', texto: t('como-leer.limites') },
        { id: 'como-leer.fuentes', texto: rellenar(t('como-leer.fuentes'), { versionDatos: entrada.versionDatos, fechaDatos: entrada.fechaDatos }) },
      ],
    },
  };
}
