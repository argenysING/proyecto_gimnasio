/* Aplica el tema guardado (o el del sistema) antes de pintar la página, para evitar parpadeos */
(function () {
  var tema = "";
  try { tema = localStorage.getItem("titan-tema") || ""; } catch (e) { /* sin almacenamiento */ }
  if (tema !== "claro" && tema !== "oscuro") tema = matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
  document.documentElement.dataset.tema = tema;
})();
