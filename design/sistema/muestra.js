// Las respuestas solo viven en los controles de la muestra.
const controlTema = document.querySelector('[data-selector-tema]');
controlTema.hidden = false;
controlTema.querySelector('select').addEventListener('change', evento => {
  document.documentElement.dataset.tema = evento.currentTarget.value;
});

for (const grupo of document.querySelectorAll('[data-barajar]')) {
  const opciones = Array.from(grupo.children);
  for (let i = opciones.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [opciones[i], opciones[j]] = [opciones[j], opciones[i]];
  }
  grupo.append(...opciones);
}
