/* =========================================================
   util.js — Funciones de apoyo: texto, fechas, avisos,
   errores de formulario y ventanas modales accesibles.
   ========================================================= */
CA.util = (function () {

  /* Evita que un texto escrito por el usuario se interprete como HTML */
  function esc(texto) {
    return String(texto === undefined || texto === null ? "" : texto)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* Direcciones admitidas en src/href: rutas del propio sitio, https e imágenes incrustadas.
     Cualquier otra (javascript:, data:text/html…) se descarta. Devuelve el valor ya escapado. */
  function direccionValida(u) {
    u = String(u === undefined || u === null ? "" : u);
    return /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(u) ||
      (/^(\.\/|assets\/|#|https:\/\/|blob:)/.test(u) && !/["'<>\\\u0000-\u001f]/.test(u));
  }
  function urlSegura(u) { return direccionValida(u) ? esc(u) : ""; }

  function normalizar(texto) {
    return String(texto || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
  }

  function formatoFecha(iso) {
    if (!iso) { return ""; }
    return new Date(iso).toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" });
  }

  function formatoFechaHora(iso) {
    return new Date(iso).toLocaleString("es-PE", { dateStyle: "medium", timeStyle: "short" });
  }

  function diasRestantes(iso) {
    return Math.ceil((new Date(iso).getTime() - Date.now()) / 86400000);
  }

  /* Cuenta días hábiles (lunes a viernes) entre hoy y una fecha */
  function diasHabiles(fechaTexto) {
    var fin = new Date(fechaTexto + "T23:59:00");
    var dia = new Date();
    var total = 0;
    dia.setHours(12, 0, 0, 0);
    dia.setDate(dia.getDate() + 1);
    while (dia <= fin) {
      if (dia.getDay() !== 0 && dia.getDay() !== 6) { total++; }
      dia.setDate(dia.getDate() + 1);
    }
    return total;
  }

  function numero(n) { return Number(n).toLocaleString("es-PE"); }

  /* Entero uniforme entre 0 y max-1 con el generador criptográfico del navegador (CWE-330) */
  function aleatorio(max) {
    var caja = new Uint32Array(1), tope = Math.floor(4294967296 / max) * max;
    do { window.crypto.getRandomValues(caja); } while (caja[0] >= tope);
    return caja[0] % max;
  }

  function codigo() { return String(100000 + aleatorio(900000)); }

  function identificador(prefijo) {
    return prefijo + "-" + Date.now().toString(36) + aleatorio(1e9).toString(36);
  }

  /* Sal nueva de 128 bits para cada contraseña (CWE-759) */
  function nuevaSal() {
    var b = new Uint8Array(16);
    window.crypto.getRandomValues(b);
    return Array.prototype.map.call(b, function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
  }

  /* Derivación lenta (PBKDF2-SHA256, 150 000 iteraciones) para no guardar DNI ni
     contraseñas en claro. Las contraseñas usan una sal propia por cuenta; el DNI
     usa solo la sal del sitio porque hay que poder buscar la cuenta con él. No
     sustituye a un servidor (hallazgo CA-2026-01). */
  var ITERACIONES_PBKDF2 = 150000;

  function resumir(texto, sal) {
    var datos = "ciudadano-activo|" + texto;
    if (!(window.crypto && window.crypto.subtle)) {
      /* Sin criptografía segura no se degrada a un resumen débil: se rechaza */
      return Promise.reject(new Error("Este navegador no ofrece criptografía segura. Abre el sitio por https o desde localhost."));
    }
    return window.crypto.subtle.importKey("raw", new TextEncoder().encode(datos), "PBKDF2", false, ["deriveBits"])
      .then(function (clave) {
        return window.crypto.subtle.deriveBits({
          name: "PBKDF2", hash: "SHA-256", iterations: ITERACIONES_PBKDF2,
          salt: new TextEncoder().encode("ciudadano-activo.sal.v1" + (sal ? "|" + sal : ""))
        }, clave, 256);
      }).then(function (bits) {
        return Array.prototype.map.call(new Uint8Array(bits), function (b) {
          return ("0" + b.toString(16)).slice(-2);
        }).join("");
      });
  }

  /* Aviso flotante anunciado a lectores de pantalla (role="status") */
  function aviso(texto, tipo) {
    var $a = $("<div>").addClass("aviso aviso--" + (tipo || "exito"));
    var icono = tipo === "error" ? "alert" : tipo === "info" ? "info" : "check-circle";
    $a.append(CA.icono(icono), $("<p>").text(texto));
    $("#avisos").append($a);
    window.setTimeout(function () { $a.remove(); }, 6000);
  }

  /* Error asociado al campo: aria-invalid + aria-describedby */
  function marcarError(idCampo, mensaje) {
    var $campo = $("#" + idCampo);
    var $error = $("#" + idCampo + "-error");
    $campo.attr("aria-invalid", mensaje ? "true" : "false");
    if (mensaje) {
      var descrito = ($campo.attr("aria-describedby") || "").split(" ");
      if (descrito.indexOf(idCampo + "-error") === -1) { descrito.push(idCampo + "-error"); }
      $campo.attr("aria-describedby", $.trim(descrito.join(" ")));
    }
    $error.text(mensaje || "");
    return !mensaje;
  }

  function limpiarErrores($formulario) {
    $formulario.find("[aria-invalid]").attr("aria-invalid", "false");
    $formulario.find(".error, .mensaje-formulario").text("");
  }

  /* ---------- Ventanas modales con foco atrapado y tecla Escape ---------- */
  var focoPrevio = [];

  function abrirModal(id) {
    var $m = $("#" + id);
    if (!$m.prop("hidden")) { return; }   // ya abierta: no se mueve el foco
    focoPrevio.push(document.activeElement);
    $m.prop("hidden", false);
    $("body").addClass("con-modal");
    window.setTimeout(function () {
      if (id !== "modal-detalle") { $m.find("input:visible, select:visible, textarea:visible, button:visible").not("[data-cerrar]").first().trigger("focus"); }
      if (!$m.find(document.activeElement).length) { $m.find("[data-cerrar]").trigger("focus"); }
    }, 30);
  }

  function cerrarModal(id) {
    var $m = $("#" + id);
    if ($m.prop("hidden")) { return; }
    $m.prop("hidden", true);
    if (!$(".modal:visible").length) { $("body").removeClass("con-modal"); }
    var previo = focoPrevio.pop();
    if (previo && document.contains(previo)) { previo.focus(); }
    $(document).trigger("modal:cerrado", [id]);
  }

  function mensaje(titulo, html) {
    $("#titulo-mensaje").text(titulo);
    $("#cuerpo-mensaje").html(html);
    abrirModal("modal-mensaje");
  }

  $(document).on("click", "[data-cerrar]", function () { cerrarModal($(this).closest(".modal").attr("id")); });
  $(document).on("mousedown", ".modal", function (e) { if (e.target === this && !this.hasAttribute("data-obligatorio")) { cerrarModal(this.id); } });
  $(document).on("keydown", function (e) {
    var $abiertos = $(".modal").filter(function () { return !this.hidden; });
    if (!$abiertos.length) { return; }
    var $obligatorio = $abiertos.filter("[data-obligatorio]");
    var $m = $obligatorio.length ? $obligatorio : $abiertos.last();
    if (e.key === "Escape") { if (!$obligatorio.length) { cerrarModal($m.attr("id")); } return; }
    if (e.key === "Tab") {
      var $foco = $m.find("[tabindex='0'], a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary").filter(":visible");
      if (!$foco.length) { return; }
      var primero = $foco[0], ultimo = $foco[$foco.length - 1];
      if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
    }
  });

  /* Enlaces a sitios externos: primero se informa de dónde viene la información */
  $(document).on("click", "a[data-externo]", function (e) {
    e.preventDefault();
    var url = this.href, nombre = $(this).data("externo");
    var sitio = "";
    try { sitio = new URL(url).hostname; } catch (error) { sitio = url; }
    $("#externo-nombre").text(nombre);
    $("#externo-sitio").text(sitio);
    $("#externo-continuar").attr("href", url);
    abrirModal("modal-externo");
  });
  $(document).on("click", "#externo-continuar", function () { cerrarModal("modal-externo"); });

  /* Descarga un archivo generado en el navegador */
  function descargarTexto(nombre, contenido) {
    var url = URL.createObjectURL(new Blob([contenido], { type: "text/plain;charset=utf-8" }));
    var enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = nombre;
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();
    URL.revokeObjectURL(url);
  }

  function opciones($select, valores, textoVacio) {
    $select.empty().append($("<option>").val("").text(textoVacio));
    for (var i = 0; i < valores.length; i++) {
      $select.append($("<option>").val(valores[i]).text(valores[i]));
    }
  }

  /* Selectores en cascada Departamento > Provincia > Distrito */
  function cascada(idDep, idProv, idDist, textoVacio) {
    var $dep = $("#" + idDep), $prov = $("#" + idProv), $dist = $("#" + idDist);
    var vacios = $.isArray(textoVacio) ? textoVacio : [textoVacio, textoVacio, textoVacio];
    opciones($dep, Object.keys(CA.ubigeo), vacios[0]);
    opciones($prov, [], vacios[1]);
    opciones($dist, [], vacios[2]);
    $prov.prop("disabled", true);
    $dist.prop("disabled", true);
    $dep.off("change.cascada").on("change.cascada", function () {
      var d = $dep.val();
      opciones($prov, d ? Object.keys(CA.ubigeo[d]) : [], vacios[1]);
      opciones($dist, [], vacios[2]);
      $prov.prop("disabled", !d);
      $dist.prop("disabled", true);
    });
    $prov.off("change.cascada").on("change.cascada", function () {
      var d = $dep.val(), p = $prov.val();
      opciones($dist, p ? CA.ubigeo[d][p] : [], vacios[2]);
      $dist.prop("disabled", !p);
    });
  }

  function fijarUbicacion(idDep, idProv, idDist, u) {
    $("#" + idDep).val(u.departamento || "").trigger("change");
    $("#" + idProv).val(u.provincia || "").trigger("change");
    $("#" + idDist).val(u.distrito || "");
  }

  /* Foto de perfil o la silueta clásica de «sin foto» */
  function avatar(foto, clase) {
    if (foto) { return "<span class='avatar avatar--foto " + (clase || "") + "'><img src='" + esc(foto) + "' alt=''></span>"; }
    return "<span class='avatar avatar--silueta " + (clase || "") + "' aria-hidden='true'>" + CA.icono("silueta") + "</span>";
  }

  /* Perfil público opcional de una persona registrada (por seudónimo) */
  function perfilDe(seudonimo) {
    var u = (CA.bd.datos.usuarios || []).filter(function (x) { return x.seudonimo === seudonimo; })[0];
    return u && u.perfil && u.perfil.publico ? u.perfil : null;
  }

  /* Nombre público inventado (nombre y apellido): protege la identidad real de cada persona */
  var NOMBRES = ["Carlos", "Luis", "Jorge", "Diego", "Miguel", "Andrés", "Javier", "Ricardo", "Mateo", "Sergio", "María", "Lucía", "Carmen", "Rosa", "Camila", "Valeria", "Sofía", "Patricia", "Andrea", "Daniela", "Gabriela", "Elena", "Milagros", "Karen"];
  var APELLIDOS = ["Quispe", "Ramos", "Flores", "Huamán", "Rojas", "Castro", "Mendoza", "Vega", "Salas", "Paredes", "Núñez", "Cruz", "Torres", "Gutiérrez", "Díaz", "Vargas", "Mamani", "Chávez", "Aguilar", "Soto", "Campos", "Delgado", "Ríos", "Medina"];
  CA.nombreDemo = function (mujer, n) {
    var nombres = mujer ? NOMBRES.slice(10) : NOMBRES.slice(0, 10);
    return nombres[n % nombres.length] + " " + APELLIDOS[(n * 7) % APELLIDOS.length];
  };
  CA.nombreAleatorio = function () {
    return NOMBRES[aleatorio(NOMBRES.length)] + " " + APELLIDOS[aleatorio(APELLIDOS.length)];
  };

  /* ---------- Zona para arrastrar y soltar archivos ---------- */
  function zonaSoltar(id, titulo, ayuda, atributos) {
    return "<label class='soltar' for='" + id + "'><span class='soltar__icono' aria-hidden='true'>" + CA.icono("image") + "</span><strong>" + titulo + "</strong>" +
      "<span class='soltar__ayuda'>" + ayuda + "</span><input type='file' id='" + id + "' class='soltar__input' " + (atributos || "") + "></label>";
  }
  /* Muestra la imagen elegida dentro de su zona */
  function vistaEnZona(entrada, direccion, alt) {
    var $z = $(entrada).closest(".soltar");
    quitarVista($z);
    $z.addClass("soltar--con-vista").prepend($("<img class='soltar__vista'>").attr({ src: direccion, alt: alt }));
  }
  function quitarVista(sel) {
    var $s = $(sel);
    $s.find(".soltar__vista").remove();
    $s.find(".soltar").addBack(".soltar").removeClass("soltar--con-vista");
  }

  $(document).on("dragenter dragover", ".soltar", function (e) { e.preventDefault(); $(this).addClass("soltar--encima"); });
  $(document).on("dragleave dragend", ".soltar", function (e) { if (!this.contains(e.originalEvent.relatedTarget)) { $(this).removeClass("soltar--encima"); } });
  $(document).on("drop", ".soltar", function (e) {
    e.preventDefault();
    $(this).removeClass("soltar--encima").addClass("soltar--recibido");
    var $z = $(this), entrada = $z.find("input[type='file']")[0], archivos = e.originalEvent.dataTransfer && e.originalEvent.dataTransfer.files;
    window.setTimeout(function () { $z.removeClass("soltar--recibido"); }, 700);
    if (!entrada || !archivos || !archivos.length) { return; }
    var dt = new DataTransfer();
    for (var k = 0; k < archivos.length && (entrada.multiple || k < 1); k++) { dt.items.add(archivos[k]); }
    entrada.files = dt.files;
    $(entrada).trigger("change");
  });
  /* Soltar un archivo fuera de la zona no debe sacar a la persona de la página */
  $(document).on("dragover drop", function (e) { if (!$(e.target).closest(".soltar").length && e.originalEvent.dataTransfer && $.inArray("Files", e.originalEvent.dataTransfer.types || []) !== -1) { e.preventDefault(); } });

  /* Reduce una imagen y la devuelve como data URL JPEG */
  function reducirImagen(archivo, lado) {
    return new Promise(function (ok, mal) {
      var url = URL.createObjectURL(archivo), img = new Image();
      img.onload = function () {
        var k = Math.min(1, lado / Math.max(img.width, img.height)), c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
        var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        ok(c.toDataURL("image/jpeg", 0.76));
      };
      img.onerror = function () { URL.revokeObjectURL(url); mal(new Error("imagen")); };
      img.src = url;
    });
  }

  return {
    zonaSoltar: zonaSoltar, vistaEnZona: vistaEnZona, quitarVista: quitarVista, reducirImagen: reducirImagen,
    avatar: avatar, perfilDe: perfilDe,
    esc: esc, urlSegura: urlSegura, direccionValida: direccionValida, normalizar: normalizar, formatoFecha: formatoFecha, formatoFechaHora: formatoFechaHora,
    diasRestantes: diasRestantes, diasHabiles: diasHabiles, numero: numero, codigo: codigo,
    identificador: identificador, resumir: resumir, nuevaSal: nuevaSal, aviso: aviso, marcarError: marcarError,
    limpiarErrores: limpiarErrores, abrirModal: abrirModal, cerrarModal: cerrarModal, mensaje: mensaje,
    descargarTexto: descargarTexto, opciones: opciones, cascada: cascada, fijarUbicacion: fijarUbicacion
  };
})();
