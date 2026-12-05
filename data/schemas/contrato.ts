/**
 * Contrato de datos de Entenderse, v0 (tarea C-101).
 *
 * Fuente única del contrato: de estos esquemas Zod salen los tipos que usa core/
 * (solo como tipos: el motor no carga Zod) y los JSON Schema de data/schemas/json/
 * (`npm run esquemas`). Es contrato de Claude; Codex propone cambios en
 * coord/CAMBIOS-CONTRATO.md. Resumen legible en spec/contrato-datos.md.
 *
 * Reglas que el contrato hace cumplir y que vienen del producto (spec/producto-v2.md):
 * - un vacío no es un 0: una posición sin documentar es `null`, nunca 0;
 * - el voto de un grupo vale como mucho ±1;
 * - todo lo que codifica una IA lleva su estado de validación humana;
 * - las variantes de «Tu situación» comparten el ID del caso y de sus opciones;
 * - el contexto personal y el texto libre solo existen en el registro local de la persona.
 */
import { z } from 'zod';

export const VERSION_CONTRATO = '0.3.0';

// ── Piezas comunes ────────────────────────────────────────────────────────────

/** Texto no vacío, sin espacios al principio ni al final. */
const texto = (maximo = 2000) =>
  z
    .string()
    .min(1)
    .max(maximo)
    .regex(/^\S(?:[\s\S]*\S)?$/, 'Sin espacios al principio ni al final');

const entero = (minimo = 0) => z.number().int().min(minimo);

export const FechaISO = z.iso.date().meta({ description: 'Fecha AAAA-MM-DD.' });
export const VersionSemantica = z.string().regex(/^\d+\.\d+\.\d+$/, 'Versión semántica X.Y.Z');
export const Sha256 = z.string().regex(/^[0-9a-f]{64}$/, 'SHA-256 en hexadecimal');
export const UrlWeb = z.url({ protocol: /^https?$/ }).meta({ description: 'Dirección web http o https.' });

/** Identificador en mayúsculas, con guiones: AF004, A-D01-01, AFI-0001, EN001… */
const idMayusculas = (descripcion: string) =>
  z
    .string()
    .max(40)
    .regex(/^[A-ZÁÉÍÓÚÜÑ0-9]+(?:-[A-ZÁÉÍÓÚÜÑ0-9]+)*$/u, 'Mayúsculas, cifras y guiones')
    .meta({ description: descripcion });

export const IdEje = z.string().regex(/^D\d{2}$/).meta({ description: 'Eje del codebook: D01…D11.' });
export const IdTema = z.string().regex(/^T\d{2}$/).meta({ description: 'Tema: T01…T15.' });
export const IdBloque = z.string().regex(/^B\d{2}$/).meta({ description: 'Bloque de temas para repartir la importancia.' });
export const IdCandidatura = idMayusculas('Candidatura, con el identificador del paquete del 29-N en mayúsculas y con guiones.');
export const IdEnunciado = idMayusculas('Enunciado: AF### y A-Dxx-yy del manual, EN### nuevos y VT#### de votaciones.');
export const IdFuente = idMayusculas('Fuente: AFI-#### del manual y F-#### nuevas.');
export const IdCaso = z.string().regex(/^CA-\d{3}$/).meta({ description: 'Caso del banco: CA-001…' });
export const IdOpcion = z.string().regex(/^CA-\d{3}-[a-e]$/).meta({ description: 'Opción de un caso: CA-001-a…CA-001-e.' });
export const IdSituacion = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  .meta({ description: 'Situación de «Tu situación», en minúsculas con guiones.' });
export const IdTexto = z
  .string()
  .regex(/^[a-z0-9]+(?:[.-][a-z0-9]+)*$/)
  .meta({ description: 'Clave de un texto de la interfaz: llegada.titulo…' });
export const Idioma = z.enum(['es', 'ca', 'eu', 'gl']).meta({ description: 'Lenguas de la web (D-009).' });

export const Valor = z
  .number()
  .min(-2)
  .max(2)
  .meta({ description: 'Valor en un eje, de −2 a +2. El signo es una convención y nunca se muestra.' });

export const Intervalo = z
  .tuple([z.number(), z.number()])
  .refine(([desde, hasta]) => desde <= hasta, 'El intervalo va de menor a mayor')
  .meta({ description: 'Intervalo [desde, hasta].' });

const Direccion = z
  .union([z.literal(1), z.literal(-1)])
  .meta({ description: '+1: estar de acuerdo empuja hacia +2; −1: hacia −2.' });

// ── Procedencia, validación humana y citas ────────────────────────────────────

export const Validacion = z
  .strictObject({
    estado: z.enum(['pendiente', 'validada', 'corregida', 'rechazada']),
    rol: z
      .enum(['politologo', 'panel', 'abogado'])
      .optional()
      .meta({ description: 'Quién valida: una persona, por su rol y nunca por su nombre. Una IA no valida lo que codifica otra IA (D-017).' }),
    fecha: FechaISO.optional(),
    nota: texto(1000).optional(),
  })
  .refine((v) => v.estado === 'pendiente' || (v.rol !== undefined && v.fecha !== undefined), 'Una validación hecha lleva rol y fecha');

