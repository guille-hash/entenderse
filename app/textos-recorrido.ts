import { readFileSync } from 'node:fs';
import type { Texto } from './src/contrato';

const obligatorias = [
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
  { id: 'datos.anterior-ejemplo', tipo: 'aviso', es: 'Tu copia conserva datos que esta versión del pueblo ya no reconoce. Puedes descargarla, pero no podrás abrirla aquí. Sin contraseña, cualquiera puede leerla en un editor de texto.' },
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

export function leerTextosRecorrido(): Texto[] {
  const ruta = new URL('../content/textos/recorrido.json', import.meta.url);
  const archivo: { textos: Texto[] } = JSON.parse(readFileSync(ruta, 'utf8'));
  const porId = new Map(archivo.textos.map(t => [t.id, t]));
  const textos = obligatorias.map(id => {
    const texto = porId.get(id);
    if (!texto?.es) throw new Error('Falta el texto del recorrido ' + id);
    return texto;
  });
  return [...textos, ...ejemplo.map(ficha => porId.get(ficha.id) ?? ficha)];
}
