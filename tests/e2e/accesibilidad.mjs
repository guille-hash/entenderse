import assert from 'node:assert/strict';

export async function comprobarReflujo(pagina) {
  const {contenido, ventana, fuera} = await pagina.evaluate(async () => {
    await document.fonts.ready;
    const ventana = document.documentElement.clientWidth;
    const contenido = document.documentElement.scrollWidth;
    const fuera = contenido <= ventana + 1 ? [] : [...document.querySelectorAll('body *')]
      .filter(n => n.getBoundingClientRect().right > ventana + 1)
      .slice(0, 6).map(n => n.tagName + '.' + n.className);
    return {contenido, ventana, fuera};
  });
  assert.ok(contenido <= ventana + 1, `Desbordamiento en ${pagina.url()}: contenido ${contenido} px, ventana ${ventana} px (${fuera.join(', ')})`);
}

export async function comprobarAnchoSelector(control, contexto) {
  const [visible, necesario] = await control.evaluate(selector => {
    const ancho = selector.offsetWidth;
    const minimo = selector.style.minWidth;
    selector.style.minWidth = 'max-content';
    const natural = selector.offsetWidth;
    selector.style.minWidth = minimo;
    return [ancho, natural];
  });
  assert.ok(visible >= necesario, `${contexto} muestra ${visible} px y necesita ${necesario} px`);
}

export function relacionContraste(a, b) {
  function luminancia(color) {
    assert.ok(color, 'Falta un color para evaluar el contraste');
    const [r, g, b] = color.match(/[\d.]+/g).map(s => {
      const n = Number(s) / 255;
      return n <= .04045 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4;
    });
    return .2126 * r + .7152 * g + .0722 * b;
  }
  const [oscuro, claro] = [luminancia(a), luminancia(b)].sort((x, y) => x - y);
  return (claro + .05) / (oscuro + .05);
}
