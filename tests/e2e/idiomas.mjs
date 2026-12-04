import assert from 'node:assert/strict';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { build, preview } from 'vite';
import interfaz from '../../content/textos/interfaz.json' with {type: 'json'};
import { prepararRotulos } from '../../app/rotulos.ts';
import { leerTextosRecorrido } from '../../app/textos-recorrido.ts';
import textosComparacion from '../../content/textos/comparacion.json' with {type: 'json'};
import { comprobarAnchoSelector, comprobarReflujo } from './accesibilidad.mjs';
import { comprobarLecturaPng, comprobarTarjetaTxt } from './compartir.mjs';
import { prepararInformeFirme } from './respaldo.mjs';

const capturas = fileURLToPath(new URL('./capturas/X-109/', import.meta.url));
const rotulos = prepararRotulos(interfaz.textos);

export async function capturarApariencia(navegador, origen, etapa) {
  const carpeta = fileURLToPath(new URL('./capturas/X-224/', import.meta.url));
  await mkdir(carpeta, {recursive: true});
  for (const [tamano, width, height] of [['movil', 320, 740], ['escritorio', 1366, 900]]) {
    for (const [tema, colorScheme] of [['claro', 'light'], ['oscuro', 'dark']]) {
      const pagina = await navegador.newPage({viewport: {width, height}, colorScheme, locale: 'es', reducedMotion: 'reduce'});
      try {
        await pagina.goto(origen);
        await expect(pagina.locator('#tema')).toBeVisible();
        await pagina.evaluate(() => document.fonts.ready);
        await comprobarReflujo(pagina);
        await pagina.screenshot({path: join(carpeta, [etapa, tamano, tema].join('-') + '.jpg'), type: 'jpeg', quality: 87});
      } finally { await pagina.close(); }
    }
  }
}

export async function capturarAvisos(navegador, origen, etapa, campo = 'texto') {
  const enCasillas = campo === 'parecidas';
  const carpeta = fileURLToPath(new URL(enCasillas ? './capturas/X-115/' : './capturas/X-113/', import.meta.url));
  await mkdir(carpeta, {recursive: true});
  for (const [tamano, width, height] of [['movil', 320, 740], ['escritorio', 1366, 900]]) {
    for (const [tema, colorScheme] of [['claro', 'light'], ['oscuro', 'dark']]) {
      const pagina = await navegador.newPage({viewport: {width, height}, colorScheme, locale: 'es', reducedMotion: 'reduce'});
      try {
        await pagina.addInitScript(() => { Math.random = () => .75; });
        await pagina.goto(origen + '/#caso-1');
        await pagina.locator('input[value="libre"]').check();
        if (enCasillas) await pagina.getByRole('textbox').fill('Una tarde de prueba.');
        await pagina.getByRole('button', {name: 'Continuar'}).click();
        if (enCasillas) {
          const casillas = pagina.getByRole('checkbox');
          await expect(casillas.first()).toBeFocused();
          await pagina.keyboard.press('Tab');
          await expect(casillas.nth(1)).toBeFocused();
          if (tamano === 'movil' && tema === 'claro') {
            const sesion = await pagina.context().newCDPSession(pagina);
            const {nodes} = await sesion.send('Accessibility.getFullAXTree');
            const lecturas = nodes.filter(n => n.role.value === 'checkbox').map(n => ({
              opcion: n.name.value, descripcion: n.description?.value ?? '',
            }));
            assert.equal(lecturas.length, await casillas.count());
            await writeFile(join(carpeta, etapa + '-descripciones.json'), JSON.stringify(lecturas, null, 2) + '\n');
          }
        } else {
          await expect(pagina.getByRole('textbox')).toBeFocused();
        }
        await comprobarReflujo(pagina);
        await pagina.evaluate(() => document.fonts.ready);
        await pagina.locator(enCasillas ? '.parecidas' : '.palabras').evaluate(n => n.scrollIntoView({block: 'start'}));
        await pagina.screenshot({path: join(carpeta, [etapa, tamano, tema].join('-') + '.jpg'),
          type: 'jpeg', quality: 87, animations: 'disabled'});
      } finally { await pagina.close(); }
    }
  }
}

