# Revisión independiente · D10 sin raíces que rechaza el comprobador de la IA

Fecha: 5-dic-2026. Revisor: subagente independiente que no vio el trabajo. Material: el diff de `content/casos/borrador/ola1-D10.json`.

## Cambio revisado

Las opciones del polo − de CA-059/060 decían «votar» (a) y «votantes» (b); las del + decían «aconseja» (d de CA-055/056) y «candidatos» (c de CA-059/060). Son raíces que rechaza el comprobador de la IA (`RAICES_PROHIBIDAS`, `RAICES_LECTOR`; «vot…» es además grave). El objetivo es que ninguna opción de D10 las use, sin cambiar sentido, valor ni equilibrio.

## Hallazgos de la primera pasada

- **Importante:** la razón de la a («La ciudadanía puede pedirle cuentas por esa elección.») perdía el mecanismo concreto y debilitaba la mejor razón del polo −2. Propuesta: «Si no le convence esa elección, la ciudadanía puede cambiar de Gobierno.» **Atendido** con esa frase.
- **Menor:** la nota `riesgoSesgo` de CA-059 decía que las raíces estaban «en un solo polo» (estaban repartidas) y llamaba razón fuerte a la b. **Atendido.**
- **Menor:** `porQueMide` de CA-055 decía «solo aconsejan». **Atendido** («solo sugieren»).
- **Menor (lectura fácil):** «rinde cuentas» (b) y «aspirantes» (c). **Atendido:** «responde ante la ciudadanía» y «los nombres que apruebe el Congreso».
- **Menor, ajeno al diff:** «elecciones» en la escena de CA-060 y «programa votado» en sus notas. No llegan a la IA (`prepararLector` y el informe usan solo pregunta y opciones). Se deja.

Raíces restantes en opciones y preguntas de D10: 0 (comprobado por el revisor con node y por `npm run evaluar:lector-ia`: línea base de D10 sin graves ni prohibidas en ningún polo; D08 sigue con una en cada polo).

**Veredicto:** se puede fusionar con menores; el importante y los menores del diff, atendidos.
