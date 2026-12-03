/* =========================================================
   muro.js — HU-033 (publicar propuesta), HU-034 (apoyar),
   HU-035 (barra de progreso) y HU-037 (evidencias).
   ========================================================= */
CA.muro = (function () {
  var U = CA.util, V = CA.validar;
  var META_ALCANZADA = "Meta alcanzada – Pendiente de respuesta";
  var filtro = "Todas";
  var imagenes = [], documento = "";
  var respondiendo = null;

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

  function estadoApoyo(p) {
    var u = CA.sesion.usuario();
    return {
      apoyada: !!u && p.apoyadaPor.indexOf(u.seudonimo) !== -1,
      abierta: p.estado === "Reuniendo apoyos" && U.diasRestantes(p.cierre) > 0,
      ajena: !!u && !!p.distrito && u.distrito !== p.distrito
    };
  }

  /* Tarjeta de la lista: solo lo esencial; el detalle y el apoyo están en «Ver propuesta» */
  function tarjeta(p) {
    var u = CA.sesion.usuario();
    var abierta = p.estado === "Reuniendo apoyos";
    var principal = p.evidencias[0];
    var mia = u && p.autorSeudonimo && p.autorSeudonimo === u.seudonimo && !p.respuesta;
    var eliminar = mia ? "<button type='button' class='btn btn--texto btn--peligro' data-eliminar='" + p.id + "'>" + CA.icono("trash") + "Eliminar publicación<span class='solo-lector'>: " + U.esc(p.titulo) + "</span></button>" : "";
    return "<article class='tarjeta propuesta' id='" + p.id + "' tabindex='-1'>" +
      (principal ? "<img class='propuesta__foto' src='" + U.urlSegura(principal.url) + "' alt='" + U.esc(principal.alt) + "' loading='lazy'>" : "") +
      "<div class='propuesta__cuerpo'><div class='propuesta__autor'>" + U.avatar((U.perfilDe(p.autorSeudonimo) || {}).foto) +
      "<p><strong>" + U.esc(p.autor) + "</strong><br><span class='meta'>" + U.esc(p.distrito) + " · " + U.formatoFecha(p.creada) + " · " + p.id + "</span></p>" +
      "<span class='etiqueta " + (abierta ? "etiqueta--consulta" : "etiqueta--respondida") + "'>" + U.esc(p.estado) + "</span></div>" +
      "<h3><a href='#/muro/" + U.esc(p.id) + "'>" + U.esc(p.titulo) + "</a></h3><p class='propuesta__resumen'>" + U.esc(p.problema) + "</p>" +
      (p.agenda ? "<p class='nota'>" + U.esc(p.agenda) + "</p>" : "") + respuesta(p) + progreso(p) +
      "<div class='acciones'><a class='btn btn--principal' href='#/muro/" + U.esc(p.id) + "'>Ver propuesta<span class='solo-lector'>: " + U.esc(p.titulo) + "</span></a>" +
      "<button type='button' class='btn btn--texto' data-enlace='" + p.id + "'>" + CA.icono("link") + "Compartir</button>" + eliminar +
      "<span class='meta propuesta__debate'>" + CA.icono("message") + totalDebate(p) + " en el debate</span></div></div></article>";
  }

  function totalDebate(p) {
    return (p.comentarios || []).reduce(function (n, c) { return n + 1 + (c.respuestas || []).length; }, 0);
  }

  function cabecera(x, u, etiqueta, borrar) {
    return "<p class='comentario__cabecera'><strong>" + U.esc(x.alias) + "</strong>" + etiqueta +
      "<span class='meta'>" + (x.para ? "Responde a " + U.esc(x.para) + " · " : "") + (x.distrito ? "Vecino de " + U.esc(x.distrito) + " · " : "") + U.formatoFecha(x.fecha) + "</span>" +
      (u && x.autor === u.seudonimo ? "<button type='button' class='comentario__borrar' " + borrar + " aria-label='Eliminar lo que escribí' title='Eliminar lo que escribí'>" + CA.icono("trash") + "</button>" : "") + "</p>";
  }

  /* Debate de la propuesta: comentarios y respuestas entre vecinos */
  function debate(p, u) {
    var lista = (p.comentarios || []).slice().sort(function (a, b) { return (b.utiles || []).length - (a.utiles || []).length; });
    var html = "<section class='debate-muro' aria-labelledby='titulo-debate-muro'><h3 id='titulo-debate-muro'>Debate vecinal · " + totalDebate(p) + "</h3>";
    html += "<ul class='comentarios'>" + (lista.length ? lista.map(function (c) {
      var perfil = U.perfilDe(c.autor), mio = u && c.autor === u.seudonimo, marcado = u && (c.utiles || []).indexOf(u.seudonimo) !== -1;
      var respuestas = (c.respuestas || []).map(function (r) {
        var pr = U.perfilDe(r.autor);
        return "<li>" + U.avatar(pr && pr.foto, "avatar--chico") + "<div>" + cabecera(r, u, "", "data-borrar-muro='" + c.id + "|" + r.id + "'") + "<p>" + U.esc(r.texto) + "</p></div></li>";
      }).join("");
      return "<li>" + U.avatar(perfil && perfil.foto) + "<div>" + cabecera(c, u, c.externo ? "<span class='etiqueta etiqueta--externa'>Observación · otro distrito</span>" : "", "data-borrar-muro='" + c.id + "'") +
        "<p>" + U.esc(c.texto) + "</p><div class='comentario__acciones'><button type='button' class='chip' data-util-muro='" + c.id + "' aria-pressed='" + !!marcado + "'" + (mio ? " disabled" : "") + ">" + CA.icono("thumb-up") + "Útil · " + (c.utiles || []).length + "</button>" +
        "<button type='button' class='chip' data-responder-muro='" + c.id + "' aria-expanded='" + (respondiendo === c.id) + "'>" + CA.icono("message") + "Responder" + ((c.respuestas || []).length ? " · " + c.respuestas.length : "") + "</button></div>" +
        (respuestas ? "<ul class='respuestas' aria-label='Respuestas a " + U.esc(c.alias) + "'>" + respuestas + "</ul>" : "") +
        (respondiendo === c.id ? "<form class='respuesta__form' data-form-muro='" + c.id + "' novalidate><label class='solo-lector' for='muro-respuesta'>Tu respuesta a " + U.esc(c.alias) + "</label>" +
          "<textarea id='muro-respuesta' rows='2' maxlength='300' placeholder='Responde con respeto y argumentos (10 a 300 caracteres)'></textarea><p class='error' id='muro-respuesta-error'></p>" +
          "<button type='submit' class='btn btn--principal'>Publicar respuesta</button> <button type='button' class='btn btn--texto' data-cancelar-muro>Cancelar</button></form>" : "") + "</div></li>";
    }).join("") : "<li class='nota'>Aún nadie comentó esta propuesta.</li>") + "</ul>";
    var externo = !!u && !!p.distrito && u.distrito !== p.distrito;
    html += p.respuesta ? "<p class='nota'>El debate se cerró con la respuesta oficial.</p>" :
      "<form class='formulario formulario--compacto' data-form-comentar-muro='" + p.id + "' novalidate><div class='campo'><label for='muro-comentario'>" + (externo ? "Tu observación (desde otro distrito)" : "Tu aporte al debate") + "</label>" +
      "<textarea id='muro-comentario' rows='2' maxlength='600' placeholder='Explica tu razón en pocas palabras (mínimo 20 caracteres)'></textarea><p class='error' id='muro-comentario-error'></p></div>" +
      "<button type='submit' class='btn btn--secundario'>Publicar comentario</button></form>";
    return html + "</section>";
  }

  function comentarioDe(p, id) { return (p.comentarios || []).filter(function (c) { return c.id === id; })[0]; }

  var abiertaId = null;
  function propuestaAbierta() { return CA.bd.propuesta(abiertaId); }

  function problemaTexto(texto, minimo, maximo) {
    if (texto.length < minimo) { return "Escribe al menos " + minimo + " caracteres."; }
    if (texto.length > maximo) { return "El máximo es " + maximo + " caracteres."; }
    if (CA.moderador.esOfensivo(texto)) { return "Revisa el texto: contiene expresiones ofensivas."; }
    if (CA.moderador.esPublicidad(texto)) { return "No se permiten enlaces ni publicidad."; }
    if (CA.moderador.sinSentido(texto)) { return "Revisa el texto: hay letras repetidas o palabras sin espacios."; }
    return "";
  }

  function comentar(e) {
    e.preventDefault();
    var p = propuestaAbierta(), texto = $.trim($("#muro-comentario").val());
    if (!p || p.respuesta || !U.marcarError("muro-comentario", problemaTexto(texto, 20, 600))) { return; }
    if (!CA.sesion.exigirConsentimiento(function () { detalle(p.id); $("#muro-comentario").val(texto); })) { return; }
    var u = CA.sesion.usuario();
    var mios = (p.comentarios || []).filter(function (c) { return c.autor === u.seudonimo; }).map(function (c) { return c.texto; });
    var problema = CA.moderador.revisar(texto, mios);
    if (problema) { U.marcarError("muro-comentario", problema.mensaje); return; }
    CA.moderador.registrarEnvio();
    p.comentarios = p.comentarios || [];
    p.comentarios.push({ id: U.identificador("cm"), autor: u.seudonimo, alias: u.alias, texto: texto, fecha: new Date().toISOString(), distrito: u.distrito || "",
      externo: !!p.distrito && u.distrito !== p.distrito, utiles: [], respuestas: [] });
    CA.bd.guardar();
    pintar();
    detalle(p.id);
    U.aviso("Comentario publicado en el debate.");
  }

  function responderComentario(e) {
    e.preventDefault();
    var p = propuestaAbierta(), cid = $(this).data("form-muro"), texto = $.trim($("#muro-respuesta").val());
    var c = p && comentarioDe(p, cid);
    if (!c || !U.marcarError("muro-respuesta", problemaTexto(texto, 10, 300))) { return; }
    if (!CA.sesion.exigirConsentimiento(function () { detalle(p.id); $("#muro-respuesta").val(texto); })) { return; }
    var u = CA.sesion.usuario();
    c.respuestas = c.respuestas || [];
    c.respuestas.push({ id: U.identificador("r"), autor: u.seudonimo, alias: u.alias, para: c.alias.split(" ")[0], texto: texto, fecha: new Date().toISOString(), distrito: u.distrito || "" });
    respondiendo = null;
    CA.bd.guardar();
    pintar();
    detalle(p.id);
    U.aviso("Respuesta publicada.");
  }

  function iniciarDebate() {
    var $m = $("#modal-propuesta");
    $m.on("submit", "[data-form-comentar-muro]", comentar);
    $m.on("submit", "[data-form-muro]", responderComentario);
    $m.on("click", "[data-responder-muro]", function () {
      if (!CA.sesion.exigirCiudadano()) { return; }
      var cid = $(this).data("responder-muro");
      respondiendo = respondiendo === cid ? null : cid;
      detalle(abiertaId);
      $("#muro-respuesta").trigger("focus");
    });
    $m.on("click", "[data-cancelar-muro]", function () { respondiendo = null; detalle(abiertaId); });
    $m.on("click", "[data-util-muro]", function () {
      if (!CA.sesion.exigirCiudadano()) { return; }
      var cid = $(this).data("util-muro"), u = CA.sesion.usuario(), c = comentarioDe(propuestaAbierta(), cid);
      c.utiles = c.utiles || [];
      var k = c.utiles.indexOf(u.seudonimo);
      if (k === -1) { c.utiles.push(u.seudonimo); } else { c.utiles.splice(k, 1); }
      CA.bd.guardar();
      detalle(abiertaId);
      $("[data-util-muro='" + cid + "']").trigger("focus");
    });
    $m.on("click", "[data-borrar-muro]", function () {
      var clave = String($(this).data("borrar-muro"));
      U.mensaje("¿Eliminar lo que escribiste?", "<p>Se borrará de forma permanente. Esta acción no se puede deshacer.</p><div class='grupo-botones'><button type='button' class='btn btn--principal' data-confirmar-borrado-muro='" + U.esc(clave) + "'>Sí, eliminar</button><button type='button' class='btn btn--secundario' data-cerrar>Cancelar</button></div>");
    });
    $("#cuerpo-mensaje").on("click", "[data-confirmar-borrado-muro]", function () {
      var partes = String($(this).data("confirmar-borrado-muro")).split("|"), u = CA.sesion.usuario(), p = propuestaAbierta();
      U.cerrarModal("modal-mensaje");
      var c = p && comentarioDe(p, partes[0]);
      if (!c || !u) { return; }
      if (partes[1]) { c.respuestas = c.respuestas.filter(function (r) { return !(r.id === partes[1] && r.autor === u.seudonimo); }); }
      else if (c.autor === u.seudonimo) { p.comentarios = p.comentarios.filter(function (x) { return x !== c; }); }
      CA.bd.guardar();
      pintar();
      detalle(p.id);
      U.aviso("Se eliminó lo que escribiste.", "info");
    });
  }

  /* Detalle de una propuesta: se lee completa antes de poder apoyarla */
  function detalle(id) {
    var p = CA.bd.propuesta(id);
    if (!p) { return false; }
    var e = estadoApoyo(p), u = CA.sesion.usuario();
    if (abiertaId !== id) { respondiendo = null; }
    abiertaId = id;
    var zona;
    if (e.apoyada) { zona = "<p class='nota nota--ok'>" + CA.icono("check-circle") + "<span>Ya apoyaste esta propuesta. Gracias por participar.</span></p>"; }
    else if (!e.abierta) { zona = "<p class='nota'>La recolección de apoyos de esta propuesta está cerrada.</p>"; }
    else if (e.ajena) { zona = "<p class='nota nota--vecinos'>" + CA.icono("map-pin") + "<span>Solo los vecinos de " + U.esc(p.distrito) + " pueden apoyar esta propuesta" + (u.distrito ? " (tú estás registrado en " + U.esc(u.distrito) + ")" : ". Registra tu distrito en Preferencias") + ".</span></p>"; }
    else { zona = "<div class='apoyo'><p>Lee la propuesta completa antes de apoyarla. Tu apoyo se registra de forma seudónima y cuenta una sola vez.</p><button type='button' class='btn btn--principal' data-apoyar='" + p.id + "'>" + CA.icono("thumb-up") + "Apoyar esta propuesta</button></div>"; }
    var mia = u && p.autorSeudonimo && p.autorSeudonimo === u.seudonimo && !p.respuesta;
    $("#contenido-propuesta").html(
      (p.evidencias[0] ? "<img class='detalle__foto' src='" + U.urlSegura(p.evidencias[0].url) + "' alt='" + U.esc(p.evidencias[0].alt) + "'>" : "") +
      "<div class='detalle-propuesta'><div class='propuesta__autor'>" + U.avatar((U.perfilDe(p.autorSeudonimo) || {}).foto) +
      "<p><strong>" + U.esc(p.autor) + "</strong><br><span class='meta'>" + U.esc(p.distrito) + " · " + U.formatoFecha(p.creada) + " · " + p.id + "</span></p>" +
      "<span class='etiqueta " + (p.estado === "Reuniendo apoyos" ? "etiqueta--consulta" : "etiqueta--respondida") + "'>" + U.esc(p.estado) + "</span></div>" +
      "<h2 id='titulo-propuesta'>" + U.esc(p.titulo) + "</h2>" +
      "<h3>El problema</h3><p>" + U.esc(p.problema) + "</p><h3>La propuesta</h3><p>" + U.esc(p.solucion) + "</p>" +
      (p.evidencias.length > 1 ? "<div class='miniaturas'>" + p.evidencias.slice(1).map(function (x) { return "<figure><img src='" + U.urlSegura(x.url) + "' alt='" + U.esc(x.alt) + "'></figure>"; }).join("") + "</div>" : "") +
      (p.pdf ? "<p class='meta'>" + CA.icono("file") + " " + U.esc(p.pdf) + "</p>" : "") +
      (p.agenda ? "<p class='nota'>" + U.esc(p.agenda) + "</p>" : "") + respuesta(p) + progreso(p) + zona +
      "<div class='acciones'><button type='button' class='btn btn--texto' data-enlace='" + p.id + "'>" + CA.icono("link") + "Compartir</button>" +
      (mia ? "<button type='button' class='btn btn--texto btn--peligro' data-eliminar='" + p.id + "'>" + CA.icono("trash") + "Eliminar publicación</button>" : "") + "</div>" + debate(p, u) + "</div>");
    U.abrirModal("modal-propuesta");
    return true;
  }

  /* Aviso previo: qué significa exactamente apoyar */
  function avisoApoyo(id) {
    var p = CA.bd.propuesta(id);
    if (!p || !CA.sesion.exigirCiudadano()) { return; }
    var e = estadoApoyo(p);
    if (!e.abierta || e.apoyada) { return; }
    if (e.ajena) { U.aviso("Solo los vecinos de " + p.distrito + " pueden apoyar esta propuesta.", "error"); return; }
    U.mensaje("Antes de apoyar", "<p><strong>«" + U.esc(p.titulo) + "»</strong></p><ul class='lista-aviso'>" +
      "<li>Tu apoyo suma <strong>1</strong> a la meta de <strong>" + U.numero(p.meta) + "</strong> apoyos de " + U.esc(p.distrito) + " (hoy van " + U.numero(p.apoyos) + ").</li>" +
      "<li>Se registra con tu seudónimo, no con tu nombre, y <strong>cuenta una sola vez</strong>: no podrás retirarlo ni apoyar de nuevo.</li>" +
      "<li>Si llega a la meta, pasa a la bandeja de la alcaldía de " + U.esc(p.distrito) + ", que debe responder públicamente.</li>" +
      "<li>Apoyar no obliga a la alcaldía a aprobarla: es una señal ciudadana, no un voto.</li></ul>" +
      "<div class='grupo-botones'><button type='button' class='btn btn--principal' data-confirmar-apoyo='" + U.esc(id) + "'>Sí, apoyar</button><button type='button' class='btn btn--secundario' data-cerrar>Volver a leer</button></div>");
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
      $("#prop-distrito-ayuda").text(u && u.distrito ? "Las propuestas se publican para tu distrito de residencia." : "");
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
      return "<figure><img src='" + U.urlSegura(m.url) + "' alt='" + U.esc(m.alt) + "'><label for='alt-" + k + "'>Texto alternativo</label>" +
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
    var entrada = this;
    V.contenido(a).then(function (problema) {
      if (problema) { U.marcarError("prop-pdf", problema); entrada.value = ""; return; }
      documento = a.name;
      $("#prop-pdf-estado").text("Documento listo: " + a.name);
    });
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
    if (!$("#modal-propuesta").prop("hidden")) { detalle(id); } else { $("#" + id).trigger("focus"); }
  }

  function iniciarModulo() {
    iniciarDebate();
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
    $("#modal-propuesta").on("click", "[data-apoyar]", function () { avisoApoyo($(this).data("apoyar")); });
    $("#cuerpo-mensaje").on("click", "[data-confirmar-apoyo]", function () { var id = $(this).data("confirmar-apoyo"); U.cerrarModal("modal-mensaje"); apoyar(id); });
    $(document).on("modal:cerrado", function (e, id) { if (id === "modal-propuesta" && /^#\/muro\//.test(window.location.hash)) { window.history.replaceState(null, "", "#/muro"); } });
    $("#lista-propuestas, #modal-propuesta").on("click", "[data-eliminar]", function () {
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
      U.cerrarModal("modal-propuesta");
      pintar();
      U.aviso("Tu propuesta fue eliminada.", "info");
    });
    $("#lista-propuestas, #modal-propuesta").on("click", "[data-enlace]", function () {
      var url = window.location.href.split("#")[0] + "#/muro/" + $(this).data("enlace");
      U.mensaje("Enlace único de la propuesta", "<p class='codigo'>" + U.esc(url) + "</p>");
    });
  }

  return {
    iniciarModulo: iniciarModulo, pintar: pintar, umbral: umbral, progreso: progreso,
    mostrar: function (id) { filtro = "Todas"; pintar(); if (!detalle(id)) { U.aviso("No encontramos esa propuesta.", "error"); } },
    detalle: detalle,
    limpiarFormulario: limpiarFormulario, apoyar: apoyar, META_ALCANZADA: META_ALCANZADA, RESPONDIDA: "Meta alcanzada – Respondida"
  };
})();
