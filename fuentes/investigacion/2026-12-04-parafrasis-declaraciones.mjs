// Auditoría de paráfrasis entre declaraciones (2026-12-04).
// Busca, dentro de cada candidatura y eje comparable, parejas de posiciones cuyas citas podrían
// expresar el mismo compromiso con otra redacción o en otro sitio del programa. Solo lee data/.
//
// Uso: node fuentes/investigacion/2026-12-04-parafrasis-declaraciones.mjs [--json] [--todos-ejes]
//   --json        salida completa en JSON (capas, candidatos y recuento de declaraciones).
//   --todos-ejes  calibración: trata también como comparables los ejes personales
//                 (sirve para comprobar que el filtro léxico encuentra el ejemplo conocido de D09).
//
// Mismo criterio para todas las candidaturas: los umbrales y las capas no dependen de la candidatura.
// Capas de candidatos (cada pareja aparece solo en la primera capa que la recoge):
//   A · léxica estricta: ≥3 raíces comunes con solape ≥ 0,5 o Jaccard ≥ 0,3; o 3 raíces seguidas en común;
//       o una cita contenida en la otra.
//   B · léxica laxa: ≥2 raíces comunes con solape ≥ 0,34 o Jaccard ≥ 0,2.
//   C · misma página: las dos citas vienen de la misma página o pasaje del programa de esa candidatura.
//   D · enunciados hermanos: pares de enunciados que la revisión marcó como paráfrasis o dudosa en
//       alguna candidatura se revisan en todas las que tengan los dos, sin filtro léxico.
// VEREDICTOS recoge la lectura humana de la revisión (coord/revisiones/2026-12-04-parafrasis-revisor.md);
// todo candidato que no figure ahí se leyó y se juzgó «distinta».
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const leer = (f) => JSON.parse(readFileSync(join(raiz, 'data', f), 'utf8'));
const { posiciones } = leer('posiciones.json');
const { enunciados } = leer('enunciados.json');
const { ejes } = leer('ejes.json');

const ESTRICTO = { comunes: 3, solape: 0.5, jaccard: 0.3, ngrama: 3 };
const LAXO = { comunes: 2, solape: 0.34, jaccard: 0.2 };
const LONG_RAIZ = 6;

// Veredictos de la lectura: [candidatura, enunciado, enunciado, 'parafrasis' | 'dudosa'].
const VEREDICTOS = [
  ['BNG', 'A-D04-05', 'AF038', 'parafrasis'],
  ['BNG', 'A-D07-05', 'AF067', 'parafrasis'],
  ['BNG', 'A-D07-05', 'AF075', 'dudosa'],
  ['BNG', 'AF067', 'AF075', 'dudosa'],
  ['COMPROMÍS-FV', 'A-D04-05', 'AF038', 'parafrasis'],
  ['EH', 'A-D04-05', 'AF038', 'parafrasis'],
  ['ERC', 'A-D04-03', 'AF031', 'parafrasis'],
  ['ERC', 'A-D04-03', 'AF035', 'parafrasis'],
  ['ERC', 'AF031', 'AF035', 'parafrasis'],
  ['ERC', 'A-D07-03', 'AF069', 'parafrasis'],
  ['ERC', 'A-D07-05', 'AF067', 'parafrasis'],
  ['ERC', 'A-D07-05', 'AF075', 'dudosa'],
  ['ERC', 'AF067', 'AF075', 'dudosa'],
  ['FA', 'A-D07-04', 'AF072', 'parafrasis'],
  ['FA', 'AF031', 'AF035', 'dudosa'],
  ['FA', 'A-D07-02', 'AF070', 'dudosa'],
  ['GBAI', 'A-D07-11', 'AF068', 'parafrasis'],
  ['JUNTS', 'A-D04-03', 'AF035', 'parafrasis'],
  ['JUNTS', 'AF067', 'AF075', 'dudosa'],
  ['PNV', 'A-D04-03', 'AF035', 'parafrasis'],
  ['PNV', 'A-D07-09', 'AF066', 'parafrasis'],
  ['PNV', 'A-D07-10', 'AF066', 'parafrasis'],
  ['PNV', 'A-D07-11', 'AF068', 'parafrasis'],
  ['PODEMOS', 'A-D04-03', 'AF031', 'parafrasis'],
  ['PODEMOS', 'A-D04-05', 'AF038', 'dudosa'],
  ['PODEMOS', 'A-D04-01', 'AF098', 'dudosa'],
  ['PP', 'A-D04-05', 'AF038', 'parafrasis'],
  ['PP', 'AF067', 'AF075', 'parafrasis'],
  ['PP', 'A-D06-12', 'AF008', 'dudosa'],
  ['PP', 'A-D04-03', 'AF035', 'dudosa'],
  ['PSOE', 'A-D06-12', 'AF008', 'parafrasis'],
  ['PSOE', 'A-D07-04', 'AF072', 'dudosa'],
  ['PSOE', 'A-D04-03', 'AF031', 'dudosa'],
  ['UPN-PP', 'A-D06-12', 'AF008', 'parafrasis'],
  ['UPN-PP', 'A-D07-11', 'AF066', 'parafrasis'],
  ['UPN-PP', 'A-D07-11', 'AF068', 'parafrasis'],
  ['VOX', 'A-D04-10', 'AF034', 'parafrasis'],
  ['VOX', 'A-D06-12', 'AF008', 'parafrasis'],
  ['VOX', 'A-D04-01', 'AF098', 'parafrasis'],
  ['VOX', 'A-D07-02', 'AF070', 'dudosa'],
  ['VOX', 'A-D07-14', 'AF066', 'dudosa'],
];

