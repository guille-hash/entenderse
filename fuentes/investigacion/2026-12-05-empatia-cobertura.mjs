// C-303 parte 0 · Cobertura de las opiniones reales por electorado sobre las anclas del banco.
//
// Lee del repo privado `entenderse-fuentes` (D-025) las bases y distribuciones de opinión del
// paquete del 29-N y, del banco en borrador de la ola 1, las anclas de cada caso. Solo imprime
// recuentos agregados (número de enunciados, estudios, grupos y tamaños de base): ningún
// porcentaje, microdato ni texto de las fuentes pasa al repo público.
//
// Uso: node fuentes/investigacion/2026-12-05-empatia-cobertura.mjs [ruta del paquete_datos]
// Por defecto: ../entenderse-fuentes/manual29n/sintesis/paquete_datos junto a este repo.

import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const paquete = process.argv[2]
  ? resolve(process.argv[2])
  : resolve(raiz, '..', 'entenderse-fuentes', 'manual29n', 'sintesis', 'paquete_datos');

/** CSV con comillas dobles y BOM; devuelve objetos por cabecera. */
function leerCsv(ruta) {
  const texto = readFileSync(ruta, 'utf8').replace(/^﻿/, '');
  const filas = [];
  let fila = [];
  let campo = '';
  let entre = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (entre) {
      if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++; }
      else if (c === '"') entre = false;
      else campo += c;
    } else if (c === '"') entre = true;
    else if (c === ',') { fila.push(campo); campo = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && texto[i + 1] === '\n') i++;
      fila.push(campo); campo = '';
      if (fila.length > 1 || fila[0] !== '') filas.push(fila);
      fila = [];
    } else campo += c;
  }
  if (campo !== '' || fila.length) { fila.push(campo); filas.push(fila); }
  const [cab, ...resto] = filas;
  return resto.map((v) => Object.fromEntries(cab.map((k, i) => [k, v[i] ?? ''])));
}

// 1. Anclas del banco en borrador, por eje.
const dirBanco = join(raiz, 'content', 'casos', 'borrador');
let archivos = [];
try {
  archivos = readdirSync(dirBanco).filter((f) => /^ola1-D\d\d\.json$/.test(f)).sort();
} catch {
  console.log('Sin banco en borrador en esta copia (va con el #81): nada que medir.');
  process.exit(0);
}
/** eje → Set de anclas */
const anclasPorEje = new Map();
/** ancla → Set de casos */
const casosPorAncla = new Map();
for (const f of archivos) {
  const { casos } = JSON.parse(readFileSync(join(dirBanco, f), 'utf8'));
  for (const caso of casos) {
    if (!anclasPorEje.has(caso.ejeId)) anclasPorEje.set(caso.ejeId, new Set());
    for (const a of caso.anclas ?? []) {
      anclasPorEje.get(caso.ejeId).add(a);
      if (!casosPorAncla.has(a)) casosPorAncla.set(a, new Set());
      casosPorAncla.get(a).add(caso.id);
    }
  }
}

// 2. Bases de opinión (una fila por estudio, pregunta y grupo) y su enlace con los enunciados.
const bases = leerCsv(join(paquete, 'opiniones_bases.csv'));
const enlaces = leerCsv(join(paquete, 'opiniones_enlaces.csv'));
const basePorId = new Map(bases.map((b) => [b.base_id, b]));

const familia = (estudio) =>
  estudio.startsWith('CIS-') ? 'CIS' : estudio.startsWith('MIC-') ? 'More in Common' : estudio.startsWith('40dB') ? '40dB' : 'otra';

/** Grupos por voto: recuerdo de 2023 o intención o simpatía de 2026, nunca mezclados. */
const esVoto = (t) => t === 'recuerdo_voto_2023' || t === 'intencion_o_simpatia_2026';

/** ancla → lista de { estudio, pregunta, tipo, grupo, n, nKish, ponderada } con grupos por voto.
 * Son enlaces: algunas distribuciones se guardan con el id de otro enunciado que comparte la
 * pregunta, así que un enlace no garantiza una distribución con el mismo id. */
