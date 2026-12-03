/* =========================================================
   terminos.js — Aviso de términos al ingresar por primera
   vez: hasta aceptarlos no se puede usar la plataforma.
   La aceptación se guarda solo en este navegador.
   ========================================================= */
CA.terminos = (function () {
  var CLAVE = "ciudadanoActivo.terminos", VERSION = 1;

  var TEXTO = "<h3>1. Qué es este sitio</h3><p>Una <strong>plataforma independiente</strong> de participación cívica. No pertenece al Estado peruano. Es una versión de demostración: sus consultas, cifras y comentarios son de ejemplo. Opinar aquí no es votar ni obliga a ninguna autoridad.</p>" +
    "<h3>2. Tus datos</h3><p>Lo que registras se guarda solo en este navegador. El DNI y la contraseña se almacenan como resumen criptográfico. Las fotos del DNI y la imagen de la cámara no se guardan ni se envían; el análisis del rostro, los correos y los códigos están simulados. No uses datos personales reales.</p>" +
    "<h3>3. Asistente Cívica</h3><p>Las preguntas que le escribes pueden enviarse a un servicio externo de inteligencia artificial para responderte. No escribas datos personales en el chat.</p>" +
    "<h3>4. Convivencia</h3><p>Debate con respeto y con argumentos. No se permiten insultos, publicidad, suplantación ni datos de terceros. Los aportes pueden moderarse. Cada vecino publica como máximo una propuesta por semana.</p>" +
    "<h3>5. Opinión política</h3><p>La Ley N.° 29733 la considera un dato sensible: antes de tu primera participación se te pedirá una autorización expresa, que puedes revocar.</p>";

  function aceptados() {
    try {
      var g = JSON.parse(window.localStorage.getItem(CLAVE));
      return !!g && g.version === VERSION;
    } catch (e) { return false; }
  }

  /* Mientras no se acepten, el resto de la página queda inactivo (teclado y lector de pantalla incluidos) */
  function bloquear(si) {
    $("body").children().not("#modal-terminos, #avisos, script").each(function () { this.inert = si; });
  }

  function abrir() {
    $("#terminos-texto").html(TEXTO);
    $("#form-terminos")[0].reset();
    CA.util.limpiarErrores($("#form-terminos"));
    $("#terminos-aviso").text("");
    bloquear(true);
    CA.util.abrirModal("modal-terminos");
  }

  function aceptar() {
    try { window.localStorage.setItem(CLAVE, JSON.stringify({ version: VERSION, fecha: new Date().toISOString() })); } catch (e) { /* sin almacenamiento: vale para esta visita */ }
    bloquear(false);
    CA.util.cerrarModal("modal-terminos");
  }

  function iniciarModulo() {
    $("#form-terminos").on("submit", function (e) {
      e.preventDefault();
      if (!CA.util.marcarError("acepto-terminos", $("#acepto-terminos").prop("checked") ? "" : "Marca la casilla para continuar.")) { return; }
      aceptar();
      $("#contenido").trigger("focus");
    });
    $("#btn-no-acepto").on("click", function () {
      $("#terminos-aviso").text("Sin aceptar los términos no es posible usar la plataforma. Puedes cerrar esta pestaña si prefieres no continuar.");
    });
    /* Desde el registro se pueden volver a leer */
    $("#btn-leer-terminos").on("click", function () { CA.util.mensaje("Términos de uso y datos personales", TEXTO); });
    if (!aceptados()) { abrir(); }
  }

  return { iniciarModulo: iniciarModulo, aceptar: aceptar, abrir: abrir, aceptados: aceptados, TEXTO: TEXTO, CLAVE: CLAVE };
})();
