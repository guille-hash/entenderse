import { z } from './validacion-local';
import { Registro } from '../../data/schemas/contrato';
import { situacionesEjemplo, VERSION_CONTRATO_MOTOR } from './contrato';
import { casos, ejes, prepararSesion, pueblo, type SesionCasos } from './datos';

// Formato exclusivo del banco ficticio. Versiona juntos la cabecera y los parámetros del cifrado.
const formato = 'entenderse-pueblo-v1';
const codificar = new TextEncoder();
const marca = codificar.encode(formato + '\n');
const limite = 1024 * 1024;
const longitudSal = 16, longitudIv = 12;
const comienzo = marca.length + longitudSal + longitudIv;
const porId = new Map(casos.casos.map(caso => [caso.id, caso]));
const bloques = new Set(ejes.bloques.map(b => b.id));
const sorteados = new Set(ejes.ejes.filter(e => e.orientacion === 'sorteo').map(e => e.id));
const grupos = new Map(situacionesEjemplo.situaciones.map(s => [s.id, s.grupo]));
const esquema = z.strictObject({
  formato: z.literal(formato), registro: Registro,
  orden: z.record(z.string().regex(/^CA-\d{3}$/), z.array(z.string())),
});

export class ErrorCopia extends Error {
  constructor(readonly aviso: 'archivo-mal' | 'contrasena-mal') { super(aviso); }
}

// El formato v1 solo admite registros del pueblo. Para descargar se permiten
// versiones anteriores del mismo banco, aunque ya no se puedan restaurar.
function esDelPueblo(registro: SesionCasos['registro']) {
  return casos.meta.datosDeEjemplo === true && registro.meta.datosDeEjemplo === true;
}

function compatibleConElPueblo(sesion: SesionCasos): boolean {
  const { registro, orden } = sesion;
  const { meta } = registro;
  if (meta.tipo !== 'registro' || !esDelPueblo(registro) || meta.contrato !== VERSION_CONTRATO_MOTOR
    || registro.bancoVersion !== casos.meta.version || meta.version !== '0.1.0'
    || Object.entries(registro.importancias).some(([id, p]) => !bloques.has(id) || p > Number.MAX_SAFE_INTEGER)
    || Object.keys(registro.orientaciones ?? {}).some(id => !sorteados.has(id))
    || new Set(registro.situaciones).size !== registro.situaciones.length
    || registro.situaciones.some(id => !grupos.has(id))
    || registro.situaciones.filter(id => grupos.get(id) === 'horario-trabajo').length > 1) return false;
  for (const respuesta of registro.respuestas) {
    const caso = porId.get(respuesta.casoId);
    if (!caso || caso.version !== respuesta.casoVersion) return false;
    const ids = respuesta.tipo === 'libre' ? respuesta.parecidaA : respuesta.tipo === 'opcion' ? [respuesta.opcionId] : [];
    if (new Set(ids).size !== ids.length || ids.some(id => !caso.opciones.some(o => o.id === id))) return false;
  }
  // Un sorteo incompleto o ajeno se rechaza, en vez de cambiar lo que la persona veía.
  return Object.keys(orden).length === pueblo.length && prepararSesion(sesion) === sesion;
}

export function avisoDeCopia(sesion: SesionCasos) {
  const { registro, orden } = sesion;
  if (!esquema.safeParse({ formato, registro, orden }).success || !esDelPueblo(registro)) return 'formato-ejemplo';
  return compatibleConElPueblo(sesion) ? null : 'anterior-ejemplo';
}

function validar(sinComprobar: unknown): SesionCasos {
  const { registro, orden } = esquema.parse(sinComprobar);
  const sesion = { registro, orden };
  if (!compatibleConElPueblo(sesion)) throw new ErrorCopia('archivo-mal');
  return sesion;
}

async function clave(texto: string, salt: Uint8Array<ArrayBuffer>, uso: 'encrypt' | 'decrypt') {
  const material = await crypto.subtle.importKey('raw', codificar.encode(texto), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 600_000}, material,
    {name: 'AES-GCM', length: 256}, false, [uso]);
}

export async function crearCopia({ registro, orden }: SesionCasos, contrasena: string): Promise<Blob> {
  const contenido = { formato, registro, orden };
  esquema.parse(contenido);
  if (!esDelPueblo(registro)) throw new ErrorCopia('archivo-mal');
  const datos = codificar.encode(JSON.stringify(contenido));
  if (datos.length + comienzo + 16 > limite) throw new ErrorCopia('archivo-mal');
  if (!contrasena) return new Blob([datos], {type: 'application/json'});
  const sal = crypto.getRandomValues(new Uint8Array(longitudSal));
  const iv = crypto.getRandomValues(new Uint8Array(longitudIv));
  const llave = await clave(contrasena, sal, 'encrypt');
  const cifrado = await crypto.subtle.encrypt({name: 'AES-GCM', iv, additionalData: marca}, llave, datos);
  return new Blob([marca, sal, iv, cifrado], {type: 'application/octet-stream'});
}

export async function leerCopia(archivo: File) {
  if (!archivo.size || archivo.size > limite) throw new ErrorCopia('archivo-mal');
  const bytes = new Uint8Array(await archivo.arrayBuffer());
  const cifrada = marca.every((b, i) => bytes[i] === b);
  if (cifrada && bytes.length <= comienzo + 16) throw new ErrorCopia('archivo-mal');
  async function abrir(contrasena: string) {
    let datos = bytes;
    if (cifrada) {
      const sal = bytes.slice(marca.length, marca.length + longitudSal);
      const iv = bytes.slice(marca.length + longitudSal, comienzo);
      const llave = await clave(contrasena, sal, 'decrypt');
      try {
        datos = new Uint8Array(await crypto.subtle.decrypt({name: 'AES-GCM', iv, additionalData: marca},
          llave, bytes.subarray(comienzo)));
      } catch { throw new ErrorCopia('contrasena-mal'); }
    }
    try {
      return validar(JSON.parse(new TextDecoder('utf-8', {fatal: true}).decode(datos)));
    } catch { throw new ErrorCopia('archivo-mal'); }
  }
  return { cifrada, abrir };
}
