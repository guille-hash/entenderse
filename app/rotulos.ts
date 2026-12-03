import type { Registro, Texto } from './src/contrato';

// Las vistas conservan sus claves tipadas. Los textos y las traducciones se editan en C-208.
const claves = [
  'marca', 'tituloPagina', 'sinJs', 'saltarContenido', 'tema', 'sistema', 'claro', 'oscuro', 'idioma',
  'entrada', 'verEjemplo', 'privacidad', 'temporal', 'falloGuardado', 'revisarRespuesta', 'revisarBorrador',
  'seguirTemporal', 'retomar', 'ficha', 'horarios', 'manana', 'tarde', 'noche', 'selecciona', 'otraForma',
  'tusPalabras', 'limiteTexto', 'parecidas', 'faltaTexto', 'faltaParecida', 'paso', 'continuar', 'verMiMapa',
  'regresar', 'perfil', 'perfilEjemplo', 'introMapa', 'introVacio', 'posicion', 'margen', 'ejes', 'tabla',
  'eje', 'margenTabla', 'explicaEscala', 'poloEscala', 'insuficiente', 'comparable', 'personal', 'pruebas',
  'resumen', 'avisoResumen', 'horizontal', 'vertical', 'lecturaPlano', 'margenesPlano', 'faltaUnEje',
  'faltanDosEjes', 'responderPlaza', 'retomarPlaza', 'revisarPlaza', 'respuestas', 'dudas', 'sinMargen',
  'revisar', 'volverPortada', 'verComparacion', 'verComparacionEjemplo', 'comparacionEjemplo', 'volverMapa',
  'continuarPueblo', 'revisarPueblo', 'fuentesPropuesta', 'acuerdoEnunciado', 'fechaConsulta', 'pendientePosicion',
  'leerFicha', 'tituloFicha', 'volverComparacion', 'loDeclarado', 'fuentesDelPueblo', 'historialVotos',
  'sinVotosDocumentados', 'sinPosicionDocumentada', 'votoLegislatura', 'programa', 'sintesis', 'declaraciones',
  'margenEnunciado', 'codificadaIA', 'codificadaPersona', 'corregidaPosicion', 'validadaPosicion', 'verTarjeta',
  'tituloPostal', 'explicaPostal', 'guardarImagen', 'falloImagen', 'postalEjemplo', 'postalPersonal',
  'tituloPuentes', 'sinPuentes', 'origenPostal', 'imagenDelEnlace', 'sinTraduccion', 'procedencia',
] as const;

const singulares = { respuestas: 'respuesta', dudas: 'duda' } as const;
export type ClaveRotulo = typeof claves[number] | typeof singulares[keyof typeof singulares];
type Ficha = Pick<Texto, Registro['idioma']>;
export type Rotulos = Record<ClaveRotulo, Ficha>;

/** El HTML inicial y el módulo de la web reciben las mismas cadenas al compilar. */
export function prepararRotulos(textos: readonly (Ficha & { id: string })[]): Rotulos {
  const porId = new Map(textos.map(texto => [texto.id, texto]));
  if (porId.size !== textos.length) throw new Error('El catálogo de la interfaz contiene un ID repetido.');
  const resultado = {} as Rotulos;
  for (const clave of claves) {
    const id = 'interfaz.' + clave.replace(/[A-Z]/g, letra => '-' + letra.toLowerCase());
    const entrada = porId.get(id);
    if (!entrada?.es) throw new Error('Falta el rótulo en castellano ' + id);
    const singular = clave === 'respuestas' || clave === 'dudas' ? singulares[clave] : undefined;
    const ficha: Ficha = { es: '' };
    const una: Ficha = { es: '' };
    for (const idioma of ['es', 'ca', 'eu', 'gl'] as const) {
      const cadena = entrada[idioma];
      if (cadena === undefined) continue;
      const formas = cadena.split(' | ');
      if (formas.length !== (singular ? 2 : 1) || formas.some(forma => !forma.trim())) {
        throw new Error('Revisar las formas de ' + id + ' (' + idioma + ')');
      }
      ficha[idioma] = formas.at(-1)!;
      if (singular) una[idioma] = formas[0]!;
    }
    resultado[clave] = ficha;
    if (singular) resultado[singular] = una;
  }
  return resultado;
}
