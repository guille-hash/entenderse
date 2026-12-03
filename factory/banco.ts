/**
 * Comprobador del banco de casos (C-202; spec/producto-v2.md §6.1).
 *
 * Dos niveles:
 * - `comprobarCaso`: reglas de redacción y coherencia que vale para cualquier caso,
 *   también los del pueblo de ejemplo.
 * - `comprobarBanco`: además, lo que exige el banco real de una ola (anclas, «por qué mide»,
 *   «riesgo de sesgo», hermanos recíprocos, casos por eje, total y versión exprés).
 *
 * Lo que no se puede comprobar con un programa (que la mitad de las escenas de cada eje
 * favorezca intuitivamente a cada polo, el intercambio de etiquetas, la versión más fuerte
 * de cada opción) queda para la auditoría simétrica de C-203.
 * El esquema (`ArchivoCasos`) y los términos vetados (`factory/vetados.ts`) se comprueban aparte.
 */
import type { ArchivoCasos, ArchivoEjes, Caso } from '../data/schemas/contrato.ts';

export interface Problema {
  casoId: string | null;
  regla: string;
  detalle: string;
}

/** Límites del banco: constantes con nombre para que la especificación y las pruebas digan lo mismo. */
export const REGLAS_BANCO = {
  /** Lectura fácil: frases de menos de 25 palabras. */
  palabrasPorFraseMax: 24,
  /** Opciones de longitud parecida: ±20 % de palabras respecto a la media del caso… */
  toleranciaLongitud: 0.2,
  /** …o, en textos cortos, hasta 2 palabras de diferencia con la media. */
  holguraPalabras: 2,
  casosPorEjeMin: 4,
  totalOla1: [40, 60] as const,
  expresTotal: [18, 22] as const,
  expresPorEjeMin: 2,
} as const;

const palabras = (s: string) => s.split(/\s+/).filter((p) => /[\p{L}\p{N}]/u.test(p)).length;

/** Frases de un texto: corta en punto, interrogación, exclamación, dos puntos y punto y coma, y en saltos de línea. */
export const frases = (s: string) =>
  s
    .split(/(?<=[.?!:;…])\s+|\n+/u)
    .map((f) => f.trim())
    .filter((f) => palabras(f) > 0);

function textosDelCaso(c: Caso): { donde: string; texto: string }[] {
  const t = [
    { donde: 'escena', texto: c.escena },
    { donde: 'pregunta', texto: c.pregunta },
    ...c.opciones.flatMap((o) => [
      { donde: `${o.id}.texto`, texto: o.texto },
      { donde: `${o.id}.razon`, texto: o.razon },
      { donde: `${o.id}.precio`, texto: o.precio },
    ]),
  ];
  for (const v of c.variantes ?? []) {
    t.push({ donde: `variante ${v.situacionId}.escena`, texto: v.escena });
    if (v.pregunta) t.push({ donde: `variante ${v.situacionId}.pregunta`, texto: v.pregunta });
    for (const o of v.opciones ?? [])
      for (const campo of ['texto', 'razon', 'precio'] as const) {
        const x = o[campo];
        if (x) t.push({ donde: `variante ${v.situacionId}.${o.id}.${campo}`, texto: x });
      }
  }
  return t;
}

/** El precio sigue el molde «…, aunque…». La misma prueba para el caso y para lo que muestra cada variante. */
export const sigueMoldePrecio = (precio: string) => /\baunque\b/iu.test(precio);

function longitudesParecidas(valores: number[]): boolean {
  const media = valores.reduce((a, b) => a + b, 0) / valores.length;
  return valores.every((n) => Math.abs(n - media) <= Math.max(media * REGLAS_BANCO.toleranciaLongitud, REGLAS_BANCO.holguraPalabras));
}

