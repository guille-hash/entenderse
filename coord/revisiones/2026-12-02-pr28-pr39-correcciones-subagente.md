# Revisión independiente · PR #28 y #39 · commit 4ae7fce

Fecha: 2-dic-2026 · Revisor: subagente independiente de Claude · Base: `fae3d87` · Commits: `6961c3a` (C-118) y `4ae7fce` (C-119).

## Qué se ha hecho

- Leídas las dos revisiones de Codex (comentarios 7352797513 y 7352799260) y los dos diffs.
- `npm run check` en `4ae7fce`: tipos, límites, `app:check` y 129 pruebas en 11 archivos. **Pasa.**
- `npm run migrar-29n -- --comprobar` con el paquete privado: «data/ coincide con la migración del 29-N». **Pasa.**
- Ataque a C-118 con el paquete real, en una copia temporal fuera del repo (borrada al terminar), sin imprimir textos: 19 revisiones privadas. Control: la revisión íntegra pasa. Cambiar una supresión por cada palabra suelta de la expresión aprobada, o por palabras del mismo campo público: 16 paradas por «no coincide con el aprobado» y 2 por «ya no contiene el texto». Ninguna pasa. Cero escrituras.
- Cotejo de C-119 contra el XML del BOE-A-2026-23103 (descargado fuera del repo): todas las cabeceras `centro_redonda`, sigla entre paréntesis pasada por `buscar(sigla, 'boton', …)`.

## C-118 (6961c3a): huella del campo resultante

- Resuelve el hallazgo. La aprobación fija los lugares (no se pueden añadir ni quitar) y la huella del texto final de cada uno. `aplicarRevision` solo toca el campo de su lugar. Con el paquete fijado por su huella, la salida queda determinada: una revisión distinta que cambie algún campo aprobado da otra huella y para antes de escribir, también con `--comprobar`.
- Lugares con espacios: `leerAprobada` exige tres partes y `comprobarRevision` trata cualquier otro lugar como «sin aprobar». No hay colisión posible.
- La aprobación pública no revela nada nuevo: los lugares y el sha256 son de campos que ya están en `data/`. La prueba de `tests/datos/contrato.test.ts` lo comprueba sin el paquete.
- Las pruebas prueban lo que dicen: sustitución por otra palabra, recorte de una expresión de varias palabras, `--comprobar`, la escritura con la huella aprobada y que los errores no lleven textos.

## C-119 (4ae7fce): siglas oficiales

- Resuelve el hallazgo. De las cabeceras proclamadas de las candidaturas de TV-215 en adelante, todas las siglas dan aviso como botón, salvo «29», como se dice. Las 12 grafías del cotejo de Codex dan aviso, y además «SA UNIÓ».
- Las siglas sin aviso que quedan (I.P.A.L., JL, F8, UC, J.U.E.X., C-DEM) son de candidaturas que el BOE marca como «No proclamada» en todas sus apariciones. Es coherente con §8.3.
- Alcances: «todo» para CNV, RRB, D.R.G y P. Alantre; «principal» para FIA (fía), LIB (lib.), VLC, A.H.I. (ahí), 3e, SY y Sa Unió. Es coherente con la regla y con PUEDE, MUNDO+JUSTO, FO, FV, PH e IE.
- No vetar «29» es razonable. Vetarlo pararía fechas como «29 de noviembre», incluso solo en botones y títulos. El nombre ya está vetado (TV-267), y la decisión está documentada y probada.
- Neutralidad: las once entradas nuevas siguen el mismo molde (fuente, fecha, nota y `candidaturas: []`), con la misma regla para todas. Hay una excepción, en la tabla.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Menor | `content/terminos-vetados.md` §8.3 (nueva viñeta de la cifra «29») y `content/terminos-vetados.json:511` (nota de TV-028) | La sigla «FA» (Frente Amplio, proclamada en muchas provincias) no da aviso ni como botón. La nota de TV-028 la excluye porque «fa» es palabra corriente en catalán. En la 0.2.1, otros choques con palabras pasan a «principal» («FIA», «Sa Unió») y solo «29» queda fuera, con una decisión explícita en §8.3 y su prueba. «FA» queda fuera sin figurar en esa regla. La exclusión es defendible, porque «fa» es muy frecuente en los botones y títulos en catalán, pero no se trata igual que las demás. | `buscar('FA', 'boton', 'x', lista.terminos)` devuelve `[]`. | Documentar en §8.3, junto a «29», que «FA» no se veta y por qué, y añadirla a la prueba de la cifra. Si no, darle alcance «principal», como «FIA» o «Sa Unió». |
| Menor | `content/terminos-vetados.md` §8.3, viñeta «sigla de tres o más letras» | La viñeta pone como ejemplos «3e» (dos caracteres) y «Sa Unió» (no es una sigla de letras). La clasificación es imprecisa, aunque el alcance resultante es el correcto. | Leer la viñeta. | Pasar «3e» y «Sa Unió» a una viñeta propia («sigla que es una palabra o un ordinal») o decir «sigla de tres o más caracteres o con palabras». |
| Menor | `tests/contenido/vetados.test.ts`, en la prueba nueva | El uso corriente que se prueba para «3e» («Queda en 3e posición.») no es castellano natural, así que demuestra poco. | Leer la prueba. | Usar un caso real del uso corriente (un ordinal en catalán o en francés en el texto `ca`) o quitarlo. |

No hay hallazgos que bloqueen. Ninguno de los tres afecta a la privacidad ni a la generación de `data/`.

VEREDICTO: se puede fusionar
