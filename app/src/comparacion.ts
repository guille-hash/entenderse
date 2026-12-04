import { tiraContinua } from '../../design/sistema/componentes.mjs';
import {
  causaDelEmpate, MINIMO_CASOS_POR_EJE, redactarComparacion, textosPorId,
  type ComparacionCandidatura, type ComparacionRedactada, type LineaTexto, type Registro, type Resultado,
} from './contrato';
import { casos, datosDelPueblo, ejes, pendientesPueblo, perfil, propuestasConCobertura, pueblo, respuestaDelCaso } from './datos';
import { fichaDeFuentes } from './ficha-candidatura';
import { enlaceGlosario } from './glosario';
import { delBanco, editorial, escapar, fecha, marcado, rotulosHtml, type Idioma } from './idiomas';

declare const __TEXTOS_COMPARACION__: Parameters<typeof textosPorId>[0];
const plantillas = __TEXTOS_COMPARACION__;
const fichas = new Map(plantillas.textos.map(f => [f.id, f]));
let posiblesDelPueblo: ReadonlySet<string> | undefined;

export function lecturasPorIdioma(resultado: Resultado, registro: Registro, idioma: Idioma) {
  const redactar = (lang: Idioma) => {
    const textos = Object.fromEntries(Object.entries(textosPorId(plantillas, lang))
      .map(([id, texto]) => {
        const molde = marcado({ texto, lang });
        return [id, id === 'comparacion.alcance' ? molde.replace(/\{(?:aptas|total)\}/g, '<strong>$&</strong>')
          : molde.replace(/\{(?:valor|desde|hasta)\}/g, '<data>$&</data>')];
      }));
    const nombre = (texto: string) => marcado(delBanco(texto));
    return redactarComparacion({
      resultado, textos, letras: registro.ciegas!.letras,
      temas: Object.fromEntries(ejes.temas.map(tema => [tema.id, nombre(tema.nombre)])),
      casos: Object.fromEntries(casos.casos.map(caso => [caso.id, nombre(caso.escena + ' ' + caso.pregunta)])),
      versionDatos: escapar(resultado.versiones.datos), fechaDatos: fecha(datosDelPueblo.posiciones.meta.fecha, lang),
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
  return presentarComparacion(perfil(registro, datosDelPueblo), registro, ejemplo, idioma, visibles);
}

// La impresión usa el mismo orden, márgenes y textos. No recibe el estado del revelado.
export function comparacionImpresa(resultado: Resultado, registro: Registro, ejemplo: boolean, idioma: Idioma) {
  return presentarComparacion(resultado, registro, ejemplo, idioma);
}

// Solo el eje principal entra en la comparación. El mapa puede contar aportaciones secundarias.
function revisarEjes(registro: Registro, idioma: Idioma) {
  const filas = ejes.ejes.filter(e => e.uso === 'comparable').map(eje => {
    const pasos = pueblo.filter(p => p.caso.ejeId === eje.id);
    const elegidos = pasos.filter(({ caso }) => {
      const tipo = respuestaDelCaso(caso, registro)?.tipo;
      return tipo === 'opcion' || tipo === 'libre';
    }).length;
    return `<li><a class="enlace" id="revisar-${eje.id}" href="#mapa-${eje.id}">
      ${marcado(delBanco(eje.nombre))} ${editorial('cobertura.casos', idioma, { elegidos, total: pasos.length })}</a></li>`;
  });
  return `<details id="cobertura-ejes"><summary id="abrir-cobertura">${editorial('cobertura.revisar', idioma)}</summary>
    <p>${editorial('cobertura.explicacion', idioma)}</p><ul role="list">${filas.join('')}</ul></details>`;
}

// Evitar que la serie completa de recuentos ayude a identificar una propuesta a ciegas.
// Dar las dos cifras solo si hay suficientes casos pero faltan respaldos distintos.
function ejesInsuficientes(propuesta: ComparacionCandidatura, idioma: Idioma) {
  if (propuesta.apta || !propuesta.coberturaPorEje) return '';
  const minimo = MINIMO_CASOS_POR_EJE;
  const motivos: { nombres: string[]; razon: string }[] = [];
  const pocos: string[] = [];
  for (const { ejeId, casos, conRespaldo } of propuesta.coberturaPorEje) {
    if (conRespaldo >= minimo) continue;
    const eje = ejes.ejes.find(e => e.id === ejeId && e.uso === 'comparable');
    if (!eje) continue;
    if (casos < minimo) {
      // El grupo ocupa el lugar del primer eje afectado. Cada recuento distinto queda junto a su eje.
      if (!pocos.length) motivos.push({ nombres: pocos, razon: editorial('cobertura.pocos-casos', idioma, { minimo }) });
      pocos.push(eje.nombre);
    } else {
      motivos.push({ nombres: [eje.nombre], razon: editorial('cobertura.pocos-respaldos', idioma, { casos, distintos: conRespaldo }) });
    }
  }
  if (!motivos.length) return '';
  const filas = motivos.map(({ nombres, razon }) => `<div><dt>${nombres.map(n => marcado(delBanco(n))).join(' · ')}</dt>
    <dd>${razon}</dd></div>`).join('');
  return `<dl class="limites-ejes">${filas}</dl>`;
}

function presentarComparacion(resultado: Resultado, registro: Registro, ejemplo: boolean, idioma: Idioma, visibles?: ReadonlySet<string>) {
  const t = rotulosHtml(idioma);
  const { base, en, lineas } = lecturasPorIdioma(resultado, registro, idioma);
  const posibles = posiblesDelPueblo ??= propuestasConCobertura(datosDelPueblo);
  const h = visibles ? 'h2' : 'h3';
  const lista = (textos: string[]) => `<ul>${textos.map(texto => `<li>${texto}</li>`).join('')}</ul>`;
  // El motor elige el molde. Consultar la traducción de ese mismo molde aunque falte la otra.
  const aptas = base.tarjetas.filter(t => t.apta).length;
  const apartado = (campo: 'criterioPropio' | 'lejanas' | 'puentes', prefijo: string) => base[campo] ? `<section class="apartado-comparacion">
    <div><${h}>${en(prefijo + '.titulo')[campo]!.titulo}</${h}>
      <p>${en(prefijo + (aptas === 1 && campo === 'criterioPropio' ? '.explicacion-una' : '.explicacion'))[campo]!.explicacion}</p></div>
    ${lista(lineas(c => c[campo]!.lineas))}</section>` : '';

  const porId = new Map(resultado.comparacion?.candidaturas.map(c => [c.candidaturaId, c]));
  const tarjetas = base.tarjetas.map(({ candidaturaId, letra }, i) => {
    const titulo = en('comparacion.propuesta').tarjetas[i]!.titulo;
    const temas = lineas(c => c.tarjetas[i]!.temas);
    const propuesta = porId.get(candidaturaId)!;
    const { coincidencia, intervalo, apta } = propuesta;
    const lectura = apta && coincidencia !== null
      ? tiraContinua('propuesta-' + letra, coincidencia / 100, intervalo ? intervalo.map(valor => valor / 100) : null)
      : `<p><strong>${editorial('cobertura.sin', idioma)}</strong> · ${editorial(
        posibles.has(candidaturaId) ? 'cobertura.respuestas' : 'cobertura.posiciones', idioma)}</p>`;
    const accion = !visibles ? '' : visibles.has(candidaturaId) ? fichaDeFuentes(candidaturaId, letra, idioma, ejemplo)
      : `<button id="ver-${letra}" class="enlace discreto" type="button" data-revelar="${letra}" aria-labelledby="ver-${letra} propuesta-${letra}">${en('comparacion.ver-sigla').botones.verSigla}</button>`;
    const contenido = `<${h} id="propuesta-${letra}">${titulo}</${h}>${lectura}${ejesInsuficientes(propuesta, idioma)}
      ${lineas(c => c.tarjetas[i]!.lineas).map(texto => `<p>${texto}</p>`).join('')}${temas.length ? lista(temas) : ''}`;
    return `<article class="propuesta" aria-labelledby="propuesta-${letra}">
      ${accion ? `<div class="lectura-propuesta">${contenido}</div><div class="identidad">${accion}</div>` : contenido}</article>`;
  });
  const titulo = ejemplo ? t('comparacionEjemplo') : en('comparacion.titulo').titulo;
  const alcance = base.alcance ? `<p class="alcance">${en('comparacion.alcance').alcance}</p>` : '';
  const { citaUnica } = en('comparacion.cita-unica');
  const regla = citaUnica ? `<p class="cita-unica">${citaUnica}</p>` : '';
  const explicacion = tarjetas.length < 2 ? editorial('llegada.que-no-es', idioma)
    : aptas < 2 ? editorial('cobertura.sin-orden', idioma) : en('comparacion.explicacion').explicacion;
  const insuficiente = resultado.sinComparacion === 'cobertura-insuficiente';
  const limite = posibles.size ? '' : editorial('cobertura.imposible', idioma);
  const aviso = insuficiente ? limite || editorial('cobertura.posible', idioma, { posibles: posibles.size, total: tarjetas.length })
    : resultado.sinComparacion ? [en('sin-comparacion.' + resultado.sinComparacion).sinComparacion, limite].join(' ')
    : base.empate && en(causaDelEmpate(resultado)).empate;
  const apartados = apartado('criterioPropio', 'criterio-propio') + apartado('lejanas', 'lejanas') + apartado('puentes', 'puentes');
  const orden = aptas >= 2 && alcance ? [editorial('cobertura.orden', idioma)] : [];
  const metodo = [editorial('cobertura.declarado', idioma), ...orden, ...lineas(c => c.comoLeer.lineas)]
    .map(texto => `<p>${texto}</p>`).join('');
  const propuestas = tarjetas.length ? `<div class="propuestas">${tarjetas.join('')}</div>` : '';
  if (!visibles) {
    const comoLeer = `<section class="metodo-impreso"><h3>${en('como-leer.titulo').comoLeer.titulo}</h3>${metodo}</section>`;
    // En un anexo largo sin porcentajes, explicar la lectura junto al aviso aprovecha
    // la primera hoja y evita separar el método de los límites por varias páginas.
    const metodoPrimero = insuficiente && tarjetas.length > 4;
    return `<section class="comparacion-impresa">
      <h2>${titulo}</h2><p>${explicacion}</p>${alcance}${regla}${aviso ? `<p class="aviso-comparacion">${aviso}</p>` : ''}
      ${metodoPrimero ? comoLeer : ''}${propuestas}
      ${apartados ? `<p class="firma-informe"><b>${t('marca')}</b> · ${editorial('aviso.ejemplo', idioma)}</p>` + apartados : ''}
      ${metodoPrimero ? '' : comoLeer}</section>`;
  }
  const quedan = base.tarjetas.some(c => !visibles.has(c.candidaturaId));
  const acciones = tarjetas.length ? `<div class="revelado"><p>${en('comparacion.ver-aviso').botones.aviso}</p>
    <button class="boton" type="button" data-revelar="todas" id="ver-todas"${quedan ? '' : ' hidden'}>${en('comparacion.ver-todas').botones.verTodas}</button></div>` : '';
  const pendiente = pendientesPueblo(registro)[0];
  const responder = ejemplo ? '' : `<a class="enlace" id="responder-pueblo" href="#${(pendiente ?? pueblo[0]!).ruta}">
    ${t(pendiente ? 'continuarPueblo' : 'revisarPueblo')}</a>`;
  const seguir = !base.sinComparacion || ejemplo ? '' : !posibles.size
    ? `<a class="enlace" href="#mapa">${t('volverMapa')}</a>`
    : responder + (insuficiente ? revisarEjes(registro, idioma) : '');
  return `<main id="contenido" class="atlas comparacion" lang="es"><div class="limite">
    <div class="apertura-mapa">
      <div><h1 id="titulo" tabindex="-1">${titulo}</h1>
        <div data-lectura="aviso-comparacion">
          ${aviso ? `<div class="aviso-comparacion"><p>${aviso}</p>${seguir}</div>` : ''}
        </div>
      </div>
      <div><div data-lectura="explicacion-comparacion"><p class="entradilla">${explicacion}</p>${alcance}${regla}</div>
        ${enlaceGlosario(editorial('guia.cobertura', idioma), 'cobertura')}
        <details class="lectura" id="metodo-comparacion" data-lectura="metodo-comparacion">
          <summary id="leer-comparacion">${en('como-leer.titulo').comoLeer.titulo}</summary>${metodo}</details>
      </div></div>
    <div data-lectura="comparacion">
      ${propuestas}${acciones}${apartados}
      <div class="acciones"><a class="enlace" id="volver-mapa" href="#${ejemplo ? 'ejemplo' : 'mapa'}">${t('volverMapa')}</a>
        <a class="enlace" id="abrir-informe" href="#${ejemplo ? 'informe-ejemplo' : 'informe'}">${editorial('informe.leer', idioma)}</a>
        <a class="enlace" id="abrir-postal" href="#${ejemplo ? 'tarjeta-ejemplo' : 'tarjeta'}">${t('verTarjeta')}</a>
        ${ejemplo ? '' : `<a class="enlace" id="ajustar-pesos" href="#importancia">${editorial('importancia.titulo', idioma)}</a>`}
        ${base.sinComparacion ? '' : responder}</div>
    </div></div></main>`;
}

// Revelar solo cambia los controles de estas tarjetas. El foco pasa a la primera sigla recién abierta.
export function revelar(boton: HTMLButtonElement, registro: Registro, idioma: Idioma, visibles: Set<string>, ejemplo: boolean) {
  const zona = boton.closest<HTMLElement>('[data-lectura="comparacion"]')!;
  const porLetra = new Map(Object.entries(registro.ciegas!.letras).map(([id, letra]) => [letra, id]));
  const todas = zona.querySelector<HTMLButtonElement>('#ver-todas')!;
  const elegidas = boton === todas ? zona.querySelectorAll<HTMLButtonElement>('.identidad button') : [boton];
  let primera: HTMLElement | null = null;
  for (const elegida of elegidas) {
    const letra = elegida.dataset.revelar!;
    const id = porLetra.get(letra)!;
    const lugar = elegida.parentElement!;
    lugar.innerHTML = fichaDeFuentes(id, letra, idioma, ejemplo);
    visibles.add(id);
    primera ??= lugar.querySelector('summary');
  }
  todas.hidden = !zona.querySelector('.identidad button');
  primera?.focus();
}
