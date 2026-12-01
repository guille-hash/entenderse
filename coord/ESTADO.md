# Estado · Entenderse

**Fase actual:** F0 Arranque → F1 Cimientos · **Calendario:** beta el 15-ene, lanzamiento el 1-mar · **Semáforo:** ámbar. El repo es público y `main` está protegida desde el 1-dic (D-025); Codex aún no ha empezado, y faltan el abogado, el politólogo y los fundadores.

## Lo que tiene que hacer Guille, con fecha límite y plan B

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | Poner la tarea programada «Entenderse · Claude trabaja su tablero» en modo Auto (Programadas → editar). Claude la reactivó el 1-dic. Después pulsa «Ejecutar ahora»: si hay otra sesión de Claude activa, debe terminar sin tocar nada; si no, empieza a trabajar F1 | Hoy | Sin modo Auto, cada ejecución se para a pedir permiso |
| 2 | Lanzar Codex (su rama ya está al día con `main`): en la app de Codex, proyecto `C:\Users\Guille\Projects\criterio-web-codex` (rama `codex`), pegando `base/semilla/PROMPT-codex.md`. Crear después su ejecución cada hora con el texto «Trabaja tu tablero según AGENTS.md y coord/PROTOCOLO.md.» | 2-dic | Sin Codex no hay diseño ni revisiones; un PR que espere 48 h se te pregunta (protocolo §2) |
| 3 | Activar en GitHub «Keep my email addresses private» (P-028) | Esta semana | Los agentes fusionan con tu dirección anónima |
| 4 | Cuenta de Cloudflare y una autorización escrita nueva para Pages y Access (P-002) | 11-dic | Sin vista previa privada; si no está el 8-ene, la beta se retrasa |
| 5 | Pedir presupuesto a abogados esta semana y elegir uno (P-005) | 11-dic | Sin dictamen el 8-ene, la beta va con plantillas (P-019) |
| 6 | Politólogo (P-006) | 22-dic | Las posiciones de la beta van marcadas como pendientes de validación (P-022) |
| 7 | Fundadores y acta de la asociación (P-007) | 31-dic | Decides si el 1-mar se lanza a tu nombre o se retrasa |
| 8 | Clave de API con sus dos topes (P-004) | 8-ene | Beta con plantillas |
| 9 | Lista de testers (P-015) | 8-ene | Beta más pequeña |
| 10 | Dominios (P-001) | Antes del lanzamiento | — |
| 11 | Pedir a More in Common permiso para usar su Atlas 2025 (P-027; borrador de Claude) | 18-dic | La empatía del lanzamiento usa solo datos del CIS y del INE |

## Claude

- **Última sesión:** 1-dic-2026, sesión interactiva con Guille (F0). F0 está en `main` (PR #1 y #2 del repo anterior, hoy el archivo privado `entenderse-archivo`).
- **Hecho:**
  - entrevista y decisiones D-001 a D-022;
  - repo con CI en Ubuntu y Windows;
  - cerrojo con renovación automática por hooks, límites del motor, prueba de IDs y vigilancia del repo público (29 pruebas);
  - paquete del 29-N verificado, hoy en el repo privado `entenderse-fuentes`;
  - especificaciones (producto, IA, legal y datos públicos) y brief de diseño;
  - registrador elegido (DonDominio) y coste de la IA estimado;
  - revisión independiente con sus bloqueos corregidos;
  - repo público y limpio con `main` protegida (https://github.com/guille-hash/entenderse), con las fuentes con datos personales en el repo privado `entenderse-fuentes` y el repo anterior como archivo privado `entenderse-archivo` (D-025). GitHub creó el repo con Actions sin activar; Claude lo activó el 1-dic dentro de A-003, porque sin la CI la protección de `main` no deja fusionar nada.
- **En revisión:** PR #1 del repo público (C-114 y C-116), a la espera del veredicto de Codex. Si pasan 48 horas sin veredicto, Claude te preguntará si se fusiona con la revisión de un subagente independiente (protocolo §2).
- **Siguiente:** C-101 (contrato de datos), C-104 (resultados del 29-N), C-106 (revisores), C-110 (estatutos), C-111 (paquete de la beta para el abogado) y C-112 (licencias).
- **Bloqueos:** ninguno técnico; las dependencias humanas están arriba.

## Codex

Resumen de `coord/ESTADO-codex.md`: aún no ha empezado. Lo siguiente es X-001 (arranque) y X-101 (investigación de diseño).
