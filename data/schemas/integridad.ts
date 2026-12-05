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
  ArchivoMedidas,
  ArchivoOpiniones,
  ArchivoPosiciones,
  ArchivoSituaciones,
  ArchivoTerminosVetados,
  ArchivoTextos,
} from './contrato.ts';
import { firmaDecision } from '../../core/src/posicion.ts';
import { declaracionesDe, documentosDeFuentes } from '../../core/src/comparacion.ts';
import { CANALES_DECLARADO } from '../../core/src/motor.ts';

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
  medidas?: ArchivoMedidas;
  opiniones?: ArchivoOpiniones;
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
    if (conjunto && !conjunto.has(id)) problemas.push(`${donde}: no existe ${que} ${id}`);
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
  const citas = (lista: { fuenteId: string }[], donde: string) => lista.forEach((x) => existe(fuentes, x.fuenteId, 'la fuente', donde));
  // Mismo documento (C-204): apunta a una fuente que existe, que no es ella misma y que representa su documento (sin cadenas).
  const porIdFuente = new Map((c.fuentes?.fuentes ?? []).map((f) => [f.id, f]));
  for (const f of c.fuentes?.fuentes ?? []) {
    if (f.documento === undefined) continue;
    const doc = porIdFuente.get(f.documento);
    if (!doc) problemas.push(`Fuente ${f.id}: no existe el documento ${f.documento}`);
    else if (doc.id === f.id) problemas.push(`Fuente ${f.id}: su documento es ella misma (se omite el campo)`);
    else if (doc.documento !== undefined) problemas.push(`Fuente ${f.id}: su documento ${doc.id} remite a su vez a ${doc.documento}`);
  }

  for (const t of c.ejes?.temas ?? []) {
    existe(bloques, t.bloqueId, 'el bloque', `Tema ${t.id}`);
    t.ejes.forEach((e) => existe(ejes, e, 'el eje', `Tema ${t.id}`));
  }
  if (c.ejes) {
    const usados = new Set(c.ejes.temas.map((t) => t.bloqueId));
    c.ejes.bloques.filter((b) => !usados.has(b.id)).forEach((b) => problemas.push(`Bloque ${b.id} sin temas`));
  }

  for (const x of c.candidaturas?.candidaturas ?? []) citas(x.fuentes, `Candidatura ${x.id}`);

  for (const e of c.enunciados?.enunciados ?? []) {
    existe(ejes, e.ejeId, 'el eje', `Enunciado ${e.id}`);
    existe(temas, e.temaId, 'el tema', `Enunciado ${e.id}`);
    if (e.ejeSecundario) {
      existe(ejes, e.ejeSecundario.ejeId, 'el eje', `Enunciado ${e.id}`);
      if (e.ejeSecundario.ejeId === e.ejeId) problemas.push(`Enunciado ${e.id}: el eje secundario repite el principal`);
    }
    citas(e.fuentes, `Enunciado ${e.id}`);
  }

  const posiciones = new Set<string>();
  for (const p of c.posiciones?.posiciones ?? []) {
    // Un voto se identifica también por su legislatura: votos sucesivos de la misma candidatura no son duplicados (C-210).
    const donde = `Posición ${p.candidaturaId}/${p.enunciadoId}/${p.canal}${p.legislatura ? `/${p.legislatura}` : ''}`;
    if (posiciones.has(donde)) problemas.push(`${donde} repetida`);
    posiciones.add(donde);
    existe(candidaturas, p.candidaturaId, 'la candidatura', donde);
    existe(enunciados, p.enunciadoId, 'el enunciado', donde);
    if (p.cita) existe(fuentes, p.cita.fuenteId, 'la fuente', donde);
  }
  // Declaraciones (C-204, motor 0.9.0). Se comprueban sobre las posiciones que el motor usa en lo declarado (la elegida
  // de cada candidatura y enunciado con CANALES_DECLARADO; las rechazadas no cuentan) y con la misma unión que el motor:
  // misma cita literal del mismo documento y mismo código `declaracion`, encadenadas (`declaracionesDe`).
  // 1. Un código une al menos dos enunciados de la candidatura y está en la posición elegida (si no, el motor lo ignora).
  // 2. Ninguna declaración empuja en sentidos opuestos en un mismo eje: la media de sus anclas la anularía en el caso. La
  //    fábrica separa entonces las posiciones o deja una sin proyectar, con revisión humana.
  const todas = c.posiciones?.posiciones ?? [];
  const elegidas = new Map<string, (typeof todas)[number]>();
  for (const p of todas) {
    const i = CANALES_DECLARADO.indexOf(p.canal);
    if (p.valor === null || i === -1 || p.procedencia.validacion.estado === 'rechazada') continue;
    const k = `${p.candidaturaId}\u0000${p.enunciadoId}`;
    const previa = elegidas.get(k);
    if (!previa || i < CANALES_DECLARADO.indexOf(previa.canal)) elegidas.set(k, p);
  }
  const porCodigo = new Map<string, Set<string>>();
  for (const p of todas) {
    if (p.declaracion === undefined) continue;
    const k = `${p.candidaturaId}/${p.declaracion}`;
    porCodigo.set(k, (porCodigo.get(k) ?? new Set()).add(p.enunciadoId));
    if (elegidas.get(`${p.candidaturaId}\u0000${p.enunciadoId}`) !== p)
      problemas.push(`Declaración ${k}: está en la posición ${p.candidaturaId}/${p.enunciadoId}/${p.canal}, que el motor no usa en lo declarado`);
  }
  for (const [k, e] of porCodigo) if (e.size < 2) problemas.push(`Declaración ${k}: la lleva un solo enunciado (se omite el campo)`);
  if (c.enunciados) {
    const porEnunciadoId = new Map(c.enunciados.enunciados.map((e) => [e.id, e]));
    const documentoDe = c.fuentes ? documentosDeFuentes(c.fuentes.fuentes) : undefined;
    const grupo = declaracionesDe(elegidas.values(), documentoDe);
    const miembros = new Map<string, (typeof todas)[number][]>();
    for (const [k, p] of elegidas) miembros.set(grupo.get(k) as string, [...(miembros.get(grupo.get(k) as string) ?? []), p]);
    for (const lista of miembros.values()) {
      if (lista.length < 2) continue;
      const empujes = new Map<string, number[]>();
      for (const p of lista) {
        const e = porEnunciadoId.get(p.enunciadoId);
        // Un enunciado no apto no es ancla (CC-001): no puede anular a los demás en ningún caso.
        if (!e || e.aptoProyeccion === false) continue;
        const ejesDe: [string, number][] = [[e.ejeId, e.direccion]];
        if (e.ejeSecundario) ejesDe.push([e.ejeSecundario.ejeId, e.ejeSecundario.direccion]);
        for (const [eje, dir] of ejesDe) if (dir * (p.valor as number) !== 0) empujes.set(eje, [...(empujes.get(eje) ?? []), dir * (p.valor as number)]);
      }
      const nombre = `${lista[0]!.candidaturaId} (${lista.map((p) => p.enunciadoId).sort().join(', ')})`;
      for (const [eje, v] of empujes)
        if (v.some((a) => a > 0) && v.some((a) => a < 0)) problemas.push(`Declaración ${nombre}: empuja en sentidos opuestos en el eje ${eje}`);
    }
  }

  const expresPorEje = new Map<string, number>();
  const ejeDeDecision = new Map<string, { ejeId: string; casoId: string }>();
  for (const k of c.casos?.casos ?? []) {
    const donde = `Caso ${k.id}`;
    existe(ejes, k.ejeId, 'el eje', donde);
    existe(temas, k.temaId, 'el tema', donde);
    k.anclas.forEach((a) => existe(enunciados, a, 'el enunciado', donde));
    if (new Set(k.anclas).size !== k.anclas.length) problemas.push(`${donde}: un ancla repetida`);
    const tema = c.ejes?.temas.find((t) => t.id === k.temaId);
    if (tema && !tema.ejes.includes(k.ejeId)) problemas.push(`${donde}: su tema ${k.temaId} no incluye su eje ${k.ejeId}`);
    for (const a of k.anclas) {
      const e = c.enunciados?.enunciados.find((x) => x.id === a);
      if (e && e.ejeId !== k.ejeId && e.ejeSecundario?.ejeId !== k.ejeId) problemas.push(`${donde}: el ancla ${a} no es del eje ${k.ejeId}`);
    }
    k.opciones.forEach((o) => {
      if (o.valor.secundario) existe(ejes, o.valor.secundario.ejeId, 'el eje', `${donde}, opción ${o.id}`);
    });
    (k.variantes ?? []).forEach((v) => existe(situaciones, v.situacionId, 'la situación', donde));
    if (k.hermanoId !== undefined) {
      existe(casos, k.hermanoId, 'el caso hermano', donde);
      const hermano = c.casos?.casos.find((h) => h.id === k.hermanoId);
      if (hermano && hermano.hermanoId !== k.id) problemas.push(`${donde}: su hermano ${k.hermanoId} no lo tiene como hermano`);
      // Dos hermanos idénticos piden la misma decisión: no pueden llevar marcas de decisión distintas (CC-004).
      if (hermano && hermano.hermanoId === k.id && k.id < hermano.id && k.decisionId !== undefined && hermano.decisionId !== undefined && k.decisionId !== hermano.decisionId && firmaDecision(k) === firmaDecision(hermano))
        problemas.push(`${donde}: repite la pregunta y las opciones de su hermano ${hermano.id}, pero marca otra decisión (${k.decisionId} y ${hermano.decisionId})`);
    }
    if (k.decisionId !== undefined) {
      // Una decisión repetida es del mismo eje principal (CC-004): si no, no se puede contar una vez en ningún eje.
      const previa = ejeDeDecision.get(k.decisionId);
      if (previa && previa.ejeId !== k.ejeId) problemas.push(`${donde}: la decisión ${k.decisionId} es del eje ${previa.ejeId} en ${previa.casoId} y aquí del eje ${k.ejeId}`);
      if (!previa) ejeDeDecision.set(k.decisionId, { ejeId: k.ejeId, casoId: k.id });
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
    l.resultados.forEach((r) => existe(candidaturas, r.candidaturaId, 'la candidatura', 'Legislatura'));
    l.referencia.forEach((id) => existe(candidaturas, id, 'la candidatura', 'Legislatura, referencia'));
    citas(l.fuentes, 'Legislatura');
    const escanos = l.resultados.reduce((suma, r) => suma + r.escanos, 0);
    if (escanos > l.escanosTotales) problemas.push(`Legislatura: ${escanos} escaños repartidos de ${l.escanosTotales}`);
  }

  if (c.medidas) unicos(c.medidas.medidas.map((m) => m.id), 'Medida');
  for (const m of c.medidas?.medidas ?? []) {
    existe(candidaturas, m.candidaturaId, 'la candidatura', `Medida ${m.id}`);
    existe(temas, m.temaId, 'el tema', `Medida ${m.id}`);
    existe(fuentes, m.cita.fuenteId, 'la fuente', `Medida ${m.id}`);
  }

  if (c.opiniones) unicos(c.opiniones.opiniones.map((o) => o.id), 'Opinión');
  const ejeDeCaso = c.casos ? new Map(c.casos.casos.map((k) => [k.id, k.ejeId])) : undefined;
  const tipoDeFuente = c.fuentes ? new Map(c.fuentes.fuentes.map((f) => [f.id, f.tipo])) : undefined;
  const porEstudio = new Map<string, string>();
  for (const o of c.opiniones?.opiniones ?? []) {
    if (o.estudio.numero === undefined) continue;
    const clave = `${o.estudio.fuenteId}|${o.estudio.numero}`;
    const { campo, muestra } = o.estudio;
    const l = o.licencia;
    const datos = [campo.desde, campo.hasta, muestra.ambito, muestra.territorio, muestra.poblacion, l.estado, l.referencia, l.url, l.fechaConsulta].join('|');
    const previo = porEstudio.get(clave);
    if (previo === undefined) porEstudio.set(clave, datos);
    else if (previo !== datos) problemas.push(`Opinión ${o.id}: el campo, la muestra o la licencia no coinciden con otra opinión del mismo estudio`);
  }
  for (const o of c.opiniones?.opiniones ?? []) {
    const donde = `Opinión ${o.id}`;
    existe(ejes, o.ejeId, 'el eje', donde);
    existe(fuentes, o.estudio.fuenteId, 'la fuente', donde);
    const tipo = tipoDeFuente?.get(o.estudio.fuenteId);
    if (tipo !== undefined && tipo !== 'estudio') problemas.push(`${donde}: la fuente ${o.estudio.fuenteId} no es un estudio`);
    for (const id of o.casos) {
      if (!ejeDeCaso) continue;
      if (!ejeDeCaso.has(id)) problemas.push(`${donde}: no existe el caso ${id}`);
      else if (ejeDeCaso.get(id) !== o.ejeId) problemas.push(`${donde}: el caso ${id} es de otro eje`);
    }
    if (o.casos.length === 2 && c.casos) {
      const [x, y] = o.casos;
      const hermanoDe = (id: string) => c.casos!.casos.find((k) => k.id === id)?.hermanoId;
      if (ejeDeCaso?.has(x!) && ejeDeCaso.has(y!) && (hermanoDe(x!) !== y || hermanoDe(y!) !== x))
        problemas.push(`${donde}: ${x} y ${y} no son hermanos`);
    }
    o.grupos.forEach((g) => existe(candidaturas, g.candidaturaId, 'la candidatura', donde));
  }

  for (const t of c.terminosVetados?.terminos ?? []) t.candidaturas.forEach((id) => existe(candidaturas, id, 'la candidatura', `Término ${t.id}`));

  return problemas;
}
