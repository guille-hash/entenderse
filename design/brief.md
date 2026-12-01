# Brief de diseño · Entenderse

Para Codex. Escrito por Claude el 1-dic-2026 a partir de `spec/producto-v2.md` y `coord/DECISIONES.md`. Cualquier cambio que propongas a este brief, en una revisión o en tu PR.

## 1. Qué diseñamos

Entenderse (entender.se) es una web pública y gratuita para entender tu propio pensamiento político y el de quien piensa distinto. La persona responde casos cotidianos, se ve en un mapa de ejes, lee un informe que pone palabras a su criterio, se compara al final con las candidaturas (primero a ciegas) y dedica un rato a entender, con datos reales, a quien ve las cosas de otra forma. No es un test viral, ni un consejo de voto, ni una app de campaña.

## 2. Para quién

- **Cualquier persona adulta en España, de cualquier sensibilidad:** gente sin interés por la política, personas mayores y quien llega desde un enlace en el móvil. No hace falta saber de política.
- **Lectura fácil:** se entiende con la ESO terminada.
- **Móvil primero:** desde 360 px de ancho, usable con una mano y con datos móviles.

## 3. Tono

**Calma, curiosidad y respeto.** La web acompaña a pensar; no examina, no vende y no arenga.

| Momento | Lo que debe sentir la persona |
| --- | --- |
| Llegada | Confianza: sabe qué es, quién lo hace y que sus datos se quedan en su dispositivo |
| Casos | Pensar sin prisa ni presión; ninguna opción parece la buena |
| Mapa | Reconocerse, con su margen de duda |
| Informe | Que la describen con justicia y con sus propias razones |
| Comparación a ciegas | Curiosidad sin tribu: «no era lo que esperaba» |
| Empatía | Curiosidad por el otro, no lástima ni rechazo |
| Salida | Control de sus datos: guardar, llevárselos y borrarlos |

**Evita:**
- la gamificación que premie posiciones (medallas, puntuaciones, rachas);
- las celebraciones al terminar que sugieran que hay un resultado bueno;
- el lenguaje de campaña;
- las metáforas de acuerdo forzado (apretones de manos, piezas que encajan, una balanza que se equilibra en el centro): el objetivo es entender, no coincidir ni moderarse.

## 4. Principios visuales de neutralidad

- **Colores:** ni rojo y azul para izquierda y derecha, ni colores de partido para nada. La paleta es neutra y legible para personas daltónicas. El color codifica funciones (tu posición, margen, foco), nunca bandos.
  - Regla operativa: ningún color codifica posiciones ni partidos.
  - Los colores de acento guardan una distancia mínima con los colores corporativos de los partidos, según una lista con fuente que prepara Codex y revisa el panel.
- **Partidos:**
  - En la comparación a ciegas, todas las propuestas (A, B, C…) tienen la misma tarjeta, tamaño, color y tipografía; las letras no se colorean.
  - Al revelar, las siglas aparecen con el mismo estilo neutro: sin logotipos, sin colores corporativos y sin fotos de líderes.
- **La persona es la protagonista visual,** nunca los políticos. Su punto y su margen son lo más visible del mapa.
- **Sin símbolos de identidad:** ni banderas (de España ni de las comunidades), ni hemiciclos, ni mapas de España coloreados por resultados, ni iconografía asociada a un bloque.
- **Simetría:** los dos polos de cada eje tienen el mismo peso visual, la misma longitud de etiqueta y un color neutro. El orden de las opciones en los casos es aleatorio; el diseño no puede delatar una «opción de centro».
- **Polos en pantalla:**
  - El signo interno (−2…+2) nunca se muestra.
  - La colocación de los polos sigue `spec/metodo.md`: la mitad de los ejes con cada orientación, o sorteada por persona, para que ninguna sensibilidad quede siempre del mismo lado.
  - Las etiquetas tienen el mismo molde y ninguna palabra de bloque.
  - Los dos ejes del resumen 2D, y por qué, también están en `spec/metodo.md`.
