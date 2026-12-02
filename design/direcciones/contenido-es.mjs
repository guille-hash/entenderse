// Textos provisionales para comparar las maquetas. El banco y los textos de producto los mantiene Claude.
export const direcciones = [
  { id: 'cuaderno', nombre: 'Cuaderno de campo', descripcion: 'Una imagen generada con IA ilustra una escena ficticia de barrio. La pregunta abre el reportaje.' },
  { id: 'pregunta', nombre: 'Una pregunta', descripcion: 'Una pregunta por pantalla. Un billete de autobús sitúa la escena y deja sitio a la decisión.' },
  { id: 'atlas', nombre: 'Atlas de bolsillo', descripcion: 'Un instrumento de lectura. El punto, su margen y la explicación se leen en la misma superficie.' },
];

export const texto = {
  marca: 'Entenderse', disenos: 'Comparar diseños', saltar: 'Ir al contenido', tema: 'Tema', temas: ['Sistema', 'Claro', 'Oscuro'],
  pasos: ['Portada', 'Caso', 'Mapa'], navegacion: 'Recorrido de muestra',
  comparacion: {
    titulo: 'Tres formas de empezar', estado: 'Elección de diseño', abrir: 'Abrir', pantallas: 'Pantallas de',
    introduccion: 'El mismo caso de autobús y el mismo perfil de ejemplo en tres maquetas. Puedes probar cada recorrido y cambiar su tema.',
    recomendacion: 'La combinación que recomiendo',
    motivo: 'Una pregunta para entrar y responder. En el móvil, la escena y las opciones se leen de arriba abajo. Para el resultado, tomaría de Atlas de bolsillo la banda rayada, el punto y las etiquetas. Se entiende qué parte del perfil es incierta incluso en una impresión en blanco y negro.',
  },
  portada: {
    titulo: '¿Qué pesa más para ti?', introduccion: 'Explora cómo piensas la política a partir de decisiones cotidianas. Descubre qué tienes en común con quienes ven las cosas de otra manera.',
    accion: 'Probar un caso', enlace: 'Ver el mapa de ejemplo', duracion: 'Exprés, unos 10 min · Completo, unos 25 min',
    privacidad: 'Tus respuestas se quedan en este dispositivo.', editorial: 'Un proyecto cívico gratuito.',
    temaEscena: 'Movilidad cotidiana', tituloEscena: 'El último autobús', foto: 'Una viajera consulta un plano plegado en la marquesina mientras se acerca un autobús.',
    creditoFoto: 'Imagen generada con IA · escena ficticia',
    billete: 'Línea de barrio', paradas: ['Barrio', 'Estación'], salida: 'Última salida', hora: '21:00',
    figura: 'Cómo leer tu perfil', punto: 'Tu posición', margen: 'Margen de duda',
  },
  caso: {
    paso: 'Caso 1 de 1', tema: 'Movilidad', titulo: 'El último autobús', escena: 'El último autobús de tu barrio sale a las nueve. El ayuntamiento puede hacer un cambio con el presupuesto actual.',
    pregunta: '¿Qué cambiarías?', mostrar: 'Ver el mapa de ejemplo', saltar: 'Saltar el caso', volver: 'Volver a la portada',
    opciones: [
      ['horario', 'Alargar el horario', 'Volver más tarde, aunque haya menos salidas por la mañana.'],
      ['frecuencia', 'Aumentar la frecuencia', 'Esperar menos en hora punta, aunque el último siga saliendo a las nueve.'],
      ['recorrido', 'Ampliar el recorrido', 'Llegar a más calles, aunque cada trayecto dure unos minutos más.'],
      ['precio', 'Bajar el precio', 'Pagar menos por viaje, aunque haya que reducir algunas salidas.'],
    ],
    otra: 'Lo diría de otra forma', duda: 'No lo tengo claro', palabras: 'Tu respuesta, en tus palabras',
  },
  mapa: {
    titulo: 'Tu mapa', muestra: 'Datos de ejemplo', introduccion: 'Estas cuatro tiras describen a una persona inventada. El punto marca su posición. La banda indica el margen de duda.',
    ejes: 'Tu perfil por ejes', fiabilidad: 'Fiabilidad', punto: 'Posición', margen: 'Margen', tabla: 'Leer los mismos datos en una tabla',
    cabecera: ['Eje y polos', 'Posición', 'Margen', 'Fiabilidad'], zona: 'Zona', a: 'a', deCinco: 'de 5', escala: 'Las zonas van del primer polo al segundo. Cada eje tiene cinco zonas.',
    resumen: 'Resumen en dos ejes', aviso: 'Este resumen comprime el perfil. Solo muestra economía y energía. Las cuatro tiras conservan el detalle.',
    alternativa: 'En horizontal se lee economía, con la posición en la zona 2 y un margen de 1 a 3. En vertical se lee energía de abajo arriba, con la posición en la zona 4 y un margen de 3 a 5.',
    volver: 'Volver al caso',
  },
};

// Coordenadas ilustrativas de 1 a 5, de izquierda a derecha. Las orientaciones de D02 y D07 están invertidas.
export const ejes = [
  { id: 'D01', titulo: 'Economía y mercado', polos: ['Más competencia', 'Más regulación'], punto: 2, desde: 1, hasta: 3, fiabilidad: 'Media' },
  { id: 'D09', titulo: 'Transición energética', polos: ['Cambio gradual', 'Cambio rápido'], punto: 4, desde: 3, hasta: 5, fiabilidad: 'Media' },
  { id: 'D02', titulo: 'Impuestos y servicios', polos: ['Ampliar los servicios', 'Reducir los impuestos'], punto: 3, desde: 2, hasta: 4, fiabilidad: 'Baja' },
  { id: 'D07', titulo: 'Organización territorial', polos: ['Más autogobierno', 'Más decisión común'], punto: 2, desde: 2, hasta: 3, fiabilidad: 'Media' },
];
