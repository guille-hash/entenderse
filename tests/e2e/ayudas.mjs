import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from '@playwright/test';
import { comprobarReflujo } from './accesibilidad.mjs';
import { leerSesion } from './tarjeta.mjs';

const carpeta = fileURLToPath(new URL('./capturas/X-215/', import.meta.url));

export async function probarAyudas(navegador, origen, etapa) {
  if (etapa) await mkdir(carpeta, {recursive: true});
  for (const [tamano, width, height] of [['movil', 320, 740], ['escritorio', 1366, 900]]) {
    for (const [tema, colorScheme] of [['claro', 'light'], ['oscuro', 'dark']]) {
      const pagina = await navegador.newPage({viewport: {width, height}, colorScheme, locale: 'es', reducedMotion: 'reduce'});
      const capturar = async (nombre, selector) => {
        await comprobarReflujo(pagina);
        if (!etapa) return;
        await pagina.locator(selector).evaluate(nodo => window.scrollTo(0, window.scrollY + nodo.getBoundingClientRect().top - 24));
        await pagina.screenshot({path: join(carpeta, [etapa, nombre, tamano, tema].join('-') + '.jpg'),
          type: 'jpeg', quality: 87, animations: 'disabled'});
      };
      try {
        await pagina.addInitScript(() => { Math.random = () => .75; });
        await pagina.goto(origen + '/#caso-1');
        const ayuda = pagina.getByText(/^Hasta 1[.\s]?000 caracteres\.$/);
        await expect(ayuda).toBeHidden();
        await pagina.getByRole('radio', {name: 'Lo diría de otra forma'}).check();
        const campo = pagina.getByRole('textbox', {name: 'Tu respuesta, en tus palabras', exact: true});
        if (etapa === 'antes') {
          await expect(campo).toHaveAccessibleDescription('');
        } else {
          await expect(ayuda).toBeVisible();
          await expect(campo).toHaveAccessibleDescription(await ayuda.innerText());
        }
        await campo.fill('Abriría dos tardes entre semana.');
        await capturar('tarjeta', '.alternativas');
        await campo.fill('');
        const texto = 'a'.repeat(999) + 'z';
        await pagina.keyboard.insertText(texto + 'b'.repeat(200));
        await expect(campo).toHaveValue(texto);
        await pagina.getByRole('checkbox').first().check();
        await pagina.getByRole('button', {name: 'Continuar', exact: true}).click();
        await expect(pagina.getByRole('heading', {level: 1})).toHaveText('¿Qué turno pedirías para el equipo?');
        assert.equal((await leerSesion(pagina)).registro.respuestas[0].texto, texto);

        await pagina.goto(origen + '/#ejemplo');
        const sonido = pagina.getByRole('listitem').filter({has: pagina.getByRole('heading', {name: 'Sonido'})});
        await expect(sonido).toBeVisible();
        await expect(pagina.getByRole('table')).toBeHidden();
        const lectura = (await sonido.ariaSnapshot()).replace(/\s+/g, ' ');
        assert.match(lectura, /Posición.*41,7\s*%.*Margen.*25\s*%.*58,3\s*%/);
        if (etapa === 'antes') {
          assert.doesNotMatch(lectura, /100\s*%/);
        } else {
          assert.match(lectura, /Plazas con música \(0\s*%\).*Plazas tranquilas \(100\s*%\).*Posición/);
          const fiestas = pagina.getByRole('listitem').filter({has: pagina.getByRole('heading', {name: 'Fiestas'})});
          const sinPosicion = await fiestas.ariaSnapshot();
          assert.match(sinPosicion, /Faltan respuestas/);
          assert.doesNotMatch(sinPosicion, /%/);
        }
        await capturar('mapa', '.perfil');
      } finally { await pagina.close(); }
    }
  }
}
