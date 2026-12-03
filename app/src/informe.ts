import { comparacionImpresa } from './comparacion';
import { redactarInforme, TEXTOS_INFORME, type Apartado, type Registro } from './contrato';
import { casos, datosDelPueblo, ejes, hayRespuestasAntiguas, pendientesPueblo, perfil, pueblo } from './datos';
import { editorial, escapar, fecha, rotulosHtml, textoEditorial, type Idioma } from './idiomas';
import { lecturasDelMapa, tarjetaEje } from './mapa';

function apartado(seccion: Apartado, preguntas = false, sinCitas = ''): string {
  // El motor devuelve texto plano. También puede citar literalmente una respuesta libre.
  const lineas = seccion.lineas.map(({ id, texto }) => {
    const contenido = escapar(texto);
    if (preguntas) return `<li>${contenido}</li>`;
    if (id.startsWith('define-')) return `<p class="afirmacion">${contenido}</p>`;
    if (id.startsWith('palabras-')) return `<p class="cita-personal" dir="auto">${contenido}</p>`;
    return `<p>${contenido}</p>`;
  }).join('');
  const explicacion = escapar(seccion.explicacion);
  return `<section class="pasaje">
    <div><h2>${escapar(seccion.titulo)}</h2><p>${sinCitas
      ? `<span class="con-citas">${explicacion}</span><span class="sin-citas">${sinCitas}</span>` : explicacion}</p></div>
    ${preguntas ? `<ol>${lineas}</ol>` : `<div>${lineas}</div>`}
    </section>`;
}

export function informe(registro: Registro, ejemplo: boolean, idioma: Idioma) {
  const t = rotulosHtml(idioma);
  const ed = (id: string) => editorial(id, idioma);
  const titulo = ed(ejemplo ? 'informe.ejemplo' : 'informe.titulo');
  const volver = `<a class="enlace" id="volver-mapa" href="#${ejemplo ? 'ejemplo' : 'mapa'}">${t('volverMapa')}</a>`;
  const antiguo = hayRespuestasAntiguas(registro) ? `<p class="estado-mapa">${ed('vacio.version')}</p>` : '';
  const firma = `<p class="firma-informe solo-papel"><b>${t('marca')}</b> · ${ed('aviso.ejemplo')}</p>`;
  const pantalla = (contenido: string) => `<main class="atlas informe" id="contenido" lang="es">
    <div class="limite">${firma}<h1 id="titulo" tabindex="-1">${titulo}</h1>
    <div data-lectura="informe"${ejemplo ? ' data-imprimir-palabras' : ''}>${antiguo}${contenido}</div></div></main>`;
  const resultado = perfil(registro, datosDelPueblo);
  if (!resultado.ejes.some(e => e.informable || e.noClaro)) {
    const pendiente = pendientesPueblo(registro)[0];
    return pantalla(`<p class="entradilla">${ed('vacio.informe-pocas')}</p><div class="acciones">
      <a id="responder-informe" class="boton" href="#${(pendiente ?? pueblo[0]!).ruta}">${t(pendiente ? 'continuarPueblo' : 'revisarPueblo')}</a>
      ${volver}</div>`);
  }
  // Frases compuestas, plurales y conjunciones deben compartir una lengua.
  const lang = TEXTOS_INFORME.every(id => textoEditorial(id, idioma).lang === idioma) ? idioma : 'es';
  const textos = Object.fromEntries(TEXTOS_INFORME.map(id => [id, textoEditorial(id, lang).texto]));
  const lectura = redactarInforme({ resultado, registro, ejes, casos, textos,
    versionDatos: casos.meta.version, fechaDatos: fecha(casos.meta.fecha, lang) });
  const tiras = lecturasDelMapa(resultado, registro, idioma).map(e => tarjetaEje(e, idioma)).join('');
  const intro = ejemplo ? ed('informe.intro-ejemplo') : escapar(lectura.intro);
  const citas = !ejemplo && lectura.define.lineas.some(l => l.id.startsWith('palabras-'));
  const permiso = citas ? `<label class="permiso-citas">
    <input type="checkbox" id="imprimir-palabras" autocomplete="off" aria-describedby="aviso-impresion">
    ${ed('informe.incluir-citas')}</label>` : '';
  return pantalla(`<article lang="${lang}" data-autoria="plantilla" aria-labelledby="titulo">
    <p class="entradilla">${intro}</p>
    <section class="frase"><h2>${escapar(lectura.frase.titulo)}</h2><p>${escapar(lectura.frase.texto)}</p></section>
    ${apartado(lectura.define, false, citas ? ed('informe.sin-citas') : '')}
    ${apartado(lectura.abiertos)}${apartado(lectura.preguntas, true)}
    <div class="acciones">
      <a class="boton" id="comparar-informe" href="#${ejemplo ? 'comparacion-ejemplo' : 'comparacion'}">${t(ejemplo ? 'verComparacionEjemplo' : 'verComparacion')}</a>
      ${volver}</div>
    <section class="mapa-impreso solo-papel" lang="es">${firma}
      <h2>${t(ejemplo ? 'perfilEjemplo' : 'perfil')}</h2><ul class="ejes">${tiras}</ul></section>
    <section class="metodo-informe pasaje"><div><h2>${escapar(lectura.comoLeer.titulo)}</h2>
      <p>${escapar(lectura.autoria)}</p></div>
      <div>${lectura.comoLeer.lineas.map(l => `<p>${escapar(l.texto)}</p>`).join('')}</div></section>
    </article>
    <div class="solo-papel anexo">${firma}${comparacionImpresa(resultado, registro, ejemplo, idioma)}
      <p>${ed('informe.fuentes-ejemplo')}</p></div>
    <div class="imprimir">
      <div><p id="aviso-impresion">${ed(ejemplo ? 'informe.impresion-ejemplo' : 'informe.impresion')}</p>${permiso}</div>
      <button type="button" class="boton" id="imprimir-informe" aria-describedby="aviso-impresion">${ed('datos.imprimir')}</button>
    </div>`);
}
