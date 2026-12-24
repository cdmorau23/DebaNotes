# DebaNotes

Aplicación web de una sola página para tomar notas de debate británico parlamentario (BP): ocho discursos, etiquetas con emojis y anidadas, POIs, moción con imagen, posiciones del juez principal y jueces adicionales, comparativas, puntajes y guardado en HTML. Interfaz en español e inglés.

Publicada con GitHub Pages: https://cdmorau23.github.io/DebaNotes/

## Estructura

- `index.html` contiene la portada, la estructura de la app y los diálogos.
- `styles.css` contiene los estilos de portada y espacio de trabajo.
- `app.js` contiene la lógica de notas, etiquetas, vistas, comparativas, posiciones y navegación.

GitHub Pages sirve estos archivos estáticos desde la raíz. Como la app corre en el navegador, cualquier visitante puede inspeccionar y descargar su HTML, CSS y JavaScript; separar los archivos no lo evita. Para el flujo entre portada y app, los botones y el historial del navegador alternan `#home` y `#app`.
