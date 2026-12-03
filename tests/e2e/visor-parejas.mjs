import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { escapar as h } from '../../design/sistema/componentes.mjs';

const leer = ruta => readFileSync(new URL(ruta, import.meta.url), 'utf8').replaceAll('\r\n', '\n');
const hash = texto => createHash('sha256').update(texto).digest('base64');
const fuentes = '../../design/direcciones/fuentes/';
const css = [leer('../../design/sistema/tokens.css')
  .replace(/\.\.\/direcciones\/fuentes\/([\w-]+\.woff2)/g, (_, nombre) =>
    'data:font/woff2;base64,' + readFileSync(new URL(fuentes + nombre, import.meta.url), 'base64'))
  .replace(/\[data-tema="(claro|oscuro)"\]/g, ':has(#tema option[value="$1"]:checked)'),
  leer('../../design/sistema/componentes.css'), leer('./visor-parejas.css')].join('\n');
const licencias = ['OFL-source-sans-3.txt', 'OFL-ibm-plex-mono.txt'].map(f => h(leer(fuentes + f))).join('\n');

function parejas(casos, semilla) {
  const porId = new Map(casos.map(c => [c.id, c]));
  if (!casos.length || porId.size !== casos.length) throw new Error('Banco vacío o con casos repetidos.');
  const pares = [];
  for (const a of casos) {
    const b = porId.get(a.hermanoId);
    if (!b || a === b || b.hermanoId !== a.id || a.ejeId !== b.ejeId) throw new Error('Revisar pareja de ' + a.id);
    if (a.id > b.id) continue;
    // El mismo sorteo en los dos hermanos, sin consultar los polos ni los valores.
    const clave = o => createHash('sha256').update(semilla + a.id + o.id.split('-').at(-1)).digest();
    const escenas = [a, b].map(c => ({...c, opciones: c.opciones.toSorted((o, p) => clave(o).compare(clave(p)))}));
    const contenido = c => JSON.stringify([c.pregunta, c.opciones.map(({id, ...resto}) => resto)]);
    pares.push({id: a.id, eje: a.ejeId, escenas, comunes: contenido(escenas[0]) === contenido(escenas[1])});
  }
  return pares;
}

function opciones(c) {
  return `<h3>${h(c.pregunta)}</h3><ul class="lista-opciones" role="list">${c.opciones.map(o =>
    `<li><strong>${h(o.texto)}</strong><p>${h(o.razon)} ${h(o.precio)}</p></li>`).join('')}</ul>`;
}

// Solo las marcas explícitas compartidas. El visor no juzga la firmeza de un perfil
// ni deduce qué se decide por el texto, los valores de las opciones o las anclas.
function decisionesMarcadas(pares, ejes) {
  const porMarca = new Map();
  const vuelta = new Map();
  for (const par of pares) for (const caso of par.escenas) {
    const marca = caso.decisionId;
    if (!marca) continue;
    if (!porMarca.has(marca)) porMarca.set(marca, []);
    const grupo = porMarca.get(marca);
    if (grupo.length && par.eje !== grupo[0].par.eje) throw new Error('Decisión en dos ejes: ' + marca);
    grupo.push({par, caso});
  }
  const grupos = [...porMarca.values()].filter(g => g.length > 1);
  const filas = grupos.map((grupo, i) => {
    const titulo = 'Grupo ' + (i + 1);
    const preguntas = grupo.map(({caso}) =>
      `<p><small>${h(caso.id)}</small>${h(caso.pregunta)}</p>`).join('');
    const enlaces = [...new Set(grupo.map(x => x.par))].map(par => {
      const id = 'grupo-' + h(grupo.find(x => x.par === par).caso.id);
      const enlace = `<a class="volver-grupo" href="#${id}">Volver al grupo ${i+1}</a>`;
      vuelta.set(par, (vuelta.get(par) ?? '') + enlace);
      return `<a id="${id}" href="#${h(par.id)}">Leer ${h(par.escenas.map(c => c.id).join(' y '))}</a>`;
    }).join('');
    return `<div class="grupo">
      <h2><small>${titulo}</small>${h(ejes.get(grupo[0].par.eje).nombre)}</h2>
      <div class="dos">${preguntas}</div><div class="enlaces-grupo">${enlaces}</div>
    </div>`;
  });
  const cantidad = grupos.length === 1 ? '1 grupo' : grupos.length + ' grupos';
  const indice = filas.length ? `<details id="decisiones">
    <summary>Comparar preguntas · ${cantidad}</summary>
    <p><strong>¿Piden decidir lo mismo?</strong> Para valorar si una inclinación es firme, el borrador propone contar cada grupo como una sola decisión. El mapa conserva cada respuesta.</p>
    <p>Esta lista solo muestra los casos con una marca compartida. También puede haber decisiones repetidas sin marca.</p>
    ${filas.join('')}</details>` : '';
  return {indice, vuelta};
}

