import { existsSync, readFileSync } from 'node:fs';
import type { Texto } from './src/contrato';

const obligatorias = [
  'llegada.que-no-es', 'llegada.datos', 'llegada.saber-mas',
  'situacion.titulo', 'situacion.garantias', 'situacion.prefiero-no-decirlo', 'situacion.saltar',
  'situacion.guardar', 'situacion.otro-lado', 'situacion.otro-lado-explica', 'importancia.titulo',
  'importancia.por-defecto', 'importancia.poco', 'importancia.mucho', 'importancia.nada-explica',
  'importancia.valor', 'importancia.igualar', 'importancia.continuar', 'datos.titulo',
  'datos.donde', 'datos.copia', 'datos.copia-explica', 'datos.contrasena',
  'datos.cargar', 'datos.cargar-confirma', 'datos.cargar-si', 'datos.cargar-no',
  'datos.contrasena-mal', 'datos.archivo-mal', 'datos.cargado', 'datos.borrar',
  'datos.borrar-confirma', 'datos.borrar-si', 'datos.borrar-no', 'datos.borrado',
];

// Rótulos específicos del pueblo propuestos para C-208. El catálogo editorial tiene prioridad.
const ejemplo = [
  { id: 'llegada.intro-ejemplo', tipo: 'texto', es: '¿Cuándo abrirías la biblioteca? Toma dos decisiones y mira tu mapa. Con más casos puedes compararte con cuatro propuestas sin conocer sus nombres.' },
  { id: 'llegada.privacidad-ejemplo', tipo: 'texto', es: 'Tus respuestas se quedan en este navegador.' },
  { id: 'llegada.biblioteca-ejemplo', tipo: 'texto', es: 'Biblioteca · {total} casos · unos 2 min' },
  { id: 'llegada.pueblo-ejemplo', tipo: 'texto', es: 'Pueblo · {total} casos · unos 8 min' },
  { id: 'llegada.avance-biblioteca', tipo: 'texto', es: 'Biblioteca · {vistos} de {total} casos' },
  { id: 'llegada.avance-pueblo', tipo: 'texto', es: 'Pueblo · {vistos} de {total} casos' },
  { id: 'llegada.recorrer-ejemplo', tipo: 'boton', es: 'Recorrer el pueblo' },
  { id: 'llegada.seguir-ejemplo', tipo: 'boton', es: 'Seguir por el caso {actual}' },
  { id: 'llegada.casos-ejemplo', tipo: 'texto', es: 'El recorrido del pueblo incluye los casos de la biblioteca. Puedes seguir donde lo dejaste sin repetirlos.' },
  { id: 'vacio.dudas', tipo: 'texto', es: 'Has marcado «No lo tengo claro». Cada duda cuenta en su eje sin situarte en ningún punto.' },
  { id: 'vacio.saltos', tipo: 'texto', es: 'En este recorrido solo has saltado casos. Puedes volver a ellos cuando quieras.' },
  { id: 'vacio.version', tipo: 'texto', es: 'Las respuestas anteriores no corresponden a la versión actual de los casos.' },
  { id: 'situacion.intro-ejemplo', tipo: 'texto', es: 'Si quieres, indica algo de tu vida para que los casos te resulten más cercanos.' },
  { id: 'importancia.intro-ejemplo', tipo: 'texto', es: 'Mueve la barra de cada bloque según lo que te importe. Su peso se reparte entre sus temas.' },
  { id: 'importancia.efecto-ejemplo', tipo: 'aviso', es: 'La importancia no mueve tu posición en el mapa. Sirve para comparar tus respuestas con las propuestas.' },
  { id: 'datos.clave-ejemplo', tipo: 'texto', es: 'Contraseña de la copia' },
  { id: 'datos.repetir-ejemplo', tipo: 'texto', es: 'Repite la contraseña' },
  { id: 'datos.sin-clave-ejemplo', tipo: 'boton', es: 'Descargar sin contraseña' },
  { id: 'datos.con-clave-ejemplo', tipo: 'boton', es: 'Descargar con contraseña' },
  { id: 'datos.distintas-ejemplo', tipo: 'aviso', es: 'Las contraseñas no coinciden. Revísalas antes de descargar la copia.' },
  { id: 'datos.cambios-ejemplo', tipo: 'aviso', es: 'Tus datos han cambiado. Revisa lo guardado antes de volver a intentarlo.' },
  { id: 'datos.fallo-ejemplo', tipo: 'aviso', es: 'El navegador no pudo completar la operación. Puedes intentarlo otra vez.' },
  { id: 'datos.temporal-ejemplo', tipo: 'aviso', es: 'Puedes descargar lo que hay en esta pestaña. Para abrir una copia o borrar los datos guardados, vuelve a entrar cuando el navegador permita guardarlos.' },
] satisfies Texto[];

// C-208 parte 4, hasta su integración en main. Solo se incluyen las claves usadas por la web.
const vacios = [
  { id: 'vacio.sin-respuestas', tipo: 'texto', es: 'Aún no has respondido ningún caso. Cuando lo hagas, aquí verás tu mapa.' },
  { id: 'vacio.no-existe', tipo: 'texto', es: 'Esta página no existe.' },
  { id: 'vacio.sin-conexion', tipo: 'aviso', es: 'Estás sin conexión. Puedes seguir respondiendo: lo que confirmes se guarda en este navegador.' },
  { id: 'vacio.sin-conexion-temporal', tipo: 'aviso', es: 'Estás sin conexión. Puedes seguir respondiendo en esta pestaña. Si la cierras o recargas, perderás los cambios hechos solo aquí; lo que ya estaba guardado en este navegador se conserva.' },
] satisfies Texto[];

export function leerTextosRecorrido(): Texto[] {
  const ruta = new URL('../content/textos/recorrido.json', import.meta.url);
  const archivo: { textos: Texto[] } = JSON.parse(readFileSync(ruta, 'utf8'));
  const rutaInforme = new URL('../content/textos/informe.json', import.meta.url);
  const informe: Texto[] = existsSync(rutaInforme) ? JSON.parse(readFileSync(rutaInforme, 'utf8')).textos : vacios;
  const porId = new Map([...informe, ...archivo.textos].map(t => [t.id, t]));
  const textos = [...obligatorias, ...vacios.map(t => t.id)].map(id => {
    const texto = porId.get(id);
    if (!texto?.es) throw new Error('Falta el texto del recorrido ' + id);
    return texto;
  });
  return [...textos, ...ejemplo.map(ficha => porId.get(ficha.id) ?? ficha)];
}
