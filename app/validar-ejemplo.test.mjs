import { afterEach, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.doUnmock('node:fs/promises');
  vi.resetModules();
});

it.each([['DELTA', 'programa'], ['BETA', 'votos']])('la compilación identifica la cita rota de %s en %s', async (id, canal) => {
  // Solo cambia la lectura de las posiciones en esta ejecución del validador. Los archivos siguen intactos.
  vi.doMock('node:fs/promises', async importar => {
    const fs = await importar();
    return {
      ...fs,
      async readFile(ruta, codificacion) {
        const datos = await fs.readFile(ruta, codificacion);
        if (!ruta.pathname.endsWith('/data/ejemplo/posiciones.json')) return datos;
        const archivo = JSON.parse(datos);
        const posicion = archivo.posiciones.find(p => p.candidaturaId === id && p.canal === canal && p.cita);
        posicion.cita.fuenteId = 'F-9999';
        return JSON.stringify(archivo);
      },
    };
  });
  await expect(import('./validar-ejemplo.mjs')).rejects.toThrow(new RegExp(`Posición ${id}/[^/]+/${canal}.*no existe la fuente F-9999`));
});
