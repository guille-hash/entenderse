import { tiraContinua } from '../../design/sistema/componentes.mjs';
import catalogo from '../../content/textos/comparacion.json';
import {
  CANALES_DECLARADO, candidaturasEjemplo, causaDelEmpate, enunciadosEjemplo, fuentesEjemplo, legislaturaEjemplo, posicionesEjemplo,
  redactarComparacion, textosPorId, type ComparacionRedactada, type DatosCandidaturas, type LineaTexto, type Registro, type Resultado,
} from './contrato';
import { casos, ejes, perfil, pueblo, respuestaDelCaso } from './datos';
import { escapar, marcado, rotulo, rotulosHtml, type Idioma } from './idiomas';

const datos: DatosCandidaturas = {
  candidaturas: candidaturasEjemplo as DatosCandidaturas['candidaturas'],
  enunciados: enunciadosEjemplo as DatosCandidaturas['enunciados'],
  posiciones: posicionesEjemplo as DatosCandidaturas['posiciones'],
  referencia: legislaturaEjemplo.referencia,
};
const enunciados = new Map(enunciadosEjemplo.enunciados.map(e => [e.id, e.texto]));
const fuentes = new Map(fuentesEjemplo.fuentes.map(f => [f.id, f]));
const editorial = catalogo as Parameters<typeof textosPorId>[0];
const fichas = new Map(editorial.textos.map(f => [f.id, f]));

function fecha(iso: string, idioma: Idioma) {
  return new Intl.DateTimeFormat(idioma, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));
}

// Las fuentes del pueblo son ficticias. La ficha se puede consultar entera dentro de la página.
function fichaDeFuentes(id: string, letra: string, idioma: Idioma) {
  const t = rotulosHtml(idioma);
  const sigla = datos.candidaturas.candidaturas.find(c => c.id === id)!.siglas;
  const acuerdo = rotulo('acuerdoEnunciado', idioma);
  const numero = new Intl.NumberFormat(acuerdo.lang, { signDisplay: 'exceptZero' });
  const consulta = rotulo('fechaConsulta', idioma);
  const citas = datos.posiciones.posiciones.filter(p => p.candidaturaId === id && CANALES_DECLARADO.includes(p.canal)
    && p.valor !== null && p.procedencia.validacion.estado !== 'rechazada');
  const elementos = citas.map(p => {
    const fuente = fuentes.get(p.cita!.fuenteId)!;
    const localizador = p.cita!.localizador ? ' · ' + escapar(p.cita!.localizador) : '';
    const pendiente = p.procedencia.validacion.estado === 'pendiente' ? `<small>${t('pendientePosicion')}</small>` : '';
    const valor = marcado(acuerdo, { valor: { texto: numero.format(p.valor!), lang: acuerdo.lang } });
    const dia = marcado(consulta, { fecha: { texto: fecha(fuente.fechaConsulta, consulta.lang), lang: consulta.lang } });
    return `<li lang="es"><p>${escapar(enunciados.get(p.enunciadoId)!)}</p>
      <small>${valor}</small><small>${escapar(fuente.titulo)}${localizador} · <time datetime="${fuente.fechaConsulta}">${dia}</time></small>${pendiente}</li>`;
  });
  return `<details class="fuentes-propuesta" id="ficha-${letra}"><summary id="sigla-${letra}" aria-describedby="propuesta-${letra}">
    ${t('fuentesPropuesta', { sigla: { texto: sigla, lang: 'es' } })}</summary><ul>${elementos.join('')}</ul></details>`;
}

