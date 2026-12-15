/* ==========================================================
   proyecto-jm · script.js
   Botón de tema, imágenes por tema, pestañas, "Ver como",
   "Cómo leer" y "Ampliar".
   ========================================================== */
(function () {
  'use strict';

  var raiz = document.documentElement;
  var fila = document.getElementById('fila');
  var figura = document.getElementById('figura');
  var botonTema = document.getElementById('boton-tema');
  var botonAmpliar = document.getElementById('ampliar');
  var cajaVista = document.getElementById('ver-como');
  var pestanas = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var botonesVista = Array.prototype.slice.call(cajaVista.querySelectorAll('button'));
  var lecturas = Array.prototype.slice.call(document.querySelectorAll('.lectura'));

  var actual = 'distrital';   // pestaña abierta
  var vista = 'mapa';         // "mapa" o "anim"
  var hayOscura = {};         // qué imágenes tienen versión -oscuro (se averigua al usarlas)

  function panelDe(nombre) {
    return document.getElementById('panel-' + nombre);
  }

  function leyendas() {
    pestanas.forEach(function (p) {
      var leyenda = panelDe(p.getAttribute('data-figura')).querySelector('.leyenda');
      leyenda.setAttribute('data-texto', leyenda.textContent);
    });
  }

  /* ---------- Tema ---------- */
  function temaActual() {
    return raiz.getAttribute('data-tema') === 'oscuro' ? 'oscuro' : 'claro';
  }

  // Si config.js no cargó, se parte del tema del sistema
  if (!raiz.hasAttribute('data-tema')) {
    var oscuro = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    raiz.setAttribute('data-tema', oscuro ? 'oscuro' : 'claro');
  }

  function pintarBotonTema() {
    botonTema.textContent = temaActual() === 'oscuro' ? 'Tema claro' : 'Tema oscuro';
  }

  botonTema.addEventListener('click', function () {
    var nuevo = temaActual() === 'oscuro' ? 'claro' : 'oscuro';
    raiz.setAttribute('data-tema-manual', '');
    raiz.setAttribute('data-tema', nuevo);
    try { localStorage.setItem('tema-jm', nuevo); } catch (e) {}
  });

  /* ---------- Imágenes por tema ---------- */
  function ponerImagen(panel, version) {
    var img = panel.querySelector('img');
    var ruta = img.getAttribute('data-base') + '-' + version + '.png';
    if (img.getAttribute('src') !== ruta) img.setAttribute('src', ruta);
    panel.querySelector('.enlace-imagen').setAttribute('href', ruta);
    panel.setAttribute('data-fondo', version);
    colorTarjeta();
  }

  // En tema oscuro intenta la versión -oscuro; si no existe, usa la -claro
  function pintarImagen(panel) {
    var base = panel.querySelector('img').getAttribute('data-base');

    if (temaActual() === 'claro' || hayOscura[base] === false) {
      ponerImagen(panel, 'claro');
    } else if (hayOscura[base] === true) {
      ponerImagen(panel, 'oscuro');
    } else {
      ponerImagen(panel, 'claro');
      var prueba = new Image();
      prueba.onload = function () {
        hayOscura[base] = true;
        if (temaActual() === 'oscuro') ponerImagen(panel, 'oscuro');
      };
      prueba.onerror = function () { hayOscura[base] = false; };
      prueba.src = base + '-oscuro.png';
    }
  }

  // Los videos tienen fondo blanco: en la animación la tarjeta queda blanca
  function colorTarjeta() {
    var fondo = vista === 'anim' ? 'claro' : panelDe(actual).getAttribute('data-fondo');
    figura.setAttribute('data-fondo', fondo || 'claro');
  }

  /* ---------- Pestañas y "Ver como" ---------- */
  function mostrar() {
    var panelActual = panelDe(actual);
    var tieneVideo = !!panelActual.querySelector('video');
    if (!tieneVideo) vista = 'mapa';

    pestanas.forEach(function (p) {
      var nombre = p.getAttribute('data-figura');
      var activa = nombre === actual;
      var panel = panelDe(nombre);
      var video = panel.querySelector('video');
      var leyenda = panel.querySelector('.leyenda');

      p.setAttribute('aria-selected', activa ? 'true' : 'false');
      p.tabIndex = activa ? 0 : -1;
      panel.hidden = !activa;
      panel.setAttribute('data-vista', activa ? vista : 'mapa');
      leyenda.textContent = leyenda.getAttribute('data-texto') + (activa && vista === 'anim' ? ' · animación' : '');
      if (video && (!activa || vista !== 'anim')) video.pause();
    });

    cajaVista.hidden = !tieneVideo;
    botonesVista.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-vista') === vista ? 'true' : 'false');
    });

    var lectura = vista === 'anim' ? 'anim' : (actual === 'grafico' ? 'grafico' : 'mapa');
    lecturas.forEach(function (p) {
      p.hidden = p.getAttribute('data-lectura') !== lectura;
    });

    pintarImagen(panelActual);
  }

  function elegir(indice, conFoco) {
    actual = pestanas[indice].getAttribute('data-figura');
    vista = 'mapa';
    mostrar();
    if (conFoco) pestanas[indice].focus();
  }

  pestanas.forEach(function (pestana, i) {
    pestana.addEventListener('click', function () { elegir(i, false); });

    pestana.addEventListener('keydown', function (e) {
      var total = pestanas.length;
      var destino = null;
      if (e.key === 'ArrowRight') destino = (i + 1) % total;
      else if (e.key === 'ArrowLeft') destino = (i - 1 + total) % total;
      else if (e.key === 'Home') destino = 0;
      else if (e.key === 'End') destino = total - 1;
      if (destino === null) return;
      e.preventDefault();
      elegir(destino, true);
    });
  });

  botonesVista.forEach(function (boton) {
    boton.addEventListener('click', function () {
      vista = boton.getAttribute('data-vista');
      mostrar();
    });
  });

  /* ---------- Ampliar ---------- */
  botonAmpliar.addEventListener('click', function () {
    var grande = fila.classList.toggle('grande');
    botonAmpliar.textContent = grande ? 'Reducir' : 'Ampliar';
  });

  /* ---------- Inicio ---------- */
  // El tema puede cambiar por el botón o porque cambia el del sistema
  new MutationObserver(function () {
    pintarBotonTema();
    pintarImagen(panelDe(actual));
  }).observe(raiz, { attributes: true, attributeFilter: ['data-tema'] });

  leyendas();
  raiz.classList.add('con-js');
  pintarBotonTema();
  mostrar();
})();
