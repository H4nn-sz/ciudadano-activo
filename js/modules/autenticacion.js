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
    if (motivo) { U.mensaje("Sesión finalizada", "<p>" + U.esc(motivo) + "</p>"); abrir("elegir"); }
    else { U.aviso("Cerraste sesión correctamente.", "info"); }
  }

  /* El plazo sale solo de la configuración: la dirección de la página no puede alterarlo (CWE-613) */
  function limiteInactividad() { return CA.config.minutosInactividad * 60000; }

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

  /* Vistas del modal: elegir (acceder o registrarme) > tipo (ciudadano o parlamentario) > formularios */
  var VISTAS = {
    elegir: "Accede a Ciudadano Activo", tipo: "Acceder", ingreso: "Acceso ciudadano",
    registro: "Crear mi cuenta", autoridad: "Acceso de parlamentarios y autoridades"
  };

  function abrir(vista) {
    seleccionar(vista || "elegir");
    U.abrirModal("modal-acceso");
  }

  function seleccionar(vista) {
    if (!VISTAS[vista]) { vista = "elegir"; }
    Object.keys(VISTAS).forEach(function (k) { $("#acceso-" + k).prop("hidden", k !== vista); });
    $("#titulo-acceso").text(VISTAS[vista]);
    if (vista === "autoridad") { reiniciarAutoridad(); }
    if (vista === "registro") { reiniciarRegistro(); }
  }

  /* ---------- Límite de intentos por navegador (cuentas inexistentes y autoridades) ---------- */
  var LIMITES = "ciudadanoActivo.limites";

  function leerLimites() {
    try { return JSON.parse(window.localStorage.getItem(LIMITES)) || {}; } catch (e) { return {}; }
  }

  function guardarLimites(o) {
    try { window.localStorage.setItem(LIMITES, JSON.stringify(o)); } catch (e) { /* sin almacenamiento */ }
  }

  function minutosBloqueo(clave) {
    var l = leerLimites()[clave];
    return l && l.hasta > Date.now() ? Math.ceil((l.hasta - Date.now()) / 60000) : 0;
  }

  function registrarFallo(clave, maximo) {
    var tope = maximo || CA.config.intentosMaximos;
    var todo = leerLimites(), l = todo[clave] || { n: 0, hasta: 0 };
    l.n++;
    var bloqueado = l.n >= tope;
    if (bloqueado) { l.hasta = Date.now() + CA.config.minutosBloqueo * 60000; l.n = 0; }
    todo[clave] = l;
    guardarLimites(todo);
    return { bloqueado: bloqueado, restantes: tope - l.n, tope: tope };
  }

  function limpiarFallos(clave) {
    var todo = leerLimites();
    delete todo[clave];
    guardarLimites(todo);
  }

  function textoFallo(f, base) {
    return f.bloqueado ? (f.tope === 3 ? "Tres" : "Cinco") + " intentos fallidos: queda bloqueado por " + CA.config.minutosBloqueo + " minutos."
      : base + " Intentos restantes: " + f.restantes + ".";
  }

  /* ---------- HU-001: registro ---------- */
  var facialRegistro = false;
  var CARAS = { "reg-foto": "delantera", "reg-dorso": "trasera" };
  var fotosDni = {};   // contenido de cada cara, solo mientras dura el registro

  function reiniciarRegistro() {
    pendiente = null;
    facialRegistro = false;
    fotosDni = {};
    CA.camara.detener();
    U.quitarVista("#form-reg-identidad");
    $("#form-registro").prop("hidden", false);
    $("#form-reg-identidad, #form-otp").prop("hidden", true);
    $("#form-reg-identidad").each(function () { this.reset(); });
    $("#btn-reg-facial").prop("disabled", true).text("Iniciar");
    $("#reg-facial-estado").text("Pendiente: sube primero las dos caras de tu DNI.");
    $("#reg-mensaje, #reg-identidad-mensaje").text("");
  }

  function edad(fecha) {
    var n = new Date(fecha + "T00:00:00"), h = new Date();
    var a = h.getFullYear() - n.getFullYear();
    if (h.getMonth() < n.getMonth() || (h.getMonth() === n.getMonth() && h.getDate() < n.getDate())) { a--; }
    return a;
  }

  function errorFoto(archivo, cara) {
    if (!archivo) { return "Sube la foto de la parte " + cara + " de tu DNI."; }
    if (["image/jpeg", "image/png"].indexOf(archivo.type) === -1) { return "La foto debe ser JPG o PNG."; }
    if (!archivo.size) { return "El archivo está vacío."; }
    if (archivo.size > CA.config.maximoMB * 1048576) { return "El archivo supera el límite máximo de " + CA.config.maximoMB + " MB."; }
    return "";
  }

  function estadoBotonFacial() {
    var listas = !!(fotosDni["reg-foto"] && fotosDni["reg-dorso"]);
    facialRegistro = false;
    CA.camara.detener();
    $("#btn-reg-facial").prop("disabled", !listas).text("Iniciar");
    $("#reg-facial-estado").text(listas ? "Pendiente: enciende la cámara para analizar tu rostro." : "Pendiente: sube primero las dos caras de tu DNI.");
  }

  function cambiarFoto() {
    var entrada = this, id = entrada.id, archivo = entrada.files && entrada.files[0];
    var problema = errorFoto(archivo, CARAS[id]);
    delete fotosDni[id];
    U.quitarVista($(entrada).closest(".soltar"));
    U.marcarError(id, problema);
    estadoBotonFacial();
    if (problema) { return; }
    function rechazar(texto) { entrada.value = ""; U.marcarError(id, texto); }
    V.contenido(archivo).then(function (error) {
      if (error) { rechazar(error); return; }
      var lector = new FileReader();
      lector.onload = function () {
        if (entrada.files[0] !== archivo) { return; }
        var imagen = new Image();
        imagen.onerror = function () { rechazar("No se pudo abrir la imagen. Prueba con otra foto."); };
        imagen.onload = function () {
          var otra = id === "reg-foto" ? "reg-dorso" : "reg-foto";
          if (fotosDni[otra] === lector.result) { rechazar("Es la misma imagen en las dos caras. Sube la parte " + CARAS[id] + "."); return; }
          fotosDni[id] = lector.result;
          U.vistaEnZona(entrada, lector.result, "Parte " + CARAS[id] + " del DNI cargada");
          estadoBotonFacial();
        };
        imagen.src = lector.result;
      };
      lector.readAsDataURL(archivo);
    });
  }

  function facialDeRegistro() {
    if (!pendiente || facialRegistro) { return; }
    var $b = $("#btn-reg-facial").prop("disabled", true);
    CA.camara.verificar({
      ancla: $b.closest(".verificacion"),
      estado: function (t) { $("#reg-facial-estado").text(t); },
      exito: function () {
        if (!pendiente) { return; }
        facialRegistro = true;
        $("#reg-facial-estado").text("Rostro verificado (simulación): coincide con la foto del DNI.");
        $b.text("Verificado");
      },
      error: function (t) { $("#reg-facial-estado").text(t); $b.prop("disabled", false).text("Reintentar"); }
    });
  }

  function confirmarRegistro(e) {
    e.preventDefault();
    if (!pendiente) { return; }
    $("#reg-identidad-mensaje").text("");
    var completas = ["reg-foto", "reg-dorso"].map(function (id) {
      return U.marcarError(id, fotosDni[id] ? "" : errorFoto($("#" + id)[0].files[0], CARAS[id]) || "Espera a que termine de cargar la foto.");
    }).every(Boolean);
    if (!completas) { return; }
    if (!facialRegistro) { $("#reg-identidad-mensaje").text("Completa la verificación facial para continuar."); return; }
    if (!$("#reg-declaro").prop("checked")) { $("#reg-identidad-mensaje").text("Marca la declaración de que el DNI es tuyo."); return; }
    $("#reg-foto, #reg-dorso").val("");            // las fotos no se conservan
    fotosDni = {};
    U.quitarVista("#form-reg-identidad");
    pendiente.codigo = U.codigo();
    pendiente.intentos = 0;
    $("#form-reg-identidad").prop("hidden", true);
    $("#form-otp").prop("hidden", false);
    $("#otp-correo").html("<strong>Identidad verificada.</strong> Correo simulado enviado a " + U.esc(pendiente.cuenta.correo) +
      ": tu código de activación es <strong id='otp-valor'>" + pendiente.codigo + "</strong>.");
    $("#otp-codigo").val("").trigger("focus");
  }
  function errorDeFecha(id) {
    var emision = id === "reg-emision", valor = $("#" + id).val();
    var error = V.fecha(valor, emision ? "la fecha de emisión" : "la fecha de nacimiento", emision ? "1990-01-01" : "1900-01-01", V.hoy());
    if (!error && emision && $("#reg-nacimiento").val() > valor) { error = "El DNI no puede haberse emitido antes de tu nacimiento."; }
    return error;
  }

  function registrar(e) {
    e.preventDefault();
    var $f = $(this);
    U.limpiarErrores($f);
    var d = {
      dni: $.trim($("#reg-dni").val()), digito: $.trim($("#reg-digito").val()), emision: $("#reg-emision").val(), nacimiento: $("#reg-nacimiento").val(),
      correo: $.trim($("#reg-correo").val()).toLowerCase(), clave: $("#reg-clave").val()
    };
    var ok = [
      U.marcarError("reg-dni", V.dni(d.dni)),
      U.marcarError("reg-digito", V.digito(d.digito)),
      U.marcarError("reg-emision", errorDeFecha("reg-emision")),
      U.marcarError("reg-nacimiento", errorDeFecha("reg-nacimiento")),
      U.marcarError("reg-correo", V.correo(d.correo)),
      U.marcarError("reg-clave", V.clave(d.clave)),
      U.marcarError("reg-terminos", $("#reg-terminos").prop("checked") ? "" : "Acepta los términos de uso para crear tu cuenta.")
    ].every(Boolean);
    if (!ok) { $f.find("[aria-invalid='true']").first().trigger("focus"); return; }

    var min = minutosBloqueo("registro");
    if (min) { $("#reg-mensaje").text("Registro bloqueado por seguridad. Inténtalo en " + min + " min."); return; }
    var oficial = CA.padron[d.dni];
    if (!oficial || oficial.digito !== d.digito || oficial.emision !== d.emision || oficial.nacimiento !== d.nacimiento) {
      $("#reg-mensaje").text(textoFallo(registrarFallo("registro", CA.config.intentosRegistro), "No pudimos verificar tu identidad: los datos del DNI no coinciden con el registro. No se creó ninguna cuenta."));
      return;
    }
    if (edad(oficial.nacimiento) < CA.config.edadMinima) {
      $("#reg-mensaje").text("Debes tener al menos " + CA.config.edadMinima + " años para crear una cuenta.");
      return;
    }
    var sal = U.nuevaSal();
    Promise.all([U.resumir(d.dni), U.resumir(d.clave, sal)]).then(function (r) {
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
        cuenta: {
          id: U.identificador("u"), dni: r[0], clave: r[1], sal: sal, correo: d.correo, nombre: oficial.nombre,
          alias: CA.nombreAleatorio(), seudonimo: U.identificador("sd"),
          departamento: "", provincia: "", distrito: "", temas: [], consentimiento: null, intentos: 0,
          bloqueadoHasta: 0, lider: null, siguiendo: [], alertas: null
        }
      };
      limpiarFallos("registro");
      $("#form-registro").prop("hidden", true);
      $("#form-reg-identidad").prop("hidden", false);
      $("#reg-foto").trigger("focus");
    });
  }

  function activar(e) {
    e.preventDefault();
    if (!pendiente) { return; }
    if ($.trim($("#otp-codigo").val()) !== pendiente.codigo) {
      pendiente.intentos = (pendiente.intentos || 0) + 1;
      if (pendiente.intentos >= CA.config.intentosCodigo) {
        reiniciarRegistro();
        $("#reg-mensaje").text("Demasiados códigos incorrectos. Por seguridad, vuelve a empezar el registro.");
        return;
      }
      U.marcarError("otp-codigo", "El código no coincide. Intentos restantes: " + (CA.config.intentosCodigo - pendiente.intentos) + ".");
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
    U.resumir(dni).then(function (huella) {
      var cuenta = CA.bd.datos.usuarios.filter(function (x) { return x.dni === huella; })[0];
      return Promise.all([huella, U.resumir(clave, cuenta && cuenta.sal)]);
    }).then(function (r) {
      var u = CA.bd.datos.usuarios.filter(function (x) { return x.dni === r[0]; })[0], clave_limite = "dni:" + r[0];
      var min = minutosBloqueo(clave_limite);
      if (min) { $("#ingreso-mensaje").text("Acceso bloqueado por seguridad. Inténtalo en " + min + " min."); return; }
      if (!u) {
        $("#ingreso-mensaje").text(textoFallo(registrarFallo(clave_limite), "El DNI o la contraseña no son correctos."));
        return;
      }
      if (u.bloqueadoHasta > Date.now()) {
        var restan = Math.ceil((u.bloqueadoHasta - Date.now()) / 60000);
        $("#ingreso-mensaje").text("Acceso bloqueado por seguridad. Inténtalo en " + restan + " min o restablece tu contraseña.");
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
      /* Cuentas creadas antes de la sal por usuario: se actualizan al ingresar correctamente */
      if (!u.sal) {
        var sal = U.nuevaSal();
        U.resumir(clave, sal).then(function (h) { u.sal = sal; u.clave = h; CA.bd.guardar(); });
      }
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

  var identidad = null;       // { cuenta, correo, facial, video } tras superar credenciales y 2FA
  var DEMORA_VERIFICACION = 600;

  function paso(n) {
    $("#pasos-autoridad li").each(function (i) { $(this).attr("aria-current", i === n ? "step" : null); });
  }

  function reiniciarAutoridad() {
    identidad = null;
    CA.camara.detener();
    $("#form-autoridad").prop("hidden", false);
    $("#form-identidad").prop("hidden", true)[0].reset();
    $("#facial-estado").text("Pendiente: prueba de vida y comparación con el DNI.");
    $("#video-estado").text("Pendiente: confirmación con un operador de validación.");
    $("#btn-facial").prop("disabled", false).text("Iniciar");
    $("#btn-video").prop("disabled", true).text("Solicitar");
    $("#identidad-mensaje").text("");
    paso(0);
  }

  function ingresarAutoridad(e) {
    e.preventDefault();
    U.limpiarErrores($(this));
    var correo = validarCorreoAutoridad();
    if (!correo) { return; }
    var limite = "aut:" + correo, min = minutosBloqueo(limite);
    if (min) { $("#aut-mensaje").text("Acceso bloqueado por seguridad. Inténtalo en " + min + " min."); return; }
    var cuenta = CA.autoridades.filter(function (a) { return a.correo === correo; })[0];
    if (!cuenta || $("#aut-clave").val() !== "Demo1234") {
      $("#aut-mensaje").text(textoFallo(registrarFallo(limite), "El correo institucional o la contraseña no son correctos."));
      return;
    }
    var vigente = codigo2fa && codigo2fa.correo === correo && codigo2fa.vence >= Date.now();
    if (!vigente) {
      U.marcarError("aut-codigo", "Solicita un código y escríbelo antes de que venza.");
      return;
    }
    if ($.trim($("#aut-codigo").val()) !== codigo2fa.valor) {
      U.marcarError("aut-codigo", "El código 2FA ingresado es incorrecto.");
      var f = registrarFallo(limite);
      if (f.bloqueado) { $("#aut-mensaje").text(textoFallo(f, "")); }
      return;
    }
    codigo2fa = null;
    $("#aut-codigo-simulado").prop("hidden", true);
    $(this)[0].reset();
    identidad = { cuenta: cuenta, correo: correo, facial: false, video: false };
    $("#form-autoridad").prop("hidden", true);
    $("#form-identidad").prop("hidden", false);
    paso(1);
    $("#aut-dni").trigger("focus");
  }

  function verificarFacial() {
    if (!identidad || identidad.facial) { return; }
    var $b = $("#btn-facial").prop("disabled", true);
    CA.camara.verificar({
      ancla: $b.closest(".verificacion"),
      estado: function (t) { $("#facial-estado").text(t); },
      exito: function () {
        if (!identidad) { return; }
        identidad.facial = true;
        $("#facial-estado").text("Rostro verificado (simulación): coincide con el titular.");
        $b.text("Verificado");
        $("#btn-video").prop("disabled", false);
      },
      error: function (t) { $("#facial-estado").text(t); $b.prop("disabled", false).text("Reintentar"); }
    });
  }

  function verificarVideo() {
    if (!identidad || !identidad.facial || identidad.video) { return; }
    $("#btn-video").prop("disabled", true);
    $("#video-estado").text("Conectando con un operador de validación…");
    window.setTimeout(function () {
      if (!identidad) { return; }
      identidad.video = true;
      $("#video-estado").text("Identidad confirmada por el operador de validación.");
      $("#btn-video").text("Confirmada");
    }, DEMORA_VERIFICACION);
  }

  function confirmarIdentidad(e) {
    e.preventDefault();
    if (!identidad) { return; }
    U.limpiarErrores($(this));
    var dni = $.trim($("#aut-dni").val()), nacimiento = $("#aut-nacimiento").val(), limite = "aut:" + identidad.correo;
    var ok = [U.marcarError("aut-dni", V.dni(dni)), U.marcarError("aut-nacimiento", errorDeFecha("aut-nacimiento"))].every(Boolean);
    if (!ok) { return; }
    if (!identidad.facial || !identidad.video) {
      $("#identidad-mensaje").text("Completa la verificación facial y la videoconfirmación antes de ingresar.");
      return;
    }
    if (dni !== identidad.cuenta.dni || nacimiento !== identidad.cuenta.nacimiento) {
      var f = registrarFallo(limite);
      $("#identidad-mensaje").text(f.bloqueado ? textoFallo(f, "") : "Los datos personales no coinciden con el registro del titular. Intentos restantes: " + f.restantes + ".");
      return;
    }
    var cuenta = identidad.cuenta;
    limpiarFallos(limite);
    reiniciarAutoridad();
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
    $("#btn-ingresar").on("click", function () { abrir("elegir"); });
    $("#btn-registrar").on("click", function () { abrir("registro"); });
    $("#modal-acceso").on("click", "[data-ir]", function () {
      var vista = $(this).data("ir");
      seleccionar(vista);
      $("#acceso-" + vista).find("input:visible, .opcion-acceso:visible").first().trigger("focus");
    });
    $("#form-registro").on("submit", registrar);
    $("#form-otp").on("submit", activar);
    $("#reg-foto, #reg-dorso").on("change", cambiarFoto);
    $("#reg-emision, #reg-nacimiento, #aut-nacimiento").attr("max", V.hoy()).on("blur", function () {
      if (this.value || (this.validity && this.validity.badInput)) { U.marcarError(this.id, errorDeFecha(this.id)); }
    });
    $("#btn-reg-facial").on("click", facialDeRegistro);
    $("#form-reg-identidad").on("submit", confirmarRegistro);
    $("#form-ingreso").on("submit", ingresar);
    $("#btn-2fa").on("click", pedirCodigo);
    $("#form-autoridad").on("submit", ingresarAutoridad);
    $("#btn-facial").on("click", verificarFacial);
    $("#btn-video").on("click", verificarVideo);
    $("#form-identidad").on("submit", confirmarIdentidad);
    $("#form-consentimiento").on("submit", consentir);
    $("#btn-salir").on("click", function () { cerrar(); });
    $("#reg-dni, #reg-digito, #ingreso-dni, #otp-codigo, #aut-codigo, #aut-dni").on("input", function () {
      this.value = this.value.replace(/\D/g, "");
    });
    $("#btn-recuperar").on("click", function () {
      var dni = $.trim($("#ingreso-dni").val());
      U.mensaje("Recuperar contraseña", "<p>Por seguridad, la recuperación se hará verificando tu DNI y un código enviado al correo con el que te registraste." +
        (dni ? " Se enviaría un enlace temporal al correo asociado al DNI ingresado." : "") + " Esta opción aún no está habilitada.</p>");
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
