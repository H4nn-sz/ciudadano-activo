/* =========================================================
   inicio.js — Se carga primero, en el <head>. Antes eran
   scripts dentro del HTML; se movieron aquí para poder
   prohibir el código en línea con la política CSP.
   ========================================================= */
/* Modo oscuro sin parpadeo */
try {
  if (localStorage.getItem("ca.oscuro") === "si" && localStorage.getItem("ca.contraste") !== "si") {
    document.documentElement.classList.add("modo-oscuro");
  }
} catch (e) { /* sin almacenamiento */ }

/* Mitigación de clickjacking (CA-2026-03): GitHub Pages no permite enviar
   X-Frame-Options ni «frame-ancestors» como cabecera, así que el contenido se
   oculta si la página está dentro de un marco. */
(function () {
  var oculto = false;
  try { oculto = window.top !== window.self; }
  catch (e) { oculto = true; }   // acceso a window.top bloqueado: también está enmarcada
  if (oculto) { document.documentElement.classList.add("posible-marco-externo"); }
})();
