/**
 * Exporta el contrato (data/schemas/contrato.ts) a JSON Schema, un archivo por tipo
 * de archivo de datos. Lo usan `npm run esquemas`, que escribe data/schemas/json/,
 * y la prueba que comprueba que esos archivos están al día.
 */
import { z } from 'zod';
import { ESQUEMA_POR_TIPO, VERSION_CONTRATO } from './contrato.ts';

export function esquemasJson(): Record<string, string> {
  const salida: Record<string, string> = {};
  for (const [tipo, esquema] of Object.entries(ESQUEMA_POR_TIPO)) {
    const json = z.toJSONSchema(esquema);
    const documento = {
      title: `Entenderse · ${tipo}`,
      description: `Contrato de datos ${VERSION_CONTRATO}. Generado desde data/schemas/contrato.ts con «npm run esquemas»; no se edita a mano. Este JSON Schema comprueba la forma, pero no las reglas entre campos (un vacío no es un 0, el voto vale como mucho ±1, una respuesta por caso…): esas solo las comprueban el contrato Zod y npm run check.`,
      ...json,
    };
    salida[`${tipo}.schema.json`] = `${JSON.stringify(documento, null, 2)}\n`;
  }
  return salida;
}
