import assert from 'node:assert/strict';
import { expect } from '@playwright/test';
import { comprobarReflujo } from './accesibilidad.mjs';

const enlace = (pagina, nombre) => pagina.getByRole('link', {name:nombre, exact:true});
const boton = (pagina, nombre) => pagina.getByRole('button', {name:nombre, exact:true});
const opcion = (pagina, valor) => pagina.locator(`input[name="eleccion"][value="${valor}"]`);
const resumen = pagina => pagina.getByRole('region', {name:'Resumen en dos ejes'});

// Coordenadas continuas sobre los 200 × 120 del plano, incluidos los intervalos puntuales.
async function comprobarPlano(pagina, punto, margenX, margenY) {
  const seccion = resumen(pagina);
  await expect(seccion.getByText(/Este resumen comprime el perfil/)).toBeVisible();
  await expect(seccion.locator('.plano-continuo')).toBeVisible();
  for (const [clase, atributos, valores] of [
    ['.punto-plano', ['cx','cy'], punto],
    ['.margen-x', ['x1','x2','y1','y2'], [...margenX,punto[1],punto[1]]],
    ['.margen-y', ['y1','y2','x1','x2'], [...margenY,punto[0],punto[0]]],
  ]) {
    const medidas = await seccion.locator(clase).evaluate((n, attrs) => attrs.map(a => n.getAttribute(a)), atributos);
    for (const [i, valor] of medidas.entries()) {
      assert.ok(valor !== null && Math.abs(Number(valor) - valores[i]) < .00001, `${clase} ${atributos[i]}: ${valor} ≠ ${valores[i]}`);
    }
  }
}

export async function probarPlanoPersonal(pagina, activar, captura) {
  const panel = resumen(pagina);
  await expect(pagina.getByText(/respuestas suficientes en 1 de 4 ejes/)).toBeVisible();
  await expect(panel.getByText(/falta una posición en Sonido/)).toBeVisible();
  await expect(panel.locator('svg')).toHaveCount(0);
  await captura('parcial');
  await activar(enlace(pagina, 'Responder los casos de la plaza'));
  await expect(pagina.getByRole('heading', {level:1})).toHaveText('¿Qué responderías?');
  await captura('plaza-1');
  await activar(opcion(pagina, 'CA-004-b'));
  await activar(boton(pagina, 'Continuar'));
  await expect(pagina.getByRole('heading', {level:1})).toHaveText('¿Qué decidirías?');
  await captura('plaza-2');
  await activar(enlace(pagina, 'Entenderse'));
  await activar(enlace(pagina, 'Ver mi mapa'));
  await activar(enlace(pagina, 'Retomar los casos de la plaza'));
  await expect(pagina.getByText('Caso 2 de 2')).toBeVisible();
  await activar(opcion(pagina, 'CA-005-d'));
  await activar(boton(pagina, 'Ver mi mapa'));
  await comprobarPlano(pagina, [100,75], [0,200], [120,30]);
  await expect(pagina.getByText(/respuestas suficientes en 2 de 4 ejes/)).toBeVisible();
  await expect(panel.locator('figcaption')).toContainText(/Sonido.*Plazas con música.*Plazas tranquilas.*37,5\s*%/);
  await expect(pagina.locator('[data-eje="D02"] .marca-punto')).toHaveAttribute('cx','37.5%');
  await captura('personal');

  await activar(enlace(pagina, 'Revisar los casos de la plaza'));
  await expect(opcion(pagina,'CA-004-b')).toBeChecked();
  await activar(boton(pagina, 'Saltar'));
  await expect(opcion(pagina,'CA-005-d')).toBeChecked();
  await activar(boton(pagina, 'Saltar'));
  await expect(panel.getByText(/falta una posición en Sonido/)).toBeVisible();
  await expect(panel.locator('svg')).toHaveCount(0);
}

