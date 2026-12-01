#!/usr/bin/env node
/**
 * Sincroniza la rama de trabajo con una sola orden que funciona en cualquier
 * consola (también en Windows PowerShell 5.1, que no acepta «&&»):
 *   git fetch origin
 *   git pull --no-rebase origin <rama actual>
 *   git merge --no-edit origin/main
 * Se para en el primer error y remite a la recuperación (coord/PROTOCOLO.md §5).
 *
 * Uso: npm run sincronizar
 */
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rama = execFileSync('git', ['rev-parse', '--abbrev-ref', 'HEAD'], { cwd: RAIZ, encoding: 'utf8' }).trim();

for (const args of [
  ['fetch', 'origin'],
  ['pull', '--no-rebase', 'origin', rama],
  ['merge', '--no-edit', 'origin/main'],
]) {
  console.log(`> git ${args.join(' ')}`);
  try {
    execFileSync('git', args, { cwd: RAIZ, stdio: 'inherit' });
  } catch {
    console.error(`Ha fallado «git ${args.join(' ')}». Sin red, sigue con lo que no la necesite; con conflictos, aplica coord/PROTOCOLO.md §5.`);
    process.exit(1);
  }
}
console.log(`Rama ${rama} sincronizada con origin/${rama} y origin/main.`);
