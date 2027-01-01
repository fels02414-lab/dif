(() => {
  const parameters = new URLSearchParams(window.location.search);
  const area = parameters.get("area") || "Información institucional";
  const number = parameters.get("numero") || "Unidad";
  const title = parameters.get("titulo") || "Información de unidad";
  const description = parameters.get("descripcion") || "";
  const returnPath = parameters.get("volver") || "index.html";
  const safeReturnPath = /^secciones\/[a-z0-9-]+\/index\.html$/i.test(returnPath) ? returnPath : "index.html";

  document.title = `${title} | ${area} | DIF Cuautitlán`;
  document.querySelectorAll("[data-area-name]").forEach((element) => {
    element.textContent = area;
  });
  document.querySelector("[data-detail-title]").textContent = title;
  document.querySelector("[data-detail-number]").textContent = number;
  document.querySelector("[data-unit-description]").textContent = description;
  document.querySelectorAll("[data-return-link]").forEach((link) => {
    link.href = safeReturnPath;
    link.setAttribute("aria-label", `Volver a ${area}`);
  });
})();