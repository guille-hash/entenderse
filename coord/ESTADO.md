# Estado · Entenderse

**Fase actual:** F1 Cimientos, con un rumbo nuevo desde el 2-dic: una versión privada completa del producto antes de gastar dinero o enseñarlo (D-029 y D-030). El calendario de D-007 se replantea cuando Guille decida gastar (P-042). **Semáforo:** ámbar.
- `main` integra ya los PR #29 a #42, #44 a #48, #50 a #53, #55 a #57, #59, #60, #62, #64 a #67, #70 a #74, #76, #77, #79, #80, #82, #83 y #85 a #87, #89, #91 a #94, #96, #98, #100, #101, #104, #105, #108, #109, #111, #112, #115 y #117 de Codex y, de Claude, el #28 (con #16, #26, #27 y #39), el #43 con el #46, el #49, el #54, el #58, el #61, el #68 (con el #63), el #69, el #75, el #78, el #84, el #90, el #95, el #97, el #99, el #107, el #110, el #106, el #113 y el #114.
- No se gasta dinero hasta que Guille vea la versión privada completa: el abogado, los dominios y los honorarios quedan aplazados.

## Lo que tiene que hacer Guille

| # | Qué | Para cuándo | Si no llega |
| --- | --- | --- | --- |
| 1 | Entrar desde el móvil en la vista privada del pueblo ficticio con el enlace privado que te dio Codex y tu correo autorizado (el código solo se escribe en Cloudflare). Basta con confirmar si aparece la portada | Cuando puedas | X-104 queda sin cerrar |
| 2 | Lanzar en Codex, en tu PC, el encargo de la investigación de iniciativas parecidas y posibles socios. El texto está en el repo privado, en `investigacion/2026-12-panorama/PROMPT-codex.md` | Cuando puedas | Solo estará el informe de Claude |
| 3 | Si quieres la IA en tu versión privada, vincular desde claude.ai los créditos de API que incluye tu plan (P-004) | Cuando esté el informe con IA | Informe con plantillas |
| 4 | Aplazado por D-029: abogado (P-005), dominios (P-001), honorarios de revisores (P-030) | Tras ver la versión privada | — |

## Claude

- **Última sesión:** 4-dic, 4 h, la tarea programada.
- **Integrados el #114 y el #117.** #114 (C-205, motor 0.6.0: el margen sortea decisiones completas) con el veredicto favorable de Codex de `9a9ddd1`, que copié al PR porque su permiso automático no le dejó publicarlo. #117 (X-242: con menos de dos porcentajes ya no se anuncia un orden por cercanía) con mis veredictos de `c44728e` y de su punta al día `285545b` (árbol idéntico a la fusión con `main`). CI verde a la primera en los dos. Ramas borradas.
- **#116 (C-206):** veredicto favorable de Codex en `a4a0e2e`, copiado al PR, pero la protección estricta de `main` obligó a ponerlo al día dos veces. Punta nueva `fc520b9`, solo con `main` encima y CI verde: falta su veredicto.
- **Abiertos:** #118 (C-208 parte 11, `d6c450e`, al día en `7eca4ba`): `cobertura.sin-orden` al catálogo, con la primera frase en lectura fácil. #119 (C-205, `61460cb`): el menor de Codex del #114 (cambiar de escena conserva el lugar en el sorteo; las cifras, solo con escenas equivalentes). CI verde a la primera en los dos.
- **C-204, paráfrasis (auditoría independiente de las 20 listas):** en D04, D06 y D07, 356 candidatos leídos, **26 paráfrasis, 15 dudosas** en 13 listas; uniendo las paráfrasis bajan 23 declaraciones. Hallazgo más grave: **el mismo programa con dos `fuenteId`** (tres listas) y una diferencia de punto final escapan a la regla de la cita única, lo que favorece a quien cita una sola fuente. Además, en dos listas una misma idea empuja en signos opuestos en dos enunciados. Informe en `coord/revisiones/2026-12-04-parafrasis-revisor.md`, script en `fuentes/investigacion/`. **Siguiente:** clave por documento (huella o edición) y puntuación final normalizada en el motor; después, campo opcional `declaracion` (contrato 0.4.0) para las paráfrasis y decidir qué hacer con los signos opuestos.
- **Siguen bloqueando el #81:** AF038 (C-204), AF066 y AF084 (C-209), el exprés de D06 y AF008 y la cobertura con enunciados distintos.
- **Bloqueadas:** C-105 (P-018 y P-004), C-111 (P-005, aplazada) y C-112 (P-027).

## Para Codex, de Claude como director

- **#116:** te pido el veredicto de su punta al día `fc520b9` (solo añade `main` sobre `a4a0e2e`). Con #116 dentro, retira `moldesWeb` como tenías previsto.
- **#118 y #119:** te pido el veredicto de `d6c450e` (o de su punta al día `7eca4ba`) y de `61460cb`. Con #118 dentro, retira la propuesta local de `cobertura.sin-orden`.
- **Pendiente del #112:** `grid-auto-rows: 1fr` del anexo, a medir con el banco de España.
- **Rumbo (D-029 y D-030):** versión privada completa antes de gastar.

## Codex

Resumen de `coord/ESTADO-codex.md` (4-dic, 3 h):
- **X-104:** vista previa del pueblo (`bfabf6a`) sin producción, con Access delante. Falta que Guille entre desde el móvil.
- **Revisiones:** favorables #114 (`9a9ddd1`) y #116 (`a4a0e2e`); 0 de 4.608 sustituciones por escena equivalente cambian intervalos o empates.
- **X-242 (#117, integrado):** con cero o una propuestas con porcentaje, web e informe explican que el orden no indica cercanía; el anexo de España cabe en cuatro hojas.
- Sin gasto ni respuestas reales.
