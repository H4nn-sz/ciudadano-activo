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
    return x.foto ? "<img class='" + clase + "' src='" + U.urlSegura(x.foto) + "' alt='' loading='lazy'>" : "<span class='" + clase + " sin-foto' aria-hidden='true'>" + U.esc(iniciales(x.nombre)) + "</span>";
  }

  /* Los cargos de gobierno que además son legisladores se referencian por id */
  function gobierno() {
    return CA.gobierno.map(function (g) { return g.ref ? CA.legisladores.filter(function (l) { return l.id === g.ref; })[0] : g; });
  }

  function persona(id) {
    return CA.legisladores.concat(CA.gobierno).filter(function (x) { return x.id === id; })[0];
  }

  function botones(x, estilo) {
    return "<div class='persona__acciones'><button type='button' class='btn " + estilo + "' data-referente='" + x.id + "'>Perfil<span class='solo-lector'> de " + U.esc(x.nombre) + "</span></button></div>";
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
    $("#presidencia-inicio").html("<article class='presidencia'><img src='" + U.urlSegura(jefa.foto) + "' alt='Fotografía de " + U.esc(jefa.nombre) + "' loading='lazy'><div><p class='presidencia__cargo'>" + U.esc(jefa.cargo) + "</p><h3>" + U.esc(jefa.nombre) + "</h3><p>" + U.esc(jefa.resena) + "</p>" + botones(jefa, "btn--secundario") + "</div></article>");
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
      "<button type='button' class='btn-icono' data-referente='" + x.id + "'>" + CA.icono("user") + "<span class='solo-lector'>Perfil de " + U.esc(x.nombre) + "</span></button>" + "</li>";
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
  }

  function referente(id) {
    var a = persona(id);
    var b = a.bancada ? bancada(a.bancada) : a.partido ? bancada(a.partido) : null;
    var cargo = a.cargo || (a.camara === "Senado" ? "Integrante del Senado (2026–2031)" : "Integrante de la Cámara de Diputados (2026–2031)");
    var datos = (b ? "<dt>Bancada</dt><dd><span class='punto-bancada' style='--color:" + b.color + "' aria-hidden='true'></span> " + b.nombre + (a.portavoz ? " · ejerce la vocería" : "") + "</dd>" : "") +
      (a.distrito && a.distrito !== "Distrito nacional" && !a.cargo ? "<dt>Representa a</dt><dd>" + U.esc(a.distrito) + "</dd>" : "");
    U.mensaje(a.nombre, "<div class='ficha-persona'>" + retrato(a, "ficha-persona__foto") + "<div><p><strong>" + U.esc(cargo) + "</strong></p>" + (a.resena ? "<p>" + U.esc(a.resena) + "</p>" : "") + "</div></div>" +
      (datos ? "<dl class='datos'>" + datos + "</dl>" : "") +
      "<p><a href='" + U.urlSegura((a.fuente || CA.fuenteListas)) + "' data-externo='Wikipedia'>Fuente: Wikipedia</a></p>" +
      "<p class='meta'>Perfil informativo. Esta persona no participa en la plataforma ni se le atribuyen iniciativas u opiniones.</p>");
  }

  function informacion(tipo) {
    if (tipo === "terminos") {
      U.mensaje("Términos y datos personales", CA.terminos.TEXTO);
    } else if (tipo === "creditos") {
      U.mensaje("Créditos de imágenes", "<p>Fotografías de Wikimedia Commons, redimensionadas para la web. Las fotos de los alcaldes distritales son las publicadas en la página de funcionarios de cada municipalidad en gob.pe (portal del Estado peruano) o, en algunos casos, del portal de la municipalidad, de Wikipedia o de medios periodísticos (TV Perú, Panamericana, Exitosa), con el enlace a la fuente en cada ficha. Los retratos de senadores y diputados son las fotografías oficiales publicadas por el Congreso de la República en sus portales (diputados.congreso.gob.pe y senado.congreso.gob.pe); algunas provienen de Wikipedia, donde figuran su autoría y licencia (enlace «Fuente» en la ficha).</p><ul class='creditos'>" + CA.creditos.map(function (c) {
        return "<li><a href='" + U.urlSegura(c.url) + "' data-externo='Wikimedia Commons'>" + U.esc(c.titulo) + "</a><br>" + U.esc(c.autor || "Autoría en la fuente") + " · " + U.esc(c.licencia) + "</li>";
      }).join("") + "</ul>");
    } else {
      U.mensaje("Declaración de accesibilidad", "<p>El diseño toma como referencia WCAG 2.1 nivel AA:</p><ul><li>Navegación completa con teclado y foco visible.</li><li>Enlace para saltar al contenido.</li><li>Etiquetas y mensajes de error asociados a cada campo.</li><li>Estados con texto, no solo color.</li><li>Opciones de alto contraste y texto grande.</li><li>Áreas táctiles de al menos 44 × 44 px.</li></ul>");
    }
  }

  var GLOSARIO = [
    ["Postura", "Tu opinión sobre una iniciativa: Respaldo, Observo o Rechazo."],
    ["Meta de apoyos", "Número de adhesiones que una propuesta vecinal necesita; depende de la población del distrito."],
    ["Bancada", "Grupo de congresistas de un mismo partido o alianza."],
    ["Senado y Diputados", "Las dos cámaras del Congreso 2026–2031: 60 senadores y 130 diputados."],
    ["Ordenanza", "Norma municipal que aprueba el concejo de un distrito."],
    ["Proyecto de ley", "Propuesta que presenta un parlamentario para debatir en el Congreso."]
  ];

  function aprendiendo() {
    $("#glosario").html(GLOSARIO.map(function (g) { return "<article class='tarjeta termino'><h3>" + U.esc(g[0]) + "</h3><p>" + U.esc(g[1]) + "</p></article>"; }).join(""));
    $("#preguntas-frecuentes").html(CA.faq.map(function (f) { return "<details class='pregunta'><summary>" + U.esc(f.p) + "</summary><p>" + U.esc(f.r) + "</p></details>"; }).join(""));
    reto(0, 0);
  }

  /* Reto: una pregunta por pantalla con retroalimentación inmediata */
  function reto(n, aciertos) {
    var total = CA.quiz.length, $c = $("#reto-cuerpo");
    if (n >= total) {
      $("#reto-progreso").text("Reto terminado");
      $c.html("<p class='reto__puntaje'>" + aciertos + " de " + total + "</p><p role='status'>" + (aciertos === total ? "¡Excelente! Conoces bien cómo funciona tu voz." : aciertos >= total / 2 ? "Vas bien. Repasa los conceptos clave y vuelve a intentarlo." : "Lee los conceptos clave y las preguntas frecuentes, y prueba otra vez.") + "</p><button type='button' class='btn btn--secundario' id='reto-reiniciar'>Intentar de nuevo</button>");
      $("#reto-reiniciar").on("click", function () { reto(0, 0); $("#reto-cuerpo .opcion-reto").first().trigger("focus"); });
      return;
    }
    var q = CA.quiz[n];
    $("#reto-progreso").text("Pregunta " + (n + 1) + " de " + total);
    $c.html("<p class='reto__pregunta' id='reto-pregunta'>" + U.esc(q.p) + "</p><div class='reto__opciones' role='group' aria-labelledby='reto-pregunta'>" +
      q.o.map(function (o, k) { return "<button type='button' class='opcion-reto' data-k='" + k + "'>" + U.esc(o) + "</button>"; }).join("") +
      "</div><p class='reto__feedback' role='status' id='reto-feedback'></p><button type='button' class='btn btn--principal' id='reto-siguiente' hidden>" + (n + 1 === total ? "Ver resultado" : "Siguiente") + "</button>");
    $c.find(".opcion-reto").on("click", function () {
      var k = Number($(this).data("k")), ok = k === q.c;
      $c.find(".opcion-reto").prop("disabled", true).eq(q.c).addClass("opcion-reto--correcta");
      if (!ok) { $(this).addClass("opcion-reto--incorrecta"); }
      $("#reto-feedback").text((ok ? "Correcto. " : "No exactamente. ") + q.e);
      $("#reto-siguiente").prop("hidden", false).trigger("focus").one("click", function () { reto(n + 1, aciertos + (ok ? 1 : 0)); $("#reto-cuerpo .opcion-reto").first().trigger("focus"); });
    });
  }

  /* Fotos del Congreso que rotan en la portada (cada 4,5 s; quietas si la persona prefiere menos movimiento) */
  function carrusel() {
    var $fotos = $("#portada-carrusel .portada__foto"), k = 0;
    var quieto = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (quieto || $fotos.length < 2) { return; }
    window.setInterval(function () {
      if (document.hidden) { return; }
      k = (k + 1) % $fotos.length;
      $fotos.removeClass("activa").attr("aria-hidden", "true").eq(k).addClass("activa").removeAttr("aria-hidden");
    }, 4500);
  }

  /* «Cómo funciona»: el recorrido avanza solo; se detiene al pasar el puntero o al elegir un paso */
  function ciclo() {
    var $c = $("#ciclo"), $pasos = $c.find(".ciclo__paso"), total = $pasos.length, k = 0, elegido = false, encima = false;
    if (!total) { return; }
    function mostrar(n) {
      k = n;
      $pasos.removeClass("activo hecho").each(function (i) { $(this).toggleClass("hecho", i < n).toggleClass("activo", i === n); });
      $pasos.find("button").attr("aria-pressed", "false").eq(n).attr("aria-pressed", "true");
      $c.css("--avance", (n / (total - 1)).toFixed(3));
      var $e = $("#ciclo-ejemplo").text($pasos.eq(n).find(".ciclo__detalle").text()).removeClass("entra");
      void $e[0].offsetWidth;          // reinicia la animación de entrada
      $e.addClass("entra");
    }
    $c.on("click", "[data-paso]", function () { elegido = true; mostrar(Number($(this).data("paso"))); });
    $c.on("mouseenter focusin", function () { encima = true; }).on("mouseleave focusout", function () { encima = false; });
    mostrar(0);
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { return; }
    window.setInterval(function () {
      var r = $c[0].getBoundingClientRect();
      if (elegido || encima || document.hidden || !r.height || r.bottom < 0 || r.top > window.innerHeight) { return; }
      mostrar((k + 1) % total);
    }, 3200);
  }

  function iniciarModulo() {
    carrusel();
    ciclo();
    aprendiendo();
    $("#chips-cargo").on("click", "[data-cargo]", function () { bancadaActiva = $(this).data("cargo"); autoridades(); $("#chips-cargo [data-cargo='" + bancadaActiva + "']").trigger("focus"); });
    $("#pestanas-camara").on("click", "[data-camara]", function () { camara = $(this).data("camara"); autoridades(); $("#pestanas-camara [data-camara='" + camara + "']").trigger("focus"); });
    $("#lista-autoridades").on("click", "[data-expandir]", function () { var id = $(this).data("expandir"); expandidas[camara + id] = !expandidas[camara + id]; autoridades(); $("#lista-autoridades [data-expandir='" + id + "']").trigger("focus"); });
    $("#buscar-autoridad").on("input", autoridades);
    $("#lista-autoridades, #lista-gobierno, #rostros-inicio, #presidencia-inicio").on("click", "[data-referente]", function () { referente($(this).data("referente")); });
    $("[data-informacion]").on("click", function () { informacion($(this).data("informacion")); });
    $("#contacto-mensaje").on("input", function () { $("#contacto-contador").text(this.value.length + " / 500"); });
    $("#form-contacto").on("submit", function (e) {
      e.preventDefault();
      var nombre = $.trim($("#contacto-nombre").val()), mensaje = $.trim($("#contacto-mensaje").val());
      var problema = V.obligatorio(mensaje, "Mensaje") || (mensaje.length < 20 ? "Escribe al menos 20 caracteres." : "") ||
        (CA.moderador.esOfensivo(mensaje) ? "Revisa el texto: contiene expresiones ofensivas." : "") ||
        (CA.moderador.sinSentido(mensaje) ? "Revisa el texto: hay letras repetidas o palabras sin espacios." : "");
      var ok = [
        U.marcarError("contacto-motivo", $("#contacto-motivo").val() ? "" : "Elige un motivo."),
        U.marcarError("contacto-nombre", V.obligatorio(nombre, "Nombre")),
        U.marcarError("contacto-correo", V.correo($.trim($("#contacto-correo").val()))),
        U.marcarError("contacto-mensaje", problema)
      ].every(Boolean);
      if (!ok) { $(this).find("[aria-invalid='true']").first().trigger("focus"); return; }
      this.reset();
      $("#contacto-contador").text("0 / 500");
      $(this).prop("hidden", true);
      $("#contacto-listo").prop("hidden", false);
      $("#resultado-contacto").text("Gracias, " + nombre.split(" ")[0] + ". Mensaje registrado (envío simulado).");
      $("#btn-otro-mensaje").trigger("focus");
    });
    $("#btn-otro-mensaje").on("click", function () {
      $("#contacto-listo").prop("hidden", true);
      $("#resultado-contacto").text("");
      $("#form-contacto").prop("hidden", false);
      $("#contacto-motivo").trigger("focus");
    });
  }

  return { iniciarModulo: iniciarModulo, inicio: inicio, autoridades: autoridades, bancada: bancada, iniciales: iniciales, referente: referente };
})();
