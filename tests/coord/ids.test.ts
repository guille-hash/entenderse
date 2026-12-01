import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

// Cada C-### o X-### citado en los documentos debe existir en un tablero (C-113).
const RAIZ = fileURLToPath(new URL('../../', import.meta.url));
const TABLEROS = ['coord/TABLERO-claude.md', 'coord/TABLERO-codex.md'];
const FILA = /^\|\s*([CX]-\d{3})\s*\|/gm;
// Los números de asunto del TJUE (C-413/23) no son tareas.
const CITA = /\b([CX]-\d{3})\b(?!\/)/g;

function archivos(dir: string, ext: string[]): string[] {
  const ruta = path.join(RAIZ, dir);
  if (!fs.existsSync(ruta)) return [];
  if (fs.statSync(ruta).isFile()) return [dir];
  return fs.readdirSync(ruta, { withFileTypes: true }).flatMap((e) => {
    const rel = path.join(dir, e.name);
    if (e.isDirectory()) return e.name === 'node_modules' || e.name === 'revisiones' ? [] : archivos(rel, ext);
    return ext.some((x) => e.name.endsWith(x)) ? [rel] : [];
  });
}

describe('IDs de tareas', () => {
  const definidos = new Set(TABLEROS.flatMap((t) => [...fs.readFileSync(path.join(RAIZ, t), 'utf8').matchAll(FILA)].map((m) => m[1])));

  it('los tableros definen tareas y ninguna está repetida', () => {
    const todas = TABLEROS.flatMap((t) => [...fs.readFileSync(path.join(RAIZ, t), 'utf8').matchAll(FILA)].map((m) => m[1]));
    expect(todas.length).toBeGreaterThan(0);
    expect(new Set(todas).size).toBe(todas.length);
  });

  it('cada tarea citada existe en un tablero', () => {
    const fuentes = [
      'CLAUDE.md',
      'AGENTS.md',
      'README.md',
      ...archivos('coord', ['.md']),
      ...archivos('spec', ['.md']),
      ...archivos('design/brief.md', ['.md']),
      ...archivos('fuentes/manual29n/PROCEDENCIA.md', ['.md']),
      ...archivos('core', ['.ts']),
    ];
    const huerfanas: string[] = [];
    for (const rel of fuentes) {
      const texto = fs.readFileSync(path.join(RAIZ, rel), 'utf8');
      for (const m of texto.matchAll(CITA)) {
        if (!definidos.has(m[1]!)) huerfanas.push(`${rel}: ${m[1]}`);
      }
    }
    expect(huerfanas).toEqual([]);
  });
});
