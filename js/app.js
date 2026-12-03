/* =========================================================
   app.js — Punto de entrada: navegación por secciones
   (una sola Landing Page), cabecera y utilidades de
   accesibilidad.
   ========================================================= */
$(function () {
  var U = CA.util;
  var VISTAS = ["inicio", "distritos", "parlamentarios", "iniciativas", "muro", "aprendiendo", "nosotros", "panel"];
  var TITULOS = { inicio: "Opina antes, no después", distritos: "Distritos", parlamentarios: "Parlamentarios", iniciativas: "Iniciativas", muro: "Muro ciudadano", aprendiendo: "Aprendiendo", nosotros: "Nosotros", panel: "Mi panel", articulo: "Artículo" };
  var vistaActual = "";

  /* ---------- Navegación: #/vista/parametro ---------- */
  function navegar() {
    var hash = window.location.hash;
    if (hash === "#contenido") { return; }
    var partes = hash.replace(/^#\/?/, "").split("/");

    var vista = VISTAS.indexOf(partes[0]) !== -1 ? partes[0] : "inicio";
    var parametro = partes[1] || "";
    var esArticulo = partes[0] === "iniciativas" && partes[2] === "articulo";
    if (esArticulo) {
      if (CA.iniciativas.paginaArticulo(parametro, partes[3])) { vista = "articulo"; }
      else { U.aviso("No encontramos ese artículo.", "error"); parametro = ""; }
    }

    /* HU-008: sin sesión no se muestra información privada, ni al volver atrás */
    if (vista === "panel" && !CA.sesion.usuario() && !CA.sesion.autoridad()) {
      window.location.replace("#/inicio");
      U.aviso("Inicia sesión para ver tu panel.", "info");
      CA.sesion.abrir("ingreso");
      return;
    }

    var cambia = vista !== vistaActual;
    vistaActual = vista;
    $(".vista").prop("hidden", true);
    $("#vista-" + vista).prop("hidden", false);
    $("[data-ruta]").each(function () {
      if ($(this).data("ruta") === (vista === "articulo" ? "iniciativas" : vista)) { $(this).attr("aria-current", "page"); }
      else { $(this).removeAttr("aria-current"); }
    });
    document.title = "Ciudadano Activo | " + TITULOS[vista];
    cerrarMenus();
    $("#modal-mensaje").prop("hidden") || U.cerrarModal("modal-mensaje");
    if (vista !== "muro" && !$("#modal-propuesta").prop("hidden")) { U.cerrarModal("modal-propuesta"); }

    if (vista === "inicio") { CA.contenido.inicio(); }
    if (vista === "articulo") { window.scrollTo(0, 0); }
    if (vista === "distritos") { CA.distritos.pintar(parametro); }
    if (vista === "parlamentarios") { CA.contenido.autoridades(); }
    if (vista === "iniciativas") { CA.iniciativas.pintar(); }
    if (vista === "muro") { CA.muro.pintar(); if (parametro) { CA.muro.mostrar(parametro); } else if (!$("#modal-propuesta").prop("hidden")) { U.cerrarModal("modal-propuesta"); } }
    if (vista === "panel") { CA.panel.pintar(parametro || "resumen", partes[2] || ""); }

    if (vista === "iniciativas" && parametro) {
      if (!CA.iniciativas.detalle(parametro, partes[2] === "respuesta" ? "resumen" : null)) {
        U.aviso("No encontramos esa iniciativa.", "error");
      } else if (partes[2] === "respuesta") {
        window.setTimeout(function () {
          var bloque = document.getElementById("respuesta-oficial");
          if (bloque) { bloque.scrollIntoView(); bloque.focus(); }
        }, 80);
      }
    } else if (!$("#modal-detalle").prop("hidden")) {
      U.cerrarModal("modal-detalle");
    }
    if (cambia && !parametro) { window.scrollTo(0, 0); }
    if (!$("body").hasClass("con-modal") && cambia && navegar.inicializada) { $("#contenido").trigger("focus"); }
    navegar.inicializada = true;
  }

  /* ---------- Cabecera según la sesión ---------- */
  function cabecera() {
    var u = CA.sesion.usuario(), a = CA.sesion.autoridad();
    $(".solo-sesion").prop("hidden", !(u || a));
    $(".solo-ciudadano").prop("hidden", !u);
    $("#acceso-cabecera").prop("hidden", !!(u || a));
    if (u || a) {
      var nombre = u ? u.alias : a.cargo;
      $("#nombre-usuario").text(nombre);
      $("#avatar-usuario").html(U.avatar(u && u.perfil && u.perfil.foto ? u.perfil.foto : ""));
    } else {
      $("#nombre-usuario").text("Mi cuenta");
    }
    CA.panel.campana();
  }

  function cerrarMenus() {
    $(".desplegable__panel").prop("hidden", true);
    $("#btn-usuario, #btn-campana, #btn-accesibilidad").attr("aria-expanded", "false");
    $("#menu-principal").removeClass("abierto");
    $("#btn-menu").attr("aria-expanded", "false");
  }

  /* ---------- Alto contraste y texto grande ---------- */
  function preferencia(clave, valor) {
    try {
      if (valor === undefined) { return window.localStorage.getItem("ca." + clave) === "si"; }
      window.localStorage.setItem("ca." + clave, valor ? "si" : "no");
    } catch (e) { return false; }
  }

  function alternar(boton, clase, clave) {
    var activa = !$("html").hasClass(clase);
    $("html").toggleClass(clase, activa);
    $(boton).attr("aria-pressed", String(activa));
    preferencia(clave, activa);
    /* El modo oscuro y el alto contraste no se combinan: activar uno apaga el otro */
    var opuesto = { oscuro: ["#btn-contraste", "alto-contraste", "contraste"], contraste: ["#btn-oscuro", "modo-oscuro", "oscuro"] }[clave];
    if (activa && opuesto) { $("html").removeClass(opuesto[1]); $(opuesto[0]).attr("aria-pressed", "false"); preferencia(opuesto[2], false); }
    var nombres = { contraste: "Alto contraste ", oscuro: "Modo oscuro ", texto: "Texto grande " };
    U.aviso(nombres[clave] + (activa ? "activado." : "desactivado."), "info");
  }

  function iniciarAccesibilidad() {
    [["#btn-contraste", "alto-contraste", "contraste"], ["#btn-oscuro", "modo-oscuro", "oscuro"], ["#btn-texto", "texto-grande", "texto"]].forEach(function (x) {
      if (preferencia(x[2]) && !(x[2] === "oscuro" && preferencia("contraste"))) { $("html").addClass(x[1]); $(x[0]).attr("aria-pressed", "true"); }
      $(x[0]).on("click", function () { alternar(this, x[1], x[2]); });
    });
    $(".saltar").on("click", function (e) { e.preventDefault(); $("#contenido").trigger("focus")[0].scrollIntoView(); });
  }

  CA.pintarIconos();

  CA.bd.cargar().then(function () {
    CA.sesion.iniciarModulo();
    CA.iniciativas.iniciarModulo();
    CA.muro.iniciarModulo();
    CA.panel.iniciarModulo();
    CA.contenido.iniciarModulo();
    CA.distritos.iniciarModulo();
    CA.asistente.iniciarModulo();
    iniciarAccesibilidad();

    $("#btn-menu").on("click", function () {
      var abrir = !$("#menu-principal").hasClass("abierto");
      cerrarMenus();
      $("#menu-principal").toggleClass("abierto", abrir);
      $(this).attr("aria-expanded", String(abrir));
    });
    $("#btn-usuario, #btn-campana, #btn-accesibilidad").on("click", function () {
      var $panel = $("#" + $(this).attr("aria-controls")), abrir = $panel.prop("hidden");
      cerrarMenus();
      $panel.prop("hidden", !abrir);
      $(this).attr("aria-expanded", String(abrir));
    });
    $(document).on("click", function (e) { if (!$(e.target).closest(".herramientas").length) { cerrarMenus(); } });
    $(document).on("keydown", function (e) { if (e.key === "Escape") { cerrarMenus(); } });
    $("#menu-principal, .desplegable__panel").on("click", "a", cerrarMenus);

    /* Al cerrar el detalle se vuelve al listado sin perder los filtros */
    $(document).on("modal:cerrado", function (e, id) {
      if (id === "modal-detalle") {
        CA.iniciativas.cerrarDetalle();
        if (/^#\/iniciativas\//.test(window.location.hash)) { window.location.hash = "#/iniciativas"; }
      }
    });

    $(document).on("sesion:cambio", function () {
      cabecera();
      if (!CA.sesion.usuario() && !CA.sesion.autoridad()) { CA.muro.limpiarFormulario(); $("#form-propuesta").prop("hidden", true); }
      if (vistaActual === "muro") { CA.muro.pintar(); }
      if (vistaActual === "panel") { CA.panel.pintar(); }
      if (vistaActual === "iniciativas") { CA.iniciativas.pintar(); }
    });

    $("#btn-restablecer").on("click", function () {
      if (!window.confirm("¿Restablecer los datos de prueba? Se borrará lo que registraste en este navegador.")) { return; }
      try { window.sessionStorage.clear(); } catch (e) { /* sin almacenamiento */ }
      CA.bd.restablecer().then(function () { window.location.href = window.location.pathname; });
    });

    $(window).on("hashchange", navegar);
    cabecera();
    navegar();
    CA.terminos.iniciarModulo();
    $("body").addClass("listo");
  });
});
