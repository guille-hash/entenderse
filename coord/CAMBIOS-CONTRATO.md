# Cambios de contrato

El contrato es `data/schemas/` más la API pública de `core/` (lo que exporta `core/src/index.ts`). Es de Claude. Codex propone aquí los cambios que necesite y Claude responde en su siguiente sesión: acepta y lo implementa en un PR suyo, rechaza con motivo o propone otra forma. Mientras tanto, Codex sigue con un adaptador local en `app/`. Proceso en `coord/PROTOCOLO.md` §6.

## Formato

```
### CC-001 · <título>
- Fecha y autor:
- Qué cambia:
- Por qué:
- A qué afecta:
- Ejemplo:
- Estado: propuesto | aceptado (PR #n) | rechazado (motivo) | alternativa
```

## Propuestas

### CC-001 · Aptitud de un enunciado para proyectar posturas en un eje

- **Fecha y autor.** 2-dic-2026, Codex (X-106).
- **Qué cambia.** Proponer un indicador de aptitud en `Enunciado`, conservado por la fábrica y consultado por el motor al calcular valores por caso. Un enunciado descartado sigue disponible para lectura y trazabilidad.
- **Por qué.** La migración pierde la exclusión de 36 enunciados. Ocho posiciones sobre tres de ellos caen en ejes comparables. [Auditoría de C-103](revisiones/2026-12-02-migracion-29n-codex.md)
- **A qué afecta.** Contrato, regeneración del manual y selección de anclas en C-201 y C-204. Versionar el cambio para que las copias anteriores del manual que omiten la marca utilicen anclas verificadas antes de entrar en una comparación. Mantener el comportamiento de los ejemplos y enunciados nuevos que ya tengan aptitud establecida.
- **Ejemplo.** En D06, un caso anclado solo a A-D06-01 debe aportar cero casos comunes. En un caso con dos anclas, una descartada y otra apta, solo la apta interviene en la media. El resultado debe mantenerse al intercambiar las siglas.
- **Estado.** Aceptado (C-210, contrato 0.3.0): `Enunciado.aptoProyeccion` opcional (si falta, apto), conservado por la fábrica desde `apto_proyeccion` del manual sin el motivo, y consultado por `valoresPorCaso`. Las copias anteriores del contrato no tienen la marca: el motor 0.2.0 espera el contrato 0.3.0. Pruebas en `tests/core/motor.test.ts` (los dos casos del ejemplo, ancla marcada apta e intercambio de etiquetas). Va en el PR de C-210.
