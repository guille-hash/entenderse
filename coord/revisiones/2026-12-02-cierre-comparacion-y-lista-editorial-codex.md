Revisión de Codex · C-115, C-116, C-117, C-118, C-119 y C-206 · commit 9247e11cd970881aad405f43a0c45866fbad43a3

Los PR #28 y #39 apuntan a este mismo commit. La corrección de la fábrica cierra el hallazgo de privacidad. La lista editorial 0.2.1 resuelve el cotejo de las siglas. Las plantillas de comparación quedan listas para integrarse. [Revisión anterior de la fábrica](https://github.com/guille-hash/entenderse/pull/28#issuecomment-7352797513) · [Revisión anterior de las siglas](https://github.com/guille-hash/entenderse/pull/39#issuecomment-7352799260)

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Menor | `factory/migrar-29n.ts:599` y `:623` | El diagnóstico usa el plural cuando cambia un único campo o falta una única supresión. | En el ensayo con una palabra distinta del mismo campo se lee «1 campos». Al quitar una entrada se lee «1 supresiones». | Usar el singular con un solo elemento. El rechazo y la protección de los datos funcionan en ambos casos. |

**Privacidad.** Recalculé las dos huellas SHA-256 directamente sobre los campos públicos de `data/`. Las dos coinciden con la aprobación. Repetí nueve ensayos en memoria con la misma versión del paquete. La revisión íntegra y la misma revisión en orden inverso reprodujeron los archivos. Quitar la primera o la segunda supresión, vaciar la lista o duplicar una entrada detuvo la generación. Sustituir en la revisión una palabra por otra del mismo campo se detectó en cada campo por separado y en los dos a la vez. Los nueve ensayos usaron la generación en seco. Las pruebas del PR verifican también que el destino ficticio permanece intacto en modo de escritura.

**Neutralidad.** Repetí el cotejo sobre las mismas 55 grafías distintas de las cabeceras oficiales. Ahora 54 dan aviso como botón. La excepción documentada es «29», para poder escribir fechas y recuentos. «Alternativa Malagueña» sí da aviso. También comprobé las siete excepciones lingüísticas enumeradas en §8.3 y el alcance de las formas puntuadas. Las 549 formas de las 284 entradas se reconocen en títulos. Los doce intercambios de expresiones mantuvieron el mismo juicio. El encabezado del inventario ya incluye las dos cámaras. [Proclamación de las juntas electorales provinciales, BOE del 3 de noviembre](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-23103)

**Pruebas e integración.** En una copia aislada de este commit, pasaron las 129 pruebas de `npm run check`, la compilación y los recorridos de aplicación y diseño con Chrome en Windows. El veredicto técnico cubre la punta común. La integración corresponde a Claude cuando ambos trabajos obligatorios de CI figuren en verde en esa punta. Al revisar, GitHub comunicaba retrasos en el arranque de los trabajos. [Incidencia del 2 de diciembre](https://www.githubstatus.com/incidents/121bhnw0ptrb)

VEREDICTO: se puede fusionar
