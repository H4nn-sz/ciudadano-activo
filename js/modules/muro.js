/* =========================================================
   muro.js — HU-033 (publicar propuesta), HU-034 (apoyar),
   HU-035 (barra de progreso) y HU-037 (evidencias).
   ========================================================= */
CA.muro = (function () {
  var U = CA.util, V = CA.validar;
  var META_ALCANZADA = "Meta alcanzada – Pendiente de respuesta";
  var filtro = "Todas";
  var imagenes = [], documento = "";

  /* HU-033: el umbral depende del tamaño poblacional del distrito */
  function umbral(distrito) {
    var p = CA.poblacion[distrito] || 0;
    if (p > 300000) { return 2000; }
    if (p > 100000) { return 1000; }
    return 500;
  }

  function distritos() {
    var lista = [];
    $.each(CA.ubigeo, function (dep, provincias) {
      $.each(provincias, function (prov, ds) { lista = lista.concat(ds); });
    });
    return lista.sort(function (a, b) { return a.localeCompare(b, "es"); });
  }

  /* HU-035: cifra exacta, porcentaje y días restantes */
  function progreso(p) {
    var porciento = Math.min(100, Math.floor(p.apoyos * 100 / p.meta));
    var dias = U.diasRestantes(p.cierre);
    var plazo = porciento >= 100 ? "Meta alcanzada" : dias > 0 ? "Quedan " + dias + " días" : "Plazo finalizado";
    return "<div class='progreso" + (porciento >= 100 ? " progreso--completo" : "") + "'>" +
      "<p><strong>" + U.numero(p.apoyos) + " de " + U.numero(p.meta) + " apoyos</strong><span>" + porciento + " %</span></p>" +
      "<div class='progreso__pista' role='progressbar' aria-valuemin='0' aria-valuemax='" + p.meta + "' aria-valuenow='" + p.apoyos + "' aria-label='Apoyos reunidos'>" +
      "<span style='width:" + porciento + "%'></span></div><p class='meta'>" + plazo + "</p></div>";
  }

  /* Respuesta oficial de la alcaldía a una propuesta que alcanzó la meta */
  function respuesta(p) {
    var r = p.respuesta;
    if (!r) { return ""; }
    return "<section class='respuesta-oficial' aria-label='Respuesta oficial'><p class='sello'>" + CA.icono("check-circle") + "Respuesta oficial de la autoridad</p>" +
      "<p><strong>" + U.esc(r.autoridad) + "</strong> · " + U.formatoFecha(r.fecha) + "</p><h3>Decisión</h3><p>" + U.esc(r.resumen) + "</p>" +
      "<h3>Aportes acogidos</h3><p>" + U.esc(r.acogidos) + "</p><h3>Observaciones no acogidas y sustento</h3><p>" + U.esc(r.noAcogidos) + "</p></section>";
  }

  function tarjeta(p) {
    var u = CA.sesion.usuario();
    var apoyada = u && p.apoyadaPor.indexOf(u.seudonimo) !== -1;
    var abierta = p.estado === "Reuniendo apoyos";
    var cerrada = !abierta || U.diasRestantes(p.cierre) <= 0;
    var ajena = u && p.distrito && u.distrito !== p.distrito;
    var boton = ajena && abierta ? "<p class='nota nota--vecinos'>" + CA.icono("map-pin") + "<span>Solo los vecinos de " + U.esc(p.distrito) + " pueden apoyar esta propuesta" + (u.distrito ? " (tú estás registrado en " + U.esc(u.distrito) + ")" : ". Registra tu distrito en Preferencias") + ".</span></p>" : apoyada ? "<button type='button' class='btn btn--secundario' disabled>" + CA.icono("check") + "Propuesta apoyada</button>" :
      cerrada ? "<button type='button' class='btn btn--secundario' disabled>Recolección cerrada</button>" :
        "<button type='button' class='btn btn--principal' data-apoyar='" + p.id + "'>" + CA.icono("thumb-up") + "Apoyar propuesta</button>";
    var principal = p.evidencias[0], resto = p.evidencias.slice(1);
    var mia = u && p.autorSeudonimo && p.autorSeudonimo === u.seudonimo && !p.respuesta;
    var eliminar = mia ? "<button type='button' class='btn btn--texto btn--peligro' data-eliminar='" + p.id + "'>" + CA.icono("trash") + "Eliminar publicación<span class='solo-lector'>: " + U.esc(p.titulo) + "</span></button>" : "";
    return "<article class='tarjeta propuesta' id='" + p.id + "' tabindex='-1'>" +
      (principal ? "<img class='propuesta__foto' src='" + principal.url + "' alt='" + U.esc(principal.alt) + "' loading='lazy'>" : "") +
      "<div class='propuesta__cuerpo'><div class='propuesta__autor'>" + U.avatar((U.perfilDe(p.autorSeudonimo) || {}).foto) +
      "<p><strong>" + U.esc(p.autor) + "</strong><br>" + ((U.perfilDe(p.autorSeudonimo) || {}).ocupacion ? "<span class='meta'>" + U.esc(U.perfilDe(p.autorSeudonimo).ocupacion) + "</span><br>" : "") + "<span class='meta'>" + U.esc(p.distrito) + " · " + U.formatoFecha(p.creada) + " · " + p.id + "</span></p>" +
      "<span class='etiqueta " + (abierta ? "etiqueta--consulta" : "etiqueta--respondida") + "'>" + U.esc(p.estado) + "</span></div>" +
      "<h3>" + U.esc(p.titulo) + "</h3><p>" + U.esc(p.problema) + "</p><p class='propuesta__solucion'><strong>Propuesta:</strong> " + U.esc(p.solucion) + "</p>" +
      (p.agenda ? "<p class='nota'>" + U.esc(p.agenda) + "</p>" : "") + respuesta(p) +
      (resto.length ? "<div class='miniaturas'>" + resto.map(function (e) { return "<figure><img src='" + e.url + "' alt='" + U.esc(e.alt) + "'></figure>"; }).join("") + "</div>" : "") +
      (p.pdf ? "<p class='meta'>" + CA.icono("file") + " " + U.esc(p.pdf) + "</p>" : "") + progreso(p) +
      "<div class='acciones'>" + boton + "<button type='button' class='btn btn--texto' data-enlace='" + p.id + "'>" + CA.icono("link") + "Compartir</button>" + eliminar + "</div></div></article>";
  }

  function pintar() {
    var u = CA.sesion.usuario();
    var chips = ["Todas"].concat(CA.temas, ["Meta alcanzada"]);
    $("#chips-muro").html(chips.map(function (c) { return "<button type='button' class='chip' data-muro='" + c + "' aria-pressed='" + (c === filtro) + "'>" + c + "</button>"; }).join(""));
    var lista = CA.bd.datos.propuestas.filter(function (p) {
      if (filtro === "Todas") { return true; }
      if (filtro === "Meta alcanzada") { return p.estado !== "Reuniendo apoyos"; }
      return p.categoria === filtro;
    }).sort(function (a, b) {
      /* HU-005: primero el distrito y los temas del perfil */
      var peso = function (p) { return u ? (p.distrito === u.distrito ? 5 : 0) + (u.temas.indexOf(p.categoria) !== -1 ? 3 : 0) : 0; };
      return peso(b) - peso(a) || new Date(b.creada) - new Date(a.creada);
    });
    $("#lista-propuestas").html(lista.length ? lista.map(tarjeta).join("") : "<p class='vacio'>No hay propuestas con este filtro.</p>");
    $("#conteo-propuestas").text(lista.length + " propuestas" + (u && u.distrito ? " · primero las de " + u.distrito : ""));
  }

  function abrirFormulario(mostrar) {
    if (mostrar && !CA.sesion.exigirCiudadano()) { return; }
    $("#form-propuesta").prop("hidden", !mostrar);
    $("#btn-abrir-propuesta").attr("aria-expanded", String(mostrar));
    if (mostrar) {
      var u = CA.sesion.usuario(), proximo = u && proximaPropuesta(u);
      if (u && u.distrito) { $("#prop-distrito").val(u.distrito).trigger("change"); }
      $("#prop-distrito-error").text(u && u.distrito ? "Las propuestas se publican para tu distrito de residencia." : "");
      if (proximo) { U.aviso("Podrás publicar otra propuesta desde el " + U.formatoFecha(proximo.toISOString()) + " (una cada " + CA.config.diasEntrePropuestas + " días).", "info"); }
      $("#prop-titulo").trigger("focus");
    }
  }

  function limpiarFormulario() {
    $("#form-propuesta")[0].reset();
    U.limpiarErrores($("#form-propuesta"));
    imagenes = []; documento = "";
    $("#miniaturas").empty();
    $("#prop-pdf-estado").text("");
    $("#prop-umbral").text("Elige un distrito para conocer el umbral de apoyos.");
  }

  /* Reduce la imagen para que quepa en el almacenamiento del navegador */
  function miniatura(archivo) {
    return new Promise(function (resolver, fallar) {
      var url = URL.createObjectURL(archivo), img = new Image();
      img.onload = function () {
        var escala = Math.min(1, 320 / Math.max(img.width, img.height));
        var lienzo = document.createElement("canvas");
        lienzo.width = Math.max(1, Math.round(img.width * escala));
        lienzo.height = Math.max(1, Math.round(img.height * escala));
        lienzo.getContext("2d").drawImage(img, 0, 0, lienzo.width, lienzo.height);
        URL.revokeObjectURL(url);
        resolver(lienzo.toDataURL("image/jpeg", 0.75));
      };
      img.onerror = function () { URL.revokeObjectURL(url); fallar(new Error("imagen dañada")); };
      img.src = url;
    });
  }

  function pintarMiniaturas() {
    $("#miniaturas").html(imagenes.map(function (m, k) {
      return "<figure><img src='" + m.url + "' alt='" + U.esc(m.alt) + "'><label for='alt-" + k + "'>Texto alternativo</label>" +
        "<input type='text' id='alt-" + k + "' data-alt='" + k + "' value='" + U.esc(m.alt) + "'>" +
        "<button type='button' class='enlace' data-quitar-imagen='" + k + "'>Quitar</button></figure>";
    }).join(""));
  }

  function elegirImagenes() {
    var archivos = Array.prototype.slice.call(this.files || []);
    this.value = "";
    U.marcarError("prop-imagenes", "");
    for (var k = 0; k < archivos.length; k++) {
      var error = V.archivo(archivos[k], ["jpg", "jpeg", "png"], "Solo se permiten imágenes JPG o PNG.");
      if (error) { U.marcarError("prop-imagenes", error); return; }
    }
    if (imagenes.length + archivos.length > 3) { U.marcarError("prop-imagenes", "Puedes adjuntar como máximo 3 imágenes."); return; }
    archivos.forEach(function (a) {
      miniatura(a).then(function (url) {
        imagenes.push({ url: url, alt: "Evidencia: " + a.name });
        pintarMiniaturas();
        U.aviso("Evidencia lista para publicarse: " + a.name);
      }).catch(function () { U.marcarError("prop-imagenes", "No se pudo leer la imagen " + a.name + "."); });
    });
  }

  function elegirPdf() {
    var a = this.files && this.files[0];
    documento = "";
    $("#prop-pdf-estado").text("");
    U.marcarError("prop-pdf", "");
    if (!a) { return; }
    var error = V.archivo(a, ["pdf"], "Solo se permiten documentos PDF.");
    if (error) { U.marcarError("prop-pdf", error); this.value = ""; return; }
    documento = a.name;
    $("#prop-pdf-estado").text("Documento listo: " + a.name);
  }

  /* Fecha desde la que la persona puede volver a publicar (o null si ya puede) */
  function proximaPropuesta(u) {
    var ultima = CA.bd.datos.propuestas.filter(function (p) { return p.autorSeudonimo === u.seudonimo; })
      .sort(function (a, b) { return new Date(b.creada) - new Date(a.creada); })[0];
    if (!ultima) { return null; }
    var libre = new Date(new Date(ultima.creada).getTime() + CA.config.diasEntrePropuestas * 86400000);
    return libre > new Date() ? libre : null;
  }

  function publicar(e) {
    e.preventDefault();
    if (!CA.sesion.exigirConsentimiento()) { return; }
    var d = {
      titulo: $.trim($("#prop-titulo").val()), problema: $.trim($("#prop-problema").val()), solucion: $.trim($("#prop-solucion").val()),
      categoria: $("#prop-categoria").val(), distrito: $("#prop-distrito").val()
    };
    var ok = [
      U.marcarError("prop-titulo", V.obligatorio(d.titulo, "Título")),
      U.marcarError("prop-problema", V.obligatorio(d.problema, "Descripción del problema")),
      U.marcarError("prop-solucion", V.obligatorio(d.solucion, "Propuesta de solución")),
      U.marcarError("prop-categoria", V.obligatorio(d.categoria, "Categoría")),
      U.marcarError("prop-distrito", V.obligatorio(d.distrito, "Distrito"))
    ].every(Boolean);
    if (!ok) { $("#form-propuesta [aria-invalid='true']").first().trigger("focus"); return; }
    if (CA.moderador.esOfensivo(d.titulo + " " + d.problema + " " + d.solucion)) { U.aviso("Revisa el texto: contiene expresiones ofensivas.", "error"); return; }
    var u = CA.sesion.usuario();
    if (!u.distrito) { U.marcarError("prop-distrito", "Primero registra tu distrito en Mi panel › Preferencias."); return; }
    if (d.distrito !== u.distrito) { U.marcarError("prop-distrito", "Solo puedes proponer para tu distrito de residencia: " + u.distrito + "."); $("#prop-distrito").trigger("focus"); return; }
    var proximo = proximaPropuesta(u);
    if (proximo) {
      U.mensaje("Ya publicaste una propuesta hace poco", "<p>Para evitar la saturación de propuestas, cada vecino puede publicar <strong>una cada " + CA.config.diasEntrePropuestas + " días</strong>.</p><p>Podrás publicar otra a partir del <strong>" + U.formatoFecha(proximo.toISOString()) + "</strong>. Mientras tanto, puedes apoyar propuestas de tu distrito.</p>");
      return;
    }
    var id = "PV-" + ("00" + (CA.bd.datos.propuestas.length + 1)).slice(-3);
    CA.bd.datos.propuestas.push($.extend(d, {
      id: id, apoyos: 0, meta: umbral(d.distrito), creada: new Date().toISOString(), cierre: CA.fecha(30), autor: u.alias,
      autorSeudonimo: u.seudonimo, estado: "Reuniendo apoyos", evidencias: imagenes.slice(), pdf: documento, apoyadaPor: [], agenda: ""
    }));
    CA.bd.guardar();
    limpiarFormulario();
    abrirFormulario(false);
    filtro = "Todas";
    pintar();
    U.aviso("Propuesta publicada en estado «Reuniendo apoyos». Enlace: #/muro/" + id);
    $("#" + id).trigger("focus");
  }

  function apoyar(id) {
    if (!CA.sesion.exigirConsentimiento(function () { apoyar(id); })) { return; }
    var u = CA.sesion.usuario(), p = CA.bd.propuesta(id);
    if (p.distrito && u.distrito !== p.distrito) { U.aviso("Solo los vecinos de " + p.distrito + " pueden apoyar esta propuesta.", "error"); return; }
    if (p.apoyadaPor.indexOf(u.seudonimo) !== -1 || p.estado !== "Reuniendo apoyos") { return; }
    p.apoyadaPor.push(u.seudonimo);
    p.apoyos++;
    if (p.apoyos >= p.meta) {
      p.estado = META_ALCANZADA;
      U.aviso("¡Meta alcanzada! La propuesta pasa a la bandeja de la autoridad.");
    } else {
      U.aviso("Apoyo registrado: " + p.apoyos + " de " + p.meta + ".");
    }
    CA.bd.guardar();
    pintar();
    $("#" + id).trigger("focus");
  }

  function iniciarModulo() {
    U.opciones($("#prop-categoria"), CA.temas, "Selecciona");
    U.opciones($("#prop-distrito"), distritos(), "Selecciona");
    $("#prop-distrito").on("change", function () {
      $("#prop-umbral").text(this.value ? "Umbral para " + this.value + ": " + U.numero(umbral(this.value)) + " apoyos en 30 días." : "Elige un distrito para conocer el umbral de apoyos.");
    });
    $("#btn-abrir-propuesta").on("click", function () { abrirFormulario($("#form-propuesta").prop("hidden")); });
    $("#btn-cancelar-propuesta").on("click", function () { limpiarFormulario(); abrirFormulario(false); });
    $("#form-propuesta").on("submit", publicar);
    $("#prop-imagenes").on("change", elegirImagenes);
    $("#prop-pdf").on("change", elegirPdf);
    $("#miniaturas").on("input", "[data-alt]", function () {
      var m = imagenes[$(this).data("alt")];
      m.alt = this.value;
      $(this).siblings("img").attr("alt", this.value);
    }).on("click", "[data-quitar-imagen]", function () { imagenes.splice($(this).data("quitar-imagen"), 1); pintarMiniaturas(); });
    $("#chips-muro").on("click", "[data-muro]", function () { filtro = $(this).data("muro"); pintar(); $("#chips-muro [data-muro='" + filtro + "']").trigger("focus"); });
    $("#lista-propuestas").on("click", "[data-apoyar]", function () { apoyar($(this).data("apoyar")); });
    $("#lista-propuestas").on("click", "[data-eliminar]", function () {
      var id = $(this).data("eliminar"), p = CA.bd.propuesta(id), u = CA.sesion.usuario();
      if (!p || !u || p.autorSeudonimo !== u.seudonimo) { return; }
      U.mensaje("¿Eliminar tu propuesta?", "<p>Se borrará «" + U.esc(p.titulo) + "» junto con sus " + U.numero(p.apoyos) + " apoyos. Esta acción no se puede deshacer.</p>" +
        "<div class='grupo-botones'><button type='button' class='btn btn--principal' data-confirmar-eliminar='" + U.esc(id) + "'>Sí, eliminar</button><button type='button' class='btn btn--secundario' data-cerrar>Cancelar</button></div>");
    });
    $("#cuerpo-mensaje").on("click", "[data-confirmar-eliminar]", function () {
      var id = $(this).data("confirmar-eliminar"), p = CA.bd.propuesta(id), u = CA.sesion.usuario();
      if (!p || !u || p.autorSeudonimo !== u.seudonimo) { return; }
      CA.bd.datos.propuestas = CA.bd.datos.propuestas.filter(function (x) { return x.id !== id; });
      CA.bd.guardar();
      U.cerrarModal("modal-mensaje");
      pintar();
      U.aviso("Tu propuesta fue eliminada.", "info");
    });
    $("#lista-propuestas").on("click", "[data-enlace]", function () {
      var url = window.location.href.split("#")[0] + "#/muro/" + $(this).data("enlace");
      U.mensaje("Enlace único de la propuesta", "<p class='codigo'>" + U.esc(url) + "</p>");
    });
  }

  return {
    iniciarModulo: iniciarModulo, pintar: pintar, umbral: umbral, progreso: progreso,
    mostrar: function (id) { filtro = "Todas"; pintar(); window.setTimeout(function () { var n = document.getElementById(id); if (n) { n.scrollIntoView({ block: "center" }); n.focus(); } }, 50); },
    limpiarFormulario: limpiarFormulario, apoyar: apoyar, META_ALCANZADA: META_ALCANZADA, RESPONDIDA: "Meta alcanzada – Respondida"
  };
})();
