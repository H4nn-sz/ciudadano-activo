/* =========================================================
   contenido.js — Portada, directorio de autoridades,
   Aprendiendo (preguntas y reto) y formulario de contacto.
   ========================================================= */
CA.contenido = (function () {
  var U = CA.util, V = CA.validar;
  var camara = "Senado", bancadaActiva = "todas", expandidas = {};
  var VISIBLES = 6;

  function bancada(id) { return CA.bancadas.filter(function (b) { return b.id === id; })[0]; }

  function iniciales(nombre) {
    var p = nombre.split(" ");
    return (p[0].charAt(0) + (p[1] ? p[1].charAt(0) : "")).toUpperCase();
  }

  function retrato(x, clase) {
    return x.foto ? "<img class='" + clase + "' src='" + x.foto + "' alt='' loading='lazy'>" : "<span class='" + clase + " sin-foto' aria-hidden='true'>" + U.esc(iniciales(x.nombre)) + "</span>";
  }

  /* Los cargos de gobierno que además son legisladores se referencian por id */
  function gobierno() {
    return CA.gobierno.map(function (g) { return g.ref ? CA.legisladores.filter(function (l) { return l.id === g.ref; })[0] : g; });
  }

  function persona(id) {
    return CA.legisladores.concat(CA.gobierno).filter(function (x) { return x.id === id; })[0];
  }

  function botones(x, estilo) {
    return "<div class='persona__acciones'><button type='button' class='btn " + estilo + "' data-referente='" + x.id + "'>Perfil<span class='solo-lector'> de " + U.esc(x.nombre) + "</span></button>" +
      "<button type='button' class='btn btn--principal' data-mensaje='" + x.id + "'>" + CA.icono("message") + "Mensaje<span class='solo-lector'> a " + U.esc(x.nombre) + "</span></button></div>";
  }

  function inicio() {
    var d = CA.bd.datos;
    var abiertas = d.iniciativas.filter(CA.iniciativas.enConsulta)
      .sort(function (a, b) { return CA.bd.resultados(b.id).participantes - CA.bd.resultados(a.id).participantes; });
    var posturas = d.iniciativas.reduce(function (n, i) { return n + CA.bd.resultados(i.id).participantes; }, 0);
    var cifras = [[abiertas.length, "consultas abiertas"], [U.numero(posturas), "posturas registradas"], [d.propuestas.length, "propuestas vecinales"]];
    $("#indicadores-inicio").html(cifras.map(function (c) { return "<div><dt>" + c[1] + "</dt><dd>" + c[0] + "</dd></div>"; }).join(""));

    var primera = abiertas[0];
    if (primera) {
      var r = CA.bd.resultados(primera.id), p = CA.iniciativas.porcentajes(r.total);
      $("#destacada-inicio").attr("href", "#/iniciativas/" + primera.id).html("<small>La más comentada ahora</small><strong>" + U.esc(primera.titulo) + "</strong>" +
        "<div class='barra-posturas' role='img' aria-label='Respaldo " + p[0] + " %, Observo " + p[1] + " %, Rechazo " + p[2] + " %'>" + p.map(function (x, k) { return "<span class='seg seg--" + k + "' style='width:" + x + "%'></span>"; }).join("") + "</div>" +
        "<span>" + p[0] + " % respalda · " + U.numero(r.participantes) + " posturas</span>");
    }
    $("#tendencias-inicio").html(abiertas.slice(1, 4).map(CA.iniciativas.tarjeta).join(""));

    var jefa = CA.gobierno[0];
    $("#presidencia-inicio").html("<article class='presidencia'><img src='" + jefa.foto + "' alt='Fotografía de " + U.esc(jefa.nombre) + "' loading='lazy'><div><p class='presidencia__cargo'>" + U.esc(jefa.cargo) + "</p><h3>" + U.esc(jefa.nombre) + "</h3><p>" + U.esc(jefa.resena) + "</p>" + botones(jefa, "btn--secundario") + "</div></article>");
    var voceros = CA.legisladores.filter(function (l) { return l.camara === "Senado" && l.portavoz; })
      .sort(function (a, b) { return CA.bancadas.indexOf(bancada(a.bancada)) - CA.bancadas.indexOf(bancada(b.bancada)); });
    $("#rostros-inicio").html(voceros.map(function (x) {
      return "<li><button type='button' data-referente='" + x.id + "' style='--color:" + bancada(x.bancada).color + "'>" + retrato(x, "rostro") + "<strong>" + U.esc(x.nombre) + "</strong><span>" + U.esc(bancada(x.bancada).nombre) + "</span></button></li>";
    }).join(""));
  }

  function pintarGobierno() {
    $("#lista-gobierno").html(gobierno().map(function (a) {
      return "<article class='persona'>" + retrato(a, "persona__foto") + "<div><h3>" + U.esc(a.nombre) + "</h3><p>" + U.esc(a.cargo) + "</p>" + botones(a, "btn--secundario") + "</div></article>";
    }).join(""));
  }

  function escano(x) {
    var detalle = x.distrito + (x.portavoz ? " · Vocería" : "") + (x.cargo ? " · Preside la cámara" : "");
    return "<li class='escano'>" + retrato(x, "escano__foto") + "<p><strong>" + U.esc(x.nombre) + "</strong><span>" + U.esc(detalle) + "</span></p>" +
      "<button type='button' class='btn-icono' data-referente='" + x.id + "'>" + CA.icono("user") + "<span class='solo-lector'>Perfil de " + U.esc(x.nombre) + "</span></button>" +
      "<button type='button' class='btn-icono' data-mensaje='" + x.id + "'>" + CA.icono("message") + "<span class='solo-lector'>Mensaje a " + U.esc(x.nombre) + "</span></button></li>";
  }

  function autoridades() {
    pintarGobierno();
    $("#fuente-listas").attr("href", CA.fuenteListas);
    var deCamara = CA.legisladores.filter(function (l) { return l.camara === camara; });
    $("#pestanas-camara").html([["Senado", "Senado"], ["Diputados", "Cámara de Diputados"]].map(function (c) {
      var n = CA.legisladores.filter(function (l) { return l.camara === c[0]; }).length;
      return "<button type='button' role='tab' data-camara='" + c[0] + "' aria-selected='" + (c[0] === camara) + "'>" + c[1] + " (" + n + ")</button>";
    }).join(""));
    var presentes = CA.bancadas.filter(function (b) { return deCamara.some(function (l) { return l.bancada === b.id; }); });
    if (bancadaActiva !== "todas" && !presentes.some(function (b) { return b.id === bancadaActiva; })) { bancadaActiva = "todas"; }
    $("#chips-cargo").html("<button type='button' class='chip' data-cargo='todas' aria-pressed='" + (bancadaActiva === "todas") + "'>Todas las bancadas</button>" + presentes.map(function (b) {
      return "<button type='button' class='chip' data-cargo='" + b.id + "' aria-pressed='" + (bancadaActiva === b.id) + "'><span class='punto-bancada' style='--color:" + b.color + "' aria-hidden='true'></span>" + b.nombre + "</button>";
    }).join(""));

    var texto = U.normalizar($("#buscar-autoridad").val()), total = 0;
    var html = presentes.filter(function (b) { return bancadaActiva === "todas" || b.id === bancadaActiva; }).map(function (b) {
      var miembros = deCamara.filter(function (l) { return l.bancada === b.id && U.normalizar(l.nombre + " " + l.distrito).indexOf(texto) !== -1; })
        .sort(function (x, y) { return (!!y.cargo - !!x.cargo) || (!!y.portavoz - !!x.portavoz) || (!!y.foto - !!x.foto) || x.nombre.localeCompare(y.nombre, "es"); });
      if (!miembros.length) { return ""; }
      total += miembros.length;
      var clave = camara + b.id, todo = expandidas[clave] || !!texto || bancadaActiva === b.id;
      return "<section class='bancada' style='--color:" + b.color + "'><header><h3>" + b.nombre + "</h3><span>" + miembros.length + (miembros.length === 1 ? " escaño" : " escaños") + "</span></header>" +
        "<ul class='escanos'>" + (todo ? miembros : miembros.slice(0, VISIBLES)).map(escano).join("") + "</ul>" +
        (miembros.length > VISIBLES && !texto && bancadaActiva !== b.id ? "<button type='button' class='btn btn--texto' data-expandir='" + b.id + "' aria-expanded='" + !!todo + "'>" + (todo ? "Ver menos" : "Ver los " + miembros.length) + "<span class='solo-lector'> de " + b.nombre + "</span></button>" : "") + "</section>";
    }).join("");
    $("#conteo-autoridades").text(total + (total === 1 ? " legislador" : " legisladores"));
    $("#lista-autoridades").html(html || "<p class='vacio'>No hay legisladores con ese criterio.</p>");

    $("#lista-despachos").html(CA.autoridades.map(function (a) {
      return "<article class='persona persona--despacho'><div><h3>" + U.esc(a.nombre) + "</h3><p>" + U.esc(a.cargo) + " · " + U.esc(a.jurisdiccion) + "</p><div class='persona__acciones'>" +
        "<button type='button' class='btn btn--secundario' data-ficha='" + a.id + "'>Consultas<span class='solo-lector'> de " + U.esc(a.nombre) + "</span></button>" +
        "<button type='button' class='btn btn--principal' data-mensaje='" + a.id + "'>" + CA.icono("message") + "Mensaje<span class='solo-lector'> a " + U.esc(a.nombre) + "</span></button></div></div></article>";
    }).join(""));
  }

  function referente(id) {
    var a = persona(id);
    var b = a.bancada ? bancada(a.bancada) : a.partido ? bancada(a.partido) : null;
    var cargo = a.cargo || (a.camara === "Senado" ? "Integrante del Senado (2026–2031)" : "Integrante de la Cámara de Diputados (2026–2031)");
    var datos = (b ? "<dt>Bancada</dt><dd><span class='punto-bancada' style='--color:" + b.color + "' aria-hidden='true'></span> " + b.nombre + (a.portavoz ? " · ejerce la vocería" : "") + "</dd>" : "") +
      (a.distrito ? "<dt>Representa a</dt><dd>" + U.esc(a.distrito) + "</dd>" : "");
    U.mensaje(a.nombre, "<div class='ficha-persona'>" + retrato(a, "ficha-persona__foto") + "<div><p><strong>" + U.esc(cargo) + "</strong></p>" + (a.resena ? "<p>" + U.esc(a.resena) + "</p>" : "") + "</div></div>" +
      (datos ? "<dl class='datos'>" + datos + "</dl>" : "") +
      "<p><a href='" + (a.fuente || CA.fuenteListas) + "' target='_blank' rel='noopener'>Fuente: Wikipedia (se abre en otra pestaña)</a></p>" +
      "<button type='button' class='btn btn--principal btn--bloque' data-mensaje='" + a.id + "'>" + CA.icono("message") + "Escribir un mensaje</button>" +
      "<p class='meta'>Perfil informativo. Esta persona no participa en el prototipo ni se le atribuyen iniciativas u opiniones.</p>");
  }

  function ficha(id) {
    var a = CA.bd.autoridad(id);
    var lista = CA.bd.datos.iniciativas.filter(function (i) { return i.autoridad === id; });
    var respondidas = lista.filter(function (i) { return i.respuesta; }).length;
    U.mensaje(a.nombre, "<p>" + U.esc(a.cargo) + " · " + U.esc(a.jurisdiccion) + (a.comision ? " · " + U.esc(a.comision) : "") + "</p><p class='meta'>Despacho ficticio de demostración.</p>" +
      "<h3>Iniciativas publicadas (" + lista.length + ")</h3><ul>" + (lista.length ? lista.map(function (i) { return "<li><a href='#/iniciativas/" + i.id + "'>" + i.id + " · " + U.esc(i.titulo) + "</a> — " + CA.iniciativas.estado(i).texto + "</li>"; }).join("") : "<li>Sin iniciativas.</li>") + "</ul>" +
      "<p>Respuestas oficiales emitidas: <strong>" + respondidas + "</strong></p>");
  }

  function informacion(tipo) {
    if (tipo === "terminos") {
      U.mensaje("Términos y datos personales", "<p>Este sitio es un <strong>prototipo académico</strong>. No uses datos personales reales.</p><p>Los datos se guardan solo en tu navegador. El DNI y la contraseña se almacenan como resumen criptográfico, y la postura se separa de la identidad conforme a los principios de la Ley N.° 29733.</p><p>La verificación de identidad, el envío de correos, el código 2FA y la validación editorial están <strong>simulados</strong>. Las consultas, cifras, fuentes y comentarios son ficticios.</p>");
    } else if (tipo === "creditos") {
      U.mensaje("Créditos de imágenes", "<p>Fotografías de Wikimedia Commons, redimensionadas para la web.</p><ul class='creditos'>" + CA.creditos.map(function (c) {
        return "<li><a href='" + c.url + "' target='_blank' rel='noopener'>" + U.esc(c.titulo) + "</a><br>" + U.esc(c.autor || "Autoría en la fuente") + " · " + U.esc(c.licencia) + "</li>";
      }).join("") + "</ul>");
    } else {
      U.mensaje("Declaración de accesibilidad", "<p>El diseño toma como referencia WCAG 2.1 nivel AA:</p><ul><li>Navegación completa con teclado y foco visible.</li><li>Enlace para saltar al contenido.</li><li>Etiquetas y mensajes de error asociados a cada campo.</li><li>Estados con texto, no solo color.</li><li>Opciones de alto contraste y texto grande.</li><li>Áreas táctiles de al menos 44 × 44 px.</li></ul>");
    }
  }

  function aprendiendo() {
    $("#preguntas-frecuentes").html(CA.faq.map(function (f) { return "<details class='pregunta'><summary>" + U.esc(f.p) + "</summary><p>" + U.esc(f.r) + "</p></details>"; }).join(""));
    $("#preguntas-quiz").html(CA.quiz.map(function (q, n) {
      return "<fieldset><legend>" + (n + 1) + ". " + U.esc(q.p) + "</legend>" + q.o.map(function (o, k) { return "<label class='opcion'><input type='radio' name='q" + n + "' value='" + k + "'> " + U.esc(o) + "</label>"; }).join("") + "</fieldset>";
    }).join(""));
  }

  function iniciarModulo() {
    aprendiendo();
    $("#chips-cargo").on("click", "[data-cargo]", function () { bancadaActiva = $(this).data("cargo"); autoridades(); $("#chips-cargo [data-cargo='" + bancadaActiva + "']").trigger("focus"); });
    $("#pestanas-camara").on("click", "[data-camara]", function () { camara = $(this).data("camara"); autoridades(); $("#pestanas-camara [data-camara='" + camara + "']").trigger("focus"); });
    $("#lista-autoridades").on("click", "[data-expandir]", function () { var id = $(this).data("expandir"); expandidas[camara + id] = !expandidas[camara + id]; autoridades(); $("#lista-autoridades [data-expandir='" + id + "']").trigger("focus"); });
    $("#buscar-autoridad").on("input", autoridades);
    $("#lista-despachos").on("click", "[data-ficha]", function () { ficha($(this).data("ficha")); });
    $("#lista-autoridades, #lista-gobierno, #rostros-inicio, #presidencia-inicio").on("click", "[data-referente]", function () { referente($(this).data("referente")); });
    $("[data-informacion]").on("click", function () { informacion($(this).data("informacion")); });
    $("#form-quiz").on("submit", function (e) {
      e.preventDefault();
      var aciertos = 0, respondidas = 0;
      for (var n = 0; n < CA.quiz.length; n++) {
        var v = $("input[name='q" + n + "']:checked").val();
        if (v !== undefined) { respondidas++; if (Number(v) === CA.quiz[n].c) { aciertos++; } }
      }
      $("#resultado-quiz").text(respondidas < CA.quiz.length ? "Responde las " + CA.quiz.length + " preguntas para ver tu resultado." : "Acertaste " + aciertos + " de " + CA.quiz.length + ".");
    });
    $("#form-contacto").on("submit", function (e) {
      e.preventDefault();
      $("#resultado-contacto").text("");
      var ok = [
        U.marcarError("contacto-nombre", V.obligatorio($("#contacto-nombre").val(), "Nombre")),
        U.marcarError("contacto-correo", V.correo($.trim($("#contacto-correo").val()))),
        U.marcarError("contacto-mensaje", V.obligatorio($("#contacto-mensaje").val(), "Mensaje"))
      ].every(Boolean);
      if (!ok) { return; }
      this.reset();
      $("#resultado-contacto").text("Mensaje registrado (envío simulado en el prototipo).");
    });
  }

  return { iniciarModulo: iniciarModulo, inicio: inicio, autoridades: autoridades, bancada: bancada, iniciales: iniciales };
})();
