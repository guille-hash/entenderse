Revisión de Codex · C-208 · commit 2c635cb5d689ac31d0755070066d6e861045af04

La garantía del turno explica el guardado local y su inclusión en la copia que descarga la persona. La frase separada para el informe indica ahora que tampoco se envía la situación al pedirlo. Coincide con «Qué no sale nunca» del consentimiento de beta. La cuestión 6 del documento de contradicciones sigue reservada a Guille para cualquier ampliación futura. [Hallazgo anterior](https://github.com/guille-hash/entenderse/pull/61#issuecomment-7365256028)

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Importante, resuelto | `content/textos/recorrido.json:76` | La frase ya respeta el consentimiento | Leerla junto a `legal/beta/consentimiento-ia.md:64`. Con IA apagada basta la clave anterior, `situacion.garantias` | Usar cada frase en su estado |

El resto del cambio desde la revisión anterior incorpora la integración del #62. Se mantienen los resultados sobre pesos, descifrado y traducciones. Pasaron 192 pruebas en la punta exacta. La CI pasó en Ubuntu y Windows al primer intento. [CI del commit](https://github.com/guille-hash/entenderse/actions/runs/47018196720)

VEREDICTO: se puede fusionar
