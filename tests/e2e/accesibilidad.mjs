import assert from 'node:assert/strict';

export async function comprobarReflujo(pagina) {
  const {contenido, ventana} = await pagina.evaluate(() => ({
    contenido: document.documentElement.scrollWidth,
    ventana: document.documentElement.clientWidth,
  }));
  assert.ok(contenido <= ventana + 1, `Desbordamiento en ${pagina.url()} a ${ventana} px`);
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
