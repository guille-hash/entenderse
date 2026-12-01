/**
 * Informe de las pruebas de control del motor (F7) sobre data/ejemplo/:
 * `npm run informe-motor`. Sus cifras van a spec/metodo.md §6; volver a ejecutarlo
 * con la misma versión del motor da las mismas cifras.
 */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { generador } from '../core/src/azar.ts';
import { valoresPorCaso } from '../core/src/comparacion.ts';
import { calcular, CANALES_DECLARADO, VERSION_MOTOR, type EntradaMotor, type Registro, type Respuesta } from '../core/src/index.ts';
import { ArchivoCandidaturas, ArchivoCasos, ArchivoEjes, ArchivoEnunciados, ArchivoPosiciones, Registro as EsquemaRegistro } from '../data/schemas/contrato.ts';

const leer = (archivo: string): unknown => JSON.parse(fs.readFileSync(fileURLToPath(new URL(`../data/ejemplo/${archivo}`, import.meta.url)), 'utf8'));
const ejes = ArchivoEjes.parse(leer('ejes.json'));
const casos = ArchivoCasos.parse(leer('casos.json'));
const datos = {
  candidaturas: ArchivoCandidaturas.parse(leer('candidaturas.json')),
  enunciados: ArchivoEnunciados.parse(leer('enunciados.json')),
  posiciones: ArchivoPosiciones.parse(leer('posiciones.json')),
};
const base = EsquemaRegistro.parse(leer('registro.json'));
const registro = (respuestas: Respuesta[]): Registro => ({ ...base, respuestas, importancias: { B01: 1, B02: 1, B03: 1 } });
const entrada = (r: Registro): EntradaMotor => ({ ejes, casos, registro: r, candidaturas: datos });
const pct = (n: number, total: number) => `${((100 * n) / total).toFixed(1).replace('.', ',')} %`;
const alAzar = (azar: () => number) =>
  casos.casos.map((k): Respuesta => ({ tipo: 'opcion', casoId: k.id, casoVersion: 1, opcionId: k.opciones[Math.floor(azar() * k.opciones.length)]!.id }));

const lineas: string[] = [`Motor ${VERSION_MOTOR} · datos de ejemplo de C-101 · semillas fijas`, ''];

// 1. Votante aleatorio sin intervalos: reparto del primer puesto del método principal.
{
  const azar = generador(2026);
  const total = 100_000;
  const cuenta: Record<string, number> = {};
  for (let i = 0; i < total; i += 1) {
    const r = calcular(entrada(registro(alAzar(azar))), { remuestreos: 0 });
    const primeras = r.comparacion!.candidaturas.filter((c) => c.puestos?.principal === 1).map((c) => c.candidaturaId);
    const clave = primeras.length === 1 ? primeras[0]! : 'empate en el primer puesto';
    cuenta[clave] = (cuenta[clave] ?? 0) + 1;
  }
  lineas.push(`1. Votante aleatorio, ${total.toLocaleString('es-ES')} perfiles (semilla 2026), primer puesto del método principal sin intervalos:`);
  for (const [k, n] of Object.entries(cuenta).sort(([a], [b]) => a.localeCompare(b))) lineas.push(`   - ${k}: ${pct(n, total)}`);
}

// 2. Votante aleatorio con intervalos: cuántas veces se declara empate.
{
  const azar = generador(2027);
  const total = 2_000;
  let empates = 0;
  for (let i = 0; i < total; i += 1) if (calcular(entrada(registro(alAzar(azar))), { remuestreos: 500 }).comparacion!.empate) empates += 1;
  lineas.push('', `2. Votante aleatorio con intervalos, ${total.toLocaleString('es-ES')} perfiles (semilla 2027, 500 remuestreos): empate declarado en el ${pct(empates, total)}.`);
}

// 3. Autoafinidad.
{
  const v = valoresPorCaso(casos.casos, datos.enunciados.enunciados, datos.posiciones.posiciones, { canales: CANALES_DECLARADO, soloValidadas: false });
  lineas.push('', '3. Autoafinidad (cada lista responde con la opción más cercana a su posición en cada caso):');
  for (const id of ['ALFA', 'BETA', 'GAMMA', 'DELTA']) {
    const suyos = v.get(id) ?? new Map<string, number>();
    const respuestas: Respuesta[] = [];
    for (const k of casos.casos) {
      const valor = suyos.get(k.id);
      if (valor === undefined) continue;
      const mejor = [...k.opciones].sort((a, b) => Math.abs(a.valor.principal - valor) - Math.abs(b.valor.principal - valor) || a.id.localeCompare(b.id))[0]!;
      respuestas.push({ tipo: 'opcion', casoId: k.id, casoVersion: 1, opcionId: mejor.id });
    }
    const r = calcular(entrada(registro(respuestas)));
    const suya = r.comparacion?.candidaturas.find((c) => c.candidaturaId === id);
    lineas.push(
      suya?.apta
        ? `   - ${id}: puesto ${suya.puestos!.principal} con el método principal, ${suya.coincidencia!.toFixed(1).replace('.', ',')} % de coincidencia; empate declarado: ${r.comparacion!.empate ? 'sí' : 'no'}.`
        : `   - ${id}: sin cobertura suficiente (${suya?.casosComunes ?? 0} casos comunes), no recibe porcentaje.`,
    );
  }
}

// 4. Persona sin opinión.
{
  const nada = casos.casos.map((k): Respuesta => ({ tipo: 'no-claro', casoId: k.id, casoVersion: 1 }));
  const r = calcular(entrada(registro(nada)));
  lineas.push('', `4. Persona que no tiene nada claro: comparación ${r.comparacion === null ? 'no calculada' : 'calculada'} (motivo: ${r.sinComparacion}).`);
}

console.log(lineas.join('\n'));
