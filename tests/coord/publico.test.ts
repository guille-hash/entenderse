import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

// El repo es público (D-025): ni el paquete del manual del 29-N ni su PDF, ni
// ningún archivo con datos personales de candidatos, pueden volver a entrar.
const RAIZ = fileURLToPath(new URL('../../', import.meta.url));
const PROHIBIDOS = [
  /^fuentes\/manual29n\/(?!README\.md$)/,
  /^base\/manual29n\/.*\.pdf$/i,
  /(^|\/)candidatos[^/]*\.csv$/i,
  /(^|\/)evidencia_curricular[^/]*\.csv$/i,
  /(^|\/)equipos_por_persona[^/]*\.csv$/i,
];

describe('repo público', () => {
  it('no contiene el paquete del manual ni datos personales de candidatos', () => {
    const rastreados = execFileSync('git', ['ls-files', '-z'], { cwd: RAIZ, encoding: 'utf8' }).split('\0').filter(Boolean);
    expect(rastreados.length).toBeGreaterThan(0);
    expect(rastreados.filter((ruta) => PROHIBIDOS.some((p) => p.test(ruta)))).toEqual([]);
  });
});
