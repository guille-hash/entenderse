# Revisión independiente · C-208 parte 4 · `content/textos/informe.json`

Revisor: subagente independiente de Claude que no escribió los textos, 3-dic-2026. Material: los 56 textos del borrador; contraste con `spec/producto-v2.md` §4 a §7, `spec/metodo.md`, `legal/beta/consentimiento-ia.md`, D-022 y los catálogos existentes. Pasa la lista de términos vetados; ninguna frase llega a 25 palabras.

## Hallazgos y qué se hizo

| Gravedad | Id | Hallazgo | Corrección |
| --- | --- | --- | --- |
| Bloquea | `informe.ia-situacion` y `situacion.garantias-ia` (#61) | Ofrecían enviar la situación a la IA; el consentimiento legal (§2) dice que nunca sale | Quitado `informe.ia-situacion`; `situacion.garantias-ia` dice que no sale ni con el informe con IA (commit propio, va al #61) |
| Bloquea | `informe.ia-envio`, `ia-aceptar`, `ia-rechazar` | Consentimiento paralelo e incompleto frente a `consentimiento-ia.md` (edad, casilla, proveedor, conservación, retirada) | Quitados: el consentimiento, el recordatorio, la marca y los avisos sin IA son solo los del documento legal; el contexto de `informe.intro` lo remite |
| Bloquea | `informe.ia-envio` | Faltaba el margen y qué texto del caso viaja | Desaparece con el anterior; la contradicción 5 sigue en `legal/beta/README.md` |
| Importante | consentimiento y estados de la IA de empatía | Faltaban | `empatia.ia-fallo`; el envío de la empatía ya está en `consentimiento-ia.md` §2 |
| Importante | `informe.autoria-ia` | Nota global sin «puede equivocarse» | Solo dice que mapa y comparación son de un programa fijo y remite a la marca de §5 |
| Importante | `empatia.ia-aviso` | Prometía que la IA «no inventa cifras» | Marca de §5 adaptada: «puede equivocarse: comprueba cada cifra con su fuente» |
| Importante | `informe.ia-rechazar`, `ia-aceptar`, `ia-fallo` | No coincidían con el texto legal | Quitados (los del documento legal mandan) |
| Importante | `informe.como-leer-metodo` | Describía mal el cálculo | Uno o dos ejes, «No lo tengo claro» no mueve, margen por remuestreo |
| Importante | `informe.como-leer-limites` | Incompleto y duplicaba lo de las candidaturas | Solo lo del mapa (menos de dos respuestas, sin posición); lo demás ya está en `comparacion.json` |
| Importante | `informe.seccion-abiertos-explica` | Prometía un criterio que el motor no tiene | Solo «No lo tengo claro» (spec/metodo.md §2) |
| Importante | `empatia.creemos-pregunta` | Molde de los grupos de voto sin decidir | P-044 con opción por defecto |
| Importante | `empatia.creemos-dato` | Daba por hecho un margen | `creemos-dato-sin-margen` y `creemos-igual` |
| Importante | `vacio.error-carga`, `vacio.sin-conexion` | Falsos en el modo de una pestaña | Variantes `-temporal` |
| Importante | empatía | Faltaban elegir tema, elegir razón, comparar y reflexión | `elegir-tema`, `argumenta-elegir`, `argumenta-comparar` (Sí, En parte, No) y `reflexion` |
| Menor | `empatia.creemos-fuera` | «1 puntos» | «{diferencia} de cada 100» |
| Menor | `empatia.argumenta-razones` | Parecía hablar de usuarios | «quienes defienden esa postura» |
| Menor | `empatia.argumenta-pendientes` | La spec solo prevé razones validadas | Quitado |
| Menor | `seccion-mapa`, `seccion-comparacion`, `vacio.ir-portada` | Duplicados | Quitados; se usan los existentes |
| Menor | `informe.como-leer-fechas` | Campos distintos de `comparacion.json` | `{versionDatos}` y `{fechaDatos}` |
| Menor | secciones vacías | Faltaban | `informe.sin-define` y `informe.sin-abiertos` |

Resultado: 59 textos.