const porAncla = new Map();
for (const e of enlaces) {
  if (!esVoto(e.tipo_grupo)) continue;
  const b = basePorId.get(e.base_id);
  if (!b) continue;
  if (!porAncla.has(e.afirmacion_id)) porAncla.set(e.afirmacion_id, []);
  porAncla.get(e.afirmacion_id).push({
    estudio: e.estudio,
    familia: familia(e.estudio),
    pregunta: e.pregunta,
    tipo: e.tipo_grupo,
    grupo: e.grupo,
    n: Number(b.n) || 0,
    nKish: Number(b.n_efectivo_kish) || 0,
    // El umbral es de casos sin ponderar: una base ponderada publicada no cuenta para él.
    ponderada: !(b.tipo_n || e.tipo_n || '').startsWith('casos sin ponderar'),
  });
}

const UMBRAL_N = 100; // base mínima por grupo para enseñar una distribución (propuesta, P-054)
const r1 = (x) => Math.round(x * 10) / 10;

console.log(`Paquete: ${paquete.includes('entenderse-fuentes') ? 'entenderse-fuentes/manual29n (privado)' : 'ruta indicada'}`);
console.log(`Banco en borrador: ${archivos.length} ejes, ${casosPorAncla.size} anclas distintas.`);
console.log(`Enunciados con algún enlace por voto en el paquete: ${porAncla.size}.`);
const conDistr = new Set(leerCsv(join(paquete, 'opiniones_distribuciones.csv'))
  .filter((d) => esVoto(d.tipo_grupo)).map((d) => d.afirmacion_id));
const sinDistr = [...porAncla.keys()].filter((a) => !conDistr.has(a));
const anclasSinDistr = sinDistr.filter((a) => casosPorAncla.has(a));
console.log(`De ellos, con la distribución guardada con el id de otro enunciado que comparte pregunta: ${sinDistr.length}`
  + (anclasSinDistr.length ? ` (anclas del banco: ${anclasSinDistr.join(', ')})` : '') + '.');
const ponderadas = [...porAncla.values()].flat().filter((x) => x.ponderada);
console.log(`Bases por voto ponderadas publicadas (no cuentan para el umbral): ${ponderadas.length}.\n`);
const basta = (x) => !x.ponderada && x.n >= UMBRAL_N;

// 3. Cobertura por eje.
const familias = ['CIS', '40dB', 'More in Common'];
console.log('| Eje | Anclas | Con datos por voto | CIS | 40dB | More in Common | Grupos por voto (≥ ' + UMBRAL_N + ' casos) |');
console.log('| --- | --- | --- | --- | --- | --- | --- |');
const totalGrupos = new Map();
for (const [eje, anclas] of [...anclasPorEje].sort()) {
  const con = [...anclas].filter((a) => porAncla.has(a));
  const porFam = Object.fromEntries(familias.map((f) => [f, con.filter((a) => porAncla.get(a).some((x) => x.familia === f)).length]));
  const grupos = new Map();
  for (const a of con) for (const x of porAncla.get(a)) {
    if (!basta(x)) continue;
    const clave = `${x.grupo} (${x.tipo === 'recuerdo_voto_2023' ? 'rec. 2023' : 'int. 2026'})`;
    grupos.set(clave, (grupos.get(clave) ?? new Set()).add(a));
    totalGrupos.set(clave, (totalGrupos.get(clave) ?? new Set()).add(a));
  }
  const listado = [...grupos].sort((p, q) => q[1].size - p[1].size || p[0].localeCompare(q[0], 'es'))
    .map(([g, s]) => `${g}: ${s.size}`).join('; ');
  console.log(`| ${eje} | ${anclas.size} | ${con.length} | ${porFam.CIS} | ${porFam['40dB']} | ${porFam['More in Common']} | ${listado || '—'} |`);
}

