import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import type { Posicion } from '../../data/schemas/contrato.ts';
import {
  anotarParafrasis,
  aplicarRevision,
  aprobacionDe,
  ARCHIVO_FIABILIDAD,
  ARCHIVOS_PERMITIDOS,
  aptitudEjes,
  ASIGNACION,
  comprobarAsignacion,
  comprobarCodebook,
  comprobarPolos,
  comprobarResultado,
  comprobarRevision,
  generar,
  huellaPaquete,
  huellaTexto,
  legislaturaDeVotacion,
  leerCsv,
  migrar,
  RUTA_APROBADA,
  sinNombres,
  validar,
  type Entrada,
} from '../../factory/migrar-29n.ts';

// Migración del 29-N (C-103 y C-104) con un paquete inventado: la CI no tiene el repo
// privado entenderse-fuentes, así que aquí se prueban las reglas, no los datos reales.
// Los datos reales de data/*.json los valida tests/datos/contrato.test.ts.
const paquete: Entrada['paquete'] = {
  'ejes.csv': [
    'eje_id,nombre,definicion,polo_menos2,polo_mas2,ancla_menos2,ancla_0,ancla_mas2',
    'D01,Eje uno,Definición inventada.,polo menos,polo más,Ancla menos.,Ancla cero.,Ancla más.',
    'D04,Eje cuatro,Otra definición.,un lado,otro lado,Ancla A.,Ancla B.,Ancla C.',
  ].join('\n'),
  'dimensiones_y_prioridades.csv': ['dimension,nombre,peso_estructural', 'T01,Tema uno,9', 'T05,"Tema cinco, con coma",4'].join('\r\n'),
  'afirmaciones.csv': [
    'afirmacion_id,texto,dimension_tematica,eje_id,eje_secundario,direccion,explicacion_neutral,argumento_a_favor,argumento_en_contra,apto_proyeccion,motivo_proyeccion',
    'AF001,Un enunciado inventado.,T01,D01,,1,Qué está en juego.,A favor.,En contra.,sí,',
    'A-D04-01,"Otro enunciado, con «comillas» y ""dobles"".",T05,D04,D01,-1,,,,no,Casi duplicado de otro enunciado.',
  ].join('\n'),
  'test_40.csv': ['numero,afirmacion_id,eje,tema,texto,signo,uso,candidaturas_con_cita', '1,AF001,D01,T01,x,1,reflexión,2'].join('\n'),
  'posiciones.csv': [
    'candidatura,afirmacion_id,posicion_programa,posicion_votos,posicion_declaraciones,posicion_final,confianza,cita,pagina,url,modelos_sostienen_final',
    'LISTA-A,AF001,2,,,2,alta,Cita uno.,p. 3,https://example.org/programa-a,solo A',
    'LISTA-A,A-D04-01,,,,,sin evidencia,,,https://example.org/programa-a,ninguno',
    'EH BILDU,AF001,-1,1,,-1,media,Cita dos.,p. 7,https://example.org/programa-b,ambos',
    'EH BILDU,A-D04-01,0,,,0,baja,Cita tres.,p. 8,https://example.org/programa-b,solo B',
    'LISTA-C,AF001,,-1,,-1,media,,"Congreso, votación 4",https://example.org/votaciones/Leg15/Sesion001/Votacion004/VOT.json,solo A',
  ].join('\n'),
  'medidas.csv': [
    'medida_id,candidatura,resumen,pagina,tipo,instrumento,calendario,coste_declarado,financiacion_declarada,url,dimension_sintesis',
    'M-A-001,LISTA-A,Una medida inventada.,4,medida concreta,ley_ordinaria,,,,https://example.org/programa-a,T01',
    'M-B-001,EH BILDU,Un objetivo inventado.,9,objetivo,,2027,,,https://example.org/programa-b,T05',
    'M-B-002,EH BILDU,Sin tema válido.,1,objetivo,,,,,https://example.org/programa-b,DT99',
    'M-B-003,EH BILDU,Sin fuente localizable.,1,objetivo,,,,,https://example.org/otra,T05',
  ].join('\n'),
  'fuentes.csv': ['fuente_id,titulo,url,fecha_consulta,tipo', 'AFI-0001,Programa inventado A,https://example.org/programa-a,2026-11-20,documento de candidatura', 'AFI-0002,Votación inventada,https://example.org/votaciones/Leg15/Sesion001/Votacion004/VOT.json,2026-11-20,organismo público'].join('\n'),
  'versiones_programas.csv': [
    'candidatura,titulo,version,fecha_consulta,url,paginas,sha256,edicion,fecha_presentacion,fecha_metadatos_fichero,documento_id',
    `EH BILDU,Programa inventado B,v1,2026-11-19,https://example.org/programa-b,10,${'a'.repeat(64)},,,,DOC-abc123`,
  ].join('\n'),
};
/** Tabla de fiabilidad inventada: D04 pasa la regla de aptitud y D01 no. */
const fiabilidad = [
  'eje,apto_fase2,razon,alfa_proyectable_antes,n_proyectable,preguntas_proyectables_con_par,candidaturas_con_par',
  'D01,no,Menos de cinco pares.,0.9,4,2,4',
  'D04,sí,Supera el umbral.,0.7,14,3,10',
].join('\n');
const entrada: Entrada = {
  paquete,
  fiabilidad,
  opciones: { '1': { contexto: 'Contexto inventado.', opciones: [-2, -1, 0, 1, 2].map((v) => ({ v, texto: `Opción ${v}.` })) } },
  congreso: [
    'candidatura_id,nombre_oficial,siglas_oficiales,votos,porcentaje_votos_validos,escanos,fuente_url,fecha_consulta,estado',
    'LISTA-A,LISTA A,LA,1000,60.00,3,https://example.org/resultados,2026-12-01,provisional',
    'EH,LISTA B,LB,500,30.00,2,https://example.org/resultados,2026-12-01,provisional',
    'LISTA-C,LISTA C,LC,100,6.00,0,https://example.org/resultados,2026-12-01,provisional',
  ].join('\n'),
  generales: [
    'clave,valor,siglas,fuente_id,fuente_titulo,fuente_url,fecha_consulta',
    'escanos,5,,F-RES-29N,,https://example.org/resultados,2026-12-01',
    'participacion,70.5,,F-RES-29N,,https://example.org/resultados,2026-12-01',
    'constitucion,2026-12-23,,F-BOE-X,Decreto inventado,https://example.org/boe,2026-12-01',
  ].join('\n'),
};

