/**
 * Motor de Entenderse: TypeScript puro, determinista y sin red.
 *
 * La API pública que se exporta desde este archivo es contrato de Claude
 * (ver coord/PROTOCOLO.md). Codex propone cambios en coord/CAMBIOS-CONTRATO.md.
 * El método está en spec/metodo.md (C-102) y el contrato de datos, en
 * spec/contrato-datos.md (C-101).
 *
 * Los tipos de los datos vienen del contrato (data/schemas/contrato.ts). Se
 * importan solo como tipos: el motor no carga Zod ni valida en tiempo de
 * ejecución; los datos llegan validados por `npm run check` y por la fábrica.
 */
export {
  calcular,
  comprobarEvidencias,
  contratoCompatible,
  respuestasVigentes,
  CANALES_DECLARADO,
  CANALES_VOTADO,
  NIVEL,
  REMUESTREOS,
  SEMILLA,
  VERSION_CONTRATO_MOTOR,
  VERSION_MOTOR,
  type DatosCandidaturas,
  type EntradaMotor,
  type OpcionesMotor,
} from './motor.ts';
export {
  ESCALA,
  IMPORTANCIA_POR_DEFECTO,
  MINIMO_CASOS_POR_EJE,
  MINIMO_EJES_COMPARABLES,
  UMBRAL_ACUERDO,
  UMBRAL_SEPARACION,
  casosConRespaldoDistinto,
  pesosPorDeclaracion,
  solapan,
  numeroRomano,
  type Canal,
} from './comparacion.ts';
// CC-003: qué aporta una respuesta vigente a cada eje (valor y peso), la misma función que usa la posición.
// CC-005: qué casos cuentan como una misma decisión (C-205 y CC-004), la regla que usa el informe; para que el visor agrupe igual.
export { MINIMO_RESPUESTAS_EJE, aportes, decisionesDe, type Aporte } from './posicion.ts';
export {
  asignarLetras,
  causaDelEmpate,
  redactarComparacion,
  rellenar,
  TEXTOS_COMPARACION,
  textosPorId,
  type Apartado,
  type ComparacionRedactada,
  type EntradaRedaccion,
  type LineaTexto,
  type Lengua,
  type TarjetaCiega,
} from './plantillas.ts';
export {
  FIRMEZA_SIN_MARGEN,
  MAXIMO_EJES_DEFINE,
  MAXIMO_OPCIONES_EJE,
  redactarInforme,
  TEXTOS_INFORME,
  type EntradaInforme,
  type FirmezaEje,
  type InformeRedactado,
  type JuicioFirmeza,
} from './informe.ts';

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