// 4. Por grupo de voto en todo el banco, con el tamaño de base mínimo y mediano.
console.log('\n| Grupo por voto | Anclas con base ≥ ' + UMBRAL_N + ' | Bases (todas) | n mínimo | n mediano | n efectivo (Kish) mediano |');
console.log('| --- | --- | --- | --- | --- | --- |');
const todos = new Map();
for (const [a, lista] of porAncla) {
  if (!casosPorAncla.has(a)) continue;
  for (const x of lista) {
    const clave = `${x.grupo} (${x.tipo === 'recuerdo_voto_2023' ? 'rec. 2023' : 'int. 2026'})`;
    if (!todos.has(clave)) todos.set(clave, []);
    todos.get(clave).push(x);
  }
}
const mediana = (v) => { const s = [...v].sort((p, q) => p - q); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
for (const [g, lista] of [...todos].sort((p, q) => q[1].length - p[1].length || p[0].localeCompare(q[0], 'es'))) {
  // Mínimo y mediana solo con bases sin ponderar; las ponderadas se cuentan aparte.
  const sinP = lista.filter((x) => !x.ponderada);
  const ns = sinP.map((x) => x.n);
  const ks = sinP.map((x) => x.nKish).filter((k) => k > 0);
  const nP = lista.length - sinP.length;
  console.log(`| ${g} | ${totalGrupos.get(g)?.size ?? 0} | ${lista.length}${nP ? ` (${nP} ponderadas)` : ''} | ${ns.length ? Math.min(...ns) : '—'} | ${ns.length ? mediana(ns) : '—'} | ${ks.length ? r1(mediana(ks)) : '—'} |`);
}

// 5. Simetría mínima: anclas del banco con base suficiente en al menos cuatro electorados a la vez.
const conBase2023 = [...totalGrupos].filter(([, s]) => s.size > 0).map(([g]) => g).filter((g) => g.endsWith('(rec. 2023)'));
const comunes = [...casosPorAncla.keys()].filter((a) => {
  const lista = porAncla.get(a) ?? [];
  const con = new Set(lista.filter((x) => basta(x) && x.tipo === 'recuerdo_voto_2023').map((x) => x.grupo));
  return con.size >= 4;
});
console.log(`\nAnclas con base ≥ ${UMBRAL_N} en al menos cuatro electorados (recuerdo de 2023): ${comunes.length}.`);
const ejesComunes = new Map();
for (const a of comunes) for (const [eje, s] of anclasPorEje) if (s.has(a)) ejesComunes.set(eje, (ejesComunes.get(eje) ?? 0) + 1);
console.log('Por eje: ' + ([...ejesComunes].sort().map(([e, n]) => `${e} ${n}`).join(', ') || 'ninguno') + '.');
const cis = comunes.filter((a) => porAncla.get(a).some((x) => x.familia === 'CIS'));
const kishCis = cis.flatMap((a) => porAncla.get(a)
  .filter((x) => x.familia === 'CIS' && x.tipo === 'recuerdo_voto_2023' && basta(x) && x.nKish > 0).map((x) => x.nKish));
console.log(`De ellas, del CIS: ${cis.length}` + (kishCis.length ? `; n efectivo (Kish) mínimo de sus grupos con base suficiente: ${r1(Math.min(...kishCis))}` : '') + '.');
console.log(`Grupos de recuerdo de 2023 con alguna base ≥ ${UMBRAL_N}: ${conBase2023.length}.`);

// 6. Por tema y no por ancla: enunciados con datos por voto que comparten tema con algún caso.
// Es un techo: un enunciado del mismo tema no mide por fuerza la decisión del caso.
const { enunciados } = JSON.parse(readFileSync(join(raiz, 'data', 'enunciados.json'), 'utf8'));
const temaDe = new Map(enunciados.map((e) => [e.id, e.temaId]));
const temasPorEje = new Map();
for (const f of archivos) {
  const { casos } = JSON.parse(readFileSync(join(dirBanco, f), 'utf8'));
  for (const c of casos) temasPorEje.set(c.ejeId, (temasPorEje.get(c.ejeId) ?? new Set()).add(c.temaId));
}
console.log('\n| Eje | Temas del eje | Enunciados (≥ ' + UMBRAL_N + ' en cuatro electorados) | Preguntas distintas | Enunciados del CIS | Sin tema en `data/` |');
console.log('| --- | --- | --- | --- | --- | --- |');
const sinTema = [...porAncla.keys()].filter((a) => !temaDe.has(a));
const cuatro = (lista) => new Set(lista.filter((x) => basta(x) && x.tipo === 'recuerdo_voto_2023').map((x) => x.grupo)).size >= 4;
for (const [eje, temas] of [...temasPorEje].sort()) {
  const en = [...porAncla].filter(([a, lista]) => temas.has(temaDe.get(a)) && cuatro(lista));
  const preguntas = new Set(en.flatMap(([, l]) => l.filter(basta).map((x) => `${x.estudio}|${x.pregunta}`)));
  const delCis = en.filter(([, l]) => cuatro(l.filter((x) => x.familia === 'CIS'))).length;
  console.log(`| ${eje} | ${[...temas].sort().join(', ')} | ${en.length} | ${preguntas.size} | ${delCis} | ${eje === 'D01' ? sinTema.length : ''} |`);
}
