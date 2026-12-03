import { tiraContinua } from '../../design/sistema/componentes.mjs';
import { FIRMEZA_SIN_MARGEN, MAXIMO_EJES_DEFINE, MINIMO_RESPUESTAS_EJE, type InformeRedactado } from './contrato';
import { editorial, escapar, marcado, rotulo, rotulosHtml, textoEditorial, type Idioma } from './idiomas';
import { distanciaDelPolo, escalaEje, porcentajes, type lecturasDelMapa } from './mapa';

// Adaptador de CC-005 hasta que entre el #99. Sin el juicio del motor se muestra solo la regla.
type FirmezaEje = {
  ejeId: string; decisiones: number; agrupadas: boolean;
  medida: 'margen' | 'distancia'; segun: 'mapa' | 'decisiones';
  valor: number | null; intervalo: [number, number] | null;
  juicio: 'sin-posicion' | 'pocas-decisiones' | 'centro-mapa' | 'cambia-de-lado' | 'centro-decisiones' | 'define' | 'firme-fuera';
};
type EjeLeido = ReturnType<typeof lecturasDelMapa>[number];

function explicarEje(j: FirmezaEje, eje: EjeLeido, idioma: Idioma) {
  const t = rotulosHtml(idioma);
  const ed = (id: string) => editorial('firmeza.' + id, idioma, { n: j.decisiones, maximo: MAXIMO_EJES_DEFINE });
  const numero = ed(j.decisiones === 1 ? 'una' : 'varias');
  const motivo = j.medida === 'distancia' ? j.juicio.replace(/^centro-/, 'distancia-') : j.juicio;
  const razon = j.juicio === 'sin-posicion' ? t('insuficiente') : ed(motivo);

  function barra(origen: 'mapa' | 'agrupada', { punto, banda }: ReturnType<typeof escalaEje>) {
    if (punto === null) return { grafico: '', cifras: '' };
    const valor = marcado(porcentajes(rotulo('posicion', idioma).lang, punto));
    const margen = banda ? t('margenTabla') + ' ' + marcado(porcentajes(rotulo('margenTabla', idioma).lang, ...banda))
      : t('sinMargen');
    const cifras = `<div class="cifras-firmeza"><b>${ed(origen)}</b>
      <span>${t('posicion')} ${valor}</span><span>${margen}</span></div>`;
    const tira = tiraContinua('juicio-' + origen + '-' + eje.id, punto, banda);
    return { grafico: `<div class="barra-firmeza">${cifras}<div class="centro-firmeza">${tira}</div></div>`, cifras };
  }

  // El mapa siempre conserva las respuestas. Solo hay una segunda medida si el juicio la usó.
  const decisiones = j.segun === 'decisiones' && j.decisiones >= MINIMO_RESPUESTAS_EJE
    ? barra('agrupada', escalaEje(j.valor, j.intervalo, eje.invertir)) : null;
  const extremo = (polo: string, x: number) => t('poloEscala', { polo: { texto: polo, lang:'es' },
    porcentaje: porcentajes(rotulo('poloEscala', idioma).lang, x) });
  const polos = eje.punto === null ? '' : `<div class="polos polos-mapa">${extremo(eje.primero, 0)}${extremo(eje.segundo, 1)}</div>`;
  const fila = `<li data-juicio="${eje.id}"><h3 lang="es">${escapar(eje.nombre)}</h3>
    <div class="recuento-juicio">${eje.recuento} · ${numero}</div><p>${razon}</p>
    ${barra('mapa', eje).grafico}${decisiones?.grafico ?? ''}${polos}</li>`;
  // La tira, las respuestas y la falta de posición ya figuran en el mapa impreso.
  const nota = `<div class="juicio-impreso"><p>${numero}${eje.punto === null ? '' : ' · ' + razon}</p>
    ${decisiones?.cifras ?? ''}</div>`;
  return { fila, nota };
}

export function explicarFirmeza(informe: InformeRedactado & { firmeza?: FirmezaEje[] }, mapa: EjeLeido[], idioma: Idioma) {
  const notas = new Map<string, string>();
  const juicios = new Map(informe.firmeza?.map(j => [j.ejeId, j]));
  const filas = mapa.map(e => {
    const juicio = juicios.get(e.id);
    if (!juicio || (juicio.juicio === 'sin-posicion' && juicio.decisiones === 0)) return '';
    const { fila, nota } = explicarEje(juicio, e, idioma);
    notas.set(e.id, nota);
    return fila;
  }).join('');
  const base = textoEditorial('firmeza.regla', idioma);
  let regla = '<p>' + marcado(base, { centro: porcentajes(base.lang, .5),
    minimo: MINIMO_RESPUESTAS_EJE }) + '</p>';
  if (mapa.some(e => e.punto !== null && !e.banda)) {
    const sin = textoEditorial('firmeza.sin-margen', idioma);
    const umbral = (signo: number) => porcentajes(sin.lang, distanciaDelPolo(signo * FIRMEZA_SIN_MARGEN, false));
    regla += '<p>' + marcado(sin, { bajo: umbral(-1), alto: umbral(1) }) + '</p>';
  }
  const pregunta = textoEditorial('firmeza.pregunta', idioma);
  const clave = filas && mapa.some(e => e.punto !== null) ? '<p>' + editorial('firmeza.clave', idioma) + '</p>' : '';
  const detalle = `<details class="firmeza" data-lectura="firmeza" lang="${pregunta.lang}">
    <summary id="explicar-firmeza">${marcado(pregunta)}</summary>${regla}${clave}
    ${filas ? `<ul role="list">${filas}</ul>` : ''}</details>`;
  return { detalle, regla, notas };
}
