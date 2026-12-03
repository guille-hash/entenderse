// C-201 · Datos para elegir los dos ejes del resumen 2D (spec/metodo.md §7).
// Lee data/ (las posiciones declaradas del 29-N, canal «sintesis», solo enunciados aptos para proyectar)
// y calcula, por eje, cuántas candidaturas tienen posición y con cuántos enunciados, y la correlación
// entre ejes a través de las candidaturas. Determinista: sin azar, sin red. Uso: node stats/simulaciones/ejes-resumen-2d.mjs
import fs from 'node:fs';

const leer = (r) => JSON.parse(fs.readFileSync(new URL(`../../data/${r}`, import.meta.url), 'utf8'));
const { ejes } = leer('ejes.json');
const { enunciados } = leer('enunciados.json');
const { posiciones } = leer('posiciones.json');
const porId = new Map(enunciados.map((e) => [e.id, e]));
const MINIMO_ENUNCIADOS = 3;

// Posición de cada candidatura en cada eje: media de valor × dirección en sus enunciados aptos.
const suma = new Map();
for (const p of posiciones) {
  if (p.canal !== 'sintesis' || p.valor === null) continue;
  const e = porId.get(p.enunciadoId);
  if (!e || e.aptoProyeccion === false) continue;
  const clave = `${p.candidaturaId}|${e.ejeId}`;
  const s = suma.get(clave) ?? { t: 0, n: 0 };
  s.t += p.valor * e.direccion;
  s.n += 1;
  suma.set(clave, s);
}
const candidaturas = [...new Set(posiciones.map((p) => p.candidaturaId))].sort();
const valor = (c, eje) => {
  const s = suma.get(`${c}|${eje}`);
  return s && s.n >= MINIMO_ENUNCIADOS ? s.t / s.n : undefined;
};

console.log(`Candidaturas: ${candidaturas.length}. Mínimo por eje: ${MINIMO_ENUNCIADOS} enunciados con posición.\n`);
console.log('Eje | Uso | Enunciados aptos | Candidaturas con posición | Desviación típica entre candidaturas');
console.log('--- | --- | --- | --- | ---');
const ids = ejes.map((e) => e.id);
for (const e of ejes) {
  const aptos = enunciados.filter((x) => x.ejeId === e.id && x.aptoProyeccion !== false).length;
  const v = candidaturas.map((c) => valor(c, e.id)).filter((x) => x !== undefined);
  const m = v.reduce((a, b) => a + b, 0) / (v.length || 1);
  const sd = Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / (v.length || 1));
  console.log(`${e.id} | ${e.uso} | ${aptos} | ${v.length} | ${sd.toFixed(2)}`);
}

// Correlación de Pearson entre ejes, sobre las candidaturas con posición en los dos.
const correlacion = (a, b) => {
  const pares = candidaturas.map((c) => [valor(c, a), valor(c, b)]).filter(([x, y]) => x !== undefined && y !== undefined);
  if (pares.length < 5) return { r: NaN, n: pares.length };
  const mx = pares.reduce((s, [x]) => s + x, 0) / pares.length;
  const my = pares.reduce((s, [, y]) => s + y, 0) / pares.length;
  let sxy = 0, sxx = 0, syy = 0;
  for (const [x, y] of pares) { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; }
  return { r: sxx && syy ? sxy / Math.sqrt(sxx * syy) : NaN, n: pares.length };
};
console.log('\nCorrelación entre ejes (r, candidaturas en común):\n');
console.log(['   ', ...ids].join(' | '));
for (const a of ids) {
  console.log([a, ...ids.map((b) => (a === b ? '—' : (({ r, n }) => `${Number.isNaN(r) ? 'n/d' : r.toFixed(2)} (${n})`)(correlacion(a, b))))].join(' | '));
}

// Par provisional: el de menor correlación en valor absoluto (spec/metodo.md §7, C-201). El signo de cada eje es una
// convención; minimizar r con signo premiaría un eje que replica otro en sentido contrario. Se comprueba que invertir
// cualquier eje no cambia la elección.
const elegirPar = (signo) => {
  let mejor;
  for (let i = 0; i < ids.length; i++)
    for (let j = i + 1; j < ids.length; j++) {
      const { r, n } = correlacion(ids[i], ids[j]);
      if (Number.isNaN(r)) continue;
      const m = Math.abs(r * signo(ids[i]) * signo(ids[j]));
      if (!mejor || m < mejor.m) mejor = { par: `${ids[i]} y ${ids[j]}`, m, n };
    }
  return mejor;
};
const elegido = elegirPar(() => 1);
for (const invertido of ids) {
  const otro = elegirPar((e) => (e === invertido ? -1 : 1));
  if (otro?.par !== elegido?.par) throw new Error(`Invertir ${invertido} cambia el par elegido: ${otro?.par} frente a ${elegido?.par}`);
}
console.log(`\nPar provisional (menor |r|, estable al invertir cualquier eje): ${elegido ? `${elegido.par}, |r| = ${elegido.m.toFixed(3)}, ${elegido.n} candidaturas` : 'ninguno'}`);
