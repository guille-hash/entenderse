import { CANALES_DECLARADO, fuentesEjemplo, type Caso, type Eje, type Enunciado, type Posicion } from './contrato';
import { datosDelPueblo, ejes, pueblo } from './datos';
import { enlaceGlosario } from './glosario';
import { delBanco, editorial, escapar, fecha, marcado, rotulo, rotulosHtml, type Idioma } from './idiomas';

const fuentes = new Map(fuentesEjemplo.fuentes.map(f => [f.id, f]));
const enunciados = new Map(datosDelPueblo.enunciados.enunciados.map(e => [e.id, e]));
const conEnunciados = new Set(datosDelPueblo.enunciados.enunciados.map(e => e.ejeId));

export function rutaDeFicha(ruta: string) {
  const partes = /^ficha(-ejemplo)?-([A-Z])$/.exec(ruta);
  return partes ? { letra: partes[2]!, comparacion: partes[1] ? 'comparacion-ejemplo' : 'comparacion' } : null;
}

function evidencias(id: string) {
  return datosDelPueblo.posiciones.posiciones.filter(p => p.candidaturaId === id && p.procedencia.validacion.estado !== 'rechazada');
}

// Las fuentes del pueblo son inventadas y se consultan en el dispositivo.
function referencia(p: Posicion, idioma: Idioma) {
  if (!p.cita) return '';
  const fuente = fuentes.get(p.cita.fuenteId)!;
  const consulta = rotulo('fechaConsulta', idioma);
  const dia = marcado(consulta, { fecha: { texto: fecha(fuente.fechaConsulta, consulta.lang), lang: consulta.lang } });
  return `<small class="referencia">${escapar(fuente.titulo)}${p.cita.localizador ? ' · ' + escapar(p.cita.localizador) : ''}
    · <time datetime="${fuente.fechaConsulta}">${dia}</time></small>`;
}

function acuerdo(p: Posicion, idioma: Idioma) {
  if (p.valor === null) return marcado(rotulo('sinPosicionDocumentada', idioma));
  const molde = rotulo('acuerdoEnunciado', idioma);
  const numero = new Intl.NumberFormat(molde.lang, { signDisplay: 'exceptZero' });
  return marcado(molde, { valor: { texto: numero.format(p.valor), lang: molde.lang } });
}

function margen(p: Posicion, idioma: Idioma) {
  return p.margen === null ? '' : `<small>${marcado(rotulo('margenEnunciado', idioma), { margen: p.margen })}</small>`;
}

function exclusion(e: Enunciado, idioma: Idioma) {
  return e.aptoProyeccion === false ? `<p class="limite-fuente">${editorial('ficha.excluido', idioma)}</p>` : '';
}

function procedencia(p: Posicion, idioma: Idioma) {
  const t = rotulosHtml(idioma);
  const estado = p.procedencia.validacion.estado;
  const validacion = estado === 'pendiente' ? 'pendientePosicion' : estado === 'corregida' ? 'corregidaPosicion' : 'validadaPosicion';
  return `<small>${t(p.procedencia.codificacion === 'ia' ? 'codificadaIA' : 'codificadaPersona')} · ${t(validacion)}</small>`;
}

export function fichaDeFuentes(id: string, letra: string, idioma: Idioma, ejemplo: boolean) {
  const t = rotulosHtml(idioma);
  const campos = { sigla: sigla(id) };
  // El mismo índice para todas las listas. Cada enunciado aparece solo bajo su eje principal.
  const indice = ejes.ejes.filter(e => conEnunciados.has(e.id)).map(e => {
    const clave = letra + '-' + escapar(e.id);
    return `<details id="fuentes-${clave}" data-eje-fuentes="${escapar(e.id)}">
      <summary id="leer-${clave}" aria-describedby="sigla-${letra}">${marcado(delBanco(e.nombre))}</summary>
    </details>`;
  }).join('');
  return `<details class="fuentes-propuesta" id="ficha-${letra}"><summary id="sigla-${letra}" aria-describedby="propuesta-${letra}">
    ${t('fuentesPropuesta', campos)}</summary>
    <a class="enlace" id="abrir-ficha-${letra}" href="#ficha${ejemplo ? '-ejemplo' : ''}-${letra}">${t('leerFicha', campos)}</a>
    <div data-lista="${escapar(id)}" role="group" aria-labelledby="declaradas-${letra}">
      <p id="declaradas-${letra}">${t('loDeclarado')}</p>${indice || t('sinPosicionDocumentada')}
    </div></details>`;
}

