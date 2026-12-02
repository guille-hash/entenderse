import {
  calcular, casosEjemplo, ejesEjemplo, registroEjemplo, respuestasVigentes,
  type ArchivoCasos, type ArchivoEjes, type Caso, type Eje, type Registro, type Respuesta,
} from './contrato';
import type { Idioma } from './idiomas';

const casos = casosEjemplo as ArchivoCasos;
export const ejes = ejesEjemplo as ArchivoEjes;
const modelo = registroEjemplo as Registro;
const porId = new Map(casos.casos.map(caso => [caso.id, caso]));

function casoDeBiblioteca(id: string): Caso {
  const caso = porId.get(id);
  if (!caso) throw new Error('Falta el caso de la biblioteca ' + id);
  return caso;
}
export const recorrido = [casoDeBiblioteca('CA-001'), casoDeBiblioteca('CA-002')];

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

export const muestra: Registro = { ...modelo, orientaciones: orientaciones(modelo.orientaciones) };

// El orden de presentación es propio de la interfaz y queda fuera del contrato del registro.
export interface SesionCasos {
  registro: Registro;
  orden: Record<string, string[]>;
}

export function prepararSesion(anterior?: SesionCasos): SesionCasos {
  const registro: Registro = anterior?.registro ?? {
    meta: { ...modelo.meta, fecha: new Date().toISOString().slice(0, 10) }, idioma: 'es',
    bancoVersion: casos.meta.version, respuestas: [], importancias: {}, situaciones: [],
  };
  const orden: SesionCasos['orden'] = {};
  for (const caso of recorrido) {
    const ids = caso.opciones.map(opcion => opcion.id);
    const previo = anterior?.orden?.[caso.id];
    orden[caso.id] = previo?.length === ids.length && ids.every(id => previo.includes(id)) ? previo : mezclar(ids);
  }
  const fijas = orientaciones(registro.orientaciones);
  if (anterior && Object.keys(fijas).length === Object.keys(registro.orientaciones ?? {}).length
    && recorrido.every(caso => orden[caso.id] === anterior.orden?.[caso.id])) return anterior;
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
  return { ...sesion, registro: { ...registro, idioma, bancoVersion: casos.meta.version, respuestas } };
}

export function perfil(registro: Registro) {
  const respuestas = respuestasVigentes(registro.respuestas, porId).sort((a, b) => a.casoId.localeCompare(b.casoId));
  return calcular({ ejes, casos, registro: { ...registro, respuestas } });
}
