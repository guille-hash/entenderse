import { tiraContinua } from '../../design/sistema/componentes.mjs';
import { NIVEL, REMUESTREOS, VERSION_MOTOR, registroEjemplo, type Caso, type Registro, type Respuesta } from './contrato';
import { biblioteca, casos, ejes, invertido, perfil } from './datos';
import { editorial, escapar, fecha, marcado, rotulo, rotulosHtml, textoEditorial, type Idioma } from './idiomas';
import { lecturasDelMapa, porcentajes } from './mapa';

// Solo los dos casos ficticios. Ni la sesión de la persona ni las candidaturas
// entran en la consulta. El centro se obtiene marcando dos opciones parecidas.
const eje = ejes.ejes.find(e => e.id === biblioteca[0]!.caso.ejeId)!;
const base: Registro = {
  meta: (registroEjemplo as Registro).meta, bancoVersion: casos.meta.version, idioma: 'es',
  respuestas: [], situaciones: [], importancias: {},
};

export function ejemploMetodo(idioma: Idioma) {
  const ed = (id: string) => editorial(id, idioma);
  const barra = (id: string, valor: number) => `<div class="bloque-peso">
    <div class="nombre-peso"><label for="barra-${id}">${ed('metodo.' + id)}</label><span aria-hidden="true"></span></div>
    <input id="barra-${id}" type="range" min="0" max="100" step="25" value="${valor}" aria-describedby="escala-metodo">
    </div>`;
  const nivel = textoEditorial('metodo.limite', idioma);
  const fechas = textoEditorial('informe.como-leer-fechas', idioma);
  return `<div class="ejemplo-metodo" lang="es"><section aria-labelledby="tema-metodo">
    <h2 id="tema-metodo">${escapar(eje.nombre)}</h2>
    <p>${ed('metodo.probar')}</p>
    <div class="polos" id="escala-metodo"></div>
    ${barra('apertura', 25)}${barra('turno', 75)}
    <div id="resultado-metodo" aria-live="polite" aria-atomic="true"></div>
    <p>${ed('metodo.reto')}</p>
    </section>
    <div class="pasos-metodo">
      <details><summary>${ed('metodo.opciones')}</summary><div id="opciones-metodo"></div>
        <p data-procedencia="ia">${ed('eje.procedencia')}</p></details>
      <details><summary>${ed('metodo.banda')}</summary>
        <p>${editorial('metodo.sorteos', idioma, { veces: REMUESTREOS })}</p><p id="medias-metodo"></p>
        <p>${marcado(nivel, { nivel: porcentajes(nivel.lang, NIVEL) })}</p></details>
      <details><summary>${ed('metodo.mapa')}</summary>
        <p>${ed('informe.como-leer-metodo')}</p><p>${ed('metodo.respuestas')}</p><p>${ed('informe.como-leer-limites')}</p>
        <p>${ed('importancia.efecto-ejemplo')}</p></details>
      <details><summary>${ed('metodo.comparacion')}</summary>
        <p>${ed('metodo.distancia')}</p><p>${ed('glosario.cobertura')}</p><p>${ed('glosario.coincidencia')}</p>
        <p>${ed('metodo.empate')}</p><p>${ed('cobertura.declarado')} ${ed('llegada.que-no-es')}</p></details>
      <p>${marcado(fechas, { versionDatos: { texto: casos.meta.version, lang: fechas.lang },
        fechaDatos: { texto: fecha(casos.meta.fecha, fechas.lang), lang: fechas.lang } })}
      ${editorial('metodo.version', idioma, { version: { texto: VERSION_MOTOR, lang: 'es' } })}</p>
    </div></div>`;
}

export function metodo(idioma: Idioma) {
  return `<main id="contenido" class="atlas guia-metodo"><div class="limite">
    <h1 id="titulo" tabindex="-1">${editorial('metodo.titulo', idioma)}</h1>
    ${ejemploMetodo(idioma)}
    <a class="enlace" href="#inicio">${rotulosHtml(idioma)('volverPortada')}</a></div></main>`;
}

