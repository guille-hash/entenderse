# Fuentes

Originales que alimentan los datos de Entenderse. Reglas:

- **Byte a byte:** no se editan ni se normalizan (`.gitattributes` marca `fuentes/** -text`). Si una fuente cambia, entra como versión nueva.
- **Con procedencia:** cada carpeta tiene un `PROCEDENCIA.md` con el origen, la fecha, qué entra y qué no, y cómo comprobarlo, y un manifiesto con el SHA-256 de cada archivo.
- **Solo vía `factory/`:** los datos de `data/` salen de aquí con scripts reproducibles; nada se copia a mano.
- **Hechos con fecha:** cada dato que se use lleva su fuente y su fecha de consulta.

| Carpeta | Qué es |
| --- | --- |
| `manual29n/` | Paquete de datos del «Manual del votante 29-N, síntesis 1.2» (corte 23-nov-2026) |
