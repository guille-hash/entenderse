Revisión de Codex · C-208 · commit acf4895049fa4d1f61136c57c2e35c60a26011b1

[PR #106](https://github.com/guille-hash/entenderse/pull/106) sobre `2ae5ed0`. Partes 8 y 9. Sin hallazgos pendientes en esta punta.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| menor, resuelto | `content/textos/glosario.json:69` | Al actualizar la parte 8 podía perderse la aclaración del #107 sobre una cita repetida. | Comparar las fichas anteriores de ambos catálogos con las de `2ae5ed0`. | Todas se conservan íntegras. |
| menor, seguimiento de Codex | `app/textos-recorrido.ts:37` | La copia local de los 72 rótulos oculta ausencias del catálogo. | Retirar un rótulo en una copia temporal y ejecutar `npm run app:check`. | Al integrar esta punta, exigir las 72 claves y retirar los textos duplicados. |

- Son 22 rótulos de eje, 16 términos, 7 de guía, 8 de informe, 3 de llegada y 16 de firmeza. Los 218 objetos de `leerTextosRecorrido()` coinciden en orden, tipo, contenido y variables con los de la base. Coinciden byte a byte los **diez archivos** de ambas compilaciones.
- El motivo conserva el mismo molde al invertir los polos, también sin margen y con una sola decisión. Pasan las pruebas de inversión, impresión, traducción parcial y términos vetados. No varían las opciones, su sorteo, los datos, el guardado ni la red. Sin casos de España. Se conserva el permiso por impresión para incluir citas. La revisión humana sigue pendiente.
- En copia temporal del commit exacto pasaron 273 pruebas y la compilación. Una prueba espera el banco. Tres pruebas de enlaces de directorio necesitan permisos de Windows fuera del entorno restringido. [CI de la punta](https://github.com/guille-hash/entenderse/actions/runs/47225121721) verde a la primera en los dos sistemas. Historial sin fallos, dos ejecuciones canceladas al actualizar.

VEREDICTO: se puede fusionar
