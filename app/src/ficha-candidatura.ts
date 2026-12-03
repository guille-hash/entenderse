import { CANALES_DECLARADO, fuentesEjemplo, type Posicion } from './contrato';
import { datosDelPueblo } from './datos';
import { enlaceGlosario } from './glosario';
import { editorial, escapar, fecha, marcado, rotulo, rotulosHtml, type Idioma } from './idiomas';

const fuentes = new Map(fuentesEjemplo.fuentes.map(f => [f.id, f]));
const enunciados = new Map(datosDelPueblo.enunciados.enunciados.map(e => [e.id, e.texto]));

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
    <ul>${declaradas.map(p => `<li><p>${escapar(enunciados.get(p.enunciadoId)!)}</p><small>${acuerdo(p, idioma)}</small>${referencia(p, idioma)}
      ${procedencia(p, idioma)}</li>`).join('')}</ul></details>`;
}

export function fichaCandidatura(id: string, vuelta: string, idioma: Idioma) {
  const t = rotulosHtml(idioma);
  const candidatura = datosDelPueblo.candidaturas.candidaturas.find(c => c.id === id)!;
  const posiciones = evidencias(id);
  const detalle = (p: Posicion) => {
    const canal = p.canal === 'votos' ? t('votoLegislatura', { legislatura: { texto: p.legislatura!, lang: 'es' } }) : t(p.canal);
    return `<div class="evidencia"><p>${canal} · ${acuerdo(p, idioma)}</p>
      ${p.margen === null ? '' : `<small>${t('margenEnunciado', { margen: p.margen })}</small>`}
      ${p.cita?.cita ? `<blockquote>${escapar(p.cita.cita)}</blockquote>` : ''}${referencia(p, idioma)}
      ${procedencia(p, idioma)}</div>`;
  };
  const filas = [...enunciados].map(([clave, texto]) => {
    const declaradas = posiciones.filter(p => p.enunciadoId === clave && CANALES_DECLARADO.includes(p.canal));
    const conFuente = declaradas.filter(p => p.valor !== null || p.cita);
    return `<li><h3>${escapar(texto)}</h3>${conFuente.length ? conFuente.map(detalle).join('') : `<p>${t('sinPosicionDocumentada')}</p>`}</li>`;
  });
  const votos = posiciones.filter(p => p.canal === 'votos');
  const volver = `<a class="enlace" href="#${vuelta}">${t('volverComparacion')}</a>`;
  return `<main id="contenido" lang="es" class="atlas dossier"><div class="columna-caso">${volver}
    <h1 id="titulo" tabindex="-1">${t('tituloFicha', { nombre: { texto: candidatura.nombre, lang: 'es' } })}</h1>
    <section><h2>${t('loDeclarado')}</h2><p>${t('fuentesDelPueblo')}</p>
      ${enlaceGlosario(editorial('guia.validacion', idioma), 'pendiente-de-validacion')}
      <ul>${filas.join('')}</ul></section>
    <section><h2>${t('historialVotos')}</h2>${votos.length ? `<ul>${votos.map(p =>
      `<li><h3>${escapar(enunciados.get(p.enunciadoId)!)}</h3>${detalle(p)}</li>`).join('')}</ul>` : `<p>${t('sinVotosDocumentados')}</p>`}</section>
    ${volver}</div></main>`;
}
