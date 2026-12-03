import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';

const carpeta = fileURLToPath(new URL('./capturas/X-210/', import.meta.url));
const punto = pagina => pagina.locator('[data-eje="D01"] circle');
const eleccion = (pagina, opcion) => pagina.locator('input[name="eleccion"][value="' + opcion + '"]');

async function responder(pagina, opcion, boton) {
  await eleccion(pagina, opcion).check();
  await pagina.getByRole('button', { name: boton, exact: true }).click();
}

async function prepararMapa(origen, editora, lectora) {
  await editora.goto(origen + '/#caso-1');
  await responder(editora, 'CA-001-a', 'Continuar');
  await responder(editora, 'CA-002-a', 'Ver mi mapa');
  await expect(punto(editora)).toHaveAttribute('cx', '0%');
  await lectora.goto(origen + '/#mapa');
  await expect(punto(lectora)).toHaveAttribute('cx', '0%');
}

async function cambiarHorario(editora) {
  await editora.getByRole('link', { name: 'Volver a los casos de la biblioteca' }).click();
  await responder(editora, 'CA-001-d', 'Continuar');
  await expect(editora.getByRole('heading', { level: 1 })).toHaveText('¿Qué turno pedirías para el equipo?');
}

export async function probarMapaEntrePestanas(navegador, origen) {
  const contexto = await navegador.newContext({ locale: 'es', reducedMotion: 'reduce' });
  try {
    const portada = await contexto.newPage();
    const editora = await contexto.newPage();
    const lectora = await contexto.newPage();
    const borrador = await contexto.newPage();
    await portada.goto(origen);
    await portada.getByRole('link', { name: 'Empezar' }).focus();
    await editora.goto(origen + '/#caso-1');
    await lectora.goto(origen + '/#mapa');
    await lectora.locator('summary').click();
    await borrador.goto(origen + '/#caso-1');
    await borrador.getByRole('radio', { name: 'Lo diría de otra forma' }).check();
    const texto = borrador.getByRole('textbox');
    await texto.fill('Abrir una tarde cada semana.');
    await borrador.getByRole('checkbox').first().check();
    await texto.focus();
    await texto.evaluate(campo => campo.setSelectionRange(6, 9));

    await lectora.evaluate(() => {
      window.avisosDePrueba = [];
      const canal = new BroadcastChannel('entenderse-ejemplo');
      canal.onmessage = evento => window.avisosDePrueba.push(evento.data);
    });
    const peticiones = [];
    contexto.on('request', peticion => {
      if (peticion.url() !== origen + '/marca.svg' || peticion.method() !== 'GET') peticiones.push(peticion.url());
    });
    await contexto.setOffline(true);
    await responder(editora, 'CA-001-a', 'Continuar');
    await expect(portada.getByRole('link', { name: /^Seguir por el caso 2 Biblioteca/ })).toBeFocused();
    await expect(portada.getByRole('link', { name: /^Seguir por el caso 2 Pueblo/ })).toHaveAttribute('href', '#pueblo-2');
    await responder(editora, 'CA-002-a', 'Ver mi mapa');
    const verMapa = portada.getByRole('link', { name: 'Ver mi mapa', exact: true });
    await expect(verMapa).toBeFocused();
    await expect(punto(lectora)).toHaveAttribute('cx', '0%');
    await cambiarHorario(editora);
    await expect(punto(lectora)).toHaveAttribute('cx', '50%');
    const fila = lectora.getByRole('row', { name: /Horarios/ });
    await expect(fila.getByRole('cell').first()).toHaveAccessibleName(/^50\s*%$/);
    await expect(fila.getByRole('cell').last()).toHaveAccessibleName(/^0\s*% – 100\s*%$/);
    await expect(lectora.locator('summary')).toBeFocused();
    await expect(texto).toBeFocused();
    await expect(texto).toHaveValue('Abrir una tarde cada semana.');
    await expect(borrador.getByRole('checkbox', { checked: true })).toHaveCount(1);
    assert.deepEqual(await texto.evaluate(campo => [campo.selectionStart, campo.selectionEnd]), [6, 9]);

    // Una tarjeta aún sin editar sí debe reflejar la opción que acaba de confirmarse.
    await verMapa.click();
    await portada.getByRole('link', { name: 'Volver a los casos de la biblioteca' }).click();
    await expect(eleccion(portada, 'CA-001-d')).toBeChecked();
    await responder(borrador, 'CA-001-b', 'Continuar');
    await expect(borrador.locator('#aviso-cambio')).toBeFocused();
    await expect(eleccion(borrador, 'CA-001-b')).toBeChecked();
    await expect(eleccion(portada, 'CA-001-d')).toBeChecked();
    await borrador.getByRole('button', { name: 'Continuar', exact: true }).click();
    await expect(eleccion(portada, 'CA-001-b')).toBeChecked();
    await expect(borrador.getByRole('heading', { level: 1 })).toHaveText('¿Qué turno pedirías para el equipo?');
    await editora.getByRole('button', { name: 'Ver mi mapa' }).click();
    await editora.getByRole('link', { name: 'Responder los casos de la plaza' }).click();
    await responder(editora, 'CA-004-a', 'Continuar');
    await expect(lectora.getByRole('link', { name: 'Retomar los casos de la plaza' })).toHaveAttribute('href', '#plaza-2');
    await responder(editora, 'CA-005-d', 'Ver mi mapa');
    await expect(lectora.locator('.punto-plano')).toBeVisible();
    await expect(lectora.getByText('Las líneas que cruzan el punto', { exact: false })).toBeVisible();
    await expect(lectora.getByRole('link', { name: 'Revisar los casos de la plaza' })).toHaveAttribute('href', '#plaza-1');
    await expect(lectora.locator('summary')).toBeFocused();
    await expect.poll(() => lectora.evaluate(() => window.avisosDePrueba)).toEqual(Array(8).fill(null));
    assert.deepEqual(peticiones, []);
  } finally { await contexto.close(); }
}

