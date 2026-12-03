import {
  asignarLetras, calcular, candidaturasEjemplo, casosEjemplo, ejesEjemplo, enunciadosEjemplo, legislaturaEjemplo,
  posicionesEjemplo, registroEjemplo, respuestasVigentes, situacionesEjemplo, VERSION_CONTRATO_MOTOR,
  type ArchivoCasos, type ArchivoEjes, type Caso, type DatosCandidaturas, type Eje, type Registro, type Respuesta,
} from './contrato';
import type { Idioma } from './idiomas';
import { exigirBanco } from './banco-local';

export const casos = casosEjemplo as ArchivoCasos;
export const ejes = ejesEjemplo as ArchivoEjes;
export const turnos = situacionesEjemplo.situaciones.filter(s => s.grupo === 'horario-trabajo');
const idsTurno = new Set(turnos.map(s => s.id));
export const datosDelPueblo: DatosCandidaturas = {
  candidaturas: candidaturasEjemplo as DatosCandidaturas['candidaturas'],
  enunciados: enunciadosEjemplo as DatosCandidaturas['enunciados'],
  posiciones: posicionesEjemplo as DatosCandidaturas['posiciones'],
  referencia: legislaturaEjemplo.referencia,
};
const modelo = registroEjemplo as Registro;
exigirBanco(casos, ejes, modelo, situacionesEjemplo, legislaturaEjemplo);
const porId = new Map(casos.casos.map(caso => [caso.id, caso]));

function pasosDeCasos(prefijo: string, ids: string[], destino = 'mapa') {
  return ids.map((id, i) => {
    const caso = porId.get(id);
    if (!caso) throw new Error('Falta el caso de ejemplo ' + id);
    return {
      caso, numero: i + 1, total: ids.length, ruta: `${prefijo}-${i + 1}`,
      anterior: i > 0 ? `${prefijo}-${i}` : null,
      siguiente: i + 1 < ids.length ? `${prefijo}-${i + 2}` : destino,
    };
  });
}
export const biblioteca = pasosDeCasos('caso', ['CA-001', 'CA-002']);
export const plaza = pasosDeCasos('plaza', ['CA-004', 'CA-005']);
const ejesComparables = new Set(ejes.ejes.filter(eje => eje.uso === 'comparable').map(eje => eje.id));
export const pueblo = pasosDeCasos('pueblo', casos.casos.filter(caso => ejesComparables.has(caso.ejeId)).map(caso => caso.id), 'importancia');
export type Paso = (typeof biblioteca)[number];
const pasos = [...biblioteca, ...plaza, ...pueblo];
export const porRuta = new Map(pasos.map(paso => [paso.ruta, paso]));
const casosDelRecorrido = new Map(pasos.map(({ caso }) => [caso.id, caso]));

// La revisión individual usa el mismo formulario, orden y registro. No añade pasos al recorrido.
export const revisiones = new Map(pueblo.map(paso => {
  const destino = 'mapa-' + paso.caso.ejeId;
  const revision = { ...paso, ruta: 'revisar-' + paso.numero, anterior: destino, siguiente: destino };
  porRuta.set(revision.ruta, revision);
  return [paso.caso.id, revision];
}));

// Son los temas de los dos recorridos ficticios. El par del banco político depende de C-201.
export const ejesResumenEjemplo = [biblioteca[0]!.caso.ejeId, plaza[0]!.caso.ejeId] as const;

function mezclar<T>(lista: T[]): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j]!, copia[i]!];
  }
  return copia;
}
function orientaciones(guardadas: Registro['orientaciones'] = {}) {
  const elegidas = { ...guardadas };
  for (const eje of ejes.ejes) {
    if (eje.orientacion === 'sorteo' && !elegidas[eje.id]) {
      elegidas[eje.id] = Math.random() < .5 ? 'directa' : 'invertida';
    }
  }
  return elegidas;
}

function letrasPersonales(anteriores: Registro['ciegas']): NonNullable<Registro['ciegas']> {
  const { referencia } = legislaturaEjemplo;
  const previas = anteriores?.letras ?? {};
  const letras: Record<string, string> = {};
  const usadas = new Set<string>();
  for (const id of referencia) {
    const letra = previas[id];
    if (letra && /^[A-Z]$/.test(letra) && !usadas.has(letra)) {
      letras[id] = letra;
      usadas.add(letra);
    }
  }
  if (anteriores && usadas.size === referencia.length && Object.keys(previas).length === referencia.length) return anteriores;
  const sorteo = asignarLetras(referencia, crypto.getRandomValues(new Uint32Array(1))[0]!);
  if (!usadas.size) return { letras: sorteo };
  // Las letras ya vistas se conservan. Cada incorporación sortea la suya entre las que aún quedan.
  const libres = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].filter(letra => !usadas.has(letra));
  for (const id of Object.keys(sorteo)) {
    if (letras[id]) continue;
    const azar = crypto.getRandomValues(new Uint32Array(1))[0]! / 2 ** 32;
    const indice = Math.floor(azar * libres.length);
    letras[id] = libres.splice(indice, 1)[0]!;
  }
  return { letras };
}

