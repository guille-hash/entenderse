/**
 * Motor de Entenderse: TypeScript puro, determinista y sin red.
 *
 * La API pública que se exporta desde este archivo es contrato de Claude
 * (ver coord/PROTOCOLO.md). Codex propone cambios en coord/CAMBIOS-CONTRATO.md.
 * La especificación del motor está en spec/producto-v2.md y llegará a
 * spec/metodo.md con las tareas C-102 y C-201.
 *
 * Los tipos de los datos vienen del contrato (data/schemas/contrato.ts, C-101).
 * Se importan solo como tipos: el motor no carga Zod ni valida en tiempo de
 * ejecución; los datos llegan validados por `npm run check` y por la fábrica.
 */
export const VERSION_MOTOR = '0.0.0' as const;

export type {
  ArchivoCandidaturas,
  ArchivoCasos,
  ArchivoEjes,
  ArchivoEnunciados,
  ArchivoLegislatura,
  ArchivoPosiciones,
  Bloque,
  Candidatura,
  Caso,
  Cita,
  ComparacionCandidatura,
  Eje,
  Enunciado,
  Meta,
  Opcion,
  Posicion,
  PosicionPersona,
  Procedencia,
  Registro,
  Respuesta,
  Resultado,
  Tema,
  Texto,
  ValorOpcion,
  Variante,
} from '../../data/schemas/contrato.ts';
