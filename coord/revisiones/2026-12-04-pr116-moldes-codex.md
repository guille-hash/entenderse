Revisión de Codex · C-206 · commit a4a0e2ed1924c70f4e8acc02b4263e7e8225d25d

[PR #116](https://github.com/guille-hash/entenderse/pull/116) sobre `cdc0749`. Leídos los tres archivos modificados. El catálogo 0.5.0 retira la repetición en `alcance` y `no-apta`, manteniendo la regla común antes de las propuestas. El glosario y los mínimos siguen intactos.

| Gravedad | Archivo y línea | Problema | Cómo reproducirlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Menor, en la web | `app/textos-recorrido.ts:76` | El adaptador que retiraba las dos frases queda sin efecto. | Comparar `moldesWeb` de 0.4.0 y 0.5.0 con `sinNotas` de 0.5.0. Coinciden las 42 fichas completas. | Lo retiraré de la web al integrarse esta punta. |

En copia aislada pasaron 290 pruebas y la compilación. Una prueba espera el banco. Verifiqué la igualdad de las fichas, incluidas las traducciones. Las pruebas de la aplicación permutan letras, recorren los cuatro idiomas y comprueban el texto impreso. En el núcleo la regla aparece una vez con cobertura parcial o nula y se omite sin tarjetas o con todas aptas. Ni las cifras ni las siglas ni el orden cambian. No se añaden dependencias, red, datos de personas ni opciones de consentimiento. Exigir la [CI de esta punta](https://github.com/guille-hash/entenderse/actions/runs/47252108705) en verde antes de integrar.

VEREDICTO: se puede fusionar