// Cuando la muestra no trae un sorteo, se lee con los mismos polos que el mapa de quien la abre.
export function muestra(registro: Registro): Registro {
  exigirBanco(casos, registro);
  return { ...modelo, orientaciones: { ...registro.orientaciones, ...modelo.orientaciones } };
}

// El orden de presentación es propio de la interfaz y queda fuera del contrato del registro.
export interface SesionCasos {
  registro: Registro;
  orden: Record<string, string[]>;
  // Distingue las pestañas anteriores a una sustitución. No se exporta.
  reinicio?: string;
}
export type Guardar = (aplicar: (previa: SesionCasos) => SesionCasos, soloPestana: boolean) => Promise<SesionCasos>;

function fechaLocal(fecha = new Date()): string {
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');
  return [String(fecha.getFullYear()).padStart(4, '0'), mes, dia].join('-');
}

function metaPersonal(fecha: string): Registro['meta'] {
  return {
    tipo: 'registro', version: '0.1.0', contrato: VERSION_CONTRATO_MOTOR, fecha,
    generadoPor: 'Entenderse (navegador)', datosDeEjemplo: casos.meta.datosDeEjemplo,
  };
}

function actualizarProcedencia(registro: Registro): Registro {
  // Las primeras sesiones de la biblioteca copiaban la cabecera del perfil de muestra.
  if (registro.meta.generadoPor !== 'a mano (datos de ejemplo de C-101)') return registro;
  let ultimo = -Infinity;
  for (const { momento } of registro.respuestas) {
    const instante = momento ? Date.parse(momento) : NaN;
    if (instante > ultimo) ultimo = instante;
  }
  const fecha = Number.isFinite(ultimo) ? fechaLocal(new Date(ultimo)) : registro.meta.fecha;
  return { ...registro, meta: metaPersonal(fecha) };
}

export function prepararSesion(anterior?: SesionCasos): SesionCasos {
  // Comprobar antes de migrar una cabecera antigua o completar el sorteo.
  if (anterior) exigirBanco(casos, anterior.registro);
  const registro: Registro = anterior ? actualizarProcedencia(anterior.registro) : {
    meta: metaPersonal(fechaLocal()), idioma: 'es',
    bancoVersion: casos.meta.version, respuestas: [], importancias: {}, situaciones: [],
  };
  const orden: SesionCasos['orden'] = {};
  for (const caso of casosDelRecorrido.values()) {
    const ids = caso.opciones.map(opcion => opcion.id);
    const previo = anterior?.orden?.[caso.id];
    orden[caso.id] = previo?.length === ids.length && ids.every(id => previo.includes(id)) ? previo : mezclar(ids);
  }
  const fijas = orientaciones(registro.orientaciones);
  const ciegas = letrasPersonales(registro.ciegas);
  if (anterior && registro === anterior.registro && ciegas === registro.ciegas
    && Object.keys(fijas).length === Object.keys(registro.orientaciones ?? {}).length
    && pasos.every(({ caso }) => orden[caso.id] === anterior.orden?.[caso.id])) return anterior;
  return { ...anterior, registro: { ...registro, orientaciones: fijas, ciegas }, orden };
}

export function respuestaDelCaso(caso: Caso, registro: Registro) {
  exigirBanco(casos, registro);
  return registro.respuestas.find(r => r.casoId === caso.id && respuestasVigentes([r], porId).length > 0);
}

export function respuestaAntigua(caso: Caso, registro: Registro) {
  return registro.respuestas.some(r => r.casoId === caso.id) && !respuestaDelCaso(caso, registro);
}

export function pendientesBiblioteca(registro: Registro) {
  return biblioteca.filter(({ caso }) => !respuestaDelCaso(caso, registro));
}

// El recorrido largo reutiliza los casos de la biblioteca y la plaza, incluidos los saltos.
export function pendientesPueblo(registro: Registro) {
  return pueblo.filter(({ caso }) => !respuestaDelCaso(caso, registro));
}

export function siguientePendiente(paso: Paso, registro: Registro): string {
  const recorrido = [biblioteca, plaza, pueblo].find(lista => lista.includes(paso));
  if (!recorrido) return paso.siguiente; // La revisión individual vuelve al eje.
  const pendientes = recorrido.filter(p => !respuestaDelCaso(p.caso, registro));
  // El pueblo completa los huecos anteriores antes de pedir los pesos.
  // Los recorridos cortos terminan con «Ver mi mapa», incluso desde un enlace directo.
  const siguiente = pendientes.find(p => p.numero > paso.numero) ?? (recorrido === pueblo ? pendientes[0] : undefined);
  return siguiente?.ruta ?? recorrido.at(-1)!.siguiente;
}