export async function probarVueltaSinCanal(navegador, origen) {
  const contexto = await navegador.newContext({ locale: 'es' });
  try {
    await contexto.addInitScript(() => Object.defineProperty(window, 'BroadcastChannel', { get() {
      throw new DOMException('Canal desactivado', 'SecurityError');
    } }));
    const editora = await contexto.newPage();
    const lectora = await contexto.newPage();
    await prepararMapa(origen, editora, lectora);
    await cambiarHorario(editora);
    await lectora.evaluate(() => window.dispatchEvent(new Event('focus')));
    await expect(punto(lectora)).toHaveAttribute('cx', '50%');

    await lectora.getByRole('link', { name: 'Volver a los casos de la biblioteca' }).click();
    await responder(editora, 'CA-002-d', 'Ver mi mapa');
    await expect(punto(editora)).toHaveAttribute('cx', '100%');
    await lectora.goBack();
    await expect(punto(lectora)).toHaveAttribute('cx', '100%');

    await lectora.getByRole('link', { name: 'Volver a los casos de la biblioteca' }).click();
    await expect(eleccion(lectora, 'CA-001-d')).toBeChecked();
    await editora.getByRole('link', { name: 'Volver a los casos de la biblioteca' }).click();
    await responder(editora, 'CA-001-a', 'Continuar');
    await expect(editora.getByRole('heading', { level: 1 })).toHaveText('¿Qué turno pedirías para el equipo?');
    await expect(eleccion(lectora, 'CA-001-d')).toBeChecked();
    const continuar = lectora.getByRole('button', { name: 'Continuar', exact: true });
    await continuar.click();
    await expect(lectora.getByText('La respuesta guardada ha cambiado.', { exact: false })).toBeFocused();
    await expect(eleccion(lectora, 'CA-001-a')).toBeChecked();
    await continuar.click();
    await expect(lectora.getByRole('heading', { level: 1 })).toHaveText('¿Qué turno pedirías para el equipo?');
    await lectora.getByRole('button', { name: 'Ver mi mapa' }).click();
    await expect(punto(lectora)).toHaveAttribute('cx', '50%');

    // Dos cambios sucesivos de la misma respuesta requieren revisar el borrador frente a cada uno.
    await lectora.getByRole('link', { name: 'Volver a los casos de la biblioteca' }).click();
    await eleccion(lectora, 'CA-001-b').check();
    const volver = editora.getByRole('link', { name: 'Volver al caso anterior' });
    const aviso = lectora.locator('#aviso-cambio');
    for (const opcion of ['CA-001-c', 'CA-001-d']) {
      await volver.click();
      await responder(editora, opcion, 'Continuar');
      await expect(volver).toBeVisible();
      await continuar.click();
      await expect(aviso).toBeFocused();
      await expect(eleccion(lectora, 'CA-001-b')).toBeChecked();
    }
    await continuar.click();
    await expect(lectora.getByRole('heading', { level: 1 })).toHaveText('¿Qué turno pedirías para el equipo?');
  } finally { await contexto.close(); }
}

export async function capturarMapaEntrePestanas(navegador, origen, etapa = 'despues') {
  await mkdir(carpeta, { recursive: true });
  for (const [tamano, width, height] of [['movil', 360, 800], ['escritorio', 1366, 900]]) {
    for (const [tema, colorScheme] of [['claro', 'light'], ['oscuro', 'dark']]) {
      const contexto = await navegador.newContext({ viewport: { width, height }, colorScheme, reducedMotion: 'reduce', locale: 'es' });
      try {
        // Misma orientación de los demás ejes para poder comparar las dos imágenes.
        await contexto.addInitScript(() => { Math.random = () => .75; });
        const editora = await contexto.newPage();
        const lectora = await contexto.newPage();
        await prepararMapa(origen, editora, lectora);
        await cambiarHorario(editora);
        await lectora.bringToFront();
        const esperado = etapa === 'antes' ? '0%' : '50%';
        await expect(punto(lectora)).toHaveAttribute('cx', esperado);
        await lectora.evaluate(() => document.fonts.ready);
        await lectora.locator('.apertura-mapa').evaluate(nodo => nodo.scrollIntoView());
        await lectora.screenshot({ path: join(carpeta, [etapa, tamano, tema].join('-') + '.jpg'),
          animations: 'disabled', type: 'jpeg', quality: 87 });
        if (etapa === 'antes') {
          await lectora.reload();
          await expect(punto(lectora)).toHaveAttribute('cx', '50%');
        }
        console.log(tamano + ' ' + tema + ' · Horarios en la pestaña abierta ' + esperado);
      } finally { await contexto.close(); }
    }
  }
}
