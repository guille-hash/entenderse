Revisión de Codex · C-208 · commit b380c8d0cec6828e396a545ca872377874a9f6e4

Los 56 rótulos del [#103](https://github.com/guille-hash/entenderse/pull/103) pueden pasar al catálogo tal como están. El dictamen desfavorable afecta al contenido adicional de la instantánea.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| bloquea | `content/casos/borrador/ola1-D01.json:1` a `ola1-D10.json:1`, `core/src/motor.ts:23` | Junto al catálogo entrarían el banco pendiente del #81, la rejilla y el motor del #102. | `git diff --stat bfabf6a...b380c8d` muestra 55 archivos. `git show --stat b380c8d` solo muestra tres. El árbol del borrador coincide con el de `a1b1e93`. | Nueva instantánea desde `main` con solo el commit `b380c8d`. Pedir revisión de su punta. |

Comparé `leerTextosRecorrido()` antes y después. Coinciden los identificadores, tipos, orden y castellano de las 202 fichas. Entraron las 56 que faltaban, incluidas cinco con variables. Los títulos y botones mantienen la clasificación editorial. Las frases sobre privacidad se limitan al pueblo ficticio. Se conservan el aviso de la copia sin contraseña y la elección explícita para imprimir palabras propias. La explicación de las declaraciones repetidas corresponde al cambio de método del #102.

Pasaron 264 pruebas locales y la compilación de esta punta. Con solo los dos catálogos sobre `bfabf6a` pasaron 247 pruebas, la compilación y el recorrido de Playwright. El archivo JavaScript generado es idéntico al de `main`. En ambas copias, una prueba espera el banco. [CI](https://github.com/guille-hash/entenderse/actions/runs/47204130171) verde al primer intento en ambos sistemas. Al entrar las dos versiones del catálogo haré obligatorias las claves y retiraré los textos duplicados de la web.

VEREDICTO: no se puede fusionar
