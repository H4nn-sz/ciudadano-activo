/* =========================================================
   validaciones.js — Reglas de formularios, moderación de
   lenguaje (HU-029) y control de spam (HU-030).
   ========================================================= */
CA.validar = {
  dni: function (v) { return /^\d{8}$/.test(v) ? "" : "El DNI debe tener exactamente 8 dígitos."; },
  digito: function (v) { return /^\d$/.test(v) ? "" : "Ingresa el dígito verificador (un número)."; },
  correo: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Escribe un correo válido, por ejemplo nombre@dominio.com."; },
  correoInstitucional: function (v) {
    if (this.correo(v)) { return this.correo(v); }
    return /@([a-z0-9-]+\.)*gob\.pe$/i.test(v) ? "" : "Se requiere un dominio oficial gubernamental (.gob.pe).";
  },
  clave: function (v) { return /^(?=.*[A-Z])(?=.*\d).{8,}$/.test(v) ? "" : "Usa 8 caracteres como mínimo, con una mayúscula y un número."; },
  obligatorio: function (v, nombre) { return $.trim(v) ? "" : "Completa el campo " + nombre + "."; },

  /* Archivos: extensión permitida y tamaño máximo */
  archivo: function (archivo, extensiones, mensajeFormato) {
    var ext = archivo.name.split(".").pop().toLowerCase();
    if (extensiones.indexOf(ext) === -1) { return mensajeFormato; }
    if (archivo.size > CA.config.maximoMB * 1024 * 1024) {
      return "El archivo supera el límite máximo de " + CA.config.maximoMB + " MB.";
    }
    return "";
  },

  /* Fecha real con año de 4 dígitos y dentro de un rango (valores en formato AAAA-MM-DD) */
  fecha: function (valor, nombre, desde, hasta) {
    if (!valor) { return "Escribe " + nombre + " completa."; }
    var p = /^(\d{4})-(\d{2})-(\d{2})$/.exec(valor);
    var d = p && new Date(Number(p[1]), Number(p[2]) - 1, Number(p[3]));
    if (!p || d.getMonth() !== Number(p[2]) - 1) { return "La fecha no es válida: el año debe tener 4 dígitos."; }
    var ver = function (f) { return f.split("-").reverse().join("/"); };
    if (valor < desde || valor > hasta) { return "La fecha debe estar entre " + ver(desde) + " y " + ver(hasta) + "."; }
    return "";
  },

  hoy: function () {
    var d = new Date(), dos = function (n) { return ("0" + n).slice(-2); };
    return d.getFullYear() + "-" + dos(d.getMonth() + 1) + "-" + dos(d.getDate());
  },

  /* La extensión no prueba nada: se leen los primeros bytes del archivo (CWE-434).
     Devuelve una promesa con el mensaje de error, o "" si el contenido coincide. */
  contenido: function (archivo) {
    var FIRMAS = {
      pdf: [[0x25, 0x50, 0x44, 0x46, 0x2D]], png: [[0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]],
      jpg: [[0xFF, 0xD8, 0xFF]], jpeg: [[0xFF, 0xD8, 0xFF]]
    };
    var ext = archivo.name.split(".").pop().toLowerCase();
    var mal = "El contenido del archivo no corresponde a un " + ext.toUpperCase() + " válido.";
    return archivo.slice(0, 8).arrayBuffer().then(function (buffer) {
      var b = new Uint8Array(buffer);
      var ok = (FIRMAS[ext] || []).some(function (f) { return f.every(function (x, k) { return b[k] === x; }); });
      return ok ? "" : mal;
    }).catch(function () { return "No se pudo leer el archivo."; });
  }
};

class Moderador {
  constructor() {
    /* Lista léxica de agravios y discursos de odio frecuentes */
    this.prohibidas = ["idiota", "imbecil", "estupido", "estupida", "tarado", "tarada", "inutil", "basura humana",
      "mierda", "carajo", "pendejo", "pendeja", "cojudo", "cojuda", "huevon", "huevona", "maldito", "maldita",
      "ratero", "corrupto de mierda", "te voy a matar", "muerete", "muéranse", "lacra", "escoria"];
    this.publicidad = ["gana dinero", "compra ahora", "oferta exclusiva", "haz clic aqui", "prestamo rapido",
      "criptomonedas gratis", "sorteo", "descuento especial"];
    this.envios = [];
    this.pausadoHasta = 0;
  }

  esOfensivo(texto) {
    var t = " " + CA.util.normalizar(texto).replace(/[^a-z0-9ñ ]+/g, " ").replace(/\s+/g, " ") + " ";
    for (var i = 0; i < this.prohibidas.length; i++) {
      if (t.indexOf(" " + CA.util.normalizar(this.prohibidas[i]) + " ") !== -1) { return true; }
    }
    return false;
  }

  /* Relleno sin sentido: palabras larguísimas o la misma letra repetida muchas veces */
  sinSentido(texto) { return /\S{41,}/.test(texto) || /([^\s\d.\-_])\1{7,}/i.test(texto); }

  esPublicidad(texto) {
    var t = CA.util.normalizar(texto);
    if (/(https?:\/\/|www\.|\.(com|net|org|pe|io|info|xyz|ru|top|ly|shop|online|site)\b)/.test(t)) { return true; }
    for (var i = 0; i < this.publicidad.length; i++) {
      if (t.indexOf(this.publicidad[i]) !== -1) { return true; }
    }
    return false;
  }

  /* Segundos que faltan para poder volver a comentar (0 = permitido) */
  espera() {
    var ahora = Date.now();
    if (this.pausadoHasta > ahora) { return Math.ceil((this.pausadoHasta - ahora) / 1000); }
    this.envios = this.envios.filter(function (t) { return ahora - t < 60000; });
    if (this.envios.length >= 3) {
      this.pausadoHasta = ahora + 60000;
      return 60;
    }
    return 0;
  }

  registrarEnvio() { this.envios.push(Date.now()); }

  /* Revisa un texto antes de publicarlo; devuelve {motivo, mensaje, espera} */
  revisar(texto, yaPublicados) {
    if (this.esOfensivo(texto)) {
      return { motivo: "lenguaje ofensivo", mensaje: "No se publicó: tu aporte contiene expresiones ofensivas. Redáctalo en un tono respetuoso." };
    }
    if (this.esPublicidad(texto)) {
      return { motivo: "enlace o publicidad", mensaje: "No se publicó: se detectó un enlace o publicidad no relacionada con la norma." };
    }
    if (this.sinSentido(texto)) {
      return { motivo: "texto sin sentido", mensaje: "No se publicó: hay letras repetidas o palabras sin espacios. Escribe tu aporte con palabras." };
    }
    var igual = CA.util.normalizar(texto);
    for (var i = 0; i < yaPublicados.length; i++) {
      if (CA.util.normalizar(yaPublicados[i]) === igual) {
        return { motivo: "texto duplicado", mensaje: "Ya publicaste un aporte idéntico en esta iniciativa." };
      }
    }
    var segundos = this.espera();
    if (segundos) {
      return { motivo: "frecuencia", mensaje: "Llegaste al máximo de 3 comentarios por minuto.", espera: segundos };
    }
    return null;
  }
}

CA.moderador = new Moderador();
