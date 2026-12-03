import type { Caso } from './contrato';

// Escena común y todas las opciones. No intervienen la elección, el turno ni las horas guardadas.
// Supuesto pendiente de contraste con personas: 150 palabras/min y 15 segundos para decidir.
export function duracion(casos: readonly Caso[]) {
  const palabras = casos.reduce((total, caso) => {
    const textos = [caso.escena, caso.pregunta, ...caso.opciones.flatMap(o => [o.texto, o.razon, o.precio])];
    return total + textos.join(' ').trim().split(/\s+/).length;
  }, 0);
  const minutos = casos.length ? Math.max(1, Math.round(palabras / 150 + casos.length / 4)) : 0;
  return { palabras, minutos };
}