export const Procedencia = z
  .strictObject({
    codificacion: z.enum(['humana', 'ia']),
    modelos: z.array(texto(120)).optional().meta({ description: 'Qué IA codificó y en qué fase (p. ej., «manual A: Claude»).' }),
    validacion: Validacion,
  })
  .meta({ description: 'Quién produjo el dato y si lo ha validado una persona. Lo codificado por IA y pendiente se marca en pantalla.' });

export const Cita = z.strictObject({
  fuenteId: IdFuente,
  localizador: texto(500).optional().meta({ description: 'Página, artículo, votación…' }),
  cita: texto(1000).optional().meta({ description: 'Fragmento literal breve.' }),
});

// ── Cabecera de cada archivo ──────────────────────────────────────────────────

export const TipoArchivo = z.enum([
  'ejes',
  'candidaturas',
  'enunciados',
  'posiciones',
  'casos',
  'situaciones',
  'textos',
  'fuentes',
  'versiones',
  'legislatura',
  'terminos-vetados',
  'medidas',
  'opiniones',
  'registro',
  'resultado',
]);

export const Meta = z.strictObject({
  tipo: TipoArchivo,
  version: VersionSemantica.meta({ description: 'Versión de este archivo.' }),
  contrato: VersionSemantica.meta({ description: 'Versión del contrato con la que valida.' }),
  fecha: FechaISO,
  generadoPor: texto(200).meta({ description: 'Script de factory/ que lo genera, o «a mano» en content/.' }),
  datosDeEjemplo: z.boolean().meta({ description: 'true solo en data/ejemplo/: datos inventados.' }),
  aviso: texto(500).optional().meta({ description: 'Aviso que la web enseña con estos datos.' }),
});

// ── Ejes, bloques y temas ─────────────────────────────────────────────────────

export const Polo = z.strictObject({
  etiqueta: texto(200).meta({ description: 'Mismo molde en los dos polos y sin palabras de bloque.' }),
  ancla: texto(600),
});

export const Eje = z.strictObject({
  id: IdEje,
  nombre: texto(80),
  definicion: texto(400),
  polos: z.strictObject({ menos2: Polo, mas2: Polo }),
  ancla0: texto(600),
  procedencia: Procedencia.optional(),
  uso: z
    .enum(['comparable', 'personal', 'pruebas'])
    .meta({ description: 'comparable: entra en la comparación; personal: solo para conocerte; pruebas: eje nuevo, fuera de la comparación.' }),
  orientacion: z
    .enum(['directa', 'invertida', 'sorteo'])
    .meta({ description: 'Cómo se dibuja: directa, con −2 a la izquierda; invertida; o sorteada por persona.' }),
});

export const Bloque = z.strictObject({ id: IdBloque, nombre: texto(80) });

export const Tema = z.strictObject({
  id: IdTema,
  nombre: texto(120),
  bloqueId: IdBloque,
  ejes: z.array(IdEje).min(1),
});

export const ArchivoEjes = z.strictObject({
  meta: Meta,
  ejes: z.array(Eje).min(1),
  bloques: z.array(Bloque).min(1),
  temas: z.array(Tema).min(1),
});

// ── Candidaturas, enunciados y posiciones ─────────────────────────────────────

export const Candidatura = z.strictObject({
  id: IdCandidatura,
  nombre: texto(200),
  siglas: texto(60),
  ambito: z.enum(['estatal', 'territorial']).optional().meta({ description: 'Si no consta con fuente, se omite.' }),
  provincias: z.array(texto(80)).optional().meta({ description: 'Dónde se presentó, si se conoce.' }),
  fuentes: z.array(Cita).min(1),
});

export const ArchivoCandidaturas = z.strictObject({ meta: Meta, candidaturas: z.array(Candidatura).min(1) });

export const Enunciado = z.strictObject({
  id: IdEnunciado,
  texto: texto(400),
  temaId: IdTema,
  ejeId: IdEje,
  direccion: Direccion,
  ejeSecundario: z.strictObject({ ejeId: IdEje, direccion: Direccion, peso: z.number().gt(0).lte(1) }).optional(),
  origen: z.enum(['manual29n', 'votacion', 'nuevo']),
  fuentes: z.array(Cita),
  explicacion: texto(2000).optional().meta({ description: 'Qué está en juego, en términos neutrales.' }),
  argumentos: z
    .strictObject({ aFavor: texto(2000), enContra: texto(2000) })
    .optional()
    .meta({ description: 'La mejor razón a favor y en contra, con el mismo molde.' }),
  contexto: texto(1000).optional().meta({ description: 'Contexto para entender el enunciado (test del 29-N).' }),
  opcionesRazonadas: z
    .array(z.strictObject({ valor: z.number().int().min(-2).max(2), texto: texto(600) }))
    .optional()
    .meta({ description: 'Respuestas razonadas del test del 29-N, de −2 (muy en contra) a +2 (muy a favor).' }),
  test29n: z.strictObject({ numero: z.number().int().min(1).max(40) }).optional().meta({ description: 'Número en el test de 40 del 29-N.' }),
  procedencia: Procedencia.optional().meta({ description: 'Si lo redactó una IA, su validación humana.' }),
  aptoProyeccion: z.boolean().optional().meta({
    description:
      'false: el método descarta el enunciado para situar posturas en su eje (duplicado, mide otra cosa o no ordena el eje). Se conserva para leerlo y trazarlo, pero no sirve de ancla en la comparación (CC-001). Si falta, es apto.',
  }),
});

