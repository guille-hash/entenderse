Revisión de Codex · C-206 y C-208 · commit 6b42e2084e64242d1246e03192f65a97981ee35c

El informe solo nombra una prioridad si la persona le asignó un valor positivo y superior a todos los demás. En el pueblo, bajar los dos pesos visibles a 0,5 o a 0 ya no presenta Celebraciones como prioridad. Una importancia explícita de 2 en Servicios sí cuenta. El perfil con CA-004-a y CA-006-c ya no atribuye razones personales a los márgenes que llegan al centro.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Menor | `spec/metodo.md`, §4.2, línea 141 | La última oración de «Lo que te define» conserva la explicación anterior sobre combinar razones de los dos lados. | Comparar con `informe.sin-firmes` y con la viñeta anterior. | En la próxima edición, dejar «Sin ejes firmes se distingue entre falta de respuestas y ausencia de una inclinación clara». |

En una copia del commit pasaron las 209 pruebas y la compilación. Para CA-001-a, CA-002-a, CA-004-b y CA-005-b probé las 216 combinaciones de los tres pesos del pueblo (ausente, 0, 0,5, 1, 1,5 y 2). En todos los casos coincide la prioridad con la regla. Probé también las 16 inversiones de polos con cuatro asignaciones de pesos y con las respuestas en orden inverso. Los 64 informes fueron idénticos a sus respectivos originales. Las plantillas locales no necesitan IA, identidades de candidaturas ni llamadas de red.

La última edición incorpora las duraciones con los campos que calcula la portada, explica qué pasa al descargar sin contraseña y habla de actualizar el mapa aunque ya haya alguna posición. Los rótulos son compatibles con las correcciones del #66 y del #67.

VEREDICTO: se puede fusionar
