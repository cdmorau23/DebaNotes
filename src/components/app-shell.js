/** Navigation and fullscreen controls for a notes app with a landing page. */
export function attachAppShell({ home, homeButton, enterLinks, fullscreenToggle, translate, announce }) {
  function renderRoute() {
    const inApp = location.hash === "#app";
    home.hidden = inApp;
    document.body.style.zoom = inApp ? "var(--zoom)" : "1";
    window.scrollTo(0, 0);
  }

  function navigateTo(route) {
    if (location.hash !== route) history.pushState({ route }, "", route);
    renderRoute();
  }

  enterLinks.forEach((link) => link.addEventListener("click", (event) => {
    event.preventDefault();
    navigateTo("#app");
  }));
  homeButton.addEventListener("click", () => navigateTo("#home"));
  window.addEventListener("popstate", renderRoute);
  window.addEventListener("hashchange", renderRoute);
  renderRoute();

  function syncFullscreenButton() {
    const active = Boolean(document.fullscreenElement);
    fullscreenToggle.setAttribute("aria-label", active ? translate("Salir de pantalla completa", "Exit fullscreen") : translate("Activar pantalla completa", "Enter fullscreen"));
    fullscreenToggle.title = fullscreenToggle.getAttribute("aria-label");
  }

  fullscreenToggle.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      announce(translate("El navegador no permitió activar pantalla completa.", "The browser could not enter fullscreen."));
    }
  });
  document.addEventListener("fullscreenchange", syncFullscreenButton);
  syncFullscreenButton();

  return { navigateTo };
}
