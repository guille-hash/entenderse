# Fábrica

Scripts reproducibles que pasan de `fuentes/` a `data/`. Rehacer los datos con una fuente nueva es volver a ejecutar el script, no repetir el trabajo a mano.

| Script | Qué hace |
| --- | --- |
| `importar-manual29n.mjs` | Copia el paquete de datos del manual del 29-N al repo privado `entenderse-fuentes` (por defecto, `../entenderse-fuentes/manual29n`) y comprueba sus SHA-256 |
| `vetados.ts` | Comprueba que el banco de casos y los textos de la interfaz no usan términos vetados (C-108, D-022) |
| `banco.ts` | Comprueba el banco de casos (C-202, spec/producto-v2.md §6.1): frases de menos de 25 palabras, opciones de longitud parecida (±20 % o 2 palabras), precio con «aunque», opciones a los dos lados del eje, variantes que cambian todas las opciones o ninguna, tema del eje; y en el banco real de `content/casos/`, anclas del eje, hermanos recíprocos, «por qué mide», «riesgo de sesgo», 40–60 casos, ≥4 por eje y exprés de 18–22 con ≥2 por eje. Lo que no se programa (escenas que favorecen a cada polo, intercambio de etiquetas) va a la auditoría de C-203. Lo ejecuta `tests/contenido/banco.test.ts` |
