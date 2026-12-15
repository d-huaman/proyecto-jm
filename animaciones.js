/* ==========================================================
   proyecto-jm · animaciones.js
   Cierra la entrada animada: al terminar, con el botón Saltar,
   o con un clic, un toque o cualquier tecla.
   config.js decide si se muestra (marca data-entrada).
   ========================================================== */
(function () {
  'use strict';

  var raiz = document.documentElement;
  var entrada = document.getElementById('entrada');
  if (!entrada) return;

  if (!raiz.hasAttribute('data-entrada')) {
    entrada.remove();
    return;
  }

  if (raiz.getAttribute('data-intro') === 'una-por-sesion') {
    try { sessionStorage.setItem('intro-jm', 'vista'); } catch (e) {}
  }

  function cerrar() {
    document.removeEventListener('keydown', cerrar);
    raiz.removeAttribute('data-entrada');
    entrada.remove();
  }

  entrada.addEventListener('click', cerrar);        // incluye el botón Saltar y el toque
  document.addEventListener('keydown', cerrar);
  entrada.addEventListener('animationend', function (e) {
    if (e.animationName === 'j-out') cerrar();
  });
  setTimeout(cerrar, 4000);                          // por si la animación no avisa
})();