- **Incertidumbre visible:** los márgenes se dibujan siempre; los empates se ven como empates (no hay «ganador»). El resumen 2D lleva un aviso de que comprime información.
- **Movimiento que explica:** del caso al eje y del eje al mapa. Nada de movimiento decorativo, y siempre respetando `prefers-reduced-motion`.
- **Imágenes:** originales y acreditadas, o ninguna.

## 5. Pantallas clave

| Pantalla | Qué tiene que resolver |
| --- | --- |
| Portada | Qué es, qué no es, dónde se guardan tus datos, cuánto dura; empezar en un toque |
| Tarjeta de caso | Escena legible en móvil; 4–5 opciones de longitud parecida, cada una con su razón y su precio; «Lo diría de otra forma», «No lo tengo claro» y «Saltar»; progreso sin presión |
| Tu mapa | Una tira por eje con tu punto, tu margen y la marca de fiabilidad del eje; resumen 2D con aviso |
| Informe | Legible en tres minutos; versión imprimible o PDF; los bloques redactados con IA llevan la marca «Redactado con IA a partir de tus respuestas»; funciona igual con plantillas |
| Comparación a ciegas | Propuestas A, B, C… con coincidencias tema a tema, margen, cobertura y empates; revelado de siglas de una en una o todas |
| Empatía | «Lo que creemos del otro» (estimar y comparar con datos reales) y «Argumenta como el otro»; avisos ante contenidos duros y salida en cualquier momento |
| Tus datos | Guardar copia (con contraseña opcional), importar y borrar todo de verdad |
| Aportar mis respuestas (después del lanzamiento) | Al final y tras el resultado. Una sola pantalla que dice exactamente qué se envía y qué no (ni IP ni texto libre). «Aportar mis respuestas» y «No, gracias» con el mismo peso visual (D-022). Contador de personas que han aportado y enlace al panel. Sin patrones oscuros; nunca condiciona el uso |

## 6. Accesibilidad y rendimiento

- **WCAG 2.2 AA:** contraste, tamaños de toque, foco visible, teclado completo, lector de pantalla y alternativa textual de cada gráfico (una tabla con los mismos datos).
- **Temas:** claro y oscuro (`prefers-color-scheme`), con un selector manual.
- **Rendimiento:** interactiva en menos de 2 s en un móvil medio con 4G.
- **Impresión:** estilos de impresión para el informe.

## 7. Restricciones técnicas

- **Sin terceros:** nada de scripts, fuentes ni analítica de terceros. Las fuentes son de licencia libre y se sirven desde el propio dominio. La política de seguridad de contenidos es estricta.
- **Multilingüe desde el día 1** (D-009):
  - ningún texto escrito a mano en los componentes;
  - diseños que aguanten cadenas un 30 % más largas (catalán, euskera y gallego);
  - fechas y números con formato local.
- **Datos:** la interfaz consume el contrato de Claude (`data/schemas/` y la API de `core/`) y nunca calcula afinidades por su cuenta.
- **Despliegue:** Cloudflare Pages, con Access para la vista previa y la beta (D-019).

## 8. Lo que esperamos de ti y cuándo

1. Referencias y análisis en `design/referencias.md`.
2. Tres direcciones con maquetas de la portada, la tarjeta de caso y el mapa, en móvil y escritorio, con capturas en `design/direcciones/`.
3. **Puerta 2:** Guille elige con las capturas delante y tu recomendación razonada. El objetivo es antes del 11-dic.
4. Sistema de diseño (tokens en tema claro y oscuro, componentes base y página de muestra) y, después, las pantallas de tu tablero.

**Cómo sabremos que está bien:** una persona de cualquier sensibilidad política mira cualquier pantalla y no adivina la ideología de quien la ha diseñado, y no siente que la web quiera llevarla a ningún sitio.