describe('migración del 29-N', () => {
  const salida = migrar(entrada);
  const a = salida.archivos as Record<string, any>;

  it('solo lee archivos sin datos personales', () => {
    for (const archivo of ARCHIVOS_PERMITIDOS) expect(archivo).not.toMatch(/candidat|curricul|equipo|persona|perfil|probabilidad|evidencia/i);
  });

  it('el resultado cumple el contrato y su integridad', () => {
    expect(() => validar(salida.archivos)).not.toThrow();
  });

  it('lee CSV con comillas, comas, comillas dobles y CRLF', () => {
    expect(leerCsv('a,b\r\n"x, y","dice ""hola"""\r\n')).toEqual([{ a: 'x, y', b: 'dice "hola"' }]);
    expect(a['enunciados.json'].enunciados.find((e: any) => e.id === 'A-D04-01').texto).toBe('Otro enunciado, con «comillas» y "dobles".');
  });

  it('candidaturas: identificadores del contrato, nombres oficiales y las que solo están en los resultados', () => {
    expect(a['candidaturas.json'].candidaturas.map((c: any) => c.id)).toEqual(['EH', 'LISTA-A', 'LISTA-C']);
    expect(a['candidaturas.json'].candidaturas.find((c: any) => c.id === 'EH')).toMatchObject({ nombre: 'LISTA B', siglas: 'LB' });
  });

  it('posiciones: un vacío no se migra, el margen sale de la confianza y todo queda pendiente de validación', () => {
    const p = a['posiciones.json'].posiciones.filter((x: any) => x.canal === 'sintesis');
    expect(p).toHaveLength(3);
    expect(p.find((x: any) => x.candidaturaId === 'LISTA-A')).toMatchObject({ canal: 'sintesis', valor: 2, margen: 0.5, confianza: 'alta', cita: { fuenteId: 'AFI-0001', localizador: 'p. 3', cita: 'Cita uno.' } });
    expect(p.find((x: any) => x.candidaturaId === 'EH' && x.enunciadoId === 'A-D04-01')).toMatchObject({ valor: 0, margen: 1.5, confianza: 'baja' });
    expect(p.every((x: any) => x.procedencia.codificacion === 'ia' && x.procedencia.validacion.estado === 'pendiente')).toBe(true);
    expect(a['posiciones.json'].meta.aviso).toMatch(/pendiente de validación humana/);
  });

  it('una postura sostenida solo por votos va al canal «votos» con su legislatura; con un programa, sigue en síntesis (C-210)', () => {
    const p = a['posiciones.json'].posiciones;
    expect(p.find((x: any) => x.candidaturaId === 'LISTA-C')).toMatchObject({ canal: 'votos', legislatura: 'XV', valor: -1, enunciadoId: 'AF001' });
    expect(p.find((x: any) => x.candidaturaId === 'EH' && x.enunciadoId === 'AF001')).toMatchObject({ canal: 'sintesis', valor: -1 });
    expect(p.filter((x: any) => x.canal !== 'votos').every((x: any) => x.legislatura === undefined)).toBe(true);
    expect(salida.informe).toMatch(/Las 1 posturas sostenidas solo por votaciones/);
    expect(legislaturaDeVotacion('https://www.congreso.es/webpublica/opendata/votaciones/Leg15/Sesion164/x.json')).toBe('XV');
    expect(legislaturaDeVotacion('https://example.org/Leg9/')).toBe('IX');
    expect(() => legislaturaDeVotacion('https://example.org/sin-legislatura')).toThrow(/sin legislatura/);
  });

  it('conserva la aptitud de cada enunciado para proyectar posturas, sin el motivo (CC-001)', () => {
    const e = a['enunciados.json'].enunciados;
    expect(e.find((x: any) => x.id === 'A-D04-01').aptoProyeccion).toBe(false);
    expect(e.find((x: any) => x.id === 'AF001').aptoProyeccion).toBeUndefined();
    expect(JSON.stringify(a['enunciados.json'])).not.toMatch(/Casi duplicado/);
    const mal = { ...entrada, paquete: { ...paquete, 'afirmaciones.csv': paquete['afirmaciones.csv'].replace(',sí,', ',quizá,') } };
    expect(() => migrar(mal)).toThrow(/apto_proyeccion/);
  });

  it('enunciados: test de 40 con sus opciones razonadas; el eje secundario sin dirección queda fuera', () => {
    const e = a['enunciados.json'].enunciados;
    expect(e.find((x: any) => x.id === 'AF001')).toMatchObject({ test29n: { numero: 1 }, contexto: 'Contexto inventado.', explicacion: 'Qué está en juego.', argumentos: { aFavor: 'A favor.', enContra: 'En contra.' } });
    expect(e.find((x: any) => x.id === 'AF001').opcionesRazonadas).toHaveLength(5);
    expect(e.find((x: any) => x.id === 'A-D04-01').ejeSecundario).toBeUndefined();
    expect(salida.informe).toMatch(/eje secundario en el manual, sin dirección ni peso: 1/);
  });

  it('medidas: sin tema válido o sin fuente localizable no se migran, y se avisa', () => {
    expect(a['medidas.json'].medidas.map((m: any) => m.id)).toEqual(['M-A-001', 'M-B-001']);
    expect(salida.informe).toMatch(/Medidas sin tema o sin fuente localizable: 1 y 1/);
  });

  it('legislatura: provisional, con referencia de las que tienen escaño (P-009)', () => {
    expect(a['legislatura.json']).toMatchObject({ estado: 'provisional', escanosTotales: 5, participacion: 70.5, constitucionCortes: '2026-12-23', referencia: ['LISTA-A', 'EH'] });
  });

  it('fuentes: los programas quedan registrados y citados', () => {
    expect(a['fuentes.json'].fuentes.map((f: any) => f.id)).toEqual(['AFI-0001', 'AFI-0002', 'F-BOE-X', 'F-DOC-ABC123', 'F-MANUAL-29N', 'F-RES-29N']);
  });

  it('quita los nombres de personas de localizadores y citas (D-025)', () => {
    expect(sinNombres('Proposición no de Ley del Grupo Mixto (Sra. Nombre Apellido), votación 3')).toBe('Proposición no de Ley del Grupo Mixto, votación 3');
    expect(sinNombres('Intervención del Sr. Apellido en el pleno')).toBe('Intervención del [nombre omitido] en el pleno');
    expect(sinNombres('Sin nombres aquí.')).toBe('Sin nombres aquí.');
  });

  it('quita también los nombres sin tratamiento: actos, cargos, «según…», nombre y apellido, y párrafos (C-118)', () => {
    // Todos los nombres son inventados.
    expect(sinNombres('Según Portavoz Inventada la medida se revisará')).toBe('Según [nombre omitido] la medida se revisará');
    expect(sinNombres('2025-03-13 · Rueda de prensa de Nombre Inventado después de su reunión con Otra Persona, primer párrafo')).toBe(
      '2025-03-13 · Rueda de prensa después de su reunión, primer párrafo',
    );
    expect(sinNombres('Entrevista de AGENCIA a Persona Inventada, 13-11-2026')).toBe('Entrevista de AGENCIA, 13-11-2026');
    expect(sinNombres('Resumen oficial de la entrevista a Inventado, PDF p. 2')).toBe('Resumen oficial de la entrevista, PDF p. 2');
    expect(sinNombres('Para el candidato Inventado Apellido, la sanidad es un derecho')).toBe('Para el candidato [nombre omitido], la sanidad es un derecho');
    expect(sinNombres('entre ells el President Inventat, i ha')).toBe('entre ells el President [nombre omitido], i ha');
    expect(sinNombres('las muertes de Mikel Inventado y Germán Ficticio')).toBe('las muertes de [nombre omitido] y [nombre omitido]');
    expect(sinNombres('párrafo que comienza «Inventada ha defendido una subida»')).toBe('párrafo que comienza «[nombre omitido] ha defendido una subida»');
    // Lo que no es una persona se queda como está.
    expect(sinNombres('párrafo que comienza «También ha criticado a las comunidades»')).toBe('párrafo que comienza «También ha criticado a las comunidades»');
    for (const texto of ['según Eurostat', 'recuperar las ayudas Margarita Inventada', 'Instituto de Salud Carlos III', 'la Carta de Derechos Digitales de 2021', 'el Pilar Europeo de Derechos Sociales']) {
      expect(sinNombres(texto)).toBe(texto);
    }
  });

  it('reconoce partículas, apellidos sueltos tras «Gobierno de…» y víctimas, y respeta instituciones, lugares y medios (revisión del PR #27)', () => {
    // Controles positivos, con nombres inventados.
    expect(sinNombres('Según Aina de la Ribera Ficticia, el presupuesto cambia.')).toBe('Según [nombre omitido], el presupuesto cambia.');
    expect(sinNombres('los salarios «provocados por el Gobierno de Inventádez» y la legislación laboral de Inventádez')).toBe(
      'los salarios «provocados por el Gobierno de [nombre omitido]» y la legislación laboral de [nombre omitido]',
    );
    expect(sinNombres('la deriva del Gobierno de Ficticiez y la etapa de Inventádez')).toBe('la deriva del Gobierno de [nombre omitido] y la etapa de [nombre omitido]');
    expect(sinNombres('localizar los restos de Federico Inventado Ficticio y de las demás víctimas')).toBe('localizar los restos de [nombre omitido] y de las demás víctimas');
    expect(sinNombres('la herencia de la dictadura de Inventadísimo')).toBe('la herencia de la dictadura de [nombre omitido]');
    // Controles negativos: instituciones, lugares, medios y nombres de programas.
    for (const texto of [
      'Según Naciones Unidas, el informe está listo.',
      'Según Cruz Roja, la demanda crece.',
      'Según El País, la cifra es menor.',
      'Según Amnistía Internacional, hay retrasos.',
      'el Gobierno de Canarias y los gobiernos de Cataluña',
      'el Gobierno de España y el Gobierno de Castilla y León',
      'la reforma de Estatuto pendiente y una política de Gobierno estable',
      'la reforma del Código Penal y el mandato de Naciones Unidas',
      'cerrar la Fundación Federico Inventado',
      'las Becas Luisa de Inventada',
    ]) {
      expect(sinNombres(texto)).toBe(texto);
    }
  });

  it('aplica la revisión privada de nombres por registro y campo, y falla sin dar el nombre si ya no hace falta', () => {
    const archivos = { 'medidas.json': { medidas: [{ id: 'M-1', resumen: 'Recuperar los bienes de Inventado y su familia' }] } };
    const revision = { paquete: 'huella-inventada', omitir: [{ archivo: 'medidas.json', id: 'M-1', campo: 'resumen', texto: 'Inventado' }] };
    aplicarRevision(archivos, revision);
    expect(archivos['medidas.json'].medidas[0]!.resumen).toBe('Recuperar los bienes de [nombre omitido] y su familia');
    const mensajeDe = (accion: () => void) => {
      try {
        accion();
      } catch (e) {
        return (e as Error).message;
      }
      return '';
    };
    const yaAplicada = mensajeDe(() => aplicarRevision(archivos, revision));
    expect(yaAplicada).toMatch(/ya no contiene/);
    expect(yaAplicada).not.toContain('Inventado');
    expect(mensajeDe(() => aplicarRevision(archivos, { paquete: 'huella-inventada', omitir: [{ archivo: 'medidas.json', id: 'M-2', campo: 'resumen', texto: 'Otro' }] }))).toMatch(/no encuentro medidas\.json M-2/);
    aplicarRevision(archivos, undefined);
  });

  it('sin la revisión privada de nombres de esta versión del paquete no genera nada y no toca data/ (revisión del PR #28)', () => {
    // Un repo y un paquete inventados en una carpeta temporal: nunca se escribe en el data/ real.
    const raiz = fs.mkdtempSync(path.join(os.tmpdir(), 'entenderse-generar-'));
    try {
      const carpetaPaquete = path.join(raiz, 'manual29n');
      const datos = path.join(carpetaPaquete, 'sintesis', 'paquete_datos');
      fs.mkdirSync(datos, { recursive: true });
      for (const a of ARCHIVOS_PERMITIDOS) fs.writeFileSync(path.join(datos, a), entrada.paquete[a]);
      fs.mkdirSync(path.join(carpetaPaquete, path.dirname(ARCHIVO_FIABILIDAD)), { recursive: true });
      fs.writeFileSync(path.join(carpetaPaquete, ARCHIVO_FIABILIDAD), entrada.fiabilidad);
      fs.mkdirSync(path.join(raiz, 'base/prototipo-29n/datos'), { recursive: true });
      fs.writeFileSync(path.join(raiz, 'base/prototipo-29n/datos/opciones_01_20.json'), JSON.stringify(entrada.opciones));
      fs.writeFileSync(path.join(raiz, 'base/prototipo-29n/datos/opciones_21_40.json'), '{}');
      fs.mkdirSync(path.join(raiz, 'content'), { recursive: true });
      fs.copyFileSync(path.resolve('content/terminos-vetados.json'), path.join(raiz, 'content/terminos-vetados.json'));
      fs.mkdirSync(path.join(raiz, 'fuentes/resultados-29n'), { recursive: true });
      fs.writeFileSync(path.join(raiz, 'fuentes/resultados-29n/congreso.csv'), entrada.congreso);
      fs.writeFileSync(path.join(raiz, 'fuentes/resultados-29n/generales.csv'), entrada.generales);
      fs.mkdirSync(path.join(raiz, 'data'));
      const centinela = path.join(raiz, 'data', 'medidas.json');
      fs.writeFileSync(centinela, 'sin tocar');
      const rutaRevision = path.join(carpetaPaquete, 'revision-nombres.json');
      const huella = huellaPaquete(entrada.paquete);
      const seParaSinTocar = (motivo: RegExp) => {
        expect(() => generar({ raiz, paquete: carpetaPaquete })).toThrow(motivo);
        expect(fs.readFileSync(centinela, 'utf8')).toBe('sin tocar');
        expect(fs.readdirSync(path.join(raiz, 'data'))).toEqual(['medidas.json']);
        expect(fs.existsSync(path.join(raiz, 'factory', 'informes'))).toBe(false);
      };
      const aprobar = (a: unknown) => {
        fs.mkdirSync(path.join(raiz, 'factory'), { recursive: true });
        fs.writeFileSync(path.join(raiz, RUTA_APROBADA), JSON.stringify(a));
      };
      // Sin aprobación pública no se genera, aunque la revisión privada sea buena.
      fs.writeFileSync(rutaRevision, JSON.stringify({ paquete: huella, omitir: [] }));
      seParaSinTocar(/Falta la revisión aprobada/);
      aprobar({ paquete: huella, lugares: 'nada' });
      seParaSinTocar(/aprobada está mal formada/);
      // El formato anterior (solo lugares, sin la huella del resultado) ya no vale.
      aprobar({ paquete: huella, lugares: ['medidas.json M-1 resumen'] });
      seParaSinTocar(/aprobada está mal formada/);
      aprobar({ paquete: huella, lugares: { 'medidas.json M-1 resumen': 'no-es-una-huella' } });
      seParaSinTocar(/aprobada está mal formada/);
      aprobar({ paquete: 'huella-de-otro-paquete', lugares: {} });
      seParaSinTocar(/aprobada .*otra versión del paquete/);
      fs.rmSync(rutaRevision);
      aprobar({ paquete: huella, lugares: {} });
      seParaSinTocar(/Falta la revisión privada de nombres/);
      fs.writeFileSync(rutaRevision, '{ esto no es JSON');
      seParaSinTocar(/mal formada/);
      fs.writeFileSync(rutaRevision, JSON.stringify({ paquete: huella, omitir: 'nada' }));
      seParaSinTocar(/mal formada/);
      fs.writeFileSync(rutaRevision, JSON.stringify({ paquete: huella, omitir: [{ archivo: 'medidas.json', id: '', campo: 'resumen', texto: 'X' }] }));
      seParaSinTocar(/mal formada/);
      fs.writeFileSync(rutaRevision, JSON.stringify({ omitir: [] }));
      seParaSinTocar(/mal formada/);
      fs.writeFileSync(rutaRevision, JSON.stringify({ paquete: 'huella-de-otro-paquete', omitir: [] }));
      seParaSinTocar(/otra versión del paquete/);
      // Revisión de PR #28 (tercera ronda): una copia truncada conserva la huella, pero no las supresiones
      // aprobadas. Pérdida parcial y total con un paquete que sí necesita dos; el destino queda intacto.
      const dos = [
        { archivo: 'medidas.json', id: 'M-1', campo: 'resumen', texto: 'Uno' },
        { archivo: 'enunciados.json', id: 'AF001', campo: 'argumentos.enContra', texto: 'Dos' },
      ];
      const conHuella = (omitir: typeof dos) => ({ paquete: huella, lugares: Object.fromEntries(omitir.map((o) => [`${o.archivo} ${o.id} ${o.campo}`, 'a'.repeat(64)])) });
      aprobar(conHuella(dos));
      fs.writeFileSync(rutaRevision, JSON.stringify({ paquete: huella, omitir: dos.slice(0, 1) }));
      seParaSinTocar(/no coincide con la aprobada: 1 supresiones aprobadas que faltan \(enunciados\.json AF001 argumentos\.enContra\)/);
      fs.writeFileSync(rutaRevision, JSON.stringify({ paquete: huella, omitir: [] }));
      seParaSinTocar(/no coincide con la aprobada: 2 supresiones aprobadas que faltan/);
      // Una supresión sin aprobar o repetida tampoco pasa; los mensajes nunca llevan el texto.
      aprobar(conHuella(dos.slice(0, 1)));
      fs.writeFileSync(rutaRevision, JSON.stringify({ paquete: huella, omitir: dos }));
      seParaSinTocar(/1 sin aprobar/);
      fs.writeFileSync(rutaRevision, JSON.stringify({ paquete: huella, omitir: [dos[0], dos[0]] }));
      seParaSinTocar(/lugares repetidos/);
      try {
        generar({ raiz, paquete: carpetaPaquete });
      } catch (e) {
        expect((e as Error).message).not.toMatch(/Uno|Dos/);
      }
      // Cuarta revisión del PR #28: la supresión aprobada se cambia por otra palabra del mismo campo, o se recorta
      // una expresión de varias palabras. El lugar sigue siendo el aprobado, pero el campo resultante no.
      const buena = { archivo: 'medidas.json', id: 'M-A-001', campo: 'resumen', texto: 'medida inventada' };
      const conBuena = migrar({ ...entrada, revisionNombres: { paquete: huella, omitir: [buena] } }).archivos as Record<string, any>;
      expect(conBuena['medidas.json'].medidas.find((m: { id: string }) => m.id === 'M-A-001').resumen).toBe('Una [nombre omitido].');
      aprobar(aprobacionDe({ paquete: huella, omitir: [buena] }, conBuena));
      for (const cambiada of ['Una', 'medida', 'inventada']) {
        fs.writeFileSync(rutaRevision, JSON.stringify({ paquete: huella, omitir: [{ ...buena, texto: cambiada }] }));
        seParaSinTocar(/no coincide con el aprobado en 1 campos \(medidas\.json M-A-001 resumen\)/);
        expect(() => generar({ raiz, paquete: carpetaPaquete, comprobar: true })).toThrow(/no coincide con el aprobado/);
      }
      // Con la revisión aprobada sí genera, y el campo escrito tiene la huella aprobada.
      fs.writeFileSync(rutaRevision, JSON.stringify({ paquete: huella, omitir: [buena] }));
      expect(generar({ raiz, paquete: carpetaPaquete }).escritos).toBeGreaterThan(0);
      const escrita = JSON.parse(fs.readFileSync(centinela, 'utf8')).medidas.find((m: { id: string }) => m.id === 'M-A-001').resumen;
      expect(huellaTexto(escrita)).toBe(JSON.parse(fs.readFileSync(path.join(raiz, RUTA_APROBADA), 'utf8')).lugares['medidas.json M-A-001 resumen']);
      fs.writeFileSync(centinela, 'sin tocar');
      for (const n of fs.readdirSync(path.join(raiz, 'data'))) if (n !== 'medidas.json') fs.rmSync(path.join(raiz, 'data', n));
      fs.rmSync(path.join(raiz, 'factory', 'informes'), { recursive: true, force: true });
      // Control positivo: un paquete cuya revisión aprobada está vacía sigue funcionando.
      aprobar({ paquete: huella, lugares: {} });
      fs.writeFileSync(rutaRevision, JSON.stringify({ paquete: huella, omitir: [] }));
      expect(generar({ raiz, paquete: carpetaPaquete, comprobar: true }).distintos).toContain('medidas.json');
      expect(fs.readFileSync(centinela, 'utf8')).toBe('sin tocar');
      expect(generar({ raiz, paquete: carpetaPaquete }).escritos).toBeGreaterThan(0);
      expect(fs.readFileSync(centinela, 'utf8')).not.toBe('sin tocar');
      expect(generar({ raiz, paquete: carpetaPaquete, comprobar: true }).distintos).toEqual([]);
    } finally {
      fs.rmSync(raiz, { recursive: true, force: true });
    }
  });

  it('el resultado aprobado se compara campo a campo y el error no da textos (cuarta revisión del PR #28)', () => {
    const archivos = { 'medidas.json': { medidas: [{ id: 'M-1', resumen: 'Ficha Ámbar en el registro' }] } };
    const revision = { paquete: 'h', omitir: [{ archivo: 'medidas.json', id: 'M-1', campo: 'resumen', texto: 'Ficha Ámbar' }] };
    const buena = structuredClone(archivos);
    aplicarRevision(buena, revision);
    const aprobada = aprobacionDe(revision, buena);
    expect(aprobada.lugares).toEqual({ 'medidas.json M-1 resumen': huellaTexto('[nombre omitido] en el registro') });
    comprobarResultado(buena, aprobada);
    const cambiada = structuredClone(archivos);
    aplicarRevision(cambiada, { paquete: 'h', omitir: [{ ...revision.omitir[0]!, texto: 'Ficha' }] });
    expect(cambiada['medidas.json'].medidas[0]!.resumen).toBe('[nombre omitido] Ámbar en el registro');
    expect(() => comprobarResultado(cambiada, aprobada)).toThrow(/no coincide con el aprobado en 1 campos \(medidas\.json M-1 resumen\)/);
    try {
      comprobarResultado(cambiada, aprobada);
    } catch (e) {
      expect((e as Error).message).not.toMatch(/Ámbar|Ficha/);
    }
    expect(() => comprobarResultado(cambiada, { paquete: 'h', lugares: { 'medidas.json M-9 resumen': 'a'.repeat(64) } })).toThrow(/no encuentro medidas\.json M-9/);
  });

  it('la huella cambia con el paquete y la revisión se comprueba antes de usarla', () => {
    const otro = { ...entrada.paquete, 'ejes.csv': `${entrada.paquete['ejes.csv']}\n` };
    expect(huellaPaquete(otro)).not.toBe(huellaPaquete(entrada.paquete));
    expect(huellaPaquete(entrada.paquete)).toBe(huellaPaquete({ ...entrada.paquete }));
    expect(() => comprobarRevision(null, 'h')).toThrow(/mal formada/);
    expect(comprobarRevision({ paquete: 'h', omitir: [] }, 'h')).toEqual({ paquete: 'h', omitir: [] });
  });

  it('un eje es comparable solo si pasa la regla de aptitud del manual, y la tabla tiene que cuadrar con ella (C-201)', () => {
    const ejes = Object.fromEntries((a['ejes.json'].ejes as { id: string; uso: string }[]).map((e) => [e.id, e.uso]));
    expect(ejes).toEqual({ D01: 'personal', D04: 'comparable' });
    // En el umbral exacto es apto; justo por debajo de cada mínimo, no.
    const fila = (alfa: string, pares: string, enunciados: string, candidaturas: string, apto: string) =>
      ['eje,apto_fase2,alfa_proyectable_antes,n_proyectable,preguntas_proyectables_con_par,candidaturas_con_par', `D04,${apto},${alfa},${pares},${enunciados},${candidaturas}`].join('\n');
    expect(aptitudEjes(fila('0.67', '5', '2', '3', 'sí'), ['D04']).get('D04')).toBe(true);
    for (const f of [fila('0.669', '5', '2', '3', 'no'), fila('0.67', '4', '2', '3', 'no'), fila('0.67', '5', '1', '3', 'no'), fila('0.67', '5', '2', '2', 'no'), fila('', '5', '2', '3', 'no')])
      expect(aptitudEjes(f, ['D04']).get('D04')).toBe(false);
    // Si el manual dice otra cosa, o falta un eje, se para y dice cuál.
    expect(() => aptitudEjes(fila('0.5', '14', '3', '10', 'sí'), ['D04'])).toThrow(/D04: la regla da no apto y el manual, apto/);
    expect(() => aptitudEjes(fila('0.9', '14', '3', '10', 'sí'), ['D04', 'D05'])).toThrow(/D05: sin fila/);
    expect(() => migrar({ ...entrada, fiabilidad: fiabilidad.split('\n').slice(0, 2).join('\n') })).toThrow(/D04: sin fila/);
    // Una fila repetida se para en cualquier orden y dice el eje: el orden no decide qué entra (revisión de Codex del #49).
    const cabecera = 'eje,apto_fase2,alfa_proyectable_antes,n_proyectable,preguntas_proyectables_con_par,candidaturas_con_par';
    const apta = 'D04,sí,0.727828,14,3,10';
    const contraria = 'D04,no,0.66,14,3,10';
    for (const orden of [[apta, contraria], [contraria, apta]])
      expect(() => aptitudEjes([cabecera, ...orden].join('\n'), ['D04'])).toThrow(/D04: fila repetida/);
    // Cifras imposibles: se paran aunque el manual diga «sí».
    const imposibles: [string, RegExp][] = [
      [fila('Infinity', '5', '2', '3', 'sí'), /alfa_proyectable_antes no es un alfa posible/],
      [fila('1.1', '5', '2', '3', 'sí'), /alfa_proyectable_antes no es un alfa posible/],
      [fila('"0,9"', '5', '2', '3', 'sí'), /alfa_proyectable_antes no es un alfa posible/],
      [fila('0.67', '5.5', '2', '3', 'sí'), /n_proyectable no es un entero/],
      [fila('0.67', '5', '2.1', '3', 'sí'), /preguntas_proyectables_con_par no es un entero/],
      [fila('0.67', '5', '2', '3.5', 'sí'), /candidaturas_con_par no es un entero/],
      [fila('0.67', '-5', '2', '3', 'no'), /n_proyectable no es un entero/],
      [fila('0.67', '', '2', '3', 'no'), /n_proyectable no es un entero/],
    ];
    for (const [f, motivo] of imposibles) expect(() => aptitudEjes(f, ['D04'])).toThrow(motivo);
    // El alfa no estimable (vacío) del manual y un alfa negativo son posibles: no aptos, sin error.
    expect(aptitudEjes(fila('-0.2', '6', '2', '6', 'no'), ['D04']).get('D04')).toBe(false);
  });

  it('es reproducible: mismas fuentes, mismos archivos', () => {
    expect(JSON.stringify(migrar(entrada))).toBe(JSON.stringify(salida));
  });

  it('un codebook v2 incompleto no se mezcla con el v1 (revisión del PR #46)', () => {
    const completo = {
      version: '2.0.0-prueba',
      ejes: { D01: { menos2: 'Más A', mas2: 'Más B' }, D04: { menos2: 'Más C', mas2: 'Más D' } },
      anclas: { D09: { menos2: 'Ancla corregida.', motivo: 'Prueba.' } },
    };
    const conV2 = migrar({ ...entrada, codebook: completo });
    const ejes = (conV2.archivos['ejes.json'] as { ejes: { id: string; polos: { mas2: { etiqueta: string } } }[] }).ejes;
    expect(ejes.find((e) => e.id === 'D01')!.polos.mas2.etiqueta).toBe('Más B');
    // Falta un polo de un eje del paquete: se para, aunque el resto esté.
    const sinPolo = { ...completo, ejes: { ...completo.ejes, D04: { menos2: 'Más C' } as { menos2: string; mas2: string } } };
    expect(() => migrar({ ...entrada, codebook: sinPolo })).toThrow(/incompleto; falta: D04.mas2/);
    const sinEje = { ...completo, ejes: { D01: completo.ejes.D01 } };
    expect(() => migrar({ ...entrada, codebook: sinEje })).toThrow(/D04.menos2, D04.mas2/);
    // Falta una corrección de ancla aprobada: volvería el texto del v1 que retiraba.
    expect(() => comprobarCodebook({ ...completo, anclas: {} }, ['D01'])).toThrow(/anclas.D09.menos2/);
    expect(() => comprobarCodebook({ version: 'x', ejes: completo.ejes }, ['D01'])).toThrow(/anclas.D09.menos2/);
    expect(() => comprobarCodebook({ ...completo, ejes: { ...completo.ejes, D01: { menos2: ' ', mas2: 'Más B' } } }, ['D01'])).toThrow(/D01.menos2/);
  });

  it('la capa de asignación marca como no aptos sus enunciados, sin el motivo, y se para si no cuadra (C-201)', () => {
    const asignacion = { version: '2.0.0-prueba', noAptos: { AF001: { motivo: 'Motivo inventado que no ordena.', origen: 'prueba' } } };
    const conCapa = migrar({ ...entrada, asignacion });
    const e = (conCapa.archivos['enunciados.json'] as { enunciados: any[] }).enunciados;
    const af001 = e.find((x) => x.id === 'AF001');
    expect(af001.aptoProyeccion).toBe(false);
    expect(af001.procedencia.modelos).toContain('no apto en la asignación 2.0.0-prueba: Claude');
    expect(JSON.stringify(conCapa.archivos)).not.toMatch(/Motivo inventado/);
    expect(conCapa.informe).toContain("descartados para proyectar posturas en su eje: 2 (1 de ellos por la capa");
    // Sin la capa, la asignación es la del manual.
    expect((a['enunciados.json'].enunciados as any[]).find((x) => x.id === 'AF001').aptoProyeccion).toBeUndefined();
    // Un enunciado que no existe, uno que el manual ya descarta o una corrección sin motivo: se para.
    const otra = (noAptos: Record<string, { motivo: string; origen: string }>) => () => migrar({ ...entrada, asignacion: { version: 'x', noAptos } });
    expect(otra({ AF999: { motivo: 'm', origen: 'o' } })).toThrow(/AF999: no está en el paquete/);
    expect(otra({ 'A-D04-01': { motivo: 'm', origen: 'o' } })).toThrow(/A-D04-01: el manual ya lo descarta/);
    expect(otra({ AF001: { motivo: ' ', origen: 'o' } })).toThrow(/AF001: falta el motivo o el origen/);
  });

  it('la capa no toca ejes comparables y rechaza una forma rara: sin versión, vacía o con campos de más (revisión independiente)', () => {
    const aptos = new Map([['AF001', true], ['AF002', true]]);
    const capa = (noAptos: unknown, extra = {}) => ({ version: 'x', noAptos, ...extra }) as never;
    const ok = { motivo: 'm', origen: 'o' };
    expect(() => comprobarAsignacion(capa({ AF002: ok }), aptos, (id) => id === 'AF002')).toThrow(/AF002: está en un eje comparable/);
    expect(() => comprobarAsignacion(capa({}), aptos)).toThrow(/noAptos falta o está vacío/);
    expect(() => comprobarAsignacion({ noAptos: { AF001: ok } } as never, aptos)).toThrow(/falta la versión/);
    expect(() => comprobarAsignacion(capa({ AF001: ok }, { noAptoz: {} }), aptos)).toThrow(/campos desconocidos: noAptoz/);
    expect(() => comprobarAsignacion(capa({ AF001: { ...ok, eje: 'D02' } }), aptos)).toThrow(/AF001: campos desconocidos: eje/);
    expect(() => comprobarAsignacion(capa({ AF001: ok }), aptos)).not.toThrow();
  });

  it('data/ lleva aplicada la capa real de la asignación, que tiene que existir (revisión independiente)', () => {
    const raiz = path.resolve(__dirname, '../..');
    expect(fs.existsSync(path.join(raiz, ASIGNACION))).toBe(true);
    const capa = JSON.parse(fs.readFileSync(path.join(raiz, ASIGNACION), 'utf8'));
    const datos = JSON.parse(fs.readFileSync(path.join(raiz, 'data/enunciados.json'), 'utf8')).enunciados as any[];
    const ejes = JSON.parse(fs.readFileSync(path.join(raiz, 'data/ejes.json'), 'utf8')).ejes as any[];
    const comparables = new Set(ejes.filter((e) => e.uso === 'comparable').map((e) => e.id));
    for (const id of Object.keys(capa.noAptos)) {
      const e = datos.find((x) => x.id === id);
      expect(e?.aptoProyeccion, id).toBe(false);
      expect(e.procedencia.modelos, id).toContain(`no apto en la asignación ${capa.version}: Claude`);
      expect(comparables.has(e.ejeId), id).toBe(false);
    }
    // En los dos sentidos (revisión de Codex del #58): una exclusión retirada de la capa con los datos anteriores
    // deja una marca huérfana, y la CI pública no tiene el paquete para regenerar. Las 36 del manual van fijadas
    // aquí porque el manual del 29-N está congelado; si cambia, se actualiza esta lista con la migración.
    const delManual = [
      'A-D01-01', 'A-D01-18', 'A-D02-02', 'A-D02-03', 'A-D02-05', 'A-D02-06', 'A-D03-01', 'A-D03-05', 'A-D03-06',
      'A-D03-07', 'A-D03-08', 'A-D03-09', 'A-D03-16', 'A-D04-09', 'A-D06-01', 'A-D06-02', 'A-D08-01', 'A-D08-05',
      'A-D08-08', 'A-D08-10', 'A-D09-03', 'A-D09-08', 'A-D09-10', 'A-D10-01', 'AF011', 'AF015', 'AF026', 'AF058',
      'AF059', 'AF062', 'AF083', 'AF093', 'AF103', 'AF104', 'AF116', 'AF119',
    ];
    const deLaCapa = Object.keys(capa.noAptos).sort();
    const marcados = datos.filter((e) => (e.procedencia?.modelos ?? []).some((m: string) => m.startsWith('no apto en la asignación')));
    expect(marcados.map((e) => e.id).sort()).toEqual(deLaCapa);
    for (const e of marcados) expect(e.procedencia.modelos).toContain(`no apto en la asignación ${capa.version}: Claude`);
    const noAptos = datos.filter((e) => e.aptoProyeccion === false).map((e) => e.id).sort();
    expect(noAptos).toEqual([...delManual, ...deLaCapa].sort());
  });

  it('antes de escribir, ningún polo ni ancla lleva un término vetado', () => {
    const vetados = {
      meta: {},
      terminos: [
        { id: 'TV-900', termino: 'bandera inventada', variantes: [], tipo: 'palabra-bandera', alcance: 'todo' },
        { id: 'TV-901', termino: 'tradicional', variantes: [], tipo: 'palabra-bandera', alcance: 'principal' },
      ],
    } as unknown as Parameters<typeof comprobarPolos>[1];
    const archivos = (etiqueta: string, ancla: string) => ({
      'ejes.json': { ejes: [{ id: 'D05', polos: { menos2: { etiqueta, ancla }, mas2: { etiqueta: 'Otro polo', ancla: 'Otra ancla.' } } }] },
    });
    expect(() => comprobarPolos(archivos('Más peso de la ley', 'Un ancla.'), vetados)).not.toThrow();
    // Las etiquetas se leen como títulos: cuenta también el alcance «principal».
    expect(() => comprobarPolos(archivos('Más peso tradicional', 'Un ancla.'), vetados)).toThrow('D05.menos2.etiqueta (TV-901)');
    // Las anclas son texto corrido: solo el alcance «todo».
    expect(() => comprobarPolos(archivos('Más peso de la ley', 'Un ancla tradicional.'), vetados)).not.toThrow();
    expect(() => comprobarPolos(archivos('Más peso de la ley', 'Una bandera inventada.'), vetados)).toThrow('D05.menos2.ancla (TV-900)');
  });
});