export function hayRespuestasAntiguas(registro: Registro) {
  exigirBanco(casos, registro);
  return respuestasVigentes(registro.respuestas, porId).length < registro.respuestas.length;
}

export function turnosGuardados(registro: Registro): string[] {
  return turnos.filter(s => registro.situaciones.includes(s.id)).map(s => s.id);
}

// Cambiar el turno conserva otros grupos de situación, incluso los de un banco anterior.
export function anotarTurno(sesion: SesionCasos, elegido: string, idioma: Idioma): SesionCasos {
  exigirBanco(casos, sesion.registro);
  const situaciones = sesion.registro.situaciones.filter(id => !idsTurno.has(id));
  if (idsTurno.has(elegido)) situaciones.push(elegido);
  return { ...sesion, registro: { ...sesion.registro, meta: metaPersonal(fechaLocal()), situaciones, idioma } };
}

export function anotarPesos(sesion: SesionCasos, cambios: Registro['importancias'], idioma: Idioma): SesionCasos {
  exigirBanco(casos, sesion.registro);
  const importancias = { ...sesion.registro.importancias, ...cambios };
  return { ...sesion, registro: { ...sesion.registro, meta: metaPersonal(fechaLocal()), importancias, idioma } };
}

// La tarjeta adapta la redacción. El motor y el registro siguen usando el caso del banco.
export function casoEnSituacion(caso: Caso, situaciones: readonly string[] = []): Caso {
  const aplicables = caso.variantes?.filter(v => situaciones.includes(v.situacionId));
  // Con dos perspectivas aplicables, la escena común evita elegir una por la persona.
  if (aplicables?.length !== 1) return caso;
  const variante = aplicables[0]!;
  return {
    ...caso,
    escena: variante.escena,
    pregunta: variante.pregunta ?? caso.pregunta,
    opciones: caso.opciones.map(opcion => {
      const cambio = variante.opciones?.find(o => o.id === opcion.id);
      if (!cambio) return opcion;
      return {
        ...opcion,
        texto: cambio.texto ?? opcion.texto,
        razon: cambio.razon ?? opcion.razon,
        precio: cambio.precio ?? opcion.precio,
      };
    }),
  };
}

export function invertido(eje: Eje, registro: Registro): boolean {
  return (eje.orientacion === 'sorteo' ? registro.orientaciones?.[eje.id] : eje.orientacion) === 'invertida';
}

export function anotarRespuesta(sesion: SesionCasos, respuesta: Respuesta, idioma: Idioma): SesionCasos {
  const registro = sesion.registro;
  exigirBanco(casos, registro);
  const respuestas = registro.respuestas.filter(r => r.casoId !== respuesta.casoId);
  respuestas.push(respuesta);
  return {
    ...sesion,
    registro: { ...registro, meta: metaPersonal(fechaLocal()), idioma, bancoVersion: casos.meta.version, respuestas },
  };
}

function comprobarEntrada(registro: Registro, datos?: DatosCandidaturas) {
  exigirBanco(casos, ejes, registro);
  if (datos) exigirBanco(casos, datos.candidaturas, datos.enunciados, datos.posiciones);
}

export function perfil(registro: Registro, candidaturas?: DatosCandidaturas) {
  comprobarEntrada(registro, candidaturas);
  const respuestas = respuestasVigentes(registro.respuestas, porId).sort((a, b) => a.casoId.localeCompare(b.casoId));
  return calcular({ ejes, casos, registro: { ...registro, respuestas }, ...(candidaturas ? { candidaturas } : {}) });
}

// La cobertura depende de que exista una respuesta, sea cual sea la opción.
// Consultamos al motor con el recorrido completo y descartamos todos los valores de coincidencia.
export function propuestasConCobertura(candidaturas: DatosCandidaturas): ReadonlySet<string> {
  const registro: Registro = {
    meta: modelo.meta, idioma: 'es', bancoVersion: casos.meta.version, situaciones: [], importancias: {},
    respuestas: pueblo.map(({ caso }) => ({
      tipo: 'opcion', casoId: caso.id, casoVersion: caso.version, opcionId: caso.opciones[0]!.id,
    })),
  };
  comprobarEntrada(registro, candidaturas);
  const { comparacion } = calcular({ ejes, casos, registro, candidaturas }, { remuestreos: 0 });
  return new Set(comparacion?.candidaturas.filter(c => c.apta).map(c => c.candidaturaId));
}
