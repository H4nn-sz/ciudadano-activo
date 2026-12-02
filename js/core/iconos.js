/* =========================================================
   iconos.js — Iconos de línea (estilo Lucide, definido en la
   guía de estilo del informe) como SVG en línea.
   Uso en JS: CA.icono("search") · En HTML: data-icono="search"
   ========================================================= */
var CA = window.CA || {};

CA.iconos = {
  "search": "<circle cx='11' cy='11' r='7'/><path d='m20 20-3.5-3.5'/>",
  "menu": "<path d='M4 6h16M4 12h16M4 18h16'/>",
  "x": "<path d='M18 6 6 18M6 6l12 12'/>",
  "bell": "<path d='M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9'/><path d='M10.3 21a1.9 1.9 0 0 0 3.4 0'/>",
  "access": "<circle cx='12' cy='4.5' r='1.6'/><path d='m5 8.5 7 1.5 7-1.5M12 10v5m0 0-3 6m3-6 3 6'/>",
  "check": "<path d='M20 6 9 17l-5-5'/>",
  "check-circle": "<circle cx='12' cy='12' r='9'/><path d='m8.5 12 2.5 2.5 4.5-5'/>",
  "alert": "<path d='M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z'/><path d='M12 9v4M12 17h.01'/>",
  "info": "<circle cx='12' cy='12' r='9'/><path d='M12 16v-5M12 8h.01'/>",
  "arrow-right": "<path d='M5 12h14M13 6l6 6-6 6'/>",
  "download": "<path d='M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2'/>",
  "bookmark": "<path d='M18 21 12 17l-6 4V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z'/>",
  "link": "<path d='M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1'/><path d='M14 10a4.5 4.5 0 0 0-6.4 0l-3 3A4.5 4.5 0 0 0 11 19.4l1-1'/>",
  "map-pin": "<path d='M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z'/><circle cx='12' cy='10' r='2.8'/>",
  "clock": "<circle cx='12' cy='12' r='9'/><path d='M12 7v5l3 2'/>",
  "users": "<circle cx='9' cy='8' r='3.5'/><path d='M3 20a6 6 0 0 1 12 0'/><path d='M16 4.7a3.5 3.5 0 0 1 0 6.6M21 20a6 6 0 0 0-4-5.7'/>",
  "thumb-up": "<path d='M7 10v11H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm0 0 4-7a2.5 2.5 0 0 1 2.9 3.2L13 9h6a2 2 0 0 1 2 2.4l-1.5 8A2 2 0 0 1 17.5 21H7'/>",
  "message": "<path d='M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z'/>",
  "file": "<path d='M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z'/><path d='M14 3v5h5M9 13h6M9 17h6'/>",
  "image": "<rect x='3' y='4' width='18' height='16' rx='2'/><circle cx='9' cy='10' r='1.6'/><path d='m21 16-5-5-8 9'/>",
  "plus": "<path d='M12 5v14M5 12h14'/>",
  "home": "<path d='m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'/><path d='M9 21v-7h6v7'/>",
  "list": "<path d='M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01'/>",
  "landmark": "<path d='M3 21h18M5 18v-7M10 18v-7M14 18v-7M19 18v-7M12 3 3 8h18z'/>",
  "user": "<circle cx='12' cy='8' r='4'/><path d='M4 21a8 8 0 0 1 16 0'/>",
  "shield": "<path d='M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z'/><path d='m9 12 2 2 4-4'/>",
  "scale": "<path d='M12 4v16M7 20h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zm14 0-3 7a3 3 0 0 0 6 0z'/>",
  "flag": "<path d='M5 21V4s1-1 4-1 5 2 8 2 3-1 3-1v11s-1 1-3 1-5-2-8-2-4 1-4 1'/>",
  "calendar": "<rect x='3' y='5' width='18' height='16' rx='2'/><path d='M3 10h18M8 3v4M16 3v4'/>",
  "heart": "<path d='M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 6.7a4.5 4.5 0 0 1 8 2.8C20 15.4 12 20 12 20z'/>",
  "book": "<path d='M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0 0 4h14v-4'/>",
  "bus": "<rect x='4' y='4' width='16' height='13' rx='2.5'/><path d='M4 11h16M8 17v3M16 17v3M8 14h.01M16 14h.01'/>",
  "leaf": "<path d='M5 19C4 10 10 4 20 4c0 10-6 16-13 14'/><path d='M4 21c3-6 7-9 11-11'/>",
  "wallet": "<path d='M19 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V6'/><path d='M16 14h.01'/>",
  "send": "<path d='M21 3 3 10.5l7 3.5 3.5 7zM10 14l5-5'/>",
  "chevron": "<path d='m6 9 6 6 6-6'/>",
  "up": "<path d='M12 5 20 18H4z'/>",
  "dot": "<circle cx='12' cy='12' r='7'/>",
  "trash": "<path d='M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v5M14 11v5'/>",
  "bot": "<rect x='4' y='8' width='16' height='11' rx='3'/><path d='M12 8V5M9 13h.01M15 13h.01M9 16h6M2 13h2M20 13h2'/><circle cx='12' cy='4' r='1'/>",
  "down": "<path d='M12 19 4 6h16z'/>",
  "thumb-down": "<path d='M17 14V3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1zm0 0-4 7a2.5 2.5 0 0 1-2.9-3.2L11 15H5a2 2 0 0 1-2-2.4l1.5-8A2 2 0 0 1 6.5 3H17'/>",
  "silueta": "<circle cx='12' cy='9' r='4.2' fill='currentColor' stroke='none'/><path d='M3.5 24c0-5.2 3.8-8.6 8.5-8.6s8.5 3.4 8.5 8.6z' fill='currentColor' stroke='none'/>"
};

CA.icono = function (nombre, clase) {
  return "<svg class='icono" + (clase ? " " + clase : "") + "' viewBox='0 0 24 24' aria-hidden='true' focusable='false'>" + (CA.iconos[nombre] || "") + "</svg>";
};

/* Reemplaza los marcadores data-icono escritos en el HTML */
CA.pintarIconos = function (raiz) {
  Array.prototype.forEach.call((raiz || document).querySelectorAll("[data-icono]"), function (el) {
    el.insertAdjacentHTML("afterbegin", CA.icono(el.getAttribute("data-icono")));
    el.removeAttribute("data-icono");
  });
};