describe('paráfrasis revisadas (C-204, parte 5)', () => {
  const pos = (candidaturaId: string, enunciadoId: string, valor: number | null = 1, canal: 'sintesis' | 'votos' = 'sintesis') =>
    ({ candidaturaId, enunciadoId, canal, ...(canal === 'votos' ? { legislatura: 'XV' } : {}), valor, margen: valor === null ? null : 1, confianza: valor === null ? 'sin-evidencia' : 'media', cita: { fuenteId: 'F-1' }, procedencia: { codificacion: 'ia', validacion: { estado: 'pendiente' } } }) as Posicion;
  const todos = new Set(['E1', 'E2', 'E3', 'E4']);

  it('une las parejas encadenadas en un grupo y numera por candidatura y enunciado menor, sin depender del orden de la tabla', () => {
    const tabla = [['B', 'E3', 'E4'], ['A', 'E2', 'E3'], ['A', 'E1', 'E2']] as const;
    for (const t of [tabla, [...tabla].reverse()]) {
      const lista = [pos('A', 'E1'), pos('A', 'E2'), pos('A', 'E3'), pos('B', 'E3'), pos('B', 'E4'), pos('A', 'E1', 1, 'votos')];
      anotarParafrasis(lista, todos, t);
      expect(lista.map((p) => p.declaracion)).toEqual(['DEC-0001', 'DEC-0001', 'DEC-0001', 'DEC-0002', 'DEC-0002', undefined]);
    }
  });

  it('para si la tabla está desfasada y omite lo que el paquete no trae', () => {
    expect(() => anotarParafrasis([pos('A', 'E1'), pos('A', 'E2', null)], todos, [['A', 'E1', 'E2']])).toThrow(/A no tiene posición declarada con valor en E2/);
    const lista = [pos('A', 'E1')];
    anotarParafrasis(lista, todos, [['C', 'E1', 'E2']]);
    anotarParafrasis(lista, new Set(['E1']), [['A', 'E1', 'E2']]);
    expect(lista[0]!.declaracion).toBeUndefined();
  });
});
