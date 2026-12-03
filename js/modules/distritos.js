/* =========================================================
   distritos.js — Directorio de municipalidades (43 distritos y
   Lima Metropolitana) y foro de reportes ciudadanos con
   revisión previa de un encargado.
   Los datos de cada distrito (reseña, población y alcaldía)
   provienen de Wikipedia; los reportes del foro son de
   demostración.
   ========================================================= */
CA.distritos = (function () {
  var U = CA.util;
  var CATEGORIAS = ["Limpieza y residuos", "Seguridad", "Transporte y vías", "Ambiente y áreas verdes", "Infraestructura y servicios", "Otros"];
  var MOTIVOS = ["Contiene datos personales o placas legibles", "Muestra rostros de menores de edad", "Contenido ofensivo o acusaciones sin sustento", "No corresponde a este distrito", "Foto o descripción poco clara", "Otro motivo"];
  var METRO = "Lima Metropolitana";
  var fotoReporte = null;          // imagen elegida en el formulario (data URL)
  var abiertoSlug = "";

  /* ---------- Datos ---------- */
  function slug(nombre) {
    return U.normalizar(nombre).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function todos() { return CA.ubigeo.Lima.Lima.slice(); }

  function nombreDeSlug(s) {
    if (s === "lima-metropolitana") { return METRO; }
    return todos().filter(function (d) { return slug(d) === s; })[0] || "";
  }

  function info(nombre) {
    var i = (CA.distritosInfo || {})[nombre] || {};
    var poblacion = i.poblacion || CA.poblacion[nombre] || 0;
    if (nombre === METRO) {
      poblacion = todos().reduce(function (n, d) { return n + (((CA.distritosInfo || {})[d] || {}).poblacion || CA.poblacion[d] || 0); }, 0);
    }
    return $.extend({ nombre: nombre, slug: slug(nombre), imagen: "./assets/images/lugares/municipalidad-lima.jpg" }, i, { poblacion: poblacion });
  }

  function foro() { return CA.bd.datos.foro || []; }
  function publicados(distrito) { return foro().filter(function (r) { return r.estado === "Publicada" && (!distrito || r.distrito === distrito); }); }
  function esVecino(u, distrito) { return !!u && !!u.distrito && u.distrito === distrito; }

  function nIniciativas(distrito) { return CA.bd.datos.iniciativas.filter(function (i) { return i.distrito === distrito; }).length; }

  /* ---------- Lista de distritos ---------- */
  function tarjeta(nombre, esTuyo) {
    var i = info(nombre), u = CA.sesion.usuario();
    var reportes = nombre === METRO ? publicados().length : publicados(nombre).length;
    var muni = nombre === METRO ? "Municipalidad Metropolitana de Lima" : "Municipalidad de " + nombre;
    return "<article class='distrito'><a href='#/distritos/" + i.slug + "'>" +
      "<div class='distrito__foto'><img src='" + U.esc(i.imagen) + "' alt='' loading='lazy'>" + (esTuyo ? "<span class='etiqueta etiqueta--tuyo'>Tu distrito</span>" : "") + "</div>" +
      "<div class='distrito__cuerpo'><h3>" + U.esc(nombre) + "</h3><p class='distrito__muni'>" + U.esc(muni) + "</p>" +
      "<p class='meta'>" + (i.poblacion ? "≈ " + U.numero(i.poblacion) + " habitantes · " : "") + (nombre === METRO ? "43 distritos" : nIniciativas(nombre) + " iniciativas") + " · " + reportes + " reportes</p>" +
      "</div></a></article>";
  }

  function pintarLista() {
    var texto = U.normalizar($("#buscar-distrito").val()), u = CA.sesion.usuario();
    var nombres = [METRO].concat(todos()).filter(function (d) { return !texto || U.normalizar(d).indexOf(texto) !== -1 || (d === METRO && "lima metropolitana municipalidad".indexOf(texto) !== -1); });
    nombres.sort(function (a, b) {
      var ta = u && u.distrito === a ? 0 : a === METRO ? 1 : 2, tb = u && u.distrito === b ? 0 : b === METRO ? 1 : 2;
      return ta - tb || a.localeCompare(b, "es");
    });
    $("#lista-distritos").html(nombres.map(function (d) { return tarjeta(d, !!u && u.distrito === d); }).join(""));
    $("#sin-distritos").prop("hidden", nombres.length > 0);
    $("#conteo-distritos").text(nombres.length + (nombres.length === 1 ? " municipalidad" : " municipalidades"));
  }

  /* ---------- Reportes del foro ---------- */
  function reporteHtml(r, u) {
    var mio = u && r.autor === u.seudonimo;
    var vecino = esVecino(u, r.distrito);
    var marcado = u && (r.yoTambien || []).indexOf(u.seudonimo) !== -1;
    var estado = "";
    if (r.estado === "En revisión") { estado = "<p class='nota nota--revision'>" + CA.icono("clock") + "<span>En revisión: un encargado la revisará antes de publicarla. Solo tú la ves.</span></p>"; }
    if (r.estado === "Rechazada") { estado = "<p class='nota nota--rechazo'>" + CA.icono("alert") + "<span>No se publicó. Motivo: " + U.esc(r.motivo || "no cumple las normas del foro") + ". Puedes corregirla y enviar otra.</span></p>"; }
    var perfil = U.perfilDe(r.autor);
    var acciones = (r.estado === "Publicada" ? "<button type='button' class='chip' data-yo-tambien='" + r.id + "' aria-pressed='" + !!marcado + "'" + (mio ? " disabled" : "") + ">" + CA.icono("users") + "Yo también lo vivo · " + (r.yoTambien || []).length + "</button>" +
      (!vecino && u ? "<span class='meta'>Solo los vecinos de " + U.esc(r.distrito) + " pueden marcarlo.</span>" : "") : "") +
      (mio ? "<button type='button' class='btn btn--texto btn--peligro' data-eliminar-reporte='" + r.id + "'>" + CA.icono("trash") + "Eliminar mi reporte</button>" : "");
    return "<li class='reporte'>" + (r.foto ? "<img class='reporte__foto' src='" + U.esc(r.foto) + "' alt='" + U.esc(r.alt || "Foto del reporte") + "' loading='lazy'>" : "") +
      "<div class='reporte__cuerpo'><div class='reporte__cabecera'><h4>" + U.esc(r.titulo) + "</h4><span class='etiqueta'>" + U.esc(r.categoria) + "</span></div>" +
      "<p class='reporte__autor'>" + U.avatar(perfil && perfil.foto, "avatar--chico") + "<span>" + U.esc(r.alias) + " · " + U.formatoFecha(r.fecha) + "</span></p>" +
      "<p>" + U.esc(r.texto) + "</p>" + estado +
      (acciones ? "<div class='comentario__acciones'>" + acciones + "</div>" : "") + "</div></li>";
  }

  function formularioReporte(nombre, u) {
    if (!u) { return "<p class='nota'>Inicia sesión para publicar reportes o marcar «Yo también lo vivo». <button type='button' class='btn btn--secundario' data-abrir-acceso>Iniciar sesión</button></p>"; }
    if (!u.distrito) { return "<p class='nota nota--vecinos'>" + CA.icono("map-pin") + "<span>Registra tu distrito en Mi panel › Preferencias para publicar en el foro de tu distrito.</span></p>"; }
    if (u.distrito !== nombre) { return "<p class='nota nota--vecinos'>" + CA.icono("map-pin") + "<span>El foro de <strong>" + U.esc(nombre) + "</strong> lo publican sus vecinos, para que los reportes sean de quien vive la situación. Tú estás registrado en " + U.esc(u.distrito) + ": puedes leer los reportes aquí y publicar en el foro de tu distrito.</span></p>"; }
    return "<form id='form-reporte' class='tarjeta formulario' novalidate><h3>Cuenta lo que ves en tu distrito</h3>" +
      "<p class='ayuda'>Un <strong>encargado revisa cada publicación</strong> antes de mostrarla. No subas rostros de menores, placas legibles, documentos ni datos personales.</p>" +
      "<div class='campos-dos'><div class='campo'><label for='rep-titulo'>Título (máx. 80)</label><input type='text' id='rep-titulo' maxlength='80'><p class='error' id='rep-titulo-error'></p></div>" +
      "<div class='campo'><label for='rep-categoria'>Categoría</label><select id='rep-categoria'><option value=''>Selecciona</option>" + CATEGORIAS.map(function (c) { return "<option>" + c + "</option>"; }).join("") + "</select><p class='error' id='rep-categoria-error'></p></div></div>" +
      "<div class='campo'><label for='rep-texto'>¿Qué ocurre? (20 a 500 caracteres)</label><textarea id='rep-texto' rows='3' maxlength='500'></textarea><p class='error' id='rep-texto-error'></p></div>" +
      "<div class='campo'>" + U.zonaSoltar("rep-foto", "Arrastra tu foto aquí", "o haz clic para elegirla · opcional, JPG, PNG o WebP, máx. " + CA.config.maximoMB + " MB", "accept='image/jpeg,image/png,image/webp'") + "<p class='error' id='rep-foto-error'></p><div id='rep-vista'></div></div>" +
      "<div class='campo' id='campo-rep-alt' hidden><label for='rep-alt'>Describe qué se ve en la foto</label><input type='text' id='rep-alt' maxlength='140'><p class='error' id='rep-alt-error'></p></div>" +
      "<p class='mensaje-formulario' id='rep-mensaje' role='alert'></p><button type='submit' class='btn btn--principal'>Enviar para revisión</button></form>";
  }

  function criticas(nombre) {
    var lista = nombre === METRO ? publicados() : publicados(nombre), cuenta = {};
    lista.forEach(function (r) { cuenta[r.categoria] = (cuenta[r.categoria] || 0) + 1; });
    var orden = Object.keys(cuenta).sort(function (a, b) { return cuenta[b] - cuenta[a]; }).slice(0, 3);
    var propuestas = CA.bd.datos.propuestas.filter(function (p) { return (nombre === METRO || p.distrito === nombre) && p.estado === "Reuniendo apoyos"; });
    if (!orden.length && !propuestas.length) { return "<p class='nota'>Aún no hay reportes publicados ni propuestas en marcha para este distrito.</p>"; }
    return "<ul class='criticas'>" + orden.map(function (c) {
      var ultimo = lista.filter(function (r) { return r.categoria === c; }).sort(function (a, b) { return new Date(b.fecha) - new Date(a.fecha); })[0];
      return "<li><strong>" + U.esc(c) + "</strong><span>" + cuenta[c] + (cuenta[c] === 1 ? " reporte vecino" : " reportes vecinos") + " · último: «" + U.esc(ultimo.titulo) + "»</span></li>";
    }).join("") + (propuestas.length ? "<li><strong>Propuestas reuniendo apoyos</strong><span>" + propuestas.length + " en el Muro ciudadano: " + propuestas.slice(0, 2).map(function (p) { return "<a href='#/muro/" + U.esc(p.id) + "'>" + U.esc(p.titulo) + "</a>"; }).join(", ") + "</span></li>" : "") + "</ul>";
  }

  /* Tarjeta de la autoridad del distrito: el alcalde o la alcaldesa */
  function tarjetaAlcaldia(nombre, i, alcaldia) {
    if (!alcaldia) { return "<p class='nota'>Aún no tenemos el dato de la alcaldía de este distrito.</p>"; }
    var metro = nombre === METRO || nombre === "Cercado de Lima";
    var foto = metro ? CA.gobierno[CA.gobierno.length - 1].foto : i.fotoAlcalde;
    var fuente = metro ? CA.gobierno[CA.gobierno.length - 1].fuente : i.fuenteAlcalde;
    var funcion = metro ? "Preside la Municipalidad Metropolitana de Lima, que gobierna el Cercado y coordina los servicios de toda la ciudad." :
      "Dirige la municipalidad del distrito. Las propuestas vecinales que alcanzan su meta de apoyos llegan a la bandeja de esta alcaldía para que responda.";
    return "<div class='alcalde'>" + U.avatar(foto, "avatar--grande avatar--alcalde") + "<div><p class='alcalde__cargo'>" + U.esc(alcaldia.cargo) + "</p>" +
      "<p class='alcalde__nombre'>" + U.esc(alcaldia.nombre) + "</p>" +
      "<p class='meta'>" + (alcaldia.partido ? U.esc(alcaldia.partido) + " · " : "") + (alcaldia.periodo ? "periodo " + U.esc(alcaldia.periodo) : "") + "</p>" +
      "<p>" + U.esc(funcion) + "</p>" +
      (fuente ? "<p class='meta'><a href='" + U.esc(fuente) + "' data-externo='Wikipedia'>Más sobre " + U.esc(alcaldia.nombre) + " en Wikipedia</a></p>" : "") +
      (!metro && i.fotoFuente ? "<p class='meta'>Foto: " + (i.fotoPagina ? "<a href='" + U.esc(i.fotoPagina) + "' data-externo='" + U.esc(i.fotoFuente) + "'>" + U.esc(i.fotoFuente) + "</a>" : U.esc(i.fotoFuente)) + "</p>" : (!metro && i.fotoPagina ? "<p class='meta'>Foto: <a href='" + U.esc(i.fotoPagina) + "' data-externo='gob.pe (portal del Estado peruano)'>gob.pe</a></p>" : "")) + "</div></div>" +
      "<p class='meta'>Esta plataforma no le atribuye opiniones ni propuestas: la alcaldía solo observa las consultas y responde a las propuestas vecinales.</p>";
  }

  function detalle(s) {
    var nombre = nombreDeSlug(s);
    if (!nombre) { return false; }
    abiertoSlug = s;
    var i = info(nombre), u = CA.sesion.usuario(), metro = nombre === METRO;
    var alcaldia = metro ? { nombre: CA.gobierno[CA.gobierno.length - 1].nombre, partido: "", periodo: "Desde octubre de 2025", cargo: "Alcalde metropolitano" } :
      (nombre === "Cercado de Lima" ? { nombre: CA.gobierno[CA.gobierno.length - 1].nombre, partido: "", periodo: "Desde octubre de 2025", cargo: "Alcalde metropolitano (gobierna el Cercado)" } :
        i.alcalde ? { nombre: i.alcalde, partido: i.partidoAlcalde, periodo: i.periodoAlcalde, cargo: "Alcaldía" } : null);
    var reporte = foro().filter(function (r) {
      return (metro || r.distrito === nombre) && (r.estado === "Publicada" || (u && r.autor === u.seudonimo));
    }).sort(function (a, b) { return new Date(b.fecha) - new Date(a.fecha); });
    var iniciativas = CA.bd.datos.iniciativas.filter(function (x) { return metro ? !x.distrito : x.distrito === nombre; });
    var resena = metro ? "Lima Metropolitana agrupa los 43 distritos de la provincia de Lima. La Municipalidad Metropolitana de Lima coordina los servicios de alcance metropolitano, como el transporte, el ordenamiento urbano y el Centro Histórico." : (i.resena || "Distrito de Lima Metropolitana.");
    $("#distrito-detalle").html(
      "<p><a class='btn btn--texto' href='#/distritos'>" + CA.icono("arrow-right", "icono--atras") + "Todos los distritos</a></p>" +
      "<header class='distrito-cabecera'><img src='" + U.esc(i.imagen) + "' alt='" + (i.tipoImagen === "distrito" ? "Imagen del distrito de " + U.esc(nombre) : "Fotografía de la " + (metro ? "Municipalidad Metropolitana de Lima" : "municipalidad de " + U.esc(nombre))) + "'>" +
      "<div><p class='etiqueta'>" + CA.icono("map-pin") + (metro ? "Lima Metropolitana" : "Distrito de Lima") + "</p><h1 id='titulo-distrito'>" + U.esc(nombre) + "</h1>" +
      "<p class='distrito__muni'>" + (metro ? "Municipalidad Metropolitana de Lima" : "Municipalidad de " + U.esc(nombre)) + "</p>" +
      "<dl class='datos datos--fila'>" + (i.poblacion ? "<div><dt>Habitantes</dt><dd>≈ " + U.numero(i.poblacion) + "</dd></div>" : "") +
      (i.superficie ? "<div><dt>Superficie</dt><dd>" + U.esc(i.superficie) + " km²</dd></div>" : "") +
      (alcaldia ? "<div><dt>" + U.esc(alcaldia.cargo) + "</dt><dd>" + U.esc(alcaldia.nombre) + (alcaldia.partido ? " · " + U.esc(alcaldia.partido) : "") + "</dd></div>" : "") + "</dl></div></header>" +
      "<div class='distrito-columnas'><div>" +
      "<section class='tarjeta'><h2>Sobre el distrito</h2><p>" + U.esc(resena) + "</p>" +
      (i.fuente && !metro ? "<p class='meta'><a href='" + U.esc(i.fuente) + "' data-externo='Wikipedia'>Fuente: Wikipedia</a>" + (i.anioPoblacion ? " · población " + U.esc(i.anioPoblacion) : "") + (alcaldia && alcaldia.periodo ? " · alcaldía " + U.esc(alcaldia.periodo) : "") + "</p>" : "") + "</section>" +
      "<section class='tarjeta'><h2>Autoridad del distrito</h2>" + tarjetaAlcaldia(nombre, i, alcaldia) + "</section>" +
      "<section class='tarjeta'><h2>Situaciones que más reportan los vecinos</h2>" + criticas(nombre) + "<p class='meta'>Se calcula con los reportes publicados en este foro y las propuestas del Muro. Son datos de demostración.</p></section>" +
      "</div><div><section class='tarjeta'><h2>" + (metro ? "Iniciativas nacionales" : "Iniciativas del distrito") + "</h2><ul class='lista-enlaces'>" + (iniciativas.length ? iniciativas.slice(0, 6).map(function (x) {
        return "<li><a href='#/iniciativas/" + U.esc(x.id) + "'><strong>" + U.esc(x.titulo) + "</strong><span class='meta'>" + U.esc(x.id) + " · " + U.esc(x.tema) + "</span></a></li>";
      }).join("") : "<li class='nota'>Sin iniciativas por ahora.</li>") + "</ul></section></div></div>" +
      "<section class='foro' aria-labelledby='titulo-foro'><h2 id='titulo-foro'>Foro de " + U.esc(nombre) + "</h2>" +
      "<p class='subtitulo'>Fotos y reportes del día a día enviados por los vecinos. Un encargado los revisa antes de publicarlos.</p>" +
      (metro ? "<p class='nota'>Cada reporte se publica en el foro de su distrito; aquí ves los más recientes de todos.</p>" : formularioReporte(nombre, u)) +
      "<ul class='reportes'>" + (reporte.length ? reporte.map(function (r) { return reporteHtml(r, u); }).join("") : "<li class='nota'>Aún no hay reportes publicados.</li>") + "</ul></section>");
    $("#distritos-lista-vista").prop("hidden", true);
    $("#distrito-detalle").prop("hidden", false);
    fotoReporte = null;
    return true;
  }

  function pintar(parametro) {
    if (parametro && detalle(parametro)) { return; }
    abiertoSlug = "";
    $("#distrito-detalle").prop("hidden", true).empty();
    $("#distritos-lista-vista").prop("hidden", false);
    pintarLista();
  }

  /* ---------- Foto del reporte ---------- */
  function leerFoto(archivo) {
    return new Promise(function (resolver, fallar) {
      var url = URL.createObjectURL(archivo), img = new Image();
      img.onload = function () {
        var k = Math.min(1, 960 / Math.max(img.width, img.height)), c = document.createElement("canvas");
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        resolver(c.toDataURL("image/jpeg", 0.8));
      };
      img.onerror = function () { URL.revokeObjectURL(url); fallar(new Error("imagen dañada")); };
      img.src = url;
    });
  }

  function reportesDeHoy(u) {
    var limite = Date.now() - 86400000;
    return foro().filter(function (r) { return r.autor === u.seudonimo && new Date(r.fecha).getTime() > limite; }).length;
  }

  function enviarReporte(e) {
    e.preventDefault();
    var u = CA.sesion.usuario(), nombre = nombreDeSlug(abiertoSlug);
    if (!u || u.distrito !== nombre) { return; }
    U.limpiarErrores($("#form-reporte"));
    var d = { titulo: $.trim($("#rep-titulo").val()), categoria: $("#rep-categoria").val(), texto: $.trim($("#rep-texto").val()), alt: $.trim($("#rep-alt").val()) };
    var ok = [
      U.marcarError("rep-titulo", d.titulo.length >= 8 ? "" : "Escribe un título de al menos 8 caracteres."),
      U.marcarError("rep-categoria", d.categoria ? "" : "Elige una categoría."),
      U.marcarError("rep-texto", d.texto.length >= 20 ? (d.texto.length <= 500 ? "" : "El máximo es 500 caracteres.") : "Cuéntalo con al menos 20 caracteres."),
      U.marcarError("rep-alt", fotoReporte && !d.alt ? "Describe la foto para quienes no pueden verla." : "")
    ].every(Boolean);
    if (!ok) { $("#form-reporte [aria-invalid='true']").first().trigger("focus"); return; }
    if (CA.moderador.esOfensivo(d.titulo + " " + d.texto + " " + d.alt)) { $("#rep-mensaje").text("Revisa el texto: contiene expresiones ofensivas."); return; }
    if (!CA.sesion.exigirConsentimiento(function () { detalle(abiertoSlug); })) { return; }
    if (reportesDeHoy(u) >= CA.config.reportesPorDia) { $("#rep-mensaje").text("Puedes enviar hasta " + CA.config.reportesPorDia + " reportes cada 24 horas, para evitar la saturación. Intenta más tarde."); return; }
    CA.bd.datos.foro = foro();
    CA.bd.datos.foro.push({ id: U.identificador("R"), distrito: nombre, titulo: d.titulo, categoria: d.categoria, texto: d.texto, foto: fotoReporte || "", alt: fotoReporte ? d.alt : "",
      autor: u.seudonimo, alias: u.alias, fecha: new Date().toISOString(), estado: "En revisión", motivo: "", yoTambien: [] });
    CA.bd.guardar();
    fotoReporte = null;
    detalle(abiertoSlug);
    U.aviso("Reporte enviado. Un encargado lo revisará antes de publicarlo.");
  }

  /* ---------- Moderación (panel de autoridad) ---------- */
  function puedeModerar(a) { return !!a && (a.cargo === "Moderador" || a.cargo === "Alcalde distrital"); }

  function pendientesDe(a) {
    return foro().filter(function (r) { return r.estado === "En revisión" && (a.cargo === "Moderador" || r.distrito === a.jurisdiccion); })
      .sort(function (x, y) { return new Date(x.fecha) - new Date(y.fecha); });
  }

  function moderacionHtml(a) {
    var lista = pendientesDe(a);
    var revisadas = foro().filter(function (r) { return r.revisadoPor && (a.cargo === "Moderador" || r.distrito === a.jurisdiccion); })
      .sort(function (x, y) { return new Date(y.fechaRevision) - new Date(x.fechaRevision); }).slice(0, 5);
    return "<h2>Reportes por revisar" + (a.cargo === "Alcalde distrital" ? " en " + U.esc(a.jurisdiccion) : "") + "</h2>" +
      "<p class='ayuda'>Aprueba solo lo que no contenga datos personales, rostros de menores ni acusaciones sin sustento. La persona recibe una notificación con tu decisión.</p>" +
      (lista.length ? "<ul class='reportes moderacion'>" + lista.map(function (r) {
        return "<li class='reporte'>" + (r.foto ? "<img class='reporte__foto' src='" + U.esc(r.foto) + "' alt='" + U.esc(r.alt) + "'>" : "") + "<div class='reporte__cuerpo'><div class='reporte__cabecera'><h4>" + U.esc(r.titulo) + "</h4><span class='etiqueta'>" + U.esc(r.categoria) + "</span></div>" +
          "<p class='meta'>" + U.esc(r.distrito) + " · " + U.esc(r.alias) + " · " + U.formatoFechaHora(r.fecha) + "</p><p>" + U.esc(r.texto) + "</p>" +
          "<div class='moderacion__acciones'><button type='button' class='btn btn--principal' data-aprobar='" + r.id + "'>" + CA.icono("check") + "Aprobar y publicar</button>" +
          "<label class='solo-lector' for='motivo-" + r.id + "'>Motivo del rechazo</label><select id='motivo-" + r.id + "'>" + MOTIVOS.map(function (m) { return "<option>" + m + "</option>"; }).join("") + "</select>" +
          "<button type='button' class='btn btn--secundario' data-rechazar='" + r.id + "'>Rechazar</button></div></div></li>";
      }).join("") + "</ul>" : "<p class='nota'>No hay reportes pendientes. ¡Todo al día!</p>") +
      (revisadas.length ? "<h3>Revisadas recientemente</h3><ul class='lista-enlaces'>" + revisadas.map(function (r) {
        return "<li><span><strong>" + U.esc(r.titulo) + "</strong><span class='meta'>" + U.esc(r.distrito) + " · " + (r.estado === "Publicada" ? "Publicada" : "Rechazada: " + U.esc(r.motivo)) + " · " + U.esc(r.revisadoPor) + "</span></span></li>";
      }).join("") + "</ul>" : "");
  }

  function revisar(id, aprobar, motivo) {
    var a = CA.sesion.autoridad(), r = foro().filter(function (x) { return x.id === id; })[0];
    if (!a || !puedeModerar(a) || !r || r.estado !== "En revisión") { return; }
    if (a.cargo === "Alcalde distrital" && r.distrito !== a.jurisdiccion) { return; }
    r.estado = aprobar ? "Publicada" : "Rechazada";
    r.motivo = aprobar ? "" : motivo;
    r.revisadoPor = a.nombre;
    r.fechaRevision = new Date().toISOString();
    CA.bd.datos.notificaciones.push({ id: U.identificador("n"), seudonimo: r.autor, texto: aprobar ? "Tu reporte fue publicado en el foro" : "Tu reporte no fue publicado",
      detalle: r.titulo + (aprobar ? "" : " · " + motivo), enlace: "#/distritos/" + slug(r.distrito), fecha: new Date().toISOString(), leida: false });
    CA.bd.guardar();
    CA.panel.pintar("moderacion");
    U.aviso(aprobar ? "Reporte publicado en el foro de " + r.distrito + "." : "Reporte rechazado. La persona fue notificada.", aprobar ? "exito" : "info");
  }

  /* ---------- Eventos ---------- */
  function iniciarModulo() {
    $("#form-buscar-distrito").on("submit", function (e) { e.preventDefault(); pintarLista(); });
    $("#buscar-distrito").on("input", pintarLista);
    var $d = $("#distrito-detalle");
    $d.on("submit", "#form-reporte", enviarReporte);
    $d.on("click", "[data-abrir-acceso]", function () { CA.sesion.abrir("tipo"); });
    $d.on("change", "#rep-foto", function () {
      var a = this.files && this.files[0];
      U.marcarError("rep-foto", "");
      fotoReporte = null; $("#rep-vista").empty(); $("#campo-rep-alt").prop("hidden", true);
      if (!a) { return; }
      if (["image/jpeg", "image/png", "image/webp"].indexOf(a.type) === -1) { U.marcarError("rep-foto", "Usa una imagen JPG, PNG o WebP."); return; }
      if (a.size > CA.config.maximoMB * 1048576) { U.marcarError("rep-foto", "La imagen supera " + CA.config.maximoMB + " MB."); return; }
      leerFoto(a).then(function (url) {
        fotoReporte = url;
        $("#rep-vista").html("<img class='reporte__vista' src='" + U.urlSegura(url) + "' alt='Vista previa de tu foto'>");
        $("#campo-rep-alt").prop("hidden", false);
      }).catch(function () { U.marcarError("rep-foto", "No se pudo leer la imagen."); });
    });
    $d.on("click", "[data-yo-tambien]", function () {
      if (!CA.sesion.exigirCiudadano()) { return; }
      var u = CA.sesion.usuario(), r = foro().filter(function (x) { return x.id === $(this).data("yo-tambien"); }.bind(this))[0];
      if (!r) { return; }
      if (!esVecino(u, r.distrito)) { U.aviso("Solo los vecinos de " + r.distrito + " pueden marcar este reporte.", "error"); return; }
      r.yoTambien = r.yoTambien || [];
      var k = r.yoTambien.indexOf(u.seudonimo);
      if (k === -1) { r.yoTambien.push(u.seudonimo); } else { r.yoTambien.splice(k, 1); }
      CA.bd.guardar();
      detalle(abiertoSlug);
    });
    $d.on("click", "[data-eliminar-reporte]", function () {
      var u = CA.sesion.usuario(), id = $(this).data("eliminar-reporte");
      CA.bd.datos.foro = foro().filter(function (r) { return !(r.id === id && u && r.autor === u.seudonimo); });
      CA.bd.guardar();
      detalle(abiertoSlug);
      U.aviso("Tu reporte fue eliminado.", "info");
    });
    var $p = $("#vista-panel");
    $p.on("click", "[data-aprobar]", function () { revisar($(this).data("aprobar"), true, ""); });
    $p.on("click", "[data-rechazar]", function () { var id = $(this).data("rechazar"); revisar(id, false, $("#motivo-" + id).val()); });
    $(document).on("sesion:cambio", function () { if (!$("#vista-distritos").prop("hidden")) { pintar(abiertoSlug); } });
  }

  return { iniciarModulo: iniciarModulo, pintar: pintar, slug: slug, nombreDe: nombreDeSlug, info: info, todos: todos, metro: METRO, publicados: publicados, puedeModerar: puedeModerar, moderacionHtml: moderacionHtml, pendientesDe: pendientesDe };
})();
