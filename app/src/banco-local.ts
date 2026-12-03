// Los dos bancos pueden compartir versiones e identificadores de caso y opción.
// El nombre del pueblo es el de las instalaciones anteriores.
type Archivo = { meta: { datosDeEjemplo: boolean } };

export class BancoIncompatible extends Error {
  constructor() { super('No se puede confirmar que los datos pertenezcan al mismo banco.'); }
}

export function almacenDelBanco(archivo: Archivo) {
  switch (archivo?.meta?.datosDeEjemplo) {
    case true: return 'entenderse-ejemplo';
    case false: return 'entenderse-espana';
    default: throw new BancoIncompatible();
  }
}

export function exigirBanco(banco: Archivo, ...archivos: Archivo[]) {
  const esperado = almacenDelBanco(banco);
  for (const archivo of archivos) {
    if (almacenDelBanco(archivo) !== esperado) throw new BancoIncompatible();
  }
}
