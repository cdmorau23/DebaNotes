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

## Resultados del gestor de call

`src/domain/call-results.js` replica las reglas de `DebateProjects/docs/js/features/callManager/callManager.logic.js`: solo cuentan los jueces con los cuatro puestos asignados; el orden de discusión prioriza comparativas disputadas por impacto y diferencia de votos; la tabla de resultados usa victorias directas, resuelve empates con el juez principal e informa ciclos o contradicciones antes de fijar puestos.

La ronda se guarda automáticamente en `localStorage` en el navegador actual y se restaura al volver a abrir la app en ese mismo perfil. La entrada por Home se controla en la navegación del cliente; GitHub Pages sirve una app estática, así que esto no es un control de acceso ni oculta el código del bundle.

Los puestos del juez principal también se pueden arrastrar desde la barra lateral. Cada juez puede marcarse como principal, panelista o trainee: todos votan si completan los cuatro puestos; solamente principal desempata, y el rol principal debe ser único. El panel lateral de notas muestra “Aprende atajos” cuando está vacío y ofrece la guía de `/`, `@`, triple espacio, `Ctrl+número`, anidamiento y flechas.
