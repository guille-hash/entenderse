import { almacenDelBanco, exigirBanco } from './banco-local';
import { casos, prepararSesion, type SesionCasos } from './datos';

const nombre = almacenDelBanco(casos);

// Solo se comunica la confirmación de la escritura. Cada pestaña lee los datos de IndexedDB.
export function observarSesion(alCambiar: () => void, olvidarTemporal: () => void) {
  let canal: BroadcastChannel | undefined;
  try {
    canal = new BroadcastChannel(nombre);
    canal.onmessage = e => {
      if (e.data === 'borrado') olvidarTemporal();
      alCambiar();
    };
  } catch { /* El foco y la navegación también permiten recuperar los cambios. */ }
  addEventListener('focus', alCambiar);
  addEventListener('pageshow', evento => { if (evento.persisted) alCambiar(); });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') alCambiar();
  });
  return (borrado = false) => {
    try { canal?.postMessage(borrado ? 'borrado' : null); }
    catch { /* La respuesta ya está confirmada aunque el canal haya dejado de estar disponible. */ }
  };
}

function abrir(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const solicitud = indexedDB.open(nombre, 1);
    let bloqueada = false;
    solicitud.onupgradeneeded = () => {
      // Una base recién creada guarda el sorteo. Tras «Borrar todo» el almacén existe y está vacío.
      solicitud.result.createObjectStore('sesiones').put(prepararSesion(), 'biblioteca');
    };
    solicitud.onerror = () => reject(solicitud.error);
    solicitud.onblocked = () => {
      bloqueada = true;
      reject(new Error('Apertura de IndexedDB bloqueada'));
    };
    solicitud.onsuccess = () => {
      if (bloqueada) solicitud.result.close();
      else resolve(solicitud.result);
    };
  });
}

// Sin registro, el sorteo solo vive en memoria hasta que se confirma un dato nuevo.
let vacia: SesionCasos | undefined;
function sinGuardar(): SesionCasos {
  return vacia ??= { ...prepararSesion(), reinicio: 'borrada' };
}
function nuevoRegistro(sesion: SesionCasos): SesionCasos {
  return { ...sesion, reinicio: crypto.getRandomValues(new Uint32Array(4)).join('-') };
}

// Comprobar la versión visible y escribir o borrar forman una sola transacción.
async function transaccionDeSesion(aplicar: (previa: SesionCasos) => SesionCasos | null): Promise<SesionCasos> {
  const base = await abrir();
  try {
    return await new Promise<SesionCasos>((resolve, reject) => {
      const transaccion = base.transaction('sesiones', 'readwrite');
      const almacen = transaccion.objectStore('sesiones');
      const lectura = almacen.get('biblioteca');
      let actualizada: SesionCasos;
      lectura.onsuccess = () => {
        try {
          const previa: SesionCasos = lectura.result === undefined ? sinGuardar() : lectura.result;
          // Comprobar en la transacción, incluso si otra pestaña cambió el
          // registro después de abrir un caso o el diálogo de borrado.
          exigirBanco(casos, previa?.registro);
          const cambio = aplicar(previa);
          if (cambio) exigirBanco(casos, cambio.registro);
          if (!cambio) {
            almacen.clear();
            vacia = undefined;
            actualizada = sinGuardar();
          } else if (cambio !== previa) {
            actualizada = cambio.reinicio === 'borrada' ? nuevoRegistro(cambio) : cambio;
            almacen.put(actualizada, 'biblioteca');
          } else actualizada = previa;
        } catch (error) {
          transaccion.abort();
          reject(error);
        }
      };
      transaccion.oncomplete = () => {
        if (actualizada.reinicio !== 'borrada') vacia = undefined;
        resolve(actualizada);
      };
      transaccion.onabort = () => reject(transaccion.error);
    });
  } finally { base.close(); }
}

export function consultarSesion() {
  return transaccionDeSesion(prepararSesion);
}

export function actualizarSesion(origen: SesionCasos, aplicar: (previa: SesionCasos) => SesionCasos) {
  exigirBanco(casos, origen.registro);
  return transaccionDeSesion(previa => {
    if (origen.reinicio !== previa.reinicio || (previa.reinicio === 'borrada' && previa !== origen)) return previa;
    return aplicar(prepararSesion(previa));
  });
}

export async function sustituirSesion(origen: SesionCasos, nueva: SesionCasos | null, vigente: () => boolean) {
  exigirBanco(casos, origen.registro);
  if (nueva) exigirBanco(casos, nueva.registro);
  let confirmado = false;
  const actual = await transaccionDeSesion(previa => {
    if (!vigente() || JSON.stringify(origen) !== JSON.stringify(previa)) return previa;
    confirmado = true;
    return nueva ? nuevoRegistro(nueva) : null;
  });
  return { actual, confirmado };
}
