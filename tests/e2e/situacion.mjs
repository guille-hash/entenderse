import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import casos from '../../data/ejemplo/casos.json' with {type: 'json'};
import { comprobarReflujo } from './accesibilidad.mjs';
import { guardarSesionDePrueba } from './registro.mjs';
import { leerSesion } from './tarjeta.mjs';

const carpeta = fileURLToPath(new URL('./capturas/X-207/', import.meta.url));
const caso = casos.casos.find(c => c.id === 'CA-002');
const noche = caso.variantes.find(v => v.situacionId === 'turnos-noche');
const ultima = caso.opciones.find(o => o.id === 'CA-002-d');
const opcionNoche = {...ultima, ...noche.opciones?.find(o => o.id === ultima.id)};

export async function probarSituacionGuardada(navegador, origen, tamano, tema, etapa) {
  const pagina = await navegador.newPage({
    viewport: tamano === 'movil' ? {width: 320, height: 740} : {width: 1366, height: 900},
    colorScheme: tema === 'claro' ? 'light' : 'dark', locale: 'es', reducedMotion: 'reduce',
  });
  try {
    await pagina.addInitScript(() => { Math.random = () => .75; });
    await pagina.goto(origen + '/#caso-2');
    const escena = pagina.locator('.escena');
    await expect(escena).toHaveText(caso.escena);
    const sesion = await leerSesion(pagina);
    sesion.registro.situaciones = [noche.situacionId];
    await guardarSesionDePrueba(pagina, sesion);
    await pagina.reload();
    const esperada = etapa === 'antes' ? ultima : opcionNoche;
    await expect(escena).toHaveText(etapa === 'antes' ? caso.escena : noche.escena);
    const opcion = pagina.locator(`[name="eleccion"][value="${ultima.id}"]`);
    await expect(opcion).toHaveAccessibleName([esperada.texto, esperada.razon, esperada.precio].join(' '));
    assert.deepEqual(await pagina.locator('.opcion input').evaluateAll(campos => campos.map(c => c.value)), sesion.orden[caso.id]);
    await comprobarReflujo(pagina);
    if (etapa) {
      await mkdir(carpeta, {recursive: true});
      await pagina.evaluate(() => document.fonts.ready);
      await pagina.screenshot({path: join(carpeta, [etapa, 'turno', tamano, tema].join('-') + '.jpg'),
        type: 'jpeg', quality: 87, fullPage: true, animations: 'disabled'});
    }
    if (etapa === 'antes') return;

    await pagina.context().setOffline(true);
    await opcion.check();
    await pagina.getByRole('button', {name: 'Ver mi mapa'}).click();
    await expect(pagina).toHaveURL(/#mapa$/);
    const guardada = await leerSesion(pagina);
    assert.equal(guardada.registro.respuestas[0].opcionId, ultima.id);
    await pagina.goto(origen + '/#pueblo-2');
    await expect(opcion).toBeChecked();
    await expect(escena).toHaveText(noche.escena);
    await pagina.getByRole('radio', {name: 'Lo diría de otra forma'}).check();
    const campo = pagina.getByRole('textbox');
    const parecida = pagina.getByRole('checkbox', {name: opcionNoche.texto, exact: true});
    await campo.fill('El mismo turno, con descansos.');
    await parecida.check();
    await campo.focus();
    guardada.registro.situaciones = ['turnos-dia'];
    await guardarSesionDePrueba(pagina, guardada);
    await pagina.evaluate(() => dispatchEvent(new Event('focus')));
    await expect(escena).toHaveText(caso.escena);
    await expect(campo).toBeFocused();
    await expect(campo).toHaveValue('El mismo turno, con descansos.');
    await expect(pagina.getByRole('checkbox', {name: ultima.texto, exact: true})).toBeChecked();
    await pagina.getByRole('button', {name: 'Continuar', exact: true}).click();
    await expect(pagina).toHaveURL(/#pueblo-3$/);
    const actual = (await leerSesion(pagina)).registro;
    assert.deepEqual(actual.situaciones, ['turnos-dia']);
    assert.equal(actual.respuestas.length, 1);
    assert.equal(actual.respuestas[0].casoId, caso.id);
    assert.deepEqual(actual.respuestas[0].parecidaA, [ultima.id]);
  } finally { await pagina.close(); }
}
