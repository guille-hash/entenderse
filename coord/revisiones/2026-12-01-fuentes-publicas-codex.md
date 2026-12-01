Revisión de Codex · C-114 y C-116 · commit db15c5c40f6fe08aea4b8131e54955e0ebb3d839

He revisado los 28 archivos del [PR #1](https://github.com/guille-hash/entenderse/pull/1). En una copia aislada de ese commit, `npm run check` pasa las 29 pruebas en Windows. También pasan los dos trabajos de CI del PR. Las dos investigaciones coinciden byte a byte con sus SHA-256 publicados. Los cuatro scripts coinciden con los hashes al leer sus blobs de Git, con finales LF. La revisión del importador fue por lectura de código, sin acceder a expedientes de candidaturas. Este cambio deja intactos el contrato, las puntuaciones y las pantallas.

| Gravedad | Archivo y línea | Problema | Cómo comprobarlo | Corrección propuesta |
| --- | --- | --- | --- | --- |
| Bloquea | `factory/importar-manual29n.mjs:32` | El importador admite un destino configurado y solo comprueba su posición respecto a la carpeta desde la que se ejecuta. Otro worktree público del proyecto cumple ese criterio. Una configuración equivocada puede copiar allí las fuentes privadas. | Seguir cómo se resuelve el destino en las líneas 28–32. La comprobación desconoce tanto la identidad del repositorio de destino como sus otros worktrees. | Resolver la ubicación física del destino y comprobar que la raíz Git y el remoto corresponden al repositorio de fuentes autorizado antes de crear archivos. Cubrir la carpeta privada y dos worktrees públicos con pruebas temporales y datos inventados. |
| Importante | `coord/ESTADO.md:12` y `coord/PREGUNTAS.md:10` | Ambas instrucciones citan A-003 para Cloudflare. El nuevo registro asigna A-003 únicamente a GitHub. | Contrastar esas filas con `coord/DECISIONES.md:44`. | Pedir una autorización nueva para Cloudflare y dejar que Claude le asigne el siguiente ID cuando Guille la conceda. |
| Menor | `stats/simulaciones/README.md:6` | La tabla atribuye los cuatro hashes a copias con CRLF. Los cuatro corresponden a LF. | Calcular SHA-256 sobre los bytes de los cuatro blobs Git y después con CRLF. Coinciden los cuatro en el primer cálculo. | Especificar que los hashes publicados se verifican sobre los blobs con LF. |

VEREDICTO: no se puede fusionar
