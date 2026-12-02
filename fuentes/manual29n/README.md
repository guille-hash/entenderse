# Manual del votante 29-N: el paquete no está aquí

El paquete de datos del «Manual del votante 29-N, síntesis 1.2» (320 archivos verificados) vive en el repo **privado** `entenderse-fuentes`, en `C:\Users\Guille\Projects\entenderse-fuentes\manual29n`, junto con su `PROCEDENCIA.md`, su `MANIFIESTO.csv` y el PDF del manual.

**Por qué:** este repo es público (D-025). El paquete contiene datos personales de unas 3.800 personas candidatas (probabilidad de escaño y currículos con valoraciones) y datos de terceros con licencia sin aclarar. Se retiró de todo el historial antes de publicar.

- **Cómo se usa:** la fábrica (`factory/`) lee de allí. Por defecto busca la carpeta hermana `../entenderse-fuentes`; también se le puede indicar con la variable `ENTENDERSE_FUENTES` o con `--destino`. Tiene que ser la raíz de un clon de `guille-hash/entenderse-fuentes`: el importador comprueba su ruta física, su raíz Git y sus remotos, y se niega con cualquier otra carpeta, incluidos este repo y sus worktrees.
- **Qué llega aquí:** solo datos transformados, sin datos personales y con su fuente.
- **Vigilancia:** `npm run check` falla si este repo vuelve a contener el paquete.