export const ArchivoEnunciados = z.strictObject({ meta: Meta, enunciados: z.array(Enunciado).min(1) });

export const Posicion = z
  .strictObject({
    candidaturaId: IdCandidatura,
    enunciadoId: IdEnunciado,
    canal: z.enum(['programa', 'votos', 'declaraciones', 'sintesis']),
    valor: z.number().min(-2).max(2).nullable().meta({
      description:
        'Acuerdo con el enunciado, de −2 (muy en contra) a +2 (muy a favor); en el eje cuenta valor × dirección del enunciado. null: sin posición documentada (un vacío no es un 0 y una abstención es una postura desconocida).',
    }),
    margen: z.number().min(0).max(4).nullable().meta({ description: 'Margen en la escala del eje; null si no hay valor.' }),
    legislatura: z
      .string()
      // Grafía romana canónica (XIV, no XIIII): dos grafías del mismo número serían dos legislaturas distintas (C-210).
      .regex(/^(?=[IVXLC])(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/)
      .optional()
      .meta({ description: 'Solo en el canal «votos»: legislatura de la votación, en números romanos. Distingue el voto histórico del de la legislatura en curso.' }),
    confianza: z.enum(['alta', 'media', 'baja', 'sin-evidencia']),
    cita: Cita.optional(),
    declaracion: z
      .string()
      .regex(/^DEC-\d{4}$/)
      .optional()
      .meta({
        description:
          'Declaración de la candidatura que esta posición comparte con otras (C-204, motor 0.9.0): la fábrica la pone cuando una revisión humana juzga que dos citas distintas son la misma afirmación o el mismo compromiso dicho dos veces (paráfrasis). Las posiciones de la misma candidatura con la misma declaración cuentan como un solo respaldo y pesan una vez en cada caso, igual que la misma cita literal. Solo en posiciones declaradas con valor; nunca en votos.',
      }),
    procedencia: Procedencia,
  })
  .superRefine((p, ctx) => {
    if (p.declaracion !== undefined && (p.canal === 'votos' || p.valor === null))
      ctx.addIssue({ code: 'custom', path: ['declaracion'], message: 'Solo una posición declarada con valor comparte declaración' });
    if (p.canal === 'votos' && p.legislatura === undefined) ctx.addIssue({ code: 'custom', path: ['legislatura'], message: 'Un voto lleva la legislatura de la votación' });
    if (p.canal !== 'votos' && p.legislatura !== undefined) ctx.addIssue({ code: 'custom', path: ['legislatura'], message: 'Solo el canal «votos» lleva legislatura' });
    if (p.valor === null) {
      if (p.margen !== null) ctx.addIssue({ code: 'custom', path: ['margen'], message: 'Sin valor no hay margen' });
      if (p.confianza !== 'sin-evidencia') ctx.addIssue({ code: 'custom', path: ['confianza'], message: 'Sin valor, la confianza es «sin-evidencia»' });
    } else {
      if (p.margen === null) ctx.addIssue({ code: 'custom', path: ['margen'], message: 'Una posición documentada lleva margen' });
      if (p.cita === undefined) ctx.addIssue({ code: 'custom', path: ['cita'], message: 'Una posición documentada lleva su cita' });
      if (p.confianza === 'sin-evidencia') ctx.addIssue({ code: 'custom', path: ['confianza'], message: 'Con valor, la confianza no puede ser «sin-evidencia»' });
      if (p.canal === 'votos' && Math.abs(p.valor) > 1) ctx.addIssue({ code: 'custom', path: ['valor'], message: 'El voto vale como mucho ±1' });
      if (p.canal === 'votos' && p.valor === 0) ctx.addIssue({ code: 'custom', path: ['valor'], message: 'Una abstención es una postura desconocida: null, no 0' });
    }
  });

export const ArchivoPosiciones = z.strictObject({ meta: Meta, posiciones: z.array(Posicion) });

// ── Casos, opciones, variantes y situaciones ──────────────────────────────────

export const ValorOpcion = z.strictObject({
  principal: Valor.meta({ description: 'Valor en el eje del caso.' }),
  secundario: z
    .strictObject({ ejeId: IdEje, valor: Valor, peso: z.number().gt(0).lte(1) })
    .optional()
    .meta({ description: 'Valor en otro eje, con su peso, si procede.' }),
});

export const Opcion = z.strictObject({
  id: IdOpcion,
  texto: texto(300),
  razon: texto(300).meta({ description: 'Su mejor razón.' }),
  precio: texto(300).meta({ description: 'Su precio: «…, aunque…».' }),
  valor: ValorOpcion,
});

export const VarianteOpcion = z.strictObject({
  id: IdOpcion,
  texto: texto(300).optional(),
  razon: texto(300).optional(),
  precio: texto(300).optional(),
});

export const Variante = z
  .strictObject({
    situacionId: IdSituacion,
    escena: texto(1200),
    pregunta: texto(300).optional(),
    opciones: z.array(VarianteOpcion).optional(),
  })
  .meta({ description: 'La misma pregunta vista desde una situación. Comparte el ID del caso y de sus opciones, y nunca sale del dispositivo.' });

export const Caso = z
  .strictObject({
    id: IdCaso,
    version: entero(1),
    temaId: IdTema,
    ejeId: IdEje,
    escena: texto(1200),
    pregunta: texto(300),
    opciones: z.array(Opcion).min(4).max(5),
    hermanoId: IdCaso.optional().meta({ description: 'Caso hermano, con la perspectiva cruzada.' }),
    decisionId: z
      .string()
      .regex(/^[A-Z0-9][A-Z0-9-]{0,39}$/, 'Un ID de decisión va en mayúsculas, cifras y guiones')
      .optional()
      .meta({
        description:
          'Decisión que pide el caso (CC-004). Dos casos del mismo eje con el mismo ID piden la misma decisión con otras palabras y, para la firmeza del informe, cuentan una vez. Sin ID, solo se agrupan dos hermanos con la misma pregunta y las mismas opciones.',
      }),
    anclas: z.array(IdEnunciado).meta({ description: 'Enunciados documentados que lo anclan.' }),
    variantes: z.array(Variante).optional(),
    expres: z.boolean().meta({ description: 'Forma parte del conjunto fijo de la versión exprés.' }),
    ola: entero(1),
    porQueMide: texto(600).optional(),
    riesgoSesgo: texto(600).optional(),
    procedencia: Procedencia,
  })
  .superRefine((c, ctx) => {
    const ids = c.opciones.map((o) => o.id);
    if (new Set(ids).size !== ids.length) ctx.addIssue({ code: 'custom', path: ['opciones'], message: 'Opciones repetidas' });
    ids.forEach((id, i) => {
      if (!id.startsWith(`${c.id}-`)) ctx.addIssue({ code: 'custom', path: ['opciones', i, 'id'], message: `La opción ${id} no es del caso ${c.id}` });
    });
    c.opciones.forEach((o, i) => {
      if (o.valor.secundario?.ejeId === c.ejeId) {
        ctx.addIssue({ code: 'custom', path: ['opciones', i, 'valor', 'secundario'], message: 'El eje secundario no puede ser el del caso' });
      }
    });
    if (c.hermanoId === c.id) ctx.addIssue({ code: 'custom', path: ['hermanoId'], message: 'Un caso no es hermano de sí mismo' });
    const situaciones = new Set<string>();
    (c.variantes ?? []).forEach((v, i) => {
      if (situaciones.has(v.situacionId)) ctx.addIssue({ code: 'custom', path: ['variantes', i], message: `Dos variantes para ${v.situacionId}` });
      situaciones.add(v.situacionId);
      (v.opciones ?? []).forEach((o, j) => {
        if (!ids.includes(o.id)) ctx.addIssue({ code: 'custom', path: ['variantes', i, 'opciones', j], message: `La variante usa una opción que no existe: ${o.id}` });
      });
    });
  });

export const ArchivoCasos = z.strictObject({ meta: Meta, casos: z.array(Caso) });

export const Situacion = z.strictObject({
  id: IdSituacion,
  grupo: IdSituacion.meta({ description: 'Pregunta de «Tu situación» a la que pertenece (p. ej., vivienda).' }),
  texto: texto(200),
});

export const ArchivoSituaciones = z.strictObject({ meta: Meta, situaciones: z.array(Situacion) });

// ── Respuestas y registro de la persona (solo en su dispositivo) ──────────────

const baseRespuesta = {
  casoId: IdCaso,
  casoVersion: entero(1),
  momento: z.iso.datetime({ offset: true }).optional().meta({ description: 'Lo pone la web al guardar; el motor no lo usa.' }),
};

export const Respuesta = z.discriminatedUnion('tipo', [
  z.strictObject({ tipo: z.literal('opcion'), ...baseRespuesta, opcionId: IdOpcion }),
  z
    .strictObject({
      tipo: z.literal('libre'),
      ...baseRespuesta,
      texto: texto(1000).meta({ description: '«Lo diría de otra forma»: nunca sale del dispositivo salvo para el informe con IA o el lector del texto libre, con consentimiento.' }),
      parecidaA: z.array(IdOpcion).min(1).max(2).meta({ description: 'La opción a la que se parece, o las dos entre las que queda (punto intermedio).' }),
      propuestaIA: z.boolean().meta({ description: 'true si la IA lo propuso y la persona lo confirmó.' }),
    }),
  z.strictObject({ tipo: z.literal('no-claro'), ...baseRespuesta }),
  z.strictObject({ tipo: z.literal('saltar'), ...baseRespuesta }),
]);

export const Registro = z
  .strictObject({
    meta: Meta,
    idioma: Idioma,
    bancoVersion: VersionSemantica,
    respuestas: z.array(Respuesta),
    importancias: z.record(IdBloque, z.number().min(0)).meta({ description: 'Reparto del peso entre bloques; el motor lo normaliza.' }),
    situaciones: z
      .array(IdSituacion)
      .meta({ description: 'Contexto personal: nunca mueve la posición. Solo sale del dispositivo si la persona lo pide para su informe con IA (spec/producto-v2.md §5).' }),
    orientaciones: z
      .record(IdEje, z.enum(['directa', 'invertida']))
      .optional()
      .meta({ description: 'Orientación sorteada para los ejes con orientación «sorteo», fija para la persona.' }),
    ciegas: z
      .strictObject({ letras: z.record(IdCandidatura, z.string().regex(/^[A-Z]$/)) })
      .optional()
      .meta({ description: 'Letras de la comparación a ciegas, sorteadas una vez y fijas para la persona.' }),
  })
  .superRefine((r, ctx) => {
    const vistos = new Set<string>();
    r.respuestas.forEach((resp, i) => {
      if (vistos.has(resp.casoId)) ctx.addIssue({ code: 'custom', path: ['respuestas', i], message: `Dos respuestas para ${resp.casoId}` });
      vistos.add(resp.casoId);
      const opciones = resp.tipo === 'opcion' ? [resp.opcionId] : resp.tipo === 'libre' ? resp.parecidaA : [];
      opciones.forEach((op) => {
        if (!op.startsWith(`${resp.casoId}-`)) ctx.addIssue({ code: 'custom', path: ['respuestas', i], message: `${op} no es una opción de ${resp.casoId}` });
      });
    });
    const letras = Object.values(r.ciegas?.letras ?? {});
    if (new Set(letras).size !== letras.length) ctx.addIssue({ code: 'custom', path: ['ciegas'], message: 'Letras repetidas' });
  });

// ── Resultado del motor ───────────────────────────────────────────────────────

export const PosicionPersona = z.strictObject({
  ejeId: IdEje,
  informable: z.boolean().meta({ description: 'false con menos de dos respuestas en el eje: no se informa.' }),
  valor: Valor.nullable(),
  intervalo: Intervalo.nullable().meta({ description: 'Intervalo del 90 % por remuestreo de casos con semilla fija.' }),
  respuestas: entero(),
  noClaro: entero(),
});

export const ComparacionCandidatura = z.strictObject({
  candidaturaId: IdCandidatura,
  apta: z.boolean().meta({ description: 'false si no llega a la cobertura mínima: no recibe porcentaje y se dice por qué.' }),
  coincidencia: z.number().min(0).max(100).nullable(),
  intervalo: Intervalo.nullable(),
  casosComunes: entero(),
  ejesComparables: entero(),
  coberturaPorEje: z
    .array(z.strictObject({ ejeId: IdEje, casos: entero(), conRespaldo: entero() }))
    .optional()
    .meta({
      description:
        'CC-006: por cada eje comparable, en el orden del archivo de ejes y con ceros, los casos en común y cuántos tienen respaldo distinto. Un eje cuenta en ejesComparables si conRespaldo llega al mínimo. Opcional: los resultados anteriores al motor 0.5.0 no lo traen.',
    }),
  porTema: z.array(z.strictObject({ temaId: IdTema, coincidencia: z.number().min(0).max(100).nullable(), casos: entero() })),
  puestos: z
    .strictObject({ principal: entero(1), euclidea: entero(1), acuerdos: entero(1) })
    .nullable()
    .meta({ description: 'Puesto con cada uno de los tres métodos de contraste.' }),
});

export const Resultado = z.strictObject({
  meta: Meta,
  versiones: z.strictObject({ motor: VersionSemantica, contrato: VersionSemantica, banco: VersionSemantica, datos: VersionSemantica }),
  semilla: z.number().int(),
  ejes: z.array(PosicionPersona),
  comparacion: z
    .strictObject({
      candidaturas: z.array(ComparacionCandidatura),
      empate: z.boolean().meta({ description: 'Si hay empate, la web dice que no hay un partido tuyo.' }),
      empatadas: z.array(IdCandidatura),
    })
    .nullable(),
  sinComparacion: z.enum(['nada-claro', 'cobertura-insuficiente', 'sin-respuestas']).optional(),
  criterioPropio: z
    .array(z.strictObject({ casoId: IdCaso, candidaturaId: IdCandidatura, distancia: z.number().min(0).max(4) }))
    .meta({ description: 'Dónde te separas de la propuesta más cercana.' }),
  coincidenciasLejanas: z
    .array(z.strictObject({ casoId: IdCaso, candidaturaId: IdCandidatura }))
    .meta({ description: 'Tus coincidencias con las propuestas más lejanas.' }),
  puentes: z
    .array(z.strictObject({ temaId: IdTema, casos: z.array(IdCaso).min(1) }))
    .meta({ description: 'Temas en los que coincides con quien está lejos de ti en el mapa.' }),
});

// ── Textos, fuentes, versiones, legislatura y términos vetados ────────────────

export const Texto = z.strictObject({
  id: IdTexto,
  tipo: z.enum(['boton', 'titulo', 'lema', 'texto', 'aviso', 'glosario']).meta({ description: 'Botones, títulos y lemas pasan además la regla de D-022.' }),
  es: texto(2000),
  ca: texto(2000).optional(),
  eu: texto(2000).optional(),
  gl: texto(2000).optional(),
  contexto: texto(300).optional().meta({ description: 'Para quien traduce.' }),
});

export const ArchivoTextos = z.strictObject({ meta: Meta, textos: z.array(Texto).min(1) });

export const Fuente = z.strictObject({
  id: IdFuente,
  titulo: texto(1000),
  tipo: z.enum(['oficial', 'programa', 'votacion', 'estudio', 'prensa', 'otra']),
  editor: texto(200).optional(),
  url: UrlWeb.optional(),
  fechaConsulta: FechaISO,
  sha256: Sha256.optional(),
  documento: IdFuente.optional().meta({
    description:
      'Fuente que representa el mismo documento cuando está registrado con varios id (otra dirección del mismo archivo, otra captura de la misma página u otra edición del mismo programa). Para la cita única, la misma cita literal en dos fuentes del mismo documento es una sola declaración (C-204). Si falta, la fuente es su propio documento.',
  }),
});

export const ArchivoFuentes = z.strictObject({ meta: Meta, fuentes: z.array(Fuente).min(1) });

export const ArchivoVersiones = z.strictObject({
  meta: Meta,
  actuales: z.strictObject({ contrato: VersionSemantica, motor: VersionSemantica, banco: VersionSemantica, datos: VersionSemantica, textos: VersionSemantica }),
  cambios: z.array(
    z.strictObject({
      fecha: FechaISO,
      pieza: z.enum(['contrato', 'motor', 'banco', 'datos', 'textos']),
      version: VersionSemantica,
      que: texto(500),
    }),
  ),
});

export const ResultadoElectoral = z.strictObject({
  candidaturaId: IdCandidatura,
  nombreOficial: texto(300),
  siglasOficiales: texto(80),
  votos: entero(),
  porcentaje: z.number().min(0).max(100).meta({ description: 'Sobre votos válidos.' }),
  escanos: entero(),
});

export const ArchivoLegislatura = z.strictObject({
  meta: Meta,
  legislatura: texto(20),
  eleccion: z.strictObject({ tipo: z.literal('generales'), camara: z.literal('congreso'), fecha: FechaISO }),
  estado: z.enum(['provisional', 'oficial']).meta({ description: 'provisional: escrutinio del Ministerio del Interior; oficial: escrutinio general o proclamación de la JEC.' }),
  escanosTotales: entero(1),
  participacion: z.number().min(0).max(100).optional(),
  constitucionCortes: FechaISO.optional(),
  resultados: z.array(ResultadoElectoral).min(1),
  referencia: z.array(IdCandidatura).meta({ description: 'Candidaturas de referencia de la comparación (P-009).' }),
  fuentes: z.array(Cita).min(1),
});

export const Medida = z.strictObject({
  id: idMayusculas('Medida del manual del 29-N.'),
  candidaturaId: IdCandidatura,
  temaId: IdTema,
  tipo: z.enum(['medida', 'declaracion', 'objetivo']),
  resumen: texto(2000),
  instrumento: texto(200).optional(),
  calendario: texto(500).optional(),
  coste: texto(500).optional(),
  financiacion: texto(1000).optional(),
  cita: Cita,
  procedencia: Procedencia,
});

export const ArchivoMedidas = z.strictObject({ meta: Meta, medidas: z.array(Medida) });

export const TerminoVetado = z.strictObject({
  id: z.string().regex(/^TV-\d{3}$/),
  termino: texto(200),
  variantes: z.array(texto(200)),
  tipo: z.enum(['nombre', 'sigla', 'lema', 'lider', 'bandera']),
  candidaturas: z.array(IdCandidatura),
  alcance: z
    .enum(['todo', 'principal'])
    .meta({ description: 'todo: vetado en cualquier texto; principal: solo como palabra principal de un botón, un título o un lema.' }),
  fuente: z.strictObject({ titulo: texto(300), url: UrlWeb, fechaConsulta: FechaISO }),
  nota: texto(1000).optional(),
});

export const ArchivoTerminosVetados = z.strictObject({
  meta: Meta,
  criterio: texto(600),
  terminos: z.array(TerminoVetado).min(1),
});

// ── Opiniones reales por electorado (empatía, C-303) ──────────────────────────

export const IdOpinion = z.string().regex(/^OP-\d{4}$/).meta({ description: 'Opinión por electorado: OP-0001…' });

export const CategoriaOpinion = z.strictObject({
  id: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .max(40)
    .meta({ description: 'Código de la respuesta, en minúsculas con guiones.' }),
  etiqueta: texto(300).meta({ description: 'La respuesta tal como la ofrece el estudio, o su paráfrasis.' }),
  sentido: z
    .union([z.literal(-1), z.literal(0), z.literal(1), z.null()])
    .meta({
      description:
        'Hacia qué polo del eje de los casos empuja esta respuesta: −1 hacia −2, +1 hacia +2, 0 en medio; null si no se pronuncia (no sabe, no contesta). Es una convención interna y nunca se muestra.',
    }),
});

export const DistribucionGrupo = z.strictObject({
  candidaturaId: IdCandidatura.meta({ description: 'Electorado: quienes recuerdan haber votado, o tienen intención o simpatía, por esta candidatura.' }),
  etiquetaEstudio: texto(200).meta({
    description: 'Cómo nombra el estudio a este grupo (la categoría de su variable), para comprobar a mano la asignación a la candidatura, también en coaliciones.',
  }),
  baseSinPonderar: entero(1).meta({
    description:
      'Personas entrevistadas del grupo, sin ponderar: casos reales. Una base ponderada publicada no vale aquí; si el estudio solo publica esa, la opinión no se registra.',
  }),
  baseEfectiva: z.number().positive().optional().meta({ description: 'Tamaño efectivo (Kish): obligatorio si la distribución está ponderada y ausente si no lo está.' }),
  proporciones: z
    .array(z.strictObject({ categoria: z.string().max(40), proporcion: z.number().min(0).max(1) }))
    .min(2)
    .meta({ description: 'Una proporción por categoría, de 0 a 1; suman 1 salvo redondeo.' }),
});

export const Opinion = z
  .strictObject({
    id: IdOpinion,
    ejeId: IdEje,
    casos: z.array(IdCaso).min(1).max(2).meta({ description: 'Casos del banco cuya decisión mide la pregunta (un caso y su hermano).' }),
    mide: z
      .enum(['decision', 'mismo-tema'])
      .meta({
        description:
          'decision: quien responde a la pregunta toma en lo esencial la misma decisión que el caso; mismo-tema: solo comparte el tema. Solo las de decision entran en «Lo que creemos del otro» (spec/metodo.md §9).',
      }),
    estudio: z.strictObject({
      fuenteId: IdFuente.meta({ description: 'Fuente de tipo «estudio» con el título, el editor, la dirección y la fecha de consulta.' }),
      numero: texto(40).optional().meta({ description: 'Número o código del estudio en su catálogo.' }),
      campo: z.strictObject({ desde: FechaISO, hasta: FechaISO }).refine((c) => c.desde <= c.hasta, 'El campo va de menor a mayor fecha'),
      muestra: z
        .strictObject({
        ambito: z.enum(['estatal', 'autonomico', 'local']).meta({ description: 'Ámbito territorial de la muestra. No se mezclan ámbitos en un ejercicio.' }),
        territorio: texto(120).optional().meta({ description: 'Comunidad o municipio: obligatorio si el ámbito no es estatal.' }),
        poblacion: texto(300).meta({ description: 'Población a la que representa (por ejemplo, residentes de 18 años o más con nacionalidad española).' }),
        })
        .refine((m) => m.ambito === 'estatal' || m.territorio !== undefined, 'Una muestra no estatal necesita su territorio'),
    }),
    pregunta: z.strictObject({
      codigo: texto(40).optional().meta({ description: 'Número o código de la pregunta en el cuestionario.' }),
      texto: texto(1000),
      escala: texto(200).meta({ description: 'Tipo de respuesta: «dos opciones», «acuerdo de cinco puntos», «escala de 0 a 10 agrupada»…' }),
      literal: z.boolean().meta({ description: 'true si es el texto literal del cuestionario; false si es una paráfrasis.' }),
    }),
    tipoGrupo: z
      .strictObject({
        tipo: z
          .enum(['recuerdo', 'intencion', 'simpatia', 'mixto'])
          .meta({ description: 'mixto: el estudio junta recuerdo e intención; se registra para no perder el dato, pero no entra en el ejercicio.' }),
        eleccion: FechaISO.meta({ description: 'Elección a la que se refiere el recuerdo, la intención o la simpatía.' }),
      })
      .meta({ description: 'Cómo se forman los electorados. No se mezclan tipos ni elecciones en un mismo ejercicio.' }),
    variableGrupo: texto(300).meta({ description: 'Pregunta del estudio con la que se forman los electorados (código y texto o paráfrasis).' }),
    ponderada: z.boolean().meta({ description: 'Si las proporciones están ponderadas por el estudio.' }),
    categorias: z.array(CategoriaOpinion).min(2).meta({ description: 'Las respuestas en el orden del cuestionario.' }),
    grupos: z.array(DistribucionGrupo).min(2).meta({ description: 'Al menos dos electorados: un solo electorado no sirve para el ejercicio (spec/metodo.md §9.2).' }),
    licencia: z.strictObject({
      estado: z
        .enum(['abierta-con-cita', 'con-permiso', 'pendiente'])
        .meta({ description: 'pendiente: no se publica ninguna cifra (C-112).' }),
      referencia: texto(500).meta({ description: 'Condiciones de reutilización o permiso.' }),
      url: UrlWeb.optional().meta({ description: 'Dónde constan las condiciones o el permiso.' }),
      fechaConsulta: FechaISO,
    }),
    procedencia: Procedencia,
  })
  .superRefine((o, ctx) => {
    const ids = o.categorias.map((c) => c.id);
    if (new Set(ids).size !== ids.length) ctx.addIssue({ code: 'custom', path: ['categorias'], message: 'Categoría repetida' });
    const sentidos = new Set(o.categorias.map((c) => c.sentido));
    if (!sentidos.has(-1) || !sentidos.has(1))
      ctx.addIssue({ code: 'custom', path: ['categorias'], message: 'La pregunta necesita respuestas hacia los dos polos' });
    if (!sentidos.has(null))
      ctx.addIssue({
        code: 'custom',
        path: ['categorias'],
        message: 'Falta la categoría de quien no se pronuncia: si el estudio no la publica, la opinión no se registra salvo que se recalcule con microdatos',
      });
    if (new Set(o.casos).size !== o.casos.length) ctx.addIssue({ code: 'custom', path: ['casos'], message: 'Caso repetido' });
    const electorados = o.grupos.map((g) => g.candidaturaId);
    if (new Set(electorados).size !== electorados.length) ctx.addIssue({ code: 'custom', path: ['grupos'], message: 'Electorado repetido' });
    const etiquetas = o.grupos.map((g) => g.etiquetaEstudio);
    if (new Set(etiquetas).size !== etiquetas.length)
      ctx.addIssue({ code: 'custom', path: ['grupos'], message: 'Dos candidaturas con el mismo grupo del estudio' });
    o.grupos.forEach((g, i) => {
      const usadas = g.proporciones.map((p) => p.categoria);
      const iguales = usadas.length === ids.length && new Set(usadas).size === usadas.length && usadas.every((c) => ids.includes(c));
      if (!iguales)
        ctx.addIssue({ code: 'custom', path: ['grupos', i, 'proporciones'], message: 'Una proporción por cada categoría de la pregunta, sin repetir' });
      const suma = g.proporciones.reduce((s, p) => s + p.proporcion, 0);
      if (Math.abs(suma - 1) > 0.02)
        ctx.addIssue({ code: 'custom', path: ['grupos', i, 'proporciones'], message: `Las proporciones suman ${suma.toFixed(3)}, no 1` });
      if (o.ponderada && g.baseEfectiva === undefined)
        ctx.addIssue({ code: 'custom', path: ['grupos', i, 'baseEfectiva'], message: 'Una distribución ponderada necesita el tamaño efectivo' });
      if (!o.ponderada && g.baseEfectiva !== undefined)
        ctx.addIssue({ code: 'custom', path: ['grupos', i, 'baseEfectiva'], message: 'Sin ponderar no hay tamaño efectivo distinto de la base' });
      if (g.baseEfectiva !== undefined && g.baseEfectiva > g.baseSinPonderar)
        ctx.addIssue({ code: 'custom', path: ['grupos', i, 'baseEfectiva'], message: 'El tamaño efectivo no supera la base sin ponderar' });
    });
  })
  .meta({ description: 'Lo que responde cada electorado a una pregunta de un estudio que mide la decisión de unos casos del banco (spec/metodo.md §9).' });

export const ArchivoOpiniones = z.strictObject({ meta: Meta, opiniones: z.array(Opinion) });

// ── Registro de esquemas ──────────────────────────────────────────────────────

/** Esquema de cada archivo según `meta.tipo`. */
export const ESQUEMA_POR_TIPO = {
  ejes: ArchivoEjes,
  candidaturas: ArchivoCandidaturas,
  enunciados: ArchivoEnunciados,
  posiciones: ArchivoPosiciones,
  casos: ArchivoCasos,
  situaciones: ArchivoSituaciones,
  textos: ArchivoTextos,
  fuentes: ArchivoFuentes,
  versiones: ArchivoVersiones,
  legislatura: ArchivoLegislatura,
  'terminos-vetados': ArchivoTerminosVetados,
  medidas: ArchivoMedidas,
  opiniones: ArchivoOpiniones,
  registro: Registro,
  resultado: Resultado,
} as const satisfies Record<z.infer<typeof TipoArchivo>, z.ZodType>;

// ── Tipos para core/ y app/ ───────────────────────────────────────────────────

export type TipoArchivo = z.infer<typeof TipoArchivo>;
export type Meta = z.infer<typeof Meta>;
export type Procedencia = z.infer<typeof Procedencia>;
export type Cita = z.infer<typeof Cita>;
export type Eje = z.infer<typeof Eje>;
export type Bloque = z.infer<typeof Bloque>;
export type Tema = z.infer<typeof Tema>;
export type ArchivoEjes = z.infer<typeof ArchivoEjes>;
export type Candidatura = z.infer<typeof Candidatura>;
export type ArchivoCandidaturas = z.infer<typeof ArchivoCandidaturas>;
export type Enunciado = z.infer<typeof Enunciado>;
export type ArchivoEnunciados = z.infer<typeof ArchivoEnunciados>;
export type Posicion = z.infer<typeof Posicion>;
export type ArchivoPosiciones = z.infer<typeof ArchivoPosiciones>;
export type ValorOpcion = z.infer<typeof ValorOpcion>;
export type Opcion = z.infer<typeof Opcion>;
export type Variante = z.infer<typeof Variante>;
export type Caso = z.infer<typeof Caso>;
export type ArchivoCasos = z.infer<typeof ArchivoCasos>;
export type Situacion = z.infer<typeof Situacion>;
export type ArchivoSituaciones = z.infer<typeof ArchivoSituaciones>;
export type Respuesta = z.infer<typeof Respuesta>;
export type Registro = z.infer<typeof Registro>;
export type PosicionPersona = z.infer<typeof PosicionPersona>;
export type ComparacionCandidatura = z.infer<typeof ComparacionCandidatura>;
export type Resultado = z.infer<typeof Resultado>;
export type Texto = z.infer<typeof Texto>;
export type ArchivoTextos = z.infer<typeof ArchivoTextos>;
export type Fuente = z.infer<typeof Fuente>;
export type ArchivoFuentes = z.infer<typeof ArchivoFuentes>;
export type ArchivoVersiones = z.infer<typeof ArchivoVersiones>;
export type ResultadoElectoral = z.infer<typeof ResultadoElectoral>;
export type ArchivoLegislatura = z.infer<typeof ArchivoLegislatura>;
export type Medida = z.infer<typeof Medida>;
export type ArchivoMedidas = z.infer<typeof ArchivoMedidas>;
export type TerminoVetado = z.infer<typeof TerminoVetado>;
export type ArchivoTerminosVetados = z.infer<typeof ArchivoTerminosVetados>;
export type CategoriaOpinion = z.infer<typeof CategoriaOpinion>;
export type DistribucionGrupo = z.infer<typeof DistribucionGrupo>;
export type Opinion = z.infer<typeof Opinion>;
export type ArchivoOpiniones = z.infer<typeof ArchivoOpiniones>;
