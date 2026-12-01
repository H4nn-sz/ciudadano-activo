/* =========================================================
   autenticacion.js — HU-001, HU-002, HU-004, HU-007, HU-008
   Registro con DNI, inicio de sesión, 2FA de autoridades,
   consentimiento (Ley 29733), cierre y expiración de sesión.
   ========================================================= */
CA.sesion = (function () {
  var U = CA.util, V = CA.validar;
  var CLAVE = "ciudadanoActivo.sesion";
  var actual = null;          // { tipo: "ciudadano"|"autoridad", id, ultima }
  var pendiente = null;       // registro esperando el código OTP
  var codigo2fa = null;       // { valor, vence, correo }

  function leer() {
    try { actual = JSON.parse(window.sessionStorage.getItem(CLAVE)); } catch (e) { actual = null; }
    if (actual && actual.tipo === "ciudadano" && !usuario()) { actual = null; }
  }

  function escribir() {
    try {
      if (actual) { window.sessionStorage.setItem(CLAVE, JSON.stringify(actual)); }
      else { window.sessionStorage.removeItem(CLAVE); }
    } catch (e) { /* la sesión queda solo en memoria */ }
  }

  function usuario() {
    if (!actual || actual.tipo !== "ciudadano") { return null; }
    return CA.bd.datos.usuarios.filter(function (u) { return u.id === actual.id; })[0] || null;
  }

  function autoridad() {
    return actual && actual.tipo === "autoridad" ? CA.bd.autoridad(actual.id) : null;
  }

  function iniciar(tipo, id) {
    actual = { tipo: tipo, id: id, ultima: Date.now(), token: U.identificador("tk") };
    escribir();
    U.cerrarModal("modal-acceso");
    $(document).trigger("sesion:cambio");
  }

  /* HU-008: invalida el token y limpia los datos privados de la pantalla */
  function cerrar(motivo) {
    if (!actual) { return; }
    actual = null;
    escribir();
    $("#contenido-panel, #lista-campana, #contenido-detalle").empty();
    $("#form-propuesta")[0].reset();
    $(".modal").each(function () { U.cerrarModal(this.id); });
    $(document).trigger("sesion:cambio");
    window.location.replace("#/inicio");
    if (motivo) { U.mensaje("Sesión finalizada", "<p>" + U.esc(motivo) + "</p>"); abrir("ingreso"); }
    else { U.aviso("Cerraste sesión correctamente.", "info"); }
  }

  function limiteInactividad() {
    var prueba = Number(new URLSearchParams(window.location.search).get("inactividad"));
    return prueba > 0 ? prueba * 1000 : CA.config.minutosInactividad * 60000;
  }

  /* Antes de cualquier acción se comprueba el tiempo sin interacción */
  function vigilar(evento) {
    if (!actual) { return; }
    if (Date.now() - actual.ultima > limiteInactividad()) {
      if (evento) { evento.preventDefault(); evento.stopImmediatePropagation(); }
      cerrar("Tu sesión expiró por seguridad. Vuelve a iniciar sesión para continuar.");
      return;
    }
    actual.ultima = Date.now();
    escribir();
  }

  function abrir(pestana) {
    seleccionar(pestana || "ingreso");
    U.abrirModal("modal-acceso");
  }

  function seleccionar(pestana) {
    $("[data-acceso]").each(function () {
      var activo = $(this).data("acceso") === pestana;
      $(this).attr("aria-selected", String(activo));
      $("#acceso-" + $(this).data("acceso")).prop("hidden", !activo);
    });
  }

  /* ---------- HU-001: registro ---------- */
  function registrar(e) {
    e.preventDefault();
    var $f = $(this);
    U.limpiarErrores($f);
    var d = {
      dni: $.trim($("#reg-dni").val()), digito: $.trim($("#reg-digito").val()), emision: $("#reg-emision").val(),
      correo: $.trim($("#reg-correo").val()).toLowerCase(), clave: $("#reg-clave").val()
    };
    var ok = [
      U.marcarError("reg-dni", V.dni(d.dni)),
      U.marcarError("reg-digito", V.digito(d.digito)),
      U.marcarError("reg-emision", d.emision ? "" : "Selecciona la fecha de emisión de tu DNI."),
      U.marcarError("reg-correo", V.correo(d.correo)),
      U.marcarError("reg-clave", V.clave(d.clave))
    ].every(Boolean);
    if (!ok) { $f.find("[aria-invalid='true']").first().trigger("focus"); return; }

    var oficial = CA.padron[d.dni];
    if (!oficial || oficial.digito !== d.digito || oficial.emision !== d.emision) {
      $("#reg-mensaje").text("No pudimos verificar tu identidad: el DNI, el dígito verificador o la fecha de emisión no coinciden con el registro oficial. No se creó ninguna cuenta.");
      return;
    }
    Promise.all([U.resumir(d.dni), U.resumir(d.clave)]).then(function (r) {
      var existentes = CA.bd.datos.usuarios;
      if (existentes.some(function (u) { return u.dni === r[0]; })) {
        $("#reg-mensaje").text("Ese DNI ya tiene una cuenta activa. Inicia sesión o recupera tu contraseña.");
        return;
      }
      if (existentes.some(function (u) { return u.correo === d.correo; })) {
        U.marcarError("reg-correo", "Ese correo ya está registrado.");
        return;
      }
      pendiente = {
        codigo: U.codigo(),
        cuenta: {
          id: U.identificador("u"), dni: r[0], clave: r[1], correo: d.correo, nombre: oficial.nombre,
          alias: "Vecino " + Math.floor(1000 + Math.random() * 9000), seudonimo: U.identificador("sd"),
          departamento: "", provincia: "", distrito: "", temas: [], consentimiento: null, intentos: 0,
          bloqueadoHasta: 0, lider: null, siguiendo: [], alertas: null
        }
      };
      $("#form-registro").prop("hidden", true);
      $("#form-otp").prop("hidden", false);
      $("#otp-correo").html("<strong>Registro iniciado.</strong> Correo simulado enviado a " + U.esc(d.correo) +
        ": tu código de activación es <strong id='otp-valor'>" + pendiente.codigo + "</strong>.");
      $("#otp-codigo").val("").trigger("focus");
    });
  }

  function activar(e) {
    e.preventDefault();
    if (!pendiente) { return; }
    if ($.trim($("#otp-codigo").val()) !== pendiente.codigo) {
      U.marcarError("otp-codigo", "El código no coincide. Revisa el correo e inténtalo otra vez.");
      return;
    }
    CA.bd.datos.usuarios.push(pendiente.cuenta);
    CA.bd.guardar();
    var id = pendiente.cuenta.id;
    pendiente = null;
    $("#form-registro")[0].reset();
    $("#form-registro").prop("hidden", false);
    $("#form-otp").prop("hidden", true);
    iniciar("ciudadano", id);
    U.aviso("Cuenta creada y activada. Configura tu distrito y revisa tu privacidad.");
    window.location.hash = "#/panel/privacidad";
  }

  /* ---------- HU-002: inicio de sesión con bloqueo ---------- */
  function ingresar(e) {
    e.preventDefault();
    var $f = $(this);
    U.limpiarErrores($f);
    var dni = $.trim($("#ingreso-dni").val()), clave = $("#ingreso-clave").val();
    var ok = [U.marcarError("ingreso-dni", V.dni(dni)), U.marcarError("ingreso-clave", V.obligatorio(clave, "contraseña"))].every(Boolean);
    if (!ok) { return; }
    Promise.all([U.resumir(dni), U.resumir(clave)]).then(function (r) {
      var u = CA.bd.datos.usuarios.filter(function (x) { return x.dni === r[0]; })[0];
      if (!u) { $("#ingreso-mensaje").text("El DNI o la contraseña no son correctos."); return; }
      if (u.bloqueadoHasta > Date.now()) {
        var min = Math.ceil((u.bloqueadoHasta - Date.now()) / 60000);
        $("#ingreso-mensaje").text("Acceso bloqueado por seguridad. Inténtalo en " + min + " min o restablece tu contraseña.");
        return;
      }
      if (u.clave !== r[1]) {
        u.intentos++;
        if (u.intentos >= CA.config.intentosMaximos) {
          u.bloqueadoHasta = Date.now() + CA.config.minutosBloqueo * 60000;
          u.intentos = 0;
          $("#ingreso-mensaje").text("Cinco intentos fallidos: tu acceso queda bloqueado por 15 minutos. Te sugerimos restablecer tu contraseña.");
        } else {
          $("#ingreso-mensaje").text("El DNI o la contraseña no son correctos. Intentos restantes: " + (CA.config.intentosMaximos - u.intentos) + ".");
        }
        CA.bd.guardar();
        return;
      }
      u.intentos = 0;
      CA.bd.guardar();
      $f[0].reset();
      iniciar("ciudadano", u.id);
      U.aviso("Bienvenido, " + u.alias + (u.distrito ? ". Mostramos primero lo de " + u.distrito + "." : "."));
      window.location.hash = "#/panel";
    });
  }

  /* ---------- HU-004: autoridad con doble factor ---------- */
  function validarCorreoAutoridad() {
    var correo = $.trim($("#aut-correo").val()).toLowerCase();
    var error = V.correoInstitucional(correo);
    U.marcarError("aut-correo", error);
    return error ? null : correo;
  }

  function pedirCodigo() {
    U.limpiarErrores($("#form-autoridad"));
    var correo = validarCorreoAutoridad();
    if (!correo) { return; }
    codigo2fa = { valor: U.codigo(), vence: Date.now() + 5 * 60000, correo: correo };
    $("#aut-codigo-simulado").prop("hidden", false)
      .html("Autenticador simulado: código <strong id='aut-valor'>" + codigo2fa.valor + "</strong> (vence en 5 minutos).");
  }

  function ingresarAutoridad(e) {
    e.preventDefault();
    U.limpiarErrores($(this));
    var correo = validarCorreoAutoridad();
    if (!correo) { return; }
    var cuenta = CA.autoridades.filter(function (a) { return a.correo === correo; })[0];
    if (!cuenta || $("#aut-clave").val() !== "Demo1234") {
      $("#aut-mensaje").text("El correo institucional o la contraseña no son correctos.");
      return;
    }
    if (!codigo2fa || codigo2fa.correo !== correo || codigo2fa.vence < Date.now() || $.trim($("#aut-codigo").val()) !== codigo2fa.valor) {
      U.marcarError("aut-codigo", "Solicita un código y escríbelo antes de que venza.");
      return;
    }
    codigo2fa = null;
    this.reset();
    $("#aut-codigo-simulado").prop("hidden", true);
    iniciar("autoridad", cuenta.id);
    U.aviso("Acceso institucional verificado: " + cuenta.cargo + " · " + cuenta.jurisdiccion + ".");
    window.location.hash = "#/panel";
  }

  /* ---------- HU-007: consentimiento informado ---------- */
  var trasConsentir = null;

  function exigirCiudadano() {
    if (usuario()) { return true; }
    if (autoridad()) { U.aviso("Las cuentas de autoridad no registran posturas ni apoyos.", "info"); return false; }
    U.aviso("Inicia sesión con tu DNI para participar.", "info");
    abrir("ingreso");
    return false;
  }

  function exigirConsentimiento(continuar) {
    if (!exigirCiudadano()) { return false; }
    if (usuario().consentimiento) { return true; }
    trasConsentir = continuar || null;
    $("#form-consentimiento")[0].reset();
    U.limpiarErrores($("#form-consentimiento"));
    U.abrirModal("modal-consentimiento");
    return false;
  }

  function consentir(e) {
    e.preventDefault();
    if (!$("#acepto-ley").prop("checked")) {
      U.marcarError("acepto-ley", "Marca la casilla para autorizar el tratamiento de tus datos.");
      return;
    }
    var u = usuario();
    if (!u) { return; }
    u.consentimiento = { fecha: new Date().toISOString(), version: "Ley N.° 29733" };
    CA.bd.guardar();
    U.cerrarModal("modal-consentimiento");
    U.aviso("Consentimiento registrado el " + U.formatoFechaHora(u.consentimiento.fecha) + ".");
    $(document).trigger("sesion:cambio");
    if (trasConsentir) { var f = trasConsentir; trasConsentir = null; f(); }
  }

  function iniciarModulo() {
    leer();
    $("#btn-ingresar").on("click", function () { abrir("ingreso"); });
    $("[data-acceso]").on("click", function () { seleccionar($(this).data("acceso")); });
    $("#form-registro").on("submit", registrar);
    $("#form-otp").on("submit", activar);
    $("#form-ingreso").on("submit", ingresar);
    $("#btn-2fa").on("click", pedirCodigo);
    $("#form-autoridad").on("submit", ingresarAutoridad);
    $("#form-consentimiento").on("submit", consentir);
    $("#btn-salir").on("click", function () { cerrar(); });
    $("#reg-dni, #reg-digito, #ingreso-dni, #otp-codigo, #aut-codigo").on("input", function () {
      this.value = this.value.replace(/\D/g, "");
    });
    $("#btn-recuperar").on("click", function () {
      var dni = $.trim($("#ingreso-dni").val());
      U.mensaje("Recuperar contraseña", "<p>En el prototipo, restablece los datos de prueba desde el pie de página o usa la cuenta de demostración." +
        (dni ? " Se enviaría un enlace temporal al correo asociado al DNI ingresado." : "") + "</p>");
    });
    /* Se vigila en fase de captura para bloquear la acción si la sesión venció */
    ["click", "submit", "keydown"].forEach(function (tipo) { document.addEventListener(tipo, vigilar, true); });
    window.setInterval(function () {
      if (actual && Date.now() - actual.ultima > limiteInactividad()) {
        $("#contenido-panel, #lista-campana").empty();
      }
    }, 15000);
  }

  return {
    iniciarModulo: iniciarModulo, usuario: usuario, autoridad: autoridad, cerrar: cerrar, abrir: abrir,
    exigirCiudadano: exigirCiudadano, exigirConsentimiento: exigirConsentimiento
  };
})();
