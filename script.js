// Inicia animación al cargar y permite reiniciarla al hacer click en el mensaje
document.addEventListener('DOMContentLoaded', () => {
  const flowers = document.querySelectorAll('.flower');
  const msg = document.getElementById('msg');

  // función que arranca la animación con delays escalonados para todas las flores
  function startAnimation() {
    // quitar clases si ya existen para reiniciar
    flowers.forEach(f => f.classList.remove('start'));
    msg.classList.remove('show');

    // fuerza reflow para reiniciar animación
    void document.body.offsetWidth;

    // animar cada flor con un delay escalonado para crear un efecto de secuencia
    flowers.forEach((flower, index) => {
      // Calculamos un delay progresivo para crear un efecto de "ola"
      const delay = 80 + (index * 120); // Aumenta el delay para cada flor
      setTimeout(() => {
        flower.classList.add('start');
      }, delay);
    });

    // mostrar mensaje cuando terminen las animaciones (timing aproximado)
    const totalDelay = 80 + ((flowers.length - 1) * 120) + 1200;
    setTimeout(() => msg.classList.add('show'), totalDelay);
  }

  // iniciar la primera vez
  startAnimation();

  // si el usuario hace click en el mensaje, reinicia la animación (opcional)
  msg.addEventListener('click', startAnimation);

  // accesibilidad: permitir reinicio con tecla Enter o Space cuando el foco esté en el mensaje
  msg.tabIndex = 0;
  msg.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      startAnimation();
    }
  });
});