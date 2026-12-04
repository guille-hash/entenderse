import { CANALES_DECLARADO, fuentesEjemplo, type Caso, type Eje, type Enunciado, type Posicion } from './contrato';
import { datosDelPueblo, ejes, pueblo } from './datos';
import { enlaceGlosario } from './glosario';
import { delBanco, editorial, escapar, fecha, marcado, rotulo, rotulosHtml, type Idioma } from './idiomas';

const fuentes = new Map(fuentesEjemplo.fuentes.map(f => [f.id, f]));
const enunciados = new Map(datosDelPueblo.enunciados.enunciados.map(e => [e.id, e]));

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
  return `<small>${escapar(fuente.titulo)}${p.cita.localizador ? ' · ' + escapar(p.cita.localizador) : ''}
    · <time datetime="${fuente.fechaConsulta}">${dia}</time></small>`;
}

function acuerdo(p: Posicion, idioma: Idioma) {
  if (p.valor === null) return marcado(rotulo('sinPosicionDocumentada', idioma));
  const molde = rotulo('acuerdoEnunciado', idioma);
  const numero = new Intl.NumberFormat(molde.lang, { signDisplay: 'exceptZero' });
  return marcado(molde, { valor: { texto: numero.format(p.valor), lang: molde.lang } });
}

function procedencia(p: Posicion, idioma: Idioma) {
  const t = rotulosHtml(idioma);
  const estado = p.procedencia.validacion.estado;
  const validacion = estado === 'pendiente' ? 'pendientePosicion' : estado === 'corregida' ? 'corregidaPosicion' : 'validadaPosicion';
  return `<small>${t(p.procedencia.codificacion === 'ia' ? 'codificadaIA' : 'codificadaPersona')} · ${t(validacion)}</small>`;
}

