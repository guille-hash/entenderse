import {
  calcular, casosEjemplo, ejesEjemplo, registroEjemplo, respuestasVigentes, VERSION_CONTRATO_MOTOR,
  type ArchivoCasos, type ArchivoEjes, type Caso, type Eje, type Registro, type Respuesta,
} from './contrato';
import type { Idioma } from './idiomas';

const casos = casosEjemplo as ArchivoCasos;
export const ejes = ejesEjemplo as ArchivoEjes;
const modelo = registroEjemplo as Registro;
const porId = new Map(casos.casos.map(caso => [caso.id, caso]));

function pasosDeCasos(prefijo: string, ids: string[]) {
  return ids.map((id, i) => {
    const caso = porId.get(id);
    if (!caso) throw new Error('Falta el caso de ejemplo ' + id);
    return {
      caso, numero: i + 1, total: ids.length, ruta: `${prefijo}-${i + 1}`,
      anterior: i > 0 ? `${prefijo}-${i}` : null,
      siguiente: i + 1 < ids.length ? `${prefijo}-${i + 2}` : 'mapa',
    };
  });
}
export const biblioteca = pasosDeCasos('caso', ['CA-001', 'CA-002']);
export const plaza = pasosDeCasos('plaza', ['CA-004', 'CA-005']);
export type Paso = (typeof biblioteca)[number];
const pasos = [...biblioteca, ...plaza];
export const porRuta = new Map(pasos.map(paso => [paso.ruta, paso]));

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

// Cuando la muestra no trae un sorteo, se lee con los mismos polos que el mapa de quien la abre.
export function muestra(registro: Registro): Registro {
  return { ...modelo, orientaciones: { ...registro.orientaciones, ...modelo.orientaciones } };
}

// El orden de presentación es propio de la interfaz y queda fuera del contrato del registro.
export interface SesionCasos {
  registro: Registro;
  orden: Record<string, string[]>;
}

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
  const registro: Registro = anterior ? actualizarProcedencia(anterior.registro) : {
    meta: metaPersonal(fechaLocal()), idioma: 'es',
    bancoVersion: casos.meta.version, respuestas: [], importancias: {}, situaciones: [],
  };
  const orden: SesionCasos['orden'] = {};
  for (const { caso } of pasos) {
    const ids = caso.opciones.map(opcion => opcion.id);
    const previo = anterior?.orden?.[caso.id];
    orden[caso.id] = previo?.length === ids.length && ids.every(id => previo.includes(id)) ? previo : mezclar(ids);
  }
  const fijas = orientaciones(registro.orientaciones);
  if (anterior && registro === anterior.registro
    && Object.keys(fijas).length === Object.keys(registro.orientaciones ?? {}).length
    && pasos.every(({ caso }) => orden[caso.id] === anterior.orden?.[caso.id])) return anterior;
  return { registro: { ...registro, orientaciones: fijas }, orden };
}

export function respuestaDelCaso(caso: Caso, registro: Registro) {
  return registro.respuestas.find(r => r.casoId === caso.id && respuestasVigentes([r], porId).length > 0);
}

export function invertido(eje: Eje, registro: Registro): boolean {
  return (eje.orientacion === 'sorteo' ? registro.orientaciones?.[eje.id] : eje.orientacion) === 'invertida';
}

export function anotarRespuesta(sesion: SesionCasos, respuesta: Respuesta, idioma: Idioma): SesionCasos {
  const registro = sesion.registro;
  const respuestas = registro.respuestas.filter(r => r.casoId !== respuesta.casoId);
  respuestas.push(respuesta);
  return {
    ...sesion,
    registro: { ...registro, meta: metaPersonal(fechaLocal()), idioma, bancoVersion: casos.meta.version, respuestas },
  };
}

export function perfil(registro: Registro) {
  const respuestas = respuestasVigentes(registro.respuestas, porId).sort((a, b) => a.casoId.localeCompare(b.casoId));
  return calcular({ ejes, casos, registro: { ...registro, respuestas } });
}
