(() => {
  document.querySelectorAll("[data-subsection-browser]").forEach((browser) => {
    const links = Array.from(browser.querySelectorAll("[data-subsection-link]"));

    if (!links.length) {
      return;
    }

    const areaBreadcrumb = document.querySelector(".area-breadcrumb");
    const areaName = areaBreadcrumb?.lastElementChild?.textContent.trim() || document.title;
    const areaSlug = window.location.pathname.split("/").filter(Boolean).at(-2);

    links.forEach((link) => {
      const destination = new URL("../../subseccion.html", window.location.href);
      destination.searchParams.set("numero", link.dataset.number || "");
      destination.searchParams.set("titulo", link.dataset.title || link.textContent.trim());
      destination.searchParams.set("descripcion", link.dataset.description || "");
      destination.searchParams.set("area", areaName);
      destination.searchParams.set("volver", `secciones/${areaSlug}/index.html`);
      link.href = destination.href;
      link.removeAttribute("aria-current");
    });
  });
})();
