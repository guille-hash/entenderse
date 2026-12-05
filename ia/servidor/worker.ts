/**
 * Entrada del Worker de Cloudflare (C-305). Solo une el entorno, el contador en KV y los dos prompts con `atender`.
 * No está desplegado: hace falta la autorización de Guille, la clave (P-004) y el espacio KV (P-002).
 */
import promptSistema from '../prompts/informe-criterio/sistema.md';
import promptLector from '../prompts/lector-libre/sistema.md';
import { contadorKV, type EspacioKV } from './contador-kv.ts';
import vetados from '../../content/terminos-vetados.json';
import type { ArchivoTerminosVetados } from '../../data/schemas/contrato.ts';
import { atender, errorInterno, type Entorno } from './servidor.ts';

export default {
  async fetch(peticion: Request, entorno: Entorno & { GASTO: EspacioKV }): Promise<Response> {
    try {
      return await atender(peticion, entorno, {
        contador: contadorKV(entorno.GASTO),
        ahora: () => new Date(),
        promptSistema,
        promptLector,
        vetados: (vetados as unknown as ArchivoTerminosVetados).terminos,
      });
    } catch {
      return errorInterno();
    }
  },
};
