# Color de interacción y referencias de identidad

El foco de teclado y el fondo de los botones al pasar el puntero comparten dos grises en Una pregunta y Atlas de bolsillo. En tema claro, `#606060` mantiene al menos 5,09 a 1 sobre las cuatro superficies comprobadas. En tema oscuro, `#E8E8E8` mantiene al menos 10,37 a 1. La etiqueta del botón usa el color del papel.

## Muestra de color

Consulta del **1 de diciembre de 2026**. Se tomaron 20 tonos de 12 identidades de ámbito estatal, catalán, vasco, gallego y canario. Los manuales identifican colores corporativos. Las demás filas describen el color observado en la pieza enlazada. Las coaliciones y las formaciones que las integran pueden usar identidades distintas.

<!-- inicio de muestras -->
| Identidad | Tonos sRGB | Procedencia del valor |
| --- | --- | --- |
| PSOE | `#E20025` | Rojo básico. El manual da el triplete 226, 0, 37, que permite reconstruir los seis dígitos del hexadecimal. [Manual de identidad PSOE-CEF, pág. 6](https://psoedejaen.com/wp-content/uploads/2020/12/MANUAL-IDENTIDAD-CORPORATIVA-PSOE-2020.pdf#page=6) |
| Partido Popular | `#21599E` | Relleno de la versión corta del logotipo que enlaza su web. [SVG del PP](https://www.pp.es/storage/2022/08/logo-short.svg) |
| VOX | `#65B72E`, `#105839` | Verde vivo del icono del portal de apoderados y verde oscuro de las letras VOX en la portada del manual del 29-N. [Icono del portal](https://apoderados.voxespana.es/general/favicon/apple-icon-114x114.png) · [Manual, pág. 1](https://apoderados.voxespana.es/engine/files/pdf/manual-29n-2026.pdf#page=1) |
| Movimiento Sumar | `#E62156` | Tinta del logotipo de la asamblea de 2025 en la portada. [Reglamento de la asamblea, pág. 1](https://movimientosumar.es/wp-content/uploads/2025/01/Reglamento-Asamblea-2025-Movimiento-Sumar-2.pdf#page=1) |
| Podemos | `#9169F4`, `#FFCD70` | Fondo violeta y tinta amarilla de la portada del reglamento de círculos. [Reglamento, pág. 1](https://podemos.info/wp-content/uploads/2025/09/Reglamento-General-Funcionamiento-Circulos.pdf#page=1) |
| Frente Amplio | `#F03C00`, `#CAE776` | Rellenos bermellón y lima de los dos logotipos utilizados por la web del 29-N. [SVG bermellón](https://frenteamplio.info/img/logo-red.svg) · [SVG lima](https://frenteamplio.info/img/logo-green.svg) |
| Esquerra Republicana | `#F95838`, `#E1BFA1` | Naranja de la marca y beige del recuadro de portada. [Estatuts 2026, pág. 1](https://static.esquerra.cat/arxius/textosbasics/estatuts_2026.pdf#page=1) |
| Junts | `#00C3B2` | El manual especifica este turquesa para pantalla. [Manual bàsic d’identitat corporativa, pág. 21](https://junts.cat/wp-content/uploads/2026/07/Identita_Grafica.pdf#page=21) |
| EAJ-PNV | `#BE1823`, `#056D43` | Rojo y verde dominantes en las zonas opacas del logotipo. [PNG de la web de EAJ-PNV](https://www.eaj-pnv.eus/img/logotipo-eaj-pnv-2025-300.png) |
| EH Bildu | `#00BEA4` | Turquesa dominante del icono de la web. [PNG de EH Bildu](https://ehbildu.eus/favicon-192x192.png?v=2) |
| BNG | `#6AADE4`, `#CA005D` | El manual especifica los valores HTML del azul y el rubí. [Manual de identidade, pág. 13](https://www.bng.gal/media/bnggaliza/files/2017/05/31/uv_mic_bng.pdf#page=13) |
| Coalición Canaria | `#FF4E00`, `#FFDD00`, `#00ADE9` | Naranja, amarillo y azul dominantes en las zonas opacas del logotipo de cabecera. [PNG de Coalición Canaria](https://coalicioncanaria.org/wp-content/uploads/2025/10/logo_500px-2.png) |
<!-- fin de muestras -->

En los SVG se leyó el relleno sólido. En los PNG se contaron los píxeles opacos de cada zona de color, descartando los bordes suavizados. En las tres portadas con perfil sRGB se leyeron los rellenos y se verificó la imagen renderizada. Para el logotipo oscuro de VOX se leyó el color predominante del interior de sus letras. Cada muestra conserva la precisión de su fuente.

## Distancia de los acentos

Se midió la distancia euclídea ΔEOK en Oklab, con la luminosidad en escala 0–1. Un número menor indica mayor proximidad entre dos muestras aisladas. Proponemos que el panel examine todo acento situado a menos de **0,10** de un tono cromático de la tabla. Ese valor es una decisión de diseño provisional. El contraste de lectura se calcula por separado con la luminancia relativa sRGB. [Definición de ΔEOK, W3C](https://www.w3.org/TR/css-color-4/#color-difference-OK) · [Conversión sRGB–Oklab](https://bottosson.github.io/posts/oklab/) · [Cálculo del contraste, W3C](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

| Color de las maquetas | Muestra más próxima | ΔEOK |
| --- | --- | ---: |
| `#4A5441` · Pregunta, claro | VOX, verde oscuro `#105839` | 0,063 |
| `#D4DBC9` · Pregunta, oscuro | Esquerra Republicana, beige `#E1BFA1` | 0,074 |
| `#414C4E` · Atlas, claro | VOX, verde oscuro `#105839` | 0,078 |
| `#CBD8D7` · Atlas, oscuro | Esquerra Republicana, beige `#E1BFA1` | 0,080 |

### Escala de grises y elección

La columna de contraste muestra el mínimo entre papel y superficie de ambas direcciones en el tema indicado. Los valores se compararon con los 20 tonos antes de redondear.

| Tema | Gris probado | ΔEOK mínimo | Contraste mínimo |
| --- | --- | ---: | ---: |
| Claro | `#303030` | 0,132 | 10,69 a 1 |
| Claro | `#404040` | 0,094 | 8,40 a 1 |
| Claro | **`#606060`** | **0,110** | **5,09 a 1** |
| Claro | `#666666` | 0,115 | 4,65 a 1 |
| Oscuro | `#A4A4A4` | 0,106 | 5,10 a 1 |
| Oscuro | `#D0D0D0` | 0,064 | 8,24 a 1 |
| Oscuro | `#E0E0E0` | 0,098 | 9,62 a 1 |
| Oscuro | **`#E8E8E8`** | **0,119** | **10,37 a 1** |

En claro, `#606060` se distingue de la tinta oscura del botón y supera 4,5 a 1 en las cuatro superficies. Su tono cromático más próximo es el verde de EAJ-PNV. En oscuro, `#E8E8E8` da margen para ver el contorno incluso sobre la superficie más clara de ese tema. Su referencia cromática más próxima es el beige de Esquerra Republicana.

| Tema y acento | Papel de Pregunta | Superficie de Pregunta | Papel de Atlas | Superficie de Atlas |
| --- | --- | --- | --- | --- |
| Claro · `#606060` | `#FAFAF6` · 6,01 | `#E9EADF` · 5,18 | `#F5F5F2` · 5,76 | `#E5E8E5` · 5,09 |
| Oscuro · `#E8E8E8` | `#181917` · 14,40 | `#30342C` · 10,37 | `#181A1B` · 14,25 | `#282C2D` · 11,52 |

El límite de 0,10 se refiere a los tonos cromáticos de esta muestra. El blanco, el negro y los grises auxiliares aparecen en muchas marcas. Por ejemplo, `#E8E8E8` queda a **0,069** del blanco puro y `#606060` a **0,207** del gris de apoyo `#9D9D9C` del manual del PSOE. Estos colores compartidos se pueden usar para una función repetida e igual en todas las opciones. La distancia por sí sola no predice qué asociación reconocerá una persona al ver la pantalla.

**Revisión pendiente del panel plural.** Mostrar la tarjeta y el mapa en los dos temas y preguntar, antes de revelar los nombres de las referencias, si el color sugiere alguna formación y en qué elemento. Cuando haya materiales electorales nuevos o el panel detecte una asociación territorial ausente, se amplía la lista y se vuelven a calcular los mínimos.

### Reproducir la comparación

Este fragmento de JavaScript lee los valores de la tabla anterior desde la raíz del proyecto y calcula la distancia de cada acento a cada muestra. La última columna de la tabla de grises usa `(L_mayor + 0.05) / (L_menor + 0.05)` con las superficies indicadas arriba.

```js
const fs = require('node:fs');
const documento = fs.readFileSync('design/sistema/referencia-color.md', 'utf8');
const tabla = documento.split('<!-- inicio de muestras -->')[1].split('<!-- fin de muestras -->')[0];
const muestras = Array.from(tabla.matchAll(/#[0-9A-F]{6}\b/g), ([hex]) => hex);
const acentos = ['#4A5441', '#D4DBC9', '#414C4E', '#CBD8D7', '#606060', '#E8E8E8'];

function oklab(hex) {
  const [r, g, b] = hex.slice(1).match(/../g).map(par => {
    const n = parseInt(par, 16) / 255;
    return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  });
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
  ];
}

for (const acento of acentos) {
  const a = oklab(acento);
  const distancias = muestras.map(color => {
    const b = oklab(color);
    return { color, distancia: Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) };
  });
  console.log(acento);
  console.table(distancias.sort((x, y) => x.distancia - y.distancia));
}
```