function variantes(c, situaciones) {
  return (c.variantes ?? []).map((v, i, todas) => {
    const cambios = new Map(v.opciones?.map(o => [o.id, o]));
    const nombre = situaciones.get(v.situacionId);
    const numero = todas.length > 1 ? ` · ${i + 1} de ${todas.length}` : '';
    return `<details><summary>Otra escena de ${h(c.id)}${numero}${nombre ? ' · ' + h(nombre) : ''}</summary>
      <p>${h(v.escena)}</p>${opciones({pregunta: v.pregunta ?? c.pregunta,
        opciones: c.opciones.map(o => ({...o, ...cambios.get(o.id)}))})}</details>`;
  }).join('');
}

function lectura({escenas, comunes}, situaciones) {
  const columnas = escenas.map(c => `<section aria-label="${h(c.id)}" data-procedencia="${h(c.procedencia.codificacion)}">
    <p class="codigo">${h(c.id)}${c.expres ? ' · Exprés' : ''}</p>
    <p class="escena">${h(c.escena)}</p>${comunes ? '' : opciones(c)}</section>`).join('');
  return `<div class="dos escenas">${columnas}</div>
    ${comunes ? `<section class="comunes"><p class="codigo">En ambas escenas</p>${opciones(escenas[0])}</section>` : ''}
    ${escenas.map(c => variantes(c, situaciones)).join('')}`;
}

function interpretacion({escenas, comunes}, ejes, enunciados) {
  const polo = (eje, valor) => {
    if (!valor) return 'Punto medio';
    const lado = eje.polos[valor < 0 ? 'menos2' : 'mas2'].etiqueta;
    const tramo = Math.abs(valor) === 2 ? 'En el polo' : Math.abs(valor) === 1
      ? 'A medio camino entre el centro y el polo'
      : 'A un ' + (Math.abs(valor) * 50).toLocaleString('es') + ' % del recorrido del centro al polo';
    return tramo + ' «' + h(lado) + '»';
  };
  const asignaciones = (comunes ? escenas.slice(0, 1) : escenas).map(c => `<section>
    <h3>${comunes ? 'Ambas escenas' : h(c.id)}</h3><dl>${c.opciones.map((o, i) => {
      const s = o.valor.secundario;
      const ids = comunes ? [o.id, escenas[1].opciones[i].id] : [o.id];
      return `<dt><small>${h(ids.join(' · '))}</small>${h(o.texto)}</dt>
        <dd>${polo(ejes.get(c.ejeId), o.valor.principal)}
        ${s ? `<p>${h(ejes.get(s.ejeId).nombre)} · ${polo(ejes.get(s.ejeId), s.valor)} · Peso ${s.peso.toLocaleString('es', {maximumSignificantDigits: 10})}</p>` : ''}</dd>`;
    }).join('')}</dl></section>`).join('');
  const enlaces = [...new Set(escenas.flatMap(c => c.anclas))].map(id => {
    const e = enunciados.get(id);
    const origen = escenas.filter(c => c.anclas.includes(id)).map(c => c.id).join(' · ');
    return `<li><small>${h(origen)}</small><b>${h(id)}</b> · ${e ? h(e.texto) : 'Falta el enunciado.'}
      ${e?.aptoProyeccion === false ? '<p>Descartado para situar posiciones.</p>' : ''}</li>`;
  });
  return `<details class="asignaciones"><summary>Ver los polos asignados y los enunciados</summary>
    <p>¿Describe cada polo lo que dice la opción? ¿Recoge el enunciado todas las condiciones de la pregunta?</p>
    <div class="dos">${asignaciones}</div><h3>Enunciados vinculados</h3>
    <p>El vínculo por sí solo no demuestra la postura de ninguna candidatura.</p>
    ${enlaces.length ? `<ul role="list">${enlaces.join('')}</ul>` : '<p>Sin enunciados vinculados.</p>'}</details>`;
}

