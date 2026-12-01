/**
 * Comprueba que un destino es el repo PRIVADO de fuentes antes de escribir en él
 * nada con datos personales (D-025). No basta con estar fuera de la carpeta del
 * repo público: otro worktree suyo, un clon o una unión de Windows también lo
 * están. Por eso se comprueban la ubicación física, la raíz Git y los remotos.
 *
 * Lo usa factory/importar-manual29n.mjs y lo prueba tests/factory/importar-manual29n.test.ts.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

/** El único repo autorizado para guardar las fuentes con datos personales. */
export const REPO_FUENTES = 'guille-hash/entenderse-fuentes';
const REMOTO_AUTORIZADO =
  /^(?:https:\/\/(?:[^@/]+@)?github\.com\/|git@github\.com:|ssh:\/\/git@github\.com\/)guille-hash\/entenderse-fuentes(?:\.git)?\/?$/i;
// El repo público y su archivo: nunca son destino de las fuentes.
const REMOTO_PROHIBIDO = /guille-hash\/entenderse(?:-archivo)?(?:\.git)?\/?$/i;

// Sin variables GIT_* heredadas, que podrían apuntar git a otro repo.
const ENTORNO = Object.fromEntries(Object.entries(process.env).filter(([clave]) => !clave.toUpperCase().startsWith('GIT_')));

const real = (ruta) => fs.realpathSync.native(ruta);
const dentro = (hijo, padre) => {
  const rel = path.relative(padre, hijo);
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
};
const git = (cwd, args) =>
  execFileSync('git', args, { cwd, env: ENTORNO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();

/** Rutas físicas del repo público y de todos sus worktrees. */
function rutasPublicas(raizPublica) {
  const rutas = [real(raizPublica)];
  try {
    for (const linea of git(raizPublica, ['worktree', 'list', '--porcelain']).split(/\r?\n/)) {
      const ruta = linea.startsWith('worktree ') ? linea.slice('worktree '.length) : '';
      if (ruta && fs.existsSync(ruta)) rutas.push(real(ruta));
    }
  } catch {
    // Sin git o fuera de un repo: queda al menos la propia carpeta.
  }
  return rutas;
}

/**
 * Devuelve la raíz física del repo privado y su carpeta `subcarpeta`, o lanza un
 * error que explica por qué no se puede escribir allí.
 */
export function comprobarDestinoPrivado(raizPublica, fuentesPrivadas, subcarpeta) {
  if (!fs.existsSync(fuentesPrivadas)) {
    throw new Error(`no existe ${fuentesPrivadas}; clona antes el repo privado con «gh repo clone ${REPO_FUENTES} "${fuentesPrivadas}"»`);
  }
  const raiz = real(fuentesPrivadas);

  for (const publica of rutasPublicas(raizPublica)) {
    if (dentro(raiz, publica) || dentro(publica, raiz)) {
      throw new Error(`${raiz} está dentro del repo público o de uno de sus worktrees (${publica}), o lo contiene`);
    }
  }

  let superior;
  try {
    superior = real(path.resolve(git(raiz, ['rev-parse', '--show-toplevel'])));
  } catch {
    throw new Error(`${raiz} no es un repo Git; tiene que ser un clon de ${REPO_FUENTES}`);
  }
  if (path.relative(superior, raiz) !== '') {
    throw new Error(`${raiz} no es la raíz de su repo Git (${superior}); indica la raíz del clon de ${REPO_FUENTES}`);
  }

  let origen = '';
  try {
    origen = git(raiz, ['remote', 'get-url', 'origin']);
  } catch {
    // Sin remoto origin: lo rechaza la comprobación siguiente.
  }
  // Los mensajes nunca repiten la URL del remoto: podría llevar credenciales.
  if (!REMOTO_AUTORIZADO.test(origen)) {
    throw new Error(`el remoto origin de ${raiz} ${origen ? 'no es' : 'no existe; tiene que ser'} ${REPO_FUENTES}`);
  }
  const prohibidos = git(raiz, ['remote', '-v'])
    .split(/\r?\n/)
    .map((linea) => linea.split(/\s+/)[1] ?? '')
    .filter((url) => REMOTO_PROHIBIDO.test(url));
  if (prohibidos.length) {
    throw new Error(`${raiz} tiene además un remoto del repo público o de su archivo`);
  }

  const destino = path.join(raiz, subcarpeta);
  asegurarDentro(destino, raiz);
  return { raiz, destino };
}

/**
 * Comprueba un archivo antes de escribirlo: si ya existe, no puede ser un enlace ni
 * tener otros nombres (un enlace duro escribiría también fuera del repo privado), y su
 * carpeta tiene que quedar físicamente dentro de `base`.
 */
export function asegurarArchivo(ruta, base) {
  let estado;
  try {
    estado = fs.lstatSync(ruta);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  if (estado?.isSymbolicLink()) throw new Error(`${ruta} es un enlace: no se escribe a través de él`);
  if (estado && estado.nlink > 1) throw new Error(`${ruta} tiene otros nombres (enlace duro): no se escribe en él`);
  asegurarDentro(path.dirname(ruta), base);
}

/**
 * Comprueba, antes de crear nada, que `ruta` (exista o no) queda físicamente
 * dentro de `base`: ni un enlace ni una unión intermedios la sacan de allí.
 */
export function asegurarDentro(ruta, base) {
  let existente = ruta;
  while (!fs.existsSync(existente)) {
    const padre = path.dirname(existente);
    if (padre === existente) break;
    existente = padre;
  }
  if (!dentro(real(existente), base)) {
    throw new Error(`${ruta} sale de ${base} a través de un enlace o una unión (${real(existente)})`);
  }
}
