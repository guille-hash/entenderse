import { execFileSync } from 'node:child_process';
import { z } from 'zod';
import { ArchivoCasos, ArchivoEjes, ArchivoEnunciados, ArchivoSituaciones, Caso } from '../../data/schemas/contrato.ts';

// Solo para leer el borrador mientras CC-004 está en revisión. Retirar al integrar el #97.
// safeExtend conserva las comprobaciones del caso, también las de las variantes.
export const archivoDelVisor = 'decisionId' in Caso.shape ? ArchivoCasos : ArchivoCasos.safeExtend({
  casos: Caso.safeExtend({decisionId: z.string().regex(/^[A-Z0-9][A-Z0-9-]{0,39}$/).optional()}).array(),
});

// Antes del #97, superponer las propuestas a los grupos literales del motor.
// Una marca parcial nunca deshace un grupo. Con el contrato nuevo no hay propuestas.
export function propuestasDelVisor(casos, decisiones) {
  const marcas = new Map();
  if (archivoDelVisor === ArchivoCasos) return marcas;
  const ejes = new Map();
  for (const {id, decisionId, ejeId} of casos) {
    if (!decisionId) continue;
    if (ejes.has(decisionId) && ejes.get(decisionId) !== ejeId) throw new Error('Decisión en dos ejes: ' + decisionId);
    ejes.set(decisionId, ejeId);
    const clave = decisiones.get(id);
    if (marcas.has(clave) && marcas.get(clave) !== decisionId) throw new Error(id + ' marca otra decisión que su hermano.');
    marcas.set(clave, decisionId);
  }
  return marcas;
}

// Solo datos públicos del mismo commit. Nunca se lee el registro ni la matriz de candidaturas.
export function leerBorrador(revision) {
  if (!/^[a-f0-9]{7,40}$/.test(revision ?? '')) throw new Error('Falta el commit del borrador.');
  const git = (...args) => execFileSync('git', args, {encoding: 'utf8', maxBuffer: 4_000_000}).trim();
  const sha = git('rev-parse', '--verify', revision + '^{commit}');
  const json = ruta => JSON.parse(git('show', sha + ':' + ruta));
  const archivos = git('ls-tree', '-r', '--name-only', sha, 'content/casos/borrador').split(/\r?\n/)
    .filter(f => /^content\/casos\/borrador\/ola1-D\d\d\.json$/.test(f));
  const casos = archivos.flatMap(f => archivoDelVisor.parse(json(f)).casos);
  if (!casos.length) throw new Error('No hay casos en borrador.');
  const {ejes, temas} = ArchivoEjes.parse(json('data/ejes.json'));
  const {enunciados} = ArchivoEnunciados.parse(json('data/enunciados.json'));
  const ruta = 'data/situaciones.json';
  const situaciones = git('ls-tree', '--name-only', sha, ruta)
    ? ArchivoSituaciones.parse(json(ruta)).situaciones : [];
  return {sha, casos, ejes, temas, enunciados, situaciones, fecha: git('show', '-s', '--format=%cs', sha)};
}
