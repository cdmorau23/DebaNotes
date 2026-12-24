# DebaNotes

Aplicación web de una sola página para tomar notas de debate británico parlamentario (BP): ocho discursos, etiquetas con emojis y anidadas, POIs, moción con imagen, posiciones del juez principal y jueces adicionales, comparativas, puntajes y guardado en HTML. Interfaz en español e inglés.

Publicada con GitHub Pages: https://cdmorau23.github.io/DebaNotes/

## Estructura

- `index.html` contiene la portada, la estructura de la app y los diálogos.
- `styles.css` contiene los estilos de portada y espacio de trabajo.
- `app.js` orquesta las funciones de la app desde módulos fuente reutilizables.
- `src/domain/` contiene los catálogos de etiquetas y BP; `src/core/` contiene el modelo reutilizable de ronda.
- `src/components/` contiene componentes con dependencias explícitas, como el tablero de posiciones y el shell de navegación.
- `scripts/build.py` ensambla esos módulos en `app.bundle.js`, compatible con Pages y apertura local con `file://`.

Después de editar módulos, ejecuta `python3 scripts/build.py` para regenerar el archivo servido. GitHub Pages sirve archivos estáticos desde la raíz; el bundle hace menos directa la lectura, pero cualquier visitante puede inspeccionar o descargar el código que corre en el navegador.
