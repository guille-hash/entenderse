import type { Caso, Eje, Registro } from './contrato';
import { casoEnSituacion, casos, ejes, perfil, respuestaAntigua, respuestaDelCaso, revisiones } from './datos';
import { editorial, escapar, rotulosHtml, type Idioma } from './idiomas';
import { graficoEje, lecturasDelMapa } from './mapa';

export function rutaDeEje(ruta: string) {
  const mapa = ruta.startsWith('ejemplo-') ? 'ejemplo' : 'mapa';
  const eje = ejes.ejes.find(e => ruta === mapa + '-' + e.id);
  return eje ? { mapa, eje } : undefined;
}

function pendiente(caso: Caso) {
  return caso.procedencia.codificacion === 'ia' && caso.procedencia.validacion.estado === 'pendiente';
}

// La lista identifica las opciones confirmadas. La posición y el margen proceden del motor.
function fila(base: Caso, eje: Eje, registro: Registro, ejemplo: boolean, idioma: Idioma, avisoComun: boolean) {
  const principal = base.ejeId === eje.id;
  const caso = casoEnSituacion(base, registro.situaciones);
  const respuesta = respuestaDelCaso(caso, registro);
  const ids = respuesta?.tipo === 'opcion' ? [respuesta.opcionId]
    : respuesta?.tipo === 'libre' ? respuesta.parecidaA : [];
  const marcadas = ids.map(id => caso.opciones.find(o => o.id === id)!)
    .filter(o => principal || o.valor.secundario?.ejeId === eje.id);
  if (!principal && !marcadas.length) return '';

  const origen = ejes.ejes.find(e => e.id === caso.ejeId)!;
  const campos = { origen: { texto: origen.nombre, lang: 'es' }, destino: { texto: eje.nombre, lang: 'es' } } as const;
  const ed = (id: string) => editorial(id, idioma, campos);
  const nota = respuesta?.tipo === 'no-claro' ? 'boton.no-claro'
    : respuesta?.tipo === 'saltar' ? 'eje.salto'
    : respuesta?.tipo === 'libre' ? 'eje.libre'
    : respuesta ? null : respuestaAntigua(caso, registro) ? 'eje.antigua' : 'eje.pendiente';
  const revision = revisiones.get(caso.id);
  const enlace = !principal ? `<a class="enlace" id="origen-${caso.id}" href="#${ejemplo ? 'ejemplo' : 'mapa'}-${origen.id}">${escapar(origen.nombre)}</a>`
    : ejemplo || !revision ? '' : `<a class="enlace" id="abrir-${caso.id}" href="#${revision.ruta}"
    aria-labelledby="abrir-${caso.id} escena-${caso.id}">${ed('eje.abrir')}</a>`;
  return `<li id="caso-${caso.id}">
    ${principal ? '' : `<p class="otro-eje">${ed('eje.otras')}</p>`}
    <p id="escena-${caso.id}">${escapar(caso.escena)}</p>
    <h2>${escapar(caso.pregunta)}</h2>
    ${nota ? `<p class="nota-caso">${ed(nota)}</p>` : ''}
    ${marcadas.map(o => `<p class="opcion-confirmada">${escapar(o.texto)}
      ${!principal && o.valor.secundario!.peso < 1 ? `<small>${ed('eje.peso-parcial')}</small>` : ''}</p>`).join('')}
    ${enlace}
    ${!avisoComun && pendiente(caso) ? `<p class="origen" data-procedencia="ia">${rotulosHtml(idioma)('procedencia')}</p>` : ''}
    </li>`;
}

export function casosEje(eje: Eje, registro: Registro, ejemplo: boolean, idioma: Idioma) {
  const t = rotulosHtml(idioma);
  const lectura = lecturasDelMapa(perfil(registro), registro, idioma).find(e => e.id === eje.id)!;
  const propios = casos.casos.filter(c => c.ejeId === eje.id);
  const otros = casos.casos.filter(c => c.opciones.some(o => o.valor.secundario?.ejeId === eje.id));
  const fuera = !ejemplo && !propios.some(c => revisiones.has(c.id));
  const incluidos = [...propios, ...otros];
  const avisoComun = incluidos.length > 0 && incluidos.every(pendiente);
  return `<main id="contenido" class="atlas detalle-eje" lang="es"><div class="limite">
    <div><a class="enlace" href="#${ejemplo ? 'ejemplo' : 'mapa'}">
      <span aria-hidden="true">←</span> ${t(ejemplo ? 'perfilEjemplo' : 'perfil')}</a>
      <h1 id="titulo" tabindex="-1">${escapar(eje.nombre)}</h1>
      <p class="definicion-eje">${escapar(eje.definicion)}</p>
      <div aria-live="polite" aria-atomic="true"><div data-lectura="detalle">
        <p class="uso-eje">${lectura.recuento}</p>
        ${graficoEje(lectura, idioma, true)}
      </div></div>
      <p class="metodo-eje">${editorial(fuera ? 'eje.fuera' : 'eje.calculo', idioma)}</p>
      ${avisoComun ? `<p class="origen" data-procedencia="ia">${editorial('eje.procedencia', idioma)}</p>` : ''}
    </div>
    <ul class="casos-eje" data-lectura="casos" role="list">
      ${incluidos.map(c => fila(c, eje, registro, ejemplo, idioma, avisoComun)).join('')}
    </ul>
  </div></main>`;
}