// Revelar las siglas no requiere construir las listas de citas ocultas.
export function mostrarDeclaraciones(grupo: HTMLDetailsElement, idioma: Idioma) {
  const eje = grupo.dataset.ejeFuentes;
  if (!eje || !grupo.open || grupo.childElementCount > 1) return;
  const id = grupo.parentElement!.dataset.lista!;
  const declaradas = evidencias(id).filter(p => CANALES_DECLARADO.includes(p.canal) && p.valor !== null
    && enunciados.get(p.enunciadoId)!.ejeId === eje);
  const filas = declaradas.map(p => {
    const e = enunciados.get(p.enunciadoId)!;
    return `<li><p>${escapar(e.texto)}</p>${exclusion(e, idioma)}
      <small>${acuerdo(p, idioma)}</small>${margen(p, idioma)}${referencia(p, idioma)}${procedencia(p, idioma)}</li>`;
  }).join('');
  // Un enunciado puede respaldar una pregunta de otro eje. El aviso se refiere al eje abierto.
  const limite = ejes.ejes.find(e => e.id === eje)!.uso === 'comparable' ? ''
    : `<p class="limite-fuente">${editorial('ficha.eje-personal', idioma)}</p>`;
  const lista = filas ? `<ul role="list">${filas}</ul>` : `<p>${marcado(rotulo('sinPosicionDocumentada', idioma))}</p>`;
  grupo.insertAdjacentHTML('beforeend', limite + lista);
}

// Las mismas escenas base para todas las propuestas, sin consultar el registro ni sus variantes.
function indiceDePreguntas(idioma: Idioma, activa?: Caso) {
  if (!pueblo.length) return '';
  const grupos = ejes.ejes.map(eje => {
    const pasos = pueblo.filter(p => p.caso.ejeId === eje.id);
    if (!pasos.length) return '';
    return `<details name="eje-fuentes"${eje.id === activa?.ejeId ? ' open' : ''}>
      <summary>${escapar(eje.nombre)}</summary>${pasos.map(({caso}) =>
        `<button type="button" data-fuente-caso="${caso.id}"${caso === activa ? ' aria-current="true"' : ''}>
          <strong>${escapar(caso.pregunta)}</strong><span>${escapar(caso.escena)}</span>
        </button>`).join('')}</details>`;
  }).join('');
  return `<details class="preguntas-ficha"><summary id="elegir-fuente">${editorial('ficha.elegir', idioma)}</summary>
    ${grupos}</details>`;
}

// Se lee una declaración por vez. Sin promediar, elegir canal ni asignar una opción a la lista.
function sentido(p: Posicion, e: Enunciado, eje: Eje, idioma: Idioma) {
  if (p.canal === 'votos' || p.valor === null || e.aptoProyeccion === false) return '';
  const direccion = e.ejeId === eje.id ? e.direccion
    : e.ejeSecundario?.ejeId === eje.id ? e.ejeSecundario.direccion : undefined;
  if (!direccion) return '';
  if (p.valor === 0) return editorial('ficha.centro', idioma);
  const polo = eje.polos[p.valor * direccion > 0 ? 'mas2' : 'menos2'].etiqueta;
  return editorial(p.valor > 0 ? 'ficha.a-favor' : 'ficha.en-contra', idioma, { polo: delBanco(polo) });
}

export interface Consulta { pregunta: string; otra: string }

function sigla(id: string) {
  return delBanco(datosDelPueblo.candidaturas.candidaturas.find(c => c.id === id)!.siglas);
}

function selector(id: string, otras: string[], idioma: Idioma, par?: string) {
  const t = rotulosHtml(idioma);
  if (par) return `<button type="button" class="enlace discreto" data-otra-ficha="">${editorial('ficha.una', idioma, { sigla: sigla(id) })}</button>`;
  const opciones = otras.map(otra =>
    `<button type="button" data-otra-ficha="${escapar(otra)}">${t('fuentesPropuesta', { sigla: sigla(otra) })}</button>`).join('');
  return `<button type="button" class="enlace discreto" data-fuente-caso="">${editorial('ficha.completa', idioma)}</button>
    ${opciones ? `<details class="otras-fichas"><summary>${editorial('ficha.contrastar', idioma)}</summary><div>${opciones}</div></details>` : ''}`;
}