export function fichaDeFuentes(id: string, letra: string, idioma: Idioma, ejemplo: boolean) {
  const t = rotulosHtml(idioma);
  const sigla = { texto: datosDelPueblo.candidaturas.candidaturas.find(c => c.id === id)!.siglas, lang: 'es' as const };
  const declaradas = evidencias(id).filter(p => CANALES_DECLARADO.includes(p.canal) && p.valor !== null);
  return `<details class="fuentes-propuesta" id="ficha-${letra}"><summary id="sigla-${letra}" aria-describedby="propuesta-${letra}">
    ${t('fuentesPropuesta', { sigla })}</summary>
    <a class="enlace" id="abrir-ficha-${letra}" href="#ficha${ejemplo ? '-ejemplo' : ''}-${letra}">${t('leerFicha', { sigla })}</a>
    <ul>${declaradas.map(p => `<li><p>${escapar(enunciados.get(p.enunciadoId)!.texto)}</p><small>${acuerdo(p, idioma)}</small>${referencia(p, idioma)}
      ${procedencia(p, idioma)}</li>`).join('')}</ul></details>`;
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

function lectura(id: string, idioma: Idioma, pregunta?: string) {
  const t = rotulosHtml(idioma);
  const caso = pueblo.find(p => p.caso.id === pregunta)?.caso;
  const eje = ejes.ejes.find(e => e.id === caso?.ejeId);
  const indice = indiceDePreguntas(idioma, caso);
  const cabecera = caso ? `<div class="consulta-ficha">
    <small>${escapar(eje!.nombre)}</small>
    <h2 tabindex="-1" id="pregunta-fuente" aria-describedby="escena-fuente">${escapar(caso.pregunta)}</h2>
    <p id="escena-fuente">${escapar(caso.escena)}</p>
    <button type="button" class="enlace discreto" data-fuente-caso="">${editorial('ficha.completa', idioma)}</button>
    </div>` : '';
  const claves = caso ? new Set(caso.anclas) : new Set(enunciados.keys());
  if (!claves.size) return indice + cabecera + `<p>${editorial('ficha.sin-enunciados', idioma)}</p>`;
  const posiciones = evidencias(id).filter(p => claves.has(p.enunciadoId));
  const detalle = (p: Posicion) => {
    const canal = p.canal === 'votos' ? t('votoLegislatura', { legislatura: { texto: p.legislatura!, lang: 'es' } }) : t(p.canal);
    const lectura = eje ? sentido(p, enunciados.get(p.enunciadoId)!, eje, idioma) : '';
    return `<div class="evidencia"><p>${canal} · ${lectura || acuerdo(p, idioma)}</p>
      ${lectura ? `<small>${acuerdo(p, idioma)}</small>` : ''}
      ${p.margen === null ? '' : `<small>${t('margenEnunciado', { margen: p.margen })}</small>`}
      ${p.cita?.cita ? `<blockquote>${escapar(p.cita.cita)}</blockquote>` : ''}${referencia(p, idioma)}
      ${procedencia(p, idioma)}</div>`;
  };
  const filas = [...claves].map(clave => {
    const enunciado = enunciados.get(clave)!;
    const declaradas = posiciones.filter(p => p.enunciadoId === clave && CANALES_DECLARADO.includes(p.canal));
    const conFuente = declaradas.filter(p => p.valor !== null || p.cita);
    return `<li><h3>${escapar(enunciado.texto)}</h3>
      ${enunciado.aptoProyeccion === false ? `<p>${editorial('ficha.excluido', idioma)}</p>` : ''}
      ${conFuente.length ? conFuente.map(detalle).join('') : `<p>${t('sinPosicionDocumentada')}</p>`}</li>`;
  });
  const votos = posiciones.filter(p => p.canal === 'votos');
  const sinVotos = caso ? editorial('ficha.sin-votos', idioma) : t('sinVotosDocumentados');
  return `${indice}${cabecera}
    <section><h2>${t('loDeclarado')}</h2><p>${caso ? editorial('ficha.limite', idioma) : t('fuentesDelPueblo')}</p>
      ${enlaceGlosario(editorial('guia.validacion', idioma), 'pendiente-de-validacion')}
      <ul role="list">${filas.join('')}</ul></section>
    <section><h2>${t('historialVotos')}</h2>${votos.length ? `<p>${editorial('cobertura.declarado', idioma)}</p>
      <ul role="list">${votos.map(p =>
        `<li><h3>${escapar(enunciados.get(p.enunciadoId)!.texto)}</h3>${detalle(p)}</li>`).join('')}</ul>` : `<p>${sinVotos}</p>`}</section>`;
}

export function fichaCandidatura(id: string, vuelta: string, idioma: Idioma, pregunta?: string) {
  const t = rotulosHtml(idioma);
  const candidatura = datosDelPueblo.candidaturas.candidaturas.find(c => c.id === id)!;
  const volver = `<a class="enlace" href="#${vuelta}">${t('volverComparacion')}</a>`;
  return `<main id="contenido" lang="es" class="atlas dossier"><div class="columna-caso">${volver}
    <h1 id="titulo" tabindex="-1">${t('tituloFicha', { nombre: delBanco(candidatura.nombre) })}</h1>
    <div data-fuentes="${escapar(id)}">${lectura(id, idioma, pregunta)}</div>
    ${volver}</div></main>`;
}

// La consulta vive solo en la ficha abierta. El historial conserva la misma letra.
export function consultarFuentes(boton: HTMLButtonElement, idioma: Idioma) {
  const zona = boton.closest<HTMLElement>('[data-fuentes]')!;
  zona.innerHTML = lectura(zona.dataset.fuentes!, idioma, boton.dataset.fuenteCaso);
  const foco = zona.querySelector<HTMLElement>('#pregunta-fuente') ?? zona.querySelector<HTMLElement>('#elegir-fuente')!;
  foco.focus({ preventScroll: true });
  // Mantener a la vista el nombre de la ficha mientras quepa junto al elemento enfocado.
  const titulo = document.getElementById('titulo')!;
  const caben = foco.getBoundingClientRect().bottom - titulo.getBoundingClientRect().top < innerHeight - 24;
  (caben ? titulo : foco).scrollIntoView({ block: 'start' });
}
