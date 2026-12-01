/* =========================================================
   contenido.js — Portada, directorio de autoridades,
   Aprendiendo (preguntas y reto) y formulario de contacto.
   ========================================================= */
CA.contenido = (function () {
  var U = CA.util, V = CA.validar;
  var cargo = "Todos";

  var GRUPOS = [["Todos", "Todos"], ["senado", "Senado 2026–2031"], ["congreso", "Congreso 2021–2026"], ["alcaldia", "Alcaldías"]];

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
    $("#rostros-inicio").html(CA.referentes.slice(0, 6).map(function (x) {
      return "<li><button type='button' data-referente='" + x.id + "'><img src='" + x.foto + "' alt='' loading='lazy'><strong>" + U.esc(x.nombre) + "</strong><span>" + U.esc(x.cargo.split(" (")[0].split(" · ")[0]) + "</span></button></li>";
    }).join(""));
  }

  function autoridades() {
    $("#chips-cargo").html(GRUPOS.map(function (g) {
      var n = g[0] === "Todos" ? CA.referentes.length : CA.referentes.filter(function (a) { return a.grupo === g[0]; }).length;
      return "<button type='button' class='chip' data-cargo='" + g[0] + "' aria-pressed='" + (g[0] === cargo) + "'>" + g[1] + " <span class='chip__numero'>" + n + "</span></button>";
    }).join(""));
    var texto = U.normalizar($("#buscar-autoridad").val());
    var lista = CA.referentes.filter(function (a) {
      return (cargo === "Todos" || a.grupo === cargo) && U.normalizar(a.nombre + " " + a.cargo + " " + a.resena).indexOf(texto) !== -1;
    });
    $("#conteo-autoridades").text(lista.length + " perfiles");
    $("#lista-autoridades").html(lista.length ? lista.map(function (a) {
      return "<article class='persona'><img src='" + a.foto + "' alt='Fotografía de " + U.esc(a.nombre) + "' loading='lazy'><div><h3>" + U.esc(a.nombre) + "</h3><p>" + U.esc(a.cargo) + "</p>" +
        "<button type='button' class='btn btn--secundario' data-referente='" + a.id + "'>Ver perfil<span class='solo-lector'> de " + U.esc(a.nombre) + "</span></button></div></article>";
    }).join("") : "<p class='vacio'>No hay perfiles con ese criterio.</p>");
    $("#lista-despachos").html(CA.autoridades.map(function (a) {
      return "<article class='persona'><div><h3>" + U.esc(a.nombre) + "</h3><p>" + U.esc(a.cargo) + " · " + U.esc(a.jurisdiccion) + "</p>" +
        "<button type='button' class='btn btn--secundario' data-ficha='" + a.id + "'>Ver consultas<span class='solo-lector'> de " + U.esc(a.nombre) + "</span></button></div></article>";
    }).join(""));
  }

  function referente(id) {
    var a = CA.referentes.filter(function (x) { return x.id === id; })[0];
    U.mensaje(a.nombre, "<div class='ficha-persona'><img src='" + a.foto + "' alt='Fotografía de " + U.esc(a.nombre) + "'><div><p><strong>" + U.esc(a.cargo) + "</strong></p><p>" + U.esc(a.resena) + "</p>" +
      "<p><a href='" + a.fuente + "' target='_blank' rel='noopener'>Fuente: Wikipedia (se abre en otra pestaña)</a></p></div></div><p class='meta'>Perfil informativo. Esta persona no participa en el prototipo ni se le atribuyen iniciativas u opiniones.</p>");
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
    $("#chips-cargo").on("click", "[data-cargo]", function () { cargo = $(this).data("cargo"); autoridades(); $("#chips-cargo [data-cargo='" + cargo + "']").trigger("focus"); });
    $("#buscar-autoridad").on("input", autoridades);
    $("#lista-despachos").on("click", "[data-ficha]", function () { ficha($(this).data("ficha")); });
    $("#lista-autoridades, #rostros-inicio").on("click", "[data-referente]", function () { referente($(this).data("referente")); });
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

  return { iniciarModulo: iniciarModulo, inicio: inicio, autoridades: autoridades };
})();