export function visorParejas(banco, semilla) {
  semilla = semilla?.toLowerCase();
  if (!/^[0-9a-f]{8}$/.test(semilla)) throw new Error('El código de orden debe tener ocho caracteres del 0 al 9 o de la a a la f.');
  const {casos, sha, fecha} = banco;
  const pares = parejas(casos, semilla);
  const ejes = new Map(banco.ejes.map(e => [e.id, e]));
  const grupos = decisionesMarcadas(pares, ejes);
  const enunciados = new Map(banco.enunciados.map(e => [e.id, e]));
  const temas = new Map(banco.temas.map(t => [t.id, t.nombre]));
  const situaciones = new Map(banco.situaciones?.map(s => [s.id, s.texto]));
  const nombres = p => h([...new Set(p.escenas.map(c => temas.get(c.temaId) ?? c.temaId))].join(' · '));
  const aviso = sha ? 'Borrador · ' + h(fecha) + ' · ' + h(sha.slice(0, 12)) : 'Datos de ejemplo inventados';
  const secciones = [...new Set(pares.map(p => p.eje))].map(id => `<section>
    <h2><small>${h(id)}</small>${h(ejes.get(id).nombre)}</h2>
    <ul role="list">${pares.filter(p => p.eje === id).map(p => `<li>
      <a id="indice-${h(p.id)}" href="#${h(p.id)}">
        <small>${h(p.escenas.map(c => c.id).join(' · '))}${p.comunes ? '' : ' · Dos versiones'}</small>${h(p.escenas[0].pregunta)}
        <span>${nombres(p)}</span></a></li>`).join('')}</ul></section>`);
  const fichas = pares.map((p, i) => {
    const ir = (par, texto) => par ? `<a href="#${h(par.id)}">${texto}</a>` : '';
    const volver = `<a href="#indice-${h(p.id)}">Índice</a>`;
    const grupo = grupos.vuelta.get(p) ?? '';
    return `<article class="par" id="${h(p.id)}" tabindex="-1" aria-labelledby="eje-${h(p.id)}">
      <nav>${volver}${grupo}<span>Pareja ${i+1} de ${pares.length}</span></nav>
      <h1 id="eje-${h(p.id)}">${h(ejes.get(p.eje).nombre)}</h1>
      <h2>${nombres(p)}</h2>${lectura(p, situaciones)}${interpretacion(p, ejes, enunciados)}
      ${grupo ? `<div class="enlaces-grupo">${grupo}</div>` : ''}
      <nav>${ir(pares[i-1], '← Anterior')}${volver}${ir(pares[i+1], 'Siguiente →')}</nav>
    </article>`;
  });
  const avisoIA = casos.some(c => c.procedencia.codificacion === 'ia')
    ? 'Incluye casos redactados con IA. La IA puede equivocarse.' : '';
  return `<!doctype html><html lang="es"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'sha256-${hash(css)}'; font-src data:; form-action 'none'; base-uri 'none'">
    <title>Revisión de casos · Entenderse</title><style>${css}</style></head>
    <body><header class="cabecera"><div class="barra limite"><a class="marca" href="#indice"><i aria-hidden="true"></i>Entenderse</a>
    <label class="tema">Tema<select id="tema"><option>Sistema</option><option value="claro">Claro</option><option value="oscuro">Oscuro</option></select></label></div></header>
    <main class="limite"><div class="aviso"><p class="codigo">${aviso}<br>Orden de las opciones · ${semilla}</p>
      <p>Solo para revisión. ${avisoIA}</p></div>
    ${fichas.join('')}
    <section id="indice" tabindex="-1" aria-labelledby="titulo"><h1 id="titulo">Dos escenas por pareja</h1>
      <p>Lee las dos escenas y comprueba después qué polo se asigna a cada opción. Este archivo no recoge respuestas.</p>
      <p>${casos.length} casos · ${casos.filter(c => c.expres).length} en el recorrido exprés</p>
      <p>En ${pares.filter(p => p.comunes).length} de ${pares.length} parejas, la pregunta, las opciones y sus valores coinciden. Se muestran una sola vez.</p>
      ${grupos.indice}${secciones.join('')}</section></main><template>${licencias}</template></body></html>`;
}
