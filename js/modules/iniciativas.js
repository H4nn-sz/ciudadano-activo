/* =========================================================
   iniciativas.js — HU-009 a HU-013, HU-017 a HU-019, HU-021,
   HU-024 a HU-026, HU-029, HU-030, HU-032, HU-045 (lectura).
   ========================================================= */
CA.iniciativas = (function () {
  var U = CA.util;
  var POSTURAS = ["Respaldo", "Observo", "Rechazo"];
  var ICONOS = { "Respaldo": CA.icono("up"), "Observo": CA.icono("dot"), "Rechazo": CA.icono("down") };
  var filtros = { texto: "", temas: [] };
  var abierta = null;       // { id, pestana, articulos: {} }
  var reloj = null;

  /* ---------- Estado de una iniciativa ---------- */
  function estado(i) {
    if (i.etapas.final) { return { texto: "Archivada/Aprobada", clase: "final" }; }
    if (i.respuesta) { return { texto: "Con respuesta oficial", clase: "respondida" }; }
    if (new Date(i.cierre) < new Date()) { return { texto: "En revisión por autoridad", clase: "revision" }; }
    return { texto: "En consulta", clase: "consulta" };
  }

  function enConsulta(i) { return estado(i).clase === "consulta"; }

  /* Una ordenanza distrital la valoran los vecinos de ese distrito; las leyes nacionales, todas las personas.
     Así nadie de otro distrito puede inclinar a favor o en contra una norma que no le aplica. */
  function puedeParticipar(i, u) { return !i.distrito || !u || (!!u.distrito && u.distrito === i.distrito); }

  function avisoVecinos(i, u, que) {
    var texto = !u.distrito ?
      "Registra tu distrito en Mi panel › Preferencias para " + que + "." :
      "Esta ordenanza es de <strong>" + U.esc(i.distrito) + "</strong>. Solo sus vecinos pueden " + que + ", para evitar votos de otros distritos que la favorezcan o perjudiquen. Tú estás registrado en " + U.esc(u.distrito) + ": puedes leerla, seguirla y compartirla.";
    return "<p class='nota nota--vecinos'>" + CA.icono("map-pin") + "<span>" + texto + "</span></p>";
  }

  function ambito(i) { return i.distrito || "Nacional"; }

  function textoCierre(i) {
    if (!enConsulta(i)) { return "Consulta cerrada el " + U.formatoFecha(i.cierre); }
    var d = U.diasRestantes(i.cierre);
    return d <= 1 ? "Cierra hoy" : "Cierra en " + d + " días";
  }

  function urgente(i) {
    return enConsulta(i) && (new Date(i.cierre) - Date.now()) <= 72 * 3600000;
  }

  function publicas() {
    return CA.bd.datos.iniciativas;
  }

  /* Puntaje de relevancia: coincidencia de texto o preferencias del perfil */
  function puntajeTexto(i, texto) {
    var t = U.normalizar(texto), p = 0;
    if (!t) { return 0; }
    if (U.normalizar(i.id).indexOf(t) !== -1) { p += 10; }
    if (U.normalizar(i.titulo).indexOf(t) !== -1) { p += 6; }
    if (U.normalizar(i.tema).indexOf(t) !== -1) { p += 4; }
    var cuerpo = [i.ficha.propone, i.ficha.afecta, i.ficha.costo].concat(i.articulos.map(function (a) { return a.texto; })).join(" ");
    if (U.normalizar(cuerpo).indexOf(t) !== -1) { p += 2; }
    return p;
  }

  function puntajePerfil(i) {
    var u = CA.sesion.usuario(), p = 0;
    if (!u) { return 0; }
    if (u.distrito && i.distrito === u.distrito) { p += 5; }
    if (u.temas.indexOf(i.tema) !== -1) { p += 3; }
    return p;
  }

  /* ---------- Filtros (HU-009, HU-010, HU-011) ---------- */
  function geografia() {
    return { departamento: $("#filtro-departamento").val(), provincia: $("#filtro-provincia").val(), distrito: $("#filtro-distrito").val() };
  }

  function coincideGeografia(i, g) {
    if (!i.distrito) { return true; }       // las leyes nacionales aplican a todos los distritos
    return (!g.departamento || i.departamento === g.departamento) &&
      (!g.provincia || i.provincia === g.provincia) &&
      (!g.distrito || i.distrito === g.distrito);
  }

  function filtrar(sinTema) {
    var g = geografia();
    return publicas().filter(function (i) {
      return coincideGeografia(i, g) &&
        (!filtros.texto || puntajeTexto(i, filtros.texto) > 0) &&
        (sinTema || !filtros.temas.length || filtros.temas.indexOf(i.tema) !== -1);
    });
  }

  function ordenar(lista, criterio) {
    return lista.sort(function (a, b) {
      if (filtros.texto && criterio === "relevancia") {
        return puntajeTexto(b, filtros.texto) - puntajeTexto(a, filtros.texto);
      }
      if (criterio === "participacion") { return CA.bd.resultados(b.id).participantes - CA.bd.resultados(a.id).participantes; }
      if (criterio === "cierre") {
        if (enConsulta(a) !== enConsulta(b)) { return enConsulta(a) ? -1 : 1; }
        return new Date(a.cierre) - new Date(b.cierre);
      }
      if (criterio === "relevancia") { return puntajePerfil(b) - puntajePerfil(a) || new Date(b.etapas.publicada) - new Date(a.etapas.publicada); }
      return new Date(b.etapas.publicada) - new Date(a.etapas.publicada);
    });
  }

  function creditoFoto(i) {
    var c = i.imagenCredito;
    if (!c) { return ""; }
    return "<p class='foto-credito'>Foto: <a href='" + U.esc(c.url) + "' data-externo='Wikimedia Commons'>" + U.esc(c.titulo.replace(/\.jpe?g$/i, "")) + "</a>" + (c.autor ? " · " + U.esc(c.autor) : "") + (c.licencia ? " · " + U.esc(c.licencia) : "") + "</p>";
  }

  function foto(i, clase) {
    return i.imagen ? "<img" + (clase ? " class='" + clase + "'" : "") + " src='" + U.urlSegura(i.imagen) + "' alt='" + U.esc(i.imagenAlt || "") + "' loading='lazy'>" : "";
  }

  function tarjeta(i) {
    var r = CA.bd.resultados(i.id), e = estado(i), p = porcentajes(r.total);
    return "<article class='iniciativa'>" +
      "<div class='iniciativa__foto'>" + foto(i) + "<span class='lugar'>" + CA.icono("map-pin") + U.esc(ambito(i)) + "</span><div class='etiquetas'>" +
      (urgente(i) ? "<span class='etiqueta etiqueta--urgente'>" + CA.icono("clock") + textoCierre(i) + "</span>" :
        e.clase === "consulta" ? "" : "<span class='etiqueta etiqueta--" + e.clase + "'>" + e.texto + "</span>") + "</div></div>" +
      "<div class='iniciativa__cuerpo'>" +
      "<p class='codigo'>" + U.esc(i.id) + " · " + U.esc(i.tema) + "</p>" +
      "<h3><a href='#/iniciativas/" + U.esc(i.id) + "'>" + U.esc(i.titulo) + "</a></h3>" +
      (i.foco ? "<p class='iniciativa__foco'>" + U.esc(i.foco) + "</p>" : "") +
      "<div class='iniciativa__pie'>" + barra(p) +
      "<p class='meta meta--fila'><span><strong>" + p[0] + " %</strong> respalda · " + U.numero(r.participantes) + " posturas</span><span>" + (enConsulta(i) ? textoCierre(i) : "Cerrada") + "</span></p>" +
      "</div></div></article>";
  }

  function barra(p) {
    var html = "<div class='barra-posturas' role='img' aria-label='Respaldo " + p[0] + " %, Observo " + p[1] + " %, Rechazo " + p[2] + " %'>";
    for (var k = 0; k < 3; k++) { html += "<span class='seg seg--" + k + "' style='width:" + p[k] + "%'></span>"; }
    return html + "</div>";
  }

  function porcentajes(v) {
    var n = v[0] + v[1] + v[2];
    return v.map(function (x) { return n ? Math.round(x * 100 / n) : 0; });
  }

  function barraPosturas(v) {
    var p = porcentajes(v), html = barra(p) + "<p class='leyenda'>";
    for (var j = 0; j < 3; j++) { html += "<span><span class='punto punto--" + j + "'>" + ICONOS[POSTURAS[j]] + "</span> " + POSTURAS[j] + " " + p[j] + " %</span>"; }
    return html + "</p>";
  }

  function pintarChips() {
    var base = filtrar(true);
    var $c = $("#chips-tema").empty();
    $("<button type='button' class='chip'>").attr({ "aria-pressed": String(!filtros.temas.length), "data-tema-todos": "1" })
      .html("Todos <span class='chip__numero'>" + base.length + "</span>").appendTo($c);
    CA.temas.forEach(function (tema) {
      var n = base.filter(function (i) { return i.tema === tema; }).length;
      var activo = filtros.temas.indexOf(tema) !== -1;
      $("<button type='button' class='chip'>").attr({ "aria-pressed": String(activo), "data-tema": tema })
        .html(CA.icono(CA.iconosTema[tema]) + tema + " <span class='chip__numero'>" + n + "</span>")
        .appendTo($c);
    });
  }

  function pintarActivos() {
    var g = geografia(), $f = $("#filtros-activos").empty();
    function chip(texto, tipo, valor) {
      $("<button type='button' class='chip chip--activo'>").attr({ "data-quitar": tipo, "data-valor": valor, "aria-label": "Quitar filtro " + texto })
        .html(U.esc(texto) + " " + CA.icono("x")).appendTo($f);
    }
    if (filtros.texto) { chip("Búsqueda: " + filtros.texto, "texto", ""); }
    if (g.departamento) { chip("Ubicación: " + (g.distrito || g.provincia || g.departamento), "geo", ""); }
    filtros.temas.forEach(function (t) { chip(t, "tema", t); });
  }

  function pintar() {
    var lista = ordenar(filtrar(false), $("#orden-iniciativas").val());
    pintarChips();
    pintarActivos();
    $("#lista-iniciativas").html(lista.map(tarjeta).join(""));
    $("#sin-iniciativas").prop("hidden", lista.length > 0);
    $("#conteo-iniciativas").text(lista.length + (lista.length === 1 ? " iniciativa encontrada" : " iniciativas encontradas"));
  }

  function limpiar() {
    filtros.texto = "";
    filtros.temas = [];
    $("#buscar-texto").val("");
    $("#filtro-departamento").val("").trigger("change");
    $("#orden-iniciativas").val("recientes");
    pintar();
  }

  /* ---------- Sugerencias desde el tercer carácter (HU-009) ---------- */
  function cerrarSugerencias() {
    $("#sugerencias").prop("hidden", true).empty();
    $("#buscar-texto").attr("aria-expanded", "false");
  }

  function sugerir() {
    var texto = $.trim($("#buscar-texto").val());
    if (texto.length < 3) { cerrarSugerencias(); return; }
    var lista = publicas().filter(function (i) { return puntajeTexto(i, texto) > 0; })
      .sort(function (a, b) { return puntajeTexto(b, texto) - puntajeTexto(a, texto); }).slice(0, 5);
    if (!lista.length) { cerrarSugerencias(); return; }
    $("#sugerencias").prop("hidden", false).html(lista.map(function (i) {
      return "<li role='option'><button type='button' data-sugerencia='" + i.id + "'><strong>" + i.id + "</strong> " + U.esc(i.titulo) + "</button></li>";
    }).join(""));
    $("#buscar-texto").attr("aria-expanded", "true");
  }

  /* ---------- Detalle de la iniciativa ---------- */
  function lineaTiempo(i) {
    var hitos = [
      ["Publicada", i.etapas.publicada], ["En consulta", i.etapas.consulta], ["En revisión por autoridad", i.etapas.revision || (new Date(i.cierre) < new Date() ? i.cierre : null)],
      ["Con respuesta oficial", i.etapas.respuesta], ["Archivada/Aprobada", i.etapas.final]
    ];
    var actual = estado(i).texto;
    return "<ol class='linea-tiempo' aria-label='Estado del proceso'>" + hitos.map(function (h) {
      var esActual = h[0] === actual, hecho = !!h[1] && !esActual;
      var fecha = h[0] === "En consulta" && h[1] ? "Del " + U.formatoFecha(h[1]) + " al " + U.formatoFecha(i.cierre) : (h[1] ? U.formatoFecha(h[1]) : "Pendiente");
      return "<li class='" + (esActual ? "es-actual" : hecho ? "es-hecho" : "") + "'" + (esActual ? " aria-current='step'" : "") + ">" +
        "<strong>" + h[0] + "</strong><span>" + (esActual ? "Etapa actual · " : hecho ? "Completada · " : "") + fecha + "</span></li>";
    }).join("") + "</ol>";
  }

  function bloqueRespuesta(i) {
    var r = i.respuesta;
    if (!r) { return ""; }
    return "<section class='respuesta-oficial' id='respuesta-oficial' tabindex='-1' aria-label='Respuesta oficial'>" +
      "<p class='sello'>" + CA.icono("check-circle") + "Respuesta Oficial de la Autoridad</p><p><strong>" + U.esc(r.autoridad) + "</strong> · " + U.formatoFecha(r.fecha) + "</p>" +
      "<h3>Decisión</h3><p>" + U.esc(r.resumen) + "</p><h3>Aportes acogidos</h3><p>" + U.esc(r.acogidos) + "</p>" +
      "<h3>Observaciones no acogidas y sustento</h3><p>" + U.esc(r.noAcogidos) + "</p>" +
      (r.documento ? "<p>Documento de respaldo: " + U.esc(r.documento) + "</p>" : "") + "</section>";
  }

  function panelResumen(i) {
    function bloque(icono, titulo, texto) {
      return "<section>" + CA.icono(icono) + "<h3>" + titulo + "</h3><p>" + U.esc(texto) + "</p></section>";
    }
    var cifras = (i.cifras || []).map(function (c) { return "<li><strong>" + U.esc(c[0]) + "</strong><span>" + U.esc(c[1]) + "</span></li>"; }).join("");
    var ctx = i.contexto ? "<dl class='contexto'><div><dt>El problema</dt><dd>" + U.esc(i.contexto.problema) + "</dd></div><div><dt>Por dónde se empieza</dt><dd>" + U.esc(i.contexto.primero) +
      "</dd></div><div><dt>Lo que no resuelve</dt><dd>" + U.esc(i.contexto.limite) + "</dd></div></dl>" : "";
    return (cifras ? "<ul class='cifras'>" + cifras + "</ul>" : "") + ctx + "<div class='ficha'>" +
      bloque("info", "¿Qué propone?", i.ficha.propone) +
      bloque("users", "¿A quién afecta?", i.ficha.afecta) +
      bloque("wallet", "¿Cuál es su impacto o costo?", i.ficha.costo) + "</div>" +
      "<button type='button' class='btn btn--secundario' data-pestana='texto'>Ver texto normativo completo</button>";
  }

  /* Nivel de evidencia según el tipo de fuente: institucional o técnica = alta; vecinal o gremial = media */
  function evidencia(fuente) {
    return /informe|evaluaci|estudio|revisi[oó]n|t[eé]cnic|defensor|ministerio|minsa|comisi[oó]n|especialista|posta|colegio|consejo|universidad|[aá]rea de|gerencia/i.test(fuente) ? "Alta" : "Media";
  }

  function panelComparativo(i) {
    var filas = [];
    function grupo(titulo, clase, icono, lista, prefijo) {
      filas.push("<tr class='comparativo__grupo comparativo__grupo--" + clase + "'><th colspan='4' scope='colgroup'>" + CA.icono(icono) + titulo + " (" + lista.length + ")</th></tr>");
      lista.forEach(function (a, k) {
        var nivel = evidencia(a.fuente);
        filas.push("<tr><th scope='row'>" + prefijo + (k + 1) + "</th><td>" + U.esc(a.texto) + "</td><td>" + U.esc(a.fuente) + "</td><td><span class='nivel nivel--" + nivel.toLowerCase() + "'>" + nivel + "</span></td></tr>");
      });
    }
    grupo("A favor", "respaldo", "check-circle", i.comparativo.respaldo, "A");
    grupo("Observaciones y riesgos", "observacion", "alert", i.comparativo.observacion, "R");
    var fuentes = i.comparativo.respaldo.concat(i.comparativo.observacion);
    return "<p class='comparativo__resumen'><strong>" + i.comparativo.respaldo.length + "</strong> argumentos a favor · <strong>" + i.comparativo.observacion.length + "</strong> riesgos · <strong>" +
      fuentes.filter(function (f, k) { return fuentes.findIndex(function (x) { return x.fuente === f.fuente; }) === k; }).length + "</strong> fuentes distintas</p>" +
      "<div class='tabla-scroll'><table class='tabla-comparativa'><thead><tr><th scope='col'>Ref.</th><th scope='col'>Planteamiento</th><th scope='col'>Fuente</th><th scope='col'>Evidencia</th></tr></thead><tbody>" + filas.join("") + "</tbody></table></div>" +
      "<p class='meta'>Evidencia: <strong>Alta</strong> = fuente institucional o técnica · <strong>Media</strong> = organización vecinal o gremial. " + CA.icono("scale") + " Redactado por un equipo editorial cívico independiente; la autoridad proponente no puede editarlo.</p>" +
      "<button type='button' class='btn btn--texto' id='btn-sesgo'>" + CA.icono("flag") + "Reportar posible sesgo editorial</button>" +
      "<form id='form-sesgo' class='formulario' novalidate hidden><div class='campo'><label for='sesgo-detalle'>¿Qué parte te parece sesgada?</label><textarea id='sesgo-detalle' rows='2' maxlength='400'></textarea><p class='error' id='sesgo-detalle-error'></p></div><button type='submit' class='btn btn--secundario'>Enviar a moderación independiente</button></form>";
  }

  function comentariosDe(id) {
    return CA.bd.datos.comentarios.filter(function (c) { return c.iniciativaId === id; });
  }

  function panelTexto(i) {
    var ap = CA.bd.aportes(i.id);
    var totales = ap.filas.map(function (f) { return f.valores[0] + f.valores[1] + f.valores[2]; });
    var maximo = Math.max.apply(null, totales);
    var intro = "<div class='guia-texto'><h3>Esto es lo que dice la norma, artículo por artículo</h3>" +
      "<p>Cada <strong>artículo</strong> es una regla concreta. Si la norma se aprueba, estas reglas son las que se aplicarían. " +
      "Lee cada una y di si la <strong>respaldas, la observas o la rechazas</strong>: así las autoridades ven en qué artículos hay acuerdo y cuáles hay que cambiar.</p>" +
      "<p class='meta'>Los argumentos y las fuentes que sustentan la norma no están aquí: están en «A favor y en contra».</p>" +
      "<button type='button' class='btn btn--secundario' data-pestana='comparativo'>Ver argumentos y fuentes</button></div>";
    return intro + "<div class='acordeon'>" + i.articulos.map(function (a, k) {
      var valores = ap.filas[k].valores, n = totales[k], p = porcentajes(valores);
      var abierto = !!abierta.articulos[a.n];
      var resumen = a.texto.length > 95 ? a.texto.slice(0, 92).replace(/\s+\S*$/, "") + "…" : a.texto;
      var lider = n === maximo && maximo > 0 && i.articulos.length > 1;
      return "<section class='acordeon__item'><h3><button type='button' class='acordeon__titulo' data-articulo='" + a.n + "' aria-expanded='" + abierto + "' aria-controls='art-" + a.n + "'>" +
        "<span class='acordeon__texto'><span class='acordeon__nombre'>Artículo " + a.n + ". " + U.esc(a.titulo) + (lider ? " <span class='etiqueta etiqueta--externa'>Más debatido</span>" : "") + "</span>" +
        "<span class='acordeon__resumen'>" + U.esc(resumen) + "</span></span>" +
        "<span class='acordeon__meta'>" + U.numero(n) + " comentarios" + (n ? "<span class='acordeon__barra'>" + barra(p) + "</span>" : "") + "</span>" + CA.icono("chevron") + "</button></h3>" +
        "<div class='acordeon__cuerpo' id='art-" + a.n + "'" + (abierto ? "" : " hidden") + "><p class='articulo__texto'>" + U.esc(CA.articuloExtenso(i, a).breve) + "</p>" +
        "<p><a class='enlace-flecha' href='#/iniciativas/" + U.esc(i.id) + "/articulo/" + a.n + "'>Leer artículo " + a.n + " completo " + CA.icono("arrow-right") + "</a></p>" +
        (n ? "<p class='meta'>Lo que opinan quienes comentaron este artículo:</p>" + barraPosturas(valores) : "<p class='meta'>Aún nadie opinó sobre este artículo. Sé la primera persona.</p>") +
        "<button type='button' class='btn btn--principal' data-comentar='" + a.n + "'>Opinar sobre este artículo</button></div></section>";
    }).join("") + "</div>";
  }

  /* Respuestas a un comentario y formulario para responder */
  function respuestasHtml(c, u) {
    var html = "", lista = c.respuestas || [];
    if (lista.length) {
      html += "<ul class='respuestas' aria-label='Respuestas a " + U.esc(c.alias) + "'>" + lista.map(function (r) {
        var perfil = U.perfilDe(r.autor), mia = u && r.autor === u.seudonimo;
        return "<li>" + U.avatar(perfil && perfil.foto, "avatar--chico") + "<div><p class='comentario__cabecera'><strong>" + U.esc(r.alias) + "</strong><span class='meta'>" + (r.para ? "Responde a " + U.esc(r.para) + " · " : "") + (r.distrito ? "Vecino de " + U.esc(r.distrito) + " · " : "") + U.formatoFecha(r.fecha) + "</span>" + (mia ? "<button type='button' class='comentario__borrar' data-eliminar-respuesta='" + c.id + "|" + r.id + "' aria-label='Eliminar mi respuesta' title='Eliminar mi respuesta'>" + CA.icono("trash") + "</button>" : "") + "</p><p>" + U.esc(r.texto) + "</p>" + fotosHtml(r.fotos, r.alias) +
          "</div></li>";
      }).join("") + "</ul>";
    }
    if (abierta.respondiendo === c.id) {
      html += "<form class='respuesta__form' data-form-respuesta='" + c.id + "' novalidate><label class='solo-lector' for='resp-texto'>Tu respuesta a " + U.esc(c.alias) + "</label>" +
        "<textarea id='resp-texto' rows='2' maxlength='300' placeholder='Responde con respeto y argumentos (10 a 300 caracteres)'></textarea><p class='error' id='resp-texto-error'></p>" +
        U.zonaSoltar("resp-foto", "Responder con una foto", "Arrástrala aquí o haz clic (opcional)", "accept='image/jpeg,image/png,image/webp'") + "<p class='error' id='resp-foto-error'></p><div class='adjuntos' id='resp-adjunto'></div>" +
        "<button type='submit' class='btn btn--principal'>Publicar respuesta</button> <button type='button' class='btn btn--texto' data-cancelar-respuesta>Cancelar</button></form>";
    }
    return html;
  }

  function panelDebate(i) {
    var u = CA.sesion.usuario();
    var orden = abierta.orden || "utiles", filtro = abierta.filtro || "Todos";
    var lista = comentariosDe(i.id).filter(function (c) { return filtro === "Todos" || (filtro === "Otros distritos" ? !!c.externo : c.postura === filtro && !c.externo); })
      .sort(function (a, b) { return orden === "utiles" ? (b.utiles.length - (b.noUtiles || []).length) - (a.utiles.length - (a.noUtiles || []).length) : new Date(b.fecha) - new Date(a.fecha); });
    var porque = abierta.porque && u && enConsulta(i) ? abierta.porque : null;
    var abierto = !!porque || typeof abierta.articulo === "number";
    var banner = porque ? "<section class='tarjeta porque' aria-labelledby='titulo-porque'><h3 id='titulo-porque'>¿Por qué elegiste «" + porque + "»?</h3>" +
      "<p>Cuéntalo en pocas palabras: así otros vecinos pueden leer tu razón y debatirla contigo. Elige el artículo que más pesó en tu decisión o «General».</p>" +
      "<button type='button' class='btn btn--texto' data-omitir-porque>Ahora no</button></section>" : "";
    var externo = enConsulta(i) && u && !puedeParticipar(i, u);
    var avisoExterno = externo ? "<p class='nota nota--vecinos'>" + CA.icono("map-pin") + "<span>Esta ordenanza es de <strong>" + U.esc(i.distrito) + "</strong>: solo sus vecinos dan postura y cuentan en los resultados. Desde " + (u.distrito ? U.esc(u.distrito) : "otro distrito") + " puedes dejar una <strong>observación</strong>, que se muestra aparte y no suma a los votos.</span></p>" : "";
    var formulario = banner + (enConsulta(i) ? avisoExterno : "") + (enConsulta(i) ? (abierto ? "" : "<button type='button' class='compositor compositor--debate' id='btn-abrir-aporte' aria-expanded='false' aria-controls='form-comentario'><span class='avatar'>" + CA.icono("plus") + "</span>" + (externo ? "Deja una observación…" : "Escribe tu aporte…") + "</button>") +
      "<form id='form-comentario' class='formulario formulario--compacto' novalidate" + (abierto ? "" : " hidden") + "><div class='campos-dos'>" +
      "<div class='campo'><label for='com-articulo'>Artículo</label><select id='com-articulo'><option value=''>Selecciona</option><option value='G'" + (abierta.articulo === 0 ? " selected" : "") + ">General (toda la iniciativa)</option>" +
      i.articulos.map(function (a) { return "<option value='" + a.n + "'" + (abierta.articulo === a.n ? " selected" : "") + ">Artículo " + a.n + ". " + U.esc(a.titulo) + "</option>"; }).join("") +
      "</select><p class='error' id='com-articulo-error'></p></div>" +
      (externo ? "" : "<div class='campo'><label for='com-postura'>Postura</label><select id='com-postura'><option value=''>Selecciona</option>" +
      POSTURAS.map(function (p) { return "<option" + (porque === p ? " selected" : "") + ">" + p + "</option>"; }).join("") + "</select><p class='error' id='com-postura-error'></p></div>") + "</div>" +
      "<div class='campo'><label for='com-texto'>" + (porque ? "¿Por qué elegiste esa postura?" : "Tu aporte") + "</label><textarea id='com-texto' rows='2' maxlength='600' aria-describedby='com-contador' placeholder='Explica tu razón en pocas palabras (mínimo 20 caracteres)'></textarea>" +
      "<p class='ayuda' id='com-contador'>0 / 600</p><p class='error' id='com-texto-error'></p></div>" +
      "<div class='campo'>" + U.zonaSoltar("com-fotos", "Arrastra tus fotos aquí", "o haz clic para elegirlas · hasta 2, JPG, PNG o WebP. No subas rostros de menores ni placas.", "accept='image/jpeg,image/png,image/webp' multiple") + "<p class='error' id='com-fotos-error'></p><div class='adjuntos' id='com-adjuntos'>" + miniAdjuntos() + "</div></div>" +
      "<label class='opcion opcion--chica'><input type='checkbox' id='com-nombre'> Mostrar mi nombre real" + (u ? " (si no, se usa «" + U.esc(u.alias) + "»)" : "") + "</label>" +
      "<p class='mensaje-formulario' id='com-mensaje' role='alert'></p><div class='grupo-botones'><button type='submit' class='btn btn--principal' id='btn-publicar'>" + (externo ? "Publicar observación" : "Publicar") + "</button>" + (abierto && !porque ? "<button type='button' class='btn btn--texto' data-cerrar-aporte>Cancelar</button>" : "") + "</div></form>" :
      "<p class='nota'>La consulta está cerrada: ya no se reciben aportes.</p>");
    var totalAportes = CA.bd.aportes(i.id).aportes;
    return formulario + "<p class='conteo'>Mostrando " + lista.length + " de " + U.numero(Math.max(totalAportes, lista.length)) + " comentarios (los más útiles o recientes).</p><div class='barra-orden'><div class='chips' role='group' aria-label='Filtrar por postura'>" +
      ["Todos"].concat(POSTURAS, i.distrito ? ["Otros distritos"] : []).map(function (p) { return "<button type='button' class='chip' data-filtro-com='" + p + "' aria-pressed='" + (p === filtro) + "'>" + p + "</button>"; }).join("") +
      "</div><div class='campo campo--linea'><label for='com-orden'>Ordenar</label><select id='com-orden'><option value='utiles'" + (orden === "utiles" ? " selected" : "") + ">Más útiles</option><option value='recientes'" + (orden === "recientes" ? " selected" : "") + ">Más recientes</option></select></div></div>" +
      "<ul class='comentarios'>" + (lista.length ? lista.map(function (c) {
        var mio = u && c.autor === u.seudonimo, marcado = u && c.utiles.indexOf(u.seudonimo) !== -1;
        var perfil = U.perfilDe(c.autor) || (c.resumen ? { ocupacion: c.resumen } : null);
        var rol = perfil ? (perfil.ocupacion || "") : "";
        var quien = [rol, c.distrito ? "Vecino de " + c.distrito : ""].filter(Boolean).join(" · ");
        return "<li>" + U.avatar(perfil && perfil.foto) + "<div><p class='comentario__cabecera'><strong>" + U.esc(c.alias) + "</strong><span class='etiqueta " + (c.externo ? "etiqueta--externa" : "etiqueta--p" + POSTURAS.indexOf(c.postura)) + "'>" + (c.externo ? "Observación · otro distrito" : U.esc(c.postura)) + "</span><span class='meta'>" + (c.articulo ? "Artículo " + c.articulo : "General") + " · " + U.formatoFecha(c.fecha) + "</span>" +
          (mio ? "<button type='button' class='comentario__borrar' data-eliminar-comentario='" + c.id + "' aria-label='Eliminar mi comentario' title='Eliminar mi comentario'>" + CA.icono("trash") + "</button>" : "") + "</p>" +
          (quien ? "<p class='comentario__perfil'>" + U.esc(quien) + "</p>" : "") + (perfil && perfil.resumen ? "<p class='comentario__perfil comentario__perfil--resumen'>" + U.esc(perfil.resumen) + "</p>" : "") + "<p>" + U.esc(c.texto) + "</p>" + fotosHtml(c.fotos, c.alias) +
          "<div class='comentario__acciones'><button type='button' class='chip' data-util='" + c.id + "' aria-pressed='" + !!marcado + "'" + (mio ? " disabled" : "") + ">" + CA.icono("thumb-up") + "Útil · " + c.utiles.length + "</button>" +
          "<button type='button' class='chip' data-no-util='" + c.id + "' aria-pressed='" + !!(u && (c.noUtiles || []).indexOf(u.seudonimo) !== -1) + "'" + (mio ? " disabled" : "") + ">" + CA.icono("thumb-down") + "No útil · " + (c.noUtiles || []).length + "</button>" +
          "<button type='button' class='chip' data-responder='" + c.id + "' aria-expanded='" + (abierta.respondiendo === c.id) + "'>" + CA.icono("message") + "Responder" + ((c.respuestas || []).length ? " · " + c.respuestas.length : "") + "</button>" +
          "</div>" + respuestasHtml(c, u) + "</div></li>";
      }).join("") : "<li class='nota'>Aún no hay aportes con este filtro.</li>") + "</ul>";
  }

  function panelResultados(i) {
    var d = CA.bd.desglose(i.id), p = porcentajes(d.general.total);
    var filas = d.visibles.map(function (f) {
      var q = porcentajes(f.valores);
      return "<tr><th scope='row'>" + U.esc(f.distrito) + "</th><td>" + f.n + "</td><td>" + q[0] + " %</td><td>" + q[1] + " %</td><td>" + q[2] + " %</td></tr>";
    }).join("");
    if (d.reservada.distritos) {
      filas += "<tr class='reservada'><th scope='row'>Otros distritos / Muestra reservada</th><td>" + d.reservada.total + "</td><td colspan='3'>Muestra reservada para proteger el anonimato</td></tr>";
    }
    return "<div class='kpis'><div><strong>" + U.numero(d.general.participantes) + "</strong><span>Participantes verificados</span></div>" +
      POSTURAS.map(function (n, k) { return "<div><strong>" + p[k] + " %</strong><span>" + n + " (" + d.general.total[k] + ")</span></div>"; }).join("") + "</div>" +
      barraPosturas(d.general.total) +
      "<div class='tabla-desliza'><table><caption>Desglose por distrito (se detalla solo desde " + CA.config.minimoAnonimato + " participantes)</caption>" +
      "<thead><tr><th scope='col'>Distrito</th><th scope='col'>Participantes</th><th scope='col'>Respaldo</th><th scope='col'>Observo</th><th scope='col'>Rechazo</th></tr></thead><tbody>" + filas + "</tbody></table></div>";
  }

  function bloquePostura(i) {
    if (!enConsulta(i)) { return "<p class='nota'>La consulta está cerrada: las posturas ya no se pueden modificar.</p>"; }
    var u = CA.sesion.usuario();
    if (u && !puedeParticipar(i, u)) { return "<div class='postura'><h3>Tu postura</h3>" + avisoVecinos(i, u, "dar su postura") + "</div>"; }
    var mia = u && CA.bd.datos.posturas.filter(function (p) { return p.iniciativaId === i.id && p.seudonimo === u.seudonimo; })[0];
    return "<form id='form-postura' class='postura' novalidate><fieldset><legend>Tu postura</legend><div class='postura__opciones'>" +
      POSTURAS.map(function (p, k) {
        return "<label class='postura__opcion postura__opcion--" + k + "'><input type='radio' name='postura' value='" + p + "'" + (mia && mia.postura === p ? " checked" : "") + "><span>" + ICONOS[p] + p + "</span></label>";
      }).join("") + "</div></fieldset><p class='ayuda'>Es una opinión ciudadana <strong>no vinculante</strong>. Se registra de forma seudónima y puedes cambiarla hasta el cierre.</p>" +
      "<p class='resultado' id='postura-estado' role='status'>" + (mia ? "Tu postura vigente: " + mia.postura + "." : "") + "</p>" +
      "<button type='submit' class='btn btn--principal btn--bloque'>Confirmar postura</button></form>";
  }

  var PESTANAS = [["resumen", "Resumen claro"], ["comparativo", "A favor y en contra"], ["texto", "Texto"], ["debate", "Debate"], ["resultados", "Resultados"], ["antecedentes", "Antecedentes"]];

  function panelAntecedentes(i) {
    var a = CA.bd.autoridad(i.autoridad);
    return "<dl class='datos'><dt>Expediente</dt><dd>" + i.id + "</dd><dt>Presentada</dt><dd>" + U.formatoFecha(i.etapas.publicada) + "</dd><dt>Proponente</dt><dd>" + U.esc(a.nombre) + " · " + U.esc(a.cargo) + " · " + U.esc(a.jurisdiccion) + (a.comision ? " · " + U.esc(a.comision) : "") + "</dd></dl>";
  }

  function detalle(id, pestana) {
    var i = CA.bd.iniciativa(id);
    if (!i) { return false; }
    if (!abierta || abierta.id !== id) { abierta = { id: id, pestana: "resumen", articulos: {} }; }
    if (pestana) { abierta.pestana = pestana; }
    var a = CA.bd.autoridad(i.autoridad), u = CA.sesion.usuario(), e = estado(i);
    var siguiendo = u && u.siguiendo.indexOf(id) !== -1;
    var paneles = { resumen: panelResumen, comparativo: panelComparativo, texto: panelTexto, debate: panelDebate, resultados: panelResultados, antecedentes: panelAntecedentes };
    $("#contenido-detalle").html(
      foto(i, "detalle__foto") + creditoFoto(i) + "<div class='detalle'>" +
      "<header class='detalle__cabecera'><div class='etiquetas'><span class='etiqueta etiqueta--" + e.clase + "'>" + e.texto + "</span><span class='etiqueta'>" + CA.icono("map-pin") + U.esc(ambito(i)) + "</span><span class='etiqueta'>" + CA.icono("clock") + textoCierre(i) + "</span></div>" +
      "<h2 id='titulo-detalle'>" + U.esc(i.titulo) + "</h2><p class='meta'>" + i.id + " · " + U.esc(a.nombre) + " · " + U.esc(a.cargo) + "</p></header>" +
      "<aside class='detalle__lado'>" + bloquePostura(i) + lineaTiempo(i) +
      "<div class='detalle__acciones'><button type='button' class='btn btn--secundario' id='btn-pdf'>" + CA.icono("download") + "Descargar PDF completo <span id='peso-pdf'></span></button>" +
      "<button type='button' class='btn btn--texto' id='btn-seguir' aria-pressed='" + !!siguiendo + "'>" + CA.icono(siguiendo ? "check" : "bookmark") + (siguiendo ? "Siguiendo" : "Seguir iniciativa") + "</button>" +
      "<button type='button' class='btn btn--texto' id='btn-copiar'>" + CA.icono("link") + "Copiar enlace</button><p class='mensaje-formulario' id='pdf-mensaje' role='alert'></p></div></aside>" +
      "<div class='detalle__contenido'>" + bloqueRespuesta(i) +
      "<div class='pestanas' role='tablist' aria-label='Contenido de la iniciativa'>" + PESTANAS.map(function (p) {
        var sel = p[0] === abierta.pestana;
        return "<button type='button' role='tab' id='tab-d-" + p[0] + "' data-pestana='" + p[0] + "' aria-selected='" + sel + "' aria-controls='panel-detalle'>" + p[1] + "</button>";
      }).join("") + "</div><div id='panel-detalle' role='tabpanel' aria-labelledby='tab-d-" + abierta.pestana + "'>" + paneles[abierta.pestana](i) + "</div></div></div>");
    U.abrirModal("modal-detalle");
    pesoPdf(i);
    return true;
  }

  /* HU-021: se prepara el PDF y se informa su peso antes de descargar */
  function consultarPdf(i) {
    if (/no-disponible/.test(i.pdf || "")) { return Promise.reject(new Error("no disponible")); }
    return CA.pdf.crear(i);
  }

  function pesoPdf(i) {
    consultarPdf(i).then(function (b) {
      $("#peso-pdf").text("(" + (b.size / 1048576).toFixed(2).replace(".", ",") + " MB)");
    }).catch(function () { $("#peso-pdf").text("(no disponible)"); });
  }

  function descargarPdf(id) {
    var i = CA.bd.iniciativa(typeof id === "string" ? id : abierta.id);
    $("#pdf-mensaje").text("");
    consultarPdf(i).then(function (b) {
      var url = URL.createObjectURL(b), a = document.createElement("a");
      a.href = url; a.download = i.id + ".pdf";
      document.body.appendChild(a); a.click(); a.remove();
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      U.aviso("Descarga iniciada: " + i.id + ".pdf");
    }).catch(function () {
      $("#pdf-mensaje").html("El documento no está disponible en este momento. <button type='button' class='enlace' id='btn-reintentar'>Reintentar</button> o vuelve más tarde.");
    });
  }

  /* ---------- Página de un artículo completo ---------- */
  function paginaArticulo(id, n) {
    var i = CA.bd.iniciativa(id);
    var a = i && i.articulos.filter(function (x) { return x.n === Number(n); })[0];
    if (!a) { return false; }
    var x = CA.articuloExtenso(i, a), aut = CA.autoridadDelAmbito(i), k = i.articulos.indexOf(a);
    var v = CA.bd.aportes(id).filas[k].valores, total = v[0] + v[1] + v[2];
    var base = "#/iniciativas/" + id + "/articulo/";
    function paso(art, texto, clase) { return art ? "<a class='articulo-nav__paso " + clase + "' href='" + U.esc(base) + art.n + "'><span>" + texto + "</span><strong>Artículo " + art.n + ". " + U.esc(art.titulo) + "</strong></a>" : "<span></span>"; }
    function lista(titulo, items) { return "<h2>" + titulo + "</h2><ul>" + items.map(function (t) { return "<li>" + U.esc(t) + "</li>"; }).join("") + "</ul>"; }
    $("#contenido-articulo").html(
      "<nav class='migas' aria-label='Ruta'><a href='#/iniciativas'>Iniciativas</a> › <a href='#/iniciativas/" + U.esc(id) + "'>" + U.esc(i.id) + "</a> › <span aria-current='page'>Artículo " + a.n + "</span></nav>" +
      "<header class='articulo-portada'><img src='" + U.urlSegura(i.imagen) + "' alt='" + U.esc(i.imagenAlt || "") + "'><div class='articulo-portada__texto'><p>" + U.esc(i.titulo) + "</p><h1 id='titulo-articulo'>Artículo " + a.n + ". " + U.esc(a.titulo) + "</h1><p>" + CA.icono("map-pin") + U.esc(ambito(i)) + " · " + U.esc(i.tema) + "</p></div></header>" +
      "<div class='articulo-columnas'><div class='articulo-cuerpo'>" +
      "<section class='articulo-simple'><h2>En palabras simples</h2><p>" + U.esc(x.simple) + "</p></section>" +
      "<h2>Texto completo del artículo</h2><ol class='articulo-incisos'>" + x.incisos.map(function (t, m) { return "<li" + (m === 0 ? " class='articulo-incisos__base'" : "") + "><span>" + a.n + "." + (m + 1) + "</span><p>" + U.esc(t) + "</p></li>"; }).join("") + "</ol>" +
      "<p class='meta'>El numeral " + a.n + ".1 es el texto de la consulta; los demás lo desarrollan con fines explicativos.</p>" +
      "<h2>Cómo se aplica</h2>" + x.aplicacion.map(function (t) { return "<p class='articulo-parrafo'>" + U.esc(t) + "</p>"; }).join("") +
      lista("Cómo se verifica su cumplimiento", x.verificacion) +
      lista("Qué cambia en la práctica", x.cambia) +
      "<h2>Argumentos sobre la iniciativa</h2><div class='articulo-argumentos'><div><h3>A favor</h3><ul>" + i.comparativo.respaldo.map(function (c) { return "<li>" + U.esc(c.texto) + "<small>Fuente: " + U.esc(c.fuente) + "</small></li>"; }).join("") + "</ul></div>" +
      "<div><h3>Observaciones y riesgos</h3><ul>" + i.comparativo.observacion.map(function (c) { return "<li>" + U.esc(c.texto) + "<small>Fuente: " + U.esc(c.fuente) + "</small></li>"; }).join("") + "</ul></div></div>" +
      lista("Preguntas para formar tu opinión", x.preguntas) +
      "</div><aside class='articulo-lateral'><section class='tarjeta'><h2>" + U.esc(aut.cargo) + "</h2><div class='articulo-autoridad'>" + U.avatar(aut.foto, "avatar--grande") + "<p><strong>" + U.esc(aut.nombre) + "</strong><br><span class='meta'>" + U.esc(aut.detalle) + "</span></p></div>" +
      (i.distrito ? "<p><a href='#/distritos/" + CA.distritos.slug(i.distrito) + "'>Ver ficha de " + U.esc(i.distrito) + "</a></p>" : "") + "</section>" +
      "<section class='tarjeta'><h2>Cómo se opina sobre este artículo</h2>" + (total ? "<p><strong>" + U.numero(total) + "</strong> comentarios</p>" + barraPosturas(v) : "<p class='meta'>Aún nadie opinó sobre este artículo.</p>") +
      "<button type='button' class='btn btn--principal btn--bloque' data-opinar-articulo='" + a.n + "' data-iniciativa='" + id + "'>Opinar sobre este artículo</button>" +
      "<button type='button' class='btn btn--secundario btn--bloque' data-pdf-articulo='" + id + "'>" + CA.icono("download") + "Descargar PDF completo</button><p class='mensaje-formulario' id='pdf-mensaje' role='alert'></p></section></aside></div>" +
      "<nav class='articulo-nav' aria-label='Otros artículos'>" + paso(i.articulos[k - 1], "← Anterior", "") + paso(i.articulos[k + 1], "Siguiente →", "articulo-nav__paso--sig") + "</nav>");
    return true;
  }

  /* ---------- Fotos adjuntas en el debate ---------- */
  var adjuntos = [], adjuntoRespuesta = "";
  function miniAdjuntos() {
    return adjuntos.map(function (f, k) { return "<figure><img src='" + U.urlSegura(f) + "' alt='Foto adjunta " + (k + 1) + "'><button type='button' class='btn btn--texto btn--peligro' data-quitar-adjunto='" + k + "'>" + CA.icono("x") + "Quitar</button></figure>"; }).join("");
  }
  function fotosHtml(lista, alias) {
    if (!lista || !lista.length) { return ""; }
    return "<div class='comentario__fotos'>" + lista.map(function (f, k) { return "<button type='button' data-ampliar aria-label='Ampliar foto " + (k + 1) + " de " + U.esc(alias) + "'><img src='" + U.urlSegura(f) + "' alt='Foto " + (k + 1) + " aportada por " + U.esc(alias) + "' loading='lazy'></button>"; }).join("") + "</div>";
  }
  function leerFotos(archivos, idError, maximo, hay) {
    U.marcarError(idError, "");
    var lista = Array.prototype.slice.call(archivos || []);
    if (hay + lista.length > maximo) { U.marcarError(idError, "Puedes adjuntar hasta " + maximo + (maximo === 1 ? " foto." : " fotos.")); lista = lista.slice(0, Math.max(0, maximo - hay)); }
    return Promise.all(lista.map(function (f) {
      if (["image/jpeg", "image/png", "image/webp"].indexOf(f.type) === -1) { U.marcarError(idError, "Solo se aceptan imágenes JPG, PNG o WebP."); return null; }
      if (f.size > CA.config.maximoMB * 1048576) { U.marcarError(idError, "Cada foto puede pesar hasta " + CA.config.maximoMB + " MB."); return null; }
      return U.reducirImagen(f, 900).catch(function () { U.marcarError(idError, "No se pudo leer la imagen."); return null; });
    })).then(function (r) { return r.filter(Boolean); });
  }

  /* HU-025: una sola postura vigente por persona e iniciativa */
  function confirmarPostura(e) {
    if (e) { e.preventDefault(); }
    var valor = $("input[name='postura']:checked").val(), id = abierta.id;
    if (!valor) { $("#postura-estado").text("Elige Respaldo, Observo o Rechazo antes de confirmar."); return; }
    if (!CA.sesion.exigirConsentimiento(function () { detalle(id); $("input[name='postura'][value='" + valor + "']").prop("checked", true); confirmarPostura(); })) { return; }
    var u = CA.sesion.usuario();
    if (!puedeParticipar(CA.bd.iniciativa(id), u)) { U.aviso("Solo los vecinos de " + CA.bd.iniciativa(id).distrito + " pueden dar su postura en esta ordenanza.", "error"); return; }
    var previa = CA.bd.datos.posturas.filter(function (p) { return p.iniciativaId === id && p.seudonimo === u.seudonimo; })[0];
    var cambio = !previa || previa.postura !== valor;
    if (previa) { previa.postura = valor; }
    else { CA.bd.datos.posturas.push({ iniciativaId: id, seudonimo: u.seudonimo, postura: valor, distrito: u.distrito || "Sin distrito" }); }
    CA.bd.guardar();
    if (cambio) { abierta.porque = valor; detalle(id, "debate"); } else { detalle(id); }
    pintar();
    U.aviso(previa ? "Tu postura cambió a «" + valor + "». No se contó dos veces." : "Postura «" + valor + "» registrada de forma anónima.");
    if (cambio) { window.setTimeout(function () { $("#com-texto").trigger("focus"); }, 80); }
  }

  /* HU-026, HU-029, HU-030: comentario fundamentado y moderado */
  function publicarComentario(e) {
    e.preventDefault();
    var id = abierta.id;
    U.limpiarErrores($("#form-comentario"));
    var valorArticulo = $("#com-articulo").val(), articulo = valorArticulo === "G" ? 0 : Number(valorArticulo), postura = $("#com-postura").val(), texto = $.trim($("#com-texto").val());
    var uActual = CA.sesion.usuario(), externo = !!uActual && !puedeParticipar(CA.bd.iniciativa(id), uActual);
    if (externo) { postura = "Observación de otro distrito"; }
    var ok = [
      U.marcarError("com-articulo", valorArticulo ? "" : "Selecciona el artículo que comentas o «General»."),
      externo ? true : U.marcarError("com-postura", postura ? "" : "Etiqueta tu aporte con una postura."),
      U.marcarError("com-texto", texto.length >= 20 ? (texto.length <= 600 ? "" : "El máximo es 600 caracteres.") : "Fundamenta tu aporte con al menos 20 caracteres.")
    ].every(Boolean);
    if (!ok) { return; }
    var borrador = { articulo: articulo, postura: postura, texto: texto, nombre: $("#com-nombre").prop("checked") };
    if (!CA.sesion.exigirConsentimiento(function () {
      abierta.articulo = borrador.articulo; detalle(id, "debate");
      $("#com-postura").val(borrador.postura); $("#com-texto").val(borrador.texto).trigger("input"); $("#com-nombre").prop("checked", borrador.nombre);
    })) { return; }
    var u = CA.sesion.usuario();
    var mios = comentariosDe(id).filter(function (c) { return c.autor === u.seudonimo; }).map(function (c) { return c.texto; });
    var problema = CA.moderador.revisar(texto, mios);
    if (problema) {
      CA.bd.datos.auditoria.push({ fecha: new Date().toISOString(), iniciativaId: id, motivo: problema.motivo });   // sin el texto
      CA.bd.guardar();
      $("#com-mensaje").text(problema.mensaje);
      if (problema.espera) { temporizador(problema.espera); }
      return;
    }
    CA.moderador.registrarEnvio();
    CA.bd.datos.comentarios.push({ id: U.identificador("c"), iniciativaId: id, articulo: articulo, postura: postura, alias: borrador.nombre ? u.nombre : u.alias, autor: u.seudonimo, fecha: new Date().toISOString(), utiles: [], texto: texto, distrito: u.distrito || "", externo: externo, fotos: adjuntos.slice() });
    adjuntos = [];
    CA.bd.guardar();
    abierta.articulo = undefined; abierta.orden = "recientes"; abierta.filtro = "Todos"; abierta.porque = null;
    detalle(id, "debate");
    U.aviso(externo ? "Observación publicada. Se muestra aparte y no suma a los votos del distrito." : articulo ? "Aporte publicado en el Artículo " + articulo + "." : "Aporte publicado en el debate general.");
  }

  function temporizador(segundos) {
    window.clearInterval(reloj);
    var restan = segundos;
    function pinta() {
      if (restan <= 0) { window.clearInterval(reloj); $("#btn-publicar").prop("disabled", false).text("Publicar aporte"); $("#com-mensaje").text("Ya puedes volver a publicar."); return; }
      $("#btn-publicar").prop("disabled", true).text("Espera " + restan + " s");
      restan--;
    }
    pinta();
    reloj = window.setInterval(pinta, 1000);
  }

  function iniciarModulo() {
    U.cascada("filtro-departamento", "filtro-provincia", "filtro-distrito", ["Región", "Provincia", "Distrito"]);
    $("#filtro-departamento, #filtro-provincia, #filtro-distrito").on("change", pintar);
    $("#orden-iniciativas").on("change", pintar);
    $("#buscar-texto").on("input", sugerir).on("keydown", function (e) { if (e.key === "Escape") { cerrarSugerencias(); } });
    $("#form-buscar").on("submit", function (e) {
      e.preventDefault();
      filtros.texto = $.trim($("#buscar-texto").val());
      if (filtros.texto) { $("#orden-iniciativas").val("relevancia"); }
      cerrarSugerencias();
      pintar();
    });
    $("#sugerencias").on("click", "[data-sugerencia]", function () {
      cerrarSugerencias();
      window.location.hash = "#/iniciativas/" + $(this).data("sugerencia");
    });
    $(document).on("click", function (e) { if (!$(e.target).closest("#form-buscar").length) { cerrarSugerencias(); } });
    $("#chips-tema").on("click", "[data-tema-todos]", function () {
      filtros.temas = [];
      pintar();
      $("#chips-tema [data-tema-todos]").trigger("focus");
    });
    $("#chips-tema").on("click", "[data-tema]", function () {
      var t = $(this).data("tema"), k = filtros.temas.indexOf(t);
      if (k === -1) { filtros.temas.push(t); } else { filtros.temas.splice(k, 1); }
      pintar();
      $("#chips-tema [data-tema='" + t + "']").trigger("focus");
    });
    $("#filtros-activos").on("click", "[data-quitar]", function () {
      var tipo = $(this).data("quitar");
      if (tipo === "texto") { filtros.texto = ""; $("#buscar-texto").val(""); }
      if (tipo === "geo") { $("#filtro-departamento").val("").trigger("change"); return; }
      if (tipo === "tema") { filtros.temas.splice(filtros.temas.indexOf($(this).data("valor")), 1); }
      pintar();
    });
    $("#btn-limpiar-filtros").on("click", limpiar);
    $("#btn-mi-distrito").on("click", function () {
      var u = CA.sesion.usuario();
      if (!u) { CA.sesion.exigirCiudadano(); return; }
      if (!u.distrito) { U.aviso("Primero registra tu distrito en Mi panel › Preferencias.", "info"); return; }
      U.fijarUbicacion("filtro-departamento", "filtro-provincia", "filtro-distrito", u);
      pintar();
    });

    var $d = $("#modal-detalle");
    $d.on("click", "[data-pestana]", function () { var p = $(this).data("pestana"); detalle(abierta.id, p); $("#tab-d-" + p).trigger("focus"); });
    $d.on("click", "[data-articulo]", function () {
      var n = $(this).data("articulo"), abrir = $(this).attr("aria-expanded") !== "true";
      abierta.articulos[n] = abrir;
      $(this).attr("aria-expanded", String(abrir));
      $("#art-" + n).prop("hidden", !abrir);
    });
    $d.on("click", "[data-comentar]", function () { abierta.articulo = Number($(this).data("comentar")); detalle(abierta.id, "debate"); $("#com-postura").trigger("focus"); });
    $d.on("submit", "#form-postura", confirmarPostura);
    $d.on("click", "[data-omitir-porque]", function () { abierta.porque = null; detalle(abierta.id, "debate"); });
    $d.on("submit", "#form-comentario", publicarComentario);
    $d.on("input", "#com-texto", function () { $("#com-contador").text(this.value.length + " / 600"); });
    $d.on("click", "#btn-abrir-aporte", function () { $(this).prop("hidden", true).attr("aria-expanded", "true"); $("#form-comentario").prop("hidden", false); $("#com-articulo").trigger("focus"); });
    $d.on("click", "[data-cerrar-aporte]", function () { abierta.articulo = undefined; detalle(abierta.id, "debate"); });
    $d.on("click", "[data-filtro-com]", function () { abierta.filtro = $(this).data("filtro-com"); detalle(abierta.id); });
    $d.on("change", "#com-orden", function () { abierta.orden = this.value; detalle(abierta.id); });
    $d.on("click", "[data-util]", function () {
      if (!CA.sesion.exigirCiudadano()) { return; }
      var cid = $(this).data("util"), u = CA.sesion.usuario();
      var c = CA.bd.datos.comentarios.filter(function (x) { return x.id === cid; })[0];
      var k = c.utiles.indexOf(u.seudonimo);
      if (k === -1) { c.utiles.push(u.seudonimo); var q = (c.noUtiles || []).indexOf(u.seudonimo); if (q !== -1) { c.noUtiles.splice(q, 1); } } else { c.utiles.splice(k, 1); }
      CA.bd.guardar();
      detalle(abierta.id);
    });
    $d.on("click", "[data-no-util]", function () {
      if (!CA.sesion.exigirCiudadano()) { return; }
      var cid = $(this).data("no-util"), u = CA.sesion.usuario();
      var c = CA.bd.datos.comentarios.filter(function (x) { return x.id === cid; })[0];
      c.noUtiles = c.noUtiles || [];
      var k = c.noUtiles.indexOf(u.seudonimo);
      if (k === -1) { c.noUtiles.push(u.seudonimo); var j = c.utiles.indexOf(u.seudonimo); if (j !== -1) { c.utiles.splice(j, 1); } }
      else { c.noUtiles.splice(k, 1); }
      CA.bd.guardar();
      detalle(abierta.id);
    });
    $d.on("click", "[data-responder]", function () {
      if (!CA.sesion.exigirCiudadano()) { return; }
      var cid = $(this).data("responder");
      abierta.respondiendo = abierta.respondiendo === cid ? null : cid;
      detalle(abierta.id, "debate");
      if (abierta.respondiendo) { $("#resp-texto").trigger("focus"); }
    });
    $d.on("click", "[data-cancelar-respuesta]", function () { abierta.respondiendo = null; detalle(abierta.id, "debate"); });
    $d.on("submit", "[data-form-respuesta]", function (e) {
      e.preventDefault();
      var cid = $(this).data("form-respuesta"), texto = $.trim($("#resp-texto").val());
      var c = CA.bd.datos.comentarios.filter(function (x) { return x.id === cid; })[0];
      if (!U.marcarError("resp-texto", texto.length >= 10 ? (texto.length <= 300 ? "" : "El máximo es 300 caracteres.") : "Escribe al menos 10 caracteres.")) { return; }
      if (CA.moderador.esOfensivo(texto)) { $("#resp-texto-error").text("Revisa el texto: contiene expresiones ofensivas."); return; }
      if (CA.moderador.sinSentido(texto)) { $("#resp-texto-error").text("Revisa el texto: hay letras repetidas o palabras sin espacios."); return; }
      if (!CA.sesion.exigirConsentimiento(function () { detalle(abierta.id, "debate"); })) { return; }
      var u = CA.sesion.usuario();
      c.respuestas = c.respuestas || [];
      c.respuestas.push({ id: U.identificador("r"), autor: u.seudonimo, alias: u.alias, fecha: new Date().toISOString(), texto: texto, distrito: u.distrito || "", fotos: adjuntoRespuesta ? [adjuntoRespuesta] : [] });
      adjuntoRespuesta = "";
      CA.bd.guardar();
      abierta.respondiendo = null;
      detalle(abierta.id, "debate");
      U.aviso("Respuesta publicada.");
    });
    function confirmarBorrado(que, clave) {
      U.mensaje("¿Eliminar " + que + "?", "<p>Se borrará de forma permanente. Esta acción no se puede deshacer.</p><div class='grupo-botones'><button type='button' class='btn btn--principal' data-confirmar-borrado='" + U.esc(clave) + "'>Sí, eliminar</button><button type='button' class='btn btn--secundario' data-cerrar>Cancelar</button></div>");
    }
    $d.on("click", "[data-eliminar-respuesta]", function () { confirmarBorrado("tu respuesta", "r|" + $(this).data("eliminar-respuesta")); });
    $d.on("click", "[data-eliminar-comentario]", function () { confirmarBorrado("tu comentario", "c|" + $(this).data("eliminar-comentario")); });
    $("#cuerpo-mensaje").on("click", "[data-confirmar-borrado]", function () {
      var partes = String($(this).data("confirmar-borrado")).split("|"), u = CA.sesion.usuario();
      var c = CA.bd.datos.comentarios.filter(function (x) { return x.id === partes[1]; })[0];
      U.cerrarModal("modal-mensaje");
      if (!c || !u) { return; }
      if (partes[0] === "r") {
        c.respuestas = (c.respuestas || []).filter(function (r) { return !(r.id === partes[2] && r.autor === u.seudonimo); });
      } else {
        if (c.autor !== u.seudonimo) { return; }
        CA.bd.datos.comentarios = CA.bd.datos.comentarios.filter(function (x) { return x.id !== c.id; });
      }
      CA.bd.guardar();
      detalle(abierta.id, "debate");
      U.aviso(partes[0] === "r" ? "Tu respuesta fue eliminada." : "Tu comentario fue eliminado.", "info");
    });
    $d.on("click", "#btn-pdf, #btn-reintentar", function () { descargarPdf(); });
    $d.on("change", "#com-fotos", function () {
      var entrada = this;
      leerFotos(this.files, "com-fotos", 2, adjuntos.length).then(function (r) { adjuntos = adjuntos.concat(r); $("#com-adjuntos").html(miniAdjuntos()); entrada.value = ""; });
    });
    $d.on("click", "[data-quitar-adjunto]", function () { adjuntos.splice($(this).data("quitar-adjunto"), 1); $("#com-adjuntos").html(miniAdjuntos()); });
    $d.on("change", "#resp-foto", function () {
      leerFotos(this.files, "resp-foto", 1, 0).then(function (r) { adjuntoRespuesta = r[0] || ""; $("#resp-adjunto").html(adjuntoRespuesta ? "<figure><img src='" + U.urlSegura(adjuntoRespuesta) + "' alt='Foto de tu respuesta'></figure>" : ""); });
    });
    $d.on("click", "[data-ampliar]", function () { var img = $(this).find("img"); U.mensaje("Foto del aporte", "<img class='foto-grande' src='" + U.urlSegura(img.attr("src")) + "' alt='" + U.esc(img.attr("alt")) + "'>"); });
    $d.on("click", "[data-responder], [data-cancelar-respuesta]", function () { adjuntoRespuesta = ""; });
    var $art = $("#vista-articulo");
    $art.on("click", "[data-opinar-articulo]", function () {
      var id = $(this).data("iniciativa"), n = Number($(this).data("opinar-articulo"));
      window.location.hash = "#/iniciativas/" + id;
      window.setTimeout(function () { if (abierta) { abierta.articulo = n; detalle(id, "debate"); $("#com-texto").trigger("focus"); } }, 80);
    });
    $art.on("click", "[data-pdf-articulo], #btn-reintentar", function () { descargarPdf(window.location.hash.split("/")[2]); });
    $d.on("click", "#btn-sesgo", function () { $("#form-sesgo").prop("hidden", false); $("#sesgo-detalle").trigger("focus"); });
    $d.on("submit", "#form-sesgo", function (e) {
      e.preventDefault();
      var t = $.trim($("#sesgo-detalle").val());
      if (!U.marcarError("sesgo-detalle", t.length >= 10 ? "" : "Describe el posible sesgo (mínimo 10 caracteres).")) { return; }
      CA.bd.datos.reportes.push({ fecha: new Date().toISOString(), iniciativaId: abierta.id, detalle: t });
      CA.bd.guardar();
      this.reset();
      $(this).prop("hidden", true);
      U.aviso("Reporte enviado a la moderación editorial independiente.");
    });
    $d.on("click", "#btn-seguir", function () {
      if (!CA.sesion.exigirCiudadano()) { return; }
      var u = CA.sesion.usuario(), k = u.siguiendo.indexOf(abierta.id);
      if (k === -1) { u.siguiendo.push(abierta.id); } else { u.siguiendo.splice(k, 1); }
      CA.bd.guardar();
      detalle(abierta.id);
      $("#btn-seguir").trigger("focus");
    });
    $d.on("click", "#btn-copiar", function () {
      var url = window.location.href.split("#")[0] + "#/iniciativas/" + abierta.id;
      var listo = function () { U.aviso("Enlace copiado"); };
      if (navigator.clipboard) { navigator.clipboard.writeText(url).then(listo, function () { U.mensaje("Copia este enlace", "<p class='codigo'>" + U.esc(url) + "</p>"); }); }
      else { U.mensaje("Copia este enlace", "<p class='codigo'>" + U.esc(url) + "</p>"); }
    });
  }

  return {
    iniciarModulo: iniciarModulo, pintar: pintar, detalle: detalle, tarjeta: tarjeta, estado: estado,
    enConsulta: enConsulta, porcentajes: porcentajes, ambito: ambito, paginaArticulo: paginaArticulo,
    cerrarDetalle: function () { abierta = null; }
  };
})();
