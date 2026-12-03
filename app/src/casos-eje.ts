import { aportes, type Caso, type Eje, type Registro } from './contrato';
import { casoEnSituacion, casos, ejes, invertido, perfil, respuestaAntigua, respuestaDelCaso, revisiones } from './datos';
import { editorial, escapar, marcado, rotulo, rotulosHtml, textoEditorial, type Idioma } from './idiomas';
import { distanciaDelPolo, graficoEje, lecturasDelMapa, porcentajes } from './mapa';

export function rutaDeEje(ruta: string) {
  const mapa = ruta.startsWith('ejemplo-') ? 'ejemplo' : 'mapa';
  const eje = ejes.ejes.find(e => ruta === mapa + '-' + e.id);
  return eje ? { mapa, eje } : undefined;
}

function pendiente(caso: Caso) {
  return caso.procedencia.codificacion === 'ia' && caso.procedencia.validacion.estado === 'pendiente';
}

// La lista identifica las opciones confirmadas. La posición y el margen proceden del motor.
function leerCaso(base: Caso, eje: Eje, registro: Registro) {
  const principal = base.ejeId === eje.id;
  const caso = casoEnSituacion(base, registro.situaciones);
  const respuesta = respuestaDelCaso(caso, registro);
  const ids = respuesta?.tipo === 'opcion' ? [respuesta.opcionId]
    : respuesta?.tipo === 'libre' ? respuesta.parecidaA : [];
  const marcadas = ids.map(id => caso.opciones.find(o => o.id === id)!)
    .filter(o => principal || o.valor.secundario?.ejeId === eje.id);
  const origen = ejes.ejes.find(e => e.id === caso.ejeId)!;
  const campos = { origen: { texto: origen.nombre, lang: 'es' }, destino: { texto: eje.nombre, lang: 'es' } } as const;
  return { caso, respuesta, principal, origen, campos, marcadas, parcial: marcadas.length < ids.length,
    aporte: respuesta && aportes(respuesta, base).find(a => a.ejeId === eje.id) };
}
type CasoLeido = ReturnType<typeof leerCaso>;

function fila({ caso, respuesta, principal, origen, campos, marcadas }: CasoLeido,
  registro: Registro, ejemplo: boolean, idioma: Idioma, avisoComun: boolean) {
  if (!principal && !marcadas.length) return '';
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

// El mismo punto en todas las tiras. La raya de cada respuesta sobresale incluso si coincide.
function tramo(valor: number, punto: number) {
  const x = valor * 100 + '%', media = punto * 100 + '%';
  return `<svg class="tira-continua" width="100%" height="30" aria-hidden="true" focusable="false">
    <line class="base" x1="0" x2="100%" y1="15" y2="15"/>
    <line class="tramo-media" x1="${x}" x2="${media}" y1="15" y2="15" pathLength="1"/>
    <line class="raya-respuesta" x1="${x}" x2="${x}" y1="4" y2="26"/>
    <circle class="media-eje" cx="${media}" cy="15" r="5"/>
    </svg>`;
}

function desglose(punto: number | null, filas: CasoLeido[], invertir: boolean, idioma: Idioma) {
  if (punto === null) return '<div data-lectura="desglose"></div>';
  const titulo = textoEditorial('eje.desglose', idioma);
  const peso = textoEditorial('eje.peso', idioma);
  const posicion = rotulo('posicion', idioma);
  const conPesos = filas.some(f => f.aporte && f.aporte.peso !== 1);
  const formato = new Intl.NumberFormat(peso.lang, { maximumSignificantDigits: 6 });
  // Dos casos hermanos pueden ofrecer las mismas opciones, incluso en distinto orden.
  const nombres = filas.map(f => JSON.stringify(f.marcadas.map(o => o.texto).sort()));
  const respuestas = filas.map(({ caso, aporte, marcadas, principal, parcial, campos }, i) => {
    if (!aporte) return '';
    const valor = distanciaDelPolo(aporte.valor, invertir);
    const origen = principal ? '' : `<small>${editorial('eje.origen', idioma, campos)}</small>`;
    const escena = nombres.some((n, j) => i !== j && nombres[i] === n) ? `<small>${escapar(caso.escena)}</small>` : '';
    const nota = parcial ? `<small>${editorial('eje.una-de-dos', idioma)}</small>` : '';
    const cantidad = conPesos ? `<span lang="${peso.lang}">${escapar(peso.texto)} ${formato.format(aporte.peso)}</span>` : '';
    return `<tr role="row"><th role="rowheader" scope="row">${origen}${escena}
      ${marcadas.map(o => `<span>${escapar(o.texto)}</span>`).join(' ')}${nota}</th>
      <td role="cell"><div>${marcado(porcentajes(posicion.lang, valor))}${cantidad}</div>
        ${tramo(valor, punto)}</td></tr>`;
  }).join('');
  return `<details class="desglose-eje" data-lectura="desglose">
    <summary id="abrir-desglose">${marcado(titulo, { porcentaje: porcentajes(titulo.lang, punto) })}</summary>
    <p>${editorial('eje.marcas', idioma)} ${editorial(conPesos ? 'eje.pesos' : 'eje.iguales', idioma)}</p>
    <table role="table" aria-labelledby="titulo abrir-desglose">
      <thead role="rowgroup" class="solo-lector"><tr role="row"><th role="columnheader" scope="col">${editorial('eje.marcadas', idioma)}</th>
      <th role="columnheader" scope="col">${marcado(posicion)}</th></tr></thead>
      <tbody role="rowgroup">${respuestas}</tbody></table></details>`;
}

export function casosEje(eje: Eje, registro: Registro, ejemplo: boolean, idioma: Idioma) {
  const t = rotulosHtml(idioma);
  const lectura = lecturasDelMapa(perfil(registro), registro, idioma).find(e => e.id === eje.id)!;
  const propios = casos.casos.filter(c => c.ejeId === eje.id);
  const otros = casos.casos.filter(c => c.opciones.some(o => o.valor.secundario?.ejeId === eje.id));
  const fuera = !ejemplo && !propios.some(c => revisiones.has(c.id));
  const incluidos = [...propios, ...otros];
  const filas = incluidos.map(c => leerCaso(c, eje, registro));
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
      ${desglose(lectura.punto, filas, invertido(eje, registro), idioma)}
      <p class="metodo-eje">${editorial(fuera ? 'eje.fuera' : 'eje.calculo', idioma)}</p>
      ${avisoComun ? `<p class="origen" data-procedencia="ia">${editorial('eje.procedencia', idioma)}</p>` : ''}
    </div>
    <ul class="casos-eje" data-lectura="casos" role="list">
      ${filas.map(f => fila(f, registro, ejemplo, idioma, avisoComun)).join('')}
    </ul>
  </div></main>`;
}
