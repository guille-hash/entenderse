# La IA de Entenderse · coste y operación

Versión 0.1 · 1-dic-2026 · Claude. Qué hace la IA y qué tiene prohibido está en `spec/producto-v2.md` §7. Este documento recoge el coste, el tope y, más adelante, los prompts, su evaluación y el servidor (tareas C-301 a C-305).

## 1. Precios oficiales de la API

Fuente: página de precios de Anthropic, https://platform.claude.com/docs/en/about-claude/pricing, consultada el 1-dic-2026. Dólares por millón de tokens.

| Modelo | Entrada | Escritura de caché (5 min) | Lectura de caché | Salida |
| --- | --- | --- | --- | --- |
| Claude Opus 5.5 (`claude-opus-5-5`) | 4,00 | 5,00 | 0,20 | 20,00 |
| Claude Sonnet 5.5 (`claude-sonnet-5-5`) | 2,00 | 2,50 | 0,10 | 10,00 |
| Claude Haiku 5.5 (`claude-haiku-5-5`, prompts de hasta 100.000 tokens) | 0,10 | 0,125 | 0,01 | 0,50 |

**Condiciones de la misma página:**
- La API no tiene nivel gratuito; la compra mínima de créditos es de 5 $.
- Los planes Max, Ultra y Team incluyen créditos mensuales de API: Guille debe comprobar los suyos en la consola.

## 2. Estimación preliminar del coste por persona

**Supuestos,** pendientes de medir con los prompts reales en C-304:
- Cada informe recibe unos 8.000 tokens de entrada, de los que unos 3.000 son el prompt de sistema, que se cachea.
- Devuelve unos 2.000 tokens visibles.
- Con Opus 5.5 el razonamiento no se puede desactivar; se suponen unos 2.000 tokens más de razonamiento facturados como salida, con esfuerzo `medium`.
- Hay dos informes por persona (criterio y empatía) y unas cinco lecturas de texto libre pequeñas.

| Concepto | Opus 5.5 | Sonnet 5.5 | Haiku 5.5 |
| --- | --- | --- | --- |
| Un informe (5.000 de entrada sin caché, 3.000 de caché y 4.000 de salida) | ≈ 0,10 $ | ≈ 0,05 $ | ≈ 0,003 $ |
| Por persona (dos informes y cinco lecturas de texto libre de 1.000 tokens de entrada y 500 de salida) | ≈ 0,27 $ | ≈ 0,13 $ | ≈ 0,01 $ |
| 1.000 personas al mes | ≈ 270 $ | ≈ 130 $ | ≈ 10 $ |
| 10.000 personas al mes | ≈ 2.700 $ | ≈ 1.300 $ | ≈ 100 $ |

**Modelo por defecto:** Opus 5.5, porque Guille pone la calidad por delante (D-014). Cambiar de modelo es decisión suya y se probaría antes con la evaluación simétrica (C-304).

## 3. Tope de gasto

- **Beta (D-016):** con 45 testers y dos recorridos completos cada uno, salen unos 25 $. Propuesta de tope para toda la beta: **50 $**, con alerta al 80 %. Pregunta P-004.
- **Lanzamiento:** el tope mensual se fija antes de abrir, con el uso de la beta medido. El servidor aplica un tope diario y otro mensual. Al llegar al tope, la web pasa a plantillas y lo dice; nunca deja a nadie sin informe.
- **Control:** el servidor cuenta los tokens que devuelve la API en cada respuesta (`usage`), sin guardar contenido, y corta al llegar al tope. El límite de gasto de la consola de Anthropic es una segunda barrera.
