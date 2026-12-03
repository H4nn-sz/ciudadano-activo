/* =========================================================
   camara.js — Enciende la cámara y muestra un análisis del
   rostro. Es una simulación: no hay reconocimiento facial y
   ninguna imagen se guarda ni se envía.
   ========================================================= */
CA.camara = (function () {
  "use strict";
  var PASOS = ["Rostro detectado", "Rasgos biométricos", "Prueba de vida", "Comparación con el DNI"];
  var DURACION_PASO = 800;
  var activo = null;

  function detener() {
    if (!activo) { return; }
    var a = activo; activo = null;
    window.clearTimeout(a.reloj);
    if (a.flujo) { a.flujo.getTracks().forEach(function (t) { t.stop(); }); }
    a.$caja.remove();
  }

  function mensajeDeError(e) {
    if (e && e.name === "NotAllowedError") { return "No diste permiso para usar la cámara. Actívalo en la barra de direcciones y reintenta."; }
    if (e && e.name === "NotFoundError") { return "No encontramos una cámara en este equipo."; }
    return "No se pudo encender la cámara. Revisa que otra aplicación no la esté usando.";
  }

  /* opciones: ancla (elemento tras el que se muestra), estado(texto), exito(), error(texto) */
  function verificar(opciones) {
    detener();
    if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) {
      opciones.error("Este navegador no permite usar la cámara.");
      return;
    }
    var $caja = $("<div class='camara'><div class='camara__marco'><video playsinline autoplay muted aria-label='Vista de tu cámara'></video><span class='camara__ovalo' aria-hidden='true'></span></div>" +
      "<ul class='camara__lista'>" + PASOS.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul></div>");
    $(opciones.ancla).after($caja);
    var yo = activo = { $caja: $caja, flujo: null, reloj: null };
    opciones.estado("Permite el uso de la cámara…");

    navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false }).then(function (flujo) {
      if (activo !== yo) { flujo.getTracks().forEach(function (t) { t.stop(); }); return; }
      yo.flujo = flujo;
      var video = $caja.find("video")[0];
      video.muted = true;
      video.srcObject = flujo;
      var p = video.play();
      if (p && p.catch) { p.catch(function () { /* ya se está reproduciendo */ }); }
      opciones.estado("Analizando tu rostro: mira a la cámara…");
      var n = 0;
      (function avanzar() {
        yo.reloj = window.setTimeout(function () {
          if (activo !== yo) { return; }
          $caja.find("li").eq(n).addClass("es-correcto");
          n++;
          if (n < PASOS.length) { avanzar(); return; }
          yo.reloj = window.setTimeout(function () { if (activo === yo) { detener(); opciones.exito(); } }, 400);
        }, DURACION_PASO);
      })();
    }).catch(function (e) {
      if (activo !== yo) { return; }
      detener();
      opciones.error(mensajeDeError(e));
    });
  }

  $(document).on("modal:cerrado", function (e, id) { if (id === "modal-acceso") { detener(); } });

  return { verificar: verificar, detener: detener };
})();
