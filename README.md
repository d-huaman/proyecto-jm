# proyecto-jm

Página con los resultados de las elecciones municipales 2026 en Jesús María (Lima), con datos de la ONPE: mapa distrital, mapa provincial, sus animaciones y un gráfico del margen por local.

Se publica en https://d-huaman.github.io/proyecto-jm/. También funciona abriendo `index.html` con doble clic.

## Los 3 interruptores (`config.js`)

Cambia solo lo que está entre comillas y guarda el archivo.

| Interruptor | Valores | Qué hace |
|---|---|---|
| `MODO` | `"abierto"`, `"wip"` | `"wip"` muestra solo «Página en actualización.» |
| `INTRO` | `"apagada"`, `"siempre"`, `"una-por-sesion"` | Cuándo se ve la entrada animada |
| `TEMA` | `"auto"`, `"claro"`, `"oscuro"` | Tema inicial; `"auto"` sigue al sistema |

Ejemplos:

- Tapar la página mientras la cambias: `MODO:  "wip",`
- Mostrar la entrada solo la primera vez en cada pestaña: `INTRO: "una-por-sesion",`
- Empezar siempre en tema claro: `TEMA:  "claro"`

Si un valor está mal escrito, se usa `"abierto"`, `"apagada"` o `"auto"`. El botón de tema de la página manda sobre `TEMA`.

## Carpetas

```
index.html        la página
config.js         los 3 interruptores
style.css         colores y diseño
script.js         tema, pestañas, "Ver como" y "Ampliar"
animaciones.css   entrada animada (aspecto)
animaciones.js    entrada animada (saltar y cerrar)
wip.css           pantalla "en actualización" (aspecto)
wip.js            pantalla "en actualización"
assets/img/       mapas, gráfico, imágenes de espera y vista previa
assets/video/     animaciones
README.md         este archivo
```

## Imágenes por tema

Las imágenes actuales terminan en `-claro.png`. Si se agrega en `assets/img/` una versión con el mismo nombre terminada en `-oscuro.png`, la página la usa sola en tema oscuro, sin tocar el código.
