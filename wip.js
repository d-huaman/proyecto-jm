/* ==========================================================
   proyecto-jm · wip.js
   Muestra la pantalla "en actualización" (solo con MODO "wip").
   ========================================================== */
(function () {
  'use strict';

  function mostrar() {
    var pantalla = document.createElement('div');
    pantalla.id = 'wip';
    var texto = document.createElement('p');
    texto.textContent = 'Página en actualización.';
    pantalla.appendChild(texto);
    document.body.appendChild(pantalla);
    document.documentElement.classList.add('wip-activo');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mostrar);
  } else {
    mostrar();
  }
})();