export async function probarPlanoEjemplo(pagina, captura) {
  const panel = resumen(pagina);
  await comprobarPlano(pagina, [100,70], [200/3,400/3], [90,50]);
  await expect(pagina.getByText(/respuestas suficientes en 3 de 4 ejes/)).toBeVisible();
  await expect(panel.locator('.polo-y')).toHaveText(['Plazas tranquilas','Plazas con música']);
  await expect(panel.locator('.polos span')).toHaveText(['Abrir temprano','Abrir tarde']);
  await expect(panel.locator('.sentidos dt')).toHaveText(['En horizontal, de izquierda a derecha', 'En vertical, de abajo arriba']);
  const figura = panel.getByRole('figure');
  await expect(figura).toHaveAccessibleName(/En horizontal, de izquierda a derecha\. El eje «Horarios» va de «Abrir temprano» a «Abrir tarde»\..*50\s*%/);
  await expect(figura).toHaveAccessibleName(/En vertical, de abajo arriba\. El eje «Sonido» va de «Plazas con música» a «Plazas tranquilas»\..*41,7\s*%.*25\s*%.*58,3\s*%/);
  await expect(pagina.locator('.uso-eje')).toHaveText([
    'Comparable con candidaturas','Comparable con candidaturas','Comparable con candidaturas','Solo para conocerte',
  ]);
  await expect(pagina.locator('[data-eje="D04"] .polos span')).toHaveText(['Pocas fiestas grandes','Muchas fiestas pequeñas']);
  await expect(panel.getByRole('link')).toHaveCount(0);
  assert.doesNotMatch(await pagina.getByRole('main').innerText(), /\b(ALFA|BETA|GAMMA|DELTA)\b|[+−-]2\b/);
  await captura('ejemplo');
  await pagina.locator('summary').focus();
  await pagina.keyboard.press('Enter');
  const fila = nombre => pagina.getByRole('row', {name:new RegExp(nombre)});
  await expect(fila('Horarios')).toContainText(/Comparable con candidaturas · 3 respuestas.*50\s*%.*33,3\s*%.*66,7\s*%/);
  await expect(fila('Sonido').getByRole('rowheader')).toContainText('Plazas con música / Plazas tranquilas');
  await expect(fila('Sonido').getByRole('cell')).toHaveText([/41,7\s*%/, /25\s*%.*58,3\s*%/]);
  await expect(fila('Fiestas')).toContainText(/Solo para conocerte · 0 respuestas · 1 duda.*Faltan respuestas/);
  await captura('tabla');
}

export async function probarExtremos(navegador, origen) {
  for (const [opcionId, azar, esquina, poloJardin, otroPolo] of [
    ['a',0,[0,0],'Jardín cuidado','Prado silvestre'], ['d',.99,[200,120],'Prado silvestre','Jardín cuidado'],
  ]) {
    const pagina = await navegador.newPage({viewport:{width:320,height:740}, reducedMotion:'reduce'});
    try {
      await pagina.addInitScript(valor => { Math.random = () => valor; }, azar);
      await pagina.goto(origen);
      await enlace(pagina,'Empezar').click();
      for (const [a,b] of [['CA-001','CA-002'],['CA-004','CA-005']]) {
        await opcion(pagina,a+'-'+opcionId).check();
        await boton(pagina,'Continuar').click();
        await opcion(pagina,b+'-'+opcionId).check();
        await boton(pagina,'Ver mi mapa').click();
        if (a === 'CA-001') await enlace(pagina,'Responder los casos de la plaza').click();
      }
      await expect(pagina.getByRole('heading',{level:1})).toHaveText('Tu mapa');
      await pagina.reload();
      await comprobarPlano(pagina, esquina, [esquina[0],esquina[0]], [esquina[1],esquina[1]]);
      await expect(pagina.locator('.tira-continua .extremo')).toHaveCount(2);
      await expect(pagina.locator('[data-eje="D03"] .polos span').first()).toHaveText(poloJardin);
      await comprobarReflujo(pagina);
      await enlace(pagina,'Volver a la portada').click();
      await enlace(pagina,'Ver un mapa de ejemplo').click();
      await expect(pagina.getByRole('heading',{level:1})).toHaveText('El mapa de una persona ficticia');
      const [minimo, maximo] = await pagina.evaluate(() => [0, 1].map(n => n.toLocaleString('es', {style: 'percent'})));
      await expect(pagina.locator('[data-eje="D03"] .polos > span')).toHaveText([poloJardin + ' (' + minimo + ')', otroPolo + ' (' + maximo + ')']);
    } finally { await pagina.close(); }
  }
}