function lecturasPorIdioma(resultado: Resultado, registro: Registro, idioma: Idioma) {
  const redactar = (lang: Idioma) => {
    const textos = Object.fromEntries(Object.entries(textosPorId(editorial, lang))
      .map(([id, texto]) => [id, marcado({ texto, lang }).replace(/\{(?:valor|desde|hasta)\}/g, '<data>$&</data>')]));
    const nombre = (texto: string) => marcado({ texto, lang: 'es' });
    return redactarComparacion({
      resultado, textos, letras: registro.ciegas!.letras,
      temas: Object.fromEntries(ejes.temas.map(tema => [tema.id, nombre(tema.nombre)])),
      casos: Object.fromEntries(casos.casos.map(caso => [caso.id, nombre(caso.escena + ' ' + caso.pregunta)])),
      versionDatos: escapar(resultado.versiones.datos), fechaDatos: fecha(datos.posiciones.meta.fecha, lang),
    });
  };
  const base = redactar('es');
  let traduccion: ComparacionRedactada | undefined;
  const en = (id: string) => {
    const molde = fichas.get(id)?.[idioma];
    if (idioma === 'es' || !molde) return base;
    // Los contadores y la conjunción de una frase se leen en la misma lengua que su molde.
    const faltan = (...ids: string[]) => ids.some(clave => !fichas.get(clave)?.[idioma]);
    if (/\{(?:casos|minimoCasos)\}/.test(molde) && faltan('unidad.caso', 'unidad.casos')) return base;
    if (/\{(?:ejes|minimoEjes)\}/.test(molde) && faltan('unidad.eje', 'unidad.ejes')) return base;
    if (molde.includes('{letras}') && faltan('lista.y')) return base;
    return traduccion ??= redactar(idioma);
  };
  const porcentajeEs = new Intl.NumberFormat('es', { style: 'percent' });
  const porcentajeLocal = idioma === 'es' ? porcentajeEs : new Intl.NumberFormat(idioma, { style: 'percent' });
  const lineas = (elegir: (c: ComparacionRedactada) => LineaTexto[]) => elegir(base).map(({ id }, i) => {
    const lectura = en(id);
    // C-206 entrega porcentajes enteros. Solo se localizan los campos numéricos de la plantilla.
    const formato = lectura === base ? porcentajeEs : porcentajeLocal;
    return elegir(lectura)[i]!.texto.replace(/<data>(\d+)\u00a0%<\/data>/g, (_, valor: string) =>
      `<data value="${valor}">${formato.format(Number(valor) / 100)}</data>`);
  });
  return { base, en, lineas };
}