function lectura(id: string, idioma: Idioma, otras: string[], caso?: Caso, par?: string) {
  const t = rotulosHtml(idioma);
  const eje = ejes.ejes.find(e => e.id === caso?.ejeId);
  const indice = indiceDePreguntas(idioma, caso);
  const cabecera = caso ? `<div class="consulta-ficha">
    <small>${escapar(eje!.nombre)}</small>
    <h2 tabindex="-1" id="pregunta-fuente" aria-describedby="${par ? 'titulo ' : ''}escena-fuente">${escapar(caso.pregunta)}</h2>
    <p id="escena-fuente">${escapar(caso.escena)}</p>
    ${selector(id, caso.anclas.length ? otras : [], idioma, par)}</div>` : '';
  const claves = caso ? new Set(caso.anclas) : new Set(enunciados.keys());
  if (!claves.size) return indice + cabecera + `<p>${editorial('ficha.sin-enunciados', idioma)}</p>`;
  const ids = par ? [id, par] : [id];
  const porEnunciado = new Map<string, Posicion[]>();
  for (const lista of ids) {
    for (const p of evidencias(lista)) {
      if (!claves.has(p.enunciadoId)) continue;
      const grupo = porEnunciado.get(p.enunciadoId) ?? [];
      grupo.push(p);
      porEnunciado.set(p.enunciadoId, grupo);
    }
  }
  const detalle = (p: Posicion) => {
    const canal = p.canal === 'votos' ? t('votoLegislatura', { legislatura: { texto: p.legislatura!, lang: 'es' } }) : t(p.canal);
    const lectura = eje ? sentido(p, enunciados.get(p.enunciadoId)!, eje, idioma) : '';
    return `<div class="evidencia"><p>${canal} · ${lectura || acuerdo(p, idioma)}</p>
      ${lectura ? `<small>${acuerdo(p, idioma)}</small>` : ''}
      ${margen(p, idioma)}
      ${p.cita?.cita ? `<blockquote>${escapar(p.cita.cita)}</blockquote>` : ''}${referencia(p, idioma)}
      ${procedencia(p, idioma)}</div>`;
  };
  function fila(clave: string, votos: boolean) {
    const posiciones = (porEnunciado.get(clave) ?? []).filter(p => votos ? p.canal === 'votos'
      : CANALES_DECLARADO.includes(p.canal) && (p.valor !== null || p.cita));
    if (votos && !posiciones.length) return '';
    const enunciado = enunciados.get(clave)!;
    const hueco = votos ? editorial('ficha.sin-voto', idioma) : t('sinPosicionDocumentada');
    const fuentes = ids.map(lista => {
      const datos = posiciones.filter(p => p.candidaturaId === lista).map(detalle).join('') || `<p>${hueco}</p>`;
      return par ? `<div><dt>${marcado(sigla(lista))}</dt><dd>${datos}</dd></div>` : datos;
    }).join('');
    return `<li><h3>${escapar(enunciado.texto)}</h3>
      ${exclusion(enunciado, idioma)}
      ${par ? `<dl class="dos-fuentes">${fuentes}</dl>` : fuentes}</li>`;
  }
  const declaradas = [...claves].map(clave => fila(clave, false)).join('');
  const votos = [...claves].map(clave => fila(clave, true)).join('');
  const sinVotos = caso ? editorial('ficha.sin-votos', idioma) : t('sinVotosDocumentados');
  return `${indice}${cabecera}
    <section><h2>${t('loDeclarado')}</h2><p>${caso ? editorial('ficha.limite', idioma) : t('fuentesDelPueblo')}</p>
      ${enlaceGlosario(editorial('guia.validacion', idioma), 'pendiente-de-validacion')}
      <ul role="list">${declaradas}</ul></section>
    <section><h2>${t('historialVotos')}</h2>${votos ? `<p>${editorial('cobertura.declarado', idioma)}</p>
      <ul role="list">${votos}</ul>` : `<p>${sinVotos}</p>`}</section>`;
}

export function fichaCandidatura(id: string, vuelta: string, idioma: Idioma, abiertas: string[], consulta?: Consulta) {
  const t = rotulosHtml(idioma);
  const candidatura = datosDelPueblo.candidaturas.candidaturas.find(c => c.id === id)!;
  const caso = pueblo.find(p => p.caso.id === consulta?.pregunta)?.caso;
  const otras = abiertas.filter(otra => otra !== id);
  const par = caso && otras.find(otra => otra === consulta?.otra);
  const titulo = par ? editorial('ficha.dos', idioma, { primera: sigla(id), segunda: sigla(par) })
    : t('tituloFicha', { nombre: delBanco(candidatura.nombre) });
  const volver = `<a class="enlace" href="#${vuelta}">${t('volverComparacion')}</a>`;
  return `<main id="contenido" lang="es" class="atlas dossier"><div class="columna-caso"${par ? ` data-par="${escapar(par)}"` : ''}>${volver}
    <h1 id="titulo" tabindex="-1">${titulo}</h1>
    <div data-fuentes="${escapar(id)}">${lectura(id, idioma, otras, caso, par)}</div>
    ${volver}</div></main>`;
}

// La consulta vive solo en la ficha abierta. El historial conserva la misma letra.
export function consultaAbierta(zona: HTMLElement): Consulta {
  return {
    pregunta: zona.querySelector<HTMLElement>('[data-fuente-caso][aria-current]')?.dataset.fuenteCaso ?? '',
    otra: zona.querySelector<HTMLElement>('[data-par]')?.dataset.par ?? '',
  };
}

export function consultarFuentes(boton: HTMLButtonElement, presentar: (consulta: Consulta) => string) {
  const zona = boton.closest('main')!;
  const consulta = consultaAbierta(zona);
  consulta.pregunta = boton.dataset.fuenteCaso ?? consulta.pregunta;
  consulta.otra = boton.dataset.otraFicha ?? consulta.otra;
  zona.outerHTML = presentar(consulta);
  const titulo = document.getElementById('titulo')!;
  const foco = document.getElementById('pregunta-fuente') ?? document.getElementById('elegir-fuente') ?? titulo;
  foco.focus({ preventScroll: true });
  // Mantener a la vista las siglas mientras quepan junto al elemento enfocado.
  const caben = foco.getBoundingClientRect().bottom - titulo.getBoundingClientRect().top < innerHeight - 24;
  (caben ? titulo : foco).scrollIntoView({ block: 'start' });
}
