/* =========================================================
   contenido.js — Portada, directorio de autoridades,
   Aprendiendo (preguntas y reto) y formulario de contacto.
   ========================================================= */
CA.contenido = (function () {
  var U = CA.util, V = CA.validar;
  var cargo = "Todos";

  function inicio() {
    var d = CA.bd.datos;
    var cifras = [
      [CA.autoridades.length, "Autoridades en el directorio"],
      [d.iniciativas.filter(CA.iniciativas.enConsulta).length, "Iniciativas en consulta"],
      [d.propuestas.length, "Propuestas ciudadanas"],
      [d.propuestas.filter(function (p) { return p.estado !== "Reuniendo apoyos"; }).length, "Alcanzaron el umbral"]
    ];
    $("#indicadores-inicio").html(cifras.map(function (c) { return "<div><dt>" + c[1] + "</dt><dd>" + c[0] + "</dd></div>"; }).join(""));
    var tendencia = d.iniciativas.filter(CA.iniciativas.enConsulta)
      .sort(function (a, b) { return CA.bd.resultados(b.id).participantes - CA.bd.resultados(a.id).participantes; }).slice(0, 3);
    $("#tendencias-inicio").html(tendencia.map(CA.iniciativas.tarjeta).join(""));
  }

  function autoridades() {
    var cargos = ["Todos", "Alcalde distrital", "Diputado", "Senador"];
    $("#chips-cargo").html(cargos.map(function (c) {
      var n = c === "Todos" ? CA.autoridades.length : CA.autoridades.filter(function (a) { return a.cargo === c; }).length;
      return "<button type='button' class='chip' data-cargo='" + c + "' aria-pressed='" + (c === cargo) + "'>" + c + " <span class='chip__numero'>" + n + "</span></button>";
    }).join(""));
    var texto = U.normalizar($("#buscar-autoridad").val());
    var lista = CA.autoridades.filter(function (a) {
      return (cargo === "Todos" || a.cargo === cargo) && U.normalizar([a.nombre, a.cargo, a.jurisdiccion, a.comision].join(" ")).indexOf(texto) !== -1;
    });
    $("#conteo-autoridades").text(lista.length + " resultados");
    $("#lista-autoridades").html(lista.length ? lista.map(function (a) {
      return "<article class='tarjeta autoridad'><span class='avatar avatar--grande' aria-hidden='true'>" + U.esc(a.nombre.charAt(0)) + "</span><div><h3>" + U.esc(a.nombre) + "</h3><p>" + U.esc(a.cargo) + " · " + U.esc(a.jurisdiccion) + "</p>" +
        (a.comision ? "<p class='meta'>" + U.esc(a.comision) + "</p>" : "") + "</div><button type='button' class='btn btn--secundario' data-ficha='" + a.id + "'>Ver ficha</button></article>";
    }).join("") : "<p class='vacio'>No hay autoridades con ese criterio.</p>");
  }

  function ficha(id) {
    var a = CA.bd.autoridad(id);
    var lista = CA.bd.datos.iniciativas.filter(function (i) { return i.autoridad === id; });
    var respondidas = lista.filter(function (i) { return i.respuesta; }).length;
    U.mensaje(a.nombre, "<p>" + U.esc(a.cargo) + " · " + U.esc(a.jurisdiccion) + (a.comision ? " · " + U.esc(a.comision) : "") + "</p><p class='meta'>Perfil ficticio de demostración.</p>" +
      "<h3>Iniciativas publicadas (" + lista.length + ")</h3><ul>" + (lista.length ? lista.map(function (i) { return "<li><a href='#/iniciativas/" + i.id + "'>" + i.id + " · " + U.esc(i.titulo) + "</a> — " + CA.iniciativas.estado(i).texto + "</li>"; }).join("") : "<li>Sin iniciativas.</li>") + "</ul>" +
      "<p>Respuestas oficiales emitidas: <strong>" + respondidas + "</strong></p>");
  }

  function informacion(tipo) {
    if (tipo === "terminos") {
      U.mensaje("Términos y datos personales", "<p>Este sitio es un <strong>prototipo académico</strong>. No uses datos personales reales.</p><p>Los datos se guardan solo en tu navegador. El DNI y la contraseña se almacenan como resumen criptográfico, y la postura se separa de la identidad conforme a los principios de la Ley N.° 29733.</p><p>La verificación de identidad, el envío de correos, el código 2FA y la validación editorial están <strong>simulados</strong>.</p>");
    } else {
      U.mensaje("Declaración de accesibilidad", "<p>El diseño toma como referencia WCAG 2.1 nivel AA:</p><ul><li>Navegación completa con teclado y foco visible.</li><li>Enlace para saltar al contenido.</li><li>Etiquetas y mensajes de error asociados a cada campo.</li><li>Estados con ícono y texto, no solo color.</li><li>Opciones de alto contraste y texto grande.</li><li>Áreas táctiles de al menos 44 × 44 px.</li></ul>");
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
    $("#lista-autoridades").on("click", "[data-ficha]", function () { ficha($(this).data("ficha")); });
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
      $("#resultado-contacto").text("✔ Mensaje registrado (envío simulado en el prototipo).");
    });
  }

  return { iniciarModulo: iniciarModulo, inicio: inicio, autoridades: autoridades };
})();
