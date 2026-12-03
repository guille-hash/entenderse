import { escapar } from '../../design/sistema/componentes.mjs';
import type { Apartado, InformeRedactado, LineaTexto } from './contrato';

const esCita = (l: LineaTexto) => l.id.startsWith('palabras-');

export function hayCitas(lectura: InformeRedactado) {
  return [lectura.define, lectura.abiertos, lectura.preguntas, lectura.comoLeer]
    .some(seccion => seccion.lineas.some(esCita));
}

// El motor devuelve texto plano. La marca de una cita se conserva en cualquier sección.
export function linea(l: LineaTexto, etiqueta: 'p' | 'li' = 'p') {
  const atributos = esCita(l) ? ' class="cita-personal" dir="auto"'
    : l.id.startsWith('define-') ? ' class="afirmacion"' : '';
  return `<${etiqueta}${atributos}>${escapar(l.texto)}</${etiqueta}>`;
}

export function apartado(seccion: Apartado, opciones: {
  preguntas?: boolean;
  sinCitas?: string;
  respaldo?: (ejeId: string) => string;
  firmeza?: string;
} = {}) {
  const { preguntas, sinCitas, respaldo } = opciones;
  let lineas = '', detalle = '';
  for (const l of seccion.lineas) {
    // Tras las razones de cada afirmación, mostrar el eje identificado por el motor.
    if (respaldo && l.id.startsWith('define-')) {
      lineas += detalle;
      detalle = respaldo(l.id.slice('define-'.length));
    }
    lineas += linea(l, preguntas ? 'li' : 'p');
  }
  const explicacion = escapar(seccion.explicacion);
  return `<section class="pasaje">
    <div><h2>${escapar(seccion.titulo)}</h2><p>${sinCitas && seccion.lineas.some(esCita)
      ? `<span class="con-citas">${explicacion}</span><span class="sin-citas">${sinCitas}</span>` : explicacion}</p></div>
    ${preguntas ? `<ol>${lineas}</ol>` : `<div>${lineas}${detalle}${opciones.firmeza ?? ''}</div>`}
    </section>`;
}
