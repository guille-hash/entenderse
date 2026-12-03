import { execFileSync } from 'node:child_process';
import { ArchivoCasos, ArchivoEjes, ArchivoEnunciados, ArchivoSituaciones } from '../../data/schemas/contrato.ts';

// Solo datos públicos del mismo commit. Nunca se lee el registro ni la matriz de candidaturas.
export function leerBorrador(revision) {
  if (!/^[a-f0-9]{7,40}$/.test(revision ?? '')) throw new Error('Falta el commit del borrador.');
  const git = (...args) => execFileSync('git', args, {encoding: 'utf8', maxBuffer: 4_000_000}).trim();
  const sha = git('rev-parse', '--verify', revision + '^{commit}');
  const json = ruta => JSON.parse(git('show', sha + ':' + ruta));
  const archivos = git('ls-tree', '-r', '--name-only', sha, 'content/casos/borrador').split(/\r?\n/)
    .filter(f => /^content\/casos\/borrador\/ola1-D\d\d\.json$/.test(f));
  const casos = archivos.flatMap(f => ArchivoCasos.parse(json(f)).casos);
  if (!casos.length) throw new Error('No hay casos en borrador.');
  const {ejes, temas} = ArchivoEjes.parse(json('data/ejes.json'));
  const {enunciados} = ArchivoEnunciados.parse(json('data/enunciados.json'));
  const ruta = 'data/situaciones.json';
  const situaciones = git('ls-tree', '--name-only', sha, ruta)
    ? ArchivoSituaciones.parse(json(ruta)).situaciones : [];
  return {sha, casos, ejes, temas, enunciados, situaciones, fecha: git('show', '-s', '--format=%cs', sha)};
}
