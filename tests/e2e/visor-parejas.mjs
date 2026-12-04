import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { decisionesDe } from '../../core/src/index.ts';
import { comprobarIntegridad } from '../../data/schemas/integridad.ts';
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

function listaOpciones(c) {
  return `<ul class="lista-opciones" role="list">${c.opciones.map(o =>
    `<li><strong>${h(o.texto)}</strong><p>${h(o.razon)} ${h(o.precio)}</p></li>`).join('')}</ul>`;
}

function opciones(c) {
  return `<h3>${h(c.pregunta)}</h3>${listaOpciones(c)}`;
}

// El motor decide cómo agrupar. Aquí solo separamos las parejas que se pueden leer
// en una versión de los grupos en los que hay que contrastar varias.
function compararDecisiones(pares, ejes, claves) {
  const porClave = new Map();
  const vuelta = new Map();
  for (const par of pares) for (const caso of par.escenas) {
    const clave = claves.get(caso.id);
    if (!porClave.has(clave)) porClave.set(clave, []);
    porClave.get(clave).push({par, caso});
  }
  const grupos = [...porClave.values()].filter(g => g.length > 1);
  if (!grupos.length) return {indice:'', vuelta};
  const iguales = g => g.length === 2 && g[0].par === g[1].par && g[0].par.comunes;
  const versiones = grupos.filter(g => !iguales(g));
  const comunes = grupos.filter(iguales);
  const enlace = (grupo, par, numero, texto) => {
    const id = 'grupo-' + h(grupo.find(x => x.par === par).caso.id);
    const volver = `<a class="volver-grupo${iguales(grupo) ? ' igual' : ''}" href="#${id}">Volver al grupo ${numero}</a>`;
    vuelta.set(par, (vuelta.get(par) ?? '') + volver);
    return `<a id="${id}" href="#${h(par.id)}">${texto}</a>`;
  };
  const filas = versiones.map((grupo, i) => {
    const preguntas = grupo.map(({caso}) =>
      `<p><small>${h(caso.id)}</small>${h(caso.pregunta)}</p>`).join('');
    const enlaces = [...new Set(grupo.map(x => x.par))].map(par =>
      enlace(grupo, par, i+1, 'Leer ' + h(par.escenas.map(c => c.id).join(' y ')))).join('');
    return `<div class="grupo">
      <h3><small>Grupo ${i+1}</small>${h(ejes.get(grupo[0].par.eje).nombre)}</h3>
      <div class="dos">${preguntas}</div><div class="enlaces-grupo">${enlaces}</div>
    </div>`;
  });
  const tarjetas = comunes.map((grupo, i) => {
    const {par, caso} = grupo[0];
    const numero = versiones.length + i + 1;
    const ids = h(par.escenas.map(c => c.id).join(' · '));
    const texto = `<small>Grupo ${numero} · ${ids}</small>${h(caso.pregunta)}<span>${h(ejes.get(par.eje).nombre)}</span>`;
    return `<li>${enlace(grupo, par, numero, texto)}</li>`;
  });
  const cantidad = n => n === 1 ? '1 grupo' : n + ' grupos';
  const indice = `<details id="decisiones">
    <summary>Comparar preguntas · ${cantidad(grupos.length)}</summary>
    <p>Al valorar si una inclinación es firme, el informe cuenta una sola vez cada decisión repetida. El mapa conserva cada respuesta.</p>
    ${filas.length && tarjetas.length ? '<a class="atajo" href="#leer-iguales">Ir a «Una versión»</a>' : ''}
    ${filas.length ? `<h2>Varias versiones · ${cantidad(filas.length)}</h2>
      <p>¿Piden decidir lo mismo? Abre las escenas para comparar las opciones.</p>${filas.join('')}` : ''}
    ${tarjetas.length ? `<h2>Una versión · ${cantidad(tarjetas.length)}</h2>
      <p>En cada pareja coinciden la pregunta, las opciones y sus valores. Abre las escenas para ver qué cambia.</p>
      <details id="iguales"${filas.length ? '' : ' open'}>
      <summary id="leer-iguales">Preguntas de una versión</summary>
      <ul role="list">${tarjetas.join('')}</ul></details>` : ''}
    </details>`;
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

// Reutiliza el sorteo de cada pareja y la decisión del banco completo, incluso si
// la marca está en un hermano que queda fuera del exprés. No simula respuestas.
function revisarExpres(pares, claves, ejes, situaciones, enunciados, semilla) {
  const escenas = pares.flatMap(p => p.escenas).filter(c => c.expres);
  if (!escenas.length) return {fichas:'', indice:''};
  const enlaces = [], fichas = [];
  for (const id of new Set(pares.map(p => p.eje))) {
    const eje = ejes.get(id);
    const casos = escenas.filter(c => c.ejeId === id);
    const n = new Set(casos.map(c => claves.get(c.id))).size;
    const cuenta = casos.length + ' casos · ' + (n === 1 ? '1 decisión' : n + ' decisiones');
    const destino = 'expres-' + h(id);
    enlaces.push(`<li><a href="#${destino}" id="leer-${destino}">
      <small>${h(id)}</small><b>${h(eje.nombre)}</b><span>${cuenta}</span></a></li>`);
    // El orden de las etiquetas depende de la semilla y de sus textos, nunca del signo.
    const etiquetas = [eje.polos.menos2.etiqueta, eje.polos.mas2.etiqueta].sort();
    if (createHash('sha256').update(semilla + id).digest()[0] % 2) etiquetas.reverse();
    const volver = `<a href="#leer-${destino}">Volver al exprés</a>`;
    const preguntas = casos.map(c => `<details class="pregunta-expres" data-procedencia="${h(c.procedencia.codificacion)}">
      <summary><small>${h(c.id)}</small> ${h(c.pregunta)}</summary>
      <p class="escena">${h(c.escena)}</p>${listaOpciones(c)}${variantes(c, situaciones)}
      ${interpretacion({escenas:[c]}, ejes, enunciados)}</details>`).join('');
    fichas.push(`<article class="par eje-expres" id="${destino}" tabindex="-1" aria-labelledby="titulo-${destino}">
      <nav>${volver}<small>${h(id)} · Exprés</small></nav>
      <h1 id="titulo-${destino}">${h(eje.nombre)}</h1>
      <p>${h(eje.definicion)}</p>
      <h2>Polos del mapa</h2>
      <ul class="polos-expres" role="list">${etiquetas.map(t => `<li>${h(t)}</li>`).join('')}</ul>
      <h2>${cuenta}</h2>
      <p>¿Describen los polos lo que se decide aquí? Abre cada pregunta para leer las opciones.</p>
      ${n < casos.length ? '<p>Al valorar la firmeza, el informe cuenta una sola vez cada decisión repetida.</p>' : ''}
      <div class="dos">${preguntas}</div><nav>${volver}</nav>
    </article>`);
  }
  return {fichas:fichas.join(''), indice:`<details id="expres"><summary>Revisar el exprés por eje</summary>
    <p>Cada caso aparece en su eje principal. El recuento de decisiones sigue la regla del informe.</p>
    <ul role="list">${enlaces.join('')}</ul></details>`};
}

export function visorParejas(banco, semilla) {
  semilla = semilla?.toLowerCase();
  if (!/^[0-9a-f]{8}$/.test(semilla)) throw new Error('El código de orden debe tener ocho caracteres del 0 al 9 o de la a a la f.');
  const {casos, sha, fecha} = banco;
  const pares = parejas(casos, semilla);
  const ejes = new Map(banco.ejes.map(e => [e.id, e]));
  const problemas = comprobarIntegridad({casos: {casos}});
  if (problemas.length) throw new Error(problemas.join('\n'));
  const claves = decisionesDe(casos);
  const grupos = compararDecisiones(pares, ejes, claves);
  const enunciados = new Map(banco.enunciados.map(e => [e.id, e]));
  const temas = new Map(banco.temas.map(t => [t.id, t.nombre]));
  const situaciones = new Map(banco.situaciones?.map(s => [s.id, s.texto]));
  const expres = revisarExpres(pares, claves, ejes, situaciones, enunciados, semilla);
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
    ${fichas.join('')}${expres.fichas}
    <section id="indice" tabindex="-1" aria-labelledby="titulo"><h1 id="titulo">Dos escenas por pareja</h1>
      <p>Lee las dos escenas y comprueba después qué polo se asigna a cada opción. Este archivo no recoge respuestas.</p>
      <p>${casos.length} casos · ${casos.filter(c => c.expres).length} en el recorrido exprés</p>
      <p>En ${pares.filter(p => p.comunes).length} de ${pares.length} parejas, la pregunta, las opciones y sus valores coinciden. Se muestran una sola vez.</p>
      ${expres.indice}${grupos.indice}${secciones.join('')}</section></main><template>${licencias}</template></body></html>`;
}
