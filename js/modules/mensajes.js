/* =========================================================
   mensajes.js — Mensajería integrada.
   · Despachos de demostración: conversación de ida y vuelta
     con el Panel de autoridad.
   · Personas reales del directorio: el mensaje solo se guarda
     en este navegador; nunca se envía ni se simula respuesta.
   ========================================================= */
CA.mensajes = (function () {
  var U = CA.util;
  var actual = "";          // contacto de la conversación abierta
  var pendiente = null;     // contacto a abrir después de iniciar sesión
  var abierto = false;

  function lista() {
    CA.bd.datos.mensajes = CA.bd.datos.mensajes || [];
    return CA.bd.datos.mensajes;
  }

  /* Reúne despachos ficticios, Poder Ejecutivo y legisladores */
  function contacto(id) {
    var d = CA.bd.autoridad(id);
    if (d) { return { id: d.id, nombre: d.nombre, detalle: d.cargo + " · " + d.jurisdiccion, foto: "", demo: true }; }
    var g = CA.gobierno.filter(function (x) { return x.id === id; })[0];
    if (g) { return { id: g.id, nombre: g.nombre, detalle: g.cargo, foto: g.foto || "", demo: false }; }
    var l = CA.legisladores.filter(function (x) { return x.id === id; })[0];
    if (!l) { return null; }
    return { id: l.id, nombre: l.nombre, detalle: l.cargo || (l.camara === "Senado" ? "Senado" : "Cámara de Diputados") + " · " + CA.contenido.bancada(l.bancada).nombre, foto: l.foto || "", demo: false };
  }

  function avatar(c) {
    return c.foto ? "<img class='avatar' src='" + c.foto + "' alt=''>" : "<span class='avatar' aria-hidden='true'>" + (c.demo ? CA.icono("landmark") : U.esc(CA.contenido.iniciales(c.nombre))) + "</span>";
  }

  function hilo(seudonimo, destino) {
    return lista().filter(function (m) { return m.seudonimo === seudonimo && m.destino === destino; });
  }

  function sinLeer(destino) {
    var u = CA.sesion.usuario();
    if (!u) { return 0; }
    return lista().filter(function (m) { return m.seudonimo === u.seudonimo && m.de !== "ciudadano" && !m.leidoCiudadano && (!destino || m.destino === destino); }).length;
  }

  function insignia() {
    var n = sinLeer();
    $("#contador-chat").text(n).prop("hidden", !n);
    $("#btn-chat .solo-lector").text(n ? ", " + n + " sin leer" : "");
    $("#btn-chat").prop("hidden", !!CA.sesion.autoridad());
  }

  function burbuja(m, c) {
    var mio = m.de === "ciudadano";
    var estado = mio ? (c.demo ? "Enviado al despacho" : "Guardado en tu navegador · no se envía") : (m.de === "auto" ? "Respuesta automática" : c.nombre);
    return "<li class='burbuja" + (mio ? " burbuja--mia" : "") + "'><p>" + U.esc(m.texto) + "</p><span>" + U.esc(estado) + " · " + U.formatoFechaHora(m.fecha) + "</span></li>";
  }

  function pintar() {
    var u = CA.sesion.usuario();
    if (!u) { return; }
    var ids = [];
    lista().filter(function (m) { return m.seudonimo === u.seudonimo; }).slice().reverse().forEach(function (m) { if (ids.indexOf(m.destino) === -1) { ids.push(m.destino); } });
    if (actual && ids.indexOf(actual) === -1) { ids.unshift(actual); }
    CA.autoridades.forEach(function (a) { if (a.correo && ids.indexOf(a.id) === -1) { ids.push(a.id); } });

    var contactos = ids.map(contacto).filter(Boolean).map(function (c) {
      var h = hilo(u.seudonimo, c.id), ultimo = h[h.length - 1], n = sinLeer(c.id);
      return "<li><button type='button' class='contacto' data-chat='" + c.id + "'" + (c.id === actual ? " aria-current='true'" : "") + ">" + avatar(c) +
        "<span><strong>" + U.esc(c.nombre) + "</strong><small>" + U.esc(ultimo ? ultimo.texto : c.detalle) + "</small></span>" + (n ? "<span class='contacto__nuevos'>" + n + "<span class='solo-lector'> sin leer</span></span>" : "") + "</button></li>";
    }).join("");

    var c = actual && contacto(actual), panel;
    if (c) {
      var h = hilo(u.seudonimo, c.id);
      panel = "<header class='conversacion__cabecera'><button type='button' class='btn-icono conversacion__volver' id='btn-volver-chat'>" + CA.icono("chevron") + "<span class='solo-lector'>Volver a las conversaciones</span></button>" + avatar(c) +
        "<p><strong>" + U.esc(c.nombre) + "</strong><br><span class='meta'>" + U.esc(c.detalle) + "</span></p></header>" +
        "<p class='conversacion__aviso" + (c.demo ? "" : " conversacion__aviso--real") + "'>" + CA.icono(c.demo ? "info" : "alert") +
        (c.demo ? "<span>Despacho ficticio de demostración. Responde desde su Panel de autoridad.</span>" :
          "<span><strong>Este mensaje no se envía a " + U.esc(c.nombre) + ".</strong> Es un prototipo: se guarda solo en tu navegador y no habrá respuesta. Para escribirle usa sus canales oficiales.</span>") + "</p>" +
        "<ul class='conversacion__mensajes' id='mensajes-hilo' aria-live='polite'>" + (h.length ? h.map(function (m) { return burbuja(m, c); }).join("") : "<li class='nota'>Escribe tu primer mensaje con respeto y de forma concreta.</li>") + "</ul>" +
        "<form id='form-chat' novalidate><label class='solo-lector' for='chat-texto'>Mensaje</label><textarea id='chat-texto' rows='2' maxlength='600' placeholder='Escribe un mensaje'></textarea>" +
        "<button type='submit' class='btn btn--principal'>" + CA.icono("send") + "<span>" + (c.demo ? "Enviar" : "Guardar") + "</span></button><p class='error' id='chat-texto-error'></p></form>";
    } else {
      panel = "<div class='conversacion__vacia'>" + CA.icono("message") + "<p><strong>Tus mensajes</strong></p><p class='nota'>Elige una conversación o abre un perfil del directorio y pulsa «Mensaje».</p></div>";
    }
    $("#contenido-chat").html("<div class='chat" + (c ? " chat--abierto" : "") + "'><nav class='chat__lista' aria-label='Conversaciones'><ul>" + contactos + "</ul></nav><section class='conversacion' aria-label='Conversación'>" + panel + "</section></div>");
    var cont = document.getElementById("mensajes-hilo");
    if (cont) { cont.scrollTop = cont.scrollHeight; }
  }

  function marcarLeidos() {
    var u = CA.sesion.usuario();
    if (!u || !actual) { return; }
    hilo(u.seudonimo, actual).forEach(function (m) { if (m.de !== "ciudadano") { m.leidoCiudadano = true; } });
    CA.bd.guardar();
    insignia();
  }

  function abrir(id) {
    if (!CA.sesion.usuario()) {
      if (CA.sesion.autoridad()) { window.location.hash = "#/panel/mensajes"; return; }
      pendiente = id || "";
      CA.sesion.exigirCiudadano();
      return;
    }
    actual = id && contacto(id) ? id : "";
    marcarLeidos();
    pintar();
    abierto = true;
    U.abrirModal("modal-chat");
    window.setTimeout(function () { var t = document.getElementById("chat-texto"); if (t && actual) { t.focus(); } }, 60);
  }

  function enviar(e) {
    e.preventDefault();
    var u = CA.sesion.usuario(), c = contacto(actual);
    if (!u || !c) { return; }
    var texto = $.trim($("#chat-texto").val());
    var error = texto.length < 2 ? "Escribe un mensaje antes de enviarlo." : CA.moderador.esOfensivo(texto) ? "Revisa el texto: contiene expresiones ofensivas." : "";
    if (!U.marcarError("chat-texto", error)) { return; }
    var primero = !hilo(u.seudonimo, c.id).length;
    lista().push({ id: U.identificador("m"), seudonimo: u.seudonimo, alias: u.alias, destino: c.id, de: "ciudadano", texto: texto, fecha: new Date().toISOString(), leidoCiudadano: true, leidoDespacho: false });
    if (c.demo && primero) {
      lista().push({ id: U.identificador("m"), seudonimo: u.seudonimo, alias: u.alias, destino: c.id, de: "auto", texto: "Recibimos tu mensaje. El despacho lo revisará desde su panel.", fecha: new Date().toISOString(), leidoCiudadano: true, leidoDespacho: true });
    }
    CA.bd.guardar();
    pintar();
    $("#chat-texto").trigger("focus");
  }

  /* ---------- Bandeja del despacho (Panel de autoridad) ---------- */
  function bandeja(a) {
    var hilos = {};
    lista().filter(function (m) { return m.destino === a.id; }).forEach(function (m) { (hilos[m.seudonimo] = hilos[m.seudonimo] || []).push(m); });
    var claves = Object.keys(hilos);
    if (!claves.length) { return "<p class='nota'>Todavía no llegan mensajes de la ciudadanía.</p>"; }
    return "<div class='pila formulario--medio'>" + claves.map(function (s, k) {
      var h = hilos[s];
      return "<article class='tarjeta'><h2>" + U.esc(h[0].alias) + "</h2><ul class='conversacion__mensajes conversacion__mensajes--panel'>" + h.map(function (m) {
        var mio = m.de !== "ciudadano";
        return "<li class='burbuja" + (mio ? " burbuja--mia" : "") + "'><p>" + U.esc(m.texto) + "</p><span>" + (m.de === "auto" ? "Respuesta automática" : mio ? "Tu despacho" : U.esc(m.alias)) + " · " + U.formatoFechaHora(m.fecha) + "</span></li>";
      }).join("") + "</ul><form data-responder-mensaje='" + U.esc(s) + "' novalidate><div class='campo'><label for='resp-" + k + "'>Responder a " + U.esc(h[0].alias) + "</label><textarea id='resp-" + k + "' rows='2' maxlength='600'></textarea><p class='error' id='resp-" + k + "-error'></p></div><button type='submit' class='btn btn--secundario'>" + CA.icono("send") + "Enviar respuesta</button></form></article>";
    }).join("") + "</div>";
  }

  function responder(e) {
    e.preventDefault();
    var a = CA.sesion.autoridad(), s = $(this).data("responder-mensaje"), $t = $(this).find("textarea"), texto = $.trim($t.val());
    if (!a || !U.marcarError($t.attr("id"), texto.length >= 2 ? "" : "Escribe la respuesta.")) { return; }
    var ahora = new Date().toISOString();
    hilo(s, a.id).forEach(function (m) { m.leidoDespacho = true; });
    lista().push({ id: U.identificador("m"), seudonimo: s, alias: hilo(s, a.id)[0].alias, destino: a.id, de: "despacho", texto: texto, fecha: ahora, leidoCiudadano: false, leidoDespacho: true });
    CA.bd.datos.notificaciones.push({ id: U.identificador("n"), seudonimo: s, texto: "Tienes un mensaje nuevo", detalle: a.nombre, enlace: "#/mensajes/" + a.id, fecha: ahora, leida: false });
    CA.bd.guardar();
    CA.panel.pintar("mensajes");
    U.aviso("Respuesta enviada.");
  }

  function iniciarModulo() {
    $("#btn-chat").on("click", function () { abrir(); });
    $(document).on("click", "[data-mensaje]", function () {
      var id = $(this).data("mensaje");
      U.cerrarModal("modal-mensaje");
      abrir(id);
    });
    var $m = $("#modal-chat");
    $m.on("click", "[data-chat]", function () { actual = String($(this).data("chat")); marcarLeidos(); pintar(); $("#chat-texto").trigger("focus"); });
    $m.on("click", "#btn-volver-chat", function () { actual = ""; pintar(); $("#contenido-chat [data-chat]").first().trigger("focus"); });
    $m.on("submit", "#form-chat", enviar);
    $m.on("keydown", "#chat-texto", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $("#form-chat").trigger("submit"); } });
    $("#vista-panel").on("submit", "[data-responder-mensaje]", responder);
    $(document).on("modal:cerrado", function (e, id) { if (id === "modal-chat") { abierto = false; actual = ""; } });
    $(document).on("modal:cerrado", function (e, id) { if (id === "modal-acceso") { window.setTimeout(function () { if (!CA.sesion.usuario()) { pendiente = null; } }, 0); } });
    $(document).on("sesion:cambio", function () {
      insignia();
      if (!CA.sesion.usuario()) { $("#contenido-chat").empty(); return; }
      if (pendiente !== null) {
        var id = pendiente;
        pendiente = null;
        window.setTimeout(function () { abrir(id); }, 350);
      } else if (abierto) { pintar(); }
    });
    insignia();
  }

  return { iniciarModulo: iniciarModulo, abrir: abrir, bandeja: bandeja };
})();