// Alarga las palabras un 30 % del total y conserva los huecos que rellena la aplicación.
function alargar(texto) {
  const partes = texto.split(/(\{\w+\}|\p{L}+)/u);
  const palabras = partes.flatMap((parte, i) => /^\p{L}+$/u.test(parte) ? [i] : []);
  if (!palabras.length) return texto;
  for (let i = 0; i < Math.ceil(texto.length * .3); i++) {
    const indice = palabras[i % palabras.length];
    partes[indice] += partes[indice].at(-1);
  }
  return partes.join('');
}

export async function comprobarPorcentajes(navegador, origen, etapa) {
  if (etapa) await mkdir(capturas, {recursive: true});
  for (const [tamano, width, height] of [['movil', 320, 740], ['escritorio', 1366, 900]]) {
    for (const [tema, colorScheme] of [['claro', 'light'], ['oscuro', 'dark']]) {
      const pagina = await navegador.newPage({viewport: {width, height}, colorScheme, locale: 'eu', reducedMotion: 'reduce'});
      try {
        await pagina.addInitScript(() => { Math.random = () => .75; });
        await pagina.goto(origen + '/?lang=eu#ejemplo');
        await pagina.locator('summary').click();
        const fila = pagina.getByRole('row', {name: /Sonido/});
        const idiomas = [rotulos.posicion, rotulos.margenTabla].map(ficha =>
          etapa === 'antes' ? ['eu'] : ficha.eu ? ['eu', 'es'] : ['es']);
        const [punto, minimo, maximo] = await pagina.evaluate(([posicion, margen]) => {
          const formato = locales => new Intl.NumberFormat(locales, {style: 'percent', maximumFractionDigits: 1});
          return [formato(posicion).format(5 / 12), ...[.25, 7 / 12].map(formato(margen).format)].map(s => s.replace(/\s+/g, ' '));
        }, idiomas);
        await expect(fila.getByRole('cell').first()).toHaveAccessibleName(punto);
        await expect(fila.getByRole('cell').last()).toHaveAccessibleName(minimo + ' – ' + maximo);
        await comprobarReflujo(pagina);
        if (etapa) {
          if (tamano === 'movil') await pagina.locator('summary').evaluate(n => window.scrollTo(0, window.scrollY + n.getBoundingClientRect().top - 12));
          else await fila.evaluate(n => n.scrollIntoView({block: 'center'}));
          await pagina.screenshot({path: join(capturas, [etapa, tamano, tema].join('-') + '.jpg'),
            type: 'jpeg', quality: 87, animations: 'disabled'});
        }
        if (etapa === 'despues') {
          for (const [ruta, selector] of [
            ['inicio', '.apertura'], ['caso-1', '.opcion input[value="CA-001-a"]'], ['caso-2', '.opcion input[value="CA-002-a"]'],
            ['plaza-1', '.opcion input[value="CA-004-a"]'], ['plaza-2', '.opcion input[value="CA-005-a"]'], ['mapa', '.plano-vacio'],
          ]) {
            await pagina.goto(origen + '/?lang=eu#' + ruta);
            await expect(pagina.locator(selector)).toBeVisible();
            await comprobarReflujo(pagina);
            await pagina.screenshot({path: join(capturas, [ruta, tamano, tema].join('-') + '.jpg'),
              type: 'jpeg', quality: 85, fullPage: true, animations: 'disabled'});
          }
        }
      } finally { await pagina.close(); }
    }
  }
}