const comparables = new Set(
  ejes.filter((e) => process.argv.includes('--todos-ejes') || e.uso === 'comparable').map((e) => e.id),
);
const porId = new Map(enunciados.map((e) => [e.id, e]));
const normal = (t) => t.normalize('NFC').replace(/\s+/gu, ' ').trim();
const VACIAS = new Set(
  ('para como pero porque sobre entre desde hasta hacia contra donde cuando mientras tambien todas todos toda todo ' +
    'esta este estos estas esos esas ese esa aquel cada otro otra otros otras mismo misma mismos mismas ' +
    'sera seran sean siendo haber hemos han hace hacer tener tiene tienen debe deben puede pueden ' +
    'nuestra nuestro nuestras nuestros cual cuales muy mas menos solo tanto tanta tantos sino segun ' +
    'durante tras ante bajo mediante dentro fuera parte forma manera traves ademas asi unas unos ellas ellos').split(' '),
);
const sinTildes = (t) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const raices = (t) =>
  sinTildes(t)
    .split(/[^a-zñ0-9]+/u)
    .filter((w) => w.length >= 4 && !VACIAS.has(w))
    .map((w) => w.slice(0, LONG_RAIZ));
const ngramas = (l, n) => new Set(l.slice(0, Math.max(0, l.length - n + 1)).map((_, i) => l.slice(i, i + n).join(' ')));
// Página o pasaje dentro del programa de la candidatura (la huella SHA cambia entre copias del mismo programa).
const pagina = (p) => (p.cita.localizador.match(/^(PDF p\. \d+|[^[]+)/u) || [''])[0].trim();
const ejesDe = (e) => {
  const r = [];
  if (comparables.has(e.ejeId)) r.push(e.ejeId);
  if (e.ejeSecundario && comparables.has(e.ejeSecundario.ejeId)) r.push(e.ejeSecundario.ejeId);
  return r;
};
const direccionEn = (e, eje) => (e.ejeId === eje ? e.direccion : e.ejeSecundario?.ejeId === eje ? e.ejeSecundario.direccion : 0);
// Clave de declaración del motor (core/src/comparacion.ts, C-204): candidatura + fuente + texto normalizado.
const declaracion = (p) => `${p.cita.fuenteId}\u0000${normal(p.cita.cita)}`;

const elegibles = posiciones.filter((p) => {
  const e = porId.get(p.enunciadoId);
  return p.canal !== 'votos' && p.valor !== null && p.cita?.cita && e && e.aptoProyeccion !== false &&
    p.procedencia?.validacion?.estado !== 'rechazada' && ejesDe(e).length > 0;
});

const clavePar = (c, x, y) => [c, ...[x, y].sort()].join('|');
const veredicto = new Map(VEREDICTOS.map(([c, x, y, v]) => [clavePar(c, x, y), v]));
const hermanos = new Set(VEREDICTOS.map(([, x, y]) => [x, y].sort().join('|')));

const candidaturas = [...new Set(posiciones.map((p) => p.candidaturaId))].sort();
const capas = ['A', 'B', 'C', 'D'];
const candidatos = [];
const resumen = {};
const declaraciones = {};

for (const c of candidaturas) {
  resumen[c] = { parejas: 0, A: 0, B: 0, C: 0, D: 0, parafrasis: 0, dudosa: 0 };
  declaraciones[c] = {};
  const mias = elegibles.filter((p) => p.candidaturaId === c);
  for (const eje of comparables) {
    const enEje = mias.filter((p) => ejesDe(porId.get(p.enunciadoId)).includes(eje));
    // Unión de paráfrasis (y, aparte, de paráfrasis + dudosas) sobre las declaraciones del motor.
    const padre = { p: new Map(), pd: new Map() };
    const buscar = (m, x) => (m.get(x) === undefined || m.get(x) === x ? x : buscar(m, m.get(x)));
    const unir = (m, x, y) => m.set(buscar(m, x), buscar(m, y));
    for (let i = 0; i < enEje.length; i++) {
      for (let j = i + 1; j < enEje.length; j++) {
        const a = enEje[i];
        const b = enEje[j];
        if (a.enunciadoId === b.enunciadoId || declaracion(a) === declaracion(b)) continue;
        resumen[c].parejas++;
        const ta = normal(a.cita.cita);
        const tb = normal(b.cita.cita);
        const ra = raices(ta);
        const rb = raices(tb);
        const A = new Set(ra);
        const B = new Set(rb);
        const comunes = [...A].filter((x) => B.has(x)).length;
        const solape = comunes / Math.max(1, Math.min(A.size, B.size));
        const jaccard = comunes / Math.max(1, new Set([...A, ...B]).size);
        const na = ngramas(ra, ESTRICTO.ngrama);
        const ngrama = [...ngramas(rb, ESTRICTO.ngrama)].some((x) => na.has(x));
        const contenida = ta.includes(tb) || tb.includes(ta);
        let capa = null;
        if ((comunes >= ESTRICTO.comunes && (solape >= ESTRICTO.solape || jaccard >= ESTRICTO.jaccard)) || ngrama || contenida) capa = 'A';
        else if (comunes >= LAXO.comunes && (solape >= LAXO.solape || jaccard >= LAXO.jaccard)) capa = 'B';
        else if (pagina(a) === pagina(b)) capa = 'C';
        else if (hermanos.has([a.enunciadoId, b.enunciadoId].sort().join('|'))) capa = 'D';
        const v = veredicto.get(clavePar(c, a.enunciadoId, b.enunciadoId)) ?? 'distinta';
        if (v !== 'distinta') {
          if (!capa) throw new Error(`Veredicto sin candidato: ${c} ${a.enunciadoId} ${b.enunciadoId}`);
          resumen[c][v]++;
          if (v === 'parafrasis') unir(padre.p, declaracion(a), declaracion(b));
          unir(padre.pd, declaracion(a), declaracion(b));
        }
        if (!capa) continue;
        resumen[c][capa]++;
        const ficha = (p) => ({
          enunciado: p.enunciadoId,
          fuente: p.cita.fuenteId,
          localizador: p.cita.localizador,
          valor: p.valor,
          aporte: direccionEn(porId.get(p.enunciadoId), eje) * p.valor,
          cita: normal(p.cita.cita),
        });
        candidatos.push({ candidatura: c, eje, capa, veredicto: v, comunes, solape: +solape.toFixed(2), jaccard: +jaccard.toFixed(2), a: ficha(a), b: ficha(b) });
      }
    }
    const decl = [...new Set(enEje.map(declaracion))];
    declaraciones[c][eje] = {
      motor: decl.length,
      sinParafrasis: new Set(decl.map((d) => buscar(padre.p, d))).size,
      sinParafrasisNiDudosas: new Set(decl.map((d) => buscar(padre.pd, d))).size,
    };
  }
}
// Todo veredicto debe corresponder a una pareja elegible (evita veredictos huérfanos si cambian los datos).
for (const [c, x, y] of VEREDICTOS) {
  if (!candidatos.some((k) => k.candidatura === c && [k.a.enunciado, k.b.enunciado].sort().join('|') === [x, y].sort().join('|')))
    console.error(`Aviso: veredicto sin pareja candidata (${c} ${x} ${y}); puede que ya lo una el motor.`);
}

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ umbrales: { ESTRICTO, LAXO, LONG_RAIZ }, resumen, declaraciones, candidatos }, null, 2));
} else {
  console.log(`Ejes: ${[...comparables].join(', ')}. Posiciones elegibles: ${elegibles.length}.\n`);
  console.log('Candidatura | parejas | A | B | C | D | revisadas | paráfrasis | dudosas');
  for (const c of candidaturas) {
    const r = resumen[c];
    console.log(`${c} | ${r.parejas} | ${r.A} | ${r.B} | ${r.C} | ${r.D} | ${r.A + r.B + r.C + r.D} | ${r.parafrasis} | ${r.dudosa}`);
  }
  console.log('\nDeclaraciones por eje (motor → sin paráfrasis → sin paráfrasis ni dudosas):');
  for (const c of candidaturas) {
    const t = Object.entries(declaraciones[c]).map(([e, d]) => `${e} ${d.motor}→${d.sinParafrasis}→${d.sinParafrasisNiDudosas}`).join('  ');
    console.log(`${c}: ${t}`);
  }
  console.log('\nCandidatos con veredicto distinto de «distinta» y todos los de la capa A:');
  for (const k of candidatos.filter((x) => x.veredicto !== 'distinta' || x.capa === 'A')) {
    console.log(`- ${k.candidatura} ${k.eje} capa ${k.capa} → ${k.veredicto} (comunes ${k.comunes}, solape ${k.solape}, Jaccard ${k.jaccard})`);
    for (const p of [k.a, k.b]) console.log(`    ${p.enunciado} valor ${p.valor} aporte ${p.aporte} · ${p.fuente} · ${p.localizador}\n      «${p.cita}»`);
  }
}