export function comparacion(registro: Registro, ejemplo: boolean, idioma: Idioma, visibles: ReadonlySet<string>) {
  const t = rotulosHtml(idioma);
  const resultado = perfil(registro, datos);
  const { base, en, lineas } = lecturasPorIdioma(resultado, registro, idioma);
  const lista = (textos: string[]) => `<ul>${textos.map(texto => `<li>${texto}</li>`).join('')}</ul>`;
  const apartado = (campo: 'criterioPropio' | 'lejanas' | 'puentes', prefijo: string) => base[campo] ? `<section class="apartado-comparacion">
    <div><h2>${en(prefijo + '.titulo')[campo]!.titulo}</h2><p>${en(prefijo + '.explicacion')[campo]!.explicacion}</p></div>
    ${lista(lineas(c => c[campo]!.lineas))}</section>` : '';

  const porId = new Map(resultado.comparacion?.candidaturas.map(c => [c.candidaturaId, c]));
  const tarjetas = base.tarjetas.map(({ candidaturaId, letra }, i) => {
    const titulo = en('comparacion.propuesta').tarjetas[i]!.titulo;
    const temas = lineas(c => c.tarjetas[i]!.temas);
    const { coincidencia, intervalo, apta } = porId.get(candidaturaId)!;
    const tira = tiraContinua('propuesta-' + letra, apta && coincidencia !== null ? coincidencia / 100 : null,
      apta && intervalo ? intervalo.map(valor => valor / 100) : null);
    const accion = visibles.has(candidaturaId) ? fichaDeFuentes(candidaturaId, letra, idioma)
      : `<button id="ver-${letra}" class="enlace discreto" type="button" data-revelar="${letra}" aria-labelledby="ver-${letra} propuesta-${letra}">${en('comparacion.ver-sigla').botones.verSigla}</button>`;
    return `<article class="propuesta" aria-labelledby="propuesta-${letra}">
      <h2 id="propuesta-${letra}">${titulo}</h2>${tira}
      ${lineas(c => c.tarjetas[i]!.lineas).map(texto => `<p>${texto}</p>`).join('')}${temas.length ? lista(temas) : ''}
      <div class="identidad">${accion}</div></article>`;
  });
  const quedan = base.tarjetas.some(c => !visibles.has(c.candidaturaId));
  const acciones = tarjetas.length ? `<div class="revelado"><p>${en('comparacion.ver-aviso').botones.aviso}</p>
    <button class="boton" type="button" data-revelar="todas" id="ver-todas"${quedan ? '' : ' hidden'}>${en('comparacion.ver-todas').botones.verTodas}</button></div>` : '';
  const pendiente = pueblo.find(({ caso }) => !respuestaDelCaso(caso, registro));
  const responder = ejemplo ? '' : `<a class="enlace" id="responder-pueblo" href="#${(pendiente ?? pueblo[0]!).ruta}">
    ${t(pendiente ? 'continuarPueblo' : 'revisarPueblo')}</a>`;
  const aviso = resultado.sinComparacion ? en('sin-comparacion.' + resultado.sinComparacion).sinComparacion
    : base.empate && en(causaDelEmpate(resultado)).empate;
  return `<main id="contenido" class="atlas comparacion" lang="es"><div class="limite">
    <div class="apertura-mapa"><h1 id="titulo" tabindex="-1">${ejemplo ? t('comparacionEjemplo') : en('comparacion.titulo').titulo}</h1>
      <p class="entradilla">${en('comparacion.explicacion').explicacion}</p></div>
    <div data-lectura="comparacion">
      ${aviso ? `<div class="aviso-comparacion"><p>${aviso}</p>${base.sinComparacion ? responder : ''}</div>` : ''}
      ${tarjetas.length ? `<div class="propuestas">${tarjetas.join('')}</div>` + acciones : ''}
      ${apartado('criterioPropio', 'criterio-propio')}${apartado('lejanas', 'lejanas')}${apartado('puentes', 'puentes')}
      <details class="lectura" id="metodo-comparacion"><summary id="leer-comparacion">${en('como-leer.titulo').comoLeer.titulo}</summary>
        ${lineas(c => c.comoLeer.lineas).map(texto => `<p>${texto}</p>`).join('')}</details>
      <div class="acciones"><a class="enlace" id="volver-mapa" href="#${ejemplo ? 'ejemplo' : 'mapa'}">${t('volverMapa')}</a>
        ${base.sinComparacion ? '' : responder}</div>
    </div></div></main>`;
}

// Revelar solo cambia los controles de estas tarjetas. El foco pasa a la primera sigla recién abierta.
export function revelar(boton: HTMLButtonElement, registro: Registro, idioma: Idioma, visibles: Set<string>) {
  const zona = boton.closest<HTMLElement>('[data-lectura="comparacion"]')!;
  const porLetra = new Map(Object.entries(registro.ciegas!.letras).map(([id, letra]) => [letra, id]));
  const todas = zona.querySelector<HTMLButtonElement>('#ver-todas')!;
  const elegidas = boton === todas ? zona.querySelectorAll<HTMLButtonElement>('.identidad button') : [boton];
  let primera: HTMLElement | null = null;
  for (const elegida of elegidas) {
    const letra = elegida.dataset.revelar!;
    const id = porLetra.get(letra)!;
    const lugar = elegida.parentElement!;
    lugar.innerHTML = fichaDeFuentes(id, letra, idioma);
    visibles.add(id);
    primera ??= lugar.querySelector('summary');
  }
  todas.hidden = !zona.querySelector('.identidad button');
  primera?.focus();
}