function seleccion(caso: Caso, barra: HTMLInputElement, idioma: Idioma) {
  const valor = barra.valueAsNumber / 100;
  const cifra = porcentajes(rotulo('poloEscala', idioma).lang, valor);
  barra.lang = cifra.lang;
  barra.setAttribute('aria-valuetext', cifra.texto);
  barra.parentElement!.querySelector('[aria-hidden]')!.innerHTML = marcado(cifra);
  const principal = (4 * valor - 2) * (invertido(eje, base) ? -1 : 1);
  const elegidas = caso.opciones.filter(o => principal ? o.valor.principal === principal : Math.abs(o.valor.principal) === 1);
  const centro = textoEditorial('metodo.centro', idioma);
  const opciones = `<h3>${escapar(caso.pregunta)} · ${marcado(cifra)}</h3>
    ${principal ? '' : `<p>${marcado(centro)}</p>`}
    <ul>${elegidas.map(o => `<li>${escapar(o.texto)}</li>`).join('')}</ul>`;
  const id = { casoId: caso.id, casoVersion: caso.version };
  const respuesta: Respuesta = principal ? { ...id, tipo: 'opcion', opcionId: elegidas[0]!.id }
    : { ...id, tipo: 'libre', parecidaA: elegidas.map(o => o.id), texto: centro.texto, propuestaIA: false };
  return { valor, opciones, respuesta };
}

export function prepararMetodo(raiz: HTMLElement, idioma: Idioma, anterior?: HTMLElement | null) {
  const barras = [...raiz.querySelectorAll<HTMLInputElement>('input[type="range"]')];
  const escala = rotulo('poloEscala', idioma);
  const polo = (texto: string, valor: number) =>
    marcado(escala, { polo: { texto, lang: 'es' }, porcentaje: porcentajes(escala.lang, valor) });
  const medias = textoEditorial('metodo.medias', idioma);
  const escribir = (id: string, html: string) => { raiz.querySelector('#' + id)!.innerHTML = html; };
  const fila = (clave: 'posicion' | 'margenTabla', simbolo: string, ...valores: number[]) => {
    const texto = rotulo(clave, idioma);
    return `<tr role="row"><th role="rowheader" scope="row"><i class="${simbolo}" aria-hidden="true"></i>${marcado(texto)}</th>
      <td role="cell">${marcado(porcentajes(texto.lang, ...valores))}</td></tr>`;
  };

  function actualizar() {
    const datos = barras.map((barra, i) => seleccion(biblioteca[i]!.caso, barra, idioma));
    const registro = { ...base, respuestas: datos.map(d => d.respuesta) };
    const lectura = lecturasDelMapa(perfil(registro), registro, idioma).find(e => e.id === eje.id)!;
    const punto = lectura.punto!;
    const banda = lectura.banda!;
    escribir('resultado-metodo', tiraContinua('metodo', punto, banda)
      + `<table role="table" aria-labelledby="tema-metodo"><tbody role="rowgroup">${fila('posicion', 'clave-punto', punto)}
        ${fila('margenTabla', 'clave-banda', ...banda)}</tbody></table>`);
    escribir('opciones-metodo', datos.map(d => d.opciones).join(''));
    escribir('medias-metodo', marcado(medias, { punto: porcentajes(medias.lang, punto),
      primera: porcentajes(medias.lang, datos[0]!.valor), segunda: porcentajes(medias.lang, datos[1]!.valor) }));
    return lectura;
  }

  for (const barra of barras) {
    if (anterior) barra.value = anterior.querySelector<HTMLInputElement>('#' + barra.id)!.value;
    barra.addEventListener('input', actualizar);
  }
  const { primero, segundo } = actualizar();
  escribir('escala-metodo', polo(primero, 0) + polo(segundo, 1));
}
