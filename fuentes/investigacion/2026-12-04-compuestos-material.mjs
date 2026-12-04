// Auditoría de enunciados compuestos (C-204, spec/metodo.md §3.1 · 2026-12-04).
// Prepara el material a ciegas para que un revisor compruebe si cada cita acredita las dos partes de un
// enunciado compuesto («una medida aunque un coste», «una medida sin una condición»…). Solo lee data/.
//
// Uso: node fuentes/investigacion/2026-12-04-compuestos-material.mjs [--clave]
//   sin opciones  imprime el material a ciegas (Markdown): enunciado, dirección y, por posición, una etiqueta
//                 P-xx, el valor y la cita, sin la candidatura ni el localizador.
//   --clave       imprime la clave (etiqueta → candidatura) para deshacer el ciego después del juicio.
//
// Mismo criterio para todas las candidaturas:
// - entran los enunciados aptos para proyectar (CC-001) cuyo texto lleva una marca de unión de dos partes
//   (MARCAS); el revisor decide después si de verdad es compuesto;
// - entran todas las posiciones declaradas con valor (canal distinto de «votos», C-210);
// - las etiquetas salen de la huella SHA-256 de enunciado y candidatura, así que no siguen el orden alfabético
//   de las siglas ni dependen del orden de data/.
// Límite conocido: un enunciado compuesto sin ninguna de estas marcas («y», comas) no entra en la muestra.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const leer = (f) => JSON.parse(readFileSync(join(raiz, 'data', f), 'utf8'));
const { posiciones } = leer('posiciones.json');
const { enunciados } = leer('enunciados.json');

export const MARCAS = /\baunque\b|\bsin\b|a cambio|incluso|a costa de|siempre que|solo si|incluidos?\b|incluidas?\b/i;

const huella = (s) => createHash('sha256').update(s).digest('hex');

export function material() {
  const filas = [];
  for (const e of enunciados) {
    if (e.aptoProyeccion === false || !MARCAS.test(e.texto)) continue;
    const ps = posiciones
      .filter((p) => p.enunciadoId === e.id && p.valor !== null && p.canal !== 'votos')
      .map((p) => ({ p, h: huella(`${e.id}|${p.candidaturaId}`) }))
      .sort((a, b) => (a.h < b.h ? -1 : 1))
      .map(({ p }, i) => ({ etiqueta: `P-${String(i + 1).padStart(2, '0')}`, candidaturaId: p.candidaturaId, valor: p.valor, cita: p.cita?.cita ?? '' }));
    filas.push({ id: e.id, eje: e.ejeId, direccion: e.direccion, texto: e.texto, posiciones: ps });
  }
  return filas.sort((a, b) => (a.id < b.id ? -1 : 1));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const filas = material();
  if (process.argv.includes('--clave')) {
    for (const f of filas) for (const p of f.posiciones) console.log(`${f.id}\t${p.etiqueta}\t${p.candidaturaId}`);
  } else {
    const total = filas.reduce((n, f) => n + f.posiciones.length, 0);
    console.log(`# Material a ciegas · enunciados con marca de unión\n\n${filas.length} enunciados y ${total} posiciones declaradas con valor. Valor: acuerdo con el enunciado, de −2 a +2.\n`);
    for (const f of filas) {
      console.log(`## ${f.id} · ${f.eje}\n\n«${f.texto}»\n`);
      if (!f.posiciones.length) console.log('Sin posiciones declaradas con valor.\n');
      for (const p of f.posiciones) console.log(`- **${p.etiqueta}** · valor ${p.valor > 0 ? '+' : ''}${p.valor} · «${p.cita}»`);
      console.log('');
    }
  }
}
