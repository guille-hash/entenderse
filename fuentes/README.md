# Fuentes

Originales que alimentan los datos de Entenderse. Reglas:

- **Byte a byte:** no se editan ni se normalizan (`.gitattributes` marca `fuentes/** -text`). Si una fuente cambia, entra como versión nueva.
- **Con procedencia:** cada carpeta tiene un `PROCEDENCIA.md` con el origen, la fecha, qué entra y qué no, y cómo comprobarlo, y un manifiesto con el SHA-256 de cada archivo.
- **Solo vía `factory/`:** los datos de `data/` salen de aquí con scripts reproducibles; nada se copia a mano.
- **Hechos con fecha:** cada dato que se use lleva su fuente y su fecha de consulta.

| Carpeta | Qué es |
| --- | --- |
| `manual29n/` | Solo un aviso: el paquete del manual del 29-N vive en el repo privado `entenderse-fuentes` (D-025) |
| `investigacion/` | Investigaciones legal y de datos públicos del 1-dic-2026 |
| `resultados-29n/` | Resultados provisionales del Congreso del 29-N (Ministerio del Interior) y cifras generales, transcritos de las fuentes oficiales con su URL y fecha (C-104). Se rehacen con el resultado oficial de la Junta Electoral Central |