/** Reglas que valen para cualquier caso. */
export function comprobarCaso(c: Caso, ejes: ArchivoEjes): Problema[] {
  const p: Problema[] = [];
  const mal = (regla: string, detalle: string) => p.push({ casoId: c.id, regla, detalle });

  const tema = ejes.temas.find((t) => t.id === c.temaId);
  if (!tema) mal('tema', `El tema ${c.temaId} no está en el archivo de ejes`);
  else if (!tema.ejes.includes(c.ejeId)) mal('tema', `El tema ${c.temaId} no incluye el eje ${c.ejeId}`);
  if (!ejes.ejes.some((e) => e.id === c.ejeId)) mal('eje', `El eje ${c.ejeId} no está en el archivo de ejes`);

  for (const { donde, texto } of textosDelCaso(c))
    for (const f of frases(texto))
      if (palabras(f) > REGLAS_BANCO.palabrasPorFraseMax) mal('lectura-facil', `${donde}: frase de ${palabras(f)} palabras: «${f}»`);

  const largos = (campo: (o: Caso['opciones'][number]) => string) => c.opciones.map((o) => palabras(campo(o)));
  if (!longitudesParecidas(largos((o) => o.texto))) mal('longitud', `Textos de las opciones con longitudes dispares: ${largos((o) => o.texto).join(', ')} palabras`);
  const completas = largos((o) => `${o.texto} ${o.razon} ${o.precio}`);
  if (!longitudesParecidas(completas)) mal('longitud', `Opción, razón y precio juntos con longitudes dispares: ${completas.join(', ')} palabras`);

  for (const o of c.opciones) if (!sigueMoldePrecio(o.precio)) mal('precio', `${o.id}: el precio no sigue el molde «…, aunque…»`);

  const valores = c.opciones.map((o) => o.valor.principal);
  if (!valores.some((v) => v > 0) || !valores.some((v) => v < 0)) mal('polos', `Las opciones no llegan a los dos lados del eje: ${valores.join(', ')}`);

  const ids = c.opciones.map((o) => o.id);
  if (new Set(ids).size !== ids.length) mal('opciones', `IDs de opción repetidos: ${ids.join(', ')}`);
  for (const v of c.variantes ?? []) {
    const cambiadas = v.opciones ?? [];
    if (cambiadas.length === 0) continue;
    const idsVariante = cambiadas.map((o) => o.id);
    const mismas = new Set(idsVariante).size === idsVariante.length && idsVariante.length === ids.length && idsVariante.every((id) => ids.includes(id));
    if (!mismas) {
      mal('variante', `${v.situacionId} cambia las opciones ${idsVariante.join(', ')}: si cambia opciones, las cambia todas por igual, una vez cada una y con los ID del caso (${ids.join(', ')})`);
      continue;
    }
    // Lo que se muestra con la variante es la opción del caso con los campos que la variante sustituye:
    // el precio y las longitudes se comprueban sobre ese resultado, no sobre los fragmentos.
    const combinadas = c.opciones.map((o) => ({ ...o, ...Object.fromEntries(Object.entries(cambiadas.find((x) => x.id === o.id)!).filter(([, x]) => x !== undefined)) }));
    const textos = combinadas.map((o) => palabras(o.texto));
    if (!longitudesParecidas(textos)) mal('longitud', `variante ${v.situacionId}: textos de las opciones con longitudes dispares: ${textos.join(', ')} palabras`);
    const juntas = combinadas.map((o) => palabras(`${o.texto} ${o.razon} ${o.precio}`));
    if (!longitudesParecidas(juntas)) mal('longitud', `variante ${v.situacionId}: opción, razón y precio juntos con longitudes dispares: ${juntas.join(', ')} palabras`);
    for (const o of combinadas) if (!sigueMoldePrecio(o.precio)) mal('precio', `variante ${v.situacionId}, ${o.id}: el precio no sigue el molde «…, aunque…»`);
  }
  return p;
}

/** Lo que el comprobador necesita de cada enunciado. */
export interface EnunciadoAncla {
  ejeId: string | null;
  /** false: no sirve para proyectar posturas (CC-001); el ancla queda como contexto. */
  aptoProyeccion?: boolean;
}

