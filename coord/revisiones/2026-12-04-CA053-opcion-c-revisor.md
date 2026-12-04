# Revisión independiente · opción c de CA-053 y CA-054 (C-202, 4-dic, 23 h)

Revisor: subagente de Claude que no había visto el trabajo. Leyó el diff de `content/casos/borrador/ola1-D09.json`, AF107 en `data/enunciados.json`, `fuentes/investigacion/2026-12-03-premisas-legales-rejilla-ola1.md` §13, los n.º 11 y 19 de `coord/revisiones/2026-12-03-opciones-D09-revisor.md`, `spec/metodo.md` y `CLAUDE.md`.

Cambio revisado: la c («Con impuesto solo donde el tren tarda un tiempo parecido») pasa a gravar todos los vuelos con ayudas al billete donde no hay tren, porque un impuesto al queroseno no puede variar por ruta (§13).

## Hallazgos

| # | Gravedad | Dónde | Hallazgo | Corrección | Estado |
| --- | --- | --- | --- | --- | --- |
| 1 | — | c | Posible con la norma vigente: «impuesto en todos» es la medida de la d, y las ayudas son gasto, no un tipo por ruta. Resuelve el n.º 11 y deja sin objeto el n.º 19 | — | — |
| 2 | — | c | Encaja como +1: acepta AF107 entero con una concesión al otro lado; la b es su reflejo. Sin solapes. La nota para C-209 es correcta | — | — |
| 3 | importante | CA-053 · riesgoSesgo | Decía que el impuesto se devenga «al repostar»; §13 dice a la salida de fábrica o depósito fiscal (art. 7.1.a) | Citar el art. 7.1.a | atendido |
| 4 | menor | CA-053 · riesgoSesgo | «No puede variar por ruta» afirma más que §13 («ninguna norma leída lo prevé») | Usar la fórmula de §13 | atendido |
| 5 | menor | CA-053 · riesgoSesgo | «La Directiva permite gravarlo» perdía su marca [no verificado en el DOUE en castellano] | Mantener la marca | atendido: la frase sale y remite a §13 (límite de 600 caracteres) |
| 6 | menor | c · precio | Más largo y abstracto que el de la b, y junta dos costes | «Aunque las ayudas salen de lo recaudado, y habrá más vuelos que sin ellas.» | atendido |
| 7 | importante | CA-054 · riesgoSesgo | La escena dice «sin tren rápido», no «sin tren»: la c no ayuda «justo» a este hombre | «puede alcanzar a este hombre, que no lo tiene rápido» | atendido |
| 8 | menor | CA-053 · riesgoSesgo | No recogía que la b sirve a la estudiante (compensación entre hermanos) | Añadirlo | atendido |
| 9 | menor | c · texto | «de quien no tiene tren» no deja claro si son personas o rutas | «ayudas al billete donde no hay tren», igual en los dos hermanos | atendido |

Simetría: mismo molde que la b («Con impuesto…, y…» frente a «Sin impuesto, pero…»); las dos preocupaciones (quien no tiene otra forma de viajar; contaminar y el tren) quedan repartidas por igual entre razones y precios. El empuje de las escenas queda cruzado: CA-053 hacia +2 con la b a favor de la protagonista, CA-054 hacia −2 con la c a favor del protagonista.

**Veredicto:** se puede fusionar con cambios menores (todos atendidos en el mismo commit).
