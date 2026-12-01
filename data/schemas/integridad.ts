/**
 * Comprobaciones entre archivos del contrato (C-101): lo que un esquema por sí solo
 * no puede ver. Devuelve la lista de problemas; vacía si todo cuadra. La usan las
 * pruebas de `npm run check` sobre data/ejemplo/ y sobre los datos reales.
 */
import type {
  ArchivoCandidaturas,
  ArchivoCasos,
  ArchivoEjes,
  ArchivoEnunciados,
  ArchivoFuentes,
  ArchivoLegislatura,
  ArchivoPosiciones,
  ArchivoSituaciones,
  ArchivoTerminosVetados,
  ArchivoTextos,
} from './contrato.ts';

export interface Conjunto {
  ejes?: ArchivoEjes;
  candidaturas?: ArchivoCandidaturas;
  enunciados?: ArchivoEnunciados;
  posiciones?: ArchivoPosiciones;
  casos?: ArchivoCasos;
  situaciones?: ArchivoSituaciones;
  textos?: ArchivoTextos;
  fuentes?: ArchivoFuentes;
  legislatura?: ArchivoLegislatura;
  terminosVetados?: ArchivoTerminosVetados;
}

/** Mínimo de casos exprés por eje (spec/producto-v2.md §6.1). */
export const MINIMO_EXPRES_POR_EJE = 2;

export function comprobarIntegridad(c: Conjunto): string[] {
  const problemas: string[] = [];
  const unicos = (lista: string[], que: string) => {
    const vistos = new Set<string>();
    for (const id of lista) {
      if (vistos.has(id)) problemas.push(`${que} repetido: ${id}`);
      vistos.add(id);
    }
    return vistos;
  };
  const existe = (conjunto: Set<string> | undefined, id: string, que: string, donde: string) => {
    if (conjunto && !conjunto.has(id)) problemas.push(`${donde}: ${que} desconocido ${id}`);
  };

  const ejes = c.ejes ? unicos(c.ejes.ejes.map((e) => e.id), 'Eje') : undefined;
  const bloques = c.ejes ? unicos(c.ejes.bloques.map((b) => b.id), 'Bloque') : undefined;
  const temas = c.ejes ? unicos(c.ejes.temas.map((t) => t.id), 'Tema') : undefined;
  const candidaturas = c.candidaturas ? unicos(c.candidaturas.candidaturas.map((x) => x.id), 'Candidatura') : undefined;
  const enunciados = c.enunciados ? unicos(c.enunciados.enunciados.map((e) => e.id), 'Enunciado') : undefined;
  const fuentes = c.fuentes ? unicos(c.fuentes.fuentes.map((f) => f.id), 'Fuente') : undefined;
  const situaciones = c.situaciones ? unicos(c.situaciones.situaciones.map((s) => s.id), 'Situación') : undefined;
  const casos = c.casos ? unicos(c.casos.casos.map((x) => x.id), 'Caso') : undefined;
  if (c.textos) unicos(c.textos.textos.map((t) => t.id), 'Texto');
  if (c.terminosVetados) unicos(c.terminosVetados.terminos.map((t) => t.id), 'Término vetado');
  const citas = (lista: { fuenteId: string }[], donde: string) => lista.forEach((x) => existe(fuentes, x.fuenteId, 'fuente', donde));

  for (const t of c.ejes?.temas ?? []) {
    existe(bloques, t.bloqueId, 'bloque', `Tema ${t.id}`);
    t.ejes.forEach((e) => existe(ejes, e, 'eje', `Tema ${t.id}`));
  }
  if (c.ejes) {
    const usados = new Set(c.ejes.temas.map((t) => t.bloqueId));
    c.ejes.bloques.filter((b) => !usados.has(b.id)).forEach((b) => problemas.push(`Bloque ${b.id} sin temas`));
  }

  for (const x of c.candidaturas?.candidaturas ?? []) citas(x.fuentes, `Candidatura ${x.id}`);

  for (const e of c.enunciados?.enunciados ?? []) {
    existe(ejes, e.ejeId, 'eje', `Enunciado ${e.id}`);
    existe(temas, e.temaId, 'tema', `Enunciado ${e.id}`);
    if (e.ejeSecundario) {
      existe(ejes, e.ejeSecundario.ejeId, 'eje', `Enunciado ${e.id}`);
      if (e.ejeSecundario.ejeId === e.ejeId) problemas.push(`Enunciado ${e.id}: el eje secundario repite el principal`);
    }
    citas(e.fuentes, `Enunciado ${e.id}`);
  }

  const posiciones = new Set<string>();
  for (const p of c.posiciones?.posiciones ?? []) {
    const donde = `Posición ${p.candidaturaId}/${p.enunciadoId}/${p.canal}`;
    if (posiciones.has(donde)) problemas.push(`${donde} repetida`);
    posiciones.add(donde);
    existe(candidaturas, p.candidaturaId, 'candidatura', donde);
    existe(enunciados, p.enunciadoId, 'enunciado', donde);
    if (p.cita) existe(fuentes, p.cita.fuenteId, 'fuente', donde);
  }

  const expresPorEje = new Map<string, number>();
  for (const k of c.casos?.casos ?? []) {
    const donde = `Caso ${k.id}`;
    existe(ejes, k.ejeId, 'eje', donde);
    existe(temas, k.temaId, 'tema', donde);
    k.anclas.forEach((a) => existe(enunciados, a, 'enunciado', donde));
    k.opciones.forEach((o) => {
      if (o.valor.secundario) existe(ejes, o.valor.secundario.ejeId, 'eje', `${donde}, opción ${o.id}`);
    });
    (k.variantes ?? []).forEach((v) => existe(situaciones, v.situacionId, 'situación', donde));
    if (k.hermanoId !== undefined) {
      existe(casos, k.hermanoId, 'caso hermano', donde);
      const hermano = c.casos?.casos.find((h) => h.id === k.hermanoId);
      if (hermano && hermano.hermanoId !== k.id) problemas.push(`${donde}: su hermano ${k.hermanoId} no lo tiene como hermano`);
    }
    if (k.expres) expresPorEje.set(k.ejeId, (expresPorEje.get(k.ejeId) ?? 0) + 1);
  }
  if (c.casos && c.casos.casos.some((k) => k.expres)) {
    const ejesConCasos = new Set(c.casos.casos.map((k) => k.ejeId));
    for (const eje of ejesConCasos) {
      const n = expresPorEje.get(eje) ?? 0;
      if (n < MINIMO_EXPRES_POR_EJE) problemas.push(`Versión exprés: el eje ${eje} tiene ${n} casos y necesita ${MINIMO_EXPRES_POR_EJE}`);
    }
  }

  if (c.legislatura) {
    const l = c.legislatura;
    l.resultados.forEach((r) => existe(candidaturas, r.candidaturaId, 'candidatura', 'Legislatura'));
    l.referencia.forEach((id) => existe(candidaturas, id, 'candidatura', 'Legislatura, referencia'));
    citas(l.fuentes, 'Legislatura');
    const escanos = l.resultados.reduce((suma, r) => suma + r.escanos, 0);
    if (escanos > l.escanosTotales) problemas.push(`Legislatura: ${escanos} escaños repartidos de ${l.escanosTotales}`);
  }

  for (const t of c.terminosVetados?.terminos ?? []) t.candidaturas.forEach((id) => existe(candidaturas, id, 'candidatura', `Término ${t.id}`));

  return problemas;
}
