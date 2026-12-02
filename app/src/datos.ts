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
export const opcionesPorCaso = new Map(recorrido.map(caso => [caso.id, mezclar(caso.opciones)]));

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
export const personal: Registro = {
  meta: { ...modelo.meta, fecha: new Date().toISOString().slice(0, 10) }, idioma: 'es',
  bancoVersion: casos.meta.version, respuestas: [], importancias: {}, situaciones: [],
  orientaciones: orientaciones(),
};

export function invertido(eje: Eje, registro: Registro): boolean {
  return (eje.orientacion === 'sorteo' ? registro.orientaciones?.[eje.id] : eje.orientacion) === 'invertida';
}

export function guardar(caso: Caso, eleccion: string, idioma: Idioma): boolean {
  const base = { casoId: caso.id, casoVersion: caso.version };
  const respuesta: Respuesta = eleccion === 'no-claro' || eleccion === 'saltar'
    ? { ...base, tipo: eleccion } : { ...base, tipo: 'opcion', opcionId: eleccion };
  if (!respuestasVigentes([respuesta], porId).length) return false;
  personal.idioma = idioma;
  personal.respuestas = [...personal.respuestas.filter(r => r.casoId !== caso.id), respuesta];
  return true;
}

export function perfil(registro: Registro) {
  const respuestas = respuestasVigentes(registro.respuestas, porId).sort((a, b) => a.casoId.localeCompare(b.casoId));
  return calcular({ ejes, casos, registro: { ...registro, respuestas } });
}