/** Reglas del banco real de una ola, sobre todos sus archivos juntos. */
export function comprobarBanco(archivos: ArchivoCasos[], ejes: ArchivoEjes, enunciados: ReadonlyMap<string, EnunciadoAncla>, ola = 1): Problema[] {
  const casos = archivos.flatMap((a) => a.casos);
  const p: Problema[] = [];
  const mal = (casoId: string | null, regla: string, detalle: string) => p.push({ casoId, regla, detalle });

  const porId = new Map<string, Caso>();
  for (const c of casos) {
    if (porId.has(c.id)) mal(c.id, 'id', 'Caso repetido');
    porId.set(c.id, c);
  }

  for (const c of casos) {
    p.push(...comprobarCaso(c, ejes));
    if (c.ola !== ola) mal(c.id, 'ola', `Es de la ola ${c.ola}, no de la ${ola}`);
    if (!c.porQueMide) mal(c.id, 'por-que-mide', 'Falta «por qué mide»');
    if (!c.riesgoSesgo) mal(c.id, 'riesgo-sesgo', 'Falta «riesgo de sesgo»');
    if (c.anclas.length === 0) mal(c.id, 'anclas', 'Sin enunciados que lo anclen');
    for (const a of c.anclas) if (!enunciados.has(a)) mal(c.id, 'anclas', `El enunciado ${a} no existe`);
    // Un ancla repetida pesaría el doble en la media del motor y podría invertir el signo del caso (X-205).
    const repetidas = c.anclas.filter((a, i) => c.anclas.indexOf(a) !== i);
    if (repetidas.length > 0) mal(c.id, 'anclas', `Anclas repetidas: ${[...new Set(repetidas)].join(', ')}`);
    if (c.anclas.length > 0 && !c.anclas.some((a) => enunciados.get(a)?.ejeId === c.ejeId))
      mal(c.id, 'anclas', `Ningún ancla es del eje ${c.ejeId}`);
    // En un eje comparable, el motor solo proyecta con anclas aptas (CC-001): sin ninguna, el caso
    // no aporta nada a la comparación aunque cite enunciados del eje.
    else if (ejes.ejes.find((e) => e.id === c.ejeId)?.uso === 'comparable'
      && !c.anclas.some((a) => { const e = enunciados.get(a); return e?.ejeId === c.ejeId && e.aptoProyeccion !== false; }))
      mal(c.id, 'anclas', `Ningún ancla del eje ${c.ejeId} sirve para proyectar (aptoProyeccion: false): el caso no cuenta en la comparación`);
    if (!c.hermanoId) mal(c.id, 'hermano', 'Sin caso hermano');
    else {
      const h = porId.get(c.hermanoId);
      if (!h) mal(c.id, 'hermano', `El hermano ${c.hermanoId} no está en el banco`);
      else if (h.hermanoId !== c.id) mal(c.id, 'hermano', `${c.hermanoId} no lo tiene a él como hermano`);
      else if (h.ejeId !== c.ejeId) mal(c.id, 'hermano', `Su hermano ${h.id} es de otro eje (${h.ejeId})`);
    }
  }

  const [minimo, maximo] = REGLAS_BANCO.totalOla1;
  if (casos.length < minimo || casos.length > maximo) mal(null, 'total', `${casos.length} casos; la ola ${ola} tiene de ${minimo} a ${maximo}`);
  const expres = casos.filter((c) => c.expres);
  const [eMin, eMax] = REGLAS_BANCO.expresTotal;
  if (expres.length < eMin || expres.length > eMax) mal(null, 'expres', `${expres.length} casos en la versión exprés; deben ser de ${eMin} a ${eMax}`);

  // Los diez ejes del mapa; D11 está en pruebas (spec/producto-v2.md §6.2) y no se exige.
  for (const e of ejes.ejes.filter((x) => x.id !== 'D11')) {
    const n = casos.filter((c) => c.ejeId === e.id).length;
    if (n < REGLAS_BANCO.casosPorEjeMin) mal(null, 'por-eje', `${e.id}: ${n} casos; hacen falta al menos ${REGLAS_BANCO.casosPorEjeMin}`);
    const ne = expres.filter((c) => c.ejeId === e.id).length;
    if (ne < REGLAS_BANCO.expresPorEjeMin) mal(null, 'expres', `${e.id}: ${ne} casos en la exprés; hacen falta al menos ${REGLAS_BANCO.expresPorEjeMin}`);
  }
  return p;
}
