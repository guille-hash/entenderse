import type { SesionCasos } from './datos';

function abrir(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const solicitud = indexedDB.open('entenderse-ejemplo', 1);
    let bloqueada = false;
    solicitud.onupgradeneeded = () => solicitud.result.createObjectStore('sesiones');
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

// Leer y escribir en la misma transacción conserva las respuestas de otras pestañas.
export async function actualizarSesion(aplicar: (previa?: SesionCasos) => SesionCasos): Promise<SesionCasos> {
  const base = await abrir();
  try {
    return await new Promise<SesionCasos>((resolve, reject) => {
      const transaccion = base.transaction('sesiones', 'readwrite');
      const almacen = transaccion.objectStore('sesiones');
      const lectura = almacen.get('biblioteca');
      let actualizada: SesionCasos;
      lectura.onsuccess = () => {
        try {
          actualizada = aplicar(lectura.result);
          if (actualizada !== lectura.result) almacen.put(actualizada, 'biblioteca');
        } catch (error) {
          transaccion.abort();
          reject(error);
        }
      };
      transaccion.oncomplete = () => resolve(actualizada);
      transaccion.onabort = () => reject(transaccion.error);
    });
  } finally { base.close(); }
}
