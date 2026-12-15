// ===== INTERRUPTORES: cambia solo lo que está entre comillas =====
const CONFIG = {
  MODO:  "abierto",         // "abierto" | "wip"
  INTRO: "siempre",         // "apagada" | "siempre" | "una-por-sesion"
  TEMA:  "auto"             // "auto" | "claro" | "oscuro"
};
// ===== No editar debajo de esta línea =====

// Valida los interruptores y los marca en <html> antes de que se pinte la página.
(function () {
  'use strict';

  var raiz = document.documentElement;

  function validar(valor, permitidos, seguro) {
    return permitidos.indexOf(valor) !== -1 ? valor : seguro;
  }

  var modo = validar(CONFIG.MODO, ['abierto', 'wip'], 'abierto');
  var intro = validar(CONFIG.INTRO, ['apagada', 'siempre', 'una-por-sesion'], 'apagada');
  var tema = validar(CONFIG.TEMA, ['auto', 'claro', 'oscuro'], 'auto');

  raiz.setAttribute('data-modo', modo);
  raiz.setAttribute('data-intro', intro);

  // Tema: la elección del visitante manda sobre TEMA; "auto" sigue al sistema.
  var elegido = null;
  try { elegido = localStorage.getItem('tema-jm'); } catch (e) {}
  if (elegido !== 'claro' && elegido !== 'oscuro') elegido = null;

  var sistema = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function temaDelSistema() {
    return sistema && sistema.matches ? 'oscuro' : 'claro';
  }

  raiz.setAttribute('data-tema', elegido || (tema === 'auto' ? temaDelSistema() : tema));

  if (tema === 'auto' && !elegido && sistema && sistema.addEventListener) {
    sistema.addEventListener('change', function () {
      // "data-tema-manual" lo pone script.js cuando el visitante usa el botón
      if (!raiz.hasAttribute('data-tema-manual')) raiz.setAttribute('data-tema', temaDelSistema());
    });
  }

  // Entrada animada: solo en modo abierto y según INTRO.
  var entrada = modo === 'abierto' && intro !== 'apagada';
  if (entrada && intro === 'una-por-sesion') {
    try { entrada = sessionStorage.getItem('intro-jm') !== 'vista'; } catch (e) {}
  }
  if (entrada) raiz.setAttribute('data-entrada', 'si');

  // Modo WIP: sus archivos se cargan solo cuando hace falta.
  if (modo === 'wip') {
    document.write('<link rel="stylesheet" href="wip.css?v=2"><script src="wip.js?v=2"><\/script>');
  }
})();