async function probarCopia(navegador, origen, catalogo) {
  const viewport = {width: 320, height: 740};
  const estatica = await navegador.newPage({viewport, javaScriptEnabled: false});
  try {
    await estatica.goto(origen + '/?lang=eu');
    await expect(estatica.locator('html')).toHaveAttribute('lang', 'es');
    await expect(estatica).toHaveTitle(catalogo.tituloPagina.es);
    await expect(estatica.locator('h1')).toHaveText(catalogo.tituloPagina.es);
    await expect(estatica.getByRole('link', {name: catalogo.saltarContenido.es, exact: true})).toHaveCount(1);
    await expect(estatica.locator('main p')).toHaveText(catalogo.sinJs.es);
    await expect(estatica.locator('meta[name="description"]')).toHaveAttribute('content', catalogo.entrada.es);
    await expect(estatica.locator('meta[property="og:title"]')).toHaveAttribute('content', catalogo.tituloPagina.es);
    await expect(estatica.locator('meta[property="og:url"]')).toHaveAttribute('content', 'https://pueblo.example/');
    await expect(estatica.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://pueblo.example/vista-previa.png');
    await comprobarReflujo(estatica);
  } finally { await estatica.close(); }

  const pagina = await navegador.newPage({viewport, locale: 'en-GB', reducedMotion: 'reduce'});
  const meta = pagina.locator('meta[name="description"]');
  try {
    await pagina.goto(origen + '/?lang=eu');
    await expect(pagina.getByRole('banner').getByText('Datos de ejemplo: nada de esto es real.')).toBeVisible();
    await expect(pagina.locator('.salto [lang="eu"]')).toHaveText(catalogo.saltarContenido.eu);
    await expect(pagina.locator('.entradilla [lang="eu"]')).toBeVisible();
    await pagina.locator('.guia-inicio summary').click();
    await expect(pagina.locator('.guia-inicio p').first()).toContainText(catalogo.entrada.eu);
    await expect(pagina.locator('#largo [lang="eu"]')).toContainText('9');
    await expect(meta).toHaveAttribute('content', catalogo.entrada.eu);
    await expect(meta).toHaveAttribute('lang', 'eu');
    await expect(pagina.locator('#tema option:checked')).toHaveText(catalogo.sistema.eu);
    await comprobarReflujo(pagina);
    await comprobarAnchoSelector(pagina.locator('#tema'), 'Apariencia con texto largo');
    await comprobarAnchoSelector(pagina.locator('#idioma'), 'Idioma con texto largo');
    await pagina.getByRole('link', {name: 'Hasi'}).click();
    await pagina.locator('input[value="libre"]').check();
    const texto = pagina.getByRole('textbox');
    const casillas = pagina.getByRole('checkbox');
    const invalidas = pagina.locator('[name="parecida"][aria-invalid="true"]');
    const continuar = pagina.getByRole('button', {name: catalogo.continuar.eu, exact: true});
    assert.equal(await texto.evaluate(n => n.validationMessage), catalogo.faltaTexto.eu);
    const limite = await texto.evaluate(n => n.maxLength.toLocaleString(['eu', 'es']));
    const ayuda = catalogo.limiteTexto.eu.replace('{limite}', limite);
    await expect(texto).toHaveAccessibleDescription(ayuda);
    assert.deepEqual(await casillas.evaluateAll(nodos => nodos.map(n => n.closest('[lang]').lang)), ['es', 'es', 'es', 'es']);
    assert.equal(await texto.evaluate(n => n.closest('[lang]').lang), 'es');
    await expect(pagina.locator('#error-texto')).toBeHidden();
    await expect(pagina.locator('#error-parecida')).toBeHidden();
    await expect(invalidas).toHaveCount(0);
    await continuar.focus();
    await pagina.keyboard.press('Enter');
    await expect(texto).toBeFocused();
    await expect(texto).toHaveAccessibleDescription(ayuda + ' ' + catalogo.faltaTexto.eu);
    await expect(texto).toHaveAttribute('aria-invalid', 'true');
    await expect(pagina.locator('#error-texto [lang="eu"]')).toHaveText(catalogo.faltaTexto.eu);
    await expect(pagina.locator('#error-parecida [lang="eu"]')).toHaveText(catalogo.faltaParecida.eu);
    await texto.fill('Una tarde de prueba.');
    await expect(texto).toHaveAccessibleDescription(ayuda);
    await expect(texto).not.toHaveAttribute('aria-invalid', 'true');
    await expect(pagina.locator('#error-texto')).toBeHidden();
    await continuar.click();
    await expect(casillas.first()).toBeFocused();
    await expect(invalidas).toHaveCount(4);
    await pagina.locator('input[value="no-claro"]').check();
    await expect(invalidas).toHaveCount(0);
    await pagina.locator('input[value="libre"]').check();
    await expect(pagina.locator('#error-parecida')).toBeHidden();
    for (const casilla of await casillas.all()) await expect(casilla).toHaveAccessibleDescription('');
    await continuar.click();
    for (const [indice, casilla] of (await casillas.all()).entries()) {
      if (indice > 0) await pagina.keyboard.press('Tab');
      await expect(casilla).toBeFocused();
      await expect(casilla).toHaveAccessibleDescription(catalogo.faltaParecida.eu);
      await expect(casilla).toHaveAttribute('aria-invalid', 'true');
    }
    await pagina.keyboard.press('Space');
    await expect(pagina.locator('#error-parecida')).toBeHidden();
    await expect(invalidas).toHaveCount(0);
    for (const casilla of await casillas.all()) await expect(casilla).toHaveAccessibleDescription('');
    await comprobarReflujo(pagina);
    await pagina.locator('#idioma').selectOption('gl');
    await expect(pagina.locator('#idioma')).toBeFocused();
    await expect(texto).toHaveValue('Una tarde de prueba.');
    await expect(pagina.locator('#limite-texto > span')).toHaveAttribute('lang', 'es');
    await expect(meta).toHaveAttribute('lang', 'es');
    await expect(meta).toHaveAttribute('content', catalogo.entrada.es);
    await pagina.locator('#idioma').selectOption('eu');
    await pagina.getByRole('button', {name: catalogo.continuar.eu, exact: true}).click();
    await expect(pagina.locator('#titulo')).toHaveText('¿Qué turno pedirías para el equipo?');
    await comprobarReflujo(pagina);
    await pagina.locator('#saltar').click();
    await expect(pagina.locator('#titulo')).toHaveText(catalogo.perfil.eu);
    await expect(pagina.locator('[data-eje="D01"] .eje-cab > span')).toHaveText(catalogo.respuesta.eu.replace('{n}', '1'));
    await expect(pagina.locator('.plano-vacio > [lang="eu"] [lang="es"]')).toHaveText(['Horarios', 'Sonido']);
    await comprobarReflujo(pagina);
    await pagina.locator('a[href="#plaza-1"]').click();
    await expect(pagina.locator('#titulo')).toHaveText('¿Qué responderías?');
    await comprobarReflujo(pagina);
    await pagina.locator('#saltar').click();
    await expect(pagina.locator('#titulo')).toHaveText('¿Qué decidirías?');
    await comprobarReflujo(pagina);
    await pagina.goto(origen + '/?lang=eu#ejemplo');
    await pagina.locator('summary').click();
    await expect(pagina.locator('[data-eje="D01"] .eje-cab > span')).toContainText(catalogo.respuestas.eu.replace('{n}', '3'));
    await pagina.locator('a[href="#glosario-margen"]').click();
    const definicion = pagina.locator('#def-margen span');
    await expect(definicion).toHaveAttribute('lang', 'eu');
    await expect(definicion).toContainText('<b> &');
    await expect(pagina.locator('dialog #def-caso span')).toHaveAttribute('lang', 'es');
    await expect(pagina.locator('dialog summary').first().locator('span')).toHaveAttribute('lang', 'es');
    await comprobarReflujo(pagina);
    await pagina.keyboard.press('Escape');
    await expect(pagina.locator('html')).toHaveAttribute('lang', 'eu');
    await expect(pagina.locator('title')).toHaveAttribute('lang', 'eu');
    await expect(pagina).toHaveTitle(catalogo.perfilEjemplo.eu + ' · ' + catalogo.marca.eu);
    await expect(pagina.locator('[data-eje="D02"] .polos > [lang="eu"] > [lang="es"]')).toHaveText(['Plazas con música', 'Plazas tranquilas']);
    const celdas = pagina.getByRole('row', {name: /Sonido/}).getByRole('cell');
    const [punto, margen] = await pagina.evaluate(() => {
      const formato = lang => new Intl.NumberFormat([lang, 'es'], {style: 'percent', maximumFractionDigits: 1});
      return [formato('eu').format(5 / 12), [.25, 7 / 12].map(formato('es').format).join(' – ')];
    });
    await expect(celdas.first().locator(':scope > [lang="eu"]')).toHaveText(punto);
    await expect(celdas.last().locator(':scope > [lang="es"]')).toHaveText(margen);
    await expect(pagina.locator('figcaption > [lang="eu"]').last()).toContainText(punto);
    await expect(pagina.locator('figcaption > [lang="eu"]').last().getByText('Sonido', {exact: true})).toHaveAttribute('lang', 'es');
    await comprobarReflujo(pagina);
    await pagina.locator('a[href="#ejemplo-D01"]').click();
    await pagina.locator('#abrir-desglose').press('Space');
    await expect(pagina.locator('#abrir-desglose span')).toHaveAttribute('lang', 'es');
    await expect(pagina.locator('.desglose-eje td span').first()).toHaveAttribute('lang', 'eu');
    const filas = pagina.getByRole('rowheader');
    await expect(filas.nth(0)).toContainText('biblioteca del barrio');
    await expect(filas.nth(2)).toContainText('ayuntamiento');
    await expect(filas.nth(1).locator('small')).toHaveCount(0);
    await comprobarReflujo(pagina);
    await pagina.goto(origen + '/?lang=eu#comparacion-ejemplo');
    const primera = pagina.locator('.propuesta').first();
    await expect(primera.locator('h2 [lang="eu"]')).toHaveText('D < & >');
    const esperado = await pagina.evaluate(() => new Intl.NumberFormat('eu', {style: 'percent'}).format(.67));
    await expect(primera.locator('p > [lang="eu"] data').first()).toHaveText(esperado);
    // Falta «unidad.ejes» en el catálogo parcial. La frase de cobertura completa se lee en castellano.
    await expect(primera.locator('p > [lang="es"]').last()).toContainText('Comparada en 9 casos');
    await expect(primera.locator('li [lang="eu"] [lang="es"]').first()).toHaveText('Biblioteca');
    const sinPorcentaje = pagina.locator('.propuesta').last();
    await expect(sinPorcentaje.locator('li [lang="eu"]').first()).toContainText('kasu');
    await expect(sinPorcentaje).toContainText('Ejes con ese mínimo: 0 de 3.');
    await comprobarReflujo(pagina);
    await primera.locator('button').click();
    await primera.locator('.fuentes-propuesta > summary').press('Enter');
    await primera.locator('[data-eje-fuentes=D01] summary').press('Enter');
    const procedencia = catalogo.codificadaPersona.eu + ' · ' + catalogo.corregidaPosicion.eu;
    await expect(primera.locator('details li').first().locator('small').last()).toHaveText(procedencia);
    await pagina.locator('#idioma').selectOption('es');
    await expect(pagina.locator('#idioma')).toBeFocused();
    await expect(primera.locator('details li').first()).toBeVisible();
    await expect(primera.locator('details li').first().locator('small').last()).not.toHaveText(procedencia);
    await pagina.locator('#idioma').selectOption('eu');
    await expect(primera.locator('details li').first().locator('small').last()).toHaveText(procedencia);
    await primera.locator('details > a').click();
    await expect(pagina.locator('h1 [lang="eu"] [lang="es"]')).toHaveText('Lista Beta');
    await expect(pagina).toHaveTitle('Fuentes · Entenderse');
    await expect(pagina.locator('head title')).toHaveAttribute('lang', 'es');
    await expect(pagina.locator('.evidencia').first().locator('small').last()).toHaveText(procedencia);
    await pagina.locator('#elegir-fuente').press('Enter');
    await pagina.locator('.preguntas-ficha details summary').first().press('Enter');
    await pagina.locator('[data-fuente-caso=CA-001]').press('Enter');
    await expect(pagina.locator('.evidencia').first().locator('[lang=eu] [lang=es]')).toHaveText('Abrir tarde');
    await pagina.locator('#idioma').selectOption('es');
    await expect(pagina.locator('#idioma')).toBeFocused();
    await expect(pagina.locator('#pregunta-fuente')).toHaveText('¿Qué horario propondrías?');
    await expect(pagina.locator('.evidencia')).toHaveCount(2);
    await comprobarReflujo(pagina);
    await pagina.goto(origen + '/?lang=eu#tarjeta-ejemplo');
    await expect(pagina.locator('#guardar-postal')).toHaveText(catalogo.guardarImagen.eu);
    const escala = await pagina.evaluate(() => [0, 1].map(new Intl.NumberFormat(['eu', 'es'], {style: 'percent'}).format));
    await expect(pagina.locator('.postal .polos').first().locator('dd > [lang="eu"]')).toHaveText(escala);
    await expect(pagina.locator('.puentes-postal li').first()).toContainText('Biblioteca, en 1 caso.');
    await comprobarReflujo(pagina);
    await comprobarLecturaPng(pagina);
    const txt = await comprobarTarjetaTxt(pagina);
    for (const extremo of escala) assert.ok(txt.includes('(' + extremo + ')'));
  } finally { await pagina.close(); }
}

export async function probarCatalogoParcial(navegador) {
  const cabecera = ['interfaz.titulo-pagina', 'interfaz.entrada', 'interfaz.sin-js', 'interfaz.saltar-contenido'];
  const sinTraduccion = ['interfaz.margen-tabla', 'interfaz.vertical', 'interfaz.tus-palabras'];
  const textos = interfaz.textos.map(({id, tipo, es}) => {
    if (cabecera.includes(id)) es = alargar(es) + ' «A & B» < 5 "ejemplos" $&';
    const ficha = {id, tipo, es};
    if (!sinTraduccion.includes(id)) ficha.eu = es.split(' | ').map(alargar).join(' | ');
    // Un compuesto de prueba más ancho que el PNG debe conservar todas sus letras a tamaño de lectura.
    if (id === 'interfaz.origen-postal') ficha.eu = 'A' + 'bcde'.repeat(12) + ' · {fecha}';
    return ficha;
  });
  const raiz = fileURLToPath(new URL('../../', import.meta.url));
  const copia = await mkdtemp(join(raiz, '.prueba-idiomas-'));
  assert.equal(dirname(copia), dirname(join(raiz, 'app')));
  let servidor;
  try {
    for (const ruta of ['app/index.html', 'app/vite.config.mjs', 'app/rotulos.ts', 'app/textos-recorrido.ts', 'app/public', 'app/src',
      'core/src', 'data/ejemplo', 'data/schemas/contrato.ts', 'design/sistema', 'design/direcciones/fuentes']) {
      await cp(join(raiz, ruta), join(copia, ruta), {recursive: true});
    }
    // Horarios empieza con un nombre largo y Jardines acaba con otro.
    const rutaEjes = join(copia, 'data', 'ejemplo', 'ejes.json');
    const ejes = JSON.parse(await readFile(rutaEjes, 'utf8'));
    const horarios = ejes.ejes.find(eje => eje.id === 'D01');
    horarios.polos.menos2.etiqueta = 'Abrir todas las mañanas desde muy temprano';
    const jardines = ejes.ejes.find(eje => eje.id === 'D03');
    jardines.orientacion = 'invertida';
    jardines.polos.menos2.etiqueta = 'Cuidar el césped y las flores de los jardines del pueblo';
    await writeFile(rutaEjes, JSON.stringify(ejes));
    const rutaCasos = join(copia, 'data', 'ejemplo', 'casos.json');
    const casos = JSON.parse(await readFile(rutaCasos, 'utf8'));
    const casoTurno = casos.casos.find(c => c.id === 'CA-002');
    const variante = casoTurno.variantes.find(v => v.situacionId === 'turnos-noche');
    variante.pregunta = '¿Qué turno pedirías desde este horario?';
    variante.opciones = [{id: 'CA-002-d', texto: 'Abrir de noche y descansar entre semana.'}];
    // Las dos respuestas del ejemplo llevan el mismo rótulo en escenas diferentes.
    casos.casos[2].opciones[2].texto = casos.casos[0].opciones[1].texto;
    await writeFile(rutaCasos, JSON.stringify(casos));
    const rutaPosiciones = join(copia, 'data', 'ejemplo', 'posiciones.json');
    const posiciones = JSON.parse(await readFile(rutaPosiciones, 'utf8'));
    const primeraFuente = posiciones.posiciones.find(p => p.candidaturaId === 'BETA' && p.enunciadoId === 'EN001');
    primeraFuente.procedencia.codificacion = 'humana';
    delete primeraFuente.procedencia.modelos;
    primeraFuente.procedencia.validacion.estado = 'corregida';
    await writeFile(rutaPosiciones, JSON.stringify(posiciones));
    const carpetaTextos = join(copia, 'content', 'textos');
    await mkdir(carpetaTextos, {recursive: true});
    await writeFile(join(carpetaTextos, 'interfaz.json'), JSON.stringify({...interfaz, textos}));
    const nota = 'NOTA_DE_TRADUCCION_DE_PRUEBA';
    const recorrido = leerTextosRecorrido().map(t => t.id === 'situacion.titulo' ? {...t, eu: 'Zure egoera', contexto: nota}
      : t.id === 'informe.respaldo' ? {...t, eu: 'Zertan oinarritzen da?'}
      : t.id === 'glosario.margen' ? {...t, eu: alargar(t.es) + ' <b> &'}
      : /^(llegada|vacio|ficha)\./.test(t.id) ? {...t, eu: alargar(t.es)} : t);
    for (const nombre of ['recorrido', 'informe', 'glosario']) {
      const archivo = id => id.startsWith('glosario.') ? 'glosario' : id.startsWith('informe.') ? 'informe' : 'recorrido';
      const fichas = recorrido.filter(t => archivo(t.id) === nombre);
      await writeFile(join(carpetaTextos, nombre + '.json'), JSON.stringify({...interfaz, textos: fichas}));
    }
    const configFile = join(copia, 'app', 'vite.config.mjs');
    const traducciones = { 'comparacion.propuesta': '{letra} < & >', 'comparacion.coincidencia': '{valor} ({desde} – {hasta})',
      'comparacion.cobertura': '{casos} / {ejes} / {minimoCasos}', 'comparacion.tema': '{tema}, {valor} ({casos})',
      'comparacion.tema-sin-porcentaje': '{tema} / {casos}',
      'unidad.caso': 'kasu', 'unidad.casos': 'kasu' };
    const parciales = textosComparacion.textos.map(f => ({...f, eu: traducciones[f.id], contexto: nota}));
    const rutaTextos = join(carpetaTextos, 'comparacion.json');
    await writeFile(rutaTextos, JSON.stringify({...textosComparacion, textos: parciales}));
    const urlAnterior = process.env.ENTENDERSE_URL_VISTA_PREVIA;
    try {
      process.env.ENTENDERSE_URL_VISTA_PREVIA = 'https://pueblo.example/ruta/?lang=eu#ficha-D';
      const {output} = await build({configFile, logLevel: 'error'});
      assert.ok(output.some(o => o.type === 'chunk' && o.code.includes('Zure egoera')));
      assert.ok(!output.some(o => o.type === 'chunk' && o.code.includes(nota)));
    } finally {
      if (urlAnterior === undefined) delete process.env.ENTENDERSE_URL_VISTA_PREVIA;
      else process.env.ENTENDERSE_URL_VISTA_PREVIA = urlAnterior;
    }
    servidor = await preview({configFile, preview: {host: '127.0.0.1', port: 0}});
    const origen = 'http://127.0.0.1:' + servidor.httpServer.address().port;
    const catalogo = prepararRotulos(textos);
    await probarCopia(navegador, origen, catalogo);
    const contexto = await navegador.newContext({locale: 'es'});
    try {
      const turno = await contexto.newPage();
      const tarjeta = await contexto.newPage();
      await tarjeta.goto(origen + '/#caso-2');
      await expect(tarjeta.locator('h1')).toHaveText(casoTurno.pregunta);
      await expect(tarjeta).toHaveTitle('Caso 2 de 2 · Entenderse');
      await turno.goto(origen + '/?lang=eu#situacion');
      await expect(turno.locator('h1 [lang="eu"]')).toHaveText('Zure egoera');
      await turno.getByRole('radio', {name: 'Trabajo de noche'}).check();
      await turno.getByRole('button', {name: 'Seguir con los casos'}).click();
      await expect(tarjeta.locator('h1')).toHaveText(variante.pregunta);
      await expect(tarjeta).toHaveTitle('Caso 2 de 2 · Entenderse');
      await expect(tarjeta.locator('[data-lectura="opcion-CA-002-d"] strong')).toHaveText(variante.opciones[0].texto);
      await tarjeta.locator('[name="eleccion"][value="libre"]').check();
      await expect(tarjeta.getByRole('checkbox', {name: variante.opciones[0].texto})).toBeVisible();
      await tarjeta.reload();
      await expect(tarjeta.locator('h1')).toHaveText(variante.pregunta);
      await expect(tarjeta.locator('head title')).toHaveAttribute('lang', 'eu');
      const pasoEu = catalogo.paso.eu.replace('{actual}', '2').replace('{total}', '2');
      await expect(tarjeta).toHaveTitle(pasoEu + ' · ' + catalogo.marca.eu);
      await expect(tarjeta.locator('meta[property="og:title"]')).toHaveAttribute('content', textos.find(t => t.id === 'interfaz.titulo-pagina').es);
      await prepararInformeFirme(tarjeta);
      await tarjeta.goto(origen + '/?lang=eu#informe');
      const base = tarjeta.locator('[data-lectura="respaldo-D01"]');
      await expect(base).toHaveAttribute('lang', 'eu');
      await expect(base.locator('summary')).toContainText('Zertan oinarritzen da?');
      await expect(base.locator('#eje-respaldo-D01')).toHaveAttribute('lang', 'es');
      await base.locator('summary').press('Enter');
      await expect(base.getByRole('rowheader').first()).toHaveAttribute('lang', 'es');
      await tarjeta.selectOption('#idioma', 'gl');
      await expect(base).toHaveAttribute('lang', 'es');
    } finally { await contexto.close(); }
  } finally {
    await servidor?.close();
    await rm(copia, {recursive: true, force: true});
  }
}
